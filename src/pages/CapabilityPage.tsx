import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { companyInfo } from '@/data/htxData'
import {
  FileText,
  Download,
  ShieldCheck,
  Warehouse,
  Wrench,
  ChevronRight
} from 'lucide-react'

export function CapabilityPage() {
  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title="Hồ Sơ Năng Lực & Năng Lực Thực Thi – Hành Tinh Xanh"
        description="Tổng quan năng lực cơ sở bãi tập kết Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội, dây chuyền nghiền sàng tái chế, đội xe ben và hồ sơ pháp nhân Hành Tinh Xanh."
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">Trang Chủ</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">Hồ sơ năng lực</span>
        </nav>

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Năng lực thực thi</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            HỒ SƠ NĂNG LỰC DOANH NGHIỆP
          </h1>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            Hành Tinh Xanh sở hữu nền tảng cơ sở bãi tập kết hợp pháp, dây chuyền thiết bị cơ giới đồng bộ và quy trình kiểm soát tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty.
          </p>
        </div>

        {/* Overview cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Facility card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-[#064D35]">
              <Warehouse className="w-6 h-6" />
              <h3 className="font-bold text-base uppercase">Cơ sở bãi tập kết & xử lý</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Bãi tiếp nhận tại <strong>Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội</strong>. Mặt bằng rộng rãi, tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty, hoạt động 24/7 không gây ùn tắc giao thông.
            </p>
            <div className="pt-2">
              <Link
                to="/co-so/bai-tap-ket-lien-mac"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#064D35] hover:underline"
              >
                <span>Xem chi tiết & Bản đồ bãi Liên Mạc</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Machinery card */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-900/10 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-[#064D35]">
              <Wrench className="w-6 h-6" />
              <h3 className="font-bold text-base uppercase">Thiết bị cơ giới & Đội xe</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Đồng bộ dây chuyền nghiền kẹp hàm, máy sàng rung phân tầng 3 lớp, máy xúc bánh xích gầu kẹp và đội xe tải ben 3 chân, 4 chân phủ bạt kín chống bụi.
            </p>
            <div className="pt-2">
              <Link
                to="/thiet-bi"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#064D35] hover:underline"
              >
                <span>Xem danh sách thiết bị & Đội xe</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Document Download Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-10 space-y-6">
          <div className="flex items-center gap-2 text-[#064D35]">
            <FileText className="w-6 h-6" />
            <h3 className="font-bold text-lg uppercase">Tài liệu hồ sơ năng lực chính thức</h3>
          </div>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Hồ sơ năng lực (Profile) bản chuẩn bị cho công tác đấu thầu và hợp tác doanh nghiệp bao gồm: Giới thiệu pháp nhân, 2 lĩnh vực kinh doanh cốt lõi (Xử lý chất thải xây dựng tại bãi Ngõ 46 Liên Mạc & Phân phối VLXD cát đá xi măng bê tông), danh mục thiết bị cơ giới và các đối tác chiến lược tiêu biểu.
          </p>

          <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <strong className="text-sm font-bold text-emerald-950 block">
                Profile Doanh Nghiệp Hành Tinh Xanh (Green Planet) 2026
              </strong>
              <span className="text-xs text-emerald-800">
                Định dạng: Trực tuyến & In ấn PDF A4 • Bản chính thức giới thiệu năng lực
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="/ho-so-nang-luc"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 cursor-pointer shadow-xs"
              >
                <FileText className="w-4 h-4 text-[#B2E5C0]" />
                <span>Xem & In Profile PDF</span>
              </a>

              <a
                href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
                className="px-4 py-2.5 bg-white border border-[#064D35] text-[#064D35] hover:bg-emerald-50 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Gửi qua Zalo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Strategic Partners Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs mb-10 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              Khách hàng & Hợp tác
            </span>
            <h3 className="text-xl sm:text-2xl font-extrabold uppercase text-[#064D35]">
              ĐỐI TÁC THÂN THIẾT TIÊU BIỂU
            </h3>
            <p className="text-xs text-gray-600">
              Đồng hành cùng các tập đoàn bất động sản, tổng thầu xây dựng và tổ chức tài nguyên quốc tế.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-2xl border border-gray-200 bg-[#FFFCF6] flex flex-col justify-between text-center space-y-3">
              <img
                src="/images/partners/logo-van-phu.svg"
                alt="Công ty Cổ phần Đầu tư Văn Phú - Invest"
                className="h-16 w-auto object-contain mx-auto"
              />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-gray-900">VĂN PHÚ - INVEST</h4>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Thu gom giải phóng mặt bằng trạc thải & cung ứng vật tư xây dựng dự án cao cấp.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-[#FFFCF6] flex flex-col justify-between text-center space-y-3">
              <img
                src="/images/partners/logo-compa.svg"
                alt="Công ty Cổ phần Thiết kế & Xây dựng Compa"
                className="h-16 w-auto object-contain mx-auto"
              />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-gray-900">COMPA CONSTRUCTION</h4>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Tổng thầu thi công; xử lý chất thải xây dựng và cung ứng cát đá bê tông hoàn thiện.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-gray-200 bg-[#FFFCF6] flex flex-col justify-between text-center space-y-3">
              <img
                src="/images/partners/logo-binh-luc-quang-tay.svg"
                alt="Công ty TNHH Phát triển Tài nguyên Kênh đào Bình Lục Quảng Tây"
                className="h-16 w-auto object-contain mx-auto"
              />
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-gray-900">BÌNH LỤC QUẢNG TÂY</h4>
                <p className="text-[11px] text-gray-500 leading-snug">
                  Hợp tác công nghệ tái sinh chất thải và phát triển tài nguyên vật liệu công trình tuần hoàn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
