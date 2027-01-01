"use client";

import { useRef, useState } from "react";
import { Download, Sparkles } from "lucide-react";

export default function GoalCard2028() {
  const [name, setName] = useState("Samirjon");
  const [goal, setGoal] = useState("2028-yilda yangi loyihalar va katta natijalar.");
  const cardCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleDownloadPng = () => {
    const canvas = cardCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 1080;
    canvas.height = 608;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#070b14");
    grad.addColorStop(0.55, "#0f1e38");
    grad.addColorStop(1, "#1e1b4b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
    ctx.lineWidth = 4;
    ctx.strokeRect(32, 32, canvas.width - 64, canvas.height - 64);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 28px monospace";
    ctx.fillText("FROST28 • 2028 EDITION", 76, 112);

    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 56px sans-serif";
    ctx.fillText(`${name || "Do‘st"} — 2028 Maqsadi`, 76, 210);

    ctx.fillStyle = "#cbd5e1";
    ctx.font = "34px sans-serif";
    const words = (goal || "Yangi yil muborak!").split(" ");
    let line = "";
    let y = 300;
    for (const word of words) {
      const testLine = line + word + " ";
      if (ctx.measureText(testLine).width > 920) {
        ctx.fillText(line.trim(), 76, y);
        line = word + " ";
        y += 48;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) ctx.fillText(line.trim(), 76, y);

    ctx.fillStyle = "#38bdf8";
    ctx.font = "24px monospace";
    ctx.fillText("UTC+5 • Tashkent / Samarkand", 76, 525);

    const link = document.createElement("a");
    link.download = "frost28-goal-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="w-full max-w-4xl rounded-2xl border border-white/10 bg-slate-900/65 p-6 backdrop-blur-md">
      <div className="mb-4 flex items-center gap-2 text-amber-200">
        <Sparkles className="h-4 w-4" />
        <h2 className="text-sm font-bold uppercase tracking-wider">
          2028 Tilak / Maqsad Kartochkasi
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ismingiz"
          className="rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
        />
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="2028-yilgi maqsadingiz"
          className="rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-400/20 bg-slate-950/60 p-4">
        <div>
          <p className="font-mono text-xs text-amber-300">FROST28 • {name || "Mehmon"}</p>
          <p className="mt-1 text-sm text-slate-200">{goal}</p>
        </div>

        <button
          type="button"
          onClick={handleDownloadPng}
          className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          <Download className="h-4 w-4" />
          <span>PNG yuklab olish</span>
        </button>
      </div>

      <canvas ref={cardCanvasRef} className="hidden" />
    </section>
  );
}