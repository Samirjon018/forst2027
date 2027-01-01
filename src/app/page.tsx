"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Copy, Lightbulb, Sparkles } from "lucide-react";
import HolidayLights from "@/components/HolidayLights";
import SnowfallCanvas from "@/components/SnowfallCanvas";
import Countdown2028 from "@/components/Countdown2028";
import GoalCard2028 from "@/components/GoalCard2028";
import HolidayMusicBar from "@/components/HolidayMusicBar";
import GreetingCardMaker from "@/components/GreetingCardMaker";
import WishesWall from "@/components/WishesWall";
import uz from "@/locales/uz.json";
import en from "@/locales/en.json";
import ru from "@/locales/ru.json";

type Lang = "uz" | "en" | "ru";

const LOCALES = { uz, en, ru } as const;

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("uz");
  const [lightsOn, setLightsOn] = useState(true);
  const [copied, setCopied] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const t = LOCALES[lang];

  useEffect(() => {
    const savedLang = window.localStorage.getItem("frost28_lang") as Lang | null;
    if (savedLang && ["uz", "en", "ru"].includes(savedLang)) {
      setLang(savedLang);
    }

    const savedLights = window.localStorage.getItem("frost28_lights");
    if (savedLights !== null) {
      setLightsOn(savedLights === "true");
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("frost28_lang", lang);
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem("frost28_lights", String(lightsOn));
  }, [lightsOn]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#070b14] text-slate-100 selection:bg-sky-400/30 selection:text-white">
      <HolidayLights enabled={lightsOn} />
      <SnowfallCanvas count={220} />

      {/* Orqa fon nurlari */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute top-1/3 right-1/5 h-96 w-96 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
      </div>

      {/* Yuqori boshqaruv paneli */}
      <header className="relative z-30 mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 pt-12 pb-4 sm:px-6">
        <div className="flex items-center gap-3">
          <img
            src="/snowflake.svg"
            alt="Snowflake"
            className="h-8 w-8 animate-spin"
            style={{ animationDuration: "18s" }}
          />
          <span className="font-mono text-sm font-bold tracking-widest text-sky-300">
            FROST28
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-white/10 bg-slate-900/75 p-1 backdrop-blur-md">
            {(["uz", "en", "ru"] as Lang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold uppercase transition ${
                  lang === code
                    ? "bg-sky-500 text-slate-950"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLightsOn((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-amber-300/50"
            >
              <Lightbulb
                className={`h-3.5 w-3.5 ${lightsOn ? "text-amber-300" : "text-slate-500"}`}
              />
              <span>{lightsOn ? t.lights.toggleOff : t.lights.toggleOn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Nusxalandi</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-sky-300" />
                  <span>Ulashish</span>
                </>
              )}
            </button>

            <HolidayMusicBar />
          </div>
        </div>
      </header>

      {/* Asosiy kontent */}
      <main className="relative z-30 mx-auto flex max-w-6xl flex-col items-center gap-14 px-4 py-10 sm:px-6 sm:py-14">
        <section ref={heroRef} className="flex max-w-4xl flex-col items-center text-center">
          <div className="hero-stagger mb-4 flex items-center gap-3">
            <img src="/pine-tree.svg" alt="Pine tree" className="h-14 w-12" />
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              2028 EDITION
            </span>
          </div>

          <h1 className="hero-stagger bg-gradient-to-b from-white via-sky-100 to-sky-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-7xl">
            {t.hero.title}
          </h1>

          <p className="hero-stagger mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            {t.hero.subtitle}
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#wishes-wall"
              className="rounded-xl border border-white/15 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-400/50"
            >
              {t.hero.ctaWish}
            </a>
            <a
              href="#card-maker"
              className="rounded-xl bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              {t.hero.ctaCard}
            </a>
          </div>
        </section>

        <Countdown2028 labels={t.countdown} targetDate="2028-01-01T00:00:00+05:00" />

        <div className="flex w-full justify-center">
          <GoalCard2028 />
        </div>

        <div id="wishes-wall" className="flex w-full justify-center">
          <WishesWall />
        </div>

        <div id="card-maker" className="flex w-full justify-center">
          <GreetingCardMaker />
        </div>
      </main>

      <footer className="relative z-30 border-t border-white/10 bg-slate-950/60 py-6 text-center text-xs text-slate-400 backdrop-blur-md">
        <p>frost28 — Built with Next.js, TypeScript, Tailwind, SCSS, GSAP, GLSL, Python, SQL &amp; GraphQL.</p>
      </footer>
    </div>
  );
}