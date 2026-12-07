import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Info,
  Layers,
  Sparkles,
} from "lucide-react";
import { PassportVisual } from "@/components/PassportVisual";

interface LandingScreenProps {
  onStart: () => void;
  onResume?: () => void;
  hasSavedSession?: boolean;
}

const PROCESS_STEPS = [
  {
    code: "01",
    title: "Trả lời 10 tình huống gần gũi",
    detail: "Chọn phản ứng tự nhiên của bạn trong học tập và đời sống hằng ngày.",
  },
  {
    code: "02",
    title: "Nhận diện lĩnh vực yêu thích",
    detail: "Đối chiếu qua 8 nhóm sở thích công nghệ từ phần mềm đến vật liệu, sinh học.",
  },
  {
    code: "03",
    title: "Khám phá 3 ngành UET gợi ý",
    detail: "Xem lộ trình học, cơ hội nghề nghiệp và liên kết thông tin chính thức.",
  },
];

export function LandingScreen({
  onStart,
  onResume,
  hasSavedSession = false,
}: LandingScreenProps) {
  return (
    <section className="swiss-grid-bg">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        {/* Interactive Swiss Bento Hero */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Swiss Pitch */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8E2EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#1764B0] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>UET Play · Trạm 01 · Tuyển sinh 2026</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#081F3D] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.14]">
              Khám phá ngành học{" "}
              <span className="text-[#1764B0]">từ sở thích công nghệ</span>{" "}
              của bạn
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#334155]">
              Chưa chắc mình hợp lập trình, AI, vi mạch hay thiết kế công
              nghiệp? Trải nghiệm{" "}
              <strong className="font-semibold text-[#081F3D]">
                UET Passport
              </strong>{" "}
              qua 10 câu hỏi tình huống để tìm điểm chạm phù hợp trong 20 ngành
              đào tạo của Trường Đại học Công nghệ, ĐHQGHN.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStart}
                className="swiss-btn-primary inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold sm:text-base"
              >
                <span>
                  {hasSavedSession ? "Làm lại từ đầu" : "Bắt đầu khám phá"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              {hasSavedSession && onResume && (
                <button
                  type="button"
                  onClick={onResume}
                  className="swiss-btn-secondary inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
                >
                  <span>Tiếp tục phiên trước</span>
                </button>
              )}

              <Link
                href="/explore"
                className="swiss-btn-secondary inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
              >
                <Compass className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
                <span>Xem 20 ngành học</span>
              </Link>
            </div>

            {/* Crisp Telemetry Pill Row */}
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#475569]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1764B0]" />
                10 câu hỏi
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1764B0]" />
                Khoảng 2 phút
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1764B0]" />
                Hỗ trợ phím tắt 1–5 &amp; Enter
              </span>
            </div>

            {/* Honest guidance note */}
            <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D8E2EF] bg-white/90 px-3.5 py-2.5 text-xs leading-relaxed text-[#475569]">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1764B0]"
                aria-hidden="true"
              />
              <p>
                Kết quả mang tính gợi ý khám phá ngành học, không thay thế tư
                vấn hướng nghiệp chuyên sâu.
              </p>
            </div>
          </div>

          {/* Right Column: Compact Swiss Bento Passport Stack */}
          <div className="space-y-3.5 lg:col-span-6">
            <PassportVisual />

            {/* 2 Bento Summary Tiles */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="bento-card rounded-2xl p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] text-[#1764B0]">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1764B0]">
                    08 NHÓM
                  </span>
                </div>
                <p className="mt-3 text-sm font-bold text-[#081F3D]">
                  8 nhóm sở thích công nghệ
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Phân tích đa chiều từ phần mềm, AI đến thiết kế, vật liệu và
                  hàng không vũ trụ.
                </p>
              </div>

              <Link
                href="/explore"
                className="bento-card focus-ring group block rounded-2xl p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] text-[#1764B0]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold text-[#1764B0]">
                    20 NGÀNH
                  </span>
                </div>
                <p className="mt-3 flex items-center gap-1 text-sm font-bold text-[#081F3D] group-hover:text-[#1764B0]">
                  <span>8 Khoa, Viện đào tạo UET</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                  Đầy đủ 20 ngành tuyển sinh chính quy 2026 để tra cứu và so
                  sánh.
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Crisp Horizontal 3-Step Rail */}
        <div className="mt-10 border-t border-[#D8E2EF] pt-7">
          <div className="grid gap-3.5 md:grid-cols-3">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.code}
                className="bento-card flex items-start gap-3.5 rounded-2xl p-4"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] font-mono text-xs font-bold text-[#1764B0]">
                  {step.code}
                </span>
                <div>
                  <h2 className="text-sm font-bold text-[#081F3D]">
                    {step.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    {step.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
