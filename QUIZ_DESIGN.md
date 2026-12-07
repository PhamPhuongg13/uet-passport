# QUIZ_DESIGN — Thiết kế Bộ câu hỏi & Thuật toán chấm điểm

## 1. Cấu trúc bộ câu hỏi (10 câu: 8 chung + 2 phân nhánh)

- **Phần 1 — 8 câu hỏi chung (`q1` đến `q8`)**: Tình huống gần gũi với học sinh THPT, không yêu cầu kiến thức lập trình hay kỹ thuật chuyên sâu, không dùng MBTI, không thiên lệch CNTT/AI. Mỗi câu có 4 phương án tình huống phủ đều 8 Khoa/Viện + 1 phương án *"Mình chưa chắc / Chưa xác định"* (`isUnsure: true`).
- **Phần 2 — 2 câu hỏi phân nhánh (`q9`, `q10`)**: Được chọn tất định từ kết quả 8 câu chung (`q1..q8`):
  - **Câu 9**: Phân nhánh đào sâu vào Khoa/Viện dẫn đầu #1 (ví dụ: phân biệt 4 ngành của Khoa CNTT gồm `CN1`, `CN8`, `CN14`, `CN15`; hoặc phân biệt 2 ngành của Viện Trí tuệ nhân tạo gồm `CN12`, `CN20`; hoặc tách rõ 3 ngành của Khoa Điện tử – Viễn thông, Khoa Cơ học KT & Tự động hóa, Khoa Vật lý KT & Nano, v.v.).
  - **Câu 10**: Phân nhánh cho Khoa/Viện đứng #2 (hoặc `general-explorer` nếu chưa có tín hiệu thứ hai rõ ràng).

---

## 2. Thuật toán chấm điểm & Chuẩn hóa (`src/lib/scoring.ts`)

1. **Chuẩn hóa theo Khoa/Viện**:
   $$\text{clusterNorm}(c) = \frac{\text{rawScore}(c)}{\text{maxAchievableScore}(c)}$$
   Loại bỏ hoàn toàn thiên lệch do số lần xuất hiện hay số ngành trong mỗi Khoa/Viện khác nhau (ví dụ Khoa CNTT có 5 ngành vs Viện AI có 1 ngành).
2. **Phát hiện trạng thái chưa rõ ràng (`low` confidence)**: Khi chọn *"Chưa xác định"* `>= 6/10` câu, tổng tín hiệu thô `<= 3`, hoặc trả lời `< 5` câu → kích hoạt chế độ **Hộ chiếu Khám phá Mở** với 3 ngành khởi đầu ở 3 Khoa khác nhau (`CN1`, `CN17`, `CN18`).
3. **Chấm điểm từng ngành trong 20 ngành**:
   $$\text{score}(m) = 5.0 \times \text{clusterNorm}(\text{primary}(m)) + 1.8 \times \text{clusterNorm}(\text{secondary}(m)) + 4.5 \times \text{directMajorNorm}(m) + \text{branchDirectBonus}(m)$$
4. **Hòa điểm & Chọn Top 3**: Xếp hạng tất định (không dùng ngẫu nhiên), phát hiện hòa điểm sát nút (`isCloseTie` khi chênh lệch `<= 0.06`), giới hạn tối đa 2 ngành từ cùng một Khoa/Viện trong Top 3 để giữ góc nhìn đa dạng.
5. **Không dùng % giả tạo**: Gắn nhãn `Gợi ý ưu tiên #1`, `Gợi ý khám phá #2`, `Gợi ý mở rộng #3` và giải thích dựa trực tiếp trên các lựa chọn tình huống của người dùng.
