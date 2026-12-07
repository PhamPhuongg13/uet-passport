import { Check, Globe, MapPin, Plane, Ticket } from "lucide-react";
import type { InterestCluster } from "@/types/quiz";

export function PassportStamp({
  cluster,
  variant = "primary",
  animateSeal = false,
}: {
  cluster: InterestCluster;
  variant?: "primary" | "secondary";
  animateSeal?: boolean;
}) {
  const isPrimary = variant === "primary";
  const inkColor = isPrimary ? "#1764B0" : "#9E2A2B";

  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#DCE5F2] bg-white p-4 shadow-xs">
      <div
        className={`relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-double p-1 text-center select-none ${
          animateSeal ? "animate-stamp-settle" : "-rotate-[6deg]"
        }`}
        style={{
          borderColor: inkColor,
          color: inkColor,
          backgroundColor: "#FAF7F0",
        }}
      >
        <div
          className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed px-1"
          style={{ borderColor: inkColor }}
        >
          <span className="font-mono text-[7px] font-bold tracking-widest uppercase">
            VNU • UET PLAY
          </span>
          <span
            className="my-0.5 border-y px-1 py-0.5 font-mono text-[9.5px] leading-tight font-extrabold tracking-wider uppercase"
            style={{ borderColor: inkColor }}
          >
            UET QUALIFIED
          </span>
          <span className="flex items-center gap-0.5 font-mono text-[7px] font-semibold uppercase">
            <Plane className="h-2.5 w-2.5" />
            <span>KHÁM PHÁ 2026</span>
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-1.5">
          {isPrimary && (
            <span
              aria-hidden="true"
              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-2xs"
            >
              <Check className="h-3.5 w-3.5 stroke-[2.75]" />
            </span>
          )}
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
              isPrimary
                ? "bg-[#1764B0]/10 text-[#1764B0]"
                : "bg-[#D4B478]/20 text-[#8A6721]"
            }`}
          >
            {isPrimary ? "Sở thích nổi bật" : "Sở thích khác của bạn"}
          </span>
        </div>
        <p className="text-base leading-snug font-extrabold text-[#081F3D]">
          {cluster.name}
        </p>
        <p className="text-xs leading-relaxed text-[#475569]">
          {cluster.tagline}
        </p>
      </div>
    </div>
  );
}

export function PassportBookletVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[410px] pt-6 pr-4 pb-6">
      {/* Layered Boarding Pass Card behind cover */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-8 rotate-3 rounded-2xl border border-[#D4B478]/70 bg-[#FAF7F0] p-4 shadow-xl"
      >
        <div className="flex items-center justify-between text-[#081F3D]">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold tracking-wider uppercase">
            <Ticket className="h-3.5 w-3.5 text-[#1764B0]" />
            <span>BOARDING • UET 2026</span>
          </span>
          <span className="font-mono text-[10px] font-bold text-[#9E2A2B]">
            20 NGÀNH
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-dashed border-[#081F3D]/20 pt-2 font-mono text-[9px] text-[#475569]">
          <span>HÀ NỘI • VNU</span>
          <span>GATE QHI</span>
        </div>
      </div>

      {/* Floating Navy Passport Cover */}
      <div className="animate-float-flight relative mt-8 mr-4 overflow-hidden rounded-2xl border border-[#D4B478]/70 bg-[#0D2A52] p-6 text-white shadow-[0_28px_60px_-15px_rgba(0,0,0,0.65)] sm:p-7">
        <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4B478]/35" />

        {/* Trajectory Arc SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 110"
          className="pointer-events-none absolute top-14 right-3 left-3 w-[calc(100%-1.5rem)] opacity-25"
          fill="none"
        >
          <path
            d="M15 80 Q 110 8, 210 52 T 305 22"
            stroke="#D4B478"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="15" cy="80" r="3" fill="#D4B478" />
          <circle cx="305" cy="22" r="3.5" fill="#FFFFFF" />
        </svg>

        <div className="relative space-y-4">
          <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-widest text-[#D4B478] uppercase">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" />
              <span>VNU • UET</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span>HÀ NỘI</span>
            </span>
          </div>

          <div className="space-y-1 border-y border-[#D4B478]/30 py-4 text-center">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-[#D4B478] uppercase">
              Hành trình khám phá ngành học
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-white">
              UET PASSPORT
            </h2>
            <p className="text-xs text-white/75">
              Trường Đại học Công nghệ — ĐHQGHN
            </p>
          </div>

          <div className="flex items-center justify-center py-1">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#D4B478]/70 bg-[#081F3D]">
              <Globe
                className="h-11 w-11 text-[#D4B478]"
                strokeWidth={1.35}
              />
              <div className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#D4B478] text-[#081F3D]">
                <Plane className="h-3.5 w-3.5" />
              </div>
              <span className="absolute -bottom-2.5 whitespace-nowrap rounded-full border border-[#D4B478] bg-[#081F3D] px-2.5 py-0.5 text-[11px] font-bold text-[#D4B478]">
                20 ngành học
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-center">
            <div>
              <p className="text-[10px] text-white/65">Câu hỏi</p>
              <p className="font-mono text-xs font-bold text-[#D4B478]">10</p>
            </div>
            <div className="border-x border-white/15">
              <p className="text-[10px] text-white/65">Khoa &amp; Viện</p>
              <p className="font-mono text-xs font-bold text-white">08</p>
            </div>
            <div>
              <p className="text-[10px] text-white/65">Năm</p>
              <p className="font-mono text-xs font-bold text-white">2026</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
