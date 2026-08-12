import { useEffect, useRef, useState } from "react";
import { loadSuiteNotepad, saveSuiteNotepad } from "../suiteNotepad";

type Props = {
  title: string;
  hint: string;
  placeholder: string;
};

export function SuiteNotepad({ title, hint, placeholder }: Props) {
  const [text, setText] = useState("");
  const [ready, setReady] = useState(false);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let alive = true;
    void loadSuiteNotepad().then((snap) => {
      if (!alive) return;
      setText(snap.text);
      setReady(true);
    });
    return () => {
      alive = false;
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  function onChange(next: string) {
    setText(next);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      void saveSuiteNotepad(next);
    }, 280);
  }

  return (
    <aside className="ff-suite-notepad" data-testid="ff-suite-notepad" aria-label={title}>
      <div className="ff-suite-notepad-head">
        <p className="ff-suite-notepad-title">{title}</p>
        <p className="ff-suite-notepad-hint">{hint}</p>
      </div>
      <textarea
        className="ff-suite-notepad-input"
        data-testid="ff-suite-notepad-input"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        spellCheck
        disabled={!ready}
      />
    </aside>
  );
}
