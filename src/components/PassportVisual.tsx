"use client";

import { useEffect, useId, useRef } from "react";
import { Compass, Globe, MapPin, Plane, Ticket } from "lucide-react";
import type { InterestCluster } from "@/types/quiz";

export function PassportStampSeal({
  variant = "primary",
  bottomLabel = "KHÁM PHÁ 2026",
}: {
  variant?: "primary" | "secondary";
  bottomLabel?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const isPrimary = variant === "primary";
  const ink = isPrimary ? "#0056A3" : "#9E2A2B";
  const wash = isPrimary ? "rgba(0, 86, 163, 0.045)" : "rgba(158, 42, 43, 0.045)";
  const rot = isPrimary ? "-6deg" : "5deg";

  return (
    <div
      aria-hidden="true"
      className="animate-stamp-ink relative h-[86px] w-[86px] shrink-0 select-none sm:h-24 sm:w-24"
      style={{ "--stamp-rot": rot, transform: `rotate(${rot})` } as React.CSSProperties}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full overflow-visible">
        <defs>
          <path id={`${uid}-top`} d="M 22 60 A 38 38 0 1 1 98 60" />
          <path id={`${uid}-bot`} d="M 20 64 A 40 40 0 0 0 100 64" />
        </defs>

        <circle cx="60" cy="60" r="54" fill={wash} />
        <circle
          cx="60"
          cy="60"
          r="54"
          fill="none"
          stroke={ink}
          strokeWidth="2.4"
          strokeDasharray="24 2.5 14 2 28 3"
          opacity="0.92"
        />
        <circle
          cx="60"
          cy="60"
          r="49"
          fill="none"
          stroke={ink}
          strokeWidth="1.2"
          strokeDasharray="3 3"
          opacity="0.82"
        />

        <text
          fill={ink}
          fontSize="8.2"
          fontWeight="800"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          letterSpacing="1.6"
        >
          <textPath href={`#${uid}-top`} startOffset="50%" textAnchor="middle">
            VNU • UET PLAY
          </textPath>
        </text>

        <rect
          x="10"
          y="46"
          width="100"
          height="28"
          rx="4"
          fill="#FFFDF7"
          stroke={ink}
          strokeWidth="2"
        />
        <rect
          x="13"
          y="49"
          width="94"
          height="22"
          rx="2.5"
          fill={wash}
          stroke={ink}
          strokeWidth="0.9"
          strokeDasharray="2 1.5"
        />
        <text
          x="60"
          y="64"
          textAnchor="middle"
          fill={ink}
          fontSize="11.2"
          fontWeight="900"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          letterSpacing="0.8"
        >
          UET QUALIFIED
        </text>

        <text
          fill={ink}
          fontSize="7.4"
          fontWeight="800"
          fontFamily="ui-monospace, SFMono-Regular, monospace"
          letterSpacing="1.1"
        >
          <textPath href={`#${uid}-bot`} startOffset="50%" textAnchor="middle">
            ★ {bottomLabel} ★
          </textPath>
        </text>
      </svg>
    </div>
  );
}

export function PassportStamp({
  cluster,
  variant = "primary",
}: {
  cluster: InterestCluster;
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";
  const badgeColor = isPrimary ? "#0056A3" : "#9E2A2B";
  const badgeBg = isPrimary ? "#F0F7FF" : "#FEF2F2";

  return (
    <div className="relative flex items-center gap-3.5 rounded-2xl border-2 border-[#0B1F3A] bg-[#FFFDF7] p-4 shadow-[4px_4px_0px_#0B1F3A] sm:gap-4">
      <PassportStampSeal variant={variant} bottomLabel={cluster.stampCode} />

      <div className="min-w-0 flex-1 space-y-1">
        <span
          className="inline-block rounded border px-2 py-0.5 text-[11px] font-extrabold"
          style={{
            borderColor: badgeColor,
            color: badgeColor,
            backgroundColor: badgeBg,
          }}
        >
          {isPrimary ? "Sở thích nổi bật" : "Sở thích khác của bạn"}
        </span>
        <p className="text-sm leading-snug font-extrabold text-[#0B1F3A] sm:text-base">
          {cluster.name}
        </p>
        <p className="text-xs leading-relaxed font-medium text-[#475569]">
          {cluster.tagline}
        </p>
      </div>
    </div>
  );
}

export function PassportBookletVisual({ paused = false }: { paused?: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) return;

    const MAX_TILT = 6;
    let currentRx = 0;
    let currentRy = 0;
    let currentScale = 1;
    let currentOpen = 0;
    let currentGlare = 0;
    let currentGx = 50;
    let currentGy = 35;

    let targetRx = 0;
    let targetRy = 0;
    let targetScale = 1;
    let targetOpen = 0;
    let targetGlare = 0;
    let targetGx = 50;
    let targetGy = 35;

    let rafId = 0;

    function applyStyles() {
      if (!el) return;
      el.style.setProperty("--rx", `${currentRx.toFixed(2)}deg`);
      el.style.setProperty("--ry", `${currentRy.toFixed(2)}deg`);
      el.style.setProperty("--sc", currentScale.toFixed(4));
      el.style.setProperty("--open", currentOpen.toFixed(3));
      el.style.setProperty("--sx", `${(currentRy * 0.95).toFixed(2)}px`);
      el.style.setProperty("--sy", `${(currentRx * 0.95).toFixed(2)}px`);

      if (glareRef.current) {
        glareRef.current.style.background = `radial-gradient(250px circle at ${currentGx.toFixed(1)}% ${currentGy.toFixed(1)}%, rgba(255, 255, 255, ${currentGlare.toFixed(3)}), transparent 68%)`;
      }
    }

    function tick() {
      const ease = 0.14;
      currentRx += (targetRx - currentRx) * ease;
      currentRy += (targetRy - currentRy) * ease;
      currentScale += (targetScale - currentScale) * ease;
      currentOpen += (targetOpen - currentOpen) * ease;
      currentGlare += (targetGlare - currentGlare) * ease;
      currentGx += (targetGx - currentGx) * ease;
      currentGy += (targetGy - currentGy) * ease;

      applyStyles();

      const settled =
        Math.abs(targetRx - currentRx) < 0.02 &&
        Math.abs(targetRy - currentRy) < 0.02 &&
        Math.abs(targetOpen - currentOpen) < 0.005 &&
        Math.abs(targetScale - currentScale) < 0.0005 &&
        Math.abs(targetGlare - currentGlare) < 0.002;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function ensureTick() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function handlePointerMove(e: PointerEvent) {
      if (!el || paused) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

      targetRy = (px - 0.5) * 2 * MAX_TILT;
      targetRx = (0.5 - py) * 2 * MAX_TILT;
      targetScale = 1.028;
      targetOpen = 1;
      targetGlare = 0.18;
      targetGx = px * 100;
      targetGy = py * 100;
      ensureTick();
    }

    function handlePointerLeave() {
      targetRx = 0;
      targetRy = 0;
      targetScale = 1;
      targetOpen = 0;
      targetGlare = 0;
      targetGx = 50;
      targetGy = 35;
      ensureTick();
    }

    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [paused]);

  return (
    <div
      className={`animate-hero-float-journey mx-auto w-full max-w-[400px] ${
        paused ? "hero-ambient-paused" : ""
      }`}
    >
      <div
        ref={containerRef}
        className="relative pt-11 pr-5 pb-6"
        style={
          {
            perspective: "900px",
            "--rx": "0deg",
            "--ry": "0deg",
            "--sc": "1",
            "--open": "0",
            "--sx": "0px",
            "--sy": "0px",
          } as React.CSSProperties
        }
      >
        {/* 3D Layered Passport Stack */}
        <div
          className="relative"
          style={{
            transform:
              "rotateX(var(--rx)) rotateY(var(--ry)) scale3d(var(--sc), var(--sc), 1)",
            transformStyle: "preserve-3d",
            willChange: "transform",
          }}
        >
          {/* Floating Satellite Sticker #1 (Top-left boarding pass mini-tag) */}
          <div
            aria-hidden="true"
            className="animate-hero-sticker pointer-events-none absolute -top-5 -left-1 z-20 hidden rounded-xl border-2 border-[#0B1F3A] bg-[#FFFDF7] px-2.5 py-1.5 shadow-[3px_3px_0px_#0B1F3A] sm:flex sm:items-center sm:gap-1.5"
            style={
              {
                "--sticker-rot": "-8deg",
                "--sticker-dur": "4.2s",
                "--sticker-delay": "0.2s",
              } as React.CSSProperties
            }
          >
            <Ticket className="h-3.5 w-3.5 text-[#0056A3]" />
            <span className="font-mono text-[10px] font-extrabold text-[#0B1F3A]">
              BOARDING • QHI
            </span>
          </div>

          {/* Floating Satellite Sticker #2 (Bottom-right embossed stamp tag) */}
          <div
            aria-hidden="true"
            className="animate-hero-sticker pointer-events-none absolute right-0 -bottom-4 z-20 flex items-center gap-1.5 rounded-xl border-2 border-[#0B1F3A] bg-[#F4C95D] px-2.5 py-1.5 shadow-[3px_3px_0px_#0B1F3A]"
            style={
              {
                "--sticker-rot": "6deg",
                "--sticker-dur": "5.0s",
                "--sticker-delay": "1.1s",
              } as React.CSSProperties
            }
          >
            <Plane className="h-3.5 w-3.5 text-[#0B1F3A]" />
            <span className="font-mono text-[10px] font-extrabold text-[#0B1F3A]">
              UET • 2026
            </span>
          </div>

          {/* Rear Layer: Inner Visa / Map Page peeking open smoothly on hover */}
          <div
            aria-hidden="true"
            className="absolute -top-9 right-0 bottom-2 left-5 overflow-hidden rounded-2xl border-2 border-[#0B1F3A] bg-[#FFFDF7] shadow-[5px_5px_0px_#0B1F3A]"
            style={{
              transform:
                "translateZ(-14px) translateX(calc(var(--open) * 10px)) translateY(calc(var(--open) * -4px)) rotate(calc(var(--open) * 2.5deg))",
            }}
          >
            <div
              className="h-full w-full opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(#0B1F3A 0.65px, transparent 0.65px)",
                backgroundSize: "12px 12px",
              }}
            />
            <div className="absolute top-2 right-3 left-3 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-md border border-[#0B1F3A] bg-[#F4C95D] px-2 py-0.5 font-mono text-[9px] font-extrabold text-[#0B1F3A]">
                <Plane className="h-2.5 w-2.5" />
                <span>UET PLAY • 2026</span>
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[9px] font-extrabold text-[#0B1F3A]">
                <MapPin className="h-2.5 w-2.5 text-[#9E2A2B]" />
                <span>HÀ NỘI • VNU-UET</span>
              </span>
            </div>
            <div className="absolute right-2 bottom-2 rotate-[-8deg] rounded border border-dashed border-[#0056A3] bg-[#CBE7FF]/90 px-1.5 py-0.5 font-mono text-[8px] font-extrabold text-[#0056A3]">
              UET QUALIFIED
            </div>
          </div>

          {/* Middle Layer: Navy Passport Cover */}
          <div
            className="relative mr-5 overflow-hidden rounded-2xl border-2 border-[#0B1F3A] bg-[#0B1F3A] p-5 text-white sm:p-6"
            style={{
              transform:
                "translateZ(6px) translateX(calc(var(--open) * -3px)) rotateY(calc(var(--open) * -4deg))",
              transformStyle: "preserve-3d",
              boxShadow:
                "calc(6px - var(--sx)) calc(6px + var(--sy)) 0px #F4C95D, 0 22px 38px -14px rgba(11, 31, 58, 0.4)",
            }}
          >
            {/* Specular light reflection */}
            <div
              ref={glareRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
            />

            <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#F4C95D]/45" />

            {/* Subtle world map / animated flight-route SVG inside cover */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 120"
              className="pointer-events-none absolute top-14 right-2 left-2 w-[calc(100%-1rem)] opacity-20"
              fill="none"
            >
              <path
                d="M15 88 Q 95 18, 175 62 T 305 26"
                stroke="#F4C95D"
                strokeWidth="2"
                strokeDasharray="5 5"
                className="animate-hero-dash"
              />
              <circle cx="15" cy="88" r="4" fill="#F4C95D" />
              <circle cx="175" cy="62" r="3.5" fill="#CBE7FF" />
              <circle cx="305" cy="26" r="4" fill="#F4C95D" />
            </svg>

            <div
              className="relative space-y-4"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="flex items-center justify-between font-mono text-[10px] font-extrabold tracking-widest text-[#F4C95D] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5" />
                  <span>VNU • UET</span>
                </span>
                <span className="rounded border border-[#F4C95D]/50 px-1.5 py-0.5">
                  2026
                </span>
              </div>

              <div className="space-y-1 border-y border-[#F4C95D]/35 py-3.5 text-center">
                <p className="text-[11px] font-bold tracking-wider text-[#F4C95D] uppercase">
                  Hành trình khám phá ngành học
                </p>
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  UET PASSPORT
                </h2>
                <p className="text-xs font-medium text-white/80">
                  Trường Đại học Công nghệ — ĐHQGHN
                </p>
              </div>

              {/* Elevated 3D Emblem Layer (translateZ pop-out on tilt) */}
              <div
                className="flex items-center justify-center gap-3 py-1"
                style={{ transform: "translateZ(24px)" }}
              >
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#F4C95D] bg-[#13335B] shadow-md">
                  <Globe className="h-12 w-12 text-[#F4C95D]/90" strokeWidth={1.5} />
                  <div className="absolute -top-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#0B1F3A] bg-[#CBE7FF] text-[#0B1F3A]">
                    <Plane className="h-3.5 w-3.5" />
                  </div>
                  <span className="absolute -bottom-2.5 whitespace-nowrap rounded-lg border-2 border-[#0B1F3A] bg-[#F4C95D] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B1F3A]">
                    20 ngành học
                  </span>
                </div>

                <div className="-rotate-6 rounded-xl border-2 border-dashed border-[#CBE7FF]/80 bg-[#13335B]/90 px-2.5 py-2 text-center shadow-sm">
                  <Compass className="mx-auto h-4 w-4 text-[#CBE7FF]" />
                  <p className="mt-0.5 font-mono text-[9px] font-extrabold text-[#CBE7FF]">
                    TRẠM 01
                  </p>
                  <p className="font-mono text-[8px] font-bold text-[#F4C95D]">
                    UET PLAY
                  </p>
                </div>
              </div>

              {/* Metadata Strip */}
              <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/20 bg-white/8 p-2.5 text-center">
                <div>
                  <p className="text-[10px] text-white/75">Câu hỏi</p>
                  <p className="font-mono text-xs font-extrabold text-[#F4C95D]">
                    10
                  </p>
                </div>
                <div className="border-x border-white/20">
                  <p className="text-[10px] text-white/75">Khoa &amp; Viện</p>
                  <p className="font-mono text-xs font-extrabold text-white">08</p>
                </div>
                <div>
                  <p className="text-[10px] text-white/75">Mã trường</p>
                  <p className="font-mono text-xs font-extrabold text-white">QHI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
