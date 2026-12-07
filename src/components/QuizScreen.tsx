"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, Home, Keyboard } from "lucide-react";
import type { QuizQuestion } from "@/types/quiz";

interface QuizScreenProps {
  question: QuizQuestion;
  currentStep: number;
  totalSteps: number;
  selectedOptionId?: string;
  direction: "next" | "prev";
  onSelect: (optionId: string) => void;
  onBack: () => void;
  onNext: () => void;
  onBackToHome: () => void;
}

export function QuizScreen({
  question,
  currentStep,
  totalSteps,
  selectedOptionId,
  direction,
  onSelect,
  onBack,
  onNext,
  onBackToHome,
}: QuizScreenProps) {
  const sectionTopRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const isLastStep = currentStep === totalSteps - 1;
  const progressPct = Math.round(((currentStep + 1) / totalSteps) * 100);

  // Auto-scroll smoothly when question changes and move keyboard focus cleanly
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    sectionTopRef.current?.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });

    const timer = window.setTimeout(() => {
      headingRef.current?.focus({ preventScroll: true });
    }, 60);

    return () => window.clearTimeout(timer);
  }, [question.id, currentStep]);

  // Linear-inspired keyboard-first navigation (1-5 or A-E, Enter, ArrowLeft)
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key;
      const numericIndex = Number(key) - 1;
      if (
        key >= "1" &&
        key <= "9" &&
        numericIndex >= 0 &&
        numericIndex < question.options.length
      ) {
        event.preventDefault();
        onSelect(question.options[numericIndex].id);
        return;
      }

      const upper = key.toUpperCase();
      if (upper >= "A" && upper <= "E") {
        const letterIndex = upper.charCodeAt(0) - 65;
        if (letterIndex >= 0 && letterIndex < question.options.length) {
          event.preventDefault();
          onSelect(question.options[letterIndex].id);
          return;
        }
      }

      if (key === "ArrowLeft" && currentStep > 0) {
        event.preventDefault();
        onBack();
        return;
      }

      if (
        key === "Enter" &&
        selectedOptionId &&
        target?.tagName !== "BUTTON" &&
        target?.tagName !== "A"
      ) {
        event.preventDefault();
        onNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [question.options, currentStep, selectedOptionId, onSelect, onBack, onNext]);

  return (
    <section
      ref={sectionTopRef}
      className="swiss-grid-bg scroll-mt-20 py-5 sm:scroll-mt-24 sm:py-8"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Standalone top-left Home return button */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToHome}
            className="swiss-btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            <Home className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
            <span>Về trang mở đầu</span>
          </button>

          <div className="hidden items-center gap-1.5 rounded-lg border border-[#D8E2EF] bg-white px-3 py-1.5 font-mono text-[11px] font-medium text-[#475569] sm:inline-flex">
            <Keyboard className="h-3.5 w-3.5 text-[#1764B0]" aria-hidden="true" />
            <span>Phím 1–{question.options.length} chọn · Enter tiếp tục</span>
          </div>
        </div>

        {/* Precision Stepper Bar */}
        <div className="bento-card mb-4 rounded-2xl px-4 py-3.5 sm:px-5">
          <div className="mb-2.5 flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="font-mono text-[#1764B0]">
              CÂU HỎI {currentStep + 1} / {totalSteps}
            </span>
            <span className="font-mono tabular-nums text-[#475569]">
              {progressPct}%
            </span>
          </div>

          <div
            className="grid gap-1.5"
            style={{
              gridTemplateColumns: `repeat(${totalSteps}, minmax(0, 1fr))`,
            }}
            role="progressbar"
            aria-valuenow={currentStep + 1}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            aria-label={`Tiến độ ${currentStep + 1} trên ${totalSteps} câu hỏi`}
          >
            {Array.from({ length: totalSteps }).map((_, index) => {
              const isDone = index < currentStep;
              const isCurrent = index === currentStep;
              return (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-colors duration-200 ${
                    isCurrent
                      ? "bg-[#1764B0]"
                      : isDone
                        ? "bg-[#081F3D]"
                        : "bg-[#E2E8F0]"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        <div
          key={question.id}
          className={`bento-card rounded-2xl p-5 sm:p-7 ${
            direction === "prev" ? "animate-quiz-prev" : "animate-quiz-next"
          }`}
        >
          <div className="mb-5 border-b border-[#E6EEF8] pb-4">
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-extrabold leading-snug text-[#081F3D] outline-none sm:text-2xl"
            >
              {question.prompt}
            </h1>
            {question.subtitle && (
              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                {question.subtitle}
              </p>
            )}
          </div>

          {/* Radio Option Cards with Keycaps & SVG Stroke Checkmark */}
          <div
            role="radiogroup"
            aria-labelledby="quiz-question-options"
            className="space-y-2.5"
          >
            {question.options.map((option, idx) => {
              const isSelected = selectedOptionId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelect(option.id)}
                  className={`focus-ring group flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                    isSelected
                      ? "border-[#1764B0] bg-[#F5F8FC] shadow-[inset_3px_0_0_#1764B0]"
                      : "border-[#D8E2EF] bg-white hover:border-[#94B4D8] hover:bg-[#F8FBFF]"
                  }`}
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-colors sm:mt-0 ${
                        isSelected
                          ? "border-[#1764B0] bg-[#1764B0] text-white"
                          : "border-[#D8E2EF] bg-[#F5F8FC] text-[#334155] group-hover:border-[#94B4D8]"
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div>
                      <p className="text-sm font-bold leading-snug text-[#081F3D] sm:text-base">
                        {option.label}
                      </p>
                      {option.detail && (
                        <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                          {option.detail}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Animated SVG Checkmark */}
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isSelected
                        ? "border-[#1764B0] bg-[#1764B0] text-white"
                        : "border-[#CBD5E1] bg-white text-transparent"
                    }`}
                  >
                    <svg
                      viewBox="0 0 20 20"
                      className="h-3.5 w-3.5"
                      fill="none"
                    >
                      <path
                        d="M5 10.5L8.4 13.8L15.2 6.8"
                        stroke="currentColor"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`check-stroke ${
                          isSelected ? "check-stroke-active" : ""
                        }`}
                      />
                    </svg>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step Footer Navigation */}
          <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6EEF8] pt-4">
            <button
              type="button"
              onClick={onBack}
              disabled={currentStep === 0}
              className="swiss-btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Quay lại</span>
            </button>

            <button
              type="button"
              onClick={onNext}
              disabled={!selectedOptionId}
              className="swiss-btn-primary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-45"
            >
              <span>{isLastStep ? "Xem kết quả" : "Tiếp tục"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
