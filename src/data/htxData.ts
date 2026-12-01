/**
 * Data Module for CÔNG TY TNHH TM&DV GIẢI PHÁP HÀNH TINH XANH (GREEN PLANET)
 * Website: htxgroup.vn
 * Slogan: "Cho hành tinh nhẹ gánh hơn."
 */

export interface NavItem {
  title: string
  href: string
  children?: { title: string; href: string }[]
}

export const companyInfo = {
  name: 'CÔNG TY TNHH TM&DV GIẢI PHÁP HÀNH TINH XANH',
  brandName: 'HÀNH TINH XANH',
  englishBrand: 'GREEN PLANET',
  shortName: 'HÀNH TINH XANH',
  abbreviation: 'GREEN PLANET (HTX)',
  slogan: 'Cho hành tinh nhẹ gánh hơn.',
  hotline: '0707 155 666',
  phoneAlt: '0707 155 666',
  email: 'admin.htxgroup@gmail.com',
  emailAlt: 'info@htxgroup.vn',
  website: 'https://htxgroup.vn',
  domain: 'htxgroup.vn',
  officeAddress: 'Tầng 4, Tòa nhà Grandeur Palace, 138 Giảng Võ, Phường Kim Mã, Quận Ba Đình, TP. Hà Nội',
  yardAddress: 'Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
  yardNote: 'Bãi tập kết & Xử lý chất thải rắn xây dựng (Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội)',
  // Exact Google Maps Embed coordinates for Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14891.802319202157!2d105.740889!3d21.096317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134552b9b71e16b%3A0x6bbfec5eb1081518!2zTmfDtSA0NiBMacOqbiBN4bqhYywgVGjGsOG7o25nIEPDoXQsIFTDonkgSOG7kywgSMOgIE7hu5lp!5e0!3m2!1svi!2s!4v1709971200000!5m2!1svi!2s',
  googleMapsDirectUrl: 'https://maps.google.com/?q=Ngõ+46+Liên+Mạc,+Thượng+Cát,+Hà+Nội',
  facebook: 'https://facebook.com/htxgroup.vn',
  zalo: 'https://zalo.me/0707155666',
}

export const companyVision =
  'Trở thành một trong những doanh nghiệp hàng đầu trong lĩnh vực chất thải rắn xây dựng và vật liệu tái chế, góp phần phát triển kinh tế tuần hoàn trong ngành xây dựng.'

export const companyMission =
  'Đưa vật liệu tái chế từ chất thải rắn xây dựng ứng dụng rộng rãi vào công trình và san lấp mặt bằng; cung cấp các giải pháp và nguồn vật liệu phù hợp với nhu cầu khách hàng.'

export const coreValues = [
  {
    key: 'TÍN',
    title: 'Giữ vững cam kết',
    tags: ['Chất lượng', 'An toàn', 'Cam kết', 'Trách nhiệm', 'Tin cậy'],
  },
  {
    key: 'TÂM',
    title: 'Hợp tác bằng sự chân thành',
    tags: ['Trung thực', 'Minh bạch', 'Hợp tác', 'Tôn trọng', 'Nhiệt huyết'],
  },
  {
    key: 'TINH',
    title: 'Làm việc hiệu quả',
    tags: ['Hiệu quả', 'Lành nghề', 'Sáng tạo', 'Chính xác', 'Kỷ luật'],
  },
]

export const companyStrengths = [
  {
    title: 'Tiềm lực tài chính',
    desc: 'Nguồn lực tài chính là nền tảng để chủ động thu xếp vốn, tổ chức đơn hàng và xây dựng kế hoạch cung ứng phù hợp với từng dự án.',
  },
  {
    title: 'Quan hệ trong và ngoài nước',
    desc: 'Các mối quan hệ đã được thiết lập với những tập đoàn lớn mở ra cơ hội kết nối nguồn hàng, trao đổi công nghệ và phát triển hợp tác dài hạn.',
  },
]

export const partnersData = [
  {
    name: 'Công ty Cổ phần Phát triển BĐS Văn Phú',
    shortName: 'Văn Phú - Invest',
    logo: '/images/partners/logo-van-phu.png',
  },
  {
    name: 'Công ty Cổ phần Thiết kế & Xây dựng Compa',
    shortName: 'Compa Design & Construction',
    logo: '/images/partners/logo-compa.png',
  },
  {
    name: 'Công ty TNHH Phát triển Tài nguyên Kênh đào Bình Lục Quảng Tây',
    shortName: 'Tài nguyên Kênh đào Bình Lục Quảng Tây',
    logo: '/images/partners/logo-binh-luc-quang-tay.png',
  },
]

