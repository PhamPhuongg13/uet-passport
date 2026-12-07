"use client";

import { Plane } from "lucide-react";

export type BackdropVariant = "landing" | "quiz" | "result";

interface HeroMotionBackdropProps {
  paused: boolean;
  variant?: BackdropVariant;
}

interface StarSpec {
  top: string;
  left: string;
  size: number;
  kind: "sparkle" | "star5" | "dot";
  color: string;
  duration: string;
  delay: string;
  hideOnMobile?: boolean;
}

// Landing: curated right-heavy cosmic field + safe outer perimeter (keeps H1/CTA clean)
const LANDING_STARS: StarSpec[] = [
  { top: "6%", left: "55%", size: 12, kind: "sparkle", color: "#D4A742", duration: "4.2s", delay: "0s" },
  { top: "10%", left: "73%", size: 10, kind: "star5", color: "#0056A3", duration: "4.8s", delay: "0.9s" },
  { top: "12%", left: "84%", size: 7, kind: "dot", color: "#0056A3", duration: "3.9s", delay: "0.4s" },
  { top: "15%", left: "93%", size: 12, kind: "sparkle", color: "#9333EA", duration: "5.1s", delay: "1.3s" },
  { top: "22%", left: "61%", size: 9, kind: "star5", color: "#E85D04", duration: "4.5s", delay: "1.7s", hideOnMobile: true },
  { top: "27%", left: "51%", size: 6, kind: "dot", color: "#D4A742", duration: "4.5s", delay: "0.4s", hideOnMobile: true },
  { top: "31%", left: "96%", size: 8, kind: "dot", color: "#9E2A2B", duration: "4.7s", delay: "1.9s" },
  { top: "40%", left: "48%", size: 10, kind: "sparkle", color: "#0284C7", duration: "5.2s", delay: "2.4s", hideOnMobile: true },
  { top: "49%", left: "49%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.4s", delay: "0.6s", hideOnMobile: true },
  { top: "55%", left: "95%", size: 14, kind: "sparkle", color: "#D4A742", duration: "4.8s", delay: "2.1s" },
  { top: "64%", left: "58%", size: 9, kind: "star5", color: "#16A34A", duration: "4.6s", delay: "1.2s", hideOnMobile: true },
  { top: "73%", left: "53%", size: 6, kind: "dot", color: "#0B1F3A", duration: "4.3s", delay: "1.6s", hideOnMobile: true },
  { top: "78%", left: "93%", size: 10, kind: "star5", color: "#D4A742", duration: "4.9s", delay: "0.7s" },
  { top: "84%", left: "87%", size: 12, kind: "sparkle", color: "#0056A3", duration: "5.1s", delay: "1.0s" },
  { top: "89%", left: "65%", size: 10, kind: "sparkle", color: "#D4A742", duration: "4.6s", delay: "2.6s" },
  { top: "8%", left: "97%", size: 6, kind: "dot", color: "#0B1F3A", duration: "4.9s", delay: "2.3s", hideOnMobile: true },
  { top: "67%", left: "97%", size: 6, kind: "dot", color: "#0056A3", duration: "4.0s", delay: "0.5s", hideOnMobile: true },
  { top: "13%", left: "44%", size: 7, kind: "dot", color: "#D4A742", duration: "5.1s", delay: "1.4s", hideOnMobile: true },
  // Safe corner accents on left perimeter (well outside H1/CTA block)
  { top: "7%", left: "4%", size: 10, kind: "sparkle", color: "#D4A742", duration: "5.3s", delay: "0.8s", hideOnMobile: true },
  { top: "90%", left: "6%", size: 9, kind: "star5", color: "#0284C7", duration: "5.5s", delay: "2.0s", hideOnMobile: true },
  { top: "92%", left: "43%", size: 6, kind: "dot", color: "#9333EA", duration: "4.7s", delay: "1.5s", hideOnMobile: true },
];

