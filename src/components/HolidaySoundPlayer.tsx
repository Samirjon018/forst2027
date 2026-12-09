"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

// Muloyim qishki ohang notalari (Hz)
const CHIME_NOTES = [523.25, 659.25, 783.99, 1046.5, 783.99, 659.25, 587.33, 880.0];

export default function HolidaySoundPlayer({
  playLabel = "Bayram ohangi: Yoqish",
  stopLabel = "Bayram ohangi: O'chirish",
}: {
  playLabel?: string;
  stopLabel?: string;
}) {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  const playNote = (freq: number) => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 1.2);
  };

  useEffect(() => {
    if (!playing) {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    playNote(CHIME_NOTES[stepRef.current % CHIME_NOTES.length]);
    stepRef.current += 1;

    intervalRef.current = window.setInterval(() => {
      const note = CHIME_NOTES[stepRef.current % CHIME_NOTES.length];
      playNote(note);
      stepRef.current += 1;
    }, 950);

    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [playing]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setPlaying((prev) => !prev)}
      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-sky-400/50 hover:text-sky-200"
    >
      {playing ? (
        <Volume2 className="h-4 w-4 text-emerald-400" />
      ) : (
        <VolumeX className="h-4 w-4 text-slate-400" />
      )}
      <span>{playing ? stopLabel : playLabel}</span>
    </button>
  );
}
