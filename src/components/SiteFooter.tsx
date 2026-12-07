import Link from "next/link";
import { ExternalLink } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#DCE5F2] bg-[#081F3D] text-white">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:grid-cols-12 sm:px-6">
        <div className="space-y-2 sm:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold tracking-wider text-[#D4B478] uppercase">
              UET Passport • UET Play
            </span>
            <span className="rounded-full border border-[#D4B478]/40 px-2.5 py-0.5 text-[11px] font-medium text-white/85">
              Demo Teamwork SGUET S15
            </span>
          </div>
          <p className="text-xs leading-relaxed text-white/75">
            Sản phẩm hỗ trợ học sinh THPT khám phá sở thích công nghệ và 20
            ngành đào tạo tại Trường Đại học Công nghệ, ĐHQGHN.
          </p>
        </div>

        <div className="space-y-2 sm:col-span-3">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#D4B478] uppercase">
            Liên kết nhanh
          </p>
          <ul className="space-y-1.5 text-xs font-medium text-white/85">
            <li>
              <Link
                href="/"
                className="interactive-control inline-block rounded py-0.5 hover:text-[#D4B478] hover:underline"
              >
                Khám phá ngành học
              </Link>
            </li>
            <li>
              <Link
                href="/explore"
                className="interactive-control inline-block rounded py-0.5 hover:text-[#D4B478] hover:underline"
              >
                20 ngành học tại UET
              </Link>
            </li>
            <li>
              <a
                href="https://tuyensinh.uet.vnu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-control inline-flex items-center gap-1 rounded py-0.5 hover:text-[#D4B478] hover:underline"
              >
                <span>Cổng tuyển sinh UET</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
            <li>
              <a
                href="https://uet.vnu.edu.vn/"
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-control inline-flex items-center gap-1 rounded py-0.5 hover:text-[#D4B478] hover:underline"
              >
                <span>Website chính thức uet.vnu.edu.vn</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2 sm:col-span-4">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#D4B478] uppercase">
            Lưu ý
          </p>
          <p className="text-xs leading-relaxed text-white/70">
            Kết quả mang tính tham khảo định hướng cá nhân, không thay thế tư
            vấn tuyển sinh hoặc hướng nghiệp chuyên nghiệp. Không thu thập dữ
            liệu cá nhân.
          </p>
        </div>
      </div>
    </footer>
  );
}
