"use client";

/**
 * Curb Clock — live 12-hour AM/PM status chip on Where We At.
 * Doctrine: 12-hour AM/PM always (06-08 lesson). No fake quotes; status
 * text only (Skeptical Owner review). The hour after close stays warm:
 * "call first" rather than a hard Closed, so the chip never contradicts
 * the footer's "you can still pull up" line.
 */

import { useEffect, useState } from "react";

// Locked from family intake 06-10-2026: open every day, 8 AM to 8 PM.
const OPEN_HOUR = 8;
const CLOSE_HOUR = 20;

function format12(d: Date): string {
  const h = d.getHours();
  const m = d.getMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${ampm}`;
}

export default function CurbClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    // Minutes-precision display: tick at most twice a minute
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return (
      <div
        className="mono"
        style={{
          marginTop: 24,
          padding: "12px 14px",
          border: "1px solid rgba(26,23,20,0.18)",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          color: "var(--ink-soft)",
        }}
      >
        Checking hours…
      </div>
    );
  }

  const h = now.getHours();
  const open = h >= OPEN_HOUR && h < CLOSE_HOUR;
  const lateWindow = h >= CLOSE_HOUR && h < CLOSE_HOUR + 2;

  const chip = open
    ? "● Open now"
    : lateWindow
      ? "◐ Past 8"
      : "○ Closed";
  const line = open
    ? "In the bay until 8 PM"
    : lateWindow
      ? "Call first, might still be out there"
      : "Back at 8 AM";

  return (
    <div
      style={{
        marginTop: 26,
        padding: "16px 18px",
        border: "1px solid rgba(26,23,20,0.18)",
        background: "rgba(26,23,20,0.03)",
        display: "inline-flex",
        flexDirection: "column",
        gap: 6,
        maxWidth: 320,
      }}
    >
      <span
        className="mono"
        style={{
          color: open ? "var(--accent-ink)" : "var(--ink-soft)",
        }}
      >
        {chip} · {format12(now)}
      </span>
      <span
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 17,
          color: "var(--ink)",
        }}
      >
        {line}.
      </span>
      <span className="mono" style={{ color: "var(--ink-soft)", marginTop: 4 }}>
        Every day · 8 AM to 8 PM
      </span>
    </div>
  );
}
