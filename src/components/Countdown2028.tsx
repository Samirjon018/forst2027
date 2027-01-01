"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}

export interface CountdownLabels {
  badge?: string;
  days?: string;
  hours?: string;
  minutes?: string;
  seconds?: string;
  celebrate?: string;
}

interface Countdown2028Props {
  labels?: CountdownLabels;
  targetDate?: string;
}

const DEFAULT_TARGET = "2028-01-01T00:00:00+05:00";

function calcTimeLeft(targetMs: number): TimeLeft {
  const rawDiff = targetMs - Date.now();
  const isOver = rawDiff <= 0;
  const diff = Math.max(0, rawDiff);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isOver,
  };
}

const INITIAL_TIME: TimeLeft = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isOver: false,
};

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  decay: number;
}

const COLORS = ["#38bdf8", "#fbbf24", "#f472b6", "#a78bfa", "#34d399", "#ffffff"];

export default function Countdown2028({
  labels,
  targetDate = DEFAULT_TARGET,
}: Countdown2028Props) {
  const targetMs = new Date(targetDate).getTime();

  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME);
  const [celebrating, setCelebrating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggeredRef = useRef(false);

  // Taymer
  useEffect(() => {
    setMounted(true);

    const tick = () => {
      const next = calcTimeLeft(targetMs);
      setTimeLeft(next);

      if (next.isOver && !triggeredRef.current) {
        triggeredRef.current = true;
        setCelebrating(true);
      }
    };

    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  // Mushakbozlik (Canvas API)
  useEffect(() => {
    if (!celebrating || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let particles: Particle[] = [];
    let animationId = 0;

    const spawnBurst = (cx: number, cy: number) => {
      const count = 48;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 1.5 + Math.random() * 5.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.8 + Math.random() * 2.2,
          decay: 0.012 + Math.random() * 0.012,
        });
      }
    };

    // Darhol 3 ta salyut otish
    spawnBurst(canvas.width * 0.3, canvas.height * 0.35);
    spawnBurst(canvas.width * 0.5, canvas.height * 0.25);
    spawnBurst(canvas.width * 0.7, canvas.height * 0.35);

    const burstInterval = window.setInterval(() => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.15 + Math.random() * 0.4);
      spawnBurst(x, y);
    }, 850);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.alpha > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06; // gravitatsiya
        p.vx *= 0.985;
        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animationId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.clearInterval(burstInterval);
      window.cancelAnimationFrame(animationId);
    };
  }, [celebrating]);

  const units = [
    { label: labels?.days ?? "Kun", value: mounted ? String(timeLeft.days) : "--" },
    { label: labels?.hours ?? "Soat", value: mounted ? pad(timeLeft.hours) : "--" },
    { label: labels?.minutes ?? "Daqiqa", value: mounted ? pad(timeLeft.minutes) : "--" },
    { label: labels?.seconds ?? "Soniya", value: mounted ? pad(timeLeft.seconds) : "--" },
  ];

  return (
    <div className="w-full max-w-4xl space-y-4">
      {celebrating && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 z-50"
          aria-hidden="true"
        />
      )}

      {labels?.badge ? (
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-amber-200/90">
          {labels.badge}
        </p>
      ) : null}

      {celebrating ? (
        <div className="rounded-2xl border border-amber-300/30 bg-slate-900/75 p-8 text-center backdrop-blur-md">
          <p className="bg-gradient-to-r from-amber-200 via-sky-200 to-pink-200 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl">
            {labels?.celebrate ?? "2028-yil muborak! 🎉"}
          </p>
        </div>
      ) : (
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/65 p-5 text-center backdrop-blur-md transition hover:border-sky-400/40"
            >
              <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-sky-400/10 blur-2xl transition-opacity group-hover:opacity-100" />
              <span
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
      )}

      {/* Sinov tugmasi */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={() => setCelebrating((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          <span>{celebrating ? "Mushakbozlikni to‘xtatish" : "Mushakbozlikni sinash"}</span>
        </button>
      </div>
    </div>
  );
}