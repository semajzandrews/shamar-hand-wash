"use client";

/**
 * Masthead stage: wipe-to-reveal panel + the washable wordmark + the
 * "% CLEAN" folio meter + the one-time gesture hint.
 *
 * THE WORDMARK GETS WASHED: a canvas overlay aligned over the DOM h1
 * (located by #wordmark) draws a dusty matte copy of SHAMAR'S in the same
 * Bodoni at the same size. Wipe strokes from the panel erase it in sync, so
 * the visitor washes the brand name clean letter by letter. It re-soils on
 * the same ~28s clock. Reduced-motion / no-JS: overlay never mounts, the
 * clean DOM wordmark simply shows.
 *
 * THE CLEAN METER: the panel reports its cleared fraction; a Geist Mono chip
 * reads "PANEL 38% CLEAN" and flips to "SHE'S READY · TAP TO CALL" at 99%.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import WipeReveal from "./WipeReveal";

const RESOIL_ALPHA = 0.012;

export default function MastheadStage({
  src,
  phoneHref,
}: {
  src: string;
  phoneHref: string;
}) {
  const [wiped, setWiped] = useState(false);
  const [clean, setClean] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLCanvasElement>(null);
  const strokeRef = useRef<(x: number, y: number, vx: number, vy: number) => void>(
    () => {},
  );

  const onFirstWipe = useCallback(() => setWiped(true), []);
  const onStroke = useCallback(
    (x: number, y: number, vx: number, vy: number) =>
      strokeRef.current(x, y, vx, vy),
    [],
  );
  const onCleanRatio = useCallback((r: number) => setClean(r), []);

  // ── Washable wordmark overlay ──────────────────────────────────────────
  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const stage = stageRef.current;
    const mark = markRef.current;
    const h1 = document.getElementById("wordmark");
    if (!stage || !mark || !h1) return;

    const ctx = mark.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    // Brush bleed so strokes erase past the glyph edges
    const PAD = 60;
    let offX = 0;
    let offY = 0;
    let disposed = false;
    let raf = 0;
    let dustyText: HTMLCanvasElement | null = null;

    function layout() {
      const sr = stage!.getBoundingClientRect();
      const hr = h1!.getBoundingClientRect();
      offX = hr.left - sr.left - PAD;
      offY = hr.top - sr.top - PAD;
      mark!.style.left = `${offX}px`;
      mark!.style.top = `${offY}px`;
      mark!.style.width = `${hr.width + PAD * 2}px`;
      mark!.style.height = `${hr.height + PAD * 2}px`;
      mark!.width = Math.floor((hr.width + PAD * 2) * dpr);
      mark!.height = Math.floor((hr.height + PAD * 2) * dpr);
      paintDusty(hr);
      ctx!.drawImage(dustyText!, 0, 0);
    }

    function paintDusty(hr: DOMRect) {
      const cs = getComputedStyle(h1!);
      dustyText = document.createElement("canvas");
      dustyText.width = mark!.width;
      dustyText.height = mark!.height;
      const dtx = dustyText.getContext("2d")!;
      dtx.font = `${cs.fontStyle} ${cs.fontWeight} ${parseFloat(cs.fontSize) * dpr}px ${cs.fontFamily}`;
      dtx.textBaseline = "middle";
      dtx.textAlign = "center";
      // Dusty matte: desaturated bone with a road-film brown undertone
      dtx.fillStyle = "rgba(141,131,115,0.96)";
      const letterSpacing = parseFloat(cs.letterSpacing) || 0;
      if ("letterSpacing" in dtx)
        (dtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${letterSpacing * dpr}px`;
      // Metric-true vertical centering: center the font bounding box the
      // way CSS centers the line box, instead of a hand-tuned em fudge.
      dtx.textBaseline = "alphabetic";
      const metrics = dtx.measureText(h1!.textContent || "");
      const asc = metrics.fontBoundingBoxAscent ?? parseFloat(cs.fontSize) * dpr * 0.8;
      const desc = metrics.fontBoundingBoxDescent ?? parseFloat(cs.fontSize) * dpr * 0.2;
      dtx.fillText(
        h1!.textContent || "",
        dustyText.width / 2,
        dustyText.height / 2 + (asc - desc) / 2,
      );
      // Grit speckle inside the letters
      dtx.globalCompositeOperation = "source-atop";
      dtx.globalAlpha = 0.14;
      for (let i = 0; i < (dustyText.width * dustyText.height) / 3200; i++) {
        dtx.fillStyle = Math.random() > 0.5 ? "#6e655a" : "#b3a791";
        dtx.beginPath();
        dtx.arc(
          Math.random() * dustyText.width,
          Math.random() * dustyText.height,
          (0.4 + Math.random() * 1.2) * dpr,
          0,
          Math.PI * 2,
        );
        dtx.fill();
      }
      dtx.globalAlpha = 1;
      dtx.globalCompositeOperation = "source-over";
    }

    strokeRef.current = (x, y, vx, vy) => {
      // Stage CSS px → mark canvas px
      const cx = (x - offX) * dpr;
      const cy = (y - offY) * dpr;
      if (
        cx < -80 * dpr ||
        cy < -80 * dpr ||
        cx > mark!.width + 80 * dpr ||
        cy > mark!.height + 80 * dpr
      )
        return;
      const r = (stage!.clientWidth < 480 ? 52 : 78) * dpr;
      ctx!.save();
      ctx!.globalCompositeOperation = "destination-out";
      const grad = ctx!.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, "rgba(0,0,0,0.9)");
      grad.addColorStop(0.6, "rgba(0,0,0,0.5)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx!.fillStyle = grad;
      const mag = Math.hypot(vx, vy) || 1;
      ctx!.beginPath();
      ctx!.ellipse(
        cx,
        cy,
        r,
        r * 0.72,
        Math.atan2(vy, vx),
        0,
        Math.PI * 2,
      );
      ctx!.fill();
      ctx!.restore();
    };

    let lastTick = 0;
    function frame(now: number) {
      if (disposed) return;
      raf = requestAnimationFrame(frame);
      if (now - lastTick < 33) return;
      lastTick = now;
      if (dustyText) {
        ctx!.save();
        ctx!.globalAlpha = RESOIL_ALPHA;
        ctx!.drawImage(dustyText, 0, 0);
        ctx!.restore();
      }
    }

    // Fonts must be ready AND the h1 entrance animation settled before
    // measuring — measuring mid-reveal bakes the translateY offset into the
    // overlay and the dusty copy ghosts below the real wordmark.
    let ro: ResizeObserver | null = null;
    const h1Settled = new Promise<void>((res) => {
      const cs = getComputedStyle(h1!);
      if (cs.animationName === "none" || (cs.opacity === "1" && cs.transform === "none")) {
        res();
        return;
      }
      h1!.addEventListener("animationend", () => res(), { once: true });
      setTimeout(res, 2800); // reveal-done force-finishes at 2.5s
    });
    Promise.all([document.fonts.ready, h1Settled]).then(() => {
      if (disposed) return;
      layout();
      ro = new ResizeObserver(() => layout());
      ro.observe(h1!);
      ro.observe(stage!);
      raf = requestAnimationFrame(frame);
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro?.disconnect();
      strokeRef.current = () => {};
    };
  }, []);

  const pct = Math.min(99, Math.round(clean * 100));
  const ready = clean >= 0.97;

  return (
    <div ref={stageRef} style={{ position: "absolute", inset: 0 }}>
      <WipeReveal
        src={src}
        onFirstWipe={onFirstWipe}
        onStroke={onStroke}
        onCleanRatio={onCleanRatio}
      />
      {/* Legibility scrim above the panel, below the wordmark overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(11,10,8,0.72) 0%, rgba(11,10,8,0.18) 30%, rgba(11,10,8,0.22) 62%, rgba(11,10,8,0.88) 100%)",
          pointerEvents: "none",
        }}
      />
      {/* The dusty wordmark overlay — washes off in sync with the panel */}
      <canvas
        ref={markRef}
        aria-hidden
        style={{ position: "absolute", pointerEvents: "none", zIndex: 3 }}
      />
      {/* % CLEAN folio meter */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          right: 24,
          bottom: 138,
          zIndex: 3,
          pointerEvents: ready ? "auto" : "none",
        }}
      >
        <a
          href={ready ? phoneHref : undefined}
          className="mono"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
            padding: "9px 15px",
            minHeight: 44,
            borderRadius: 999,
            background: ready ? "var(--accent)" : "rgba(11,10,8,0.55)",
            color: ready ? "var(--bg)" : "var(--muted)",
            border: ready
              ? "1px solid var(--accent)"
              : "1px solid rgba(242,237,226,0.18)",
            backdropFilter: "blur(4px)",
            transition:
              "background var(--dur-page) var(--ease-page), color var(--dur-page) var(--ease-page)",
            opacity: wiped || ready ? 1 : 0.55,
          }}
        >
          <span
            style={{
              width: 5,
              height: 5,
              borderRadius: "50%",
              background: ready ? "var(--bg)" : "var(--accent)",
              flexShrink: 0,
            }}
          />
          {ready ? "She's ready · tap to call" : `Panel ${pct}% clean`}
        </a>
      </div>
      {/* Gesture hint: fades after first wipe */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 86,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          opacity: wiped ? 0 : 1,
          transition: "opacity 900ms var(--ease-pass)",
          zIndex: 3,
        }}
      >
        <span
          className="mono"
          style={{
            color: "var(--accent-glow)",
            background: "rgba(11,10,8,0.55)",
            border: "1px solid rgba(255,176,113,0.25)",
            padding: "9px 14px",
            borderRadius: 999,
            backdropFilter: "blur(4px)",
            display: "inline-flex",
            alignItems: "center",
            gap: 9,
          }}
        >
          <HandGlyph />
          Run your finger across the hood
        </span>
      </div>
    </div>
  );
}

function HandGlyph() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ animation: "hint-sweep 2.4s var(--ease-pass) infinite" }}
    >
      <path d="M12 6 L12 14 Q12 16 14 16 L18 16 Q20 16 20 14 L20 6" opacity="0.6" />
      <path d="M11 14 Q11 20 13 24 L13 27" />
      <path d="M21 14 Q21 20 19 24 L19 27" />
      <path d="M13 27 L19 27" />
      <style>{`
        @keyframes hint-sweep {
          0%, 100% { transform: translateX(-3px); }
          50% { transform: translateX(3px); }
        }
      `}</style>
    </svg>
  );
}
