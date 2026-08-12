import { COMPANY_NAME, type AppManifest } from "@forgefront/schema";

export interface PackagingGateResult {
  canRelease: boolean;
  blockers: string[];
  warnings: string[];
}

const DEFAULT_BLOCKERS = [
  "partnerCenterIdentity",
  "finalStoreIcons",
  "privacyPolicyUrl",
  "ageRatingsQuestionnaire",
] as const;

export function evaluatePackagingGate(manifest: AppManifest): PackagingGateResult {
  const blockers = [...(manifest.packaging.blockedUntilResolved ?? [])];
  const warnings: string[] = [];

  if (manifest.packaging.publisherDisplayName !== COMPANY_NAME) {
    blockers.push("publisherDisplayNameMustBeForgeFrontSystems");
  }

  if (manifest.packaging.packageIdentityName.includes("Placeholder")) {
    blockers.push("packageIdentityNameMustNotContainPlaceholder");
  }

  for (const required of DEFAULT_BLOCKERS) {
    if (!blockers.includes(required) && manifest.packaging.blockedUntilResolved.includes(required)) {
      // already listed
    }
  }

  return {
    canRelease: blockers.length === 0,
    blockers,
    warnings,
  };
}

export function electronBuilderStub(appId: string): Record<string, unknown> {
  const pkg = appId.replace(/-/g, "");
  return {
    appId: `com.forgefrontsystems.${pkg}`,
    productName: `${appId} (ForgeFront Systems)`,
    directories: { output: "release" },
    files: ["dist/**/*", "electron/**/*"],
    win: {
      target: ["nsis", "appx"],
      icon: "assets/icons/app.ico",
    },
    nsis: {
      oneClick: false,
      allowToChangeInstallationDirectory: true,
    },
    appx: {
      identityName: `ForgeFrontSystems.${pkg}.Placeholder`,
      publisher: "CN=ForgeFront Systems",
      publisherDisplayName: COMPANY_NAME,
      applicationId: pkg,
    },
    publish: null,
  };
}
