import type { ClusterId, InterestCluster } from "../types/quiz.ts";

export const CLUSTERS: InterestCluster[] = [
  {
    id: "fit",
    stampCode: "UET-01",
    name: "Phần mềm & Hệ thống số",
    shortName: "Phần mềm & Số",
    tagline:
      "Xây dựng ứng dụng, thuật toán, hệ thống dữ liệu và bảo mật mạng máy tính",
    description:
      "Bạn thích tư duy logic, muốn tự tay tạo ra ứng dụng hữu ích, tổ chức dữ liệu hoặc bảo vệ hệ thống mạng an toàn.",
    accentColor: "#0056A3",
    badgeBg: "#CBE7FF",
    riasecBasis: "Investigative – Conventional – Artistic",
  },
  {
    id: "iai",
    stampCode: "UET-02",
    name: "Trí tuệ nhân tạo & Dữ liệu thông minh",
    shortName: "AI & Dữ liệu",
    tagline:
      "Dạy máy tính nhận diện hình ảnh, hiểu ngôn ngữ và học hỏi từ dữ liệu",
    description:
      "Bạn tò mò cách máy móc nhận biết giọng nói, hình ảnh, suy luận thông minh và hỗ trợ con người giải quyết bài toán phức tạp.",
    accentColor: "#4F46E5",
    badgeBg: "#E6DCFF",
    riasecBasis: "Investigative – Conventional",
  },
  {
    id: "fet",
    stampCode: "UET-03",
    name: "Phần cứng, Vi mạch & Kết nối",
    shortName: "Phần cứng & Kết nối",
    tagline:
      "Khám phá bo mạch, chip điện tử, mạng viễn thông và robot tương tác",
    description:
      "Bạn thích tìm hiểu cấu tạo bên trong thiết bị điện tử, cách tín hiệu truyền đi không dây và cách phần cứng phối hợp cùng phần mềm.",
    accentColor: "#0E7490",
    badgeBg: "#CFFAFE",
    riasecBasis: "Realistic – Investigative",
  },
  {
    id: "fema",
    stampCode: "UET-04",
    name: "Cơ khí, Cơ điện tử & Tự động hóa",
    shortName: "Cơ điện tử & Tự động hóa",
    tagline:
      "Kết hợp cơ khí chính xác với điện tử và điều khiển máy móc tự vận hành",
    description:
      "Bạn thích nhìn những cỗ máy, dây chuyền hay thiết bị cơ khí hoạt động nhịp nhàng, chính xác và tự động ngoài đời thực.",
    accentColor: "#D97706",
    badgeBg: "#FDE68A",
    riasecBasis: "Realistic – Investigative – Enterprising",
  },
  {
    id: "fcte",
    stampCode: "UET-05",
    name: "Xây dựng & Thiết kế sáng tạo",
    shortName: "Xây dựng & Thiết kế",
    tagline:
      "Kiến tạo công trình bền vững, sản phẩm đẹp mắt và trải nghiệm thân thiện",
    description:
      "Bạn yêu cái đẹp, không gian trực quan và muốn kết hợp tư duy thẩm mỹ với công nghệ để tạo ra công trình hoặc sản phẩm tiện ích.",
    accentColor: "#EA580C",
    badgeBg: "#FFD9CC",
    riasecBasis: "Realistic – Artistic – Conventional",
  },
  {
    id: "sae",
    stampCode: "UET-06",
    name: "Hàng không, Vũ trụ & Thiết bị bay",
    shortName: "Hàng không & Vũ trụ",
    tagline:
      "Thiết kế thiết bị bay, vệ tinh nhỏ và ứng dụng quan sát Trái Đất",
    description:
      "Bạn bị cuốn hút bởi bầu trời, công nghệ vệ tinh, máy bay không người lái và những bài toán chinh phục không gian.",
    accentColor: "#1D4ED8",
    badgeBg: "#DBEAFE",
    riasecBasis: "Realistic – Investigative",
  },
  {
    id: "fepn",
    stampCode: "UET-07",
    name: "Vật lý, Vật liệu & Năng lượng xanh",
    shortName: "Vật lý & Năng lượng",
    tagline:
      "Nghiên cứu vật liệu bán dẫn, cảm biến quang học và nguồn điện tái tạo",
    description:
      "Bạn thích đi sâu vào bản chất vật lý của thế giới tự nhiên để chế tạo vật liệu mới cho chip điện tử hoặc phát triển năng lượng sạch.",
    accentColor: "#B45309",
    badgeBg: "#FEF08A",
    riasecBasis: "Investigative – Realistic",
  },
  {
    id: "fat",
    stampCode: "UET-08",
    name: "Sinh học & Nông nghiệp công nghệ cao",
    shortName: "Sinh học & Nông nghiệp",
    tagline:
      "Đưa công nghệ số và tự động hóa vào y sinh, thực phẩm sạch và môi trường",
    description:
      "Bạn muốn kết hợp kiến thức sinh học và công nghệ hiện đại để chăm sóc sức khỏe con người, bảo vệ thiên nhiên và phát triển nông nghiệp xanh.",
    accentColor: "#15803D",
    badgeBg: "#B8F2D6",
    riasecBasis: "Investigative – Social – Realistic",
  },
];

export const CLUSTER_MAP: Record<ClusterId, InterestCluster> = CLUSTERS.reduce(
  (acc, cluster) => {
    acc[cluster.id] = cluster;
    return acc;
  },
  {} as Record<ClusterId, InterestCluster>,
);
