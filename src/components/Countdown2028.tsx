"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Clock, History, Sparkles, Volume2, VolumeX } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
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

const TARGET_2028 = "2028-01-01T00:00:00+05:00";
const ARCHIVE_2027 = "2027-01-01T00:00:00+05:00";

function calcTimeLeft(targetMs: number): TimeLeft {
  const rawDiff = targetMs - Date.now();
  const isOver = rawDiff <= 0;
  const diff = Math.max(0, rawDiff);

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    totalSeconds: Math.floor(diff / 1000),
    isOver,
  };
}

const INITIAL_TIME: TimeLeft = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  totalSeconds: 0,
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
  targetDate = TARGET_2028,
}: Countdown2028Props) {
  const [archiveMode, setArchiveMode] = useState(false);
  const activeTarget = archiveMode ? ARCHIVE_2027 : targetDate;
  const targetMs = useMemo(() => new Date(activeTarget).getTime(), [activeTarget]);

  const [mounted, setMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME);
  const [celebrating, setCelebrating] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [tashkentClock, setTashkentClock] = useState("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const triggeredRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const playBoomSound = (intensity = 1) => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioContextClass =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        void ctx.resume();
      }

      const duration = 0.35 * intensity;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + duration);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(Math.min(0.25, 0.14 * intensity), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
    } catch {
      // Brauzer audio cheklovlari jim o'tkazib yuboriladi
    }
  };

  useEffect(() => {
    triggeredRef.current = false;
    setCelebrating(false);
  }, [targetMs]);

  useEffect(() => {
    setMounted(true);

    const updateClocks = () => {
      const next = calcTimeLeft(targetMs);
      setTimeLeft(next);

      const nowTz = new Intl.DateTimeFormat("uz-UZ", {
        timeZone: "Asia/Tashkent",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }).format(new Date());
      setTashkentClock(nowTz);

      if (next.isOver && !triggeredRef.current) {
        triggeredRef.current = true;
        setCelebrating(true);
        playBoomSound(1.4);
      }
    };

    updateClocks();
    const timer = window.setInterval(updateClocks, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs, soundEnabled]);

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

    const spawnBurst = (cx: number, cy: number, finale = false) => {
      const count = finale ? 76 : 48;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = (finale ? 2.2 : 1.5) + Math.random() * (finale ? 6.5 : 5.2);
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.8 + Math.random() * 2.4,
          decay: 0.011 + Math.random() * 0.012,
        });
      }
      playBoomSound(finale ? 1.35 : 0.8);
    };

    const isFinale = timeLeft.isOver;
    spawnBurst(canvas.width * 0.28, canvas.height * 0.35, isFinale);
    spawnBurst(canvas.width * 0.5, canvas.height * 0.25, isFinale);
    spawnBurst(canvas.width * 0.72, canvas.height * 0.35, isFinale);

    const burstInterval = window.setInterval(() => {
      const x = canvas.width * (0.15 + Math.random() * 0.7);
      const y = canvas.height * (0.15 + Math.random() * 0.42);
      spawnBurst(x, y, isFinale);
    }, isFinale ? 600 : 900);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter((p) => p.alpha > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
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
  }, [celebrating, timeLeft.isOver]);

  const isFinalTen = !timeLeft.isOver && timeLeft.totalSeconds > 0 && timeLeft.totalSeconds <= 10;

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
          {archiveMode ? "2027 ARXIV (TEST)" : labels.badge}
        </p>
      ) : null}

      {celebrating ? (
        <div className="rounded-2xl border border-amber-300/35 bg-slate-900/80 p-8 text-center backdrop-blur-md">
          <p className="bg-gradient-to-r from-amber-200 via-sky-200 to-pink-200 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl">
            {archiveMode ? "2027-yil arxivi 🎉" : labels?.celebrate ?? "2028-yil muborak! 🎉"}
          </p>
        </div>
      ) : (
        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
          {units.map((unit) => (
            <div
              key={unit.label}
              className={`group relative overflow-hidden rounded-2xl border bg-slate-900/65 p-5 text-center backdrop-blur-md transition ${
                isFinalTen
                  ? "animate-pulse border-amber-300/60 shadow-[0_0_28px_rgba(251,191,36,0.25)]"
                  : "border-white/10 hover:border-sky-400/40"
              }`}
            >
              <div className="pointer-events-none absolute -top-12 left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-sky-400/10 blur-2xl" />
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

      {/* Vaqt sinxronizatsiyasi + boshqaruv tugmalari */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/70 px-3 py-1.5 font-mono text-xs text-sky-200">
          <Clock className="h-3.5 w-3.5 text-sky-400" />
          <span>Toshkent / Samarqand UTC+5: {tashkentClock || "--:--:--"}</span>
        </span>

        <button
          type="button"
          onClick={() => setCelebrating((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-amber-300/40 hover:text-amber-200"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          <span>{celebrating ? "Mushakbozlikni to‘xtatish" : "Mushakbozlikni sinash"}</span>
        </button>

        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-sky-300/40 hover:text-sky-200"
        >
          {soundEnabled ? (
            <Volume2 className="h-3.5 w-3.5 text-sky-300" />
          ) : (
            <VolumeX className="h-3.5 w-3.5 text-slate-500" />
          )}
          <span>{soundEnabled ? "Ovoz yoqilgan" : "Ovoz o‘chiq"}</span>
        </button>

        <button
          type="button"
          onClick={() => setArchiveMode((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-purple-300/40 hover:text-purple-200"
        >
          <History className="h-3.5 w-3.5 text-purple-300" />
          <span>{archiveMode ? "2028 ga qaytish" : "2027 arxivi (test)"}</span>
        </button>
      </div>
    </div>
  );
}