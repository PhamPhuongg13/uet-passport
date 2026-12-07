import type { Major } from "../types/quiz.ts";

export const MAJORS: Major[] = [
  {
    code: "CN1",
    admissionCode: "7480201",
    name: "Công nghệ thông tin",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Công nghệ thông tin",
    clusterId: "fit",
    secondaryClusterId: "iai",
    summary:
      "Học toàn diện từ lập trình ứng dụng, phần mềm, cơ sở dữ liệu đến mạng máy tính để xây dựng các sản phẩm số phục vụ đời sống.",
    whatYouStudy: [
      "Tư duy lập trình, cách tổ chức dữ liệu và thiết kế phần mềm bài bản.",
      "Phát triển trang web, ứng dụng điện thoại và hệ thống chạy trên nền tảng đám mây.",
      "Kiến thức nền tảng về mạng máy tính và bảo vệ an toàn thông tin.",
    ],
    highlights: [
      "Ngành học lâu đời và có mạng lưới hợp tác doanh nghiệp công nghệ rộng lớn tại UET.",
      "Kiến thức nền vững giúp bạn dễ thích nghi với nhiều vị trí trong ngành công nghệ.",
    ],
    careerPaths: [
      "Kỹ sư phát triển phần mềm",
      "Chuyên viên xây dựng ứng dụng web và di động",
      "Kỹ sư vận hành hệ thống phần mềm",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-thong-tin/gioi-thieu-khoa-cong-nghe-thong-tin/",
  },
  {
    code: "CN2",
    admissionCode: "7480106",
    name: "Kỹ thuật máy tính",
    programNote: "Kết hợp phần cứng và phần mềm",
    faculty: "Khoa Điện tử – Viễn thông",
    clusterId: "fet",
    secondaryClusterId: "fema",
    summary:
      "Tìm hiểu cách thiết kế phần cứng, bộ vi xử lý và viết phần mềm điều khiển trực tiếp cho các thiết bị thông minh.",
    whatYouStudy: [
      "Cấu tạo bên trong máy tính, bộ vi xử lý và cách thiết kế mạch điện tử số.",
      "Lập trình điều khiển trực tiếp cho bo mạch và thiết bị thông minh.",
      "Phát triển các thiết bị kết nối Internet (IoT) giao tiếp qua cảm biến.",
    ],
    highlights: [
      "Hiểu trọn vẹn cả phần cứng lẫn phần mềm của một thiết bị công nghệ.",
      "Gắn với nhu cầu nhân lực về thiết bị thông minh và công nghiệp bán dẫn.",
    ],
    careerPaths: [
      "Kỹ sư lập trình thiết bị nhúng",
      "Kỹ sư thiết kế phần cứng và vi mạch số",
      "Kỹ sư phát triển thiết bị thông minh (IoT)",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/category/nganh-theo-khoa/khoa-dien-tu-vien-thong/",
  },
  {
    code: "CN3",
    admissionCode: "7520401",
    name: "Vật lý kỹ thuật",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Vật lý kỹ thuật và Công nghệ nano",
    clusterId: "fepn",
    secondaryClusterId: "fet",
    summary:
      "Kết nối kiến thức vật lý hiện đại, toán học và kỹ thuật để tạo ra cảm biến chính xác, thiết bị quang học và linh kiện siêu nhỏ.",
    whatYouStudy: [
      "Vật lý chất rắn, quang học, tia laser và các hiện tượng vật lý ứng dụng.",
      "Thiết kế cảm biến đo lường chính xác và mô phỏng hiện tượng trên máy tính.",
      "Nguyên lý chế tạo linh kiện điện tử kích thước siêu nhỏ (công nghệ nano).",
    ],
    highlights: [
      "Thế mạnh về nghiên cứu liên ngành, mở đường vào lĩnh vực bán dẫn và quang điện tử.",
      "Phù hợp với những bạn thích đi từ nguyên lý khoa học đến thiết bị ứng dụng.",
    ],
    careerPaths: [
      "Kỹ sư nghiên cứu và phát triển cảm biến quang học",
      "Chuyên viên mô phỏng kỹ thuật và đo lường",
      "Nghiên cứu viên công nghệ nano và vật lý ứng dụng",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-vat-ly-ky-thuat-cong-nghe-nano/chuong-trinh-dao-tao-vat-ly-ky-thuat/",
  },
  {
    code: "CN4",
    admissionCode: "7520101",
    name: "Cơ kỹ thuật",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Cơ học kỹ thuật và Tự động hóa",
    clusterId: "fema",
    secondaryClusterId: "sae",
    summary:
      "Nghiên cứu quy luật chịu lực và chuyển động của vật rắn, chất lỏng kết hợp phần mềm mô phỏng để tối ưu máy móc và phương tiện.",
    whatYouStudy: [
      "Cơ học vật rắn, cơ học chất lỏng, chất khí và chuyển động của máy móc.",
      "Sử dụng phần mềm máy tính mô phỏng độ bền, dòng chảy và rung động.",
      "Tính toán kết cấu chịu tải cho ô tô, thiết bị bay và dây chuyền sản xuất.",
    ],
    highlights: [
      "Kết hợp nền tảng toán – vật lý cơ học vững chắc với công cụ mô phỏng hiện đại.",
      "Đóng vai trò quan trọng trước khi đưa một sản phẩm cơ khí ra sản xuất thật.",
    ],
    careerPaths: [
      "Kỹ sư tính toán và mô phỏng kết cấu trên máy tính",
      "Kỹ sư thiết kế cơ khí và động lực học",
      "Nghiên cứu viên cơ học ứng dụng",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-co-hoc-tu-dong-hoa/chuong-trinh-dao-tao-co-ky-thuat/",
  },
  {
    code: "CN5",
    admissionCode: "7580201",
    name: "Kỹ thuật xây dựng",
    programNote: "Cập nhật tên gọi năm 2026",
    faculty: "Khoa Công nghệ xây dựng – Giao thông",
    clusterId: "fcte",
    secondaryClusterId: "fema",
    summary:
      "Đào tạo kỹ sư thiết kế, thi công và quản lý công trình dân dụng, cầu đường gắn với công nghệ số và mô hình 3D công trình.",
    whatYouStudy: [
      "Kết cấu công trình, vật liệu xây dựng mới, nền móng và đo đạc địa hình số.",
      "Thiết kế công trình bằng mô hình thông tin số 3D (BIM) và quản lý tiến độ dự án.",
      "Giải pháp công trình xanh, tiết kiệm năng lượng và thích ứng khí hậu.",
    ],
    highlights: [
      "Chú trọng ứng dụng công nghệ số vào thiết kế và quản lý công trình hiện đại.",
      "Phù hợp với những bạn muốn trực tiếp góp phần tạo nên những công trình bền vững.",
    ],
    careerPaths: [
      "Kỹ sư thiết kế kết cấu và mô hình số công trình",
      "Kỹ sư quản lý dự án và giám sát thi công",
      "Chuyên viên công nghệ xây dựng số",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-xay-dung-giao-thong/gioi-thieu-ve-chuong-trinh-dao-tao-bo-mon-cong-nghe-xay-dung-giao-thong/",
  },
  {
    code: "CN6",
    admissionCode: "7520114",
    name: "Kỹ thuật cơ điện tử",
    programNote: "Cập nhật tên gọi năm 2026",
    faculty: "Khoa Cơ học kỹ thuật và Tự động hóa",
    clusterId: "fema",
    secondaryClusterId: "fet",
    summary:
      "Kết hợp cơ khí chính xác, mạch điện tử và lập trình để chế tạo các máy móc, thiết bị sản xuất thông minh.",
    whatYouStudy: [
      "Thiết kế chi tiết cơ khí trên máy tính và nguyên lý truyền động của máy.",
      "Mạch điện tử, cảm biến đo lường và bộ vi điều khiển thông minh.",
      "Lập trình tích hợp để máy móc vận hành chính xác trong nhà máy và đời sống.",
    ],
    highlights: [
      "Cân bằng giữa thực hành cơ khí, điện tử và lập trình điều khiển.",
      "Nhu cầu nhân lực cao tại các doanh nghiệp sản xuất điện tử, ô tô và thiết bị tự động.",
    ],
    careerPaths: [
      "Kỹ sư thiết kế hệ thống cơ điện tử",
      "Kỹ sư phát triển thiết bị và máy móc thông minh",
      "Kỹ sư tích hợp phần cứng và điều khiển tự động",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/category/nganh-theo-khoa/khoa-co-hoc-tu-dong-hoa/",
  },
  {
    code: "CN7",
    admissionCode: "7520121",
    name: "Kỹ thuật không gian",
    programNote: "Chương trình Kỹ thuật hàng không vũ trụ",
    faculty: "Viện Công nghệ Hàng không Vũ trụ",
    clusterId: "sae",
    secondaryClusterId: "fema",
    summary:
      "Đào tạo kỹ sư thiết kế và vận hành thiết bị bay không người lái, vệ tinh nhỏ và xử lý dữ liệu ảnh chụp từ không gian.",
    whatYouStudy: [
      "Nguyên lý bay, lực cản không khí, kết cấu thân vỏ và hệ thống đẩy.",
      "Công nghệ vệ tinh, định vị và điều khiển thiết bị bay không người lái.",
      "Xử lý ảnh vệ tinh và ứng dụng trí tuệ nhân tạo để theo dõi Trái Đất.",
    ],
    highlights: [
      "Ngành công nghệ chiến lược với phòng thí nghiệm vệ tinh và thiết bị bay chuyên biệt.",
      "Kết hợp giữa kỹ thuật hàng không, điện tử và phân tích dữ liệu không gian.",
    ],
    careerPaths: [
      "Kỹ sư thiết kế và điều khiển thiết bị bay không người lái",
      "Kỹ sư công nghệ vệ tinh và viễn thám",
      "Chuyên viên phân tích dữ liệu ảnh không gian",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/chuong-trinh-dao-tao-cong-nghe-hang-khong-vu-tru/",
  },
  {
    code: "CN8",
    admissionCode: "7480101",
    name: "Khoa học máy tính",
    programNote: "Đào tạo chuyên sâu về thuật toán và nền tảng tính toán",
    faculty: "Khoa Công nghệ thông tin",
    clusterId: "fit",
    secondaryClusterId: "iai",
    summary:
      "Đi sâu vào nền tảng toán học của máy tính, thiết kế thuật toán tối ưu và phát triển các công nghệ phần mềm cốt lõi.",
    whatYouStudy: [
      "Toán cho tin học, lý thuyết tính toán và thiết kế thuật toán xử lý nhanh.",
      "Đồ họa máy tính, xử lý song song và cách con người tương tác với máy.",
      "Xây dựng các hệ thống thông minh từ nền tảng gốc thay vì chỉ dùng công cụ có sẵn.",
    ],
    highlights: [
      "Lựa chọn phù hợp với bạn thích giải các bài toán logic sâu và nghiên cứu công nghệ mới.",
      "Nền tảng thuận lợi để học tiếp sau đại học hoặc làm kỹ sư phát triển công nghệ lõi.",
    ],
    careerPaths: [
      "Kỹ sư thuật toán và hệ thống hiệu năng cao",
      "Nghiên cứu viên khoa học máy tính",
      "Kỹ sư phát triển nền tảng phần mềm cốt lõi",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-thong-tin/gioi-thieu-khoa-cong-nghe-thong-tin/",
  },
  {
    code: "CN9",
    admissionCode: "7520207",
    name: "Kỹ thuật điện tử – viễn thông",
    programNote: "Cập nhật tên gọi năm 2026; có định hướng thiết kế vi mạch",
    faculty: "Khoa Điện tử – Viễn thông",
    clusterId: "fet",
    secondaryClusterId: "fepn",
    summary:
      "Nghiên cứu mạch điện tử, xử lý tín hiệu, mạng truyền thông không dây thế hệ mới và thiết kế chip bán dẫn.",
    whatYouStudy: [
      "Thiết kế mạch điện tử, xử lý tín hiệu âm thanh – hình ảnh và sóng điện từ.",
      "Hệ thống truyền thông không dây (5G, 6G), cáp quang và mạng viễn thông.",
      "Kiến thức về thiết kế vi mạch bán dẫn và các chip tích hợp.",
    ],
    highlights: [
      "Bám sát xu hướng phát triển nhân lực thiết kế chip bán dẫn và hạ tầng viễn thông.",
      "Hệ thống phòng thí nghiệm gắn kết chặt chẽ với các tập đoàn công nghệ.",
    ],
    careerPaths: [
      "Kỹ sư thiết kế vi mạch bán dẫn",
      "Kỹ sư hệ thống viễn thông và sóng vô tuyến",
      "Kỹ sư xử lý tín hiệu và thiết bị điện tử",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-dien-tu-vien-thong/chuong-trinh-dao-tao-cong-nghe-ky-thuat-dien-tu-truyen-thong-he-chat-luong-cao/",
  },
  {
    code: "CN10",
    admissionCode: "7519002",
    name: "Công nghệ nông nghiệp",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Công nghệ nông nghiệp",
    clusterId: "fat",
    secondaryClusterId: "fema",
    summary:
      "Ứng dụng cảm biến tự động, thiết bị bay, dữ liệu số và sinh học để hiện đại hóa nông nghiệp sạch và bền vững.",
    whatYouStudy: [
      "Hệ thống cảm biến đo độ ẩm, ánh sáng và nhà kính tưới tiêu tự động.",
      "Dùng thiết bị bay và dữ liệu theo dõi sức khỏe cây trồng, đất đai.",
      "Công nghệ bảo quản nông sản sau thu hoạch và quản lý chuỗi cung ứng sạch.",
    ],
    highlights: [
      "Kết hợp thế mạnh kỹ thuật của UET để giải quyết bài toán nông nghiệp công nghệ cao.",
      "Phù hợp với những bạn muốn công nghệ phục vụ trực tiếp đời sống và môi trường xanh.",
    ],
    careerPaths: [
      "Kỹ sư nông nghiệp thông minh và tự động hóa",
      "Chuyên viên phân tích dữ liệu nông nghiệp – môi trường",
      "Quản lý kỹ thuật tại doanh nghiệp nông nghiệp công nghệ cao",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-nong-nghiep/gioi-thieu-chung-ve-nganh-cong-nghe-nong-nghiep/",
  },
  {
    code: "CN11",
    admissionCode: "7520216",
    name: "Kỹ thuật điều khiển và tự động hóa",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Cơ học kỹ thuật và Tự động hóa",
    clusterId: "fema",
    secondaryClusterId: "fet",
    summary:
      "Thiết kế hệ thống điều khiển giúp dây chuyền sản xuất, nhà máy thông minh và thiết bị công nghiệp tự vận hành chính xác.",
    whatYouStudy: [
      "Nguyên lý điều khiển tự động giúp máy móc tự điều chỉnh khi có thay đổi.",
      "Lập trình bộ điều khiển công nghiệp, hệ thống giám sát và mạng cảm biến nhà máy.",
      "Tự động hóa dây chuyền sản xuất, xe tự hành và hệ thống quản lý năng lượng.",
    ],
    highlights: [
      "Giữ vai trò trung tâm trong quá trình tự động hóa nhà máy và sản xuất hiện đại.",
      "Cơ hội việc làm rộng mở tại các tập đoàn sản xuất, năng lượng và tự động hóa.",
    ],
    careerPaths: [
      "Kỹ sư tự động hóa dây chuyền công nghiệp",
      "Kỹ sư thiết kế hệ thống điều khiển thông minh",
      "Chuyên viên tích hợp giải pháp nhà máy thông minh",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-co-hoc-tu-dong-hoa/chuong-trinh-dao-tao-ky-thuat-dieu-khien-va-tu-dong-hoa/",
  },
  {
    code: "CN12",
    admissionCode: "7480107",
    name: "Trí tuệ nhân tạo",
    programNote: "Đào tạo chuyên sâu về AI",
    faculty: "Viện Trí tuệ nhân tạo",
    clusterId: "iai",
    secondaryClusterId: "fit",
    summary:
      "Đào tạo chuyên sâu cách xây dựng hệ thống trí tuệ nhân tạo có thể nhận diện hình ảnh, hiểu ngôn ngữ và đưa ra dự đoán thông minh.",
    whatYouStudy: [
      "Toán cho trí tuệ nhân tạo và các thuật toán giúp máy tự học từ dữ liệu.",
      "Thị giác máy tính (giúp máy hiểu hình ảnh, video) và xử lý ngôn ngữ tự nhiên.",
      "Xây dựng, tối ưu và triển khai các ứng dụng AI vào sản phẩm thực tế.",
    ],
    highlights: [
      "Được đào tạo chuyên sâu ngay từ bậc đại học tại Viện Trí tuệ nhân tạo của UET.",
      "Phù hợp với những bạn tò mò cách 'dạy máy suy nghĩ và cảm nhận thế giới'.",
    ],
    careerPaths: [
      "Kỹ sư Trí tuệ nhân tạo (AI)",
      "Kỹ sư xử lý hình ảnh hoặc ngôn ngữ tự nhiên",
      "Nghiên cứu viên phát triển mô hình học máy",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/chuong-trinh-dao-tao-nganh-tri-tue-nhan-tao/",
  },
  {
    code: "CN13",
    admissionCode: "7520406",
    name: "Kỹ thuật năng lượng",
    programNote: "Chương trình đào tạo chuẩn",
    faculty: "Khoa Vật lý kỹ thuật và Công nghệ nano",
    clusterId: "fepn",
    secondaryClusterId: "fema",
    summary:
      "Nghiên cứu các nguồn năng lượng tái tạo (mặt trời, gió), công nghệ pin lưu trữ và giải pháp sử dụng điện tiết kiệm, bền vững.",
    whatYouStudy: [
      "Nguyên lý hoạt động của pin mặt trời, điện gió và công nghệ lưu trữ năng lượng.",
      "Hệ thống quản lý điện thông minh và tối ưu hiệu suất năng lượng cho tòa nhà.",
      "Vật liệu mới phục vụ chuyển đổi năng lượng sạch và giảm phát thải.",
    ],
    highlights: [
      "Đón đầu xu hướng năng lượng xanh và mục tiêu phát triển bền vững.",
      "Kết hợp kiến thức vật lý – vật liệu với hệ thống kỹ thuật năng lượng thực tế.",
    ],
    careerPaths: [
      "Kỹ sư hệ thống năng lượng mặt trời và điện gió",
      "Kỹ sư công nghệ pin và lưu trữ năng lượng",
      "Chuyên viên quản lý và tối ưu sử dụng năng lượng",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-vat-ly-ky-thuat-cong-nghe-nano/chuong-trinh-dao-tao-ky-thuat-nang-luong/",
  },
  {
    code: "CN14",
    admissionCode: "7480104",
    name: "Hệ thống thông tin",
    programNote: "Kết nối công nghệ và vận hành tổ chức",
    faculty: "Khoa Công nghệ thông tin",
    clusterId: "fit",
    secondaryClusterId: "iai",
    summary:
      "Học cách phân tích nhu cầu của tổ chức, thiết kế cơ sở dữ liệu và xây dựng hệ thống phần mềm hỗ trợ vận hành, chuyển đổi số.",
    whatYouStudy: [
      "Phân tích quy trình làm việc của doanh nghiệp và thiết kế phần mềm phù hợp.",
      "Xây dựng cơ sở dữ liệu lớn, hệ thống thương mại điện tử và báo cáo thông minh.",
      "Bảo mật thông tin tổ chức và tích hợp nhiều phần mềm hoạt động đồng bộ.",
    ],
    highlights: [
      "Phù hợp với bạn vừa thích công nghệ vừa thích hiểu cách con người và tổ chức vận hành.",
      "Lợi thế khi làm cầu nối giữa khách hàng, đội ngũ kinh doanh và nhóm lập trình.",
    ],
    careerPaths: [
      "Chuyên viên phân tích nghiệp vụ phần mềm",
      "Kỹ sư quản trị cơ sở dữ liệu và hệ thống doanh nghiệp",
      "Quản lý dự án chuyển đổi số",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-thong-tin/chuong-trinh-dao-tao-he-thong-thong-tin/",
  },
  {
    code: "CN15",
    admissionCode: "7480102",
    name: "Mạng máy tính và truyền thông dữ liệu",
    programNote: "Hạ tầng mạng và an toàn thông tin",
    faculty: "Khoa Công nghệ thông tin",
    clusterId: "fit",
    secondaryClusterId: "fet",
    summary:
      "Đào tạo chuyên sâu về cách các máy tính kết nối qua Internet, vận hành hệ thống máy chủ đám mây và bảo vệ an ninh mạng.",
    whatYouStudy: [
      "Cấu trúc mạng máy tính, cách dữ liệu được truyền đi nhanh và ổn định.",
      "An toàn thông tin, mã hóa dữ liệu và kỹ năng phòng chống tấn công mạng.",
      "Vận hành hệ thống máy chủ phân tán và hạ tầng điện toán đám mây.",
    ],
    highlights: [
      "Giữ vai trò đảm bảo kết nối thông suốt và an toàn cho mọi dịch vụ trực tuyến.",
      "Nhu cầu nhân lực cao ở các mảng an ninh mạng và quản trị hạ tầng số.",
    ],
    careerPaths: [
      "Chuyên gia an toàn và an ninh mạng",
      "Kỹ sư hạ tầng mạng và điện toán đám mây",
      "Kỹ sư đảm bảo vận hành hệ thống lớn",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/khoa-cong-nghe-thong-tin/dinh-huong-nghe-nghiep-va-co-hoi-viec-lam-nganh-truyen-thong-va-mang-may-tinh/",
  },
  {
    code: "CN17",
    admissionCode: "7520107",
    name: "Kỹ thuật Robot",
    programNote: "Chương trình đào tạo liên ngành",
    faculty: "Khoa Điện tử – Viễn thông",
    clusterId: "fet",
    secondaryClusterId: "iai",
    summary:
      "Kết hợp cơ khí, điện tử và trí tuệ nhân tạo để chế tạo và lập trình những robot có khả năng tự quan sát, di chuyển và tương tác.",
    whatYouStudy: [
      "Thiết kế khung chuyển động, khớp nối và cơ cấu truyền động chính xác cho robot.",
      "Lập trình hệ thống điều khiển, đọc dữ liệu từ camera và cảm biến khoảng cách.",
      "Ứng dụng trí tuệ nhân tạo giúp robot tự tìm đường và xử lý tình huống.",
    ],
    highlights: [
      "Chương trình liên ngành tham khảo chuẩn đào tạo quốc tế từ Nhật Bản.",
      "Phù hợp với những bạn mơ ước tạo ra robot hỗ trợ y tế, dịch vụ hoặc xe tự hành.",
    ],
    careerPaths: [
      "Kỹ sư thiết kế và lập trình Robot",
      "Kỹ sư phát triển hệ thống tự hành và cảm biến thông minh",
      "Nghiên cứu viên chế tạo robot thông minh",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/nganh-theo-khoa/chuong-trinh-dao-tao-ky-thuat-robot/",
  },
  {
    code: "CN18",
    admissionCode: "75290A1",
    name: "Thiết kế công nghiệp và đồ họa",
    programNote: "Kết hợp sáng tạo thẩm mỹ và công nghệ",
    faculty: "Khoa Công nghệ xây dựng – Giao thông",
    clusterId: "fcte",
    secondaryClusterId: "fit",
    summary:
      "Kết hợp tư duy nghệ thuật và kỹ thuật để thiết kế hình dáng sản phẩm ngoài đời thực, đồ họa truyền thông và giao diện ứng dụng số.",
    whatYouStudy: [
      "Nguyên lý màu sắc, bố cục, phác thảo ý tưởng và dựng mô hình 3D trên máy tính.",
      "Thiết kế đồ họa, bộ nhận diện thương hiệu và giao diện người dùng (UI/UX).",
      "Chọn vật liệu và tính toán sự thoải mái cho người dùng khi sử dụng sản phẩm.",
    ],
    highlights: [
      "Ngành sáng tạo đặc biệt tại trường đại học công nghệ: cái đẹp luôn đi kèm tính khả thi.",
      "Mở rộng cơ hội nghề nghiệp từ thiết kế sản phẩm vật lý 3D đến đồ họa và giao diện số.",
    ],
    careerPaths: [
      "Nhà thiết kế sản phẩm công nghiệp 3D",
      "Chuyên viên thiết kế giao diện và trải nghiệm người dùng",
      "Chuyên viên thiết kế đồ họa và thương hiệu",
    ],
    officialUrl:
      "https://uet.vnu.edu.vn/nganh-thiet-ke-cong-nghiep-va-hoa-tai-truong-dai-hoc-cong-nghe-dhqghn-su-lua-chon-cho-gen-z-nang-dong-dam-cong-nghe-sang-tao-va-yeu-cai-dep/",
  },
  {
    code: "CN19",
    admissionCode: "7520309",
    name: "Kỹ thuật vật liệu",
    programNote: "Chương trình Kỹ thuật vật liệu và vi điện tử",
    faculty: "Khoa Vật lý kỹ thuật và Công nghệ nano",
    clusterId: "fepn",
    secondaryClusterId: "fet",
    summary:
      "Nghiên cứu vật liệu bán dẫn, vật liệu siêu nhỏ (nano) và quy trình chế tạo, đóng gói linh kiện cho ngành công nghiệp chip điện tử.",
    whatYouStudy: [
      "Tính chất của các vật liệu công nghệ cao như vật liệu bán dẫn, vật liệu từ và nano.",
      "Kỹ thuật xử lý bề mặt, chế tạo màng mỏng và quy trình đóng gói chip điện tử.",
      "Kiểm tra chất lượng và phân tích cấu trúc vật liệu bằng thiết bị hiện đại.",
    ],
    highlights: [
      "Gắn trực tiếp với chuỗi sản xuất của ngành công nghiệp bán dẫn và vi điện tử.",
      "Thực hành nghiên cứu trong các phòng thí nghiệm vật liệu nano tại UET.",
    ],
    careerPaths: [
      "Kỹ sư vật liệu bán dẫn và chế tạo linh kiện",
      "Kỹ sư đóng gói và kiểm thử chất lượng chip",
      "Kỹ sư nghiên cứu phát triển vật liệu mới",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/category/nganh-theo-khoa/khoa-vat-ly-ky-thuat-cong-nghe-nano/",
  },
  {
    code: "CN20",
    admissionCode: "7460108",
    name: "Khoa học dữ liệu",
    programNote: "Chương trình Khoa học và Kỹ thuật dữ liệu",
    faculty: "Viện Trí tuệ nhân tạo",
    clusterId: "iai",
    secondaryClusterId: "fit",
    summary:
      "Kết hợp toán học, thống kê và lập trình để phân tích lượng dữ liệu lớn, tìm ra quy luật và hỗ trợ dự đoán xu hướng.",
    whatYouStudy: [
      "Toán xác suất thống kê và các phương pháp mô hình hóa số liệu.",
      "Kỹ năng thu thập, làm sạch và trình bày dữ liệu trực quan bằng biểu đồ.",
      "Ứng dụng học máy để dự báo trong tài chính, y tế, thương mại và đời sống.",
    ],
    highlights: [
      "Chương trình đào tạo chất lượng cao thuộc Viện Trí tuệ nhân tạo, cân bằng giữa toán thống kê và xử lý dữ liệu lớn.",
      "Khác với ngành Trí tuệ nhân tạo, Khoa học dữ liệu tập trung sâu hơn vào khai thác và giải mã số liệu.",
    ],
    careerPaths: [
      "Chuyên gia Khoa học dữ liệu",
      "Kỹ sư xây dựng hệ thống xử lý dữ liệu",
      "Chuyên viên phân tích và dự báo dữ liệu",
    ],
    officialUrl:
      "https://uet.vnu.edu.vn/chuong-trinh-dao-tao-khoa-hoc-va-ky-thuat-du-lieu-nganh-khoa-hoc-du-lieu-5/",
  },
  {
    code: "CN21",
    admissionCode: "7420201",
    name: "Công nghệ sinh học",
    programNote: "Chương trình Công nghệ kỹ thuật sinh học",
    faculty: "Khoa Công nghệ nông nghiệp",
    clusterId: "fat",
    secondaryClusterId: "iai",
    summary:
      "Kết hợp sinh học hiện đại (tế bào, gen, vi sinh) với công nghệ số và phân tích dữ liệu phục vụ y dược, thực phẩm và môi trường.",
    whatYouStudy: [
      "Sinh học phân tử, công nghệ tế bào, vi sinh và kỹ thuật chỉnh sửa gen.",
      "Ứng dụng phần mềm và trí tuệ nhân tạo để phân tích dữ liệu sinh học – y sinh.",
      "Quy trình tạo chế phẩm sinh học cho chăm sóc sức khỏe, thực phẩm và bảo vệ môi trường.",
    ],
    highlights: [
      "Điểm nổi bật tại UET là gắn sinh học hiện đại với công nghệ số và dữ liệu sự sống.",
      "Phù hợp với những bạn yêu thích sinh học nhưng vẫn muốn học thêm kỹ năng công nghệ.",
    ],
    careerPaths: [
      "Kỹ sư công nghệ sinh học và kiểm nghiệm chất lượng",
      "Chuyên viên phân tích dữ liệu sinh học và y sinh",
      "Chuyên viên nghiên cứu sản phẩm y dược, thực phẩm",
    ],
    officialUrl:
      "https://tuyensinh.uet.vnu.edu.vn/category/nganh-theo-khoa/khoa-cong-nghe-nong-nghiep/",
  },
];

export const MAJOR_MAP: Record<string, Major> = MAJORS.reduce(
  (acc, major) => {
    acc[major.code] = major;
    return acc;
  },
  {} as Record<string, Major>,
);
