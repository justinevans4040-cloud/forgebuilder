/** Suite-wide scratch pad — same key/file across ForgeFront subject apps + Terminal Forge. */

export const SUITE_NOTEPAD_LS_KEY = "forgefront:suite:notepad";
export const SUITE_NOTEPAD_MAX = 24_000;

export type SuiteNotepadSnapshot = {
  text: string;
  updatedAt: number;
};

function parseSnap(raw: string | null | undefined): SuiteNotepadSnapshot | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "text" in parsed &&
      typeof (parsed as { text: unknown }).text === "string"
    ) {
      const text = (parsed as { text: string }).text.slice(0, SUITE_NOTEPAD_MAX);
      const updatedAt =
        "updatedAt" in parsed && typeof (parsed as { updatedAt: unknown }).updatedAt === "number"
          ? (parsed as { updatedAt: number }).updatedAt
          : Date.now();
      return { text, updatedAt };
    }
  } catch {
    /* ignore */
  }
  return null;
}

export async function loadSuiteNotepad(): Promise<SuiteNotepadSnapshot> {
  const bridge = window.forgefront?.readSuiteNotepad;
  if (bridge) {
    try {
      const fromDisk = await bridge();
      if (fromDisk && typeof fromDisk.text === "string") {
        return {
          text: fromDisk.text.slice(0, SUITE_NOTEPAD_MAX),
          updatedAt: typeof fromDisk.updatedAt === "number" ? fromDisk.updatedAt : Date.now(),
        };
      }
    } catch {
      /* fall through */
    }
  }

  if (typeof localStorage !== "undefined") {
    const local = parseSnap(localStorage.getItem(SUITE_NOTEPAD_LS_KEY));
    if (local) return local;
  }

  return { text: "", updatedAt: 0 };
}

export async function saveSuiteNotepad(text: string): Promise<SuiteNotepadSnapshot> {
  const snap: SuiteNotepadSnapshot = {
    text: text.slice(0, SUITE_NOTEPAD_MAX),
    updatedAt: Date.now(),
  };

  if (typeof localStorage !== "undefined") {
    localStorage.setItem(SUITE_NOTEPAD_LS_KEY, JSON.stringify(snap));
  }

  const bridge = window.forgefront?.writeSuiteNotepad;
  if (bridge) {
    try {
      await bridge(snap);
    } catch {
      /* local copy still saved */
    }
  }

  return snap;
}
