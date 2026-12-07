"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Sparkles } from "lucide-react";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isExplore = pathname.startsWith("/explore");

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE5F2] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-6 sm:py-2.5">
        <Link
          href="/"
          aria-label="UET Passport - Trang chủ"
          className="interactive-control flex min-h-[44px] shrink-0 items-center gap-3 rounded-lg px-0.5 py-0.5"
        >
          <div className="w-[86px] sm:w-[215px] aspect-[2700/660] overflow-hidden">
            <img
              src="/images/tvht-logo.png"
              alt="Logo chính thức: Trường Đại học Công nghệ ĐHQGHN, Đoàn Thanh niên, Hội Sinh viên, SGUET"
              width={2700}
              height={3024}
              className="block h-auto w-full max-w-none select-none"
              style={{ marginTop: "-41.85%" }}
            />
          </div>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="flex shrink-0 items-center gap-1 sm:gap-2"
        >
          <Link
            href="/"
            aria-current={isHome ? "page" : undefined}
            className={`interactive-control relative inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[10.5px] font-semibold sm:min-h-[40px] sm:px-4 sm:text-sm ${
              isHome
                ? "bg-[#081F3D] text-white shadow-xs hover:bg-[#1764B0]"
                : "text-[#334155] hover:bg-[#1764B0]/10 hover:text-[#1764B0]"
            }`}
          >
            <Sparkles
              className={`hidden h-3.5 w-3.5 sm:inline-block ${
                isHome ? "text-[#D4B478]" : "text-[#1764B0]"
              }`}
            />
            <span>Khám phá ngành học</span>
          </Link>

          <Link
            href="/explore"
            aria-current={isExplore ? "page" : undefined}
            className={`interactive-control relative inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[10.5px] font-semibold sm:min-h-[40px] sm:px-4 sm:text-sm ${
              isExplore
                ? "bg-[#081F3D] text-white shadow-xs hover:bg-[#1764B0]"
                : "text-[#334155] hover:bg-[#1764B0]/10 hover:text-[#1764B0]"
            }`}
          >
            <Compass
              className={`hidden h-3.5 w-3.5 sm:inline-block ${
                isExplore ? "text-[#D4B478]" : "text-[#1764B0]"
              }`}
            />
            <span>20 ngành học</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
