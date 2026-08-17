import { describe, expect, it } from "vitest";
import {
  assertTokenHasNoCommands,
  createLabEvidence,
  createLaunchClaims,
  createLaunchToken,
  decodeHandoffPreview,
  encodeHandoffPreview,
  encodeLaunchUri,
  evidencePassed,
  parseLaunchUri,
  TF_SDK_CONTRACT_VERSION,
  verifyLabEvidence,
  verifyLaunchToken,
} from "./index.js";

describe("blueprint TF launch contract", () => {
  it("signs and verifies a launch token", async () => {
    const claims = createLaunchClaims({
      appId: "ai-ml",
      lessonId: "sample-lesson-01",
      scenarioId: "tf-ai-ml-foundations-01",
      locale: "en",
    });
    expect(claims.audience).toBe("terminal-forge");
    expect(claims.nonce.length).toBeGreaterThanOrEqual(16);
    assertTokenHasNoCommands(claims);
    const token = await createLaunchToken({
      appId: "ai-ml",
      lessonId: "sample-lesson-01",
      scenarioId: "tf-ai-ml-foundations-01",
      locale: "en",
      learnerId: claims.learner_id,
    });
    const verified = await verifyLaunchToken(token);
    expect(verified.scenario_id).toBe("tf-ai-ml-foundations-01");
    const uri = encodeLaunchUri(token);
    expect(uri.startsWith("terminalforge://launch?token=")).toBe(true);
    expect((await parseLaunchUri(uri)).claims.app_id).toBe("ai-ml");
  });

  it("rejects command material in tokens", () => {
    const claims = createLaunchClaims({
      appId: "ai-ml",
      lessonId: "x",
      scenarioId: "ok",
      locale: "en",
    });
    expect(() =>
      assertTokenHasNoCommands({ ...claims, lesson_id: "cmd.exe /c calc" }),
    ).toThrow(/shell command/i);
  });

  it("signs lab evidence", async () => {
    const evidence = await createLabEvidence({
      launchId: "launch-1",
      scenarioId: "tf-ai-ml-foundations-01",
      checks: [{ check_id: "complete-practice", passed: true }],
      score: 1,
    });
    expect(evidence.completion_signature.length).toBeGreaterThanOrEqual(32);
    expect(await verifyLabEvidence(evidence)).toBe(true);
    expect(evidencePassed(evidence)).toBe(true);
  });

  it("keeps preview decode for tests only", () => {
    const preview = encodeHandoffPreview({
      v: 1,
      appId: "ai-ml",
      lessonId: "l1",
      scenarioId: "s1",
      mode: "practice",
      locale: "en",
      issuedAt: 1,
      contractVersion: TF_SDK_CONTRACT_VERSION,
    });
    const decoded = decodeHandoffPreview(preview);
    expect("appId" in decoded ? decoded.appId : decoded.app_id).toBe("ai-ml");
  });
});
