import { Check, Compass, Globe, MapPin, Plane } from "lucide-react";
import type { InterestCluster } from "@/types/quiz";

export function PassportStampSeal({
  variant = "primary",
}: {
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";
  const inkColor = isPrimary ? "#1764B0" : "#9E2A2B";

  return (
    <div
      className={`relative flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[3px] border-double p-1 text-center select-none ${
        isPrimary ? "-rotate-[7deg]" : "rotate-[6deg]"
      }`}
      style={{
        borderColor: inkColor,
        color: inkColor,
        backgroundColor: "rgba(255, 255, 255, 0.72)",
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
  );
}

export function PassportStamp({
  cluster,
  variant = "primary",
}: {
  cluster: InterestCluster;
  variant?: "primary" | "secondary";
}) {
  const isPrimary = variant === "primary";
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#DCE5F2] bg-white p-4 shadow-xs">
      <PassportStampSeal variant={variant} />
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
    <div className="passport-tilt-wrap mx-auto w-full max-w-[400px] pt-7 pr-5 pb-3">
      <div className="passport-tilt-card animate-float-gentle relative">
        {/* Inner cream passport visa page peeking cleanly */}
        <div
          aria-hidden="true"
          className="passport-paper absolute top-0 right-0 bottom-2 left-6 overflow-hidden rounded-2xl border border-[#D4B478]/70 shadow-lg"
        >
          <div className="flex items-center justify-between px-4 pt-2.5">
            <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold tracking-wider text-[#081F3D]/70 uppercase">
              <Plane className="h-2.5 w-2.5 text-[#1764B0]" />
              <span>UET PLAY • 2026</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-[#081F3D]/70">
              <MapPin className="h-2.5 w-2.5 text-[#9E2A2B]" />
              <span>HÀ NỘI</span>
            </span>
          </div>
          <div className="absolute right-2.5 bottom-3 -rotate-12 rounded-full border border-dashed border-[#1764B0]/70 bg-white/80 px-2 py-0.5 font-mono text-[8px] font-bold text-[#1764B0]">
            UET QUALIFIED
          </div>
        </div>

        {/* Main Deep Navy Passport Cover */}
        <div className="passport-leather relative mr-5 overflow-hidden rounded-2xl border border-[#D4B478]/60 p-6 text-white shadow-[0_24px_48px_-16px_rgba(8,31,61,0.45)] sm:p-7">
          {/* Champagne gold inner hairline border */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4B478]/40" />

          {/* Subtle globe flight trajectory SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 120"
            className="pointer-events-none absolute top-16 right-3 left-3 w-[calc(100%-1.5rem)] opacity-20"
            fill="none"
          >
            <path
              d="M12 86 Q 105 14, 185 58 T 308 24"
              stroke="#D4B478"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle cx="12" cy="86" r="3.5" fill="#D4B478" />
            <circle cx="185" cy="58" r="3" fill="#FFFFFF" />
            <circle cx="308" cy="24" r="3.5" fill="#D4B478" />
          </svg>

          <div className="relative space-y-5">
            <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-widest text-[#D4B478] uppercase">
              <span className="inline-flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" />
                <span>VNU • UET</span>
              </span>
              <span>2026</span>
            </div>

            <div className="space-y-1.5 border-y border-[#D4B478]/30 py-4 text-center">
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

            {/* Center emblem */}
            <div className="flex items-center justify-center gap-3 py-1">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#D4B478]/70 bg-[#0D2C54]">
                <Globe
                  className="h-11 w-11 text-[#D4B478]"
                  strokeWidth={1.35}
                />
                <div className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border border-[#081F3D] bg-[#D4B478] text-[#081F3D]">
                  <Plane className="h-3.5 w-3.5" />
                </div>
                <span className="absolute -bottom-2.5 whitespace-nowrap rounded-full border border-[#D4B478]/80 bg-[#081F3D] px-2.5 py-0.5 text-[11px] font-bold text-[#D4B478]">
                  20 ngành học
                </span>
              </div>

              <div className="-rotate-6 rounded-xl border border-dashed border-[#D4B478]/60 bg-white/5 px-3 py-2 text-center">
                <Compass className="mx-auto h-4 w-4 text-[#D4B478]" />
                <p className="mt-1 font-mono text-[9px] font-bold text-white/90">
                  UET PLAY
                </p>
                <p className="font-mono text-[8px] text-[#D4B478]">8 KHOA/VIỆN</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/15 bg-white/5 p-2.5 text-center">
              <div>
                <p className="text-[10px] text-white/65">Câu hỏi</p>
                <p className="font-mono text-xs font-bold text-[#D4B478]">10</p>
              </div>
              <div className="border-x border-white/15">
                <p className="text-[10px] text-white/65">Thời gian</p>
                <p className="font-mono text-xs font-bold text-white">~3p</p>
              </div>
              <div>
                <p className="text-[10px] text-white/65">Mã trường</p>
                <p className="font-mono text-xs font-bold text-white">QHI</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
