"use client";

import { useEffect, useState } from "react";
import { Heart, MessageSquareHeart, Send, Sparkles } from "lucide-react";

interface WishItem {
  id: string;
  author: string;
  message: string;
  likes: number;
  createdAt: string;
}

const STORAGE_KEY = "frost27_wishes_wall_v1";
const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") || "";

const INITIAL_WISHES: WishItem[] = [
  { id: "wish-1", author: "Samirjon", message: "2027-yil har bir loyihada toza kod, tez deploy va katta muvaffaqiyatlar yili bo'lsin!", likes: 12, createdAt: "2027 Edition" },
  { id: "wish-2", author: "Aziza", message: "Yangi yilda barcha orzular amalga oshsin, oilamizda fayz, baraka va xotirjamlik hukm sursin.", likes: 9, createdAt: "2027 Edition" },
  { id: "wish-3", author: "Temur", message: "O'rganishdan aslo to'xtamaylik - 2027-yil yangi bilimlar va dadil g'oyalar yili bo'lsin!", likes: 7, createdAt: "2027 Edition" },
];

export default function WishesWall() {
  const [wishes, setWishes] = useState<WishItem[]>(INITIAL_WISHES);
  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const saveLocal = (next: WishItem[]) => {
    setWishes(next);
    try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch {}
  };

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishItem[];
        if (Array.isArray(parsed) && parsed.length > 0) setWishes(parsed);
      }
    } catch {}

    if (!API_BASE) return;
    fetch(`${API_BASE}/api/wishes`)
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("API error"))))
      .then((data: WishItem[]) => { if (Array.isArray(data) && data.length > 0) saveLocal(data); })
      .catch(() => {});
  }, []);

  const handleAddWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMessage = message.trim();
    if (!cleanMessage || submitting) return;
    setSubmitting(true);
    const cleanAuthor = author.trim() || "Mehmon";

    try {
      if (API_BASE) {
        const res = await fetch(`${API_BASE}/api/wishes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ author: cleanAuthor, message: cleanMessage }),
        });
        if (res.ok) {
          const created = (await res.json()) as WishItem;
          saveLocal([created, ...wishes]);
          setLikedIds((prev) => (prev.includes(created.id) ? prev : [...prev, created.id]));
          setMessage("");
          return;
        }
      }
      const fallbackWish: WishItem = { id: `wish-${Date.now()}`, author: cleanAuthor, message: cleanMessage, likes: 1, createdAt: "Hozirgina" };
      saveLocal([fallbackWish, ...wishes]);
      setLikedIds((prev) => (prev.includes(fallbackWish.id) ? prev : [...prev, fallbackWish.id]));
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleLike = async (id: string) => {
    const alreadyLiked = likedIds.includes(id);
    const delta = alreadyLiked ? -1 : 1;
    const updated = wishes.map((item) => item.id === id ? { ...item, likes: Math.max(0, item.likes + delta) } : item);
    saveLocal(updated);
    setLikedIds((prev) => alreadyLiked ? prev.filter((x) => x !== id) : [...prev, id]);

    if (API_BASE) {
      try {
        const res = await fetch(`${API_BASE}/api/wishes/${encodeURIComponent(id)}/like?delta=${delta}`, { method: "POST" });
        if (res.ok) {
          const serverItem = (await res.json()) as WishItem;
          saveLocal(updated.map((item) => (item.id === id ? serverItem : item)));
        }
      } catch {}
    }
  };

  return (
    <section id="wishes-wall" className="w-full max-w-5xl rounded-3xl border border-white/10 bg-slate-900/60 p-6 backdrop-blur-md sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <MessageSquareHeart className="h-5 w-5 text-sky-300" />
          <h2 className="text-xl font-bold text-white sm:text-2xl">2027 Tilaklar Devori</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/25 bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-200">
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          {wishes.length} ta tilak
        </span>
      </div>
      <form onSubmit={handleAddWish} className="mb-8 grid gap-3 sm:grid-cols-3">
        <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Ismingiz (masalan, Sardor)" maxLength={50} className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400" />
        <input type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Yangi 2027-yil uchun tilagingizni yozing..." maxLength={240} required className="rounded-xl border border-white/10 bg-slate-950/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-sky-400" />
        <button type="submit" disabled={submitting} className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:opacity-60">
          <Send className="h-4 w-4" />
          {submitting ? "Yuborilmoqda..." : "Tilak qoldirish"}
        </button>
      </form>
      <div className="grid gap-4 md:grid-cols-3">
        {wishes.map((wish) => {
          const isLiked = likedIds.includes(wish.id);
          return (
            <article key={wish.id} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-950/70 p-5 transition hover:border-sky-400/35">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-amber-200">{wish.author}</span>
                  <span className="text-[11px] text-slate-400">{wish.createdAt}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">{wish.message}</p>
              </div>
              <div className="mt-5 flex items-center justify-end border-t border-white/10 pt-3">
                <button type="button" onClick={() => handleToggleLike(wish.id)} className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${isLiked ? "border-rose-400/50 bg-rose-500/20 text-rose-200" : "border-white/10 bg-slate-900/70 text-slate-300 hover:border-rose-400/40 hover:text-white"}`}>
                  <Heart className={`h-3.5 w-3.5 ${isLiked ? "fill-rose-400 text-rose-400" : "text-rose-300"}`} />
                  <span>{wish.likes}</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}