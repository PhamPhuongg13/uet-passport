import type { Metadata } from "next";
import { ExploreMajorsClient } from "@/components/ExploreMajorsClient";

export const metadata: Metadata = {
  title: "Khám phá 20 ngành UET 2026 — UET Passport",
  description:
    "Tra cứu toàn bộ 20 ngành tuyển sinh đại học chính quy năm 2026 tại Trường Đại học Công nghệ, ĐHQGHN theo tên, mã ngành và 8 Khoa, Viện trực thuộc.",
};

export default function ExplorePage() {
  return <ExploreMajorsClient />;
}
