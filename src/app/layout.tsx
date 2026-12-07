import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["vietnamese", "latin"],
  weight: ["500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "UET Passport — Khám phá 20 ngành học tại ĐH Công nghệ, ĐHQGHN",
  description:
    "UET Passport giúp học sinh THPT khám phá sở thích công nghệ và tìm hiểu 20 ngành đào tạo tại Trường Đại học Công nghệ, ĐHQGHN.",
  openGraph: {
    title: "UET Passport — Bạn sẽ mở khóa ngành học nào?",
    description:
      "Khám phá 20 ngành học UET qua 10 tình huống thực tế. Sản phẩm Teamwork SGUET S15.",
    type: "website",
    locale: "vi_VN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F5F8FC] text-[#081F3D] antialiased selection:bg-[#1764B0]/15 selection:text-[#081F3D]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
