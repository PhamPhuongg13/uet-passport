"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { CLUSTER_MAP } from "@/data/clusters";
import { MAJORS } from "@/data/majors";

function normalizeVi(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .trim();
}

const FACULTY_FILTERS = Array.from(new Set(MAJORS.map((m) => m.faculty)));

export function ExploreMajorsClient() {
  const [query, setQuery] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState<string>("all");
  const [expandedCodes, setExpandedCodes] = useState<Record<string, boolean>>(
    {},
  );

  const filteredMajors = useMemo(() => {
    const q = normalizeVi(query);
    return MAJORS.filter((major) => {
      if (selectedFaculty !== "all" && major.faculty !== selectedFaculty) {
        return false;
      }
      if (!q) return true;
      const haystack = normalizeVi(
        [
          major.code,
          major.admissionCode ?? "",
          major.name,
          major.programNote ?? "",
          major.faculty,
          major.summary,
          CLUSTER_MAP[major.clusterId].name,
        ].join(" "),
      );
      return haystack.includes(q);
    });
  }, [query, selectedFaculty]);

  function toggleExpand(code: string) {
    setExpandedCodes((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  }

  return (
    <section className="editorial-bg min-h-[calc(100vh-140px)] py-6 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        {/* Top-left standalone return */}
        <div className="flex justify-start">
          <Link
            href="/"
            className="interactive-control inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DCE5F2] bg-white px-4 py-2 text-xs font-semibold text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#1764B0]/5 hover:text-[#1764B0] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại trang mở đầu</span>
          </Link>
        </div>

        {/* Directory Header & Controls */}
        <div className="editorial-card rounded-3xl bg-white p-5 sm:p-8">
          <div className="space-y-2">
            <span className="inline-block rounded-full bg-[#FAF7F0] border border-[#D4B478]/70 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#081F3D] uppercase">
              Trường Đại học Công nghệ — ĐHQGHN
            </span>
            <h1 className="text-2xl font-extrabold text-[#081F3D] sm:text-3xl">
              Khám phá 20 ngành học tại UET
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#475569]">
              Tìm kiếm nhanh theo tên ngành, mã xét tuyển hoặc lọc theo{" "}
              <strong className="font-semibold text-[#081F3D]">
                8 Khoa &amp; Viện
              </strong>{" "}
              của trường.
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên ngành hoặc mã ngành (ví dụ: CN20, Khoa học dữ liệu, 7480201, Robot...)"
                aria-label="Tìm kiếm ngành học theo tên hoặc mã ngành"
                className="w-full rounded-full border border-[#DCE5F2] bg-[#F5F8FC] py-3 pr-11 pl-11 text-sm text-[#081F3D] placeholder:text-[#64748B] transition-colors duration-150 focus:border-[#1764B0] focus:bg-white focus:ring-2 focus:ring-[#1764B0]/20 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="interactive-control absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full bg-[#E2E8F0] p-1.5 text-[#334155] hover:bg-[#1764B0] hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Lọc theo Khoa hoặc Viện của UET"
            >
              <button
                type="button"
                aria-pressed={selectedFaculty === "all"}
                onClick={() => setSelectedFaculty("all")}
                className={`interactive-control min-h-[40px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                  selectedFaculty === "all"
                    ? "border-[#081F3D] bg-[#081F3D] text-white"
                    : "border-[#DCE5F2] bg-white text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0]"
                }`}
              >
                Tất cả ({MAJORS.length})
              </button>
              {FACULTY_FILTERS.map((faculty) => {
                const count = MAJORS.filter(
                  (m) => m.faculty === faculty,
                ).length;
                const active = selectedFaculty === faculty;
                return (
                  <button
                    key={faculty}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedFaculty(faculty)}
                    className={`interactive-control min-h-[40px] cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
                      active
                        ? "border-[#1764B0] bg-[#1764B0] text-white"
                        : "border-[#DCE5F2] bg-white text-[#334155] hover:border-[#1764B0]/50 hover:bg-[#F5F8FC] hover:text-[#1764B0]"
                    }`}
                  >
                    {faculty} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result Count & Clear */}
        <div className="flex items-center justify-between text-xs font-medium text-[#475569] sm:text-sm">
          <span>
            Đang hiển thị{" "}
            <strong className="text-[#081F3D]">{filteredMajors.length}</strong>{" "}
            / {MAJORS.length} ngành học
          </span>
          {(query || selectedFaculty !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedFaculty("all");
              }}
              className="interactive-control cursor-pointer rounded-full border border-[#DCE5F2] bg-white px-3 py-1 text-xs font-semibold text-[#1764B0] hover:bg-[#1764B0] hover:text-white"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {/* Empty State or 2-Col Grid */}
        {filteredMajors.length === 0 ? (
          <div className="editorial-card rounded-2xl bg-white p-10 text-center">
            <p className="text-base font-bold text-[#081F3D]">
              Không tìm thấy ngành học phù hợp với từ khóa &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm text-[#64748B]">
              Thử tìm mã ngắn như CN1, CN12, CN20 hoặc xóa bộ lọc để xem toàn bộ
              20 ngành.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedFaculty("all");
              }}
              className="interactive-control mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1764B0] px-5 py-2 text-xs font-bold text-white hover:bg-[#081F3D]"
            >
              Xem tất cả 20 ngành
            </button>
          </div>
        ) : (
          <div className="grid items-start gap-5 md:grid-cols-2">
            {filteredMajors.map((major) => {
              const cluster = CLUSTER_MAP[major.clusterId];
              const isExpanded = Boolean(expandedCodes[major.code]);

              return (
                <article
                  key={major.code}
                  className="editorial-card flex flex-col rounded-2xl bg-white p-5 sm:p-6"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#081F3D] px-2.5 py-0.5 font-mono text-xs font-bold text-[#D4B478]">
                          {major.code}
                        </span>
                        <span className="rounded-full bg-[#F5F8FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#1764B0]">
                          {cluster.name}
                        </span>
                      </div>
                      {major.admissionCode && (
                        <span className="font-mono text-[11px] font-medium text-[#64748B]">
                          Mã ngành: {major.admissionCode}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-lg font-extrabold text-[#081F3D]">
                        {major.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#475569]">
                        {major.faculty}
                        {major.programNote ? ` • ${major.programNote}` : ""}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#334155]">
                      {major.summary}
                    </p>
                  </div>

                  {/* Smooth CSS Accordion */}
                  <div
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="mt-4 space-y-3 border-t border-[#DCE5F2] pt-3.5 text-xs leading-relaxed text-[#334155]">
                        <div>
                          <p className="mb-1 flex items-center gap-1.5 font-bold text-[#081F3D]">
                            <BookOpen className="h-3.5 w-3.5 text-[#1764B0]" />
                            <span>Bạn sẽ học gì?</span>
                          </p>
                          <ul className="list-disc space-y-1 pl-4">
                            {major.whatYouStudy.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="mb-1 flex items-center gap-1.5 font-bold text-[#081F3D]">
                            <Sparkles className="h-3.5 w-3.5 text-[#B45309]" />
                            <span>Điểm nổi bật:</span>
                          </p>
                          <ul className="list-disc space-y-1 pl-4">
                            {major.highlights.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="mb-1 flex items-center gap-1.5 font-bold text-[#081F3D]">
                            <Briefcase className="h-3.5 w-3.5 text-[#1764B0]" />
                            <span>Cơ hội nghề nghiệp:</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {major.careerPaths.map((c) => (
                              <span
                                key={c}
                                className="rounded-full border border-[#DCE5F2] bg-[#F5F8FC] px-2.5 py-0.5 text-[11px] font-medium text-[#334155]"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE5F2] pt-3.5">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(major.code)}
                      className="interactive-control inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DCE5F2] bg-[#FAF7F0] px-3 py-1.5 text-xs font-semibold text-[#081F3D] hover:border-[#D4B478] hover:bg-[#D4B478]/20"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="h-4 w-4" />
                          <span>Thu gọn</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="h-4 w-4" />
                          <span>Xem chi tiết</span>
                        </>
                      )}
                    </button>

                    <a
                      href={major.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="interactive-control inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[#1764B0] hover:bg-[#1764B0]/10 hover:text-[#081F3D] hover:underline"
                    >
                      <span>Xem trên trang UET</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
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
