"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipForward } from "lucide-react";

interface LocalTrack {
  id: string;
  shortLabel: string;
  src: string;
}

const TRACKS: LocalTrack[] = [
  {
    id: "jingle-bells",
    shortLabel: "Jingle Bells",
    src: "/jingle-bells.mp3",
  },
  {
    id: "holiday-song",
    shortLabel: "2-Musiqa",
    src: "/holiday-song.mp3",
  },
  {
    id: "last-christmas",
    shortLabel: "Last Christmas",
    src: "/last-christmas.mp3",
  },
];

export default function HolidayMusicBar() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[trackIndex];

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }, [playing, trackIndex]);

  const selectTrack = (idx: number) => {
    setTrackIndex(idx);
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    setPlaying(true);
  };

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/75 px-2.5 py-1 text-xs text-slate-200 backdrop-blur-md">
      <audio ref={audioRef} src={currentTrack.src} loop preload="auto" />

      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause" : "Play"}
        className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-400 text-slate-950 transition hover:bg-sky-300"
      >
        {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3 translate-x-[0.5px]" />}
      </button>

      {TRACKS.map((trk, idx) => (
        <button
          key={trk.id}
          type="button"
          onClick={() => selectTrack(idx)}
          className={`rounded-full px-2 py-0.5 text-[11px] font-medium transition ${
            idx === trackIndex
              ? "bg-amber-300/20 text-amber-200 ring-1 ring-amber-300/40"
              : "text-slate-300 hover:bg-white/10"
          }`}
        >
          {trk.shortLabel}
        </button>
      ))}

      <button
        type="button"
        onClick={() => selectTrack((trackIndex + 1) % TRACKS.length)}
        title="Keyingi musiqa"
        className="flex h-6 w-6 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10"
      >
        <SkipForward className="h-3 w-3" />
      </button>
    </div>
  );
}