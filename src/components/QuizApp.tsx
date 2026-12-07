"use client";

import { useEffect, useMemo, useState } from "react";
import { LandingScreen } from "@/components/LandingScreen";
import { QuizScreen } from "@/components/QuizScreen";
import { ResultScreen } from "@/components/ResultScreen";
import { evaluateQuiz, getActiveQuestions } from "@/lib/scoring";
import type { QuizAnswers } from "@/types/quiz";

type ScreenMode = "landing" | "quiz" | "result";

const STORAGE_KEY = "uet-passport-session-v1";

function encodeAnswersParam(answers: QuizAnswers): string {
  return Object.entries(answers)
    .map(([k, v]) => `${k}.${v}`)
    .join(",");
}

function decodeAnswersParam(raw: string): QuizAnswers | null {
  if (!raw) return null;
  const parsed: QuizAnswers = {};
  for (const part of raw.split(",")) {
    const dot = part.indexOf(".");
    if (dot <= 0) continue;
    const qId = part.slice(0, dot).trim();
    const optId = part.slice(dot + 1).trim();
    if (qId && optId) {
      parsed[qId] = optId;
    }
  }
  return Object.keys(parsed).length >= 5 ? parsed : null;
}

export function QuizApp() {
  const [screen, setScreen] = useState<ScreenMode>("landing");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [sharedAnswers, setSharedAnswers] = useState<QuizAnswers | null>(null);
  const [origin, setOrigin] = useState("");
  const [hasSavedSession, setHasSavedSession] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);

    const params = new URLSearchParams(window.location.search);
    const sharedRaw = params.get("r");
    if (sharedRaw) {
      const decoded = decodeAnswersParam(sharedRaw);
      if (decoded) {
        setSharedAnswers(decoded);
        setScreen("result");
        return;
      }
    }

    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          screen?: ScreenMode;
          currentIndex?: number;
          answers?: QuizAnswers;
        };
        if (parsed.answers && Object.keys(parsed.answers).length > 0) {
          setAnswers(parsed.answers);
          setCurrentIndex(
            typeof parsed.currentIndex === "number" ? parsed.currentIndex : 0,
          );
          if (parsed.screen === "result") {
            setScreen("result");
          } else {
            setHasSavedSession(true);
          }
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (sharedAnswers) return;
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ screen, currentIndex, answers }),
      );
    } catch {
      // Ignore storage errors
    }
  }, [screen, currentIndex, answers, sharedAnswers]);

  const activeQuestions = useMemo(
    () => getActiveQuestions(answers),
    [answers],
  );

  const safeIndex = Math.min(currentIndex, activeQuestions.length - 1);
  const currentQuestion = activeQuestions[safeIndex];

  const effectiveAnswers = sharedAnswers ?? answers;
  const result = useMemo(
    () => (screen === "result" ? evaluateQuiz(effectiveAnswers) : null),
    [screen, effectiveAnswers],
  );

  const shareUrl = useMemo(() => {
    const encoded = encodeAnswersParam(effectiveAnswers);
    const base = origin || "https://uet-quiz.vercel.app";
    return encoded ? `${base}/?r=${encodeURIComponent(encoded)}` : base;
  }, [origin, effectiveAnswers]);

  function handleStartFresh() {
    setSharedAnswers(null);
    setAnswers({});
    setCurrentIndex(0);
    setDirection("forward");
    setHasSavedSession(false);
    setScreen("quiz");
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState({}, "", "/");
    }
  }

  function handleResume() {
    setSharedAnswers(null);
    setDirection("forward");
    setScreen("quiz");
  }

  function handleSelectOption(optionId: string) {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  }

  function handleBack() {
    if (safeIndex > 0) {
      setDirection("backward");
      setCurrentIndex(safeIndex - 1);
    }
  }

  function handleNext() {
    if (!currentQuestion || !answers[currentQuestion.id]) return;
    if (safeIndex < activeQuestions.length - 1) {
      setDirection("forward");
      setCurrentIndex(safeIndex + 1);
    } else {
      setScreen("result");
    }
  }

  function handleExitToLanding() {
    setSharedAnswers(null);
    setHasSavedSession(screen !== "result" && Object.keys(answers).length > 0);
    setScreen("landing");
    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState({}, "", "/");
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  }

  if (screen === "quiz" && currentQuestion) {
    return (
      <QuizScreen
        question={currentQuestion}
        currentIndex={safeIndex}
        totalQuestions={activeQuestions.length}
        direction={direction}
        selectedOptionId={answers[currentQuestion.id]}
        onSelectOption={handleSelectOption}
        onBack={handleBack}
        onNext={handleNext}
        onExit={handleExitToLanding}
      />
    );
  }

  if (screen === "result" && result) {
    return (
      <ResultScreen
        result={result}
        shareUrl={shareUrl}
        isSharedPreview={Boolean(sharedAnswers)}
        onRestart={handleStartFresh}
        onBackToHome={handleExitToLanding}
      />
    );
  }

  return (
    <LandingScreen
      onStart={handleStartFresh}
      hasInProgress={hasSavedSession}
      onResume={handleResume}
    />
  );
}
