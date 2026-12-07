"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  RotateCcw,
  Share2,
  Sparkles,
} from "lucide-react";
import { CLUSTER_MAP } from "@/data/clusters";
import { FireworksCanvas } from "@/components/FireworksCanvas";
import { HeroMotionBackdrop } from "@/components/HeroMotionBackdrop";
import { PassportStamp, PassportStampSeal } from "@/components/PassportVisual";
import { useMotionPause } from "@/lib/useMotionPause";
import type { QuizResult } from "@/types/quiz";

interface ResultScreenProps {
  result: QuizResult;
  shareUrl: string;
  isSharedPreview?: boolean;
  onRestart: () => void;
  onBackToHome: () => void;
}

export function ResultScreen({
  result,
  shareUrl,
  isSharedPreview = false,
  onRestart,
  onBackToHome,
}: ResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const resultTopRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const motionPaused = useMotionPause(resultTopRef);
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>(
    () => {
      const first = result.recommendations[0]?.major.code;
      return first ? { [first]: true } : {};
    },
  );

  // Scroll smoothly to top of result once rendered and focus the result heading
  useEffect(() => {
    const first = result.recommendations[0]?.major.code;
    setExpandedCodes(first ? { [first]: true } : {});

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const rafId = window.requestAnimationFrame(() => {
      resultTopRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
      headingRef.current?.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [result]);

  function toggleExpand(code: string) {
    setExpandedCodes((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  }

  async function handleShare() {
    const topTitles = result.recommendations
      .map((r) => `${r.major.code} – ${r.major.name}`)
      .join(", ");
    const shareText = `Mình vừa hoàn thành UET Passport và khám phá nhóm "${result.primaryStamp.name}". 3 ngành UET gợi ý: ${topTitles}. Thử ngay cùng UET Passport!`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "UET Passport — Kết quả khám phá ngành học",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard copy
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } catch {
        // Ignore clipboard errors
      }
    }
  }

  return (
    <section
      ref={resultTopRef}
      className="blueprint-bg relative scroll-mt-20 overflow-hidden py-5 sm:scroll-mt-24 sm:py-8"
    >
      <HeroMotionBackdrop paused={motionPaused} variant="result" />

      {/* Triggers exactly once per ResultScreen mount on quiz completion */}
      {!isSharedPreview && <FireworksCanvas triggerKey={1} />}

      {/* Standalone top-left back-to-home button */}
      <div className="relative z-10 mx-auto mb-3.5 max-w-6xl px-3 sm:px-6">
        <button
          type="button"
          onClick={onBackToHome}
          className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại trang mở đầu</span>
        </button>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl space-y-6 px-3 sm:px-6">
        {isSharedPreview && (
          <div className="neo-card flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F4C95D] px-4 py-3 text-sm text-[#0B1F3A]">
            <span className="font-semibold">
              Bạn đang xem kết quả <strong>UET Passport</strong> được chia sẻ từ
              bạn bè.
            </span>
            <button
              type="button"
              onClick={onRestart}
              className="neo-btn cursor-pointer rounded-lg bg-[#0056A3] px-3.5 py-1.5 text-xs font-extrabold text-white hover:bg-[#0B1F3A]"
            >
              Làm trắc nghiệm của bạn
            </button>
          </div>
        )}

        {/* Top Summary Card */}
        <div className="animate-passport-enter passport-paper neo-card overflow-hidden rounded-2xl">
          <div className="border-b-2 border-[#0B1F3A] bg-[#0B1F3A] px-5 py-3 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold tracking-wider text-[#F4C95D] uppercase">
                UET PASSPORT • KẾT QUẢ KHÁM PHÁ
              </span>
            </div>
          </div>

          <div className="space-y-5 p-5 sm:p-7">
            <div className="space-y-1.5">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="text-2xl font-extrabold text-[#0B1F3A] focus:outline-none sm:text-3xl"
              >
                {result.confidenceLevel === "low"
                  ? "Bạn đang muốn tìm hiểu nhiều hướng khác nhau"
                  : "Bạn thuộc nhóm công nghệ nào?"}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed font-medium text-[#1E293B] sm:text-base">
                {result.summaryNote}
              </p>
            </div>

            {result.confidenceLevel === "low" ? (
              <div className="inline-flex items-center gap-3.5 rounded-2xl border-2 border-[#0B1F3A] bg-[#FFFDF7] p-4 shadow-[4px_4px_0px_#0B1F3A] sm:gap-4">
                <PassportStampSeal
                  variant="primary"
                  bottomLabel="KHÁM PHÁ MỞ"
                />
                <div>
                  <p className="text-xs font-extrabold text-[#0056A3]">
                    Khám phá đa hướng
                  </p>
                  <p className="text-sm font-extrabold text-[#0B1F3A]">
                    Chưa nghiêng hẳn về một nhóm cố định
                  </p>
                </div>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                <PassportStamp
                  cluster={result.primaryStamp}
                  variant="primary"
                />
                {result.secondaryStamp && (
                  <PassportStamp
                    cluster={result.secondaryStamp}
                    variant="secondary"
                  />
                )}
              </div>
            )}

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 border-t-2 border-[#0B1F3A]/15 pt-4">
              <button
                type="button"
                onClick={handleShare}
                className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0056A3] px-4 py-2.5 text-sm font-extrabold text-white hover:bg-[#0B1F3A]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Đã sao chép kết quả</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4" />
                    <span>Chia sẻ kết quả</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-extrabold text-[#0B1F3A] hover:bg-[#CBE7FF] hover:text-[#0056A3]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Làm lại trắc nghiệm</span>
              </button>

              <Link
                href="/explore"
                className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#F4C95D] px-4 py-2.5 text-sm font-extrabold text-[#0B1F3A] hover:bg-[#E7B740]"
              >
                <Compass className="h-4 w-4" />
                <span>Khám phá 20 ngành học</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Top 3 Recommended Majors */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
            3 ngành học gợi ý dành cho bạn
          </h2>

          <div className="space-y-4">
            {result.recommendations.map(({ major, rank, badge, reasons }) => {
              const cluster = CLUSTER_MAP[major.clusterId];
              const isExpanded = Boolean(expandedCodes[major.code]);

              return (
                <article
                  key={major.code}
                  className="neo-card rounded-2xl bg-white p-5 sm:p-6"
                >
                  <div className="space-y-1.5 border-b-2 border-[#0B1F3A]/15 pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-lg border-2 border-[#0B1F3A] px-2.5 py-0.5 text-xs font-extrabold ${
                          rank === 1
                            ? "bg-[#F4C95D] text-[#0B1F3A]"
                            : "bg-[#CBE7FF] text-[#0B1F3A]"
                        }`}
                      >
                        {badge}
                      </span>
                      <span className="rounded-lg border-2 border-[#0B1F3A] bg-[#0B1F3A] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#F4C95D]">
                        {major.code}
                      </span>
                      {major.admissionCode && (
                        <span className="font-mono text-xs font-semibold text-[#475569]">
                          Mã ngành: {major.admissionCode}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-extrabold text-[#0B1F3A] sm:text-2xl">
                      {major.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#475569] sm:text-sm">
                      {major.faculty} • Nhóm sở thích: {cluster.name}
                    </p>
                    <p className="pt-1 text-sm leading-relaxed font-medium text-[#334155]">
                      {major.summary}
                    </p>
                  </div>

                  {/* Why recommended */}
                  <div
                    className="mt-4 rounded-xl border-2 border-[#0B1F3A] p-3.5 sm:p-4"
                    style={{ backgroundColor: cluster.badgeBg }}
                  >
                    <p className="text-xs font-extrabold text-[#0B1F3A] uppercase">
                      Vì sao bạn nên tìm hiểu ngành này?
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm font-medium text-[#0B1F3A]">
                      {reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full border border-[#0B1F3A] bg-white" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Accordion toggle */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(major.code)}
                      className="neo-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FFFBF2] px-3.5 py-2 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D] sm:text-sm"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-4 w-4" />
                          <span>Thu gọn chi tiết</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          <span>Xem chi tiết ngành học</span>
                        </>
                      )}
                    </button>

                    <a
                      href={major.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#CBE7FF] px-3.5 py-2 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#0056A3] hover:text-white sm:text-sm"
                    >
                      <span>Xem trên trang UET</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Expanded Accordion Content */}
                  {isExpanded && (
                    <div className="mt-4 grid gap-5 border-t-2 border-[#0B1F3A]/15 pt-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-[#0B1F3A]">
                          <BookOpen className="h-4 w-4 text-[#0056A3]" />
                          <span>Bạn sẽ học gì?</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs leading-relaxed font-medium text-[#334155] sm:text-sm">
                          {major.whatYouStudy.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0056A3]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3">
                        <div className="space-y-2">
                          <h4 className="flex items-center gap-1.5 text-sm font-extrabold text-[#0B1F3A]">
                            <Sparkles className="h-4 w-4 text-[#B45309]" />
                            <span>Điểm nổi bật</span>
                          </h4>
                          <ul className="space-y-1.5 text-xs leading-relaxed font-medium text-[#334155] sm:text-sm">
                            {major.highlights.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B45309]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-1.5">
                          <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0B1F3A]">
                            <Briefcase className="h-3.5 w-3.5 text-[#0056A3]" />
                            <span>Cơ hội nghề nghiệp:</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {major.careerPaths.map((career) => (
                              <span
                                key={career}
                                className="rounded-lg border border-[#0B1F3A] bg-[#FFFBF2] px-2.5 py-1 text-xs font-bold text-[#0B1F3A]"
                              >
                                {career}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Single Concise Note */}
        <div
          role="note"
          className="neo-card flex items-start gap-3 rounded-2xl bg-[#FFFDF7] p-4 text-xs leading-relaxed text-[#334155] sm:p-5 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#0056A3]" />
          <div className="space-y-0.5">
            <p className="font-extrabold text-[#0B1F3A]">Lưu ý</p>
            <p>
              Kết quả chỉ mang tính gợi ý khám phá sở thích. Bạn có thể xem
              thông tin tuyển sinh chính thức của Trường Đại học Công nghệ tại{" "}
              <a
                href="https://tuyensinh.uet.vnu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0056A3] underline transition-colors duration-150 hover:text-[#0B1F3A]"
              >
                tuyensinh.uet.vnu.edu.vn
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
