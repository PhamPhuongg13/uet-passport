"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check, HelpCircle } from "lucide-react";
import type { QuizQuestion } from "@/types/quiz";

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  direction?: "forward" | "backward";
  selectedOptionId?: string;
  onSelectOption: (optionId: string) => void;
  onBack: () => void;
  onNext: () => void;
  onExit: () => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuizScreen({
  question,
  currentIndex,
  totalQuestions,
  direction = "forward",
  selectedOptionId,
  onSelectOption,
  onBack,
  onNext,
  onExit,
}: QuizScreenProps) {
  const scrollTargetRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const lastScrolledQuestionId = useRef<string | null>(null);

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
  const transitionClass =
    direction === "backward"
      ? "animate-slide-backward"
      : "animate-slide-forward";

  return (
    <section
      ref={scrollTargetRef}
      className="editorial-bg min-h-[calc(100vh-140px)] scroll-mt-20 py-4 sm:scroll-mt-24 sm:py-6"
    >
      {/* Top-left standalone exit button */}
      <div className="mx-auto mb-3 max-w-6xl px-3 sm:px-6">
        <button
          type="button"
          onClick={onExit}
          className="interactive-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#1764B0]/5 hover:text-[#1764B0] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về trang mở đầu</span>
        </button>
      </div>

      <div className="mx-auto max-w-3xl px-3 sm:px-6">
        {/* Segmented Progress Header */}
        <div className="editorial-card mb-3.5 rounded-2xl bg-white px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[#1764B0]">
              Câu {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="text-xs font-medium text-[#64748B]">
              {progressPercent}% hoàn thành
            </span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Tiến độ: câu ${currentIndex + 1} trên ${totalQuestions}`}
            className="grid grid-cols-10 gap-1.5"
          >
            {Array.from({ length: totalQuestions }).map((_, idx) => {
              const completed = idx < currentIndex;
              const current = idx === currentIndex;
              return (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full transition-colors duration-200 ${
                    current
                      ? "bg-[#D4B478]"
                      : completed
                        ? "bg-[#1764B0]"
                        : "bg-[#DCE5F2]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Question Card with Directional Transition */}
        <div
          key={question.id}
          className={`${transitionClass} editorial-card rounded-2xl bg-white p-4 sm:p-6`}
        >
          <div className="min-h-[4rem] space-y-1 border-b border-[#DCE5F2] pb-3.5">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-base font-bold leading-snug text-[#081F3D] focus:outline-none sm:text-xl"
            >
              {question.prompt}
            </h1>
            <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
              {question.subtitle}
            </p>
          </div>

          {/* Radio Option Cards */}
          <div
            className="mt-3.5 space-y-2"
            role="radiogroup"
            aria-label={question.prompt}
          >
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              const letter = OPTION_LETTERS[idx] ?? String(idx + 1);

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectOption(option.id)}
                  className={`group interactive-control relative flex min-h-[44px] w-full cursor-pointer items-start gap-3 overflow-hidden rounded-xl border px-3.5 py-2.5 text-left sm:px-4 sm:py-3 ${
                    isSelected
                      ? "border-[#1764B0] bg-[#1764B0]/[0.06] ring-1 ring-[#1764B0]"
                      : option.isUnsure
                        ? "border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#1764B0]/50 hover:bg-white"
                        : "border-[#DCE5F2] bg-white hover:border-[#1764B0]/50 hover:bg-[#F5F8FC]"
                  }`}
                >
                  {/* Left vertical accent bar when selected */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-1 transition-opacity duration-150 ${
                      isSelected ? "bg-[#1764B0] opacity-100" : "opacity-0"
                    }`}
                  />

                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#1764B0] text-white"
                        : option.isUnsure
                          ? "bg-[#E2E8F0] text-[#475569]"
                          : "bg-[#EEF4FC] text-[#081F3D] group-hover:bg-[#1764B0]/15 group-hover:text-[#1764B0]"
                    }`}
                  >
                    {option.isUnsure ? (
                      <HelpCircle className="h-3.5 w-3.5" />
                    ) : (
                      letter
                    )}
                  </span>

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <p className="text-sm font-semibold leading-snug text-[#081F3D]">
                      {option.label}
                    </p>
                    <p className="text-xs leading-snug text-[#475569]">
                      {option.detail}
                    </p>
                  </div>

                  <span
                    className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-all duration-150 ${
                      isSelected
                        ? "scale-100 border-[#1764B0] bg-[#1764B0] text-white"
                        : "border-[#CBD5E1] bg-white text-transparent group-hover:border-[#1764B0]/60"
                    }`}
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#DCE5F2] pt-3.5">
            <button
              type="button"
              onClick={onBack}
              disabled={currentIndex === 0}
              className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#081F3D] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0] disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1764B0] px-6 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#081F3D] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#64748B] disabled:shadow-none"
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
