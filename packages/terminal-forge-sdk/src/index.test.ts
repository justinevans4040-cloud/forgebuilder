import { describe, expect, it } from "vitest";
import {
  createLaunchClaims,
  decodeHandoffPreview,
  encodeHandoffPreview,
  TF_SDK_CONTRACT_VERSION,
} from "./index.js";

describe("TF handoff preview", () => {
  it("round-trips claims", () => {
    const claims = createLaunchClaims({
      appId: "ai-ml",
      lessonId: "lesson-1",
      scenarioId: "tf-aiml-01",
      mode: "practice",
      locale: "en",
    });
    expect(claims.contractVersion).toBe(TF_SDK_CONTRACT_VERSION);
    const uri = encodeHandoffPreview(claims);
    expect(decodeHandoffPreview(uri)).toEqual(claims);
  });
});