export const navigationItems: NavItem[] = [
  {
    title: 'Trang Chủ',
    href: '/',
  },
  {
    title: 'Về chúng tôi',
    href: '/gioi-thieu',
    children: [
      { title: 'Tổng quan doanh nghiệp', href: '/gioi-thieu' },
      { title: 'Hồ sơ năng lực', href: '/ho-so-nang-luc' },
      { title: 'Kiểm soát chất lượng', href: '/chat-luong' },
      { title: 'Chính sách bảo mật', href: '/chinh-sach-bao-mat' },
      { title: 'Điều kiện giao dịch', href: '/dieu-kien-giao-dich' },
    ],
  },
  {
    title: 'Dịch vụ',
    href: '/dich-vu',
    children: [
      { title: 'Tất cả dịch vụ', href: '/dich-vu' },
      { title: 'Thu gom tại công trình', href: '/dich-vu/thu-gom' },
      { title: 'Vận chuyển chất thải', href: '/dich-vu/van-chuyen' },
      { title: 'Tiếp nhận & Tập kết tại bãi', href: '/dich-vu/tiep-nhan-tap-ket' },
      { title: 'Phân loại, xử lý & tái chế', href: '/dich-vu/phan-loai-tai-che' },
    ],
  },
  {
    title: 'Vật liệu',
    href: '/vat-lieu',
    children: [
      { title: 'Danh mục vật liệu', href: '/vat-lieu' },
      { title: 'Đá 1×2 xây dựng', href: '/vat-lieu/da-1x2' },
      { title: 'Cấp phối đá dăm', href: '/vat-lieu/cap-phoi-da-dam' },
      { title: 'Cát bê tông rửa sạch', href: '/vat-lieu/cat-be-tong' },
      { title: 'Cát xây tô', href: '/vat-lieu/cat-xay-to' },
      { title: 'Cát san lấp', href: '/vat-lieu/cat-san-lap' },
      { title: 'Cốt liệu tái chế (RCA)', href: '/vat-lieu/cot-lieu-tai-che' },
    ],
  },
  {
    title: 'Năng lực',
    href: '/nang-luc',
    children: [
      { title: 'Tổng quan năng lực', href: '/nang-luc' },
      { title: 'Bãi tập kết Ngõ 46 Liên Mạc', href: '/co-so/bai-tap-ket-lien-mac' },
      { title: 'Thiết bị & Đội xe', href: '/thiet-bi' },
      { title: 'Công nghệ tái chế', href: '/cong-nghe' },
    ],
  },
  {
    title: 'Tin tức & Báo chí',
    href: '/tin-tuc',
    children: [
      { title: 'Tin tức & Pháp lý mới nhất', href: '/tin-tuc' },
      { title: 'Thông tư & Nghị định CTRXD', href: '/tin-tuc?cat=phap-ly' },
      { title: 'Điểm tin Báo chí ngành', href: '/bao-chi' },
      { title: 'Thư viện hình ảnh', href: '/thu-vien' },
      { title: 'Tài liệu kỹ thuật', href: '/tai-lieu' },
      { title: 'Hỏi đáp (FAQ)', href: '/cau-hoi-thuong-gap' },
    ],
  },
  {
    title: 'Liên hệ',
    href: '/lien-he',
  },
]

export const homeHeroSlides = [
  {
    id: 1,
    image: '/images/banner-htx-engineers-crusher.jpg',
    badge: 'Kỹ sư Việt Nam & Chuyên gia quốc tế',
    title: 'Giải pháp thu gom & tái chế chất thải rắn xây dựng',
    desc: 'Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh với đội ngũ kỹ sư Việt Nam cùng chuyên gia quốc tế tiên phong mô hình xử lý trạc thải tuần hoàn khép kín, kết nối nguồn vật liệu xanh cho công trình Thủ đô.',
    primaryCtaText: 'Yêu cầu thu gom',
    primaryCtaLink: '/yeu-cau-bao-gia?type=thu-gom',
    secondaryCtaText: 'Tìm vật liệu',
    secondaryCtaLink: '/vat-lieu',
  },
  {
    id: 2,
    image: '/images/banner-htx-international-team.jpg',
    badge: 'Đội ngũ chuyên nghiệp',
    title: 'Hợp tác kỹ thuật & Đội xe vận chuyển đạt chuẩn',
    desc: 'Hệ thống xe ben phủ bạt cơ học kín 100%, đăng kiểm tiêu chuẩn, giám sát hiện trường chặt chẽ bởi đội ngũ kỹ sư chuyên ngành, đáp ứng mọi tiến độ thi công hạ tầng đô thị.',
    primaryCtaText: 'Báo giá vận chuyển',
    primaryCtaLink: '/yeu-cau-bao-gia?type=thu-gom',
    secondaryCtaText: 'Xem dịch vụ',
    secondaryCtaLink: '/dich-vu/van-chuyen',
  },
  {
    id: 3,
    image: '/images/banner-htx-facility-eco.jpg',
    badge: 'Cơ sở tiếp nhận hiện đại',
    title: 'Bãi tập kết & Xử lý tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
    desc: 'Tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty liên tục 24/7, đường ven đê rộng rãi cho các đoàn xe ben 2.5T đến 30T và xe đầu kéo tiếp cận thuận lợi.',
    primaryCtaText: 'Đăng ký vào bãi',
    primaryCtaLink: '/yeu-cau-bao-gia?type=dua-vao-bai',
    secondaryCtaText: 'Xem vị trí & bản đồ',
    secondaryCtaLink: '/co-so/bai-tap-ket-lien-mac',
  },
]

