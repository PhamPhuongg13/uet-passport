"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { HeroMotionBackdrop } from "@/components/HeroMotionBackdrop";
import { PassportBookletVisual } from "@/components/PassportVisual";
import { RainbowPixelText } from "@/components/RainbowPixelText";
import { useMotionPause } from "@/lib/useMotionPause";

interface LandingScreenProps {
  onStart: () => void;
  hasInProgress?: boolean;
  onResume?: () => void;
}

export function LandingScreen({
  onStart,
  hasInProgress,
  onResume,
}: LandingScreenProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const motionPaused = useMotionPause(sectionRef);

  // Desktop subtle multi-layer parallax across Hero
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    if (reducedMotion.matches || coarsePointer.matches) return;

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    function tick() {
      if (!el) return;
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      el.style.setProperty("--px", currentX.toFixed(3));
      el.style.setProperty("--py", currentY.toFixed(3));

      if (
        Math.abs(targetX - currentX) > 0.004 ||
        Math.abs(targetY - currentY) > 0.004
      ) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function onMove(e: PointerEvent) {
      if (!el || motionPaused) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    function onLeave() {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    }

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [motionPaused]);

  return (
    <section
      ref={sectionRef}
      className="blueprint-bg relative overflow-hidden border-b-2 border-[#0B1F3A]"
      style={{ "--px": 0, "--py": 0 } as React.CSSProperties}
    >
      <HeroMotionBackdrop paused={motionPaused} />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border-2 border-[#0B1F3A] bg-[#F4C95D] px-4 py-1.5 shadow-[3px_3px_0px_#0B1F3A]">
              <span className="font-mono text-xs font-extrabold tracking-wider text-[#0B1F3A] uppercase">
                TRẠM 01 | UET PLAY • UET PASSPORT
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-[26px] leading-[1.38] font-extrabold text-[#0B1F3A] sm:text-4xl sm:leading-[1.3] lg:text-[44px]">
                <RainbowPixelText
                  text="BẠN SẼ MỞ KHÓA"
                  baseColor="#0B1F3A"
                  startIndex={0}
                  paused={motionPaused}
                  className="block"
                />
                <span className="relative mt-2 inline-block max-w-full rounded-xl border-2 border-[#0B1F3A] bg-[#CBE7FF] px-3.5 py-2 leading-[1.3] text-[#0056A3] shadow-[4px_4px_0px_#0B1F3A] sm:px-4 sm:py-2">
                  {/* Subtle retro pixel stars framing the highlight pill */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className={`animate-hero-star pointer-events-none absolute -top-2.5 -right-2.5 h-3.5 w-3.5 text-[#D4A742] ${
                      motionPaused ? "hero-ambient-paused" : ""
                    }`}
                    fill="currentColor"
                  >
                    <rect x="5" y="0" width="2" height="12" />
                    <rect x="0" y="5" width="12" height="2" />
                    <rect x="3" y="3" width="6" height="6" opacity="0.45" />
                  </svg>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    className={`animate-hero-star pointer-events-none absolute -bottom-2 -left-2.5 h-3 w-3 text-[#0056A3] ${
                      motionPaused ? "hero-ambient-paused" : ""
                    }`}
                    style={{ "--star-delay": "1.6s" } as React.CSSProperties}
                    fill="currentColor"
                  >
                    <rect x="5" y="1" width="2" height="10" />
                    <rect x="1" y="5" width="10" height="2" />
                  </svg>
                  <RainbowPixelText
                    text="NGÀNH HỌC NÀO?"
                    baseColor="#0056A3"
                    startIndex={14}
                    paused={motionPaused}
                  />
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed font-medium text-[#1E293B] sm:text-lg">
                Bạn đam mê công nghệ nhưng chưa biết nên chọn ngành nào? Cùng{" "}
                <strong className="font-extrabold text-[#0B1F3A]">
                  UET Passport
                </strong>{" "}
                khám phá sở thích của bản thân và tìm hiểu{" "}
                <strong className="font-extrabold text-[#0056A3]">
                  20 ngành học tại UET
                </strong>
                !
              </p>
            </div>

            {/* Concise meta line */}
            <p className="inline-block rounded-xl border-2 border-[#0B1F3A] bg-white px-4 py-2 text-xs font-extrabold text-[#0B1F3A] shadow-[3px_3px_0px_#0B1F3A] sm:text-sm">
              10 câu hỏi • Khoảng 3 phút • 20 ngành học
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStart}
                className="neo-btn inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#0056A3] px-6 py-3.5 text-sm font-extrabold text-white hover:bg-[#0B1F3A] sm:text-base"
              >
                <span>Bắt đầu hành trình</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {hasInProgress && onResume && (
                <button
                  type="button"
                  onClick={onResume}
                  className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F4C95D] px-5 py-3.5 text-sm font-extrabold text-[#0B1F3A] hover:bg-[#E7B740]"
                >
                  <span>Tiếp tục lượt đang làm</span>
                </button>
              )}

              <Link
                href="/explore"
                className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D]"
              >
                <Compass className="h-4 w-4 text-[#0056A3]" />
                <span>Khám phá 20 ngành học</span>
              </Link>
            </div>

            <p className="max-w-xl text-xs leading-relaxed font-medium text-[#475569]">
              Lưu ý: Kết quả trắc nghiệm mang tính gợi ý khám phá sở thích,
              không thay thế tư vấn tuyển sinh hoặc hướng nghiệp chuyên nghiệp.
            </p>
          </div>

          {/* Right column: Passport visual */}
          <div className="min-w-0 lg:col-span-5">
            <PassportBookletVisual paused={motionPaused} />
          </div>
        </div>
      </div>
    </section>
  );
}
