# QA report — UET Passport

Ngày kiểm tra: 06/12/2026. Bản production được kiểm tra: `8c52ccfc6d52261542b9eddbae1dbefd0b4f06e8` tại https://uet-passport.vercel.app/.

| Kiểm tra | Kết quả | Bằng chứng |
|---|---|---|
| 21 ngành đào tạo, gồm 20 mã tuyển sinh 2026 và An toàn thông tin | PASS | `npm test`: 6/6; trang khám phá hiển thị 21 và gắn nhãn rõ ngành chưa có mã 2026. |
| Nhóm sở thích cân bằng, nhánh 10 câu, hòa điểm và chưa rõ sở thích | PASS (unit) | `tests/quiz.test.mjs`. |
| Cả 21 ngành có thể vào top 3 với lựa chọn phù hợp | PASS (unit) | Test duyệt đủ 21 ngành; thử trực tiếp nhánh An toàn thông tin trên production. |
| Logo gốc | PASS | Dải bốn logo đúng thứ tự và không kéo giãn trong desktop production; tệp gốc giữ nguyên. |
| Build Vercel | PASS | Dashboard Deployments báo `This deployment is ready` cho commit `8c52ccf` ở Production. |
| Quiz: bắt đầu, chọn, quay lại, đổi, progress, rẽ nhánh, ba gợi ý, làm lại | PASS (browser/unit) | Trực tiếp trên production: đáp án được giữ khi quay lại; đổi đáp án; tiến độ từ 0 đến 90%; nhánh Kết nối ra An toàn thông tin. Làm lại được kiểm tra qua logic khởi tạo trong code. |
| Chi tiết ngành không làm thẻ bên cạnh giãn | PASS (browser) | Cửa sổ chi tiết dạng modal; đóng trả focus về nút mở; thẻ ở lưới vẫn có chiều cao riêng. |
| Bộ lọc khoa/viện và tìm tên ngành | PASS (browser) | Lọc Viện Trí tuệ nhân tạo ra 2 ngành; tìm “An toàn thông tin” ra 1 ngành. |
| Pháo giấy ở kết quả | PASS (DOM) | 26 phần tử được render; CSS chạy một lần và tắt khi `prefers-reduced-motion: reduce`. Chưa ghi video chuyển động. |
| Chia sẻ kết quả | PARTIAL | Nút tạo URL `?result=ATTT%2CCN2%2CCN9&stamp=connected` đúng. Chrome trong phiên kiểm tra không cho tự động chia sẻ; giao diện hướng dẫn sao chép URL. |
| Local typecheck/build | BLOCKED | Môi trường local thiếu `tsc` và `next` (`command not found`); Vercel build production Ready xác nhận pipeline triển khai. |
| Responsive ở viewport mobile thật | CHƯA KIỂM TRA | API điều chỉnh viewport Chrome không đổi `window.innerWidth` (vẫn 1440); CSS có breakpoint 760/480px nhưng cần kiểm trên điện thoại trước demo. |

Quiz không gửi dữ liệu cá nhân lên server. Link chia sẻ chứa mã nội bộ của ba kết quả và dấu mộc; `ATTT` là định danh nội bộ, không phải mã tuyển sinh UET 2026.
