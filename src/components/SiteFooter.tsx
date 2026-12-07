import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[#0B1F3A] bg-[#0B1F3A] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-wider text-[#F4C95D] uppercase">
              UET Passport • UET Play
            </span>
            <span className="rounded-md border border-[#F4C95D]/60 bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white">
              Demo Teamwork SGUET S15
            </span>
          </div>
          <p className="max-w-2xl text-xs leading-relaxed text-white/80">
            Công cụ gợi ý khám phá ngành học dành cho học sinh THPT, không thay
            thế tư vấn tuyển sinh chính thức hay hướng nghiệp chuyên sâu. Không
            thu thập dữ liệu cá nhân.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90">
          <Link
            href="/explore"
            className="rounded px-1 py-0.5 transition-colors duration-150 hover:text-[#F4C95D] hover:underline focus-visible:outline-2 focus-visible:outline-[#F4C95D]"
          >
            Khám phá 20 ngành học
          </Link>
          <a
            href="https://tuyensinh.uet.vnu.edu.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded px-1 py-0.5 transition-colors duration-150 hover:text-[#F4C95D] hover:underline focus-visible:outline-2 focus-visible:outline-[#F4C95D]"
          >
            <span>Cổng tuyển sinh UET</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://uet.vnu.edu.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded px-1 py-0.5 transition-colors duration-150 hover:text-[#F4C95D] hover:underline focus-visible:outline-2 focus-visible:outline-[#F4C95D]"
          >
            <span>uet.vnu.edu.vn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
