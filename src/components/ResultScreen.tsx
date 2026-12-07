"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  ChevronDown,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Home,
  Info,
  RotateCcw,
} from "lucide-react";
import { FireworksCanvas } from "@/components/FireworksCanvas";
import { downloadPassportCard } from "@/lib/exportPassportImage";
import type { QuizResult } from "@/types/quiz";

interface ResultScreenProps {
  result: QuizResult;
  shareUrl: string;
  isSharedPreview: boolean;
  onRestart: () => void;
  onBackToHome: () => void;
}

export function ResultScreen({
  result,
  shareUrl,
  isSharedPreview,
  onRestart,
  onBackToHome,
}: ResultScreenProps) {
  const sectionTopRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const [expandedCodes, setExpandedCodes] = useState<string[]>(() =>
    result.recommendations[0]?.major.code
      ? [result.recommendations[0].major.code]
      : [],
  );
  const [copied, setCopied] = useState(false);

  // Auto-scroll once on result mount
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
    }, 80);

    return () => window.clearTimeout(timer);
  }, []);

  function toggleExpand(code: string) {
    setExpandedCodes((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    );
  }

  async function handleCopyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const maxRaw = Math.max(
    ...result.clusterRankings.map((item) => item.normalizedScore),
    0.01,
  );

  return (
    <section
      ref={sectionTopRef}
      className="swiss-grid-bg scroll-mt-20 py-5 sm:scroll-mt-24 sm:py-9"
    >
      {!isSharedPreview && <FireworksCanvas triggerKey={1} />}

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Action Bar with standalone top-left Về trang mở đầu */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToHome}
            className="swiss-btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            <Home className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
            <span>Về trang mở đầu</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="swiss-btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold sm:text-sm"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span className="text-emerald-700">Đã sao chép liên kết</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
                  <span>Chia sẻ kết quả</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => downloadPassportCard(result)}
              className="swiss-btn-secondary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold sm:text-sm"
            >
              <Download className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
              <span>Tải thẻ PNG</span>
            </button>

            <button
              type="button"
              onClick={onRestart}
              className="swiss-btn-primary inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Làm lại quiz</span>
            </button>
          </div>
        </div>

        {/* 2-Column Swiss Bento Summary */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Bento Card: Highlighted Cluster + Realistic Passport Stamp + Green Circle Check */}
          <div className="bento-card relative overflow-hidden rounded-2xl p-5 sm:p-7 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2.5">
                  {/* Green circle with white checkmark per user spec */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs"
                  >
                    <Check className="h-4 w-4 stroke-[2.75]" />
                  </span>
                  <span className="text-xs font-bold tracking-wide text-[#1764B0] uppercase">
                    Lĩnh vực nổi bật của bạn
                  </span>
                </div>

                <h1
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-3 text-2xl font-extrabold tracking-tight text-[#081F3D] outline-none sm:text-3xl"
                >
                  {result.primaryStamp.name}
                </h1>
              </div>

              {/* Realistic Ink Passport Stamp ("UET QUALIFIED") */}
              <div className="animate-stamp-settle relative shrink-0 select-none">
                <div className="rounded-xl border-2 border-[#B91C1C]/80 bg-[#B91C1C]/[0.04] px-3.5 py-2 text-center text-[#B91C1C] shadow-[inset_0_0_0_1px_rgba(185,28,28,0.22)]">
                  <p className="font-mono text-[9px] font-bold tracking-[0.2em] opacity-80">
                    VNU · UET 2026
                  </p>
                  <p className="font-mono text-sm font-extrabold tracking-[0.12em]">
                    UET QUALIFIED
                  </p>
                  <p className="font-mono text-[9px] font-semibold tracking-widest opacity-80">
                    {result.primaryStamp.stampCode} · VERIFIED
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
              {result.primaryStamp.description}
            </p>

            <div className="mt-4 rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] px-4 py-3 text-xs leading-relaxed text-[#334155] sm:text-sm">
              {result.summaryNote}
            </div>

            {result.secondaryStamp && (
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span className="font-semibold text-[#081F3D]">
                  Hướng quan tâm bổ trợ:
                </span>
                <span className="rounded-lg border border-[#D8E2EF] bg-white px-2.5 py-1 font-semibold text-[#1764B0]">
                  {result.secondaryStamp.name}
                </span>
              </div>
            )}
          </div>

          {/* Right Bento Card: Relative Interest Signal Bars (no fake percentages) */}
          <div className="bento-card flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#081F3D]">
                  Bản đồ sở thích công nghệ
                </h2>
                <span className="font-mono text-[11px] font-semibold text-[#1764B0]">
                  TOP 4 NHÓM
                </span>
              </div>
              <p className="mt-1 text-xs text-[#475569]">
                Mức độ nghiêng tương đối từ các tình huống bạn vừa chọn.
              </p>

              <div className="mt-4 space-y-3">
                {result.clusterRankings.slice(0, 4).map((item, idx) => {
                  const widthPct = Math.max(
                    12,
                    Math.round((item.normalizedScore / maxRaw) * 100),
                  );
                  return (
                    <div key={item.cluster.id}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span
                          className={`font-semibold ${
                            idx === 0 ? "text-[#081F3D]" : "text-[#475569]"
                          }`}
                        >
                          {item.cluster.shortName}
                        </span>
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {item.cluster.stampCode}
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#E6EEF8]">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            idx === 0 ? "bg-[#1764B0]" : "bg-[#94B4D8]"
                          }`}
                          style={{ width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] p-3 text-[11px] leading-relaxed text-[#475569]">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1764B0]"
                aria-hidden="true"
              />
              <span>
                Kết quả chỉ mang tính gợi ý khám phá ngành học, không thay thế tư
                vấn tuyển sinh chuyên sâu.
              </span>
            </div>
          </div>
        </div>

        {/* 3 Recommended Majors Bento Section */}
        <div className="mt-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold text-[#081F3D] sm:text-2xl">
                3 ngành UET gợi ý cho bạn
              </h2>
              <p className="mt-0.5 text-sm text-[#475569]">
                Bấm vào từng thẻ để xem chương trình học, điểm nổi bật và cơ hội
                nghề nghiệp.
              </p>
            </div>

            <Link
              href="/explore"
              className="swiss-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
            >
              <Compass className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
              <span>Xem đủ 20 ngành học</span>
            </Link>
          </div>

          <div className="space-y-3.5">
            {result.recommendations.map((rec) => {
              const isOpen = expandedCodes.includes(rec.major.code);
              return (
                <article
                  key={rec.major.code}
                  className={`bento-card rounded-2xl p-5 transition-colors sm:p-6 ${
                    rec.rank === 1 ? "border-[#1764B0]/60 bg-white" : ""
                  }`}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                            rec.rank === 1
                              ? "bg-[#081F3D] text-white"
                              : "border border-[#D8E2EF] bg-[#F5F8FC] text-[#1764B0]"
                          }`}
                        >
                          {rec.badge}
                        </span>
                        <span className="rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] px-2.5 py-1 font-mono text-xs font-bold text-[#081F3D]">
                          {rec.major.code}
                        </span>
                        {rec.major.admissionCode && (
                          <span className="font-mono text-xs text-[#64748B]">
                            Mã XT: {rec.major.admissionCode}
                          </span>
                        )}
                      </div>

                      <h3 className="text-lg font-extrabold text-[#081F3D] sm:text-xl">
                        {rec.major.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#1764B0] sm:text-sm">
                        {rec.major.faculty}
                        {rec.major.programNote ? ` · ${rec.major.programNote}` : ""}
                      </p>
                      <p className="max-w-3xl text-sm leading-relaxed text-[#334155]">
                        {rec.major.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(rec.major.code)}
                      aria-expanded={isOpen}
                      className="swiss-btn-secondary inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
                    >
                      <span>{isOpen ? "Thu gọn" : "Xem chi tiết"}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Why it matches */}
                  {rec.reasons.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {rec.reasons.map((reason, rIdx) => (
                        <span
                          key={rIdx}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] px-3 py-1.5 text-xs text-[#334155]"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-[#1764B0]" />
                          {reason}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Smooth CSS grid accordion */}
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="mt-5 grid gap-4 border-t border-[#E6EEF8] pt-5 md:grid-cols-2">
                        <div className="rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] p-4">
                          <h4 className="text-xs font-extrabold tracking-wide text-[#081F3D] uppercase">
                            Bạn sẽ học gì?
                          </h4>
                          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
                            {rec.major.whatYouStudy.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1764B0]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] p-4">
                          <h4 className="text-xs font-extrabold tracking-wide text-[#081F3D] uppercase">
                            Cơ hội nghề nghiệp &amp; Điểm nổi bật
                          </h4>
                          <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#334155] sm:text-sm">
                            {rec.major.careerPaths.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4B478]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 pt-2">
                            <a
                              href={rec.major.officialUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#1764B0] hover:underline"
                            >
                              <span>Xem thông tin trên cổng UET</span>
                              <ExternalLink
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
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
      </div>
    </section>
  );
}
