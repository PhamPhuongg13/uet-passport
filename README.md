# UET Passport — Interactive University Exploration Quiz

Website quiz tương tác thuộc chuyên mục **UET Passport – UET Play** (sản phẩm demo vòng Teamwork SGUET S15), giúp học sinh THPT khám phá sở thích công nghệ và tìm hiểu toàn bộ **20 ngành tuyển sinh năm 2026** (`CN1`–`CN15`, `CN17`–`CN21`) thuộc **8 Khoa & Viện** tại Trường Đại học Công nghệ – Đại học Quốc gia Hà Nội (VNU-UET).

> **Lưu ý:** Kết quả quiz chỉ mang tính gợi ý khám phá sở thích, không thay thế tư vấn tuyển sinh hoặc hướng nghiệp chuyên nghiệp.

## Tính năng chính

- **Giao diện Neo-Brutalism** (lấy cảm hứng từ phong cách tactile card với viền đậm `#0B1F3A`, đổ bóng cứng và các mảng màu tương phản rõ ràng).
- **Screen 01 — Landing Page (`/`)**: Nhãn `TRẠM 01 | UET PLAY`, dải logo chính thức TVHT, cuốn hộ chiếu UET Passport có trang visa, bản đồ, máy bay, địa cầu (`20 NGÀNH • 08 KHOA/VIỆN`) và lộ trình 4 trạm.
- **Screen 02 — Quiz Engine (`/`)**: 10 câu hỏi tình huống (8 chung + 2 phân nhánh theo Khoa/Viện), phương án *"Mình chưa chắc / Chưa xác định"*, thanh tiến độ, quay lại đổi đáp án không mất dữ liệu và lưu phiên trên `sessionStorage`.
- **Screen 03 — Passport Result (`/`)**: Hiệu ứng **pháo bông tự động** khi mở khóa kết quả, dấu mộc đóng mực **`UET QUALIFIED`** theo chuẩn passport stamp gắn tên Khoa/Viện, 3 ngành gợi ý kèm lý do từ lựa chọn thực tế (không dùng % giả tạo), thông tin chương trình, link chính thức UET, chia sẻ link (`/?r=...`) và disclaimer minh bạch.
- **Screen 04 — Explore Majors (`/explore`)**: Tra cứu toàn bộ 20 ngành tuyển sinh UET 2026, lọc theo 8 Khoa & Viện của UET, mở rộng chi tiết từng card độc lập không làm giãn khoảng trống card kế bên.

## Chạy và kiểm thử cục bộ

```bash
npm install
npm test        # 5/5 unit tests cho 20 ngành & 8 Khoa/Viện
npm run typecheck
npm run build
npm run start
```
