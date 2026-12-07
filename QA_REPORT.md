# QA_REPORT — Báo cáo Kiểm thử UET Passport (UI/UX Overhaul & CN20 Data Fix)

**Ngày kiểm thử cập nhật:** 2026-12-07  
**Trạng thái:** `WAITING_FOR_DESIGN_APPROVAL` — Production (`https://uet-quiz.vercel.app/`) và nhánh `main` giữ nguyên không bị ghi đè.

---

## 1. Dữ liệu tuyển sinh (`fix/cn20-institute`)

- **Branch:** `fix/cn20-institute` (`9eb0be8`) → `https://github.com/PhamPhuongg13/uet-passport/tree/fix/cn20-institute`
- **Vấn đề đã sửa:** `CN20` — *Khoa học dữ liệu* (*Chương trình Khoa học và Kỹ thuật dữ liệu*, mã `7460108`) trước đây đang gán nhầm vào `Khoa Công nghệ thông tin`. Theo nguồn chính thức UET (`uet.vnu.edu.vn`), ngành thuộc **Viện Trí tuệ nhân tạo**.
- **Kết quả kiểm thử tự động trên `fix/cn20-institute`, Concept A, B, C:**
  - `npm test`: **PASS (5/5)** (bao phủ đủ 20 ngành không có `CN16`, `CN20.faculty === "Viện Trí tuệ nhân tạo"`, Khoa CNTT = `4` ngành, Viện Trí tuệ nhân tạo = `2` ngành, `20/20` ngành đạt Rank #1).
  - `npm run typecheck`: **PASS** (`tsc --noEmit` thoát mã `0`).
  - `npm run build`: **PASS** (`next build` tạo `5/5` static pages).

---

## 2. Triển khai Preview & Kiểm thử Trình duyệt + Lighthouse

| Phiên bản | Nhánh GitHub | Vercel Preview / URL | Trạng thái truy cập Preview | Browser QA (`1440×900` & `360×780`) | Lighthouse (Perf / A11y / BP / SEO) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Baseline (Hiện tại)** | `main` (`facfa6e`) | `https://uet-quiz.vercel.app/` | Public Production (giữ nguyên) | `0` console error, `0px` tràn ngang; vẫn còn lỗi `CN20 -> Khoa CNTT` | **100 / 100 / 96 / 100** (FCP `1.0s`, LCP `1.0s`, CLS `0`, TBT `10ms`) |
| **Concept A — Editorial Document** | `concept/a-premium-passport` (`a91f650`) | `https://uet-quiz-ioaoz3fd9-vu-phuong.vercel.app` | Gated bởi Vercel Auth SSO (`vercel.com/login`); QA thực chạy trên `localhost:3101` (`next build && next start`) | `0` console error, `0px` tràn ngang (Desktop & Mobile `360px`), nút `>= 44px`, `CN20` đúng, `/explore` không kéo giãn thẻ kế bên, có `Tải ảnh hộ chiếu` PNG | **99 / 100 / 96 / 100** (FCP `0.8s`, LCP `0.8s`, CLS `0`, TBT `100ms`) |
| **Concept B — Cinematic Journey** | `concept/b-cinematic-journey` (`308c7c8`) | `https://uet-quiz-bohnsaf4v-vu-phuong.vercel.app` | Gated bởi Vercel Auth SSO (`vercel.com/login`); QA thực chạy trên `localhost:3102` (`next build && next start`) | `0` console error, `0px` tràn ngang (Desktop & Mobile `360px`), nút `>= 44px`, `CN20` đúng, `/explore` không kéo giãn, đã bổ sung vòng tròn tích xanh & đồng bộ `"Về trang mở đầu"`, chưa có nút tải ảnh PNG | **100 / 100 / 96 / 100** (FCP `0.8s`, LCP `0.8s`, CLS `0`, TBT `30ms`) |
| **Concept C — Modern Interactive** | `concept/c-modern-interactive` (`2455cd0`) | `https://uet-quiz-2ms5oy5i8-vu-phuong.vercel.app` | Gated bởi Vercel Auth SSO (`vercel.com/login`); QA thực chạy trên `localhost:3103` (`next build && next start`) | `0` console error, `0px` tràn ngang (Desktop & Mobile `360px`), nút `>= 44px`, `CN20` đúng, `/explore` không kéo giãn, phím tắt `1–5` & `Enter` hoạt động, 2-col Bento + `Tải thẻ PNG` | **100 / 100 / 96 / 100** (FCP `0.8s`, LCP `0.8s`, CLS `0`, TBT `20ms`) |

> **Lưu ý minh bạch về Vercel Preview URLs:** Project `vu-phuong/uet-quiz` đang bật **Vercel Deployment Protection / SSO** cho các bản Preview (`*.vercel.app`), nên công cụ trình duyệt ẩn danh dừng tại màn hình đăng nhập `vercel.com/login`. Toàn bộ kiểm thử trình duyệt, chụp ảnh thực tế (`1440×900` và `360×780`) và đo Lighthouse của Concept A, B, C đều được thực hiện trên bản build Next.js production chính xác từ commit tương ứng (`http://localhost:3101/3102/3103`).

---

## 3. Đánh giá Độc lập (Independent Design Critic Rubric — Thang 100)

| Tiêu chí | Điểm tối đa | Baseline | Concept A (Editorial) | Concept B (Cinematic) | Concept C (Modern Bento) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| 1. Visual Design & Art Direction | 25 | 16 | **23** | 21 | 22 |
| 2. UX Flow & Usability | 25 | 18 | 22 | 18 | **24** |
| 3. Micro-interactions & Delight | 15 | 8 | 13 | 11 | **14** |
| 4. Brand Consistency & UET Trust | 15 | 11 | **14** | 12 | 13 |
| 5. Mobile Experience | 10 | 7 | **9** | 7 | 8 |
| 6. Accessibility & Performance | 10 | 9 | 9 | 9 | **10** |
| **Tổng điểm** | **100** | **69** | **90** | **78** | **91** |

- **Đề xuất:** Chọn **Concept C (91/100)** làm nền tảng chính và tích hợp 3 điểm mạnh từ Concept A/B sau khi Product Owner phê duyệt: tiêu đề thu hút kiểu `"BẠN SẼ MỞ KHÓA NGÀNH HỌC NÀO?"`, ẩn gợi ý phím tắt desktop trên màn hình mobile (`hidden md:inline`) để lộ Passport Pass rõ hơn trên màn `360px`, đổi `"Làm lại quiz"` → `"Làm lại trắc nghiệm"` kèm footer nền xanh navy của Concept A.