// Quiz: subtle side-wing stars only (center 13%..87% kept clear for question readability)
const QUIZ_STARS: StarSpec[] = [
  { top: "12%", left: "3.5%", size: 11, kind: "sparkle", color: "#D4A742", duration: "5.0s", delay: "0.2s", hideOnMobile: true },
  { top: "24%", left: "8.5%", size: 7, kind: "dot", color: "#0056A3", duration: "4.4s", delay: "1.4s", hideOnMobile: true },
  { top: "44%", left: "4.5%", size: 10, kind: "star5", color: "#0284C7", duration: "5.4s", delay: "0.7s", hideOnMobile: true },
  { top: "64%", left: "9%", size: 6, kind: "dot", color: "#9333EA", duration: "4.8s", delay: "2.1s", hideOnMobile: true },
  { top: "82%", left: "5%", size: 11, kind: "sparkle", color: "#D4A742", duration: "5.2s", delay: "1.1s", hideOnMobile: true },
  { top: "14%", left: "93%", size: 11, kind: "sparkle", color: "#0056A3", duration: "4.9s", delay: "0.5s", hideOnMobile: true },
  { top: "30%", left: "89.5%", size: 9, kind: "star5", color: "#D4A742", duration: "5.5s", delay: "1.8s", hideOnMobile: true },
  { top: "50%", left: "95%", size: 7, kind: "dot", color: "#E85D04", duration: "4.3s", delay: "0.9s", hideOnMobile: true },
  { top: "70%", left: "90%", size: 11, kind: "sparkle", color: "#0284C7", duration: "5.1s", delay: "2.5s", hideOnMobile: true },
  { top: "86%", left: "94%", size: 9, kind: "star5", color: "#0056A3", duration: "4.7s", delay: "1.3s", hideOnMobile: true },
  // Very light top-right / bottom-corner stars visible on mobile edges without touching text
  { top: "3.5%", left: "86%", size: 9, kind: "sparkle", color: "#D4A742", duration: "5.0s", delay: "0s" },
  { top: "95%", left: "12%", size: 7, kind: "dot", color: "#0056A3", duration: "4.6s", delay: "1.1s" },
  { top: "95%", left: "88%", size: 9, kind: "star5", color: "#D4A742", duration: "5.2s", delay: "1.9s" },
];

// Result: joyful celebratory perimeter stars around outer margins
const RESULT_STARS: StarSpec[] = [
  { top: "5%", left: "4%", size: 12, kind: "sparkle", color: "#D4A742", duration: "4.6s", delay: "0s", hideOnMobile: true },
  { top: "18%", left: "8%", size: 9, kind: "star5", color: "#0056A3", duration: "5.1s", delay: "1.0s", hideOnMobile: true },
  { top: "38%", left: "3.5%", size: 7, kind: "dot", color: "#9333EA", duration: "4.3s", delay: "1.7s", hideOnMobile: true },
  { top: "62%", left: "6.5%", size: 11, kind: "sparkle", color: "#0284C7", duration: "5.4s", delay: "0.6s", hideOnMobile: true },
  { top: "84%", left: "4.5%", size: 10, kind: "star5", color: "#D4A742", duration: "4.9s", delay: "2.2s", hideOnMobile: true },
  { top: "6%", left: "94%", size: 12, kind: "sparkle", color: "#0056A3", duration: "4.8s", delay: "0.4s" },
  { top: "22%", left: "91%", size: 9, kind: "star5", color: "#E85D04", duration: "5.2s", delay: "1.5s", hideOnMobile: true },
  { top: "44%", left: "96%", size: 7, kind: "dot", color: "#D4A742", duration: "4.2s", delay: "0.8s", hideOnMobile: true },
  { top: "68%", left: "92%", size: 11, kind: "sparkle", color: "#16A34A", duration: "5.0s", delay: "2.0s", hideOnMobile: true },
  { top: "88%", left: "94%", size: 10, kind: "star5", color: "#9333EA", duration: "4.7s", delay: "1.2s", hideOnMobile: true },
  { top: "3%", left: "80%", size: 7, kind: "dot", color: "#D4A742", duration: "4.4s", delay: "1.4s" },
];