export const servicesData = [
  {
    slug: 'thu-gom',
    name: 'Thu gom chất thải xây dựng tại công trình',
    shortDesc: 'Khảo sát hiện trường, lập biện pháp thi công, đưa nhân công và máy móc xúc dọn trạc thải, bê tông phế liệu tận chân công trình.',
    iconName: 'Truck',
    image: '/images/service-htx-thugom.jpg',
    targetCustomers: 'Chủ đầu tư, tổng thầu xây dựng, đơn vị cải tạo sửa chữa công trình dân dụng & công nghiệp.',
    scope: 'Toàn địa bàn Hà Nội và các khu đô thị lân cận.',
    acceptedWaste: ['Gạch ngói vỡ', 'Bê tông khối móng tháo dỡ', 'Vữa xi măng thừa', 'Xà bần cải tạo'],
    process: [
      'Tiếp nhận yêu cầu và tọa độ công trình qua hotline 0707 155 666',
      'Cán bộ kỹ thuật khảo sát hiện trường, khối lượng và điều kiện đường tiếp cận',
      'Lập phương án thu gom, điều phối máy xúc gầu kẹp và xe ben tương thích',
      'Thi công xúc dọn, vệ sinh mặt bằng, đảm bảo an toàn lao động và không rơi vãi',
      'Ký biên bản giao nhận khối lượng và bàn giao mặt bằng hoàn thiện'
    ]
  },
  {
    slug: 'van-chuyen',
    name: 'Vận chuyển chất thải xây dựng chuyên dụng',
    shortDesc: 'Đội ngũ xe ben đa tải trọng từ 2.5T đến 30T, thùng xe kín có bạt phủ cơ học, tuân thủ nghiêm ngặt quy định môi trường đô thị.',
    iconName: 'Navigation',
    image: '/images/service-htx-vanchuyen.jpg',
    targetCustomers: 'Các dự án phá dỡ, công trình thi công tầng hầm, giải phóng mặt bằng hạ tầng giao thông.',
    scope: 'Các tuyến đường được cấp phép lưu hành xe tải tại Hà Nội.',
    acceptedWaste: ['Đất đào móng', 'Chất thải rắn tháo dỡ công trình', 'Bê tông vụn', 'Đá dăm phế thải'],
    process: [
      'Tiếp nhận lộ trình di chuyển và khung giờ xe chạy phù hợp',
      'Kiểm tra tình trạng thùng bạt và vệ sinh lốp xe trước khi rời công trường',
      'Giám sát lộ trình GPS đảm bảo vận chuyển đúng điểm tập kết hợp pháp',
      'Đổ thải đúng vị trí quy định tại Bãi Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
      'Xuất biên bản đối soát và xác nhận khối lượng vận chuyển tại bãi chính quy của công ty'
    ]
  },
  {
    slug: 'tiep-nhan-tap-ket',
    name: 'Tiếp nhận & Tập kết chất thải rắn tại bãi Liên Mạc',
    shortDesc: 'Tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội, tiếp nhận phương tiện 24/7.',
    iconName: 'Warehouse',
    image: '/images/service-htx-tiepnhan.jpg',
    targetCustomers: 'Các đơn vị vận tải, đội xe tư nhân, nhà thầu xây dựng có nhu cầu đổ thải hợp pháp.',
    scope: 'Bãi tập kết Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội.',
    acceptedWaste: ['Bê tông tháo dỡ', 'Trạc thải gạch đá', 'Vữa xi măng', 'Đất đào sạch'],
    process: [
      'Phương tiện đến cổng bãi tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
      'Điều phối viên hướng dẫn xe vào bãi chính quy được cấp phép để kiểm tra và phân loại sơ bộ',
      'Hướng dẫn xe vào phân khu đổ quy định theo từng loại chất thải',
      'Nghiệm thu khối lượng và lập biên bản giao nhận tiếp nhận tại bãi chính quy của công ty',
      'Phát hành phiếu xuất nhập bãi có xác nhận'
    ]
  },
  {
    slug: 'phan-loai-tai-che',
    name: 'Phân loại, xử lý & nghiền sàng tái chế',
    shortDesc: 'Ứng dụng dây chuyền nghiền kẹp hàm và sàng phân tầng, tách lọc cốt thép và rác tạp, tạo ra cốt liệu tái chế chất lượng cao thay thế cát đá tự nhiên.',
    iconName: 'RefreshCw',
    image: '/images/service-htx-taiche.jpg',
    targetCustomers: 'Dự án giao thông, công trình san nền, nhà máy sản xuất gạch không nung, công trình xanh ESG.',
    scope: 'Nhà máy xử lý & nghiền sàng tại bãi Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội.',
    acceptedWaste: ['Bê tông cốt thép phế thải', 'Đá tảng', 'Gạch vụn công trình'],
    process: [
      'Máy xúc lắp búa phá đá đập sơ cấp các khối bê tông quá khổ',
      'Máy kẹp hàm gắp phân tách cốt thép ra khỏi bê tông phế liệu',
      'Đưa phế liệu vào phễu cấp liệu máy nghiền đập thứ cấp',
      'Băng tải từ tính tự động hút sạch mạt sắt kim loại còn sót lại',
      'Sàng rung phân tách thành các cỡ hạt tiêu chuẩn: Cốt liệu 0-5mm, 10-25mm, cấp phối'
    ]
  }
]

export const productsData = [
  {
    slug: 'da-1x2',
    name: 'Đá 1×2 (Đá xây dựng bê tông)',
    category: 'Đá xây dựng',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá',
    unit: 'm³ / Tấn',
    specification: 'Cỡ hạt 10×25mm đến 10×28mm, đá dăm xanh xám sàng sạch bụi sét, hàm lượng hạt thoi dẹt thấp',
    applications: 'Đổ bê tông dầm, sàn, móng nhà cao tầng, cọc khoan nhồi, đường băng sân bay',
    image: '/images/materials-da-1x2.jpg',
    isRecycled: false
  },
  {
    slug: 'cap-phoi-da-dam',
    name: 'Cấp phối đá dăm (Loại 1 & Loại 2)',
    category: 'Đá xây dựng',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá',
    unit: 'm³ / Tấn',
    specification: 'Cỡ hạt từ 0 đến 37.5mm, cấp phối hạt liên tục đạt chuẩn đầm nén TCVN 8859:2011',
    applications: 'Làm lớp móng trên (Base) và móng dưới (Subbase) cho kết cấu đường giao thông, bến bãi',
    image: '/images/materials-capphoida.jpg',
    isRecycled: false
  },
  {
    slug: 'cat-be-tong',
    name: 'Cát bê tông (Cát vàng rửa sạch)',
    category: 'Cát xây dựng',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá',
    unit: 'm³ / Tấn',
    specification: 'Mô-đun độ lớn 2.0 - 3.3, cát vàng hạt to khai thác tự nhiên, rửa sạch bùn bụi < 1.5%',
    applications: 'Trộn bê tông thương phẩm mác cao, bê tông đúc sẵn, kết cấu chịu lực',
    image: '/images/materials-catbetong.jpg',
    isRecycled: false
  },
  {
    slug: 'cat-xay-to',
    name: 'Cát xây tô (Cát xây trát tường)',
    category: 'Cát xây dựng',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá',
    unit: 'm³ / Tấn',
    specification: 'Mô-đun độ lớn 1.0 - 1.5, sàng lọc sạch hoàn toàn sỏi cuội, độ mịn đồng đều',
    applications: 'Trộn vữa xây gạch, trát tường nội ngoại thất phẳng mịn chống nứt rạn chân chim',
    image: '/images/materials-catxayto.jpg',
    isRecycled: false
  },
  {
    slug: 'cat-san-lap',
    name: 'Cát san lấp mặt bằng',
    category: 'Cát xây dựng',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá',
    unit: 'm³ / Tấn',
    specification: 'Cát đen san nền, độ đầm chặt K90 - K95, hệ số thấm và thoát nước ổn định',
    applications: 'San lấp mặt bằng khu công nghiệp, móng công trình nhà xưởng, gia cố nền đất yếu',
    image: '/images/materials-catsanlap.jpg',
    isRecycled: false
  },
  {
    slug: 'cot-lieu-tai-che',
    name: 'Cốt liệu bê tông tái chế (RCA)',
    category: 'Vật liệu tái chế',
    status: 'draft',
    verified: false,
    price: 'Liên hệ báo giá ưu đãi',
    unit: 'm³ / Tấn',
    specification: 'Sản xuất 100% từ bê tông phế thải nghiền sàng, phân loại hạt 0-40mm, sạch sắt thép',
    applications: 'Tôn nền công trình xanh, đắp nền đường nội bộ, gia cố móng, giải pháp giảm phát thải CO2',
    image: '/images/materials-cotlieutaiche.jpg',
    isRecycled: true
  }
]

