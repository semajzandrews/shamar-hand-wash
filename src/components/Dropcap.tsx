"use client";

/**
 * THE DROPCAP-AS-BEAD-WINDOW — the spec's designed type moment.
 *
 * The first letter of every editorial section is rendered as a 240px Bodoni
 * Moda glyph whose fill is a windowed instance of the bead-field shader
 * material. Implementation: background-clip:text + a CSS-only specular
 * gradient pinned to the glyph + a faint pointer-reactive sheen that follows
 * the cursor across the letter. (Houdini Paint Worklet is the spec's ideal,
 * but a CSS-only fallback is a hard requirement per the risks block, and
 * Safari support for Paint Worklets is incomplete — so we ship the fallback
 * as the floor on day one and progressively enhance later.)
 */

import { useEffect, useRef } from "react";

export default function Dropcap({
  letter,
  className,
}: {
  letter: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    let raf = 0;
    let tx = 50;
    let ty = 50;
    let cx = 50;
    let cy = 50;
    let idle = 0;
    function frame() {
      idle += 0.012;
      // Idle breeze when no pointer touched: drift the sheen slowly
      const idleX = 50 + Math.sin(idle) * 22;
      const idleY = 45 + Math.cos(idle * 0.7) * 14;
      const blend = el!.matches(":hover") ? 1 : 0.18;
      cx += (tx * blend + idleX * (1 - blend) - cx) * 0.08;
      cy += (ty * blend + idleY * (1 - blend) - cy) * 0.08;
      el!.style.setProperty("--sx", `${cx}%`);
      el!.style.setProperty("--sy", `${cy}%`);
      raf = requestAnimationFrame(frame);
    }
    function onMove(ev: PointerEvent) {
      const r = el!.getBoundingClientRect();
      tx = ((ev.clientX - r.left) / r.width) * 100;
      ty = ((ev.clientY - r.top) / r.height) * 100;
    }
    el.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <span ref={ref} className={`dropcap ${className ?? ""}`}>
      {letter}
    </span>
  );
}
