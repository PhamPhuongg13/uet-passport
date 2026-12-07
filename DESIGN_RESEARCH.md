# DESIGN_RESEARCH — Interactive Hero Motion V2 (UET Passport)

**Ngày nghiên cứu:** 2026-12-07  
**Mục tiêu:** Nâng cấp riêng Hero section trên nền UI production hiện tại (`https://uet-quiz.vercel.app/`, neo-brutalist kem & xanh navy UET) bằng chuyển động 3D tương tác, chiều sâu và hiệu ứng nền nhẹ nhàng — không redesign tổng thể, không thêm dependency nặng.

---

## 1. Nguồn tham khảo trực tiếp (Live Demo & License Verification)

| Nguồn & Component | URL cụ thể đã xem demo | Cơ chế chuyển động quan sát được | License | Cách áp dụng vào UET Passport |
| :--- | :--- | :--- | :--- | :--- |
| **React Bits — Tilted Card** | https://reactbits.dev/components/tilted-card | Damped harmonic oscillator (~240Hz substep) mượt cho nghiêng 3D theo con trỏ, phản chiếu radial glare trên bề mặt thẻ, đổ bóng nâng nổi khi hover và tự cân bằng khi rời chuột. | **MIT + Commons Clause v1.0** ([LICENSE.md](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)) — miễn phí dùng cho sản phẩm/website, không bán lại component. | Tái hiện logic **3D tilt tối đa ±5.5–6°**, glare sáng nhẹ trên bìa Navy (`radial-gradient`), đổ bóng động và nội suy mượt bằng CSS variables + `requestAnimationFrame` tự dừng khi tĩnh. |
| **React Bits — Particles** | https://reactbits.dev/backgrounds/particles | Hạt sáng trôi chậm có độ trong suốt thấp, nhấp nháy nhẹ (`twinkle`), hỗ trợ phản hồi con trỏ (`parallax`) trong phạm vi bán kính chọn lọc. | **MIT + Commons Clause v1.0** | Giảm mật độ xuống **10–14 ngôi sao/đốm sáng SVG nhẹ** tập trung quanh khu vực Passport, tránh vùng chữ & CTA, không dùng WebGL nặng. |
| **Aceternity UI — 3D Card Effect** | https://ui.aceternity.com/components/3d-card-effect | `perspective(1000px)` + `preserve-3d` với các lớp con nâng chiều sâu `translateZ(20..100)` tạo cảm giác nổi khối khi nghiêng thẻ. | **Aceternity License** ([licence](https://ui.aceternity.com/licence)) — Free components dùng cho website/sản phẩm cuối; không tái phân phối thư viện gốc. | Áp dụng **phân lớp `translateZ`** (trong Preview B): trang thị thực sau (`-10px`), bìa Navy (`0px`), cụm Địa cầu/Máy bay/Trạm 01 (`26px`) tách nổi khi hover. |
| **Aceternity UI — Sparkles** | https://ui.aceternity.com/components/sparkles | Các hạt sáng kích thước nhỏ lấp lánh nhẹ quanh khối nội dung nổi bật. | Aceternity Free Component / End-product permitted | Thay thế `@tsparticles` bằng **SVG 4-point sparkles thuần** (0 KB thư viện ngoài, độ mờ thấp `0.15–0.45`). |
| **Magic UI — Orbiting Circles** | https://magicui.design/docs/components/orbiting-circles | Vòng quỹ đạo SVG nét mảnh đồng tâm + phần tử chuyển động đều theo góc quay (`transform-gpu`) và tự giữ thẳng đứng. | **MIT License** ([LICENSE.md](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md)) | Dùng **quỹ đạo đường bay mảnh** & icon máy bay/vệ tinh chuyển động nhẹ quanh UET Passport ở Preview B. |
| **Magic UI — Animated Grid Pattern** | https://magicui.design/docs/components/animated-grid-pattern | Các ô lưới vuông sáng mờ rồi tắt dần tuần tự trên nền lưới kỹ thuật. | **MIT License** | Thêm **3–4 ô blueprint sáng nhẹ** (`opacity 0 -> 0.09`) khớp lưới `28px` hiện tại ở góc phải Hero. |
| **Magic UI — Sparkles Text & Particles** | https://magicui.design/docs/components/sparkles-text <br> https://magicui.design/docs/components/particles | Sao 4 cánh nhấp nháy (`opacity [0,1,0]`, `scale [0,1,0]`) kèm `useReducedMotion()`. | **MIT License** | Học theo pattern 4-point star SVG + `prefers-reduced-motion` tắt toàn bộ chuyển động. |
| **Motion (`motion.dev`)** | https://motion.dev/ <br> https://motion.dev/examples/react-rotate | MotionValues + Spring physics ngoài React render loop để đạt 60–120fps mà không re-render. | **MIT License** ([LICENSE.md](https://github.com/motiondivision/motion/blob/main/LICENSE.md)) | Giữ triết lý zero-re-render bằng cập nhật CSS custom properties trực tiếp trên ref (`--rx`, `--ry`, `--mx`, `--my`) mà không cần cài thêm gói `motion`. |
| **60fps.design** | https://60fps.design/ <br> https://60fps.design/snippets/reward-toast-drop-spring-animation | Tham khảo tiết chế biên độ, `accessibilityReduceMotion` và cảm giác spring gọn gàng. | Gallery tham khảo thị giác (PRO snippet trả phí) | Chỉ tham khảo nguyên lý tiết chế biên độ (`6–10px` float, `4–6s` chu kỳ). |
| **Uiverse & CTA Gallery & MotionSites** | https://uiverse.io/buttons <br> https://www.cta.gallery/cta/bannerbear-new <br> https://motionsites.ai/?prompt=particle-self | Uiverse (MIT) tham khảo light-sheen/micro-elevation; CTA Gallery tham khảo giữ khu vực CTA sạch không nhiễu hạt; MotionSites tham khảo parallax đa lớp. | Uiverse: **MIT**; CTA Gallery: tham khảo hình ảnh; MotionSites: trả phí thương mại | Không lấy code thương mại từ MotionSites; giữ vùng H1 & CTA hoàn toàn thoáng theo chuẩn CTA Gallery. |

---

## 2. Nguyên tắc kỹ thuật & Hiệu năng (Ponytail + Quality Gate)

1. **Zero thêm dependency:** Toàn bộ chuyển động xây dựng bằng CSS keyframes (`transform`, `opacity`), SVG nhẹ và `requestAnimationFrame` tự dừng khi về cân bằng — giữ First Load JS gần như giữ nguyên.
2. **Bảo vệ tương phản & khả năng đọc:** Các ngôi sao, quỹ đạo và parallax tập trung quanh vùng Passport bên phải và mép trống, **tuyệt đối không đặt dày sau headline, mô tả hoặc nút CTA**.
3. **Tạm dừng thông minh:** Dùng `IntersectionObserver` + sự kiện `visibilitychange` để tạm dừng toàn bộ CSS/JS animation khi Hero ra khỏi viewport hoặc người dùng chuyển tab.
4. **Hỗ trợ thiết bị yếu & Accessibility:** Tôn trọng `@media (prefers-reduced-motion: reduce)`, đồng thời tắt mouse-follow tilt & parallax trên màn hình cảm ứng (`(pointer: coarse)`).
