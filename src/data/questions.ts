import type { GroupId } from './majors.ts';

export type Option = { id: string; text: string; group?: GroupId; majors?: string[] };
export type Question = { id: string; eyebrow: string; title: string; options: Option[]; branch?: GroupId };
const q = (id:string, eyebrow:string, title:string, choices:[string,GroupId,string][]):Question => ({
  id,eyebrow,title,options:choices.map(([suffix,group,text])=>({id:`${id}-${suffix}`,group,text}))
});
export const COMMON_QUESTIONS:Question[] = [
  q('q1','Khởi hành','Nếu có một cuối tuần để làm dự án cùng bạn bè, bạn muốn thử gì?',[
    ['a','software','Làm một ứng dụng giải quyết việc thường ngày'],['b','data','Tìm quy luật trong một bộ dữ liệu thú vị'],
    ['c','connected','Kết nối các thiết bị để chúng trao đổi thông tin'],['d','motion','Lắp một cỗ máy có thể tự chuyển động']]),
  q('q2','Điểm đến','Bạn muốn góp sức vào thử thách nào nhất?',[
    ['a','built','Thiết kế một không gian hoặc kết cấu an toàn'],['b','matter','Tìm cách dùng vật liệu, năng lượng hiệu quả hơn'],
    ['c','life','Giúp cây trồng hoặc hệ sinh học phát triển tốt hơn'],['d','design','Làm một đồ vật vừa đẹp vừa dễ sử dụng']]),
  q('q3','Cách làm','Khi một ý tưởng còn mơ hồ, bạn thích bắt đầu bằng cách nào?',[
    ['a','software','Chia thành các bước rồi thử một bản phần mềm'],['b','built','Phác mô hình và xem nó hoạt động trong thực tế'],
    ['c','connected','Kiểm tra xem các phần có truyền tín hiệu cho nhau không'],['d','life','Quan sát điều kiện sống và thử thay đổi từng yếu tố']]),
  q('q4','Khám phá','Một triển lãm có bốn khu. Bạn sẽ ghé khu nào trước?',[
    ['a','data','Những phát hiện mới từ dữ liệu và AI'],['b','motion','Máy móc chuyển động và dây chuyền tự động'],
    ['c','matter','Thí nghiệm vật lý và vật liệu mới'],['d','design','Các bản vẽ và nguyên mẫu sản phẩm']]),
  q('q5','Cộng đồng','Trường học muốn cải thiện một việc. Bạn muốn nhận phần nào?',[
    ['a','software','Tạo công cụ để mọi người sử dụng thuận tiện hơn'],['b','motion','Thiết kế thiết bị tự xử lý việc lặp lại'],
    ['c','matter','Đo và giảm lượng năng lượng tiêu thụ'],['d','life','Chăm sóc khu vườn bằng giải pháp khoa học']]),
  q('q6','Góc nhìn','Điều gì khiến bạn tò mò hơn khi nhìn một sản phẩm công nghệ?',[
    ['a','data','Sản phẩm rút ra điều gì từ số liệu?'],['b','connected','Các thiết bị liên lạc với nhau ra sao?'],
    ['c','built','Nó chịu lực và hoạt động ngoài đời thế nào?'],['d','design','Vì sao nó dễ hiểu và dễ sử dụng?']]),
  q('q7','Dự án mơ ước','Nếu được chọn một dự án dài hạn, bạn sẽ chọn:',[
    ['a','software','Xây công cụ số giúp một nhóm người'],['b','data','Dùng dữ liệu để giải một câu hỏi khó'],
    ['c','built','Làm mô hình công trình hoặc thiết bị bay'],['d','design','Tạo một sản phẩm có dấu ấn riêng']]),
  q('q8','Dấu mộc cuối','Bạn muốn được nhớ đến vì đóng góp nào?',[
    ['a','connected','Giúp thế giới kết nối tin cậy hơn'],['b','motion','Giúp máy móc làm việc cùng con người'],
    ['c','matter','Tạo nền tảng vật chất và năng lượng tốt hơn'],['d','life','Ứng dụng công nghệ cho sự sống và nông nghiệp']])
];

