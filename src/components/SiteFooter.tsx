import Link from "next/link";
import { Compass, ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D8E2EF] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#081F3D]">
              <Compass className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
              <span>UET Passport · UET Play</span>
              <span className="rounded border border-[#D8E2EF] bg-[#F5F8FC] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#1764B0]">
                2026
              </span>
            </div>
            <p className="max-w-xl text-xs leading-relaxed text-[#475569]">
              Kết quả chỉ mang tính gợi ý khám phá ngành học, không thay thế tư vấn
              hướng nghiệp chính thức.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#334155]">
            <Link
              href="/"
              className="focus-ring inline-flex min-h-[36px] items-center rounded px-1 hover:text-[#1764B0]"
            >
              Khám phá ngành học
            </Link>
            <Link
              href="/explore"
              className="focus-ring inline-flex min-h-[36px] items-center rounded px-1 hover:text-[#1764B0]"
            >
              20 ngành học UET
            </Link>
            <a
              href="https://tuyensinh.uet.vnu.edu.vn/"
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex min-h-[36px] items-center gap-1 rounded px-1 text-[#1764B0] hover:underline"
            >
              <span>Cổng tuyển sinh UET</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-1 border-t border-[#E6EEF8] pt-4 text-[11px] text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
          <span>Trường Đại học Công nghệ, ĐHQGHN — VNU UET</span>
          <span className="font-mono">Teamwork SGUET S15</span>
        </div>
      </div>
    </footer>
  );
}
