"use client";

/**
 * WIPE-TO-REVEAL — the signature. The visitor's finger IS the mitt.
 *
 * Layers over one photograph of dark waxed paint:
 *   1. CLEAN layer (bottom): the photo, graded rich.
 *   2. GRIME layer (top canvas): same photo drawn dull + dusty. Pointer drag
 *      erases it in a soft mitt-shaped streak (destination-out), revealing
 *      the clean paint. Cleaned areas slowly re-soil over ~28s.
 *   3. FOAM layer: soft suds spawn along the wipe edge and dissolve.
 *
 * Broadcasts:
 *   onStroke(x, y, vx, vy) — CSS-px stage coords of every wipe stroke, so
 *     siblings (the washable wordmark) can erase in sync.
 *   onCleanRatio(r) — 0..1 fraction of grime cleared, sampled ~3x/sec, for
 *     the "% CLEAN" folio meter.
 *
 * Idle living state: every ~7s an automated towel pass wipes one vertical
 * band top to bottom, like Shamar working the hood alone.
 * Reduced motion: no canvases mount; the clean photo simply shows.
 * Mobile: touchmove wipes WITHOUT preventing scroll.
 */

import { useEffect, useRef, useState } from "react";

const RESOIL_ALPHA = 0.012; // per 30fps tick → full re-dust in ~28s
const IDLE_PASS_MS = 7000;

export type WipeCallbacks = {
  onFirstWipe?: () => void;
  onStroke?: (x: number, y: number, vx: number, vy: number) => void;
  onCleanRatio?: (ratio: number) => void;
};

