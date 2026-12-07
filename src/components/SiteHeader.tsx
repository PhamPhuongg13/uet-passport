"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Sparkles } from "lucide-react";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isExplore = pathname.startsWith("/explore");

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#0B1F3A] bg-[#FFFDF7]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-6 sm:py-2.5">
        {/* Official TVHT logo strip: exact original PNG (2700x3024), viewport frames the horizontal band without stretching or cropping any logo detail */}
        <Link
          href="/"
          aria-label="UET Passport - Trang chủ"
          className="block shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056A3]"
        >
          <div className="w-[98px] sm:w-[220px] aspect-[2700/660] overflow-hidden">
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
          className="flex shrink-0 items-center gap-1.5 sm:gap-2.5"
        >
          <Link
            href="/"
            aria-current={isHome ? "page" : undefined}
            className={`neo-btn inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-1.5 text-[10.5px] font-bold sm:px-3.5 sm:text-sm ${
              isHome
                ? "bg-[#0056A3] text-white hover:bg-[#0B1F3A]"
                : "bg-[#FFFBF2] text-[#0B1F3A] hover:bg-[#CBE7FF] hover:text-[#0056A3]"
            }`}
          >
            <Sparkles
              className={`hidden h-3.5 w-3.5 sm:inline-block ${
                isHome ? "text-[#F4C95D]" : "text-[#0056A3]"
              }`}
            />
            <span>Khám phá ngành học</span>
          </Link>

          <Link
            href="/explore"
            aria-current={isExplore ? "page" : undefined}
            className={`neo-btn inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-2 py-1.5 text-[10.5px] font-bold sm:px-3.5 sm:text-sm ${
              isExplore
                ? "bg-[#0056A3] text-white hover:bg-[#0B1F3A]"
                : "bg-[#FFFBF2] text-[#0B1F3A] hover:bg-[#F4C95D] hover:text-[#0B1F3A]"
            }`}
          >
            <Compass
              className={`hidden h-3.5 w-3.5 sm:inline-block ${
                isExplore ? "text-[#F4C95D]" : "text-[#0056A3]"
              }`}
            />
            <span>20 ngành học</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
