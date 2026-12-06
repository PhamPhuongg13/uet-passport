# Nghiên cứu nội dung — UET Passport

Ngày đối chiếu: 06/12/2026. Đây là phần nghiên cứu cho sản phẩm **demo Teamwork SGUET S15**, không phải tài liệu tuyển sinh do nhà trường ban hành.

## Nguồn và mức xác minh

| Nội dung | Nguồn | Cách dùng |
|---|---|---|
| 20 mã xét tuyển và tên ngành năm 2026 | [Thông báo ngưỡng đầu vào UET 2026](https://uet.vnu.edu.vn/nguong-bao-dam-chat-luong-dau-vao-va-quy-doi-diem-trong-xet-tuyen-dai-hoc-chinh-quy-nam-2026/) | Đối chiếu toàn bộ 20 cặp mã/tên trong `src/data/majors.ts`. |
| Các tên chương trình có ghi trong ngoặc | [Danh sách ngành UET 2026](https://fepn.uet.vnu.edu.vn/tuyen-sinh/cac-nganh-tuyen-sinh-dai-hoc-2026-tai-truong-dai-hoc-cong-nghe-thuoc-danh-muc-cac-nganh-dao-tao-duoc-ap-dung-chinh-sach-.html?categoryId=101747702) | Phân biệt tên ngành và tên chương trình, đặc biệt CN7, CN19, CN20, CN21. |
| Đổi tên/mã ngành trong mùa tuyển sinh | [Thông báo điều chỉnh UET 2026](https://uet.vnu.edu.vn/dieu-chinh-cap-nhat-thong-tin-tuyen-sinh-dai-hoc-2026/) | Dùng tên mới cho CN5, CN6, CN9, CN19; không lấy danh mục cũ làm nguồn hiện hành. |
| Nơi tra cứu chương trình | [Danh mục chương trình đào tạo UET](https://uet.vnu.edu.vn/chuong-trinh-dao-tao/) | Liên kết trên thẻ kết quả. Cần kiểm tra khóa tuyển sinh và phiên bản trước khi trích học phần cụ thể. |
| Ví dụ CTĐT chi tiết | [Kỹ thuật Robot](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-ky-thuat-robot-8/), [Kỹ thuật hàng không vũ trụ thuộc Kỹ thuật không gian](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-ky-thuat-hang-khong-vu-tru-nganh-ky-thuat-khong-gian/), [Công nghệ nông nghiệp](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-cong-nghe-nong-nghiep-9/) | Kiểm tra ranh giới các nhóm và dùng mô tả ở mức khái quát. |
| Quiz tham khảo | [Waterloo Engineering Compatibility Quiz](https://uwaterloo.ca/engineering/future-students/engineering-program-compatibility-quiz), [Marquette Choose Your Major Quiz](https://www.marquette.edu/academics/majors/choose-your-major/) | Waterloo dùng 14 câu, khoảng 5 phút, gợi ý tìm hiểu sâu 3–5 chương trình. Marquette cho thấy hình thức quiz khám phá ngành. Không sao chép câu hỏi hoặc kết luận về “bản chất bẩm sinh”. |
| Cơ sở khám phá sở thích | [O*NET Interest Profiler](https://www.onetcenter.org/IP.html), [O*NET manual](https://www.onetcenter.org/dl_files/IP_Manual.pdf) | Gợi ý hỏi về hoạt động ưa thích và xem kết quả là điểm khởi đầu. Quiz này **không phải** O*NET, không đo RIASEC và chưa được kiểm định tâm lý. |

Ảnh danh sách ngành được nhắc trong brief không có bản đính kèm truy cập được ở workspace hiện tại. Danh sách dạng chữ trong brief được đối chiếu với trang chính thức 2026 ở trên. Ảnh thiết kế tham chiếu cũng không có bản đính kèm được chỉ định rõ trong turn này; phong cách được triển khai theo mô tả brand bằng chữ.

Logo gốc tải từ [file PNG TVHT người dùng cung cấp](https://drive.google.com/file/d/11aky6jCHs7Hl_jav_N3mXfFz_1trMDxm/view). `public/tvht-logo.png` giữ nguyên byte gốc (SHA-256 `64732733b8db092e1169743516c1bb626c49490a80042d65e75886952a082f0a`). Bản `tvht-logo-strip.png` chỉ bỏ khoảng trống trong suốt rất lớn xung quanh dải logo, giữ nguyên màu, thứ tự và tỷ lệ các biểu trưng.

## 21 ngành đào tạo và 20 mã tuyển sinh 2026

[Danh mục đào tạo UET](https://uet.vnu.edu.vn/dao-tao/) liệt kê **21 ngành đào tạo** ở bậc đại học. Ngành thứ 21 ngoài 20 mã tuyển sinh ở bảng 2026 là **An toàn thông tin**, có [chương trình đào tạo riêng](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-an-toan-thong-tin-2/) thuộc Khoa Công nghệ Thông tin. [Bảng tuyển sinh UET 2026](https://uet.vnu.edu.vn/nguong-bao-dam-chat-luong-dau-vao-va-quy-doi-diem-trong-xet-tuyen-dai-hoc-chinh-quy-nam-2026/) không liệt kê mã xét tuyển cho An toàn thông tin. `ATTT` trong mã nguồn chỉ là **định danh nội bộ**, không hiển thị như mã tuyển sinh chính thức. CN21 là mã của Công nghệ sinh học, không phải bằng chứng có 21 mã tuyển sinh năm 2026.

Trang khám phá dùng khoa/viện phụ trách làm bộ lọc, độc lập với nhóm sở thích dùng chấm điểm. Tên tám đơn vị tham chiếu [cơ cấu UET](https://uet.vnu.edu.vn/); một số đối chiếu trực tiếp từ chương trình: [An toàn thông tin](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-an-toan-thong-tin-2/), [Khoa học dữ liệu](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-khoa-hoc-va-ky-thuat-du-lieu-nganh-khoa-hoc-du-lieu-5/), [Mạng máy tính](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-mang-may-tinh-va-truyen-thong-du-lieu-20/), [Robot](https://uet.vnu.edu.vn/chuong-trinh-dao-tao-nganh-ky-thuat-robot-8/), [Kỹ thuật máy tính](https://fet.uet.vnu.edu.vn/2026/01/01/chuong-trinh-dao-tao-nganh-ky-thuat-may-tinh-ap-dung-tu-khoa-qh-2025-tro-di/).

Tham chiếu thẩm mỹ: [SerenMind trên Dribbble](https://dribbble.com/shots/25752726-SerenMind-Mental-Health-App). Lấy đường viền dày, bóng lệch và nhịp trình bày giàu tương phản; giữ màu xanh UET và hình tượng hộ chiếu, không sao chép bố cục.

## Phân nhóm phục vụ quiz

Nhóm là **cấu trúc biên tập để dẫn đường**, không phải phân loại hành chính của UET:

| Nhóm | Mã |
|---|---|
| Phần mềm & khoa học máy tính | CN1, CN8, CN14 |
| AI & dữ liệu | CN12, CN20 |
| Điện tử & kết nối | CN2, CN9, CN15, An toàn thông tin (không có mã 2026) |
| Robot & tự động hóa | CN6, CN11, CN17 |
| Cơ học, công trình & không gian | CN4, CN5, CN7 |
| Vật lý, vật liệu & năng lượng | CN3, CN13, CN19 |
| Sinh học & nông nghiệp | CN10, CN21 |
| Thiết kế công nghiệp & đồ họa | CN18 |

Một ngành có thể giao thoa nhiều nhóm. Chọn một nhóm chính nhằm giữ quiz ngắn, sau đó người dùng vẫn duyệt được toàn bộ 21 ngành đào tạo. Tám câu hỏi chung cho mỗi nhóm đúng bốn cơ hội xuất hiện. Hai câu rẽ nhánh phân biệt ngành trong nhóm đứng đầu.

## Ranh giới nội dung

- Tên và mã ngành có nguồn UET 2026. Mô tả ngắn trong sản phẩm là **diễn giải biên tập về lĩnh vực**, không phải bản tóm tắt được UET phê duyệt.
- Chưa xác minh toàn bộ học phần, chuẩn đầu ra, học phí, chỉ tiêu, nghề nghiệp hoặc URL CTĐT phiên bản 2026 riêng cho 20 ngành tuyển sinh và An toàn thông tin. Vì vậy sản phẩm không công bố những chi tiết ấy. Liên kết CTĐT dẫn tới danh mục chính thức để người đọc chọn phiên bản phù hợp.
- Khả năng phân biệt sở thích và độ tin cậy của thuật toán chưa được kiểm định với học sinh THPT. Không dùng kết quả làm quyết định hướng nghiệp.