const GRID_ACCENTS = [
  { top: "84px", right: "112px", color: "#0056A3", delay: "0s" },
  { top: "196px", right: "28px", color: "#F4C95D", delay: "1.5s" },
  { top: "336px", right: "168px", color: "#0056A3", delay: "2.8s" },
  { top: "420px", right: "56px", color: "#F4C95D", delay: "3.9s" },
];

function StarShape({ star }: { star: StarSpec }) {
  if (star.kind === "sparkle") {
    return (
      <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill={star.color}>
        <path d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5Z" />
      </svg>
    );
  }
  if (star.kind === "star5") {
    return (
      <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill={star.color}>
        <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6Z" />
      </svg>
    );
  }
  return (
    <span
      className="block rounded-full"
      style={{
        width: star.size,
        height: star.size,
        backgroundColor: star.color,
      }}
    />
  );
}

export function HeroMotionBackdrop({
  paused,
  variant = "landing",
}: HeroMotionBackdropProps) {
  const stars =
    variant === "quiz"
      ? QUIZ_STARS
      : variant === "result"
        ? RESULT_STARS
        : LANDING_STARS;

  const isLanding = variant === "landing";
  const isQuiz = variant === "quiz";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        paused ? "hero-ambient-paused" : ""
      }`}
    >
      {/* Far Parallax Layer: blueprint grid cells, soft orbs & stars */}
      <div
        className="absolute inset-0 transition-transform duration-150 ease-out"
        style={
          isLanding
            ? {
                transform:
                  "translate3d(calc(var(--px, 0) * -8px), calc(var(--py, 0) * -6px), 0)",
              }
            : undefined
        }
      >
        {/* Soft pastel cosmic orbs (landing & result outer margins only) */}
        {!isQuiz && (
          <>
            <span
              className="animate-hero-orb absolute -top-12 right-[10%] h-48 w-48 rounded-full opacity-25"
              style={{
                background:
                  "radial-gradient(circle, rgba(203,231,255,0.9) 0%, rgba(203,231,255,0) 72%)",
              }}
            />
            <span
              className="animate-hero-orb absolute right-[24%] -bottom-14 hidden h-44 w-44 rounded-full opacity-25 sm:block"
              style={{
                background:
                  "radial-gradient(circle, rgba(244,201,93,0.65) 0%, rgba(244,201,93,0) 72%)",
                animationDelay: "2.4s",
              }}
            />
          </>
        )}

        {isLanding && (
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
        )}

        {stars.map((star, idx) => (
          <span
            key={idx}
            className={`${isQuiz ? "animate-quiz-star" : "animate-hero-star"} absolute ${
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
            <StarShape star={star} />
          </span>
        ))}
      </div>

      {/* Mid Parallax Layer (Landing Desktop): Orbit ring + sweeping flight route + orbiting airplane */}
      {isLanding && (
        <div
          className="absolute inset-0 hidden transition-transform duration-150 ease-out lg:block"
          style={{
            transform:
              "translate3d(calc(var(--px, 0) * 5px), calc(var(--py, 0) * 4px), 0)",
          }}
        >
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
              <path
                d="M 18 335 Q 155 395 295 280 T 412 85"
                stroke="#0056A3"
                strokeWidth="1.5"
                strokeDasharray="6 6"
                opacity="0.24"
                className="animate-hero-dash"
              />
            </svg>

            <div className="animate-hero-orbit absolute inset-0">
              <div className="absolute top-[5px] left-1/2 -translate-x-1/2">
                <div className="animate-hero-orbit-counter flex h-7 w-7 items-center justify-center rounded-full border border-[#0B1F3A]/40 bg-[#FFFDF7]/95 text-[#0056A3] shadow-xs">
                  <Plane className="h-3.5 w-3.5 rotate-45" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
