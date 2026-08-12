import { describe, expect, it } from "vitest";
import { evaluatePackagingGate, electronBuilderStub } from "./index.js";
import type { AppManifest } from "@forgefront/schema";

function manifest(overrides: Partial<AppManifest["packaging"]> = {}): AppManifest {
  return {
    appId: "ai-ml",
    displayNameKey: "app.title",
    companyName: "ForgeFront Systems",
    version: "0.1.0",
    locales: ["en", "es"],
    defaultLocale: "en",
    modules: [{ id: "foundations", titleKey: "m", status: "live", lessonIds: ["l1"] }],
    terminalForge: { sdkContractVersion: "1.0.0", handoffPreviewOnly: false },
    packaging: {
      packageIdentityName: "ForgeFrontSystems.aiml.Placeholder",
      publisherDisplayName: "ForgeFront Systems",
      blockedUntilResolved: [
        "partnerCenterIdentity",
        "finalStoreIcons",
        "privacyPolicyUrl",
        "ageRatingsQuestionnaire",
      ],
      ...overrides,
    },
  };
}

describe("packaging gate", () => {
  it("hard-fails Placeholder identity", () => {
    const gate = evaluatePackagingGate(manifest());
    expect(gate.canRelease).toBe(false);
    expect(gate.blockers).toContain("packageIdentityNameMustNotContainPlaceholder");
  });

  it("still blocks when identity is real but Partner Center items remain", () => {
    const gate = evaluatePackagingGate(
      manifest({
        packageIdentityName: "ForgeFrontSystems.AIML",
      }),
    );
    expect(gate.canRelease).toBe(false);
    expect(gate.blockers).toContain("partnerCenterIdentity");
  });

  it("canRelease only when identity and blockers are clear", () => {
    const gate = evaluatePackagingGate(
      manifest({
        packageIdentityName: "ForgeFrontSystems.AIML",
        blockedUntilResolved: [],
      }),
    );
    expect(gate.canRelease).toBe(true);
  });

  it("electron-builder stub includes appx", () => {
    const stub = electronBuilderStub("ai-ml");
    expect((stub.win as { target: string[] }).target).toContain("appx");
  });
});
