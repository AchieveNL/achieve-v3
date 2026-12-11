"use client";

import { useEffect, useRef, useState } from "react";
import { useFrame, useMotion } from "@/components/motion/MotionProvider";

/**
 * Light snowfall over the whole site, only in December (checked in the visitor's own clock,
 * since pages are static). Click-through, hidden from screen readers, and switched off with
 * prefers-reduced-motion. Soft ice blue, so the flakes show on the white sections as well as the navy ones.
 * To switch it off early, remove <Snowfall /> from app/[locale]/layout.tsx. Stops with the site's pause button like the other moving parts.
 */
type Flake = { x: number; y: number; r: number; vy: number; sway: number; phase: number; a: number };

export function Snowfall() {
  const { reduced } = useMotion();
  const [december, setDecember] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const flakes = useRef<Flake[]>([]);
  const size = useRef({ w: 0, h: 0, dpr: 1 });

  useEffect(() => {
    const id = setTimeout(() => setDecember(new Date().getMonth() === 11), 0);
    return () => clearTimeout(id);
  }, []);

  const on = december && !reduced;

  useEffect(() => {
    if (!on) return;
    const c = canvas.current;
    if (!c) return;
    const make = (w: number, h: number, anywhere: boolean): Flake => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -10,
      r: 1.5 + Math.random() * 2.5,
      vy: 18 + Math.random() * 30,
      sway: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      a: 0.45 + Math.random() * 0.4,
    });
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = window.innerWidth;
      const h = window.innerHeight;
      size.current = { w, h, dpr };
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      // "A little bit": about 45 flakes on desktop, fewer on phones.
      const n = Math.round(Math.min(45, Math.max(18, w / 32)));
      const list = flakes.current.slice(0, n);
      while (list.length < n) list.push(make(w, h, true));
      flakes.current = list;
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [on]);

  useFrame(
    (_now, dt, t) => {
      const c = canvas.current;
      const ctx = c?.getContext("2d");
      if (!c || !ctx) return;
      const { w, h, dpr } = size.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      flakes.current = flakes.current.map((f) => {
        let { x: fx, y } = f;
        y += f.vy * dt;
        if (y - f.r > h) {
          y = -10;
          fx = Math.random() * w;
        }
        const x = fx + Math.sin(t * 0.6 + f.phase) * f.sway;
        ctx.beginPath();
        ctx.arc(x, y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168,184,236,${f.a})`;
        ctx.fill();
        return { ...f, x: fx, y };
      });
    },
    on,
  );

  if (!on) return null;
  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 2147483000 }}
    />
  );
}
