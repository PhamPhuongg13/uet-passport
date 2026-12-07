import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D4B478]/30 bg-[#081F3D] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-bold tracking-wider text-[#D4B478] uppercase">
              UET Passport • UET Play
            </span>
            <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[11px] text-white/80">
              Demo Teamwork SGUET S15
            </span>
          </div>
          <p className="max-w-xl text-xs leading-relaxed text-white/70">
            Kết quả mang tính gợi ý khám phá sở thích, không thay thế tư vấn
            tuyển sinh hay hướng nghiệp chuyên nghiệp. Không thu thập dữ liệu cá
            nhân.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-white/90">
          <Link
            href="/explore"
            className="ui-action rounded px-1 py-0.5 hover:text-[#D4B478] hover:underline"
          >
            20 ngành học
          </Link>
          <a
            href="https://tuyensinh.uet.vnu.edu.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-action inline-flex items-center gap-1 rounded px-1 py-0.5 hover:text-[#D4B478] hover:underline"
          >
            <span>Cổng tuyển sinh UET</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://uet.vnu.edu.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="ui-action inline-flex items-center gap-1 rounded px-1 py-0.5 hover:text-[#D4B478] hover:underline"
          >
            <span>uet.vnu.edu.vn</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>
    </footer>
  );
}
