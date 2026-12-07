# DESIGN_SYSTEM — Hệ thống Thiết kế UET Passport

Hệ thống token dùng chung để giữ nhận diện **Trường Đại học Công nghệ – ĐHQGHN (VNU-UET)** nhất quán trên cả 03 phương án, đồng thời cho phép từng concept thể hiện art direction riêng.

---

## 1. Bảng màu cốt lõi (Color Tokens)

| Token | Giá trị | Vai trò sử dụng |
| :--- | :--- | :--- |
| `--uet-navy` | `#081F3D` | Màu chủ đạo (tiêu đề, nền bìa hộ chiếu, chữ tương phản cao, footer) |
| `--uet-blue` | `#1764B0` | Technology Blue (CTA chính, trạng thái Selected, Active indicator, liên kết chính) |
| `--uet-gold` | `#D4B478` | Champagne Gold (điểm nhấn hộ chiếu, đường viền tinh tế, huy hiệu hạng #1) |
| `--uet-surface` | `#F5F8FC` | Nền trang sáng sạch, giảm mỏi mắt khi đọc câu hỏi và danh mục ngành |
| `--uet-white` | `#FFFFFF` | Bề mặt card nội dung chính (`QuestionCard`, `MajorCard`) |
| `--uet-paper` | `#FAF7F0` | Tông giấy hộ chiếu cho phần Passport Spread & Stamp |
| `--uet-ink-muted` | `#475569` | Mô tả phụ, metadata mã ngành (đạt chuẩn contrast `>= 4.5:1` trên nền sáng) |
| `--uet-border` | `#DCE5F2` | Đường viền cấu trúc tinh tế `1px` |

---

## 2. Hệ thống Typography (Hỗ trợ đầy đủ tiếng Việt)

- **Primary Sans (`--font-sans`):** `Be Vietnam Pro` (`400`, `500`, `600`, `700`, `800`) — tối ưu dấu tiếng Việt chồng tầng.
- **Technical Mono (`--font-mono`):** `JetBrains Mono` (`500`, `600`, `700`) — mã xét tuyển (`CN1`–`CN21`), mã ngành (`7480201`), bước câu hỏi.

| Role | Kích thước & Line-height | Tracking |
| :--- | :--- | :--- |
| **Display Headline** | `clamp(1.75rem, 3.6vw, 3rem)` / `line-height: 1.22` | `-0.015em` |
| **Section Heading** | `1.375rem` – `1.75rem` / `line-height: 1.3` | `-0.01em` |
| **Card Title** | `1.125rem` – `1.25rem` / `line-height: 1.35` | `0` |
| **Body Text** | `0.9375rem` – `1rem` (`15–16px`) / `line-height: 1.6` | `0` |
| **Caption / Label** | `0.75rem` – `0.8125rem` (`12–13px`) / `line-height: 1.45` | `+0.01em` |
| **Button** | `0.875rem` – `0.9375rem` / `font-weight: 600–700` | `0` |

---

## 3. Quy chuẩn Component & Micro-interactions

- **Touch Target:** Tối thiểu `44×44px` trên mọi nút, thẻ đáp án, chip lọc, nút accordion.
- **Focus Ring (Accessibility):** `outline: 2px solid #1764B0; outline-offset: 2px;` hiển thị rõ qua `:focus-visible`.
- **Motion Budget:** Chỉ animate `transform` và `opacity` (`180ms–280ms`, `cubic-bezier(0.22, 1, 0.36, 1)`), luôn có fallback `@media (prefers-reduced-motion: reduce)`.
- **Logo Integrity:** Giữ nguyên tệp PNG gốc `/images/tvht-logo.png` (`2700×3024`), không crop mất chi tiết, không kéo giãn tỷ lệ, không đổi màu.
