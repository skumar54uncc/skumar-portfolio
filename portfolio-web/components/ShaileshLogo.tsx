"use client";

import { useRef, useEffect } from "react";

const LETTERS = "Shailesh".split("");

export function ShaileshLogo() {
  const containerRef = useRef<HTMLSpanElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const windRef = useRef(0);
  const positionsRef = useRef(LETTERS.map(() => ({ x: 0, vx: 0 })));
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onWheel = (e: WheelEvent) => {
      if (!container.contains(e.target as Node)) return;
      e.preventDefault();
      windRef.current += e.deltaY * 0.0018;
      windRef.current = Math.max(-0.25, Math.min(0.25, windRef.current));
    };

    container.addEventListener("wheel", onWheel, { passive: false });

    const tick = () => {
      const damping = 0.92;
      const spring = 0.96;
      const windInfluence = 0.4;
      windRef.current *= 0.94;

      LETTERS.forEach((_, i) => {
        const pos = positionsRef.current[i];
        if (!pos) return;
        pos.vx += windRef.current * windInfluence;
        pos.x += pos.vx;
        pos.vx *= damping;
        pos.x *= spring;
        pos.x = Math.max(-14, Math.min(14, pos.x));
      });

      letterRefs.current.forEach((el, i) => {
        const pos = positionsRef.current[i];
        if (!el || !pos) return;
        const rotate = pos.x * 0.8;
        el.style.transform = `translateX(${pos.x}px) rotate(${rotate}deg)`;
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      container.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <span
      ref={containerRef}
      className="shailesh-logo"
      aria-hidden
    >
      {LETTERS.map((char, i) => (
        <span
          key={`${char}-${i}`}
          ref={(el) => { letterRefs.current[i] = el; }}
          className="shailesh-logo__letter"
          style={{ transition: "none" }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
