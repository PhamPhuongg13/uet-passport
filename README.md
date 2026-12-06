# UET Passport — UET Play

Website quiz khám phá 21 ngành đào tạo UET: 20 ngành có mã tuyển sinh 2026 và An toàn thông tin chỉ có trong danh mục đào tạo hiện hành (không có mã xét tuyển 2026). **Sản phẩm demo Teamwork SGUET S15**, không phải công cụ tư vấn hay trang tuyển sinh chính thức.

## Chạy trên máy

Yêu cầu Node.js 20+ và npm. Trong thư mục dự án:

```bash
npm install
npm run dev
```

Mở http://localhost:3000. Kiểm tra:

```bash
npm test
npm run typecheck
npm run build
```

Vercel: import repository, đặt Root Directory là `uet-passport` nếu repo chứa thư mục này, framework Next.js, không cần biến môi trường. Dữ liệu tĩnh, tính điểm trên trình duyệt, không có backend, đăng nhập, analytics hoặc API trả phí.

## Cấu trúc

- `src/data/majors.ts`: 21 ngành, khoa/viện, nhóm sở thích, mô tả biên tập và liên kết UET.
- `src/data/questions.ts`: 8 câu chung, 2 câu rẽ nhánh theo nhóm.
- `src/lib/quiz.ts`: tính điểm thuần hàm, xử lý hòa/không rõ, xác thực link chia sẻ.
- `src/app/page.tsx`: bốn màn hình và trạng thái phiên làm bài.
- `public/tvht-logo.png`: file PNG gốc; `tvht-logo-strip.png`: dải logo cắt khoảng trống trong suốt.
- `RESEARCH.md`, `QUIZ_DESIGN.md`, `QA_REPORT.md`: nguồn, thuật toán và bằng chứng kiểm thử.

Không lưu câu trả lời lên server. Refresh giữa quiz sẽ bắt đầu lại; link chia sẻ lưu kết quả gọn, không lưu lựa chọn.
