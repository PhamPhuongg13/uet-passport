# DESIGN_RESEARCH — Nghiên cứu UI/UX cho UET Passport

Tài liệu này ghi nhận kết quả nghiên cứu trực tiếp trước khi xây dựng 03 phương án thiết kế (Concept A, B, C) cho **UET Passport**, giữ nguyên tính trung thực về các nguồn truy cập được và các nguồn bị giới hạn kỹ thuật.

---

## 1. Nguồn tham khảo đã truy cập & kiểm tra thực tế

| Nguồn / URL | Tình trạng truy cập | Pattern & Cảm hứng rút ra | Cách áp dụng vào UET Passport |
| :--- | :--- | :--- | :--- |
| **60fps.design** (`https://60fps.design/`, `swiggy-how-india-swiggy-d-splash`, `mimo-end-of-chapter-reward-unlock-streak`) | Truy cập thành công (Framer site, HTML + metadata đầy đủ) | 1) Splash-to-quiz onboarding có minh họa chuyển cảnh mượt; 2) Flow mở khóa phần thưởng (safe unlock → reward reveal → horizontal slide transitions). | Áp dụng chuỗi mở khóa kết quả trên Result Page (mở hộ chiếu → đóng dấu `UET QUALIFIED` → confetti 1 lần → 3 ngành gợi ý) và chuyển câu hỏi trượt ngang có hướng nhất quán (tiến/lùi). |
| **CTA.gallery** (`https://cta.gallery/`) | Truy cập thành công (HTML gallery các mẫu CTA theo Button, Navigation, Form) | Phân cấp CTA rõ ràng (Primary filled pill/rounded button + Secondary ghost/outlined link), nhãn hành động trực diện, phản hồi hover dịch chuyển mũi tên tinh tế. | Áp dụng cho nút `"Bắt đầu hành trình"`, thanh điều hướng có active pill indicator và micro-interaction mũi tên `→` khi hover. |
| **Footer.design** (`https://footer.design/`) | Truy cập thành công (HTML gallery phân loại Typographic, Grid, Bright, Dark) | Hai mẫu footer hiệu quả nhất cho sản phẩm giáo dục/công nghệ: *Grid footer* gọn 3 cột (Brand + Liên kết + Pháp lý/Lưu ý) và *Dark minimal typographic footer* (nền navy đậm `#081F3D`, đường kẻ mảnh champagne, không lặp lại nội dung hero). | Áp dụng footer tinh gọn gồm: UET Passport, link khám phá 20 ngành, Cổng tuyển sinh UET, `uet.vnu.edu.vn`, thông tin Teamwork SGUET S15 và lưu ý tham khảo ngắn. |
| **Linear** (`https://linear.app/`) | Truy cập thành công | Bề mặt sáng/tối sắc nét, viền `1px` tinh tế, hệ thống khoảng cách toán học (Swiss grid), phím tắt nhanh (`1–5`, `Enter`, `←`), transition `180ms` tập trung tuyệt đối vào nội dung. | Là nguồn cảm hứng chính cho **Concept C (Modern Interactive)** và thanh điều hướng có active indicator. |
| **Apple** (`https://www.apple.com/`) | Truy cập thành công | Nhịp điệu kể chuyện theo stage có chiều sâu, typography hiển thị rõ phân cấp, khoảng trắng rộng rãi và card sản phẩm sắc nét. | Là nguồn cảm hứng cho **Concept B (Cinematic Journey)** ở hero sân khấu Navy sâu và thứ bậc thị giác rõ ràng. |
| **MotionSites.ai & Studio** (`https://motionsites.ai/`, `https://studio.motionsites.ai/`) | Truy cập thành công (landing/template catalog) | Cách tổ chức hero section phân lớp chiều sâu (foreground visual + subtle background field) mà không gây rối nội dung đọc chính. | Áp dụng kỹ thuật layering nhẹ cho visual hộ chiếu CSS 3D (perspective + subtle tilt) thay vì thư viện WebGL nặng. |
| **Fontshare & Nghiên cứu Typography tiếng Việt** (`https://fontshare.com/` + tra cứu bộ ký tự) | `fontshare.com` trả về SPA shell (`657 bytes` khi fetch không JS); đã đối chiếu thông số bộ chữ qua nguồn tài liệu Fontshare/Google Fonts. | `Be Vietnam Pro` (có mặt trên cả Fontshare & Google Fonts) và `Plus Jakarta Sans` hỗ trợ đầy đủ dấu tiếng Việt chồng tầng (*â, ẫ, ặ, ổ*); ngược lại `Satoshi` thiếu bộ dấu tiếng Việt đầy đủ nên **không dùng** cho nội dung tiếng Việt. | Giữ **`Be Vietnam Pro`** làm font chính toàn hệ thống (hiển thị chuẩn dấu tiếng Việt ở mọi kích thước) kết hợp `JetBrains Mono` cho mã ngành (`CN1`–`CN21`) và tọa độ hộ chiếu. |
| **UI/UX Pro Max Knowledge Base** (Local skill database) | Truy cập trực tiếp (`search.py`) | Gợi ý phong cách *Swiss Modernism 2.0*, tiêu chuẩn contrast `>= 4.5:1`, `focus-visible` đạt ngưỡng `>= 2px`, touch target tối thiểu `44×44px`, tôn trọng `prefers-reduced-motion` và ưu tiên `transform`/`opacity`. | Áp dụng làm bộ tiêu chí kỹ thuật bắt buộc cho cả 3 concept. |
| **Uiverse.io** (`https://uiverse.io/`) | **Bị chặn bởi Cloudflare** (`Attention Required! | Cloudflare`) | Không thể truy cập trực tiếp (tuyệt đối không vượt qua anti-bot/Cloudflare). | Không sao chép snippet từ Uiverse; tự thiết kế micro-interaction CSS/SVG thuần (animated checkmark stroke, sliding nav indicator, tactile press) dưới giấy phép của dự án. |

