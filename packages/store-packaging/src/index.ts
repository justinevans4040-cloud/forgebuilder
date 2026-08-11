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
    warnings.push("packageIdentityName is still a Placeholder — replace before Partner Center submit");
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
  return {
    appId: `com.forgefrontsystems.${appId.replace(/-/g, "")}`,
    productName: `${appId} (ForgeFront Systems)`,
    directories: ["nsis"],
    files: ["dist/**/*", "electron/**/*"],
    win: {
      target: ["nsis"],
      // PLACEHOLDER — final icons blocked until art approved
      icon: "assets/icons/placeholder-icon.ico",
    },
    nsis: {
      oneClick: false,
      allowToChangeInstallationDirectory: true,
    },
    publish: null,
  };
}
