"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
  isSquare: boolean;
}

const COLORS = [
  "#0056A3",
  "#F4C95D",
  "#FF7A59",
  "#34D399",
  "#A78BFA",
  "#0B1F3A",
];

export function FireworksCanvas({ triggerKey = 0 }: { triggerKey?: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      if (!canvas) return;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
    }
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];

    function spawnBurst(cx: number, cy: number, count: number) {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 2.4 + Math.random() * 5.2;
        particles.push({
          x: cx * dpr,
          y: cy * dpr,
          vx: Math.cos(angle) * speed * dpr,
          vy: Math.sin(angle) * speed * dpr - 1.2 * dpr,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: (3 + Math.random() * 3.5) * dpr,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.008,
          isSquare: Math.random() > 0.45,
        });
      }
    }

    const w = window.innerWidth;
    const h = window.innerHeight;
    const timers: number[] = [];

    spawnBurst(w * 0.25, h * 0.26, 48);
    spawnBurst(w * 0.75, h * 0.22, 48);
    timers.push(window.setTimeout(() => spawnBurst(w * 0.5, h * 0.18, 56), 240));
    timers.push(window.setTimeout(() => spawnBurst(w * 0.18, h * 0.4, 38), 540));
    timers.push(window.setTimeout(() => spawnBurst(w * 0.82, h * 0.36, 38), 800));
    timers.push(window.setTimeout(() => spawnBurst(w * 0.42, h * 0.28, 42), 1120));

    let rafId = 0;
    const startTime = performance.now();

    function frame(now: number) {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.11 * dpr;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.isSquare) {
          ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (particles.length > 0 || now - startTime < 1400) {
        rafId = window.requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
      for (const t of timers) {
        window.clearTimeout(t);
      }
    };
  }, [triggerKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full"
    />
  );
}
