import { z } from "zod";

/** Contract version for subject-app ↔ Terminal Forge handoff. TF app itself is untouched. */
export const TF_SDK_CONTRACT_VERSION = "0.1.0";

export const TfScenarioManifest = z.object({
  scenarioId: z.string().min(1),
  title: z.string().min(1),
  mode: z.enum(["practice", "test"]),
  difficulty: z.enum(["intro", "core", "challenge"]),
  objectives: z.array(z.string()).min(1),
  estimatedMinutes: z.number().positive(),
});
export type TfScenarioManifest = z.infer<typeof TfScenarioManifest>;

export const TfLaunchClaims = z.object({
  v: z.literal(1),
  appId: z.string().min(1),
  lessonId: z.string().min(1),
  scenarioId: z.string().min(1),
  mode: z.enum(["practice", "test"]),
  locale: z.enum(["en", "es"]),
  issuedAt: z.number(),
  contractVersion: z.literal(TF_SDK_CONTRACT_VERSION),
});
export type TfLaunchClaims = z.infer<typeof TfLaunchClaims>;

export const TfEvidence = z.object({
  scenarioId: z.string(),
  passed: z.boolean(),
  score: z.number().min(0).max(1).optional(),
  durationMs: z.number().nonnegative(),
  notes: z.string().optional(),
});
export type TfEvidence = z.infer<typeof TfEvidence>;

export function createLaunchClaims(input: {
  appId: string;
  lessonId: string;
  scenarioId: string;
  mode: "practice" | "test";
  locale: "en" | "es";
}): TfLaunchClaims {
  return TfLaunchClaims.parse({
    v: 1,
    ...input,
    issuedAt: Date.now(),
    contractVersion: TF_SDK_CONTRACT_VERSION,
  });
}

function toBase64Url(text: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(text, "utf8").toString("base64url");
  }
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(encoded: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(encoded, "base64url").toString("utf8");
  }
  const padded = encoded.replace(/-/g, "+").replace(/_/g, "/");
  const pad = padded.length % 4 === 0 ? "" : "=".repeat(4 - (padded.length % 4));
  const binary = atob(padded + pad);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

/** Preview-only handoff — does not launch Terminal Forge. */
export function encodeHandoffPreview(claims: TfLaunchClaims): string {
  return `forge-tf-preview://${toBase64Url(JSON.stringify(claims))}`;
}

export function decodeHandoffPreview(uri: string): TfLaunchClaims {
  const prefix = "forge-tf-preview://";
  if (!uri.startsWith(prefix)) {
    throw new Error("Invalid TF handoff preview URI");
  }
  const json = fromBase64Url(uri.slice(prefix.length));
  return TfLaunchClaims.parse(JSON.parse(json));
}
