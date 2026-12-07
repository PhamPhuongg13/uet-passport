# QA_REPORT — Báo cáo Kiểm thử UET Passport

**Ngày kiểm thử cập nhật:** 2026-12-07  
**Môi trường kiểm thử:** Local production build (`next build` + `next start` trên `http://localhost:3099`), Node `v24.18.0`, Playwright WebView trên 4 kích thước (`360×780`, `390×844`, `768×1024`, `1440×900`).

---

## 1. Kiểm thử tự động (`npm test`, `npm run typecheck`, `npm run build`)

| Hạng mục | Lệnh chạy | Kết quả | Chi tiết |
| :--- | :--- | :--- | :--- |
| Unit tests | `npm test` | **PASS (5/5)** | Xác minh đủ 20 ngành (`CN1`–`CN15`, `CN17`–`CN21`, không còn `CN16`), 8 nhóm sở thích, trạng thái `low` confidence, hòa điểm, **20/20 ngành đạt Rank #1 và Top 3**, và tính tất định Q9/Q10. |
| TypeScript check | `npm run typecheck` | **PASS** | `tsc --noEmit` trả mã thoát `0`. |
| Production build | `npm run build` | **PASS** | `next build` biên dịch thành công (5/5 static pages). |

---

## 2. Kiểm thử UX Flow, Auto-Scroll & 4 Viewports (`360px`, `390px`, `768px`, `1440px`)

| Hạng mục | Trạng thái | Bằng chứng đo thực tế |
| :--- | :--- | :--- |
| **Responsive Header 4 viewports** | **PASS** | Header hiển thị 1 hàng gọn đẹp, không chồng lấn, `overflowCount: 0` trên cả 4 viewport: `360px` (khoảng cách logo–nav `13.91px`), `390px` (`43.91px`), `768px` (`143.22px`), `1440px` (`527.22px`). |
| **Auto-Scroll & Focus (P1)** | **PASS** | Bắt đầu quiz, chuyển câu, quay lại câu trước và hoàn thành quiz tự động cuộn mượt tới đầu khu vực nội dung (hỗ trợ `prefers-reduced-motion`, `scroll-margin-top` né sticky header) và chuyển focus bàn phím vào tiêu đề `<h1>`. Đã chỉnh `ref` lên `<section>` bao ngoài để nút `"Về trang mở đầu"` / `"Quay lại trang mở đầu"` không bị che dưới header sau khi cuộn. |
| **Vừa vặn viewport Quiz (`1440×900`)** | **PASS** | Từ thanh tiến độ đến đáy nút `"Câu tiếp theo"` ở Q1 đo được `642px` (`690px` tính từ viền trên card tiến độ) — toàn bộ câu hỏi, 5 đáp án và nút điều hướng nằm gọn trong viewport mà không thu nhỏ chữ. |
| **Result Page & Confetti** | **PASS** | Pháo bông `<canvas>` chỉ kích hoạt 1 lần khi mở trang kết quả; vòng tròn tích xanh hiển thị rõ; `0` lần lặp cụm `"Bạn đã chọn phương án"`; tên nhóm sở thích đồng nhất (`Phần mềm & Hệ thống số`, v.v.); accordion đóng/mở mượt. |
| **Explore Majors (`/explore`)** | **PASS** | Tìm kiếm (`CN12` → 1, `Robot` → 1), lọc theo Khoa/Viện, mở rộng/thu gọn `CN1` (`245.5px` → `568.25px` → `245.5px`) giữ nguyên `CN2` kế bên ở `245.5px` và giữ nguyên vị trí cuộn, `0` lỗi console. |

---

## 3. Triển khai Production

- **Vercel Production:** `https://uet-quiz.vercel.app`
