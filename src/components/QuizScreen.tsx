"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Check, HelpCircle, Plane } from "lucide-react";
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
    direction === "backward" ? "animate-step-backward" : "animate-step-forward";

  return (
    <section
      ref={scrollTargetRef}
      className="surface-light min-h-[calc(100vh-140px)] scroll-mt-20 py-4 sm:scroll-mt-24 sm:py-6"
    >
      {/* Top-left standalone return */}
      <div className="mx-auto mb-3 max-w-6xl px-3 sm:px-6">
        <button
          type="button"
          onClick={onExit}
          className="ui-action inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#1764B0]/5 hover:text-[#1764B0] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về trang mở đầu</span>
        </button>
      </div>

      <div className="mx-auto max-w-3xl px-3 sm:px-6">
        {/* Flight Telemetry Progress Bar */}
        <div className="mb-3.5 rounded-2xl bg-[#081F3D] px-4 py-3 text-white shadow-md sm:px-6 sm:py-3.5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-mono font-bold text-[#D4B478]">
              Chặng {currentIndex + 1} / {totalQuestions}
            </span>
            <span className="font-mono text-white/75">{progressPercent}%</span>
          </div>

          <div
            role="progressbar"
            aria-valuenow={currentIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalQuestions}
            aria-label={`Tiến độ: chặng ${currentIndex + 1} trên ${totalQuestions}`}
            className="relative h-2 w-full rounded-full bg-white/15"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1764B0] to-[#D4B478] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
            <span
              aria-hidden="true"
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
              style={{ left: `${progressPercent}%` }}
            >
              <Plane className="h-4 w-4 text-[#D4B478]" />
            </span>
          </div>
        </div>

        {/* Question Card */}
        <div
          key={question.id}
          className={`${transitionClass} stage-card rounded-2xl bg-white p-4 sm:p-6`}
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
                  className={`group ui-action flex min-h-[44px] w-full cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-2.5 text-left sm:px-4 sm:py-3 ${
                    isSelected
                      ? "border-[#1764B0] bg-[#1764B0]/[0.07] ring-1 ring-[#1764B0]"
                      : option.isUnsure
                        ? "border-dashed border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#1764B0]/50 hover:bg-white"
                        : "border-[#DCE5F2] bg-white hover:border-[#1764B0]/50 hover:bg-[#F5F8FC]"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors duration-150 ${
                      isSelected
                        ? "bg-[#1764B0] text-white"
                        : option.isUnsure
                          ? "bg-[#E2E8F0] text-[#475569]"
                          : "bg-[#081F3D]/6 text-[#081F3D] group-hover:bg-[#1764B0]/15 group-hover:text-[#1764B0]"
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
                        ? "border-[#1764B0] bg-[#1764B0] text-white"
                        : "border-[#CBD5E1] bg-white text-transparent group-hover:border-[#1764B0]/60"
                    }`}
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#DCE5F2] pt-3.5">
            <button
              type="button"
              onClick={onBack}
              disabled={currentIndex === 0}
              className="ui-action inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#081F3D] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0] disabled:cursor-not-allowed disabled:bg-[#F8FAFC] disabled:text-[#94A3B8] disabled:opacity-60"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className="ui-action inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1764B0] px-6 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#081F3D] disabled:cursor-not-allowed disabled:bg-[#CBD5E1] disabled:text-[#64748B] disabled:shadow-none"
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
