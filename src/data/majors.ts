export const GROUPS = {
  software: { label: 'Phần mềm & khoa học máy tính', short: 'Phần mềm', motif: '⌘' },
  data: { label: 'AI & dữ liệu', short: 'Dữ liệu', motif: '◇' },
  connected: { label: 'Điện tử & kết nối', short: 'Kết nối', motif: '⌁' },
  motion: { label: 'Robot & tự động hóa', short: 'Chuyển động', motif: '⚙' },
  built: { label: 'Cơ học, công trình & không gian', short: 'Kiến tạo', motif: '△' },
  matter: { label: 'Vật lý, vật liệu & năng lượng', short: 'Vật chất', motif: '✳' },
  life: { label: 'Sinh học & nông nghiệp', short: 'Sự sống', motif: '✿' },
  design: { label: 'Thiết kế công nghiệp & đồ họa', short: 'Thiết kế', motif: '✦' }
} as const;
export type GroupId = keyof typeof GROUPS;
export const GROUP_IDS = Object.keys(GROUPS) as GroupId[];

export const FACULTIES = {
  fit: 'Khoa Công nghệ Thông tin',
  fet: 'Khoa Điện tử – Viễn thông',
  fepn: 'Khoa Vật lý kỹ thuật và Công nghệ Nano',
  fema: 'Khoa Cơ học kỹ thuật và Tự động hóa',
  fag: 'Khoa Công nghệ Nông nghiệp',
  fae: 'Viện Công nghệ Hàng không Vũ trụ',
  iai: 'Viện Trí tuệ nhân tạo',
  fct: 'Khoa Công nghệ Xây dựng – Giao thông'
} as const;
export type FacultyId = keyof typeof FACULTIES;
export const FACULTY_IDS = Object.keys(FACULTIES) as FacultyId[];
export const FACULTY_BY_CODE: Record<string, FacultyId> = {
  CN1:'fit', CN2:'fet', CN3:'fepn', CN4:'fema', CN5:'fct',
  CN6:'fema', CN7:'fae', CN8:'fit', CN9:'fet', CN10:'fag',
  CN11:'fema', CN12:'iai', CN13:'fepn', CN14:'fit', CN15:'fit',
  CN17:'fet', CN18:'fct', CN19:'fepn', CN20:'iai', CN21:'fag', ATTT:'fit'
};

export type Major = {
  code: string; name: string; group: GroupId; intro: string; focus: string; route: string; admissions2026?: false;
};

