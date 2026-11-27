import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import {
  companyInfo,
  companyVision,
  companyMission,
  coreValues,
  companyStrengths
} from '@/data/htxData'
import {
  Sprout,
  Target,
  Eye,
  ChevronRight,
  TrendingUp,
  Globe2,
  CheckCircle2,
  FileText,
  Download
} from 'lucide-react'

export function AboutPage() {
  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14 text-[#172D24]">
      <SEO
        title="Giới Thiệu Doanh Nghiệp – Hành Tinh Xanh"
        description="Tổng quan Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh. Trụ sở Tầng 4 Grandeur Palace 138 Giảng Võ. Bãi tập kết Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội. Slogan: Cho hành tinh nhẹ gánh hơn."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">Trang Chủ</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">Giới thiệu</span>
        </nav>

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <Sprout className="w-3.5 h-3.5" />
            <span>Về chúng tôi</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {companyInfo.name}
          </h1>
          <p className="mt-3 text-base text-emerald-800 font-semibold italic">
            "{companyInfo.slogan}"
          </p>
          <p className="mt-4 text-xs sm:text-sm text-gray-600 leading-relaxed text-justify">
            Công ty TNHH TM&amp;DV Giải Pháp Hành Tinh Xanh tập trung vào hai lĩnh vực chính: <strong>tiếp nhận, phân loại và trung chuyển chất thải rắn xây dựng</strong>; <strong>phân phối vật liệu xây dựng</strong> phục vụ nhu cầu của các công trình. Chúng tôi lấy uy tín, tính minh bạch và trách nhiệm làm nền tảng hợp tác; đồng thời theo đuổi định hướng đưa vật liệu tái chế trở lại phục vụ xây dựng, góp phần sử dụng hiệu quả tài nguyên.
          </p>

          <div className="pt-4 flex justify-center gap-3">
            <a
              href="/ho-so-nang-luc.pdf"
              download="HO_SO_NANG_LUC_HANH_TINH_XANH_2026.pdf"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#064D35] hover:bg-[#043826] text-white text-xs font-bold uppercase rounded-xl transition shadow-xs"
            >
              <Download className="w-4 h-4 text-[#B2E5C0]" />
              <span>Tải Hồ sơ năng lực PDF (12 Trang)</span>
            </a>
            <Link
              to="/ho-so-nang-luc"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-[#064D35] text-[#064D35] hover:bg-emerald-50 text-xs font-bold uppercase rounded-xl transition"
            >
              <FileText className="w-4 h-4" />
              <span>Xem trực tuyến</span>
            </Link>
          </div>
        </div>

        {/* Brand identity story card */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 max-w-[240px]">
              <img
                src="/brand/logo-glass.png"
                alt="Logo Hành Tinh Xanh"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>
          <div className="md:col-span-8 space-y-3">
            <span className="text-xs uppercase font-extrabold text-[#064D35] tracking-wider">
              Ý nghĩa biểu trưng nhận diện
            </span>
            <h2 className="text-xl font-bold text-gray-900">
              Khối cầu xanh nguyên khối &amp; Quỹ đạo elip tuần hoàn
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed text-justify">
              Biểu trưng của Hành Tinh Xanh khắc họa một tinh cầu xanh thuần khiết được ôm trọn bởi quỹ đạo elip chuyển động không ngừng. Quỹ đạo này tượng trưng cho vòng tuần hoàn sinh thái vĩnh cửu: nơi mà chất thải từ công trình cũ được tái sinh thành vật liệu cho công trình mới, để Trái Đất luôn nhẹ gánh và phát triển bền vững.
            </p>
          </div>
        </div>

        {/* Vision & Mission (Synchronized with Page 4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#064D35] flex items-center justify-center">
              <Eye className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#064D35] uppercase">Tầm nhìn</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {companyVision}
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-[#064D35] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#064D35] uppercase">Sứ mệnh</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {companyMission}
            </p>
          </div>
        </div>

        {/* Core Values: Tín – Tâm – Tinh (Synchronized with Page 5) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-10 space-y-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Triết lý kinh doanh
            </span>
            <h3 className="text-xl font-bold text-gray-900 uppercase mt-3">
              Giá trị cốt lõi: Tín – Tâm – Tinh
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {coreValues.map((val) => (
              <div key={val.key} className="space-y-3 p-5 bg-[#FFFCF6] rounded-2xl border border-emerald-900/10">
                <div className="text-2xl font-black text-[#064D35]">
                  {val.key}
                </div>
                <h4 className="font-bold text-sm text-gray-900">
                  {val.title}
                </h4>
                <div className="space-y-1.5">
                  {val.tags.map((tag) => (
                    <div key={tag} className="flex items-center gap-1.5 text-xs text-gray-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 text-center italic">
            Những giá trị này định hướng cách Hành Tinh Xanh làm việc với khách hàng, đối tác và cộng đồng trong mỗi hoạt động kinh doanh.
          </p>
        </div>

        {/* Company Strengths (Synchronized with Page 6) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-10 space-y-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Nền tảng hợp tác
            </span>
            <h3 className="text-xl font-bold text-gray-900 uppercase mt-3">
              Thế mạnh doanh nghiệp
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {companyStrengths.map((str, idx) => (
              <div key={idx} className="p-5 bg-[#FFFCF6] rounded-2xl border border-emerald-900/10 space-y-2">
                <div className="flex items-center gap-2">
                  {idx === 0 ? (
                    <TrendingUp className="w-5 h-5 text-[#064D35]" />
                  ) : (
                    <Globe2 className="w-5 h-5 text-[#064D35]" />
                  )}
                  <h4 className="font-bold text-sm text-gray-900">
                    {str.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {str.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Strip */}
        <div className="p-6 sm:p-8 bg-gradient-to-r from-[#064D35] to-[#03271B] text-white rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg font-bold">Quý khách cần tư vấn hoặc báo giá trực tiếp?</h4>
            <p className="text-xs text-[#B2E5C0]">Hotline tiếp nhận 24/7: {companyInfo.hotline} • Email: {companyInfo.email}</p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/yeu-cau-bao-gia"
              className="px-5 py-2.5 bg-[#B2E5C0] hover:bg-emerald-200 text-[#064D35] font-bold text-xs uppercase rounded-xl transition shadow-xs"
            >
              Yêu cầu báo giá
            </Link>
            <Link
              to="/lien-he"
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase rounded-xl transition border border-white/20"
            >
              Xem thông tin liên hệ
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