export const facilitiesData = [
  {
    id: 'bai-lien-mac',
    slug: 'bai-tap-ket-lien-mac',
    name: 'Bãi tập kết & Xử lý chất thải rắn xây dựng Hành Tinh Xanh',
    address: 'Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
    note: 'Bãi tập kết & Xử lý chất thải rắn xây dựng (Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội)',
    image: '/images/facility-lienmac.jpg',
    coordinates: '21.0963° N, 105.7485° E',
    openingHours: 'Hoạt động tiếp nhận 24/7 (Cả ngày Lễ & Chủ Nhật)',
    roadAccess: 'Đường ven đê Liên Mạc mở rộng, xe ben 3 chân, 4 chân, xe đầu kéo tiếp cận thuận lợi',
    weighbridge: 'Tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty',
    acceptedMaterials: [
      'Bê tông khối, dầm cột tháo dỡ công trình',
      'Gạch vỡ, vữa vụn, trạc xà bần xây dựng',
      'Đất đào móng công trình sạch'
    ],
    equipment: [
      'Dây chuyền máy nghiền kẹp hàm di động',
      'Máy sàng rung 3 tầng phân cấp cốt liệu',
      'Máy xúc bánh xích gầu kẹp chuyên dụng',
      'Hệ thống phun sương dập bụi áp lực cao'
    ]
  }
]

export const equipmentData = [
  {
    slug: 'may-nghien-kep-ham',
    name: 'Dây chuyền máy nghiền kẹp hàm cơ động',
    role: 'Nghiền đập thô bê tông khối lớn thành cốt liệu cỡ hạt theo yêu cầu',
    status: 'Đang vận hành tại bãi Liên Mạc',
    image: '/images/equip-htx-crusher.jpg',
    features: ['Công suất nghiền 120-180 tấn/giờ', 'Cửa nạp rộng nhận khối bê tông kích thước lớn', 'Tích hợp băng tải từ tính tách kim loại']
  },
  {
    slug: 'may-sang-rung',
    name: 'Trạm máy sàng rung phân cấp cốt liệu',
    role: 'Phân loại hỗn hợp nghiền thành đá 1x2, mạt đá, và cấp phối dăm',
    status: 'Đang vận hành',
    image: '/images/equip-htx-screen.jpg',
    features: ['3 tầng lưới sàng kích thước linh hoạt', 'Độ phân tách hạt chuẩn xác', 'Chống bít tắc hiệu quả']
  },
  {
    slug: 'doi-xe-ben',
    name: 'Đội xe tải ben 3 chân & 4 chân vận chuyển',
    role: 'Vận chuyển thu gom phế thải công trình và giao hàng vật liệu',
    status: 'Sẵn sàng điều động 24/7',
    image: '/images/equip-htx-fleet.jpg',
    features: ['Thùng xe phủ bạt kéo cơ học chống bụi', 'Đầy đủ đăng kiểm và giấy phép lưu hành đô thị', 'Giám sát lộ trình GPS thời gian thực']
  },
  {
    slug: 'may-xuc-gau-kep',
    name: 'Máy xúc bánh xích gầu kẹp thủy lực',
    role: 'Bốc dỡ, nạp phễu và phân tách sắt thép cốt bê tông tại bãi',
    status: 'Đang vận hành',
    image: '/images/equip-htx-excavator.jpg',
    features: ['Gầu kẹp xoay linh hoạt 360 độ', 'Lực bóp mạnh mẽ bẻ gãy kết cấu bê tông', 'Hiệu suất nạp liệu liên tục']
  }
]

export const faqList = [
  {
    question: 'Bãi tập kết Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội tiếp nhận những loại chất thải nào?',
    category: 'Tiếp nhận',
    answer: 'Chúng tôi tiếp nhận chất thải rắn xây dựng không nguy hại gồm: bê tông tháo dỡ, gạch đá vỡ, trạc xà bần cải tạo, vữa xi măng thừa và đất đào móng sạch. Bãi không tiếp nhận rác thải sinh hoạt, hóa chất độc hại hoặc amiăng.'
  },
  {
    question: 'Quy trình đưa xe chở trạc thải vào đổ tại bãi Liên Mạc như thế nào?',
    category: 'Vận hành',
    answer: 'Lái xe đưa phương tiện đến cổng bãi tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội. Điều phối viên hướng dẫn xe vào tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty, tiến hành kiểm tra, hướng dẫn vị trí đổ thải và lập biên bản giao nhận xác nhận khối lượng đầy đủ hợp pháp.'
  },
  {
    question: 'Hành Tinh Xanh có cung cấp dịch vụ thu gom trọn gói tại chân công trình không?',
    category: 'Dịch vụ',
    answer: 'Có. Chúng tôi nhận khảo sát và cung cấp giải pháp trọn gói: bố trí nhân công, máy xúc gầu kẹp dọn trạc thải, bốc lên xe ben và vận chuyển về bãi xử lý đúng quy định.'
  },
  {
    question: 'Cốt liệu bê tông tái chế (RCA) có đảm bảo chất lượng cho công trình không?',
    category: 'Vật liệu',
    answer: 'Cốt liệu tái chế của chúng tôi được sản xuất qua quy trình nghiền đập và sàng lọc kỹ lưỡng, tách sạch cốt thép và tạp chất. Sản phẩm đặc biệt thích hợp làm lớp móng đường nội bộ, tôn nền bãi xe, san lấp móng công trình xanh giúp giảm chi phí và bảo vệ tài nguyên.'
  },
  {
    question: 'Cách thức liên hệ khảo sát và nhận báo giá nhanh nhất?',
    category: 'Báo giá',
    answer: 'Quý khách vui lòng gọi Hotline 24/7: 0707 155 666 hoặc gửi thông tin qua form "Yêu cầu báo giá" trên website htxgroup.vn để được phản hồi trong vòng 30 phút.'
  }
]

