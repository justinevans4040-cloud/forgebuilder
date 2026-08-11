import { describe, expect, it } from "vitest";
import { AppManifest, COMPANY_NAME, CurriculumModule, assertCompanyName } from "./index.js";

const baseApp = {
  appId: "ai-ml",
  displayNameKey: "app.title",
  companyName: COMPANY_NAME,
  version: "0.1.0",
  locales: ["en", "es"] as const,
  defaultLocale: "en" as const,
  terminalForge: { sdkContractVersion: "0.1.0", handoffPreviewOnly: true },
  packaging: {
    packageIdentityName: "ForgeFrontSystems.AIML.Placeholder",
    publisherDisplayName: COMPANY_NAME,
    blockedUntilResolved: ["partnerCenterIdentity", "finalIcons"],
  },
};

describe("AppManifest", () => {
  it("accepts a valid category app", () => {
    const parsed = AppManifest.parse({
      ...baseApp,
      modules: [{ id: "mod-1", titleKey: "mod.title", status: "live", lessonIds: ["lesson-1"] }],
    });
    expect(parsed.appId).toBe("ai-ml");
  });

  it("rejects company name drift", () => {
    expect(() => assertCompanyName("ForgeFront Systems LLC")).toThrow(/exactly/);
  });

  it("allows planned modules with empty lessonIds", () => {
    const mod = CurriculumModule.parse({
      id: "ethics",
      titleKey: "module.ethics.title",
      status: "planned",
      lessonIds: [],
    });
    expect(mod.status).toBe("planned");
  });

  it("rejects live modules with empty lessonIds", () => {
    expect(() =>
      CurriculumModule.parse({
        id: "foundations",
        titleKey: "module.foundations.title",
        status: "live",
        lessonIds: [],
      }),
    ).toThrow(/at least one lessonId/);
  });
});
