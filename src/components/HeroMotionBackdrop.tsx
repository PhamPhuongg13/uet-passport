"use client";

import { Plane } from "lucide-react";

interface HeroMotionBackdropProps {
  paused: boolean;
}

interface StarSpec {
  top: string;
  left: string;
  size: number;
  kind: "sparkle" | "dot";
  color: string;
  duration: string;
  delay: string;
  hideOnMobile?: boolean;
}

// 14 subtle stars & sparkles weighted toward right Passport stage & outer edges
const JOURNEY_STARS: StarSpec[] = [
  { top: "7%", left: "56%", size: 12, kind: "sparkle", color: "#D4A742", duration: "4.2s", delay: "0s" },
  { top: "12%", left: "78%", size: 7, kind: "dot", color: "#0056A3", duration: "3.9s", delay: "0.8s" },
  { top: "15%", left: "92%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.0s", delay: "1.3s" },
  { top: "27%", left: "52%", size: 6, kind: "dot", color: "#D4A742", duration: "4.5s", delay: "0.4s", hideOnMobile: true },
  { top: "34%", left: "95%", size: 8, kind: "dot", color: "#9E2A2B", duration: "4.7s", delay: "1.9s" },
  { top: "49%", left: "49%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.4s", delay: "0.6s", hideOnMobile: true },
  { top: "58%", left: "94%", size: 13, kind: "sparkle", color: "#D4A742", duration: "4.8s", delay: "2.1s" },
  { top: "74%", left: "53%", size: 6, kind: "dot", color: "#0B1F3A", duration: "4.3s", delay: "1.6s", hideOnMobile: true },
  { top: "82%", left: "90%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.1s", delay: "1.0s" },
  { top: "89%", left: "65%", size: 9, kind: "sparkle", color: "#D4A742", duration: "4.6s", delay: "2.6s" },
  { top: "9%", left: "96%", size: 6, kind: "dot", color: "#0B1F3A", duration: "4.9s", delay: "2.3s", hideOnMobile: true },
  { top: "67%", left: "97%", size: 6, kind: "dot", color: "#0056A3", duration: "4.0s", delay: "0.5s", hideOnMobile: true },
  { top: "14%", left: "44%", size: 6, kind: "dot", color: "#D4A742", duration: "5.1s", delay: "1.4s", hideOnMobile: true },
  { top: "87%", left: "10%", size: 8, kind: "sparkle", color: "#0056A3", duration: "5.5s", delay: "2.0s", hideOnMobile: true },
];

const GRID_ACCENTS = [
  { top: "84px", right: "112px", color: "#0056A3", delay: "0s" },
  { top: "196px", right: "28px", color: "#F4C95D", delay: "1.5s" },
  { top: "336px", right: "168px", color: "#0056A3", delay: "2.8s" },
  { top: "420px", right: "56px", color: "#F4C95D", delay: "3.9s" },
];

export function HeroMotionBackdrop({ paused }: HeroMotionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        paused ? "hero-ambient-paused" : ""
      }`}
    >
      {/* Far Parallax Layer: blueprint grid cells + stars */}
      <div
        className="absolute inset-0 transition-transform duration-150 ease-out"
        style={{
          transform: "translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -6px), 0)",
        }}
      >
        <div className="hidden lg:block">
          {GRID_ACCENTS.map((cell, idx) => (
            <span
              key={idx}
              className="animate-hero-grid absolute h-7 w-7 rounded-xs"
              style={
                {
                  top: cell.top,
                  right: cell.right,
                  backgroundColor: cell.color,
                  "--grid-delay": cell.delay,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {JOURNEY_STARS.map((star, idx) => (
          <span
            key={idx}
            className={`animate-hero-star absolute ${
              star.hideOnMobile ? "hidden md:inline-flex" : "inline-flex"
            }`}
            style={
              {
                top: star.top,
                left: star.left,
                "--star-dur": star.duration,
                "--star-delay": star.delay,
              } as React.CSSProperties
            }
          >
            {star.kind === "sparkle" ? (
              <svg
                width={star.size}
                height={star.size}
                viewBox="0 0 24 24"
                fill={star.color}
              >
                <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
              </svg>
            ) : (
              <span
                className="block rounded-full"
                style={{
                  width: star.size,
                  height: star.size,
                  backgroundColor: star.color,
                }}
              />
            )}
          </span>
        ))}
      </div>

      {/* Mid Parallax Layer: Orbit ring + sweeping flight route + orbiting airplane behind Passport */}
      <div
        className="absolute inset-0 hidden transition-transform duration-150 ease-out lg:block"
        style={{
          transform: "translate3d(calc(var(--px, 0) * 5px), calc(var(--py, 0) * 4px), 0)",
        }}
      >
        {/* Concentric dashed orbit centered around the Passport column */}
        <div className="absolute top-1/2 right-[8%] h-[430px] w-[430px] -translate-y-1/2">
          <svg viewBox="0 0 430 430" className="h-full w-full" fill="none">
            <circle
              cx="215"
              cy="215"
              r="204"
              stroke="#0056A3"
              strokeWidth="1.2"
              strokeDasharray="6 7"
              opacity="0.22"
            />
            <circle
              cx="215"
              cy="215"
              r="166"
              stroke="#D4A742"
              strokeWidth="1.1"
              strokeDasharray="4 8"
              opacity="0.26"
            />
            {/* Sweeping dashed trajectory */}
            <path
              d="M 18 335 Q 155 395 295 280 T 412 85"
              stroke="#0056A3"
              strokeWidth="1.5"
              strokeDasharray="6 6"
              opacity="0.24"
              className="animate-hero-dash"
            />
          </svg>

          {/* Gentle orbiting mini plane along outer track */}
          <div className="animate-hero-orbit absolute inset-0">
            <div className="absolute top-[5px] left-1/2 -translate-x-1/2">
              <div className="animate-hero-orbit-counter flex h-7 w-7 items-center justify-center rounded-full border border-[#0B1F3A]/40 bg-[#FFFDF7]/95 text-[#0056A3] shadow-xs">
                <Plane className="h-3.5 w-3.5 rotate-45" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
