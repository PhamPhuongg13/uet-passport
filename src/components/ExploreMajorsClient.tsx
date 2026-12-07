"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ExternalLink,
  Home,
  Search,
  X,
} from "lucide-react";
import { MAJORS } from "@/data/majors";

export function ExploreMajorsClient() {
  const [query, setQuery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState<string>("all");
  const [expandedCodes, setExpandedCodes] = useState<string[]>([]);

  // Preserve exact official order of faculties & counts from MAJORS
  const faculties = useMemo(() => {
    const counts = new Map<string, number>();
    for (const major of MAJORS) {
      counts.set(major.faculty, (counts.get(major.faculty) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }, []);

  const filteredMajors = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MAJORS.filter((major) => {
      if (selectedFaculty !== "all" && major.faculty !== selectedFaculty) {
        return false;
      }
      if (!normalized) return true;
      return (
        major.name.toLowerCase().includes(normalized) ||
        major.code.toLowerCase().includes(normalized) ||
        (major.admissionCode?.toLowerCase().includes(normalized) ?? false) ||
        major.faculty.toLowerCase().includes(normalized) ||
        major.summary.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedFaculty]);

  function toggleCard(code: string) {
    setExpandedCodes((prev) =>
      prev.includes(code) ? prev.filter((item) => item !== code) : [...prev, code],
    );
  }

  return (
    <section className="swiss-grid-bg scroll-mt-20 py-6 sm:scroll-mt-24 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Standalone top-left return CTA */}
        <div className="mb-5">
          <Link
            href="/"
            className="swiss-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            <Home className="h-4 w-4 text-[#1764B0]" aria-hidden="true" />
            <span>Quay lại trang mở đầu</span>
          </Link>
        </div>

        {/* Swiss Directory Header + Search Bento */}
        <div className="bento-card rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="inline-flex items-center rounded-lg border border-[#D8E2EF] bg-[#F5F8FC] px-2.5 py-1 font-mono text-[11px] font-bold text-[#1764B0]">
                DANH MỤC TUYỂN SINH 2026
              </span>
              <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#081F3D] sm:text-3xl">
                20 ngành học tại Trường Đại học Công nghệ
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475569]">
                Tra cứu toàn bộ 20 ngành tuyển sinh chính quy theo{" "}
                <strong className="font-semibold text-[#081F3D]">
                  8 Khoa, Viện trực thuộc
                </strong>
                . Bấm vào từng thẻ để xem chương trình học và định hướng nghề
                nghiệp.
              </p>
            </div>

            {/* Live Search Box */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm tên ngành, mã CN1–CN21..."
                aria-label="Tìm kiếm trong 20 ngành học UET"
                className="focus-ring min-h-[44px] w-full rounded-xl border border-[#D8E2EF] bg-[#F5F8FC] py-2.5 pr-10 pl-10 text-sm text-[#081F3D] placeholder:text-[#64748B] focus:border-[#1764B0] focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="focus-ring absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#64748B] hover:bg-white hover:text-[#081F3D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* 8 Khoa, Viện Filter Pills */}
          <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E6EEF8] pt-4">
            <button
              type="button"
              onClick={() => setSelectedFaculty("all")}
              className={`focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                selectedFaculty === "all"
                  ? "border-[#081F3D] bg-[#081F3D] text-white"
                  : "border-[#D8E2EF] bg-[#F5F8FC] text-[#334155] hover:border-[#94B4D8]"
              }`}
            >
              <span>Tất cả Khoa, Viện</span>
              <span className="font-mono text-[11px] opacity-80">
                {MAJORS.length}
              </span>
            </button>

            {faculties.map((faculty) => {
              const active = selectedFaculty === faculty.name;
              return (
                <button
                  key={faculty.name}
                  type="button"
                  onClick={() => setSelectedFaculty(faculty.name)}
                  className={`focus-ring inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#1764B0] bg-[#1764B0] text-white"
                      : "border-[#D8E2EF] bg-white text-[#334155] hover:border-[#94B4D8] hover:bg-[#F5F8FC]"
                  }`}
                >
                  <span>{faculty.name}</span>
                  <span className="font-mono text-[11px] opacity-80">
                    {faculty.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result count */}
        <div className="mt-5 mb-3 flex items-center justify-between text-xs font-medium text-[#475569]">
          <span>
            Đang hiển thị{" "}
            <strong className="font-mono font-bold text-[#081F3D]">
              {filteredMajors.length}
            </strong>{" "}
            / {MAJORS.length} ngành đào tạo
          </span>
        </div>

        {/* Independent Grid Items: items-start guarantees zero blank stretch in neighbor card */}
        {filteredMajors.length === 0 ? (
          <div className="bento-card rounded-2xl p-8 text-center">
            <p className="text-sm font-semibold text-[#081F3D]">
              Không tìm thấy ngành phù hợp với từ khóa &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedFaculty("all");
              }}
              className="swiss-btn-secondary mt-3 inline-flex min-h-[44px] cursor-pointer items-center rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-4 md:grid-cols-2">
            {filteredMajors.map((major) => {
              const isOpen = expandedCodes.includes(major.code);
              return (
                <article
                  key={major.code}
                  className="bento-card rounded-2xl p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#081F3D] px-2 py-0.5 font-mono text-xs font-bold text-white">
                          {major.code}
                        </span>
                        {major.admissionCode && (
                          <span className="rounded-md border border-[#D8E2EF] bg-[#F5F8FC] px-2 py-0.5 font-mono text-[11px] font-medium text-[#475569]">
                            {major.admissionCode}
                          </span>
                        )}
                      </div>

                      <h2 className="mt-2.5 text-lg font-extrabold text-[#081F3D]">
                        {major.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#1764B0]">
                        {major.faculty}
                        {major.programNote ? ` · ${major.programNote}` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCard(major.code)}
                      aria-expanded={isOpen}
                      className="swiss-btn-secondary inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold"
                    >
                      <span>{isOpen ? "Thu gọn" : "Chi tiết"}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {major.summary}
                  </p>

                  {/* Smooth CSS Grid Accordion isolated to this card */}
                  <div className="accordion-panel" data-open={isOpen}>
                    <div className="accordion-inner">
                      <div className="mt-4 space-y-3 border-t border-[#E6EEF8] pt-4 text-xs leading-relaxed text-[#334155] sm:text-sm">
                        <div>
                          <h3 className="text-xs font-bold text-[#081F3D] uppercase">
                            Nội dung đào tạo chính
                          </h3>
                          <ul className="mt-1.5 space-y-1">
                            {major.whatYouStudy.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1764B0]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-bold text-[#081F3D] uppercase">
                            Cơ hội nghề nghiệp
                          </h3>
                          <ul className="mt-1.5 space-y-1">
                            {major.careerPaths.map((item, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4B478]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-1">
                          <a
                            href={major.officialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="focus-ring inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#1764B0] hover:underline"
                          >
                            <span>Trang thông tin UET chính thức</span>
                            <ExternalLink
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