// Editorial summaries describe a field at a high level. The official UET links are
// deliberately a verified 2026 admissions list and the university CTĐT directory:
// an old program-detail URL should never silently masquerade as a 2026 curriculum.
export const ADMISSIONS_URL = 'https://uet.vnu.edu.vn/nguong-bao-dam-chat-luong-dau-vao-va-quy-doi-diem-trong-xet-tuyen-dai-hoc-chinh-quy-nam-2026/';
export const PROGRAMS_URL = 'https://uet.vnu.edu.vn/chuong-trinh-dao-tao/';
export const MAJORS: Major[] = [
  {code:'CN1',name:'Công nghệ thông tin',group:'software',intro:'Khám phá cách xây dựng và vận hành sản phẩm công nghệ số.',focus:'Ứng dụng số và hệ thống phần mềm',route:'làm một sản phẩm số hữu ích'},
  {code:'CN2',name:'Kỹ thuật máy tính',group:'connected',intro:'Tìm hiểu nơi phần cứng máy tính và phần mềm gặp nhau.',focus:'Máy tính và hệ thống nhúng',route:'kết nối phần cứng với phần mềm'},
  {code:'CN3',name:'Vật lý kỹ thuật',group:'matter',intro:'Dùng nguyên lý vật lý để hiểu, đo đạc và tạo giải pháp kỹ thuật.',focus:'Đo lường và ứng dụng vật lý',route:'giải thích hiện tượng bằng phép đo'},
  {code:'CN4',name:'Cơ kỹ thuật',group:'built',intro:'Tìm hiểu lực, chuyển động và độ bền trong hệ cơ học.',focus:'Phân tích và thiết kế cơ học',route:'tính toán cách một kết cấu chịu lực'},
  {code:'CN5',name:'Kỹ thuật xây dựng',group:'built',intro:'Khám phá việc thiết kế và triển khai những công trình phục vụ cuộc sống.',focus:'Công trình và kết cấu',route:'tạo nên một công trình bền vững'},
  {code:'CN6',name:'Kỹ thuật cơ điện tử',group:'motion',intro:'Kết hợp cơ khí, điện tử và điều khiển thành một hệ thống hoạt động.',focus:'Hệ thống cơ điện tử',route:'ghép các bộ phận thành một thiết bị thông minh'},
  {code:'CN7',name:'Kỹ thuật không gian',group:'built',intro:'Khám phá kỹ thuật hàng không vũ trụ qua thiết bị bay và hệ thống liên quan.',focus:'Kỹ thuật hàng không vũ trụ',route:'thiết kế thiết bị bay'},
  {code:'CN8',name:'Khoa học máy tính',group:'software',intro:'Đi sâu vào nguyên lý tính toán và cách giải bài toán bằng máy tính.',focus:'Thuật toán và nền tảng tính toán',route:'tìm ra lời giải tính toán gọn hơn'},
  {code:'CN9',name:'Kỹ thuật điện tử – viễn thông',group:'connected',intro:'Tìm hiểu mạch điện tử và cách thông tin được truyền đi.',focus:'Điện tử và truyền thông',route:'truyền tín hiệu giữa các thiết bị'},
  {code:'CN10',name:'Công nghệ nông nghiệp',group:'life',intro:'Ứng dụng khoa học và công nghệ vào các bài toán nông nghiệp.',focus:'Sản xuất nông nghiệp và công nghệ',route:'cải thiện cách trồng trọt bằng công nghệ'},
  {code:'CN11',name:'Kỹ thuật điều khiển và tự động hóa',group:'motion',intro:'Tìm hiểu cách hệ thống cảm nhận, điều khiển và vận hành tự động.',focus:'Điều khiển và tự động hóa',route:'khiến một quy trình tự vận hành'},
  {code:'CN12',name:'Trí tuệ nhân tạo',group:'data',intro:'Khám phá cách xây dựng hệ thống học từ dữ liệu để hỗ trợ tác vụ.',focus:'Mô hình và ứng dụng AI',route:'tạo công cụ nhận diện hoặc gợi ý'},
  {code:'CN13',name:'Kỹ thuật năng lượng',group:'matter',intro:'Tìm hiểu các hệ thống tạo, chuyển đổi và sử dụng năng lượng.',focus:'Hệ thống năng lượng',route:'sử dụng năng lượng hiệu quả hơn'},
  {code:'CN14',name:'Hệ thống thông tin',group:'software',intro:'Khám phá cách tổ chức dữ liệu và quy trình để hỗ trợ hoạt động của tổ chức.',focus:'Dữ liệu, quy trình và hệ thống',route:'sắp xếp thông tin để ra quyết định'},
  {code:'CN15',name:'Mạng máy tính và truyền thông dữ liệu',group:'connected',intro:'Tìm hiểu hạ tầng giúp các máy tính trao đổi dữ liệu với nhau.',focus:'Mạng và truyền dữ liệu',route:'giữ các thiết bị kết nối ổn định'},
  {code:'CN17',name:'Kỹ thuật Robot',group:'motion',intro:'Khám phá cách thiết kế và vận hành hệ thống robot.',focus:'Robot và hệ thống thông minh',route:'làm robot tương tác với môi trường'},
  {code:'CN18',name:'Thiết kế công nghiệp và đồ họa',group:'design',intro:'Khám phá hình thức, công năng và cách truyền đạt ý tưởng bằng thiết kế.',focus:'Sản phẩm và truyền thông thị giác',route:'thiết kế đồ vật dễ dùng và dễ hiểu'},
  {code:'CN19',name:'Kỹ thuật vật liệu',group:'matter',intro:'Tìm hiểu tính chất và cách phát triển vật liệu cho ứng dụng kỹ thuật.',focus:'Vật liệu và vi điện tử',route:'chọn vật liệu phù hợp cho một thiết bị'},
  {code:'CN20',name:'Khoa học dữ liệu',group:'data',intro:'Khám phá cách xử lý và phân tích dữ liệu để tìm ra hiểu biết hữu ích.',focus:'Phân tích và kỹ thuật dữ liệu',route:'tìm quy luật từ số liệu'},
  {code:'CN21',name:'Công nghệ sinh học',group:'life',intro:'Tìm hiểu cách ứng dụng khoa học sự sống trong giải pháp công nghệ.',focus:'Khoa học sự sống và công nghệ',route:'nghiên cứu một giải pháp từ sinh học'},
  // Internal identifier only: UET lists this as its 21st training major, but it has no 2026 admissions code.
  {code:'ATTT',name:'An toàn thông tin',group:'connected',intro:'Khám phá cách bảo vệ thông tin, phần mềm và hệ thống số.',focus:'An toàn phần mềm và không gian mạng',route:'giúp một hệ thống số hoạt động an toàn hơn',admissions2026:false}
];