type BranchSpec = { title:string; entries:[string,string][] };
const branchData:Record<GroupId,[BranchSpec,BranchSpec]> = {
  software:[
    {title:'Trong một sản phẩm số, phần nào khiến bạn muốn tìm hiểu sâu?',entries:[['Xây ứng dụng để nhiều người dùng','CN1'],['Tìm lời giải và thuật toán tốt hơn','CN8'],['Sắp xếp dữ liệu và quy trình của một tổ chức','CN14']]},
    {title:'Nếu chọn nhiệm vụ đầu tiên, bạn sẽ làm gì?',entries:[['Tạo một tính năng tiện ích','CN1'],['Tìm nguyên lý đằng sau cách máy tính giải bài toán','CN8'],['Thiết kế luồng thông tin để mọi người làm việc thuận lợi','CN14']]}
  ],
  data:[
    {title:'Bạn muốn dữ liệu giúp mình làm gì?',entries:[['Huấn luyện công cụ nhận diện hoặc gợi ý','CN12'],['Phân tích số liệu để hiểu một xu hướng','CN20']]},
    {title:'Thành quả nào hấp dẫn bạn hơn?',entries:[['Một mô hình học được từ ví dụ','CN12'],['Một phát hiện có thể giải thích bằng dữ liệu','CN20']]}
  ],
  connected:[
    {title:'Bên trong hệ công nghệ kết nối, bạn muốn khám phá phần nào?',entries:[['Máy tính và thiết bị nhỏ tích hợp phần cứng, phần mềm','CN2'],['Mạch điện tử và tín hiệu truyền đi','CN9'],['Mạng giúp nhiều máy trao đổi dữ liệu','CN15'],['Cách bảo vệ thông tin trong một hệ thống số','ATTT']]},
    {title:'Bạn muốn sửa vấn đề nào?',entries:[['Thiết bị xử lý chưa như ý','CN2'],['Tín hiệu bị nhiễu hoặc truyền kém','CN9'],['Đường truyền giữa các máy chưa ổn định','CN15'],['Một ứng dụng hoặc tài khoản chưa đủ an toàn','ATTT']]}
  ],
  motion:[
    {title:'Bạn muốn làm hệ thống nào?',entries:[['Thiết bị kết hợp cơ khí, điện tử và điều khiển','CN6'],['Quy trình tự vận hành chính xác','CN11'],['Robot tương tác với môi trường','CN17']]},
    {title:'Phần việc khiến bạn hào hứng hơn?',entries:[['Ghép nhiều bộ phận thành một máy hoàn chỉnh','CN6'],['Thiết kế cách hệ thống tự điều chỉnh','CN11'],['Làm robot nhận biết và hành động','CN17']]}
  ],
  built:[
    {title:'Bạn muốn áp dụng hiểu biết về lực và kết cấu ở đâu?',entries:[['Một cơ cấu hoặc bộ phận máy','CN4'],['Một công trình phục vụ cộng đồng','CN5'],['Một thiết bị bay','CN7']]},
    {title:'Nếu được chọn mô hình để thử nghiệm, bạn chọn:',entries:[['Mô hình kiểm tra độ bền và chuyển động','CN4'],['Mô hình công trình an toàn','CN5'],['Mô hình bay trong không khí','CN7']]}
  ],
  matter:[
    {title:'Trong phòng thí nghiệm, điều gì thu hút bạn?',entries:[['Dùng vật lý để đo và giải thích hiện tượng','CN3'],['Tìm cách chuyển đổi và sử dụng năng lượng','CN13'],['Khám phá tính chất vật liệu mới','CN19']]},
    {title:'Bạn muốn cải thiện yếu tố nào?',entries:[['Độ chính xác của một phép đo','CN3'],['Hiệu quả của một hệ năng lượng','CN13'],['Đặc tính của vật liệu trong thiết bị','CN19']]}
  ],
  life:[
    {title:'Bạn thích thử giải pháp nào cho sự sống?',entries:[['Ứng dụng công nghệ vào sản xuất nông nghiệp','CN10'],['Ứng dụng khoa học sự sống trong nghiên cứu','CN21']]},
    {title:'Môi trường dự án nào hấp dẫn bạn?',entries:[['Trang trại và các bài toán trồng trọt','CN10'],['Phòng thí nghiệm sinh học','CN21']]}
  ],
  design:[
    {title:'Khi thiết kế một sản phẩm, bạn muốn bắt đầu từ đâu?',entries:[['Quan sát người dùng và thử hình dáng sản phẩm','CN18'],['Phác thảo cách truyền tải ý tưởng bằng hình ảnh','CN18']]},
    {title:'Bạn muốn cải thiện điều gì ở sản phẩm?',entries:[['Công năng và cảm giác sử dụng','CN18'],['Cách trình bày trực quan và dễ hiểu','CN18']]}
  ]
};
export const BRANCH_QUESTIONS:Record<GroupId,Question[]> = Object.fromEntries(
  Object.entries(branchData).map(([group,specs])=>[group,specs.map((s,i)=>({
    id:`branch-${group}-${i+1}`,branch:group as GroupId,eyebrow:i===0?'Rẽ nhánh 01':'Rẽ nhánh 02',title:s.title,
    options:s.entries.map(([text,major],j)=>({id:`branch-${group}-${i+1}-${j}`,text,majors:[major]}))
  }))])
) as Record<GroupId,Question[]>;
export const UNKNOWN = 'unknown';
