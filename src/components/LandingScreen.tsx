"use client";

import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { PassportBookletVisual } from "@/components/PassportVisual";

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
  return (
    <section className="editorial-bg border-b border-[#DCE5F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Left Column */}
          <div className="min-w-0 space-y-7 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B478]/70 bg-[#FAF7F0] px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#1764B0]" />
              <span className="font-mono text-[11px] font-bold tracking-wider text-[#081F3D] uppercase">
                UET Play • UET Passport 2026
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-[28px] leading-[1.3] font-extrabold tracking-tight text-[#081F3D] sm:text-4xl lg:text-[46px]">
                BẠN SẼ MỞ KHÓA{" "}
                <span className="mt-1 inline-block border-b-4 border-[#D4B478] text-[#1764B0]">
                  NGÀNH HỌC NÀO?
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
                Bạn đam mê công nghệ nhưng chưa biết nên chọn ngành nào? Cùng{" "}
                <strong className="font-semibold text-[#081F3D]">
                  UET Passport
                </strong>{" "}
                khám phá sở thích của bản thân và tìm hiểu{" "}
                <strong className="font-semibold text-[#1764B0]">
                  20 ngành học tại UET
                </strong>
                !
              </p>
            </div>

            <p className="text-sm font-semibold tracking-wide text-[#475569]">
              10 câu hỏi • Khoảng 3 phút • 20 ngành học
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onStart}
                className="group interactive-control inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1764B0] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_-8px_rgba(23,100,176,0.55)] hover:bg-[#081F3D] sm:text-base"
              >
                <span>Bắt đầu hành trình</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {hasInProgress && onResume && (
                <button
                  type="button"
                  onClick={onResume}
                  className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4B478] bg-[#FAF7F0] px-5 py-3.5 text-sm font-bold text-[#081F3D] hover:bg-[#D4B478]/25"
                >
                  <span>Tiếp tục lượt đang làm</span>
                </button>
              )}

              <Link
                href="/explore"
                className="interactive-control inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE5F2] bg-white px-5 py-3.5 text-sm font-semibold text-[#081F3D] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0]"
              >
                <Compass className="h-4 w-4 text-[#1764B0]" />
                <span>Khám phá 20 ngành học</span>
              </Link>
            </div>

            <p className="max-w-lg text-xs leading-relaxed text-[#64748B]">
              Kết quả trắc nghiệm mang tính gợi ý khám phá sở thích, không thay
              thế tư vấn tuyển sinh hoặc hướng nghiệp chuyên nghiệp.
            </p>
          </div>

          {/* Interactive 3D Hover-Tilt Passport Booklet */}
          <div className="min-w-0 lg:col-span-5">
            <PassportBookletVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
