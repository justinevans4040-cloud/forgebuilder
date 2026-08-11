import { describe, expect, it } from "vitest";
import { AppManifest, COMPANY_NAME, assertCompanyName } from "./index.js";

describe("AppManifest", () => {
  it("accepts a valid category app", () => {
    const parsed = AppManifest.parse({
      appId: "ai-ml",
      displayNameKey: "app.title",
      companyName: COMPANY_NAME,
      version: "0.1.0",
      locales: ["en", "es"],
      defaultLocale: "en",
      modules: [{ id: "mod-1", titleKey: "mod.title", lessonIds: ["lesson-1"] }],
      terminalForge: { sdkContractVersion: "0.1.0", handoffPreviewOnly: true },
      packaging: {
        packageIdentityName: "ForgeFrontSystems.AIML.Placeholder",
        publisherDisplayName: COMPANY_NAME,
        blockedUntilResolved: ["partnerCenterIdentity", "finalIcons"],
      },
    });
    expect(parsed.appId).toBe("ai-ml");
  });

  it("rejects company name drift", () => {
    expect(() => assertCompanyName("ForgeFront Systems LLC")).toThrow(/exactly/);
  });
});
