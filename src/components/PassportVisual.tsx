import { Globe, MapPin, Plane, ShieldCheck } from "lucide-react";

export function PassportVisual() {
  return (
    <div className="relative select-none">
      {/* Main Swiss Digital Passport Card */}
      <div className="group relative overflow-hidden rounded-2xl border border-[#1E3A5F] bg-gradient-to-br from-[#081F3D] via-[#0B2A52] to-[#081F3D] p-5 text-white shadow-[0_14px_34px_-12px_rgba(8,31,61,0.35)] transition-transform duration-300 sm:p-6">
        {/* Subtle holographic sheen */}
        <div
          aria-hidden="true"
          className="animate-pass-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        {/* Map grid & route curve watermark */}
        <svg
          viewBox="0 0 360 220"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="285"
            cy="88"
            r="62"
            stroke="#D4B478"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <ellipse
            cx="285"
            cy="88"
            rx="62"
            ry="24"
            stroke="#7CB9E8"
            strokeWidth="0.8"
          />
          <path
            d="M 28 165 Q 130 68 285 88"
            stroke="#D4B478"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          <circle cx="28" cy="165" r="3" fill="#D4B478" />
          <circle cx="285" cy="88" r="3.5" fill="#7CB9E8" />
        </svg>

        {/* Top Strip */}
        <div className="relative flex items-center justify-between border-b border-white/15 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#D4B478]/45 bg-[#D4B478]/15 text-[#D4B478]">
              <Globe className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-[#D4B478]">
                VNU-UET PASSPORT
              </p>
              <p className="text-[11px] font-medium text-white/75">
                Hồ sơ khám phá ngành học
              </p>
            </div>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-white/20 bg-white/10 px-2 py-1 font-mono text-[10px] font-semibold tracking-wider text-[#CBE7FF]">
            <Plane className="h-3 w-3 shrink-0 text-[#D4B478]" aria-hidden="true" />
            UET · 2026
          </span>
        </div>

        {/* Center Identity Block */}
        <div className="relative mt-5 flex items-end justify-between gap-4">
          <div className="space-y-3">
            {/* Gold biometric passport chip */}
            <div className="inline-flex items-center gap-2">
              <div
                aria-hidden="true"
                className="flex h-6 w-8 items-center justify-center rounded border border-[#D4B478]/70 bg-gradient-to-br from-[#EBD39D]/25 to-[#D4B478]/10"
              >
                <div className="h-2.5 w-4 rounded-xs border border-[#D4B478]/80" />
              </div>
              <span className="font-mono text-[11px] font-medium tracking-wider text-white/70">
                TRẠM 01 · UET PLAY
              </span>
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                UET PASSPORT
              </h2>
              <p className="mt-0.5 text-xs text-white/80 sm:text-sm">
                Định vị sở thích công nghệ &amp; 20 ngành đào tạo
              </p>
            </div>
          </div>

          {/* Compact circular seal */}
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#D4B478]/80 bg-[#D4B478]/10 text-center"
          >
            <ShieldCheck className="h-4 w-4 text-[#D4B478]" />
            <span className="mt-0.5 font-mono text-[8px] font-extrabold tracking-widest text-[#EBD39D]">
              CHECK-IN
            </span>
          </div>
        </div>

        {/* Bottom MRZ / Travel telemetry */}
        <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/12 bg-black/20 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5 text-[11px] text-white/85">
            <MapPin className="h-3.5 w-3.5 text-[#D4B478]" aria-hidden="true" />
            <span>Xuân Thủy, Cầu Giấy · Hà Nội</span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#D4B478]/90">
            P&lt;VNMUET&lt;&lt;PASSPORT2026&lt;&lt;
          </span>
        </div>
      </div>
    </div>
  );
}
