/// <reference types="vite/client" />

interface ForgeFrontTfLaunchOutcome {
  ok: boolean;
  message: string;
}

interface ForgeFrontSuiteNotepad {
  text: string;
  updatedAt: number;
}

interface ForgeFrontBridge {
  companyName: string;
  appId: string;
  platform: string;
  launchTf?: (uri: string) => Promise<ForgeFrontTfLaunchOutcome>;
  onLabEvidence?: (handler: (evidence: unknown) => void) => () => void;
  readSuiteNotepad?: () => Promise<ForgeFrontSuiteNotepad | null>;
  writeSuiteNotepad?: (snap: ForgeFrontSuiteNotepad) => Promise<{ ok: boolean }>;
}

interface Window {
  forgefront?: ForgeFrontBridge;
}
