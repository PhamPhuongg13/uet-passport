# QA report — UET Passport

Ngày kiểm tra: 06/12/2026.

## Bằng chứng đã chạy

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Danh mục 20 mã duy nhất, 8 nhóm có số cơ hội bằng nhau | PASS | `npm test`: 6/6 tests pass |
| 10 câu và rẽ nhánh thay đổi theo nhóm dẫn đầu | PASS (unit) | `tests/quiz.test.mjs` |
| Chưa rõ sở thích, hòa điểm, link chia sẻ không hợp lệ | PASS (unit) | `tests/quiz.test.mjs` |
| Cả 20 ngành có thể lọt top 3 khi lựa chọn phù hợp | PASS (unit) | Test duyệt toàn bộ danh mục |
| Typecheck riêng dữ liệu và engine | PASS | TypeScript 5.9.3 trực tiếp: `tsc --noEmit --module esnext --moduleResolution bundler --target es2022 --allowImportingTsExtensions --skipLibCheck src/data/majors.ts src/data/questions.ts src/lib/quiz.ts` |
| Logo gốc | PASS (tính toàn vẹn file) | PNG 2700×3024; SHA-256 `64732733b8db092e1169743516c1bb626c49490a80042d65e75886952a082f0a` trùng checksum Drive. Bản dải đã xem bằng mắt, đủ 4 logo và đúng thứ tự. |
| `npm install --offline` | BLOCKED | Registry metadata các gói scoped không có trong cache; sandbox không phân giải được `drive.google.com`/registry npm. |
| `npm run typecheck` | BLOCKED | `tsc: command not found` vì chưa cài được dependencies. |
| `npm run build` | BLOCKED | `next: command not found` vì chưa cài được dependencies. |

## Chưa được xác nhận bằng trình duyệt

Các luồng click bắt đầu, chọn đáp án, quay lại đổi đáp án, progress bar, kết quả, chia sẻ bằng Web Share/clipboard, làm lại, tìm kiếm/lọc, responsive desktop/mobile, font tiếng Việt và accessibility chỉ mới được triển khai trong code; **chưa được kiểm thử tương tác trên browser** vì Next.js chưa cài được tại môi trường này. Không đánh dấu PASS các mục này. Chưa có URL Vercel production hoặc quyền dự án Vercel được xác minh.

## Gate còn lại trước demo

Trong môi trường có kết nối npm, chạy `npm install && npm test && npm run typecheck && npm run build`; mở trang ở desktop và điện thoại, thực hiện toàn bộ luồng thủ công, kiểm tra logo và chia sẻ. Chỉ deploy production sau khi các gate đó đạt.