---

## 2. Tổng hợp 03 Concept thiết kế đề xuất cho Product Owner

| Tiêu chí | Concept A — **Premium Passport** | Concept B — **Cinematic Journey** | Concept C — **Modern Interactive** |
| :--- | :--- | :--- | :--- |
| **Branch** | `concept/a-premium-passport` | `concept/b-cinematic-journey` | `concept/c-modern-interactive` |
| **Art Direction** | Editorial University Passport & Tài liệu hành trình cao cấp (giấy kem ấm `#F9F7F2`, viền vàng Champagne `#D4B478`, Navy `#081F3D`). | Sân khấu kể chuyện hành trình Deep Navy (`#081F3D`) kết hợp đường bay & hiệu ứng mở khóa phần thưởng giàu cảm xúc. | Sản phẩm công nghệ chuẩn Swiss Modernism & Tactile Bento lấy cảm hứng từ Linear, tối giản, nhanh và hỗ trợ phím tắt. |
| **Hero & Passport** | Hero 2 cột cân đối, cuốn hộ chiếu CSS 3D hover tilt nhẹ + bìa Navy vân giấy & trang visa lộ góc. | Hero sân khấu Navy sâu với đường bay SVG qua địa cầu, hộ chiếu nổi nhiều lớp + dải khám phá phía dưới. | Hero sáng tinh gọn với thẻ Bento tương tác: hộ chiếu nhỏ gọn + tổng quan 8 Khoa/Viện + CTA nổi bật. |
| **Quiz Interaction** | Card biên tập thanh lịch, progress bar chia đoạn `01..10`, thanh nhấn trái khi chọn, trượt hướng nhất quán. | Top bar telemetry có máy bay di chuyển theo tiến độ, card nổi tương phản cao, hiệu ứng nhấn spring. | Tối ưu tốc độ: phím tắt `A–E` / `1–5` + `Enter`, SVG checkmark tự vẽ nét, chuyển câu `180ms` sắc nét. |
| **Result Experience** | **Open Passport Spread** 2 trang (trái: dấu mộc `UET QUALIFIED` & nhóm sở thích; phải: 3 thẻ ngành accordion + nút chia sẻ / xuất ảnh hộ chiếu PNG). | **Reward Unlock Reveal**: hộ chiếu mở → đóng dấu `UET QUALIFIED` nảy nhẹ → confetti 1 lần → 3 ngành gợi ý dạng bậc thang. | **Bento Result Dashboard**: Pass hộ chiếu bên trái + nhóm sở thích nổi bật bên phải + 3 card ngành accordion gọn gàng bên dưới. |
