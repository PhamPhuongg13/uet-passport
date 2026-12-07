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
  Download,
  ExternalLink,
  RotateCcw,
  Share2,
  Sparkles,
} from "lucide-react";
import { CLUSTER_MAP } from "@/data/clusters";
import { FireworksCanvas } from "@/components/FireworksCanvas";
import { PassportStamp, PassportStampSeal } from "@/components/PassportVisual";
import { downloadPassportCard } from "@/lib/exportPassportImage";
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
  const [downloading, setDownloading] = useState(false);
  const resultTopRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>(
    () => {
      const first = result.recommendations[0]?.major.code;
      return first ? { [first]: true } : {};
    },
  );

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
    const shareText = `Mình vừa hoàn thành UET Passport với nhóm "${result.primaryStamp.name}". 3 ngành UET gợi ý: ${topTitles}. Thử ngay cùng UET Passport!`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "UET Passport — Kết quả khám phá ngành học",
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard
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

  async function handleDownloadPassport() {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadPassportCard(result);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section
      ref={resultTopRef}
      className="editorial-bg relative scroll-mt-20 py-5 sm:scroll-mt-24 sm:py-8"
    >
      {!isSharedPreview && <FireworksCanvas triggerKey={1} />}

      {/* Standalone top-left return */}
      <div className="mx-auto mb-3.5 max-w-6xl px-3 sm:px-6">
        <button
          type="button"
          onClick={onBackToHome}
          className="interactive-control inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-4 py-2 text-xs font-semibold text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#1764B0]/5 hover:text-[#1764B0] sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Về trang mở đầu</span>
        </button>
      </div>

      <div className="mx-auto max-w-5xl space-y-6 px-3 sm:px-6">
        {isSharedPreview && (
          <div className="editorial-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#FAF7F0] px-4 py-3 text-sm text-[#081F3D]">
            <span className="font-medium">
              Bạn đang xem kết quả <strong>UET Passport</strong> được chia sẻ từ
              bạn bè.
            </span>
            <button
              type="button"
              onClick={onRestart}
              className="interactive-control cursor-pointer rounded-full bg-[#1764B0] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#081F3D]"
            >
              Làm trắc nghiệm của bạn
            </button>
          </div>
        )}

        {/* Open Passport Spread */}
        <div className="animate-passport-reveal passport-paper editorial-card overflow-hidden rounded-3xl border border-[#D4B478]/60">
          <div className="border-b border-[#D4B478]/35 bg-[#081F3D] px-5 py-3.5 text-white sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold tracking-wider text-[#D4B478] uppercase">
                UET Passport • Hoàn thành hành trình khám phá
              </span>
              <span className="text-[11px] text-white/75">
                Dấu kỷ niệm khám phá — không phải chứng nhận xét tuyển
              </span>
            </div>
          </div>

          <div className="space-y-6 p-5 sm:p-8">
            <div className="space-y-2">
              <h1
                ref={headingRef}
                tabIndex={-1}
                className="text-2xl font-extrabold text-[#081F3D] focus:outline-none sm:text-3xl"
              >
                {result.confidenceLevel === "low"
                  ? "Bạn đang muốn tìm hiểu nhiều hướng khác nhau"
                  : "Bạn thuộc nhóm công nghệ nào?"}
              </h1>
              <p className="max-w-3xl text-sm leading-relaxed text-[#334155] sm:text-base">
                {result.summaryNote}
              </p>
            </div>

            {result.confidenceLevel === "low" ? (
              <div className="flex items-center gap-4 rounded-2xl border border-[#DCE5F2] bg-white p-4 shadow-xs">
                <PassportStampSeal variant="primary" />
                <div>
                  <span className="inline-block rounded-full bg-[#1764B0]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#1764B0]">
                    Khám phá đa hướng
                  </span>
                  <p className="mt-1 text-base font-extrabold text-[#081F3D]">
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

            {/* Action row */}
            <div className="flex flex-wrap items-center gap-2.5 border-t border-[#D4B478]/35 pt-5">
              <button
                type="button"
                onClick={handleShare}
                className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1764B0] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#081F3D]"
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
                onClick={handleDownloadPassport}
                disabled={downloading}
                className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4B478] bg-white px-4 py-2.5 text-sm font-semibold text-[#081F3D] hover:bg-[#D4B478]/20 disabled:opacity-60"
              >
                <Download className="h-4 w-4 text-[#1764B0]" />
                <span>
                  {downloading ? "Đang tạo ảnh..." : "Tải ảnh hộ chiếu"}
                </span>
              </button>

              <button
                type="button"
                onClick={onRestart}
                className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#081F3D] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Làm lại trắc nghiệm</span>
              </button>

              <Link
                href="/explore"
                className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#081F3D] hover:border-[#D4B478] hover:bg-[#FAF7F0]"
              >
                <Compass className="h-4 w-4 text-[#1764B0]" />
                <span>Khám phá 20 ngành học</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Top 3 Recommended Majors */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#081F3D] sm:text-2xl">
            3 ngành học gợi ý dành cho bạn
          </h2>

          <div className="space-y-4">
            {result.recommendations.map(({ major, rank, badge, reasons }) => {
              const cluster = CLUSTER_MAP[major.clusterId];
              const isExpanded = Boolean(expandedCodes[major.code]);

              return (
                <article
                  key={major.code}
                  className={`editorial-card rounded-2xl bg-white p-5 sm:p-6 ${
                    rank === 1 ? "border-[#D4B478]/80" : ""
                  }`}
                >
                  <div className="space-y-1.5 border-b border-[#DCE5F2] pb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                          rank === 1
                            ? "bg-[#D4B478]/30 text-[#081F3D]"
                            : "bg-[#1764B0]/10 text-[#1764B0]"
                        }`}
                      >
                        {badge}
                      </span>
                      <span className="rounded-md bg-[#081F3D] px-2.5 py-0.5 font-mono text-xs font-bold text-[#D4B478]">
                        {major.code}
                      </span>
                      {major.admissionCode && (
                        <span className="font-mono text-xs font-medium text-[#64748B]">
                          Mã ngành: {major.admissionCode}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-extrabold text-[#081F3D] sm:text-2xl">
                      {major.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#475569] sm:text-sm">
                      {major.faculty} • Nhóm sở thích: {cluster.name}
                    </p>
                    <p className="pt-1 text-sm leading-relaxed text-[#334155]">
                      {major.summary}
                    </p>
                  </div>

                  {/* Why recommended */}
                  <div className="mt-4 rounded-xl border border-[#DCE5F2] bg-[#F5F8FC] p-3.5 sm:p-4">
                    <p className="text-xs font-bold text-[#1764B0] uppercase">
                      Vì sao bạn nên tìm hiểu ngành này?
                    </p>
                    <ul className="mt-1.5 space-y-1 text-sm text-[#081F3D]">
                      {reasons.map((reason, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1764B0]" />
                          <span>{reason}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Accordion Controls */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(major.code)}
                      className="interactive-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-[#FAF7F0] px-4 py-2 text-xs font-semibold text-[#081F3D] hover:border-[#D4B478] hover:bg-[#D4B478]/20 sm:text-sm"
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
                      className="interactive-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1764B0]/25 bg-[#1764B0]/5 px-4 py-2 text-xs font-semibold text-[#1764B0] hover:bg-[#1764B0] hover:text-white sm:text-sm"
                    >
                      <span>Xem trên trang UET</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Smooth CSS Grid Accordion */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-4 grid gap-5 border-t border-[#DCE5F2] pt-4 md:grid-cols-2">
                        <div className="space-y-2">
                          <h4 className="flex items-center gap-1.5 text-sm font-bold text-[#081F3D]">
                            <BookOpen className="h-4 w-4 text-[#1764B0]" />
                            <span>Bạn sẽ học gì?</span>
                          </h4>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
                            {major.whatYouStudy.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1764B0]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-3">
                          <div className="space-y-2">
                            <h4 className="flex items-center gap-1.5 text-sm font-bold text-[#081F3D]">
                              <Sparkles className="h-4 w-4 text-[#B45309]" />
                              <span>Điểm nổi bật</span>
                            </h4>
                            <ul className="space-y-1.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
                              {major.highlights.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4B478]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="space-y-1.5">
                            <p className="flex items-center gap-1.5 text-xs font-bold text-[#081F3D]">
                              <Briefcase className="h-3.5 w-3.5 text-[#1764B0]" />
                              <span>Cơ hội nghề nghiệp:</span>
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {major.careerPaths.map((career) => (
                                <span
                                  key={career}
                                  className="rounded-full border border-[#DCE5F2] bg-[#F5F8FC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                                >
                                  {career}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Single Note */}
        <div
          role="note"
          className="editorial-card flex items-start gap-3 rounded-2xl bg-white p-4 text-xs leading-relaxed text-[#475569] sm:p-5 sm:text-sm"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1764B0]" />
          <div className="space-y-0.5">
            <p className="font-bold text-[#081F3D]">Lưu ý</p>
            <p>
              Kết quả chỉ mang tính gợi ý khám phá sở thích. Xem đề án tuyển
              sinh chính thức của Trường Đại học Công nghệ tại{" "}
              <a
                href="https://tuyensinh.uet.vnu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1764B0] underline hover:text-[#081F3D]"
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