export default function WipeReveal({
  src,
  onFirstWipe,
  onStroke,
  onCleanRatio,
}: { src: string } & WipeCallbacks) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const grimeRef = useRef<HTMLCanvasElement>(null);
  const foamRef = useRef<HTMLCanvasElement>(null);
  const [reduced, setReduced] = useState(false);
  const cbRef = useRef({ onFirstWipe, onStroke, onCleanRatio });
  cbRef.current = { onFirstWipe, onStroke, onCleanRatio };

  useEffect(() => {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setReduced(true);
      return;
    }

    const wrap = wrapRef.current;
    const grime = grimeRef.current;
    const foam = foamRef.current;
    if (!wrap || !grime || !foam) return;

    const gtx = grime.getContext("2d", { willReadFrequently: false });
    const ftx = foam.getContext("2d");
    if (!gtx || !ftx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    let img: HTMLImageElement | null = null;
    let dirty: HTMLCanvasElement | null = null;
    let firstWipeFired = false;
    let lastInteraction = 0;
    let raf = 0;
    let disposed = false;

    // Tiny canvas for cheap clean-ratio sampling
    const probe = document.createElement("canvas");
    probe.width = 32;
    probe.height = 18;
    const ptx = probe.getContext("2d", { willReadFrequently: true })!;

    function makeDirty() {
      if (!img || !w || !h) return;
      dirty = document.createElement("canvas");
      dirty.width = Math.floor(w * dpr);
      dirty.height = Math.floor(h * dpr);
      const dtx = dirty.getContext("2d")!;
      const scale = Math.max(dirty.width / img.width, dirty.height / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (dirty.width - dw) / 2;
      const dy = (dirty.height - dh) / 2;
      // ctx.filter is a silent no-op on iOS Safari < 17.4 — feature-detect
      // and fall back to a multiply film so grime ALWAYS differs from clean.
      dtx.filter = "saturate(0.18) brightness(0.9) contrast(0.78) sepia(0.32)";
      const filterWorks = dtx.filter !== "none" && dtx.filter.length > 0;
      dtx.drawImage(img, dx, dy, dw, dh);
      dtx.filter = "none";
      if (!filterWorks) {
        dtx.globalCompositeOperation = "multiply";
        dtx.fillStyle = "rgba(60,52,40,0.62)";
        dtx.fillRect(0, 0, dirty.width, dirty.height);
        dtx.globalCompositeOperation = "source-over";
      }
      dtx.globalCompositeOperation = "source-over";
      dtx.fillStyle = "rgba(178, 167, 144, 0.30)";
      dtx.fillRect(0, 0, dirty.width, dirty.height);
      dtx.globalAlpha = 0.05;
      for (let i = 0; i < (dirty.width * dirty.height) / 5200; i++) {
        const x = Math.random() * dirty.width;
        const y = Math.random() * dirty.height;
        const r = 0.4 + Math.random() * 1.3;
        dtx.fillStyle = Math.random() > 0.45 ? "#cfc4ae" : "#8e857a";
        dtx.beginPath();
        dtx.arc(x, y, r * dpr, 0, Math.PI * 2);
        dtx.fill();
      }
      dtx.globalAlpha = 1;
    }

    // Rect cache: no layout reads inside input handlers (perf blocker fix).
    let rect = { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 };
    function refreshRect() {
      const r = wrap!.getBoundingClientRect();
      rect = {
        left: r.left,
        top: r.top,
        right: r.right,
        bottom: r.bottom,
        width: r.width,
        height: r.height,
      };
    }

    function resize() {
      refreshRect();
      // Ignore sub-threshold churn (iOS URL bar) so wipe progress survives
      if (Math.abs(rect.width - w) < 2 && Math.abs(rect.height - h) < 2) return;
      // Preserve existing wipe progress across real resizes
      let keep: HTMLCanvasElement | null = null;
      if (grime!.width > 0 && w > 0) {
        keep = document.createElement("canvas");
        keep.width = grime!.width;
        keep.height = grime!.height;
        keep.getContext("2d")!.drawImage(grime!, 0, 0);
      }
      w = rect.width;
      h = rect.height;
      for (const c of [grime!, foam!]) {
        c.width = Math.floor(w * dpr);
        c.height = Math.floor(h * dpr);
      }
      makeDirty();
      if (dirty) gtx!.drawImage(dirty, 0, 0);
      if (keep) {
        // Re-apply the cleared alpha from the old canvas, scaled
        gtx!.save();
        gtx!.globalCompositeOperation = "destination-in";
        gtx!.drawImage(keep, 0, 0, grime!.width, grime!.height);
        gtx!.restore();
      }
    }

    function brushRadius() {
      return (w < 480 ? 52 : 78) * dpr;
    }

    function wipeAt(cx: number, cy: number, vx: number, vy: number, notify: boolean, strength = 0.85) {
      const r = brushRadius();
      gtx!.save();
      gtx!.globalCompositeOperation = "destination-out";
      const grad = gtx!.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(0,0,0,${strength})`);
      grad.addColorStop(0.55, `rgba(0,0,0,${strength * 0.5})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      gtx!.fillStyle = grad;
      gtx!.beginPath();
      const mag = Math.hypot(vx, vy) || 1;
      const ex = (vx / mag) * r * 0.5;
      const ey = (vy / mag) * r * 0.5;
      gtx!.ellipse(
        cx - ex * 0.4,
        cy - ey * 0.4,
        r,
        r * 0.72,
        Math.atan2(vy, vx),
        0,
        Math.PI * 2,
      );
      gtx!.fill();
      gtx!.restore();

      for (let i = 0; i < 5; i++) {
        const fx = cx + ex + (Math.random() - 0.5) * r * 1.1;
        const fy = cy + ey + (Math.random() - 0.5) * r * 0.8;
        const fr = (3 + Math.random() * 9) * dpr;
        const fg = ftx!.createRadialGradient(fx, fy, 0, fx, fy, fr);
        fg.addColorStop(0, "rgba(248,246,240,0.5)");
        fg.addColorStop(0.6, "rgba(244,240,232,0.22)");
        fg.addColorStop(1, "rgba(244,240,232,0)");
        ftx!.fillStyle = fg;
        ftx!.beginPath();
        ftx!.arc(fx, fy, fr, 0, Math.PI * 2);
        ftx!.fill();
      }

      if (notify) {
        cbRef.current.onStroke?.(cx / dpr, cy / dpr, vx / dpr, vy / dpr);
      }
      if (!firstWipeFired) {
        firstWipeFired = true;
        cbRef.current.onFirstWipe?.();
      }
    }

    // Input handlers only enqueue samples; the rAF tick drains and draws.
    // pointermove skips touch (touchmove handles it — pointer events get
    // cancelled when the scroll gesture takes over, touchmove does not).
    let lastX = 0;
    let lastY = 0;
    const queue: number[] = []; // packed [cx, cy, vx, vy, ...]
    function enqueue(clientX: number, clientY: number) {
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      )
        return;
      const cx = (clientX - rect.left) * dpr;
      const cy = (clientY - rect.top) * dpr;
      queue.push(cx, cy, cx - lastX, cy - lastY);
      lastX = cx;
      lastY = cy;
      lastInteraction = performance.now();
    }
    function onPointerMove(ev: PointerEvent) {
      if (ev.pointerType === "touch") return;
      enqueue(ev.clientX, ev.clientY);
    }
    function onTouchMove(ev: TouchEvent) {
      const t = ev.touches[0];
      if (t) enqueue(t.clientX, t.clientY);
    }
    function onScroll() {
      refreshRect();
    }

    let pass: { x: number; y: number } | null = null;
    let nextPassAt = performance.now() + IDLE_PASS_MS;
    function stepIdlePass(now: number) {
      if (!pass && now > nextPassAt && now - lastInteraction > 4000) {
        // outer thirds only: the towel works the fenders, never through the
        // masthead text zone, so the cover stays calm until the visitor wipes
        const side = Math.random() < 0.5
          ? 0.07 + Math.random() * 0.2
          : 0.73 + Math.random() * 0.2;
        pass = { x: side * (w * dpr), y: -brushRadius() };
      }
      if (pass) {
        const speed = (h * dpr) / 90;
        const r = brushRadius();
        const wob = Math.sin(pass.y / (r * 1.7)) * r * 0.55;
        wipeAt(pass.x + wob, pass.y, wob * 0.2, speed, true, 0.5);
        pass.y += speed;
        if (pass.y > h * dpr + brushRadius()) {
          pass = null;
          nextPassAt = now + IDLE_PASS_MS + Math.random() * 3000;
        }
      }
    }

    let lastTick = 0;
    let lastProbe = 0;
    function frame(now: number) {
      if (disposed) return;
      raf = requestAnimationFrame(frame);

      // Drain queued strokes every frame (cheap; coalesced by the browser)
      while (queue.length >= 4) {
        const cx = queue.shift()!;
        const cy = queue.shift()!;
        const vx = queue.shift()!;
        const vy = queue.shift()!;
        wipeAt(cx, cy, vx, vy, true);
      }

      if (now - lastTick < 33) return;
      lastTick = now;

      if (dirty) {
        gtx!.save();
        gtx!.globalAlpha = RESOIL_ALPHA;
        gtx!.drawImage(dirty, 0, 0);
        gtx!.restore();
      }
      ftx!.save();
      ftx!.globalCompositeOperation = "destination-out";
      ftx!.fillStyle = "rgba(0,0,0,0.07)";
      ftx!.fillRect(0, 0, foam!.width, foam!.height);
      ftx!.restore();

      stepIdlePass(now);

      // Clean-ratio probe ~3x/sec: downsample grime alpha into 32x18
      if (now - lastProbe > 330 && cbRef.current.onCleanRatio) {
        lastProbe = now;
        ptx.clearRect(0, 0, 32, 18);
        ptx.drawImage(grime!, 0, 0, 32, 18);
        const data = ptx.getImageData(0, 0, 32, 18).data;
        let sum = 0;
        for (let i = 3; i < data.length; i += 4) sum += data[i];
        const dirtiness = sum / ((data.length / 4) * 255);
        cbRef.current.onCleanRatio(1 - dirtiness);
      }
    }

    img = new Image();
    img.onload = () => {
      if (disposed) return;
      resize();
      raf = requestAnimationFrame(frame);
    };
    img.src = src;

    const ro = new ResizeObserver(() => resize());
    ro.observe(wrap);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [src]);

  return (
    <div
      ref={wrapRef}
      style={{ position: "absolute", inset: 0, overflow: "hidden" }}
    >
      <div
        role="img"
        aria-label="A freshly washed black sedan in profile, rim-lit at night on wet pavers"
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${src})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "saturate(1.3) contrast(1.16) brightness(1.04)",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 42% at 50% 74%, rgba(232,106,44,0.26), transparent 70%)",
          mixBlendMode: "screen",
          pointerEvents: "none",
        }}
      />
      {!reduced && (
        <>
          <canvas
            ref={grimeRef}
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
          <canvas
            ref={foamRef}
            aria-hidden="true"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
          />
        </>
      )}
    </div>
  );
}
