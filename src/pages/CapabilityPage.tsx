import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import {
  companyInfo,
  companyVision,
  companyMission,
  coreValues,
  companyStrengths,
  partnersData
} from '@/data/htxData'
import {
  Download,
  ExternalLink,
  Target,
  Eye,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Globe2,
  Sparkles,
  Phone,
  Mail,
  MapPin
} from 'lucide-react'

export function CapabilityPage() {
  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14 text-[#172D24]">
      <SEO
        title="Hồ Sơ Năng Lực Doanh Nghiệp 2026 – Hành Tinh Xanh"
        description="Hồ sơ năng lực Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh. Hai lĩnh vực cốt lõi: Quản lý chất thải rắn xây dựng tại bãi Ngõ 46 Liên Mạc và Phân phối VLXD."
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">Trang Chủ</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">Hồ sơ năng lực</span>
        </nav>

        {/* 1. HERO HEADER WITH PDF DOWNLOAD CTA */}
        <div className="bg-gradient-to-br from-[#022016] via-[#043826] to-[#064E3B] text-white rounded-3xl p-6 sm:p-12 shadow-xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#B2E5C0]/20 text-[#B2E5C0] border border-[#B2E5C0]/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Hồ sơ năng lực chính thức 2026</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-tight">
              HỒ SƠ NĂNG LỰC DOANH NGHIỆP
            </h1>
            
            <p className="text-sm sm:text-base text-emerald-100 font-semibold uppercase tracking-wider">
              {companyInfo.name}
            </p>

            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed max-w-2xl">
              Tài liệu chính thức giới thiệu năng lực pháp nhân, hai trụ cột kinh doanh cốt lõi (Xử lý chất thải rắn xây dựng &amp; Phân phối vật liệu xây dựng), dây chuyền công nghệ cơ giới và hệ thống đối tác thân thiết.
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="/ho-so-nang-luc.pdf"
                download="HO_SO_NANG_LUC_HANH_TINH_XANH_2026.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B2E5C0] hover:bg-emerald-300 text-[#022016] font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Tải Hồ sơ năng lực PDF (12 Trang)</span>
              </a>

              <a
                href="/ho-so-nang-luc.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition border border-white/20 cursor-pointer backdrop-blur-xs"
              >
                <ExternalLink className="w-4 h-4 text-[#B2E5C0]" />
                <span>Xem bản PDF trực tuyến</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. THƯ NGỎ TỪ BAN LÃNH ĐẠO (PAGE 2) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full uppercase tracking-wider">
                <span>Lời giới thiệu</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064D35] tracking-tight">
                Thư ngỏ
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed text-justify">
                <p className="font-bold text-gray-900">
                  Kính gửi Quý Khách hàng và Quý Đối tác,
                </p>
                <p>
                  Công ty TNHH TM&amp;DV Giải Pháp Hành Tinh Xanh trân trọng gửi tới Quý Khách hàng và Quý Đối tác lời chào và lời chúc hợp tác bền vững.
                </p>
                <p>
                  Chúng tôi tập trung vào hai lĩnh vực chính: <strong>tiếp nhận, phân loại và trung chuyển chất thải rắn xây dựng</strong>; <strong>phân phối vật liệu xây dựng</strong> phục vụ nhu cầu của các công trình.
                </p>
                <p>
                  Với tiềm lực tài chính cùng các mối quan hệ đã được thiết lập với những tập đoàn lớn trong và ngoài nước, Hành Tinh Xanh hướng tới việc kết nối nguồn cung phù hợp, chủ động kế hoạch cung ứng và đồng hành cùng tiến độ của khách hàng.
                </p>
                <p>
                  Chúng tôi lấy <strong>uy tín, tính minh bạch và trách nhiệm</strong> làm nền tảng hợp tác; đồng thời theo đuổi định hướng đưa vật liệu tái chế trở lại phục vụ xây dựng, góp phần sử dụng hiệu quả tài nguyên.
                </p>
                <p>
                  Hành Tinh Xanh mong muốn được cùng Quý Khách hàng và Quý Đối tác xây dựng những mối quan hệ lâu dài trên cơ sở tin cậy và hài hòa lợi ích.
                </p>
                <div className="pt-2 text-right">
                  <p className="text-xs text-gray-500 italic">Trân trọng,</p>
                  <strong className="text-xs sm:text-sm font-black text-[#064D35] uppercase block mt-1">
                    CÔNG TY TNHH TM&amp;DV GIẢI PHÁP HÀNH TINH XANH
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/banner-htx-international-team.jpg"
                  alt="Đội ngũ kỹ sư Hành Tinh Xanh"
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. VỀ DOANH NGHIỆP & HAI TRỤ CỘT (PAGE 3) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Về doanh nghiệp
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              Giải Pháp Hành Tinh Xanh
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              Hành Tinh Xanh kết nối nhu cầu tiếp nhận chất thải rắn xây dựng với nguồn cung vật liệu phục vụ công trình, hướng tới hoạt động xây dựng có trách nhiệm với môi trường.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pillar 1 */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-60 overflow-hidden bg-gray-100">
                <img
                  src="/images/equip-htx-weighbridge.jpg"
                  alt="Chất thải rắn xây dựng"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-[#064D35] uppercase">
                    Chất thải rắn xây dựng
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Tiếp nhận, phân loại và trung chuyển theo nhu cầu của chủ đầu tư, nhà thầu và đơn vị thi công.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/dich-vu"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064D35] uppercase hover:underline"
                  >
                    <span>Khám phá dịch vụ</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-60 overflow-hidden bg-gray-100">
                <img
                  src="/images/modern-construction.jpg"
                  alt="Vật liệu xây dựng"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-[#064D35] uppercase">
                    Vật liệu xây dựng
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    Phân phối vật liệu xây dựng theo nhu cầu kỹ thuật, khối lượng và tiến độ của từng công trình.
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/vat-lieu"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064D35] uppercase hover:underline"
                  >
                    <span>Xem danh mục vật tư</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ĐỊNH HƯỚNG PHÁT TRIỂN: TẦM NHÌN & SỨ MỆNH (PAGE 4) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/equip-htx-crusher.jpg"
                  alt="Trạm nghiền tái chế Hành Tinh Xanh"
                  className="w-full h-72 sm:h-84 object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-[#043826]/90 backdrop-blur-xs text-white p-3.5 rounded-xl text-center">
                <span className="text-xs sm:text-sm font-bold italic text-[#B2E5C0]">
                  "{companyInfo.slogan}"
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
                  Định hướng phát triển
                </span>
              </div>

              {/* Tầm nhìn */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#064D35]">
                  <Eye className="w-5 h-5 shrink-0" />
                  <h3 className="text-xl font-bold uppercase">Tầm nhìn</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-7 border-l-2 border-emerald-200">
                  {companyVision}
                </p>
              </div>

              {/* Sứ mệnh */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#064D35]">
                  <Target className="w-5 h-5 shrink-0" />
                  <h3 className="text-xl font-bold uppercase">Sứ mệnh</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-7 border-l-2 border-emerald-200">
                  {companyMission}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TRIẾT LÝ KINH DOANH: GIÁ TRỊ CỐT LÕI (PAGE 5) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Triết lý kinh doanh
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              Giá trị cốt lõi
            </h2>
            <p className="text-base font-bold text-gray-800 mt-1">
              Tín – Tâm – Tinh
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {coreValues.map((val) => (
              <div
                key={val.key}
                className="bg-[#FFFCF6] rounded-2xl p-6 border border-emerald-900/10 shadow-xs hover:border-[#064D35] transition flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl font-black text-[#064D35] mb-2">
                    {val.key}
                  </div>
                  <h4 className="text-base font-bold text-gray-900 mb-4">
                    {val.title}
                  </h4>
                  <div className="space-y-2">
                    {val.tags.map((tag) => (
                      <div key={tag} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{tag}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 text-center italic">
            Những giá trị này định hướng cách Hành Tinh Xanh làm việc với khách hàng, đối tác và cộng đồng trong mỗi hoạt động kinh doanh.
          </p>
        </section>

        {/* 6. THẾ MẠNH DOANH NGHIỆP (PAGE 6) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/banner-htx-engineers-crusher.jpg"
                  alt="Thế mạnh doanh nghiệp"
                  className="w-full h-72 sm:h-84 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
                  Nền tảng hợp tác
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
                  Thế mạnh doanh nghiệp
                </h2>
              </div>

              <div className="space-y-4">
                {companyStrengths.map((str, idx) => (
                  <div key={idx} className="p-4 bg-[#FFFCF6] rounded-xl border border-emerald-900/10 space-y-1">
                    <div className="flex items-center gap-2">
                      {idx === 0 ? (
                        <TrendingUp className="w-4 h-4 text-[#064D35] shrink-0" />
                      ) : (
                        <Globe2 className="w-4 h-4 text-[#064D35] shrink-0" />
                      )}
                      <h4 className="font-bold text-sm text-gray-900">
                        {str.title}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pl-6">
                      {str.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. LĨNH VỰC HOẠT ĐỘNG: CHẤT THẢI RẮN XÂY DỰNG (PAGE 7) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Lĩnh vực hoạt động
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              Chất thải rắn xây dựng
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              Tiếp nhận, phân loại và trung chuyển phục vụ hoạt động thi công, cải tạo và xây dựng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1: Tiếp nhận */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/service-htx-tiepnhan.jpg"
                  alt="Tiếp nhận chất thải rắn xây dựng"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  Tiếp nhận
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Tiếp nhận chất thải rắn xây dựng từ công trình; ghi nhận thông tin giao nhận và nhu cầu của khách hàng.
                </p>
              </div>
            </div>

            {/* Step 2: Phân loại */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/equip-htx-excavator.jpg"
                  alt="Phân loại phế thải"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  Phân loại
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Phân tách theo thành phần vật liệu, hỗ trợ lựa chọn hướng quản lý và sử dụng phù hợp.
                </p>
              </div>
            </div>

            {/* Step 3: Trung chuyển */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/fleet-trucks.jpg"
                  alt="Trung chuyển chất thải"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  Trung chuyển
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Tập kết và phối hợp điều chuyển tới đơn vị tiếp nhận theo phương án đã thống nhất.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
            <div>
              📍 <strong>Bãi tiếp nhận &amp; tập kết:</strong> {companyInfo.yardAddress} (Mở cửa 24/7).
            </div>
            <Link to="/co-so/bai-tap-ket-lien-mac" className="font-bold underline uppercase text-[#064D35]">
              Xem bản đồ
            </Link>
          </div>
        </section>

        {/* 8. SẢN PHẨM PHÂN PHỐI (PAGES 8, 9, 10) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Sản phẩm phân phối
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              Vật liệu xây dựng &amp; Cốt liệu tái chế
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Cát */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-catbetong.jpg"
                alt="Cát xây dựng"
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">Cát xây dựng</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Cát san lấp phục vụ san nền và mặt bằng. Cát xây dựng được lựa chọn theo mục đích sử dụng và yêu cầu của công trình.
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Cát vàng bê tông • Cát xây tô • Cát san lấp
                </span>
              </div>
            </div>

            {/* Đá 1x2 */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-da1x2.jpg"
                alt="Đá 1x2"
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">Đá 1×2</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Đá xây dựng dùng làm cốt liệu cho bê tông và các hạng mục phù hợp với thiết kế. Quy cách và chất lượng thống nhất theo đơn hàng.
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Đá 1x2 • Cấp phối đá dăm Base
                </span>
              </div>
            </div>

            {/* Bê tông thương phẩm & Xi măng */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/modern-construction.jpg"
                alt="Bê tông và Xi măng"
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">Bê tông &amp; Xi măng</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Bê tông thương phẩm cung ứng theo mác/cấp độ bền, độ sụt và thời gian giao nhận. Xi măng phân phối theo thương hiệu và quy cách đóng gói đơn hàng.
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Mác M200 - M400 • PCB40, PC50
                </span>
              </div>
            </div>

            {/* Cốt liệu tái chế */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-cotlieutaiche.jpg"
                alt="Cốt liệu tái chế"
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">Cốt liệu tái chế (RCA)</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Từ vật liệu đã qua sử dụng đến nguồn tài nguyên mới. Cốt liệu bê tông tái chế nghiền sàng từ CTRXD sử dụng cho san lấp, nền đường và các ứng dụng xây dựng.
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  Tái chế tuần hoàn • Tiết kiệm 15-30%
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. KHÁCH HÀNG THÂN THIẾT & ĐỐI TÁC (PAGE 11) */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Mạng lưới hợp tác
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              Khách hàng thân thiết &amp; đối tác
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              Hành Tinh Xanh trân trọng các mối quan hệ đã được thiết lập với khách hàng và đối tác trong nước, quốc tế.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-4xl mx-auto mb-8">
            {partnersData.map((p) => (
              <div
                key={p.name}
                className="p-6 rounded-2xl border border-gray-200 bg-[#FFFCF6] flex flex-col items-center justify-center text-center hover:shadow-md transition min-h-[170px]"
              >
                <div className="h-16 flex items-center justify-center mb-3">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className="max-h-14 w-auto max-w-[85%] object-contain"
                  />
                </div>
                <span className="text-xs font-bold text-gray-800">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs font-semibold text-center text-[#064D35]">
            Cùng phát triển quan hệ hợp tác trên cơ sở uy tín, minh bạch và lợi ích lâu dài.
          </p>
        </section>

        {/* 10. ĐỒNG HÀNH & LIÊN HỆ (PAGE 12) */}
        <section className="bg-gradient-to-br from-[#022016] via-[#043826] to-[#064E3B] text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
              Đồng hành cùng Quý Khách hàng &amp; Đối tác
            </h3>
            <p className="text-sm font-bold text-[#B2E5C0] uppercase">
              {companyInfo.name}
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#B2E5C0] shrink-0" />
                <span>Hotline 24/7: <strong>{companyInfo.hotline}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#B2E5C0] shrink-0" />
                <span>{companyInfo.email}</span>
              </div>
              <div className="flex items-start gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#B2E5C0] shrink-0 mt-0.5" />
                <span>Trụ sở: {companyInfo.officeAddress}</span>
              </div>
              <div className="flex items-start gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#B2E5C0] shrink-0 mt-0.5" />
                <span>Bãi tiếp nhận: {companyInfo.yardAddress}</span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap justify-center gap-3">
              <a
                href="/ho-so-nang-luc.pdf"
                download="HO_SO_NANG_LUC_HANH_TINH_XANH_2026.pdf"
                className="px-6 py-3 bg-[#B2E5C0] hover:bg-emerald-300 text-[#022016] font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Tải trọn bộ Profile PDF</span>
              </a>

              <Link
                to="/yeu-cau-bao-gia"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition border border-white/20"
              >
                Gửi yêu cầu báo giá
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
