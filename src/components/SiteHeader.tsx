"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const isExplore = pathname.startsWith("/explore");

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8E2EF] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-6 sm:py-3">
        <Link
          href="/"
          className="focus-ring inline-flex min-h-[44px] shrink-0 items-center rounded-lg px-0.5 sm:px-1"
          aria-label="Về trang chủ UET Passport"
        >
          <div className="aspect-[2700/660] w-[86px] shrink-0 overflow-hidden sm:w-[215px]">
            <img
              src="/images/tvht-logo.png"
              alt="Logo VNU UET - UET Play - Tư vấn Hỗ trợ Sinh viên"
              className="w-full max-w-none select-none"
              style={{ marginTop: "-41.85%" }}
            />
          </div>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="inline-flex shrink-0 items-center rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] p-0.5 sm:p-1"
        >
          <Link
            href="/"
            aria-current={!isExplore ? "page" : undefined}
            className={`focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2 py-1.5 text-[10.5px] font-semibold transition-all sm:min-h-[40px] sm:px-4 sm:text-sm ${
              !isExplore
                ? "bg-[#081F3D] text-white shadow-xs"
                : "text-[#334155] hover:text-[#081F3D]"
            }`}
          >
            Khám phá ngành học
          </Link>
          <Link
            href="/explore"
            aria-current={isExplore ? "page" : undefined}
            className={`focus-ring inline-flex min-h-[44px] items-center whitespace-nowrap rounded-lg px-2 py-1.5 text-[10.5px] font-semibold transition-all sm:min-h-[40px] sm:px-4 sm:text-sm ${
              isExplore
                ? "bg-[#081F3D] text-white shadow-xs"
                : "text-[#334155] hover:text-[#081F3D]"
            }`}
          >
            20 ngành học
          </Link>
        </nav>
      </div>
    </header>
  );
}
