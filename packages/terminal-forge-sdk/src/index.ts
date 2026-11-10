import { z } from "zod";

/** Blueprint Learning Core v1 — source of truth for subject-app ↔ Terminal Forge. */
export const LEARNING_CORE_SCHEMA_ID = "forgefront.learning.core/v1" as const;
export const TF_SDK_CONTRACT_VERSION = "1.0.0";
export const TF_LAUNCH_SCHEME = "terminalforge";
export const TF_AUDIENCE = "terminal-forge" as const;
export const DEV_HMAC_SECRET = "forgefront-tf-dev-hmac-v1-not-for-store";

export const TfScenarioManifest = z.object({
  scenarioId: z.string().min(1),
  title: z.string().min(1),
  mode: z.enum(["practice", "test"]),
  difficulty: z.enum(["intro", "core", "challenge"]),
  objectives: z.array(z.string()).min(1),
  estimatedMinutes: z.number().positive(),
});
export type TfScenarioManifest = z.infer<typeof TfScenarioManifest>;

export const LabLaunchTokenClaims = z.object({
  schema_id: z.literal(LEARNING_CORE_SCHEMA_ID),
  schema_version: z.literal(1),
  kind: z.literal("lab_launch_token_claims"),
  launch_id: z.string().min(1),
  scenario_id: z.string().min(1),
  scenario_version: z.string().min(1),
  app_id: z.string().min(1),
  lesson_id: z.string().min(1),
  learner_id: z.string().min(1),
  locale: z.enum(["en", "es"]),
  scopes: z.array(z.enum(["filesystem", "network", "process", "connector"])),
  nonce: z.string().min(16),
  iat: z.string().datetime({ offset: true }),
  exp: z.string().datetime({ offset: true }),
  audience: z.literal(TF_AUDIENCE),
});
export type LabLaunchTokenClaims = z.infer<typeof LabLaunchTokenClaims>;

export const LabEvidence = z.object({
  schema_id: z.literal(LEARNING_CORE_SCHEMA_ID),
  schema_version: z.literal(1),
  kind: z.literal("lab_evidence"),
  launch_id: z.string().min(1),
  scenario_id: z.string().min(1),
  checks: z.array(
    z.object({
      check_id: z.string().min(1),
      passed: z.boolean(),
      detail: z.string().optional(),
    }),
  ),
  score: z.number().min(0).max(1).optional(),
  artifact_refs: z.array(z.string()).default([]),
  completed_at: z.string().datetime({ offset: true }),
  completion_signature: z.string().min(32),
});
export type LabEvidence = z.infer<typeof LabEvidence>;

/** @deprecated preview-only claims — decode kept for fixture tests */
export const TfLaunchClaims = z.object({
  v: z.literal(1),
  appId: z.string().min(1),
  lessonId: z.string().min(1),
  scenarioId: z.string().min(1),
  mode: z.enum(["practice", "test"]),
  locale: z.enum(["en", "es"]),
  issuedAt: z.number(),
  contractVersion: z.string(),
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

export function getHmacSecret(): string {
  const env =
    typeof process !== "undefined" ? process.env?.FORGEFRONT_TF_HMAC_SECRET : undefined;
  return env && env.length >= 16 ? env : DEV_HMAC_SECRET;
}

export function assertTokenHasNoCommands(claims: LabLaunchTokenClaims): void {
  const serialized = JSON.stringify(claims).toLowerCase();
  const banned = ["cmd.exe", "/bin/sh", "powershell -", "&&", "| bash"];
  for (const token of banned) {
    if (serialized.includes(token)) {
      throw new Error("Launch token must not embed shell command material");
    }
  }
}

function randomId(prefix: string): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  return `${prefix}-${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`;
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

async function hmacSha256Hex(secret: string, payload: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payload));
  return Array.from(new Uint8Array(sig), (b) => b.toString(16).padStart(2, "0")).join("");
}

export function createLaunchClaims(input: {
  appId: string;
  lessonId: string;
  scenarioId: string;
  locale: "en" | "es";
  learnerId?: string;
  scenarioVersion?: string;
  scopes?: Array<"filesystem" | "network" | "process" | "connector">;
  ttlMs?: number;
}): LabLaunchTokenClaims {
  const now = Date.now();
  const ttlMs = input.ttlMs ?? 15 * 60 * 1000;
  const claims = LabLaunchTokenClaims.parse({
    schema_id: LEARNING_CORE_SCHEMA_ID,
    schema_version: 1,
    kind: "lab_launch_token_claims",
    launch_id: randomId("launch"),
    scenario_id: input.scenarioId,
    scenario_version: input.scenarioVersion ?? "1.0.0",
    app_id: input.appId,
    lesson_id: input.lessonId,
    learner_id: input.learnerId ?? "local-learner",
    locale: input.locale,
    scopes: input.scopes ?? ["filesystem"],
    nonce: randomId("nonce").replace("nonce-", "").padEnd(16, "0"),
    iat: new Date(now).toISOString(),
    exp: new Date(now + ttlMs).toISOString(),
    audience: TF_AUDIENCE,
  });
  assertTokenHasNoCommands(claims);
  return claims;
}

