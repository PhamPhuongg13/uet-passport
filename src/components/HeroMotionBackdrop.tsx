"use client";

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

// 11 low-opacity stars concentrated in the right Passport zone & outer perimeter
const ELEGANT_STARS: StarSpec[] = [
  { top: "9%", left: "58%", size: 12, kind: "sparkle", color: "#D4A742", duration: "4.4s", delay: "0s" },
  { top: "14%", left: "89%", size: 10, kind: "sparkle", color: "#0056A3", duration: "5.2s", delay: "1.1s" },
  { top: "24%", left: "53%", size: 6, kind: "dot", color: "#0056A3", duration: "4.1s", delay: "0.7s", hideOnMobile: true },
  { top: "30%", left: "95%", size: 7, kind: "dot", color: "#D4A742", duration: "4.8s", delay: "1.9s" },
  { top: "48%", left: "51%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.5s", delay: "0.4s", hideOnMobile: true },
  { top: "56%", left: "93%", size: 13, kind: "sparkle", color: "#D4A742", duration: "4.9s", delay: "2.2s" },
  { top: "73%", left: "55%", size: 6, kind: "dot", color: "#0B1F3A", duration: "4.3s", delay: "1.5s", hideOnMobile: true },
  { top: "82%", left: "88%", size: 11, kind: "sparkle", color: "#0056A3", duration: "5.1s", delay: "0.9s" },
  { top: "88%", left: "63%", size: 8, kind: "sparkle", color: "#D4A742", duration: "4.6s", delay: "2.7s" },
  { top: "16%", left: "44%", size: 6, kind: "dot", color: "#D4A742", duration: "5.0s", delay: "1.4s", hideOnMobile: true },
  { top: "86%", left: "12%", size: 8, kind: "sparkle", color: "#0056A3", duration: "5.6s", delay: "2.0s", hideOnMobile: true },
];

const GRID_ACCENTS = [
  { top: "112px", right: "84px", color: "#0056A3", delay: "0s" },
  { top: "224px", right: "28px", color: "#F4C95D", delay: "1.8s" },
  { top: "364px", right: "140px", color: "#0056A3", delay: "3.2s" },
];

export function HeroMotionBackdrop({ paused }: HeroMotionBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${
        paused ? "hero-ambient-paused" : ""
      }`}
    >
      {/* Faint blueprint grid highlights near Passport right edge (desktop only) */}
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

      {/* Subtle twinkling sparkles & dots */}
      {ELEGANT_STARS.map((star, idx) => (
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
  );
}
