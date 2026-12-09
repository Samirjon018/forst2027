"use client";

import { useEffect, useRef, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface CountdownLabels {
  badge?: string;
  days?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  celebrate?: string;
}

interface Countdown2027Props {
  labels?: CountdownLabels;
}

const TARGET_DATE = new Date("2027-01-01T00:00:00").getTime();

function calcTimeLeft(): TimeLeft {
  const diff = Math.max(0, TARGET_DATE - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const INITIAL_TIME: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export default function Countdown2027({ labels }: Countdown2027Props) {
  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME);
  const secondsRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calcTimeLeft());
    const timer = window.setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: labels?.days ?? "Kun", value: mounted ? String(timeLeft.days) : "--", isSec: false },
    { label: labels?.hours ?? "Soat", value: mounted ? pad(timeLeft.hours) : "--", isSec: false },
    { label: labels?.minutes ?? "Daqiqa", value: mounted ? pad(timeLeft.minutes) : "--", isSec: false },
    { label: labels?.seconds ?? "Soniya", value: mounted ? pad(timeLeft.seconds) : "--", isSec: true },
  ];

  return (
    <div className="w-full max-w-4xl space-y-3">
      {labels?.badge ? (
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-amber-200/90">
          {labels.badge}
        </p>
      ) : null}
      <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/65 p-5 text-center backdrop-blur-md transition hover:border-sky-400/40"
          >
            <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-sky-400/10 blur-2xl transition-opacity group-hover:opacity-100" />
            <span
              ref={unit.isSec ? secondsRef : undefined}
              suppressHydrationWarning
              className="block font-mono text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              {unit.value}
            </span>
            <span className="mt-2 block text-xs font-medium uppercase tracking-widest text-slate-400">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}