"use client";

import "@/styles/holiday-lights.scss";

const BULB_COLORS = ["red", "gold", "emerald", "cyan", "purple"] as const;

export default function HolidayLights({ enabled = true }: { enabled?: boolean }) {
  if (!enabled) return null;

  return (
    <div className="holiday-wire" aria-hidden="true">
      {Array.from({ length: 24 }).map((_, index) => {
        const color = BULB_COLORS[index % BULB_COLORS.length];
        return (
          <span
            key={index}
            className={`holiday-bulb holiday-bulb--${color}`}
          />
        );
      })}
    </div>
  );
}
