/// <reference types="vite/client" />

interface ForgeFrontTfLaunchOutcome {
  ok: boolean;
  message: string;
}

interface ForgeFrontBridge {
  companyName: string;
  appId: string;
  platform: string;
  launchTf?: (uri: string) => Promise<ForgeFrontTfLaunchOutcome>;
  onLabEvidence?: (handler: (evidence: unknown) => void) => () => void;
}

interface Window {
  forgefront?: ForgeFrontBridge;
}
