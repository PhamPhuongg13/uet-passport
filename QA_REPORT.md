# QA report — UET Passport

Ngày kiểm tra: 06/12/2026.

## Bằng chứng

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| Danh mục 20 mã duy nhất; 8 nhóm có số cơ hội bằng nhau | PASS | `npm test`: 6/6 tests pass |
| Nhánh theo nhóm, 10 câu, hòa điểm và chưa rõ sở thích | PASS (unit) | `tests/quiz.test.mjs` |
| Cả 20 ngành có thể vào top 3 với lựa chọn phù hợp | PASS (unit) | Test duyệt toàn bộ danh mục |
| Typecheck riêng dữ liệu và scoring engine | PASS | TypeScript 5.9.3 trực tiếp, không có lỗi |
| Logo gốc | PASS | PNG gốc SHA-256 `64732733b8db092e1169743516c1bb626c49490a80042d65e75886952a082f0a` khớp Drive; dải bốn logo đúng thứ tự trong production. |
| Vercel production build | PASS | Dashboard Vercel báo `This deployment is ready` từ commit `60d218c` của nhánh `main`, URL `https://uet-passport.vercel.app/`. |
| Browser desktop: landing, chọn đáp án, quay lại đổi, progress 0–90%, câu rẽ nhánh, kết quả ba ngành | PASS | Kiểm tra trực tiếp trên production Chrome. |
| Browser desktop: tìm CN17, lọc nhóm Sự sống | PASS | Tìm kiếm ra 1 ngành; bộ lọc ra 2 ngành. |
| Chia sẻ kết quả | FIXED, chờ xác minh production mới | Browser chặn Clipboard API; bản đầu chưa đặt URL lên thanh địa chỉ. Code đã sửa để URL chia sẻ luôn hiện trên thanh địa chỉ trước khi dùng Web Share/clipboard. |
| Full `npm run typecheck`, `npm run build` trên máy local | BLOCKED | Sandbox local không cài được npm dependencies; `tsc` và `next` không có. Vercel đã build thành công từ source này trước bản sửa chia sẻ. |
| Responsive mobile, font tiếng Việt ở màn hình nhỏ | CHƯA KIỂM TRA | Cần kiểm tra trên thiết bị/viewport mobile trước demo. |

Quiz không lấy dữ liệu người dùng lên server. Link chia sẻ chỉ chứa mã ba ngành và dấu mộc. Các chương trình đào tạo chi tiết phải đọc tại nguồn UET.
