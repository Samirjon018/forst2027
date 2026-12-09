"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Sparkles } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNewYear: boolean;
}

const TARGET_DATE = new Date("2027-01-01T00:00:00").getTime();

function calculateTimeLeft(): TimeLeft {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isNewYear: true,
    };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isNewYear: false,
  };
}

function pad(num: number): string {
  return String(num).padStart(2, "0");
}

export default function Countdown2027({
  labels = {
    badge: "2027-YILGA TESKARI SANOQ",
    days: "Kun",
    hours: "Soat",
    minutes: "Daqiqa",
    seconds: "Soniya",
    celebrate: "Yangi 2027-Yil Bilan!",
  },
}: {
  labels?: {
    badge: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
    celebrate: string;
  };
}) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const secondsRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".countdown-card", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!secondsRef.current) return;
    gsap.fromTo(
      secondsRef.current,
      { scale: 1.14, color: "#7dd3fc" },
      { scale: 1, color: "#ffffff", duration: 0.35, ease: "power2.out" }
    );
  }, [timeLeft.seconds]);

  if (timeLeft.isNewYear) {
    return (
      <div className="rounded-2xl border border-amber-300/30 bg-slate-900/70 p-8 text-center backdrop-blur-md">
        <p className="text-3xl font-bold text-amber-300 md:text-5xl">
          {labels.celebrate}
        </p>
      </div>
    );
  }

  const units = [
    { value: pad(timeLeft.days), label: labels.days, isSec: false },
    { value: pad(timeLeft.hours), label: labels.hours, isSec: false },
    { value: pad(timeLeft.minutes), label: labels.minutes, isSec: false },
    { value: pad(timeLeft.seconds), label: labels.seconds, isSec: true },
  ];

  return (
    <div ref={containerRef} className="w-full max-w-4xl">
      <div className="mb-5 flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-950/50 px-4 py-1.5 text-xs font-medium tracking-wider text-sky-200 backdrop-blur-sm">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          {labels.badge}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="countdown-card group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/65 p-5 text-center shadow-xl backdrop-blur-md transition-colors hover:border-sky-400/40 sm:p-7"
          >
            <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-sky-400/10 blur-2xl transition-opacity group-hover:opacity-100" />
            <span
              ref={unit.isSec ? secondsRef : undefined}
              className="block font-mono text-4xl font-bold tracking-tight text-white sm:text-6xl"
            >
              {unit.value}
            </span>
            <span className="mt-2 block text-xs font-medium uppercase tracking-widest text-slate-400 sm:text-sm">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