export type NewsCategory = 'phap-ly' | 'bao-chi' | 'hoat-dong'

export interface NewsArticle {
  slug: string
  category: NewsCategory
  categoryLabel: string
  docNumber?: string
  sourceName?: string
  date: string
  image: string
  title: string
  excerpt: string
  content: string
}

export const newsArticles: NewsArticle[] = [
  {
    slug: 'quyet-dinh-164-2026-qd-ubnd-ha-noi-dinh-muc-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Thông tư & Nghị định',
    docNumber: '164/2026/QĐ-UBND',
    sourceName: 'UBND TP Hà Nội',
    date: '23/11/2026',
    image: '/images/equip-htx-crusher.jpg',
    title: 'Quyết định 164/2026/QĐ-UBND của UBND TP Hà Nội: Đột phá định mức kinh tế - kỹ thuật sản xuất vật liệu tái chế từ CTRXD',
    excerpt: 'UBND TP Hà Nội chính thức ban hành 03 mã định mức TC.0001, TC.0002 và TC.0003 cho công tác nghiền sàng tái chế phế thải phá dỡ công trình, tháo gỡ điểm nghẽn dự toán và thanh quyết toán vật liệu tái chế.',
    content: `<p>Ngày <strong>23/11/2026</strong>, Ủy ban nhân dân Thành phố Hà Nội đã chính thức ban hành <strong>Quyết định số 164/2026/QĐ-UBND</strong> quy định định mức kinh tế - kỹ thuật công tác sản xuất vật liệu tái chế từ chất thải rắn xây dựng (CTRXD) trong hoạt động phá dỡ công trình bằng dây chuyền máy nghiền sàng di động.</p>
    <h2>1. Chính thức thiết lập 03 nhóm mã định mức pháp lý</h2>
    <p>Quyết định 164/2026/QĐ-UBND giải quyết triệt để rào cản lớn nhất lâu nay khi lập, thẩm định dự toán và nghiệm thu thanh quyết toán vật liệu tái chế trên địa bàn Thủ đô thông qua 03 nhóm mã định mức rõ ràng:</p>
    <ul>
      <li><strong>Mã TC.0001:</strong> Sản xuất vật liệu san lấp tái chế từ phế thải phá dỡ công trình.</li>
      <li><strong>Mã TC.0002:</strong> Sản xuất vật liệu cấp phối tái chế từ CTRXD làm lớp móng đường giao thông đô thị.</li>
      <li><strong>Mã TC.0003:</strong> Sản xuất cốt liệu lớn tái chế cho bê tông từ phế thải phá dỡ công trình.</li>
    </ul>
    <h2>2. Yêu cầu kỹ thuật bắt buộc đối với nguyên liệu đầu vào & đầu ra</h2>
    <ul>
      <li>CTRXD đưa vào nghiền sàng bắt buộc phải được phân loại trước khi tái chế, kích thước đầu vào phù hợp với thiết bị (nhỏ hơn 600mm đối với dây chuyền nghiền di động) và <strong>tuyệt đối không lẫn chất thải nguy hại hay rác sinh hoạt</strong>.</li>
      <li>Sản phẩm vật liệu tái chế đầu ra phải được lấy mẫu thí nghiệm, kiểm tra chất lượng đạt tiêu chuẩn kỹ thuật tương ứng trước khi đưa vào san lấp, làm lớp móng đường hoặc trộn bê tông.</li>
    </ul>
    <h2>3. Ý nghĩa đối với Chủ đầu tư & Nhà thầu tại Hà Nội</h2>
    <p>Việc ban hành định mức chính thức tạo hành lang pháp lý minh bạch để các chủ đầu tư, ban quản lý dự án và tổng thầu tự tin đưa cốt liệu bê tông tái chế (RCA) vào hồ sơ dự toán, vừa tiết giảm 15–30% chi phí vật tư vừa tuân thủ mục tiêu kinh tế tuần hoàn của Thành phố.</p>`
  },
  {
    slug: 'chi-thi-18-ct-ubnd-ha-noi-tang-cuong-quan-ly-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Thông tư & Nghị định',
    docNumber: '18/CT-UBND',
    sourceName: 'UBND TP Hà Nội',
    date: '27/07/2026',
    image: '/images/service-htx-tiepnhan.jpg',
    title: 'Chỉ thị 18/CT-UBND của Chủ tịch UBND TP Hà Nội: Siết chặt quản lý, chấm dứt đổ trộm và ưu tiên tái chế CTRXD',
    excerpt: 'Quán triệt phương châm "6 rõ, 1 xuyên suốt", Chỉ thị 18/CT-UBND yêu cầu chấm dứt tình trạng đổ trộm phế thải xây dựng, gắn trách nhiệm người đứng đầu và thúc đẩy tái chế ngay tại nguồn.',
    content: `<p>Ngày <strong>27/07/2026</strong>, Chủ tịch UBND TP Hà Nội ký ban hành <strong>Chỉ thị số 18/CT-UBND</strong> về việc tăng cường công tác quản lý, xử lý, gia cố và tái chế chất thải rắn xây dựng tận dụng cho các công trình trên địa bàn Thành phố.</p>
    <h2>1. Phương châm hành động "6 rõ, 1 xuyên suốt"</h2>
    <p>Chỉ thị yêu cầu các sở, ngành và chính quyền cơ sở triển khai đồng bộ theo nguyên tắc: <em>rõ người, rõ việc, rõ thời gian, rõ trách nhiệm, rõ sản phẩm, rõ hiệu quả</em> và <em>một nhiệm vụ – một đầu mối xuyên suốt</em> trong toàn bộ vòng đời phát sinh, vận chuyển và xử lý CTRXD.</p>
    <h2>2. Chấm dứt đổ trộm & siết chặt trách nhiệm địa bàn</h2>
    <ul>
      <li>Chính quyền địa phương (UBND cấp xã, phường) chịu trách nhiệm trực tiếp nếu để xảy ra tình trạng tập kết, đổ trộm phế thải xây dựng sai quy định tại các khu đất trống, hành lang đê điều, sông ngòi, kênh mương.</li>
      <li>Các chủ đầu tư và đơn vị thi công bắt buộc ký hợp đồng chuyển giao phế thải với đơn vị có năng lực vận chuyển và bãi tiếp nhận hợp pháp, đầy đủ biên bản nghiệm thu khối lượng.</li>
    </ul>
    <h2>3. Ưu tiên tái chế ngay tại nguồn & sử dụng lại cho hạ tầng</h2>
    <p>Thành phố khuyến khích mạnh mẽ việc phân loại, nghiền sàng tại chỗ hoặc đưa về các cơ sở tái chế tập trung để sản xuất cốt liệu san lấp, cấp phối móng đường phục vụ trực tiếp các dự án hạ tầng trọng điểm của Thủ đô.</p>`
  },
  {
    slug: 'nghi-dinh-05-2025-nd-cp-va-thong-tu-07-2025-tt-btnmt-luat-bvmt',
    category: 'phap-ly',
    categoryLabel: 'Thông tư & Nghị định',
    docNumber: '05/2025/NĐ-CP & 07/2025/TT-BTNMT',
    sourceName: 'Chính phủ • Bộ TN&MT',
    date: '28/02/2025',
    image: '/images/quality-lab.jpg',
    title: 'Điểm mới Nghị định 05/2025/NĐ-CP & Thông tư 07/2025/TT-BTNMT về quản lý chất thải và hồ sơ môi trường dự án xây dựng',
    excerpt: 'Cập nhật các quy định sửa đổi Nghị định 08/2022/NĐ-CP và Thông tư 02/2022/TT-BTNMT về phân cấp thẩm định ĐTM, khu vực lưu giữ tạm thời CTRXD và kiểm soát dòng thải công trường.',
    content: `<p>Đầu năm 2025, Chính phủ ban hành <strong>Nghị định số 05/2025/NĐ-CP</strong> (có hiệu lực ngày 06/01/2025, sửa đổi bổ sung Nghị định 08/2022/NĐ-CP) cùng <strong>Thông tư số 07/2025/TT-BTNMT</strong> (ngày 28/02/2025, sửa đổi bổ sung Thông tư 02/2022/TT-BTNMT) nhằm hoàn thiện hệ thống hướng dẫn thi hành <strong>Luật Bảo vệ môi trường 2020</strong>.</p>
    <h2>1. Điểm mới nổi bật của Nghị định 05/2025/NĐ-CP</h2>
    <ul>
      <li><strong>Cải cách thủ tục & phân cấp mạnh mẽ:</strong> Phân cấp thẩm quyền thẩm định báo cáo đánh giá tác động môi trường (ĐTM) từ cấp Bộ sang UBND cấp tỉnh đối với nhiều nhóm dự án đầu tư công và hạ tầng.</li>
      <li><strong>Kiểm soát chặt chẽ khu lưu giữ chất thải công trường:</strong> Bổ sung yêu cầu rõ ràng về hồ sơ môi trường, giấy phép môi trường và hạ tầng lưu giữ tạm thời chất thải rắn thông thường (bao gồm CTRXD) tách biệt hoàn toàn với chất thải nguy hại.</li>
    </ul>
    <h2>2. Yêu cầu khai báo theo Thông tư 07/2025/TT-BTNMT</h2>
    <ul>
      <li>Trong hồ sơ ĐTM và Giấy phép môi trường dự án đầu tư xây dựng, chủ đầu tư phải thể hiện rõ quy mô, vị trí và biện pháp bảo vệ môi trường đối với khu lưu giữ tạm thời chất thải rắn xây dựng phát sinh từ quá trình khảo sát, phá dỡ, cải tạo và thi công.</li>
      <li>Khuyến khích cơ sở sản xuất, kinh doanh thực hiện tự kiểm toán môi trường định kỳ đối với công tác quản lý chất thải và sử dụng hiệu quả tài nguyên.</li>
    </ul>`
  },
  {
    slug: 'nghi-dinh-45-2022-nd-cp-xu-phat-do-trom-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Thông tư & Nghị định',
    docNumber: '45/2022/NĐ-CP',
    sourceName: 'Chính phủ • Luật BVMT 2020',
    date: '15/05/2025',
    image: '/images/service-htx-vanchuyen.jpg',
    title: 'Điều 26 Nghị định 45/2022/NĐ-CP: Mức xử phạt rất nặng hành vi đổ trộm chất thải rắn xây dựng và vận chuyển rơi vãi',
    excerpt: 'Tổ chức vi phạm bị phạt gấp 02 lần mức phạt cá nhân (lên đến hàng trăm triệu đồng), buộc khôi phục hiện trạng ban đầu và chịu toàn bộ chi phí thu gom, xử lý về bãi hợp pháp.',
    content: `<p>Căn cứ <strong>Điều 64 Luật Bảo vệ môi trường 2020</strong>, chủ đầu tư và nhà thầu thi công bắt buộc phải thu gom, vận chuyển và chuyển giao chất thải rắn xây dựng đúng địa điểm quy hoạch. Mọi hành vi đổ trộm hoặc vận chuyển gây rơi vãi đều bị xử phạt nghiêm theo <strong>Nghị định số 45/2022/NĐ-CP</strong>.</p>
    <h2>1. Khung xử phạt hành chính theo Điều 26 Nghị định 45/2022/NĐ-CP</h2>
    <ul>
      <li>Hành vi chôn, lấp, đổ, thải chất thải rắn thông thường (bao gồm xà bần, bê tông vỡ, đất đá xây dựng) trái quy định có mức phạt tiền lũy tiến theo khối lượng vi phạm, có thể lên tới <strong>hàng trăm triệu đồng</strong> đối với khối lượng lớn hoặc đổ tại khu vực nhạy cảm (vỉa hè, lòng đường, ao hồ, hành lang sông).</li>
      <li><strong>Lưu ý đối với doanh nghiệp/nhà thầu:</strong> Mức phạt tiền áp dụng đối với tổ chức <strong>bằng 02 lần</strong> mức phạt tiền đối với cá nhân cho cùng một hành vi vi phạm.</li>
      <li>Phương tiện vận chuyển chất thải xây dựng không che chắn bạt kín, để đất đá rơi vãi ra đường giao thông cũng bị xử phạt riêng theo quy định bảo vệ môi trường và an toàn giao thông.</li>
    </ul>
    <h2>2. Biện pháp khắc phục hậu quả bắt buộc</h2>
    <ul>
      <li>Buộc khôi phục lại tình trạng môi trường ban đầu tại khu vực đổ thải trái phép.</li>
      <li>Buộc tự chi trả toàn bộ chi phí bốc xúc, vận chuyển và xử lý khối lượng chất thải về bãi tiếp nhận được cơ quan nhà nước có thẩm quyền cấp phép.</li>
    </ul>
    <p>Lựa chọn đơn vị vận chuyển phủ bạt kín và bãi tiếp nhận chính quy như <strong>Bãi Ngõ 46 Liên Mạc – Thượng Cát (Hành Tinh Xanh)</strong> giúp chủ đầu tư có đầy đủ biên bản giao nhận, hóa đơn VAT và loại bỏ hoàn toàn rủi ro pháp lý.</p>`
  },
  {
    slug: 'thong-tu-08-2017-tt-bxd-nguyen-tac-phan-loai-quan-ly-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Thông tư & Nghị định',
    docNumber: '08/2017/TT-BXD',
    sourceName: 'Bộ Xây dựng',
    date: '10/03/2025',
    image: '/images/service-htx-thugom.jpg',
    title: 'Thông tư 08/2017/TT-BXD & Nguyên tắc cốt lõi phân loại, lưu giữ và chuyển giao chất thải rắn xây dựng tại công trường',
    excerpt: 'Hướng dẫn phân loại 3 nhóm CTRXD ngay tại nguồn (tái sử dụng/tái chế, chôn lấp, nguy hại), quy tắc không trộn lẫn và điều kiện phương tiện vận chuyển hợp chuẩn.',
    content: `<p><strong>Thông tư số 08/2017/TT-BXD</strong> của Bộ Xây dựng là văn bản nền tảng đặt ra các nguyên tắc kỹ thuật cốt lõi về quản lý chất thải rắn xây dựng, hiện vẫn được các địa phương kế thừa và cụ thể hóa trong các quy chế quản lý CTRXD kết hợp với Luật Bảo vệ môi trường 2020.</p>
    <h2>1. Nguyên tắc phân loại CTRXD ngay tại nguồn phát sinh</h2>
    <ul>
      <li><strong>Nhóm có khả năng tái chế, tái sử dụng:</strong> Bê tông khối, gạch vỡ, đá dăm, cốt thép, kim loại, gỗ, nhựa sạch — ưu tiên đưa vào nghiền sàng sản xuất cốt liệu tái sinh (RCA) hoặc tái sử dụng san lấp.</li>
      <li><strong>Nhóm không có khả năng tái chế:</strong> Đất đá tạp chất không đạt tiêu chuẩn tái chế phải được chuyển tới điểm xử lý, chôn lấp theo quy hoạch.</li>
      <li><strong>Chất thải nguy hại phát sinh khi thi công:</strong> Giẻ lau dính dầu mỡ, thùng sơn, hóa chất, bóng đèn huỳnh quang... <em>tuyệt đối không trộn lẫn</em> vào chất thải xây dựng thông thường (nếu để lẫn mà không tách được, toàn bộ khối lượng phải xử lý như chất thải nguy hại với chi phí rất cao).</li>
    </ul>
    <h2>2. Lưu giữ tạm thời & Chuyển giao đúng quy định</h2>
    <p>Phế thải phải được lưu giữ gọn trong phạm vi công trường, có che chắn bụi và không đổ ra vỉa hè hay cống thoát nước. Khi vận chuyển phải sử dụng xe chuyên dụng thùng kín phủ bạt, tuân thủ khung giờ và chuyển giao cho cơ sở tiếp nhận, tái chế hợp pháp.</p>`
  },
  {
    slug: 'ha-noi-3400-tan-ctrxd-ngay-lo-trinh-2030-bat-buoc-vat-lieu-tai-che',
    category: 'bao-chi',
    categoryLabel: 'Thông tin Báo chí',
    sourceName: 'Tổng hợp Báo Xây dựng • Cổng TTĐT TP Hà Nội • Thanh Niên',
    date: '25/11/2026',
    image: '/images/banner-htx-international-team.jpg',
    title: 'Hà Nội phát sinh 3.000 – 3.400 tấn CTRXD/ngày: Lộ trình đến 2030 bắt buộc 100% công trình vốn ngân sách dùng vật liệu tái chế',
    excerpt: 'Theo Đề án Tổng thể quản lý CTRXD TP Hà Nội đến năm 2030 được các cơ quan báo chí ghi nhận, Thành phố đặt mục tiêu thu gom 90% CTRXD đô thị và tái chế ít nhất 60% thành vật liệu xây dựng.',
    content: `<p>Theo ghi nhận từ <strong>Báo Xây dựng</strong>, <strong>Cổng Thông tin điện tử TP Hà Nội</strong> và <strong>Báo Thanh Niên</strong>, tốc độ phát triển hạ tầng và chỉnh trang đô thị mạnh mẽ đang tạo ra khoảng <strong>3.000 – 3.400 tấn chất thải rắn xây dựng mỗi ngày</strong> trên địa bàn Thủ đô, chủ yếu là bê tông, gạch đá và vật liệu vô cơ từ phá dỡ, giải phóng mặt bằng.</p>
    <h2>1. Các mục tiêu đột phá của Đề án Tổng thể đến năm 2030</h2>
    <ul>
      <li>Thu gom và xử lý đạt quy chuẩn <strong>90%</strong> tổng lượng chất thải rắn xây dựng phát sinh tại khu vực đô thị.</li>
      <li>Đạt tỷ lệ tái chế <strong>tối thiểu 60%</strong> lượng CTRXD thành các dòng vật liệu san lấp, cấp phối móng đường và cốt liệu bê tông tái sinh.</li>
      <li>Thiết lập lộ trình bắt buộc <strong>100% các công trình xây dựng sử dụng vốn ngân sách nhà nước</strong> sử dụng vật liệu tái chế từ CTRXD thay thế vật liệu khai thác tự nhiên, đồng thời khuyến khích mạnh mẽ khối công trình vốn ngoài ngân sách.</li>
    </ul>
    <h2>2. Chuyển đổi từ "gánh nặng môi trường" thành "tài nguyên thứ cấp"</h2>
    <p>Việc Hà Nội đồng thời ban hành Chỉ thị 18/CT-UBND và Quyết định định mức 164/2026/QĐ-UBND trong năm 2026 đã mở ra chu kỳ tăng trưởng mới cho ngành tái chế phế thải xây dựng, trực tiếp giải quyết bài toán khan hiếm cát đá san lấp cho các tuyến vành đai và hạ tầng trọng điểm.</p>`
  },
  {
    slug: 'giai-phap-tai-che-chat-thai-ran-xay-dung-ha-noi',
    category: 'bao-chi',
    categoryLabel: 'Thông tin Báo chí',
    sourceName: 'Báo Xây dựng • Kinh tế tuần hoàn',
    date: '08/11/2026',
    image: '/images/banner-htx-engineers-crusher.jpg',
    title: 'Giải pháp thu gom và tái chế chất thải rắn xây dựng theo mô hình kinh tế tuần hoàn tại Hà Nội',
    excerpt: 'Các doanh nghiệp tiên phong ứng dụng dây chuyền nghiền kẹp hàm và sàng rung di động đang giúp tái sinh tới 85% phế thải bê tông thành cốt liệu đạt chuẩn, giảm áp lực bãi chôn lấp.',
    content: `<p>Trước sức ép ngày càng lớn về quỹ đất chôn lấp và sự khan hiếm nguồn tài nguyên cát đá tự nhiên, mô hình <strong>kinh tế tuần hoàn trong xây dựng</strong> đang trở thành xu hướng tất yếu được báo chí chuyên ngành và các hiệp hội xây dựng đánh giá cao.</p>
    <h2>Công nghệ nghiền sàng khép kín — Chìa khóa tái sinh phế thải</h2>
    <p>Thông qua hệ thống máy xúc gầu kẹp phá dỡ, trạm nghiền kẹp hàm cơ động công suất 120–180 tấn/giờ, băng tải từ tính tách sắt thép và máy sàng rung 3 tầng, giải pháp của <strong>Hành Tinh Xanh (HTX Group)</strong> cho phép tái sinh tới <strong>85%</strong> khối lượng bê tông phá dỡ thành cốt liệu sạch các cỡ hạt 0–5mm, 10–25mm và cấp phối đá dăm tái chế.</p>
    <p>Mô hình này không chỉ giúp các tổng thầu giải phóng mặt bằng nhanh gọn, đầy đủ pháp lý mà còn đóng góp trực tiếp vào mục tiêu giảm phát thải carbon và tiêu chuẩn công trình xanh (LOTUS, LEED, ESG).</p>`
  },
  {
    slug: 'cong-bo-diem-tap-ket-ctrxd-lien-mac-tay-ho',
    category: 'hoat-dong',
    categoryLabel: 'Tin tức HTX',
    sourceName: 'Hành Tinh Xanh (HTX Group)',
    date: '05/11/2026',
    image: '/images/banner-htx-facility-eco.jpg',
    title: 'Công bố điểm tiếp nhận và tập kết chất thải rắn xây dựng tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội',
    excerpt: 'Tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty phục vụ phế thải công trình 24/7 trên địa bàn Hà Nội.',
    content: `<p>Nhằm hỗ trợ các chủ đầu tư và nhà thầu có điểm đổ thải hợp pháp, <strong>Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh</strong> chính thức vận hành điểm tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty ở <strong>Ngõ 46 Liên Mạc – Phường Thượng Cát – TP. Hà Nội</strong>.</p>
    <h2>Hạ tầng tiếp nhận đồng bộ 24/7</h2>
    <ul>
      <li>Mặt bằng rộng rãi ven đê Liên Mạc, thuận lợi cho xe ben 2.5T, xe 3 chân, 4 chân và xe đầu kéo ra vào liên tục 24/7.</li>
      <li>Đầy đủ hệ thống phun sương dập bụi áp lực cao, quy trình kiểm soát phân loại đầu vào chặt chẽ.</li>
      <li>Cung cấp đầy đủ biên bản giao nhận, phiếu xác nhận tiếp nhận xử lý chất thải rắn xây dựng và hóa đơn VAT hợp lệ phục vụ thanh quyết toán công trình.</li>
    </ul>`
  },
  {
    slug: 'ung-dung-cot-lieu-be-tong-tai-che-rca',
    category: 'hoat-dong',
    categoryLabel: 'Tin tức HTX',
    sourceName: 'Hành Tinh Xanh (HTX Group)',
    date: '01/11/2026',
    image: '/images/materials-cotlieutaiche.jpg',
    title: 'Ứng dụng cốt liệu bê tông tái chế (RCA) trong kết cấu áo đường và hạ tầng giao thông',
    excerpt: 'Cốt liệu RCA mang lại hiệu quả kinh tế vượt trội, tiết kiệm 15–30% chi phí vật tư và giảm lượng phát thải carbon cho các dự án xây dựng.',
    content: `<p><strong>Cốt liệu bê tông tái chế (Recycled Concrete Aggregate – RCA)</strong> được sản xuất từ phế thải bê tông tháo dỡ sau khi tách sạch cốt thép, tạp chất hữu cơ và phân loại hạt theo tiêu chuẩn kỹ thuật.</p>
    <h2>Hiệu quả kỹ thuật và kinh tế thực tế</h2>
    <ul>
      <li>Độ bền kháng nén và khả năng chịu tải ổn định, phù hợp làm vật liệu san lấp mặt bằng, lớp móng phụ (Subbase), móng đệm đường nội bộ, bãi đỗ xe và nền nhà xưởng.</li>
      <li>Giúp chủ đầu tư và nhà thầu <strong>tiết kiệm 15% – 30% chi phí vật tư</strong> so với cấp phối đá tự nhiên khai thác từ mỏ xa.</li>
      <li>Đáp ứng định hướng sử dụng vật liệu tái chế theo Quyết định 164/2026/QĐ-UBND và Đề án quản lý CTRXD của TP Hà Nội.</li>
    </ul>`
  }
]
