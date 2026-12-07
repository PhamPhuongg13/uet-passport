import type { ClusterId, QuizQuestion } from "../types/quiz.ts";

export const CORE_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    phase: "core",
    prompt:
      "Trường THPT của bạn tổ chức Ngày hội Khoa học – Công nghệ. Nếu được chọn ý tưởng cho gian hàng của lớp, bạn hào hứng nhất với hoạt động nào?",
    subtitle: "Không có lựa chọn đúng hay sai, hãy chọn điều khiến bạn muốn thử nhất.",
    options: [
      {
        id: "q1-a",
        label: "Làm ứng dụng hoặc trang web cho học sinh toàn trường",
        detail:
          "Giúp mọi người xem bản đồ sự kiện, ghép đội thi và bình chọn trực tuyến thật mượt mà.",
        reasonSnippet:
          "hứng thú với việc tạo ra ứng dụng và sản phẩm số phục vụ nhiều người",
        clusterWeights: { fit: 2, iai: 1 },
        majorWeights: { CN1: 1.5, CN14: 1 },
      },
      {
        id: "q1-b",
        label: "Lắp ráp xe tự hành hoặc cánh tay máy mini",
        detail:
          "Gắn cảm biến để mô hình tự tránh vật cản, nhặt đồ vật và di chuyển chính xác.",
        reasonSnippet:
          "thích tự tay lắp ráp thiết bị có cảm biến và chuyển động thông minh",
        clusterWeights: { fet: 2, fema: 1.5 },
        majorWeights: { CN17: 1.5, CN6: 1, CN11: 1, CN2: 1 },
      },
      {
        id: "q1-c",
        label: "Dựng mô hình điện mặt trời hoặc máy bay thử lực gió",
        detail:
          "Thử tìm góc đón nắng tốt nhất cho tấm pin hoặc quan sát cách cánh máy bay giữ thăng bằng.",
        reasonSnippet:
          "bị thu hút bởi năng lượng sạch, lực bay và các nguyên lý vật lý thực tế",
        clusterWeights: { fepn: 2, sae: 1.5 },
        majorWeights: { CN13: 1.5, CN7: 1.5, CN3: 1 },
      },
      {
        id: "q1-d",
        label: "Thiết kế vườn cây thông minh hoặc góc trưng bày sáng tạo",
        detail:
          "Làm hệ thống tự theo dõi độ ẩm – dinh dưỡng cho cây, hoặc thiết kế không gian thật bắt mắt.",
        reasonSnippet:
          "quan tâm đến công nghệ gắn với sinh học, nông nghiệp hoặc thiết kế sáng tạo",
        clusterWeights: { fat: 2, fcte: 1.5 },
        majorWeights: { CN10: 1.5, CN21: 1, CN18: 1.5 },
      },
      {
        id: "q1-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail:
          "Mình thấy các ý tưởng đều thú vị như nhau nên muốn xem tiếp các câu sau.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q2",
    phase: "core",
    prompt:
      "Khi cầm trên tay một thiết bị công nghệ mới, câu hỏi đầu tiên thường bật ra trong đầu bạn là gì?",
    subtitle: "Chọn câu hỏi gần với sự tò mò tự nhiên của bạn nhất.",
    options: [
      {
        id: "q2-a",
        label: '"Làm sao máy hiểu được giọng nói và thói quen của mình?"',
        detail:
          "Tò mò cách thiết bị nhận diện khuôn mặt, dịch ngôn ngữ hay gợi ý đúng thứ mình cần.",
        reasonSnippet:
          "tò mò cách trí tuệ nhân tạo học từ dữ liệu, nhận diện và suy luận",
        clusterWeights: { iai: 2, fit: 1.5 },
        majorWeights: { CN12: 2, CN20: 1.5, CN8: 1 },
      },
      {
        id: "q2-b",
        label: '"Bên trong con chip và bo mạch kia hoạt động thế nào?"',
        detail:
          "Muốn biết tín hiệu điện chạy ra sao và các vật liệu siêu nhỏ giúp máy xử lý nhanh thế nào.",
        reasonSnippet:
          "muốn khám phá bo mạch, phần cứng và vật liệu chế tạo chip bên trong thiết bị",
        clusterWeights: { fet: 2, fepn: 1.5 },
        majorWeights: { CN2: 1.5, CN9: 1.5, CN19: 1.5, CN3: 1 },
      },
      {
        id: "q2-c",
        label: '"Khung máy này chịu lực và giữ cân bằng bằng cách nào?"',
        detail:
          "Để ý cách thân vỏ, khớp nối hay cánh thiết bị chịu được va đập và gió mạnh.",
        reasonSnippet:
          "chú ý đến độ bền kết cấu, cơ học chuyển động và sự ổn định khi vận hành",
        clusterWeights: { fema: 2, sae: 1.5 },
        majorWeights: { CN4: 1.5, CN6: 1, CN7: 1.5 },
      },
      {
        id: "q2-d",
        label: '"Vì sao thiết kế này nhìn đẹp và có ích cho đời sống vậy?"',
        detail:
          "Chú ý đến hình dáng, màu sắc, cảm giác cầm nắm hoặc tác động tốt tới sức khỏe con người.",
        reasonSnippet:
          "nhạy bén với thẩm mỹ tạo hình sản phẩm, công trình và giá trị đời sống",
        clusterWeights: { fcte: 2, fat: 1 },
        majorWeights: { CN18: 2, CN5: 1, CN21: 1, CN10: 1 },
      },
      {
        id: "q2-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail:
          "Mình thường quan sát tổng thể chứ chưa hay để ý riêng một điểm nào.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q3",
    phase: "core",
    prompt:
      "Nếu được góp sức vào một dự án cải thiện thành phố nơi bạn sống trong 5 năm tới, bạn muốn tham gia mảng nào?",
    subtitle: "Hãy chọn vấn đề khiến bạn thấy việc mình làm thật sự có ý nghĩa.",
    options: [
      {
        id: "q3-a",
        label: "Số hóa thủ tục công và bảo vệ an toàn dữ liệu người dân",
        detail:
          "Giúp mọi người tra cứu thông tin nhanh gọn và giữ kết nối mạng luôn an toàn, thông suốt.",
        reasonSnippet:
          "quan tâm tới hệ thống thông tin số, kết nối mạng và bảo mật dữ liệu",
        clusterWeights: { fit: 2, fet: 1 },
        majorWeights: { CN14: 1.5, CN15: 2, CN1: 1 },
      },
      {
        id: "q3-b",
        label: "Xây công trình xanh, thiết bị bay quan sát và dùng điện sạch",
        detail:
          "Phát triển cầu đường bền vững, thiết bị bay theo dõi môi trường và lưới điện mặt trời.",
        reasonSnippet:
          "hướng tới công trình xây dựng bền vững, giám sát không gian và năng lượng sạch",
        clusterWeights: { fcte: 1.5, sae: 1.5, fepn: 1.5 },
        majorWeights: { CN5: 2, CN13: 1.5, CN7: 1.5 },
      },
      {
        id: "q3-c",
        label: "Nâng cao chất lượng thực phẩm sạch và chăm sóc sức khỏe",
        detail:
          "Ứng dụng công nghệ sinh học, nông nghiệp hiện đại và phân tích dữ liệu dự báo dịch bệnh.",
        reasonSnippet:
          "mong muốn đưa công nghệ vào nông nghiệp sạch, sinh học và sức khỏe cộng đồng",
        clusterWeights: { fat: 2, iai: 1 },
        majorWeights: { CN21: 1.5, CN10: 1.5, CN20: 1, CN12: 1 },
      },
      {
        id: "q3-d",
        label: "Tự động hóa giao thông và thiết kế lại không gian đô thị",
        detail:
          "Kết hợp hệ thống điều khiển tự động – robot với thiết kế tiện nghi, thân thiện cho mọi người.",
        reasonSnippet:
          "muốn kết hợp tự động hóa thông minh với thiết kế không gian đô thị hiện đại",
        clusterWeights: { fema: 2, fcte: 1.5 },
        majorWeights: { CN11: 1.5, CN18: 1.5, CN17: 1 },
      },
      {
        id: "q3-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình thấy mảng nào cũng quan trọng và cần tìm hiểu thêm.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q4",
    phase: "core",
    prompt:
      "Hãy thử tưởng tượng một buổi thực hành đại học khiến bạn quên cả thời gian. Không gian nào hợp với bạn nhất?",
    subtitle: "Mỗi lĩnh vực công nghệ có một môi trường học tập và làm việc rất riêng.",
    options: [
      {
        id: "q4-a",
        label: "Phòng làm dự án phần mềm, thuật toán và trí tuệ nhân tạo",
        detail:
          "Cùng bạn bè thiết kế ứng dụng, thử nghiệm cách giải bài toán mới hoặc dạy máy học thông minh.",
        reasonSnippet:
          "thấy hứng khởi với môi trường phát triển phần mềm, thuật toán và AI",
        clusterWeights: { fit: 2, iai: 1.5 },
        majorWeights: { CN1: 1, CN8: 1.5, CN12: 1.5 },
      },
      {
        id: "q4-b",
        label: "Phòng thực hành mạch điện tử, robot và hệ thống tự động",
        detail:
          "Đo kiểm tín hiệu điện, lắp mạch điều khiển và tinh chỉnh từng chuyển động của robot.",
        reasonSnippet:
          "thích không khí phòng thực hành phần cứng, điện tử, robot và tự động hóa",
        clusterWeights: { fet: 2, fema: 1.5 },
        majorWeights: { CN2: 1.5, CN9: 1.5, CN6: 1.5, CN17: 1.5, CN11: 1 },
      },
      {
        id: "q4-c",
        label: "Phòng thí nghiệm vật liệu siêu nhỏ, quang học hoặc sinh học",
        detail:
          "Quan sát vật liệu dưới kính hiển vi, thử nghiệm pin mặt trời hay nghiên cứu tế bào sinh học.",
        reasonSnippet:
          "hợp với nghiên cứu chuyên sâu trong phòng thí nghiệm vật lý – vật liệu hoặc sinh học",
        clusterWeights: { fepn: 2, fat: 1.5 },
        majorWeights: { CN3: 1.5, CN19: 1.5, CN13: 1, CN21: 1.5 },
      },
      {
        id: "q4-d",
        label: "Xưởng thiết kế 3D, mô hình hàng không hoặc khảo sát công trình",
        detail:
          "Vừa dựng mô hình trực quan trên máy tính, vừa đo đạc thử nghiệm thiết bị bay hoặc công trình.",
        reasonSnippet:
          "thích kết hợp dựng hình 3D với thiết bị bay, cơ học hoặc công trình thực tế",
        clusterWeights: { fcte: 2, sae: 1.5, fema: 1 },
        majorWeights: { CN5: 1.5, CN4: 1.5, CN7: 1.5, CN18: 1.5 },
      },
      {
        id: "q4-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình chưa có dịp thử nhiều nên chưa hình dung rõ không gian nào hợp nhất.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q5",
    phase: "core",
    prompt:
      "Cuối tuần này bạn có đủ dụng cụ và một người hướng dẫn nhiệt tình. Bạn muốn thử tự tay làm món gì nhất?",
    subtitle: "Chọn dự án cuối tuần khiến bạn thấy hào hứng khi bắt tay vào làm.",
    options: [
      {
        id: "q5-a",
        label: "Trợ lý học tập biết tóm tắt bài và gợi ý lịch ôn thi",
        detail:
          "Tự động tổng hợp ghi chú, thống kê phần kiến thức hay nhầm và đề xuất cách ôn phù hợp.",
        reasonSnippet:
          "thích tạo công cụ AI phân tích dữ liệu và hỗ trợ học tập thông minh",
        clusterWeights: { iai: 2, fit: 1.5 },
        majorWeights: { CN12: 2, CN20: 1.5, CN1: 1 },
      },
      {
        id: "q5-b",
        label: "Một chiếc máy bay không người lái nhỏ hoặc hệ thống tự động",
        detail:
          "Tự cân chỉnh cánh bay ổn định hoặc làm hệ thống cảm biến tự bật tắt đèn, tưới cây.",
        reasonSnippet:
          "hào hứng lắp ráp thiết bị bay hoặc hệ thống tự động hóa ngoài đời thực",
        clusterWeights: { sae: 2, fema: 1.5, fet: 1 },
        majorWeights: { CN7: 2, CN17: 1.5, CN11: 1.5, CN6: 1 },
      },
      {
        id: "q5-c",
        label: "Thiết bị đo môi trường gửi dữ liệu an toàn qua Wi-Fi",
        detail:
          "Lắp cảm biến đo nhiệt độ – không khí báo về điện thoại và bảo vệ đường truyền mạng.",
        reasonSnippet:
          "muốn tự làm thiết bị phần cứng nhỏ gọn kết nối mạng truyền dữ liệu an toàn",
        clusterWeights: { fet: 2, fit: 1.5 },
        majorWeights: { CN15: 2, CN2: 1.5, CN9: 1 },
      },
      {
        id: "q5-d",
        label: "Mẫu đồ dùng tối giản từ bản vẽ tay đến in 3D hoàn chỉnh",
        detail:
          "Tự phác thảo dáng sản phẩm sao cho đẹp mắt – dễ cầm, chọn vật liệu bền nhẹ rồi in mẫu thật.",
        reasonSnippet:
          "thích quá trình tạo hình sản phẩm từ bản phác thảo thẩm mỹ đến vật liệu thật",
        clusterWeights: { fcte: 2, fepn: 1.5 },
        majorWeights: { CN18: 2, CN19: 1, CN3: 1 },
      },
      {
        id: "q5-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình thấy dự án nào cũng đáng thử và chưa nghiêng hẳn về món nào.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q6",
    phase: "core",
    prompt:
      "Một thiết bị bay giao hàng tự động bất ngờ gặp sự cố khi bay thử. Theo phản xạ, bạn muốn kiểm tra phần nào trước?",
    subtitle:
      "Cách bạn tìm nguyên nhân thường phản ánh rất rõ thói quen tư duy của bạn.",
    options: [
      {
        id: "q6-a",
        label: "Kiểm tra dữ liệu hành trình và phần mềm nhận diện đường bay",
        detail:
          "Xem lại nhật ký số liệu để biết thuật toán đã tính nhầm hay nhìn sai vật cản ở bước nào.",
        reasonSnippet:
          "có thói quen truy tìm nguyên nhân qua dữ liệu, logic và thuật toán thông minh",
        clusterWeights: { iai: 2, fit: 1.5 },
        majorWeights: { CN12: 1.5, CN8: 1.5, CN20: 1.5 },
      },
      {
        id: "q6-b",
        label: "Kiểm tra sóng điều khiển, mạch điện và động cơ",
        detail:
          "Xem tín hiệu kết nối từ xa có bị nhiễu không, mạch điện tử hay bộ điều khiển có lệch nhịp.",
        reasonSnippet:
          "tập trung kiểm tra tín hiệu truyền thông, mạch điện và độ chính xác điều khiển",
        clusterWeights: { fet: 2, fema: 1.5 },
        majorWeights: { CN9: 1.5, CN15: 1, CN11: 1.5, CN6: 1 },
      },
      {
        id: "q6-c",
        label: "Kiểm tra khung cánh, sức gió, vật liệu vỏ và pin năng lượng",
        detail:
          "Đánh giá lại lực nâng khi gặp gió mạnh, độ bền của vật liệu hay lượng điện từ pin.",
        reasonSnippet:
          "ưu tiên kiểm tra lực bay, độ bền cơ học – vật liệu và nguồn năng lượng",
        clusterWeights: { sae: 2, fepn: 1.5, fema: 1 },
        majorWeights: { CN7: 2, CN4: 1.5, CN13: 1.5, CN19: 1 },
      },
      {
        id: "q6-d",
        label: "Xem lại quy trình giao hàng thực tế và hộp đựng hàng hóa",
        detail:
          "Kiểm tra cách người nhận tương tác và thiết kế hộp bảo quản (nhất là nông sản, mẫu y tế) cho hợp lý.",
        reasonSnippet:
          "nhìn vấn đề từ quy trình sử dụng thực tế, thiết kế sản phẩm và ứng dụng đời sống",
        clusterWeights: { fat: 1.5, fit: 1, fcte: 1.5 },
        majorWeights: { CN14: 1.5, CN18: 1.5, CN10: 1.5, CN21: 1 },
      },
      {
        id: "q6-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình cần quan sát thêm thông tin trước khi khoanh vùng nguyên nhân.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q7",
    phase: "core",
    prompt:
      "Lướt qua một trang tin khoa học – công nghệ, tiêu đề bài viết nào khiến bạn muốn bấm vào đọc ngay?",
    subtitle: "Chủ đề bạn tự nhiên quan tâm thường gợi ý mảng học bạn dễ gắn bó lâu dài.",
    options: [
      {
        id: "q7-a",
        label: '"Công nghệ sinh học và nông trại số bảo vệ sự sống ra sao?"',
        detail:
          "Chuyện nghiên cứu gen giúp phát hiện bệnh sớm hay dùng cảm biến chăm sóc cây trồng sạch.",
        reasonSnippet:
          "bị thu hút bởi ứng dụng công nghệ vào sinh học, y sinh và nông nghiệp sạch",
        clusterWeights: { fat: 2, fepn: 1 },
        majorWeights: { CN21: 2, CN10: 2 },
      },
      {
        id: "q7-b",
        label: '"Cuộc đua chế tạo chip bán dẫn, cảm biến ánh sáng và pin mới"',
        detail:
          "Cách các kỹ sư tạo ra vật liệu siêu nhỏ giúp chip nhanh hơn và năng lượng sạch bền hơn.",
        reasonSnippet:
          "quan tâm đến công nghệ bán dẫn, vật liệu mới, quang học và năng lượng xanh",
        clusterWeights: { fepn: 2, fet: 1 },
        majorWeights: { CN19: 2, CN3: 2, CN13: 1.5, CN9: 1 },
      },
      {
        id: "q7-c",
        label: '"Bên trong nhà máy robot tự vận hành và trạm vệ tinh bay"',
        detail:
          "Sự phối hợp chính xác giữa cơ khí, tự động hóa, robot và công nghệ hàng không vũ trụ.",
        reasonSnippet:
          "say mê thế giới robot tự hành, nhà máy tự động và công nghệ hàng không vũ trụ",
        clusterWeights: { fema: 1.5, fet: 1.5, sae: 2 },
        majorWeights: { CN17: 1.5, CN11: 1.5, CN6: 1.5, CN7: 2 },
      },
      {
        id: "q7-d",
        label: '"Bí mật giúp các ứng dụng triệu người dùng luôn mượt và an toàn"',
        detail:
          "Cách tổ chức hệ thống mạng, phân tích dữ liệu lớn và đưa trí tuệ nhân tạo vào phần mềm.",
        reasonSnippet:
          "muốn tìm hiểu cách các nền tảng phần mềm lớn vận hành, bảo mật và tích hợp AI",
        clusterWeights: { fit: 2, iai: 1.5 },
        majorWeights: { CN1: 1.5, CN15: 1.5, CN12: 1 },
      },
      {
        id: "q7-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình chưa thấy chủ đề nào nổi bật hẳn so với các chủ đề còn lại.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  {
    id: "q8",
    phase: "core",
    prompt:
      "Sau nhiều tuần làm một dự án cùng nhóm, thành quả nào khiến bạn thấy tự hào nhất?",
    subtitle: "Lựa chọn này giúp bài trắc nghiệm gợi mở thêm 2 câu hỏi phù hợp nhất với bạn.",
    options: [
      {
        id: "q8-a",
        label: "Sản phẩm đẹp mắt, gọn gàng và ai dùng lần đầu cũng thấy dễ chịu",
        detail:
          "Từ hình thức bên ngoài đến cách sắp xếp giao diện đều hài hòa giữa thẩm mỹ và tiện ích.",
        reasonSnippet:
          "đề cao trải nghiệm người dùng, thẩm mỹ trực quan và sự chỉn chu của sản phẩm",
        clusterWeights: { fcte: 2, fit: 1 },
        majorWeights: { CN18: 2, CN1: 1, CN14: 1 },
      },
      {
        id: "q8-b",
        label: "Tìm ra quy luật thú vị từ số liệu hoặc giúp máy dự đoán chính xác",
        detail:
          "Cảm giác hào hứng khi thuật toán, mô hình AI hay phép đo khoa học giải đúng bài toán khó.",
        reasonSnippet:
          "tìm thấy niềm vui khi phân tích số liệu, huấn luyện AI và giải bài toán hóc búa",
        clusterWeights: { iai: 2, fit: 1, fepn: 1 },
        majorWeights: { CN20: 1.5, CN12: 2, CN8: 1, CN3: 1.5 },
      },
      {
        id: "q8-c",
        label: "Một cỗ máy, công trình hay thiết bị bay chạy thử trơn tru ngoài đời thật",
        detail:
          "Nhìn kết cấu mình tính toán, cơ cấu máy hay robot tự hành hoạt động ổn định trước mọi người.",
        reasonSnippet:
          "muốn thấy sản phẩm vật lý, công trình, robot hoặc thiết bị bay chạy thật thành công",
        clusterWeights: { fema: 2, sae: 1.5, fcte: 1 },
        majorWeights: { CN5: 1.5, CN4: 1.5, CN6: 1.5, CN17: 1, CN7: 1.5 },
      },
      {
        id: "q8-d",
        label: "Giải pháp thiết thực cho môi trường xanh, sức khỏe và cộng đồng",
        detail:
          "Góp phần tạo năng lượng sạch, hỗ trợ mùa màng – sinh học hoặc bảo vệ an toàn thông tin.",
        reasonSnippet:
          "ưu tiên các giải pháp công nghệ mang lại lợi ích cho môi trường, sinh học và cộng đồng",
        clusterWeights: { fat: 2, fepn: 1, fet: 1 },
        majorWeights: { CN10: 1.5, CN21: 1.5, CN13: 1.5, CN15: 1 },
      },
      {
        id: "q8-unsure",
        label: "Mình chưa chắc / Chưa xác định",
        detail: "Mình đang trong giai đoạn khám phá nên chưa đặt nặng tiêu chí nào.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
];

export const BRANCH_QUESTIONS: Record<
  ClusterId | "general-explorer",
  QuizQuestion
> = {
  fit: {
    id: "branch-fit",
    phase: "branch",
    branchCluster: "fit",
    prompt:
      "Nếu làm việc với phần mềm và hệ thống số, bạn thích đảm nhận vai trò nào nhất?",
    subtitle: "Chọn công việc gần với sở thích của bạn nhất.",
    options: [
      {
        id: "bfit-cn1",
        label: "Xây dựng ứng dụng web, di động đến tay người dùng",
        detail:
          "Biến ý tưởng thành phần mềm hoàn chỉnh với nhiều tính năng hữu ích hằng ngày.",
        reasonSnippet:
          "thích trực tiếp tạo ra sản phẩm phần mềm và ứng dụng hoàn chỉnh",
        clusterWeights: { fit: 1 },
        majorWeights: { CN1: 4.5 },
      },
      {
        id: "bfit-cn8",
        label: "Giải bài toán logic khó và tối ưu thuật toán cốt lõi",
        detail:
          "Đào sâu toán học và cách xử lý để chương trình chạy nhanh, thông minh hơn.",
        reasonSnippet:
          "thích chiều sâu toán học, tư duy thuật toán và nền tảng khoa học máy tính",
        clusterWeights: { fit: 1, iai: 0.5 },
        majorWeights: { CN8: 4.5 },
      },
      {
        id: "bfit-cn20",
        label: "Phân tích kho dữ liệu lớn để dự đoán xu hướng",
        detail:
          "Tổng hợp số liệu, vẽ biểu đồ trực quan và tìm ra thông tin giá trị từ dữ liệu thô.",
        reasonSnippet:
          "thích phân tích thống kê, xử lý dữ liệu lớn và dự báo xu hướng",
        clusterWeights: { fit: 1, iai: 0.5 },
        majorWeights: { CN20: 4.5 },
      },
      {
        id: "bfit-cn14",
        label: "Tổ chức hệ thống thông tin và quy trình cho doanh nghiệp",
        detail:
          "Lắng nghe nhu cầu của tổ chức, thiết kế cơ sở dữ liệu và kết nối các bộ phận làm việc ăn ý.",
        reasonSnippet:
          "hứng thú với việc thiết kế hệ thống thông tin và quy trình vận hành cho tổ chức",
        clusterWeights: { fit: 1 },
        majorWeights: { CN14: 4.5 },
      },
      {
        id: "bfit-cn15",
        label: "Vận hành mạng Internet và bảo vệ hệ thống trước tấn công mạng",
        detail:
          "Giữ đường truyền dữ liệu luôn thông suốt, ổn định và ngăn chặn rủi ro rò rỉ thông tin.",
        reasonSnippet:
          "hướng về hạ tầng mạng máy tính, truyền thông dữ liệu và an toàn thông tin",
        clusterWeights: { fit: 1, fet: 0.5 },
        majorWeights: { CN15: 4.5 },
      },
      {
        id: "bfit-unsure",
        label: "Mình chưa chắc / Muốn tìm hiểu thêm các hướng trên",
        detail: "Cả các hướng về phần mềm và dữ liệu đều thú vị với mình.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  iai: {
    id: "branch-iai",
    phase: "branch",
    branchCluster: "iai",
    prompt:
      "Khi nói đến trí tuệ nhân tạo và dữ liệu, điều gì khiến bạn tò mò nhất?",
    subtitle: "Chọn khía cạnh bạn muốn tìm hiểu sâu hơn.",
    options: [
      {
        id: "biai-cn12",
        label: "Dạy máy nhìn hình ảnh, nghe giọng nói và trả lời tự nhiên",
        detail:
          "Khám phá cách tạo ra trợ lý ảo, nhận diện khuôn mặt và các hệ thống AI biết suy luận.",
        reasonSnippet:
          "hào hứng với các mô hình AI có khả năng nhận diện, hiểu ngôn ngữ và suy luận",
        clusterWeights: { iai: 1.2 },
        majorWeights: { CN12: 4.5 },
      },
      {
        id: "biai-cn20",
        label: "Đọc hiểu bảng số liệu lớn và dự báo xu hướng thực tế",
        detail:
          "Dùng toán thống kê và lập trình phân tích dữ liệu cho tài chính, y tế hoặc kinh doanh.",
        reasonSnippet:
          "nghiêng về phân tích thống kê, dữ liệu lớn và hỗ trợ ra quyết định",
        clusterWeights: { iai: 0.5, fit: 1 },
        majorWeights: { CN20: 4.5 },
      },
      {
        id: "biai-cn17",
        label: "Đưa trí thông minh vào điều khiển robot và xe tự hành",
        detail:
          "Kết hợp AI nhận biết xung quanh với phần cứng để robot di chuyển và thao tác thật.",
        reasonSnippet:
          "muốn đưa trí tuệ nhân tạo vào robot và thiết bị tự hành ngoài đời thực",
        clusterWeights: { iai: 0.5, fet: 1 },
        majorWeights: { CN17: 4, CN12: 1 },
      },
      {
        id: "biai-unsure",
        label: "Mình chưa chắc / Muốn xem thêm thông tin cả các hướng này",
        detail: "Mình vẫn đang tìm hiểu sự khác nhau giữa AI, dữ liệu và robot.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  fet: {
    id: "branch-fet",
    phase: "branch",
    branchCluster: "fet",
    prompt:
      "Khi khám phá phần cứng điện tử và kết nối, mảnh ghép nào cuốn hút bạn nhất?",
    subtitle: "Chọn lĩnh vực bạn muốn tự tay thực hành ở đại học.",
    options: [
      {
        id: "bfet-cn2",
        label: "Lập trình cho chip xử lý và thiết bị thông minh quanh nhà",
        detail:
          "Làm cầu nối giữa bo mạch điện tử và phần mềm bên trong thiết bị công nghệ.",
        reasonSnippet:
          "muốn làm việc ở giao điểm giữa phần cứng máy tính và lập trình thiết bị",
        clusterWeights: { fet: 1 },
        majorWeights: { CN2: 4.5 },
      },
      {
        id: "bfet-cn9",
        label: "Thiết kế mạch điện tử, chip bán dẫn và mạng truyền sóng",
        detail:
          "Tìm hiểu cách sóng 5G truyền đi và cách thiết kế các con chip xử lý tín hiệu.",
        reasonSnippet:
          "quan tâm tới mạch điện tử, truyền thông không dây và thiết kế vi mạch",
        clusterWeights: { fet: 1 },
        majorWeights: { CN9: 4.5 },
      },
      {
        id: "bfet-cn17",
        label: "Chế tạo robot biết tự quan sát và di chuyển linh hoạt",
        detail:
          "Phối hợp cơ khí, cảm biến và lập trình thông minh để tạo ra robot hoàn chỉnh.",
        reasonSnippet:
          "muốn chế tạo robot có cảm biến và khả năng di chuyển, tương tác thông minh",
        clusterWeights: { fet: 1, iai: 0.4 },
        majorWeights: { CN17: 4.5 },
      },
      {
        id: "bfet-unsure",
        label: "Mình chưa chắc / Muốn tìm hiểu thêm cả ba hướng",
        detail: "Cả vi mạch, thiết bị thông minh và robot đều gợi sự tò mò với mình.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  fema: {
    id: "branch-fema",
    phase: "branch",
    branchCluster: "fema",
    prompt:
      "Với máy móc và hệ thống tự động, bạn thích tham gia công đoạn nào hơn?",
    subtitle: "Chọn phần việc đúng với cách bạn thích giải quyết vấn đề.",
    options: [
      {
        id: "bfema-cn4",
        label: "Tính toán sức bền và mô phỏng chuyển động trên máy tính",
        detail:
          "Dùng toán học và phần mềm kiểm tra xem khung máy hay dòng chảy hoạt động có an toàn không.",
        reasonSnippet:
          "thích mô phỏng cơ học và tính toán độ bền cho máy móc, kết cấu",
        clusterWeights: { fema: 1 },
        majorWeights: { CN4: 4.5 },
      },
      {
        id: "bfema-cn6",
        label: "Ghép cơ khí chính xác với mạch điện tử tạo thành máy thông minh",
        detail:
          "Thiết kế từng cụm chuyển động kết hợp cảm biến để máy móc vận hành gọn gàng.",
        reasonSnippet:
          "thích kết hợp cơ khí chính xác với mạch điện tử và cảm biến",
        clusterWeights: { fema: 1 },
        majorWeights: { CN6: 4.5 },
      },
      {
        id: "bfema-cn11",
        label: "Lập trình điều khiển cả dây chuyền nhà máy tự vận hành",
        detail:
          "Điều phối nhiều máy móc hoạt động nhịp nhàng, chính xác và tự sửa sai khi lệch chuẩn.",
        reasonSnippet:
          "muốn làm chủ hệ thống điều khiển và dây chuyền tự động hóa thông minh",
        clusterWeights: { fema: 1 },
        majorWeights: { CN11: 4.5 },
      },
      {
        id: "bfema-unsure",
        label: "Mình chưa chắc / Muốn đọc thêm để phân biệt ba hướng này",
        detail: "Mình thấy cơ khí, cơ điện tử và tự động hóa đều có nét gần nhau.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  fcte: {
    id: "branch-fcte",
    phase: "branch",
    branchCluster: "fcte",
    prompt:
      "Khi nói về việc kiến tạo công trình và sản phẩm, bạn nghiêng về hướng nào hơn?",
    subtitle: "Chọn kiểu sản phẩm bạn muốn nhìn thấy từ ý tưởng của mình.",
    options: [
      {
        id: "bfcte-cn5",
        label: "Thiết kế và xây dựng cầu đường, tòa nhà xanh bền vững",
        detail:
          "Ứng dụng mô hình 3D số để tính toán kết cấu và tổ chức thi công công trình an toàn.",
        reasonSnippet:
          "quan tâm đến thiết kế, thi công công trình xây dựng và hạ tầng bền vững",
        clusterWeights: { fcte: 1 },
        majorWeights: { CN5: 4.5 },
      },
      {
        id: "bfcte-cn18-prod",
        label: "Tạo dáng sản phẩm công nghiệp 3D vừa đẹp vừa tiện tay",
        detail:
          "Thiết kế hình thức bên ngoài, chất liệu và trải nghiệm sử dụng cho các vật dụng công nghệ.",
        reasonSnippet:
          "đam mê tạo dáng sản phẩm công nghiệp 3D và tối ưu trải nghiệm cầm nắm",
        clusterWeights: { fcte: 1 },
        majorWeights: { CN18: 4.5 },
      },
      {
        id: "bfcte-cn18-ui",
        label: "Thiết kế đồ họa, hình ảnh thương hiệu và giao diện ứng dụng",
        detail:
          "Sáng tạo màu sắc, chữ, bố cục truyền thông và trải nghiệm thân thiện trên màn hình.",
        reasonSnippet:
          "yêu thích thiết kế đồ họa, thẩm mỹ thị giác và giao diện người dùng",
        clusterWeights: { fcte: 1, fit: 0.4 },
        majorWeights: { CN18: 4.5, CN1: 0.8 },
      },
      {
        id: "bfcte-unsure",
        label: "Mình chưa chắc / Thích tìm hiểu cả xây dựng và thiết kế",
        detail: "Mình muốn khám phá thêm điểm giao thoa giữa kiến trúc và thiết kế công nghiệp.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  sae: {
    id: "branch-sae",
    phase: "branch",
    branchCluster: "sae",
    prompt:
      "Với lĩnh vực hàng không và thiết bị bay, khía cạnh nào làm bạn hào hứng nhất?",
    subtitle: "Chọn điểm thu hút bạn nhất khi nghĩ về bầu trời và không gian.",
    options: [
      {
        id: "bsae-cn7",
        label: "Thiết bị bay không người lái, vệ tinh nhỏ và ảnh chụp từ không gian",
        detail:
          "Tìm hiểu nguyên lý bay, điều khiển thiết bị bay và quan sát Trái Đất từ vệ tinh.",
        reasonSnippet:
          "say mê lĩnh vực hàng không vũ trụ, vệ tinh và thiết bị bay không người lái",
        clusterWeights: { sae: 1.2 },
        majorWeights: { CN7: 4.5 },
      },
      {
        id: "bsae-cn4",
        label: "Tính toán sức cản không khí và độ bền kết cấu cánh bay",
        detail:
          "Dùng mô phỏng cơ học trên máy tính để tối ưu hình dáng phương tiện bay.",
        reasonSnippet:
          "muốn đi sâu vào tính toán cơ học và mô phỏng kết cấu cho phương tiện",
        clusterWeights: { sae: 0.5, fema: 1 },
        majorWeights: { CN4: 4, CN7: 1 },
      },
      {
        id: "bsae-cn17",
        label: "Hệ thống cảm biến giúp thiết bị bay tự tránh vật cản",
        detail:
          "Phát triển khả năng tự dẫn đường và điều khiển thông minh cho thiết bị tự hành.",
        reasonSnippet:
          "thích phát triển cảm biến dẫn đường và điều khiển tự hành thông minh",
        clusterWeights: { sae: 0.5, fet: 1 },
        majorWeights: { CN17: 4, CN7: 1 },
      },
      {
        id: "bsae-unsure",
        label: "Mình chưa chắc / Muốn tìm hiểu thêm về ngành hàng không vũ trụ",
        detail: "Mình muốn đọc thêm xem sinh viên ngành này sẽ học những môn gì.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  fepn: {
    id: "branch-fepn",
    phase: "branch",
    branchCluster: "fepn",
    prompt:
      "Trong thế giới vật lý, vật liệu và năng lượng, chủ đề nào bạn muốn đào sâu nhất?",
    subtitle: "Chọn vấn đề khoa học mà bạn thấy cuốn hút nhất.",
    options: [
      {
        id: "bfepn-cn3",
        label: "Ánh sáng, tia laser, cảm biến vật lý và thiết bị đo chính xác",
        detail:
          "Đi từ nguyên lý vật lý nền tảng để tạo ra các thiết bị đo lường và quang học.",
        reasonSnippet:
          "thích khám phá nguyên lý vật lý hiện đại, quang học và cảm biến chính xác",
        clusterWeights: { fepn: 1 },
        majorWeights: { CN3: 4.5 },
      },
      {
        id: "bfepn-cn19",
        label: "Vật liệu siêu nhỏ, chất bán dẫn và quy trình làm chip điện tử",
        detail:
          "Khám phá cấu tạo vật liệu tạo nên vi mạch và linh kiện điện tử thế hệ mới.",
        reasonSnippet:
          "hướng về vật liệu bán dẫn, công nghệ nano và chế tạo linh kiện điện tử",
        clusterWeights: { fepn: 1 },
        majorWeights: { CN19: 4.5 },
      },
      {
        id: "bfepn-cn13",
        label: "Pin mặt trời, điện gió, pin lưu trữ và lưới điện xanh",
        detail:
          "Tìm giải pháp chuyển đổi và tiết kiệm năng lượng bền vững cho tương lai.",
        reasonSnippet:
          "quan tâm đến năng lượng tái tạo, pin lưu trữ và giải pháp năng lượng sạch",
        clusterWeights: { fepn: 1 },
        majorWeights: { CN13: 4.5 },
      },
      {
        id: "bfepn-unsure",
        label: "Mình chưa chắc / Muốn xem thêm cả ba hướng vật lý – năng lượng",
        detail: "Mình muốn đọc kỹ hơn sự khác biệt giữa vật lý, vật liệu và năng lượng.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  fat: {
    id: "branch-fat",
    phase: "branch",
    branchCluster: "fat",
    prompt:
      "Khi kết nối công nghệ với tự nhiên và sự sống, bạn thấy mình hợp với hướng nào hơn?",
    subtitle: "Chọn hướng ứng dụng gần với mối quan tâm của bạn.",
    options: [
      {
        id: "bfat-cn10",
        label: "Nông trại thông minh dùng cảm biến, thiết bị bay và tưới tự động",
        detail:
          "Đưa tự động hóa và dữ liệu vào sản xuất nông sản sạch, tiết kiệm tài nguyên.",
        reasonSnippet:
          "muốn ứng dụng cảm biến, tự động hóa và dữ liệu vào nông nghiệp thông minh",
        clusterWeights: { fat: 1 },
        majorWeights: { CN10: 4.5 },
      },
      {
        id: "bfat-cn21",
        label: "Nghiên cứu tế bào, gen, vi sinh gắn với công nghệ phân tích số",
        detail:
          "Làm việc trong phòng thí nghiệm sinh học phục vụ y tế, thực phẩm và môi trường.",
        reasonSnippet:
          "yêu thích sinh học phân tử, công nghệ tế bào – gen và phân tích dữ liệu sinh học",
        clusterWeights: { fat: 1 },
        majorWeights: { CN21: 4.5 },
      },
      {
        id: "bfat-bridge",
        label: "Dùng phần mềm và dữ liệu hỗ trợ bài toán sinh học – môi trường",
        detail:
          "Quan tâm giao điểm giữa khoa học dữ liệu và khoa học sự sống.",
        reasonSnippet:
          "thích kết hợp phân tích dữ liệu và công nghệ số cho lĩnh vực sinh học – nông nghiệp",
        clusterWeights: { fat: 0.6, iai: 0.6, fit: 0.4 },
        majorWeights: { CN21: 2.5, CN10: 2.5, CN20: 1.5 },
      },
      {
        id: "bfat-unsure",
        label: "Mình chưa chắc / Muốn tìm hiểu cả Sinh học và Nông nghiệp công nghệ cao",
        detail: "Cả hai ngành đều mới mẻ và mình muốn đọc thêm thông tin chi tiết.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
  "general-explorer": {
    id: "branch-general-explorer",
    phase: "branch",
    branchCluster: "general-explorer",
    prompt:
      "Nếu tạm gác tên ngành sang một bên, bạn thấy mình thoải mái nhất khi làm việc với kiểu công việc nào?",
    subtitle: "Câu hỏi mở giúp bạn dễ chọn điểm bắt đầu tìm hiểu hơn.",
    options: [
      {
        id: "bge-digital",
        label: "Sản phẩm số: làm ứng dụng, phân tích dữ liệu và trí tuệ nhân tạo",
        detail:
          "Thích thử nghiệm ý tưởng trên máy tính, sắp xếp logic và làm sản phẩm phần mềm.",
        reasonSnippet:
          "thấy thoải mái khi làm việc với ứng dụng số, dữ liệu và tư duy logic",
        clusterWeights: { fit: 1.2, iai: 1.2 },
        majorWeights: { CN1: 1.5, CN12: 1, CN20: 1 },
      },
      {
        id: "bge-hardware",
        label: "Thiết bị thật: lắp mạch điện, robot, máy móc và thiết bị bay",
        detail:
          "Thích chạm vào đồ vật thật, lắp ráp, đo thử và nhìn thiết bị chuyển động.",
        reasonSnippet:
          "thích tiếp xúc trực tiếp với thiết bị vật lý, mạch điện, robot và hàng không",
        clusterWeights: { fet: 1.2, fema: 1.2, sae: 0.8 },
        majorWeights: { CN2: 1.5, CN17: 1.5, CN6: 1 },
      },
      {
        id: "bge-science",
        label: "Khoa học ứng dụng: vật liệu mới, năng lượng sạch và sinh học",
        detail:
          "Thích hiểu bản chất tự nhiên từ cấp độ siêu nhỏ đến bảo vệ môi trường sống.",
        reasonSnippet:
          "quan tâm tới khoa học ứng dụng về vật liệu, năng lượng sạch và sinh học",
        clusterWeights: { fepn: 1.2, fat: 1.2 },
        majorWeights: { CN3: 1, CN13: 1, CN19: 1, CN21: 1, CN10: 1 },
      },
      {
        id: "bge-design",
        label: "Hình ảnh, tạo dáng sản phẩm và không gian công trình",
        detail:
          "Thích biến công nghệ phức tạp trở nên đẹp mắt, bền vững và dễ sử dụng.",
        reasonSnippet:
          "có thiên hướng kết hợp thẩm mỹ tạo hình với không gian và trải nghiệm người dùng",
        clusterWeights: { fcte: 1.5, fit: 0.5 },
        majorWeights: { CN18: 2.5, CN5: 1 },
      },
      {
        id: "bge-unsure",
        label: "Mình vẫn chưa chắc / Muốn xem gợi ý mở để tham khảo thêm",
        detail:
          "Không sao cả — bạn có thể xem 3 ngành gợi ý mở đầu để đọc thử trước.",
        reasonSnippet: "",
        isUnsure: true,
        clusterWeights: {},
      },
    ],
  },
};
