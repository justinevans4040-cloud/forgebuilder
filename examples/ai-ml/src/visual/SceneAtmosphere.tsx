import { useEffect, useMemo, useRef, type CSSProperties } from "react";

const EMBER_COUNT = 18;

/** Soft procedural fire snaps — quiet, no audio asset. */
export function useQuietFireSnap(active: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let armed = false;

    const arm = () => {
      armed = true;
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
    window.addEventListener("pointerdown", arm, { once: true });
    window.addEventListener("keydown", arm, { once: true });

    const snap = () => {
      if (cancelled || !armed || document.hidden) return;
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = ctxRef.current ?? new AudioCtx();
      ctxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();

      const duration = 0.045 + Math.random() * 0.06;
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        const t = i / data.length;
        const envelope = Math.exp(-t * (14 + Math.random() * 10));
        data[i] = (Math.random() * 2 - 1) * envelope;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900 + Math.random() * 1400;
      filter.Q.value = 0.7;
      const gain = ctx.createGain();
      gain.gain.value = 0.018 + Math.random() * 0.012;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    };

    const loop = () => {
      snap();
      const wait = 1800 + Math.random() * 4200;
      timerRef.current = window.setTimeout(loop, wait);
    };
    timerRef.current = window.setTimeout(loop, 1200 + Math.random() * 1600);

    return () => {
      cancelled = true;
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      void ctxRef.current?.close();
      ctxRef.current = null;
    };
  }, [active]);
}

export function SceneEmbers() {
  const embers = useMemo(
    () =>
      Array.from({ length: EMBER_COUNT }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 17) % 88)}%`,
        delay: `${(i * 0.37) % 6}s`,
        duration: `${7 + (i % 5) * 1.4}s`,
        size: `${2 + (i % 3)}px`,
        drift: `${(i % 2 === 0 ? -1 : 1) * (8 + (i % 4) * 4)}px`,
        glow: i % 3 === 0 ? "ember-hot" : "ember-soft",
      })),
    [],
  );

  return (
    <div className="scene-embers" aria-hidden data-testid="ff-scene-embers">
      {embers.map((e) => (
        <span
          key={e.id}
          className={`scene-ember ${e.glow}`}
          style={
            {
              left: e.left,
              width: e.size,
              height: e.size,
              animationDelay: e.delay,
              animationDuration: e.duration,
              "--ember-drift": e.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
