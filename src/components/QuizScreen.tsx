"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { HeroMotionBackdrop } from "@/components/HeroMotionBackdrop";
import { useMotionPause } from "@/lib/useMotionPause";
import type { QuizQuestion } from "@/types/quiz";

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  onBack: () => void;
  onNext: () => void;
  onExit: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];
const LETTER_BADGE_BG = [
  "#CBE7FF",
  "#F4C95D",
  "#B8F2D6",
  "#E6DCFF",
  "#FFD9CC",
];

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  selectedOptionId,
  onSelectOption,
  onBack,
  onNext,
  onExit,
}: QuizScreenProps) {
  const scrollTargetRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const lastScrolledQuestionId = useRef<string | null>(null);
  const motionPaused = useMotionPause(scrollTargetRef);

  // Scroll to the question area only after a new question renders, respecting sticky header and reduced motion
  useEffect(() => {
    if (lastScrolledQuestionId.current === question.id) return;
    lastScrolledQuestionId.current = question.id;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const rafId = window.requestAnimationFrame(() => {
      scrollTargetRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      headingRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [question.id]);

  const progressPercent = Math.round(
    ((currentIndex + 1) / totalQuestions) * 100,
  );
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <section
      ref={scrollTargetRef}
      className="blueprint-bg relative min-h-[calc(100vh-140px)] scroll-mt-20 overflow-hidden py-4 sm:scroll-mt-24 sm:py-6"
    >
      <HeroMotionBackdrop paused={motionPaused} variant="quiz" />

      {/* Standalone top-left back-to-home button */}
      <div className="relative z-10 mx-auto mb-3 max-w-6xl px-3 sm:px-6">
        <button
          type="button"
          onClick={onExit}
          className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#FFD9CC] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về trang mở đầu</span>
        </button>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl px-3 sm:px-6">
        {/* Progress header */}
        <div className="neo-card mb-3.5 space-y-2 rounded-2xl bg-white px-4 py-3 sm:px-5 sm:py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-lg border-2 border-[#0B1F3A] bg-[#0B1F3A] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#F4C95D]">
              Câu {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-xs font-bold text-[#475569]">
              Tiến độ {progressPercent}%
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Tiến độ: câu ${currentIndex + 1} trên ${totalQuestions}`}
            className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[#0B1F3A] bg-[#FFFBF2]"
          >
            <div
              className="h-full bg-[#0056A3] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div
          key={question.id}
          className="animate-passport-enter passport-paper neo-card rounded-2xl p-4 sm:p-6"
        >
          <div className="min-h-[4.25rem] space-y-1 border-b-2 border-[#0B1F3A] pb-3.5">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-base font-extrabold leading-snug text-[#0B1F3A] focus:outline-none sm:text-xl"
            >
              {question.prompt}
            </h1>
            <p className="text-xs leading-relaxed font-medium text-[#334155] sm:text-sm">
              {question.subtitle}
            </p>
          </div>

          {/* Options */}
          <div
            className="mt-3.5 space-y-2"
            role="radiogroup"
            aria-label={question.prompt}
          >
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
              const badgeBg = option.isUnsure
                ? "#F1F5F9"
                : LETTER_BADGE_BG[idx % LETTER_BADGE_BG.length];

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(option.id)}
                  className={`group flex min-h-[44px] w-full cursor-pointer items-start gap-3 rounded-xl border-2 border-[#0B1F3A] px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056A3] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#0B1F3A] sm:px-4 sm:py-3 ${
                    isSelected
                      ? "-translate-x-0.5 -translate-y-0.5 bg-[#CBE7FF] shadow-[4px_4px_0px_#0B1F3A]"
                      : option.isUnsure
                        ? "border-dashed bg-white/85 hover:border-solid hover:bg-[#F1F5F9] hover:shadow-[3px_3px_0px_#0B1F3A]"
                        : "bg-white shadow-[2px_2px_0px_#0B1F3A] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#FFF5D6] hover:shadow-[4px_4px_0px_#0B1F3A]"
                  }`}
                >
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 border-[#0B1F3A] font-mono text-xs font-extrabold transition-colors duration-150"
                    style={{
                      backgroundColor: isSelected ? "#0056A3" : badgeBg,
                      color: isSelected ? "#FFFFFF" : "#0B1F3A",
                    }}
                  >
                    {option.isUnsure ? (
                      <HelpCircle className="h-3.5 w-3.5" />
                    ) : (
                      letter
                    )}
                  </span>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-sm font-extrabold leading-snug text-[#0B1F3A]">
                      {option.label}
                    </p>
                    <p className="text-xs leading-snug font-medium text-[#334155]">
                      {option.detail}
                    </p>
                  </div>

                  <span className="mt-1 shrink-0">
                    {isSelected ? (
                      <CheckCircle2 className="h-5 w-5 text-[#0056A3]" />
                    ) : (
                      <span className="block h-5 w-5 rounded-full border-2 border-[#0B1F3A]/40 bg-white transition-colors duration-150 group-hover:border-[#0B1F3A]" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t-2 border-[#0B1F3A] pt-3.5">
            <button
              type="button"
              onClick={onBack}
              disabled={currentIndex === 0}
              className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D] disabled:cursor-not-allowed disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] disabled:opacity-70 disabled:shadow-none"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0056A3] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#0B1F3A] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#64748B] disabled:shadow-none"
            >
              <span>{isLast ? "Xem kết quả" : "Câu tiếp theo"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
