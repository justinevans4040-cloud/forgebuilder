import {
  createLaunchToken,
  encodeLaunchUri,
  type LabEvidence,
} from "@forgefront/terminal-forge-sdk";

export type TfLaunchResult = {
  launched: boolean;
  previewUri?: string;
  message: string;
};

export async function launchOrPreviewTf(input: {
  appId: string;
  lessonId: string;
  scenarioId: string;
  locale: "en" | "es";
  learnerId: string;
}): Promise<TfLaunchResult> {
  const token = await createLaunchToken(input);
  const uri = encodeLaunchUri(token);

  const bridge = window.forgefront;
  if (bridge?.launchTf) {
    const outcome = await bridge.launchTf(uri);
    if (outcome.ok) {
      return { launched: true, message: outcome.message };
    }
    return {
      launched: false,
      previewUri: uri,
      message: outcome.message,
    };
  }

  return {
    launched: false,
    previewUri: uri,
    message: uri,
  };
}

export function applyEvidenceToProgress(evidence: LabEvidence): "checked" | "practiced" {
  const passed = evidence.checks.length > 0 && evidence.checks.every((c) => c.passed);
  return passed ? "checked" : "practiced";
}
