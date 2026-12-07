"use client";

import { useEffect, useRef } from "react";

interface CursorStarTrailProps {
  subtle?: boolean;
}

const POOL_SIZE = 14;
const TRAIL_COLORS = [
  "#EAB308",
  "#0284C7",
  "#9333EA",
  "#E85D04",
  "#16A34A",
  "#EC4899",
];

/**
 * Lightweight desktop-only cursor sparkle trail using a fixed DOM node pool
 * and WAAPI transform/opacity animations (0 React re-renders, 0 click blocking).
 */
export function CursorStarTrail({ subtle = false }: CursorStarTrailProps) {
  const poolRef = useRef<Array<HTMLSpanElement | null>>([]);
  const subtleRef = useRef(subtle);
  subtleRef.current = subtle;

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let cursorIdx = 0;
    let lastTime = 0;
    let lastX = -999;
    let lastY = -999;

    function spawnParticle(x: number, y: number, idxOffset: number) {
      const node = poolRef.current[cursorIdx];
      cursorIdx = (cursorIdx + 1) % POOL_SIZE;
      if (!node) return;

      const isSubtle = subtleRef.current;
      const color = TRAIL_COLORS[(cursorIdx + idxOffset) % TRAIL_COLORS.length];
      const scatterX = ((cursorIdx % 3) - 1) * 5;
      const scatterY = (((cursorIdx + 1) % 3) - 1) * 4;
      const driftY = 8 + (cursorIdx % 3) * 3;
      const spin = cursorIdx % 2 === 0 ? 22 : -22;
      const baseScale = isSubtle ? 0.72 : 0.96;
      const maxOpacity = isSubtle ? 0.46 : 0.78;

      node.style.color = color;
      node.style.left = `${(x + scatterX).toFixed(1)}px`;
      node.style.top = `${(y + scatterY).toFixed(1)}px`;

      node.animate(
        [
          {
            opacity: 0,
            transform: `translate3d(-50%, -50%, 0) scale(${(baseScale * 0.45).toFixed(2)}) rotate(0deg)`,
          },
          {
            opacity: maxOpacity,
            transform: `translate3d(-50%, -50%, 0) scale(${baseScale.toFixed(2)}) rotate(${(spin * 0.35).toFixed(0)}deg)`,
            offset: 0.22,
          },
          {
            opacity: 0,
            transform: `translate3d(-50%, calc(-50% + ${driftY}px), 0) scale(${(baseScale * 0.18).toFixed(2)}) rotate(${spin}deg)`,
          },
        ],
        {
          duration: isSubtle ? 440 : 540,
          delay: idxOffset * 28,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
        },
      );
    }

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse" || document.hidden) return;
      if (!finePointer.matches || reducedMotion.matches) return;

      const now = performance.now();
      const minInterval = subtleRef.current ? 56 : 38;
      const minDist = subtleRef.current ? 24 : 16;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const distSq = dx * dx + dy * dy;

      if (now - lastTime < minInterval || distSq < minDist * minDist) return;

      lastTime = now;
      lastX = e.clientX;
      lastY = e.clientY;

      spawnParticle(e.clientX, e.clientY, 0);
      if (!subtleRef.current && distSq > 42 * 42) {
        spawnParticle(e.clientX - dx * 0.35, e.clientY - dy * 0.35, 1);
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden md:block"
    >
      {Array.from({ length: POOL_SIZE }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            poolRef.current[i] = el;
          }}
          className="absolute opacity-0 will-change-transform"
          style={{ left: "-40px", top: "-40px" }}
        >
          {i % 3 === 0 ? (
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6Z" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
}
