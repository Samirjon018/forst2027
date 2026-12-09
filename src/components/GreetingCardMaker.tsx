"use client";

import { useState } from "react";
import { Check, Copy, Download, Gift, Sparkles } from "lucide-react";

const THEMES = {
  aurora: {
    label: "Aurora Sky",
    border: "border-sky-400/35",
    glow: "from-sky-500/20 via-indigo-500/10 to-transparent",
    accent: "text-sky-300",
  },
  gold: {
    label: "Royal Gold",
    border: "border-amber-300/40",
    glow: "from-amber-400/20 via-orange-500/10 to-transparent",
    accent: "text-amber-300",
  },
  emerald: {
    label: "Pine Emerald",
    border: "border-emerald-400/35",
    glow: "from-emerald-500/20 via-teal-500/10 to-transparent",
    accent: "text-emerald-300",
  },
} as const;

type ThemeKey = keyof typeof THEMES;

export default function GreetingCardMaker() {
  const [recipient, setRecipient] = useState("Do'stim");
  const [sender, setSender] = useState("Samirjon");
  const [wishText, setWishText] = useState(
    "Yangi 2027-yil sizga yangi imkoniyatlar, mustahkam sog'lik va katta yutuqlar olib kelsin!"
  );
  const [themeKey, setThemeKey] = useState<ThemeKey>("aurora");
  const [copied, setCopied] = useState(false);

  const activeTheme = THEMES[themeKey];

  const buildStandaloneHtml = () => {
    const safeRecipient = recipient.trim() || "Aziz do'stim";
    const safeSender = sender.trim() || "Samirjon";
    const safeWish =
      wishText.trim() ||
      "Yangi 2027-yil baxt, baraka va muvaffaqiyat olib kelsin!";

    return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <title>2027 Tabriknoma — ${safeRecipient}</title>
  <style>
    body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #070b14; color: #f8fafc; font-family: system-ui, sans-serif; padding: 24px; }
    .box { max-width: 520px; width: 100%; background: #0f172a; border: 1px solid rgba(125,211,252,0.3); border-radius: 24px; padding: 32px; text-align: center; }
    h1 { color: #fde68a; margin: 8px 0 16px; }
    p { color: #cbd5e1; line-height: 1.6; }
    .sign { margin-top: 20px; color: #7dd3fc; font-weight: 600; }
  </style>
</head>
<body>
  <div class="box">
    <div>FROST 2027</div>
    <h1>Yangi 2027-Yil Bilan, ${safeRecipient}!</h1>
    <p>${safeWish}</p>
    <div class="sign">— ${safeSender}</div>
  </div>
</body>
</html>`;
  };

  const handleCopyHtml = async () => {
    await navigator.clipboard.writeText(buildStandaloneHtml());
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([buildStandaloneHtml()], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "frost27-tabriknoma.html";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="w-full max-w-5xl rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Gift className="h-5 w-5 text-amber-300" />
          <h2 className="text-xl font-bold text-white sm:text-2xl">
            2027 Tabriknoma Yaratuvchi
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {(Object.keys(THEMES) as ThemeKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setThemeKey(key)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                themeKey === key
                  ? "border-sky-400 bg-sky-500/20 text-white"
                  : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
              }`}
            >
              {THEMES[key].label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
              Kimga (Ism)
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              maxLength={80}
              className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
              Kimdan (Sizning ismingiz)
            </label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              maxLength={80}
              className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
              Bayram tilagi
            </label>
            <textarea
              rows={4}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              maxLength={400}
              className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white outline-none focus:border-sky-400"
            />
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={handleDownloadHtml}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              <Download className="h-4 w-4" />
              HTML yuklab olish
            </button>

            <button
              type="button"
              onClick={handleCopyHtml}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-950/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" />
                  Nusxalandi
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  HTML kodni nusxalash
                </>
              )}
            </button>
          </div>
        </div>

        <div
          className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border bg-gradient-to-br p-7 ${activeTheme.border} ${activeTheme.glow}`}
        >
          <div>
            <div className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest ${activeTheme.accent}`}>
              <Sparkles className="h-3.5 w-3.5" />
              FROST 2027 CARD
            </div>
            <h3 className="mt-3 text-2xl font-bold text-amber-200">
              Yangi 2027-Yil Bilan, {recipient || "Do'stim"}!
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              {wishText || "Yangi yil baxt va muvaffaqiyat olib kelsin!"}
            </p>
          </div>

          <div className="mt-8 border-t border-white/10 pt-4 text-right text-sm text-slate-300">
            Tabriklovchi: <span className="font-semibold text-white">{sender || "Samirjon"}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
