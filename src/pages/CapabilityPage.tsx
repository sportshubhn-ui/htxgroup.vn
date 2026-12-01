import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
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
  const {
    t,
    companyInfo,
    companyVision,
    companyMission,
    coreValues,
    companyStrengths,
    partnersData,
  } = useSiteData()

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14 text-[#172D24]">
      <SEO
        title={t('Hồ Sơ Năng Lực Doanh Nghiệp 2026 – Hành Tinh Xanh', 'Corporate Capability Profile 2026 – Green Planet')}
        description={t(
          'Hồ sơ năng lực Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh. Hai lĩnh vực cốt lõi: Quản lý chất thải rắn xây dựng tại bãi Ngõ 46 Liên Mạc và Phân phối VLXD.',
          'Corporate profile of Green Planet Solutions Trading & Service Co., Ltd. Two core pillars: C&D Waste Management at Alley 46 Lien Mac and Building Materials Distribution.'
        )}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Hồ sơ năng lực', 'Company Profile')}</span>
        </nav>

        {/* 1. HERO HEADER WITH PDF DOWNLOAD CTA */}
        <div className="bg-gradient-to-br from-[#022016] via-[#043826] to-[#064E3B] text-white rounded-3xl p-6 sm:p-12 shadow-xl mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 bg-[#B2E5C0]/20 text-[#B2E5C0] border border-[#B2E5C0]/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('Hồ sơ năng lực chính thức 2026', 'Official Corporate Profile 2026')}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-tight">
              {t('HỒ SƠ NĂNG LỰC DOANH NGHIỆP', 'CORPORATE CAPABILITY PROFILE')}
            </h1>

            <p className="text-sm sm:text-base text-emerald-100 font-semibold uppercase tracking-wider">
              {companyInfo.name}
            </p>

            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed max-w-2xl">
              {t(
                'Tài liệu chính thức giới thiệu năng lực pháp nhân, hai trụ cột kinh doanh cốt lõi (Xử lý chất thải rắn xây dựng & Phân phối vật liệu xây dựng), dây chuyền công nghệ cơ giới và hệ thống đối tác thân thiết.',
                'Official document presenting our legal standing, two core business pillars (Construction Waste Management & Building Materials Distribution), heavy machinery lines, and valued partner network.'
              )}
            </p>

            {/* CTA Buttons */}
            <div className="pt-4 flex flex-wrap gap-3">
              <a
                href="/ho-so-nang-luc.pdf"
                download="HO_SO_NANG_LUC_HANH_TINH_XANH_2026.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B2E5C0] hover:bg-emerald-300 text-[#022016] font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{t('Tải Hồ sơ năng lực PDF (12 Trang)', 'Download Company Profile PDF (12 Pages)')}</span>
              </a>

              <a
                href="/ho-so-nang-luc.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition border border-white/20 cursor-pointer backdrop-blur-xs"
              >
                <ExternalLink className="w-4 h-4 text-[#B2E5C0]" />
                <span>{t('Xem bản PDF trực tuyến', 'View PDF Online')}</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. THƯ NGỎ TỪ BAN LÃNH ĐẠO */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full uppercase tracking-wider">
                <span>{t('Lời giới thiệu', 'Introduction')}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064D35] tracking-tight">
                {t('Thư ngỏ', 'Open Letter')}
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-gray-700 leading-relaxed text-justify">
                <p className="font-bold text-gray-900">
                  {t('Kính gửi Quý Khách hàng và Quý Đối tác,', 'Dear Valued Clients and Partners,')}
                </p>
                <p>
                  {t(
                    'Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh trân trọng gửi tới Quý Khách hàng và Quý Đối tác lời chào và lời chúc hợp tác bền vững.',
                    'Green Planet Solutions Trading & Service Co., Ltd respectfully extends our warmest greetings and best wishes for sustainable cooperation.'
                  )}
                </p>
                <p>
                  {t(
                    'Chúng tôi tập trung vào hai lĩnh vực chính: tiếp nhận, phân loại và trung chuyển chất thải rắn xây dựng; phân phối vật liệu xây dựng phục vụ nhu cầu của các công trình.',
                    'We focus on two core business areas: reception, sorting, and transfer of construction and demolition waste; and distribution of construction materials tailored to project needs.'
                  )}
                </p>
                <p>
                  {t(
                    'Với tiềm lực tài chính cùng các mối quan hệ đã được thiết lập với những tập đoàn lớn trong và ngoài nước, Hành Tinh Xanh hướng tới việc kết nối nguồn cung phù hợp, chủ động kế hoạch cung ứng và đồng hành cùng tiến độ của khách hàng.',
                    'Backed by strong financial capacity and well-established relationships with leading domestic and international corporations, Green Planet strives to connect reliable material sources, proactively manage supply plans, and stay aligned with client schedules.'
                  )}
                </p>
                <p>
                  {t(
                    'Chúng tôi lấy uy tín, tính minh bạch và trách nhiệm làm nền tảng hợp tác; đồng thời theo đuổi định hướng đưa vật liệu tái chế trở lại phục vụ xây dựng, góp phần sử dụng hiệu quả tài nguyên.',
                    'We uphold credibility, transparency, and responsibility as the foundation of every partnership, while pursuing our commitment to bringing recycled materials back into construction for efficient resource utilization.'
                  )}
                </p>
                <p>
                  {t(
                    'Hành Tinh Xanh mong muốn được cùng Quý Khách hàng và Quý Đối tác xây dựng những mối quan hệ lâu dài trên cơ sở tin cậy và hài hòa lợi ích.',
                    'Green Planet looks forward to building long-term relationships with our Clients and Partners based on mutual trust and shared value.'
                  )}
                </p>
                <div className="pt-2 text-right">
                  <p className="text-xs text-gray-500 italic">{t('Trân trọng,', 'Sincerely,')}</p>
                  <strong className="text-xs sm:text-sm font-black text-[#064D35] uppercase block mt-1">
                    {companyInfo.name}
                  </strong>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/banner-htx-international-team.jpg"
                  alt={t('Đội ngũ kỹ sư Hành Tinh Xanh', 'Green Planet Engineering Team')}
                  className="w-full h-80 sm:h-96 object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 3. VỀ DOANH NGHIỆP & HAI TRỤ CỘT */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Về doanh nghiệp', 'About the Company')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Giải Pháp Hành Tinh Xanh', 'Green Planet Solutions')}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              {t(
                'Hành Tinh Xanh kết nối nhu cầu tiếp nhận chất thải rắn xây dựng với nguồn cung vật liệu phục vụ công trình, hướng tới hoạt động xây dựng có trách nhiệm với môi trường.',
                'Green Planet bridges construction waste reception needs with dependable building material supplies, advancing environmentally responsible construction.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pillar 1 */}
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-60 overflow-hidden bg-gray-100">
                <img
                  src="/images/equip-htx-weighbridge.jpg"
                  alt={t('Chất thải rắn xây dựng', 'Construction & Demolition Waste')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-[#064D35] uppercase">
                    {t('Chất thải rắn xây dựng', 'Construction Solid Waste')}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {t(
                      'Tiếp nhận, phân loại và trung chuyển theo nhu cầu của chủ đầu tư, nhà thầu và đơn vị thi công.',
                      'Reception, sorting, and transfer tailored to the needs of developers, general contractors, and construction teams.'
                    )}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/dich-vu"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064D35] uppercase hover:underline"
                  >
                    <span>{t('Khám phá dịch vụ', 'Explore Services')}</span>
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
                  alt={t('Vật liệu xây dựng', 'Construction Materials')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold text-[#064D35] uppercase">
                    {t('Vật liệu xây dựng', 'Building Materials')}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {t(
                      'Phân phối vật liệu xây dựng theo nhu cầu kỹ thuật, khối lượng và tiến độ của từng công trình.',
                      'Distributing construction materials aligned with technical specs, required volumes, and delivery schedules of every project.'
                    )}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to="/vat-lieu"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064D35] uppercase hover:underline"
                  >
                    <span>{t('Xem danh mục vật tư', 'View Materials Catalog')}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ĐỊNH HƯỚNG PHÁT TRIỂN */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/equip-htx-crusher.jpg"
                  alt={t('Trạm nghiền tái chế Hành Tinh Xanh', 'Green Planet Crushing & Recycling Plant')}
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
                  {t('Định hướng phát triển', 'Strategic Direction')}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#064D35]">
                  <Eye className="w-5 h-5 shrink-0" />
                  <h3 className="text-xl font-bold uppercase">{t('Tầm nhìn', 'Vision')}</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-7 border-l-2 border-emerald-200">
                  {companyVision}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[#064D35]">
                  <Target className="w-5 h-5 shrink-0" />
                  <h3 className="text-xl font-bold uppercase">{t('Sứ mệnh', 'Mission')}</h3>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed pl-7 border-l-2 border-emerald-200">
                  {companyMission}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TRIẾT LÝ KINH DOANH */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Triết lý kinh doanh', 'Business Philosophy')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Giá trị cốt lõi', 'Core Values')}
            </h2>
            <p className="text-base font-bold text-gray-800 mt-1">
              {t('Tín – Tâm – Tinh', 'Credibility – Integrity – Excellence')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {coreValues.map((val) => (
              <div
                key={val.key}
                className="bg-[#FFFCF6] rounded-2xl p-6 border border-emerald-900/10 shadow-xs hover:border-[#064D35] transition flex flex-col justify-between"
              >
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-[#064D35] mb-2">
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
            {t(
              'Những giá trị này định hướng cách Hành Tinh Xanh làm việc với khách hàng, đối tác và cộng đồng trong mỗi hoạt động kinh doanh.',
              'These values guide how Green Planet collaborates with clients, partners, and communities in every operation.'
            )}
          </p>
        </section>

        {/* 6. THẾ MẠNH DOANH NGHIỆP */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md">
                <img
                  src="/images/banner-htx-engineers-crusher.jpg"
                  alt={t('Thế mạnh doanh nghiệp', 'Corporate Strengths')}
                  className="w-full h-72 sm:h-84 object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
                  {t('Nền tảng hợp tác', 'Foundation for Partnership')}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
                  {t('Thế mạnh doanh nghiệp', 'Corporate Strengths')}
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

        {/* 7. LĨNH VỰC HOẠT ĐỘNG: CHẤT THẢI RẮN XÂY DỰNG */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Lĩnh vực hoạt động', 'Core Operations')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Chất thải rắn xây dựng', 'Construction Solid Waste')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              {t(
                'Tiếp nhận, phân loại và trung chuyển phục vụ hoạt động thi công, cải tạo và xây dựng.',
                'Reception, sorting, and transfer supporting construction, renovation, and demolition operations.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/service-htx-tiepnhan.jpg"
                  alt={t('Tiếp nhận chất thải rắn xây dựng', 'Construction Waste Reception')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  {t('Tiếp nhận', 'Reception')}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Tiếp nhận chất thải rắn xây dựng từ công trình; ghi nhận thông tin giao nhận và nhu cầu của khách hàng.',
                    'Receiving construction solid waste from project sites with complete handover records and client requirement logs.'
                  )}
                </p>
              </div>
            </div>

            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/equip-htx-excavator.jpg"
                  alt={t('Phân loại phế thải', 'Waste Sorting')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  {t('Phân loại', 'Sorting')}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Phân tách theo thành phần vật liệu, hỗ trợ lựa chọn hướng quản lý và sử dụng phù hợp.',
                    'Separating materials by composition to enable optimal processing, recycling, and reuse pathways.'
                  )}
                </p>
              </div>
            </div>

            <div className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-100">
                <img
                  src="/images/fleet-trucks.jpg"
                  alt={t('Trung chuyển chất thải', 'Waste Transfer')}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 space-y-2">
                <h4 className="font-bold text-base text-[#064D35]">
                  {t('Trung chuyển', 'Transfer')}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Tập kết và phối hợp điều chuyển tới đơn vị tiếp nhận theo phương án đã thống nhất.',
                    'Consolidating and coordinating transport to designated receiving facilities according to agreed operational plans.'
                  )}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              📍 <strong>{t('Bãi tiếp nhận & tập kết:', 'Reception & Transfer Yard:')}</strong> {companyInfo.yardAddress} ({t('Mở cửa 24/7', 'Open 24/7')}).
            </div>
            <Link to="/co-so/bai-tap-ket-lien-mac" className="font-bold underline uppercase text-[#064D35]">
              {t('Xem bản đồ', 'View Map')}
            </Link>
          </div>
        </section>

        {/* 8. SẢN PHẨM PHÂN PHỐI */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Sản phẩm phân phối', 'Distributed Products')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Vật liệu xây dựng & Cốt liệu tái chế', 'Building Materials & Recycled Aggregates')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Cát */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-catbetong.jpg"
                alt={t('Cát xây dựng', 'Construction Sand')}
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">{t('Cát xây dựng', 'Construction Sand')}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Cát san lấp phục vụ san nền và mặt bằng. Cát xây dựng được lựa chọn theo mục đích sử dụng và yêu cầu của công trình.',
                    'Backfill sand for site leveling and foundations. Construction sand selected to match specific project requirements.'
                  )}
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {t('Cát vàng bê tông • Cát xây tô • Cát san lấp', 'Concrete Sand • Plastering Sand • Backfill Sand')}
                </span>
              </div>
            </div>

            {/* Đá 1x2 */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-da1x2.jpg"
                alt={t('Đá 1x2', '1×2 Crushed Stone')}
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">{t('Đá 1×2', '1×2 Crushed Stone')}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Đá xây dựng dùng làm cốt liệu cho bê tông và các hạng mục phù hợp với thiết kế. Quy cách và chất lượng thống nhất theo đơn hàng.',
                    'Crushed stone used as concrete aggregate and structural works per design specifications, with quality confirmed per order.'
                  )}
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {t('Đá 1x2 • Cấp phối đá dăm Base', '1×2 Stone • Crushed Stone Base')}
                </span>
              </div>
            </div>

            {/* Bê tông & Xi măng */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/modern-construction.jpg"
                alt={t('Bê tông và Xi măng', 'Ready-Mix Concrete & Cement')}
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">{t('Bê tông & Xi măng', 'Concrete & Cement')}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Bê tông thương phẩm cung ứng theo mác/cấp độ bền, độ sụt và thời gian giao nhận. Xi măng phân phối theo thương hiệu và quy cách đóng gói đơn hàng.',
                    'Ready-mix concrete supplied by grade, slump, and delivery schedule. Cement distributed by requested brand and packaging.'
                  )}
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {t('Mác M200 - M400 • PCB40, PC50', 'Grades M200–M400 • PCB40, PC50')}
                </span>
              </div>
            </div>

            {/* Cốt liệu tái chế */}
            <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/10 flex gap-4">
              <img
                src="/images/prod-htx-cotlieutaiche.jpg"
                alt={t('Cốt liệu tái chế', 'Recycled Concrete Aggregate')}
                className="w-28 h-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-[#064D35]">{t('Cốt liệu tái chế (RCA)', 'Recycled Concrete Aggregate (RCA)')}</h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {t(
                    'Từ vật liệu đã qua sử dụng đến nguồn tài nguyên mới. Cốt liệu bê tông tái chế nghiền sàng từ CTRXD sử dụng cho san lấp, nền đường và các ứng dụng xây dựng.',
                    'From used materials to new resources. Crushed and screened recycled concrete aggregate for site leveling, roadbases, and compliant construction applications.'
                  )}
                </p>
                <span className="inline-block text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                  {t('Tái chế tuần hoàn • Tiết kiệm 15-30%', 'Circular Economy • Save 15–30%')}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 9. KHÁCH HÀNG THÂN THIẾT & ĐỐI TÁC */}
        <section className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-12">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Mạng lưới hợp tác', 'Partner Network')}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Khách hàng thân thiết & đối tác', 'Valued Clients & Partners')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              {t(
                'Hành Tinh Xanh trân trọng các mối quan hệ đã được thiết lập với khách hàng và đối tác trong nước, quốc tế.',
                'Green Planet values long-standing relationships established with domestic and international clients and partners.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center max-w-4xl mx-auto mb-8">
            {partnersData.map((p, idx) => (
              <div
                key={p.name}
                className="p-6 rounded-2xl border border-gray-200 bg-white flex flex-col items-center justify-center text-center hover:shadow-md transition min-h-[180px]"
              >
                <div className="h-20 flex items-center justify-center mb-3">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className={`${
                      idx === 0 ? 'max-h-12 sm:max-h-14' : 'max-h-16 sm:max-h-20'
                    } w-auto max-w-[85%] object-contain mix-blend-multiply`}
                  />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-snug">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          <p className="text-xs font-semibold text-center text-[#064D35]">
            {t(
              'Cùng phát triển quan hệ hợp tác trên cơ sở uy tín, minh bạch và lợi ích lâu dài.',
              'Growing enduring partnerships built on credibility, transparency, and mutual long-term value.'
            )}
          </p>
        </section>

        {/* 10. ĐỒNG HÀNH & LIÊN HỆ */}
        <section className="bg-gradient-to-br from-[#022016] via-[#043826] to-[#064E3B] text-white rounded-3xl p-8 sm:p-12 shadow-xl">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h3 className="text-2xl sm:text-3xl font-black uppercase text-white">
              {t('Đồng hành cùng Quý Khách hàng & Đối tác', 'Partnering with Valued Clients & Partners')}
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
                <span>{t('Trụ sở:', 'Head Office:')} {companyInfo.officeAddress}</span>
              </div>
              <div className="flex items-start gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#B2E5C0] shrink-0 mt-0.5" />
                <span>{t('Bãi tiếp nhận:', 'Reception Yard:')} {companyInfo.yardAddress}</span>
              </div>
            </div>

            <div className="pt-6 flex flex-wrap justify-center gap-3">
              <a
                href="/ho-so-nang-luc.pdf"
                download="HO_SO_NANG_LUC_HANH_TINH_XANH_2026.pdf"
                className="px-6 py-3 bg-[#B2E5C0] hover:bg-emerald-300 text-[#022016] font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg cursor-pointer flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>{t('Tải trọn bộ Profile PDF', 'Download Full Profile PDF')}</span>
              </a>

              <Link
                to="/yeu-cau-bao-gia"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition border border-white/20"
              >
                {t('Gửi yêu cầu báo giá', 'Request a Quote')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