export async function signPayload(payload: string, secret = getHmacSecret()): Promise<string> {
  return hmacSha256Hex(secret, payload);
}

export async function verifyPayload(
  payload: string,
  signature: string,
  secret = getHmacSecret(),
): Promise<boolean> {
  const expected = await hmacSha256Hex(secret, payload);
  if (expected.length !== signature.length) return false;
  let diff = 0;
  for (let i = 0; i < expected.length; i++) {
    diff |= expected.charCodeAt(i) ^ signature.charCodeAt(i);
  }
  return diff === 0;
}

export async function createLaunchToken(
  input: Parameters<typeof createLaunchClaims>[0],
  secret = getHmacSecret(),
): Promise<string> {
  const claims = createLaunchClaims(input);
  const payload = toBase64Url(JSON.stringify(claims));
  const sig = await signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function encodeLaunchUri(token: string): string {
  return `${TF_LAUNCH_SCHEME}://launch?token=${encodeURIComponent(token)}`;
}

export async function parseLaunchUri(
  uri: string,
): Promise<{ claims: LabLaunchTokenClaims; token: string }> {
  let parsed: URL;
  try {
    parsed = new URL(uri);
  } catch {
    throw new Error("Invalid Terminal Forge launch URI");
  }
  if (parsed.protocol !== `${TF_LAUNCH_SCHEME}:` || parsed.hostname !== "launch") {
    throw new Error("Launch URI must be terminalforge://launch?token=...");
  }
  const token = parsed.searchParams.get("token");
  if (!token) throw new Error("Launch URI missing token");
  return { claims: await verifyLaunchToken(token), token };
}

export async function verifyLaunchToken(
  token: string,
  secret = getHmacSecret(),
): Promise<LabLaunchTokenClaims> {
  const dot = token.lastIndexOf(".");
  if (dot < 1) throw new Error("Malformed launch token");
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!(await verifyPayload(payload, sig, secret))) {
    throw new Error("Launch token signature invalid");
  }
  const claims = LabLaunchTokenClaims.parse(JSON.parse(fromBase64Url(payload)));
  assertTokenHasNoCommands(claims);
  const exp = Date.parse(claims.exp);
  if (!Number.isFinite(exp) || exp < Date.now()) {
    throw new Error("Launch token expired");
  }
  return claims;
}

export async function createLabEvidence(
  input: {
    launchId: string;
    scenarioId: string;
    checks: Array<{ check_id: string; passed: boolean; detail?: string }>;
    score?: number;
    artifactRefs?: string[];
  },
  secret = getHmacSecret(),
): Promise<LabEvidence> {
  const unsigned = {
    schema_id: LEARNING_CORE_SCHEMA_ID,
    schema_version: 1 as const,
    kind: "lab_evidence" as const,
    launch_id: input.launchId,
    scenario_id: input.scenarioId,
    checks: input.checks,
    score: input.score,
    artifact_refs: input.artifactRefs ?? [],
    completed_at: new Date().toISOString(),
    completion_signature: "pending-signature-placeholder-32chars",
  };
  const toSign = JSON.stringify({ ...unsigned, completion_signature: undefined });
  const signature = await signPayload(toBase64Url(toSign), secret);
  return LabEvidence.parse({
    ...unsigned,
    completion_signature: signature,
  });
}

export async function verifyLabEvidence(
  evidence: LabEvidence,
  secret = getHmacSecret(),
): Promise<boolean> {
  const parsed = LabEvidence.parse(evidence);
  const toSign = JSON.stringify({ ...parsed, completion_signature: undefined });
  return verifyPayload(toBase64Url(toSign), parsed.completion_signature, secret);
}

export function evidencePassed(evidence: LabEvidence): boolean {
  return evidence.checks.length > 0 && evidence.checks.every((c) => c.passed);
}

/** Test-only preview URI. Do not use in product UI. */
export function encodeHandoffPreview(claims: TfLaunchClaims | LabLaunchTokenClaims): string {
  return `forge-tf-preview://${toBase64Url(JSON.stringify(claims))}`;
}

export function decodeHandoffPreview(uri: string): TfLaunchClaims | LabLaunchTokenClaims {
  const prefix = "forge-tf-preview://";
  if (!uri.startsWith(prefix)) {
    throw new Error("Invalid TF handoff preview URI");
  }
  const json = JSON.parse(fromBase64Url(uri.slice(prefix.length)));
  if (json?.kind === "lab_launch_token_claims") {
    return LabLaunchTokenClaims.parse(json);
  }
  return TfLaunchClaims.parse(json);
}

export async function launchTerminalForge(
  claims: LabLaunchTokenClaims,
  secret = getHmacSecret(),
): Promise<string> {
  assertTokenHasNoCommands(claims);
  const payload = toBase64Url(JSON.stringify(claims));
  const token = `${payload}.${await signPayload(payload, secret)}`;
  return encodeLaunchUri(token);
}
