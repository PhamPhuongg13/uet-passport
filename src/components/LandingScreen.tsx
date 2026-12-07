"use client";

import Link from "next/link";
import { ArrowRight, Compass, Plane } from "lucide-react";
import { PassportBookletVisual } from "@/components/PassportVisual";

interface LandingScreenProps {
  onStart: () => void;
  hasInProgress?: boolean;
  onResume?: () => void;
}

const STAGES = [
  { num: "01", label: "Chọn tình huống" },
  { num: "02", label: "Khám phá sở thích" },
  { num: "03", label: "Đóng dấu hộ chiếu" },
  { num: "04", label: "Xem 20 ngành học" },
];

export function LandingScreen({
  onStart,
  hasInProgress,
  onResume,
}: LandingScreenProps) {
  return (
    <div>
      {/* Cinematic Deep Navy Hero Stage */}
      <section className="cinematic-stage relative overflow-hidden text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-18">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 space-y-6 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D4B478]/50 bg-white/10 px-3.5 py-1.5">
                <Plane className="h-3.5 w-3.5 text-[#D4B478]" />
                <span className="font-mono text-[11px] font-bold tracking-wider text-[#D4B478] uppercase">
                  UET Play • Hành trình khám phá 2026
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-[28px] leading-[1.28] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[48px]">
                  BẠN SẼ MỞ KHÓA{" "}
                  <span className="text-[#D4B478]">NGÀNH HỌC NÀO?</span>
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                  Bạn đam mê công nghệ nhưng chưa biết nên chọn ngành nào? Cùng{" "}
                  <strong className="font-bold text-white">UET Passport</strong>{" "}
                  khám phá sở thích của bản thân và tìm hiểu{" "}
                  <strong className="font-bold text-[#D4B478]">
                    20 ngành học tại UET
                  </strong>
                  !
                </p>
              </div>

              <p className="text-sm font-semibold text-[#D4B478]">
                10 câu hỏi • Khoảng 3 phút • 20 ngành học
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onStart}
                  className="group ui-action inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-[#081F3D] shadow-lg hover:bg-[#D4B478] sm:text-base"
                >
                  <span>Bắt đầu hành trình</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>

                {hasInProgress && onResume && (
                  <button
                    type="button"
                    onClick={onResume}
                    className="ui-action inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D4B478]/70 bg-[#D4B478]/15 px-5 py-3.5 text-sm font-bold text-[#D4B478] hover:bg-[#D4B478] hover:text-[#081F3D]"
                  >
                    <span>Tiếp tục lượt đang làm</span>
                  </button>
                )}

                <Link
                  href="/explore"
                  className="ui-action inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white hover:border-white hover:bg-white/15"
                >
                  <Compass className="h-4 w-4 text-[#D4B478]" />
                  <span>Khám phá 20 ngành học</span>
                </Link>
              </div>

              <p className="max-w-lg text-xs leading-relaxed text-white/65">
                Kết quả mang tính gợi ý khám phá sở thích, không thay thế tư vấn
                tuyển sinh hay hướng nghiệp chuyên nghiệp.
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <PassportBookletVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Light Route Strip */}
      <section className="surface-light border-b border-[#DCE5F2] py-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <div
                key={stage.num}
                className="flex items-center gap-3 rounded-xl border border-[#DCE5F2] bg-white px-4 py-3"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1764B0]/10 font-mono text-xs font-bold text-[#1764B0]">
                  {stage.num}
                </span>
                <span className="text-sm font-semibold text-[#081F3D]">
                  {stage.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
