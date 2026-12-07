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
    <section className="blueprint-bg min-h-[calc(100vh-140px)] py-6 sm:py-10">
      <div className="mx-auto max-w-6xl space-y-6 px-4 sm:px-6">
        {/* Standalone top-left back button */}
        <div className="flex justify-start">
          <Link
            href="/"
            className="neo-btn inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Quay lại trang mở đầu</span>
          </Link>
        </div>

        {/* Header banner */}
        <div className="neo-card rounded-2xl bg-white p-5 sm:p-8">
          <div className="space-y-2">
            <span className="inline-block rounded-lg border-2 border-[#0B1F3A] bg-[#F4C95D] px-2.5 py-0.5 font-mono text-xs font-extrabold tracking-wider text-[#0B1F3A] uppercase">
              TRƯỜNG ĐẠI HỌC CÔNG NGHỆ — ĐHQGHN
            </span>
            <h1 className="text-2xl font-extrabold text-[#0B1F3A] sm:text-3xl">
              Khám phá 20 ngành học tại UET
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed font-medium text-[#334155]">
              Tìm kiếm theo tên ngành, mã xét tuyển hoặc lọc theo{" "}
              <strong>8 Khoa &amp; Viện</strong> của Trường Đại học Công nghệ,
              ĐHQGHN.
            </p>
          </div>

          {/* Search box */}
          <div className="mt-6 flex flex-col gap-4">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#0B1F3A]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên ngành hoặc mã ngành (ví dụ: CN12, Trí tuệ nhân tạo, 7480201, Robot...)"
                aria-label="Tìm kiếm ngành học theo tên hoặc mã ngành"
                className="w-full rounded-xl border-2 border-[#0B1F3A] bg-[#FFFBF2] py-3 pr-10 pl-10 text-sm font-medium text-[#0B1F3A] placeholder:text-[#64748B] transition-colors duration-150 focus:bg-white focus:shadow-[3px_3px_0px_#0B1F3A] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-md border border-[#0B1F3A] bg-[#FFD9CC] p-1 text-[#0B1F3A] transition-colors duration-150 hover:bg-[#F4C95D]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Faculty/Institute filter chips */}
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Lọc theo Khoa hoặc Viện của UET"
            >
              <button
                type="button"
                aria-pressed={selectedFaculty === "all"}
                onClick={() => setSelectedFaculty("all")}
                className={`cursor-pointer rounded-xl border-2 border-[#0B1F3A] px-3 py-1.5 text-xs font-extrabold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056A3] active:translate-y-px ${
                  selectedFaculty === "all"
                    ? "bg-[#0056A3] text-white shadow-[2px_2px_0px_#0B1F3A]"
                    : "bg-white text-[#0B1F3A] shadow-[2px_2px_0px_#0B1F3A] hover:bg-[#CBE7FF]"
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
                    className={`cursor-pointer rounded-xl border-2 border-[#0B1F3A] px-3 py-1.5 text-xs font-extrabold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0056A3] active:translate-y-px ${
                      active
                        ? "bg-[#F4C95D] text-[#0B1F3A] shadow-[2px_2px_0px_#0B1F3A]"
                        : "bg-white text-[#0B1F3A] shadow-[2px_2px_0px_#0B1F3A] hover:bg-[#CBE7FF]"
                    }`}
                  >
                    {faculty} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Result count */}
        <div className="flex items-center justify-between text-xs font-bold text-[#334155] sm:text-sm">
          <span>
            Đang hiển thị{" "}
            <strong className="text-[#0B1F3A]">{filteredMajors.length}</strong>{" "}
            / {MAJORS.length} ngành học
          </span>
          {(query || selectedFaculty !== "all") && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedFaculty("all");
              }}
              className="cursor-pointer rounded-lg border-2 border-[#0B1F3A] bg-white px-2.5 py-1 font-extrabold text-[#0056A3] transition-colors duration-150 hover:bg-[#CBE7FF] hover:text-[#0B1F3A]"
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>

        {/* Majors grid */}
        {filteredMajors.length === 0 ? (
          <div className="neo-card rounded-2xl bg-white p-10 text-center">
            <p className="text-base font-extrabold text-[#0B1F3A]">
              Không tìm thấy ngành học phù hợp với từ khóa &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-sm font-medium text-[#475569]">
              Bạn có thể thử tìm bằng mã như CN1, CN12, CN18 hoặc chọn bộ lọc
              &ldquo;Tất cả&rdquo;.
            </p>
          </div>
        ) : (
          <div className="grid items-start gap-5 md:grid-cols-2">
            {filteredMajors.map((major) => {
              const cluster = CLUSTER_MAP[major.clusterId];
              const isExpanded = Boolean(expandedCodes[major.code]);

              return (
                <article
                  key={major.code}
                  className="neo-card flex flex-col rounded-2xl bg-white p-5"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg border-2 border-[#0B1F3A] bg-[#0B1F3A] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#F4C95D]">
                          {major.code}
                        </span>
                        <span
                          className="rounded-lg border border-[#0B1F3A] px-2.5 py-0.5 text-[11px] font-extrabold text-[#0B1F3A]"
                          style={{ backgroundColor: cluster.badgeBg }}
                        >
                          {cluster.name}
                        </span>
                      </div>
                      {major.admissionCode && (
                        <span className="font-mono text-[11px] font-bold text-[#475569]">
                          Mã ngành: {major.admissionCode}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-lg font-extrabold text-[#0B1F3A]">
                        {major.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-[#475569]">
                        {major.faculty}
                        {major.programNote ? ` • ${major.programNote}` : ""}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed font-medium text-[#334155]">
                      {major.summary}
                    </p>

                    {isExpanded && (
                      <div className="space-y-3 border-t-2 border-[#0B1F3A]/15 pt-3 text-xs leading-relaxed font-medium text-[#334155]">
                        <div>
                          <p className="mb-1 flex items-center gap-1.5 font-extrabold text-[#0B1F3A]">
                            <BookOpen className="h-3.5 w-3.5 text-[#0056A3]" />
                            <span>Bạn sẽ học gì?</span>
                          </p>
                          <ul className="list-disc space-y-1 pl-4">
                            {major.whatYouStudy.map((item, idx) => (
                              <li key={idx}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="mb-1 flex items-center gap-1.5 font-extrabold text-[#0B1F3A]">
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
                          <p className="mb-1 flex items-center gap-1.5 font-extrabold text-[#0B1F3A]">
                            <Briefcase className="h-3.5 w-3.5 text-[#0056A3]" />
                            <span>Cơ hội nghề nghiệp:</span>
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {major.careerPaths.map((c) => (
                              <span
                                key={c}
                                className="rounded-md border border-[#0B1F3A] bg-[#FFFBF2] px-2 py-0.5 text-[11px] font-bold text-[#0B1F3A]"
                              >
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#0B1F3A]/15 pt-3">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(major.code)}
                      className="neo-btn inline-flex cursor-pointer items-center gap-1 rounded-lg bg-[#FFFBF2] px-3 py-1.5 text-xs font-extrabold text-[#0B1F3A] hover:bg-[#F4C95D]"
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
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-extrabold text-[#0056A3] transition-colors duration-150 hover:bg-[#CBE7FF] hover:text-[#0B1F3A] hover:underline focus-visible:outline-2 focus-visible:outline-[#0056A3]"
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
