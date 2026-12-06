# Thiết kế quiz và cách chấm điểm

## Hành trình

**10 câu, khoảng 4 phút**: 8 câu chung cân bằng 8 nhóm sở thích và 2 câu rẽ nhánh theo nhóm đang dẫn đầu. Mỗi câu có một lựa chọn “Mình chưa xác định”. Có thể quay lại, đổi câu trả lời; nếu đổi nhóm dẫn đầu, câu rẽ nhánh cũ được xóa để không lẫn bằng chứng.

Câu hỏi hỏi về hoạt động, dự án mơ ước, cách bắt đầu giải quyết việc thật. Không có đúng/sai, không hỏi giới tính, MBTI, kỹ năng lập trình hay thành tích môn học.

## Thuật toán (trong `src/lib/quiz.ts`)

1. Mỗi lựa chọn chung cộng 1 cho nhóm của nó. Mỗi nhóm xuất hiện đúng 4 lần trong các phương án chung. Điểm nhóm = số lần chọn nhóm / số lần nhóm được đưa ra (4). Lựa chọn chưa xác định cộng 0.
2. Chọn nhóm dẫn đầu theo điểm chuẩn hóa. Hòa điểm được giải quyết ổn định theo thứ tự nhóm trong dữ liệu, đồng thời kết quả được đánh dấu **sở thích còn rộng**. Không suy diễn rằng nhóm thắng là “phù hợp nhất”.
3. Hai câu rẽ nhánh chỉ trong nhóm đang dẫn đầu. Một câu trả lời cho ngành cộng thêm 0,35 vào điểm xếp ngành. Điểm ngành = điểm nhóm + 0,35 × số câu rẽ nhánh chọn ngành ấy. Nếu hòa, giữ thứ tự mã trong dữ liệu. Đây là **điểm sắp xếp nội bộ**, không hiển thị như phần trăm phù hợp.
4. Lấy tối đa ba ngành có điểm dương. Nếu thiếu ba ngành, bổ sung ví dụ từ các nhóm khác nhau (CN1, CN5, CN21, CN9, CN18) để mời khám phá rộng hơn; các ví dụ này được giải thích là hướng mở rộng, không gán là sở thích đã thể hiện. Giải thích ưu tiên chính lựa chọn rẽ nhánh; nếu không có, nêu lựa chọn chung tương ứng.
5. Nếu chọn “chưa xác định” cả tám câu chung: trả về CN1, CN5, CN21 như ba **ví dụ mở đầu đa dạng**, không gắn nhãn cá nhân hóa; không hiển thị dấu mộc nhóm. Khi dưới ba câu có tín hiệu hoặc chênh điểm hai nhóm cao nhất dưới 0,125, hiển thị thông báo sở thích còn rộng.

Link chia sẻ chỉ chứa ba mã ngành và tên dấu mộc. Không chứa câu trả lời, dữ liệu cá nhân hay điểm. Trang mở từ link dùng lý do chung, không giả vờ biết lựa chọn của người nhận. Tham số được kiểm tra theo danh mục mã hợp lệ.

## Giới hạn

Đây là hướng khám phá dựa trên sở thích tự báo cáo trong một phiên làm quiz. Không có dữ liệu chuẩn hóa, nghiên cứu độ tin cậy hay độ chính xác dự đoán; các nhóm ngành giao thoa, và thứ tự ba ngành không chứng minh năng lực hoặc khả năng trúng tuyển. Người dùng nên xem CTĐT, thông tin tuyển sinh hiện hành và trao đổi với người tư vấn.

## Bổ sung danh mục đào tạo

Quiz cho phép An toàn thông tin xuất hiện ở nhóm kết nối khi người dùng chọn hướng bảo vệ hệ thống ở hai câu rẽ nhánh. Đây là ngành thứ 21 trong danh mục đào tạo UET, nhưng không có mã tuyển sinh trong bảng 2026. `ATTT` chỉ là định danh nội bộ để xử lý kết quả và liên kết chia sẻ; giao diện ghi rõ trạng thái này.
