import { useLocation, Link } from 'react-router-dom'
import { pagesContent } from '@/data/pagesContent'
import { SEO } from '@/components/common/SEO'
import { Phone, Mail, MapPin, ChevronRight, Share2, Printer, Sprout } from 'lucide-react'
import { useSiteData } from '@/hooks/useSiteData'

export function DynamicContentPage() {
  const { pathname } = useLocation()
  const { companyInfo, t } = useSiteData()
  const cleanPath = pathname.replace(/\/$/, '') || '/'

  const page = pagesContent[cleanPath] || pagesContent[pathname] || {
    title: t('Nội dung chi tiết', 'Page Details'),
    desc: t('Thông tin chính thức từ Hành Tinh Xanh', 'Official information from Green Planet Solutions'),
    content: t('Nội dung đang được cập nhật...', 'Content is being updated...'),
  }

  const paragraphs = page.content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0)

  return (
    <div className="bg-gray-50 py-10 lg:py-14 min-h-[70vh]">
      <SEO title={page.title} description={page.desc} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center text-xs text-gray-500 mb-6 flex-wrap gap-2">
          <Link to="/" className="hover:text-emerald-700">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-medium truncate max-w-xs">{page.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <article className="lg:col-span-8 bg-white rounded-xl p-6 sm:p-10 shadow-sm border border-gray-100">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight border-b border-gray-100 pb-5 mb-6">
              {page.title}
            </h1>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-8 pb-4 border-b border-gray-100">
              <span className="font-semibold text-emerald-800">{companyInfo.name}</span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex items-center gap-1 hover:text-emerald-700 transition cursor-pointer"
                  aria-label={t('In trang này', 'Print this page')}
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{t('In', 'Print')}</span>
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href)
                    alert(t('Đã sao chép liên kết vào bộ nhớ tạm!', 'Link copied to clipboard!'))
                  }}
                  className="flex items-center gap-1 hover:text-emerald-700 transition cursor-pointer"
                  aria-label={t('Chia sẻ liên kết', 'Share link')}
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{t('Chia sẻ', 'Share')}</span>
                </button>
              </div>
            </div>

            <div className="prose max-w-none text-gray-700 leading-relaxed space-y-4 text-sm sm:text-base">
              {paragraphs.map((p, index) => {
                if (
                  p.startsWith('THÔNG TIN CÔNG TY') ||
                  p.startsWith('TẦM NHÌN') ||
                  p.startsWith('SỨ MỆNH') ||
                  p.startsWith('GIÁ TRỊ CỐT LÕI') ||
                  p.startsWith('LĨNH VỰC HOẠT ĐỘNG')
                ) {
                  return (
                    <h2 key={index} className="text-lg font-bold uppercase text-emerald-800 pt-4 border-b border-emerald-100 pb-1">
                      {p}
                    </h2>
                  )
                }
                return (
                  <p key={index} className="text-justify">
                    {p}
                  </p>
                )
              })}
            </div>

            <div className="mt-10 p-6 bg-emerald-50/70 border border-emerald-200/60 rounded-xl">
              <h3 className="font-bold text-emerald-950 text-base mb-2">
                {t('Liên hệ hợp tác & Báo giá tiếp nhận CTRXD:', 'Partnership & C&D Waste Quote Inquiries:')}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-800 mb-4">
                {t(
                  `${companyInfo.name} cam kết dịch vụ chuyên nghiệp, thi công an toàn và bãi tiếp nhận quy chuẩn môi trường tại Thượng Cát.`,
                  `${companyInfo.name} guarantees professional execution, safe site operations, and a fully compliant reception yard in Thuong Cat.`
                )}
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold">
                <a
                  href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
                  className="px-5 py-2.5 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition"
                >
                  Hotline: {companyInfo.hotline}
                </a>
                <Link
                  to="/lien-he"
                  className="px-5 py-2.5 bg-white text-emerald-800 border border-emerald-300 rounded-lg hover:bg-emerald-50 transition"
                >
                  {t('Gửi yêu cầu báo giá', 'Request a Quote')}
                </Link>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b-2 border-emerald-600 pb-2 mb-4">
                {t('Thông Tin Doanh Nghiệp', 'Company Details')}
              </h3>
              <ul className="space-y-3.5 text-xs text-gray-600">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block">{t('Trụ sở:', 'Head Office:')}</strong>
                    <span>{companyInfo.officeAddress}</span>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sprout className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-emerald-900 block">{t('Bãi tập kết CTRXD:', 'Reception Yard:')}</strong>
                    <span>{companyInfo.yardAddress}</span>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Hotline: <strong className="text-emerald-700">{companyInfo.hotline}</strong></span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{companyInfo.email}</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900 border-b-2 border-emerald-600 pb-2 mb-4">
                {t('Dịch Vụ Nổi Bật', 'Featured Services')}
              </h3>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link to="/dich-vu/thu-gom" className="hover:text-emerald-700 text-gray-700 block py-1.5 border-b border-gray-50">
                    {t('Thu gom chất thải xây dựng tại công trình', 'On-Site Construction Waste Collection')}
                  </Link>
                </li>
                <li>
                  <Link to="/dich-vu/van-chuyen" className="hover:text-emerald-700 text-gray-700 block py-1.5 border-b border-gray-50">
                    {t('Vận chuyển chất thải xây dựng chuyên dụng', 'Specialized Waste Transportation')}
                  </Link>
                </li>
                <li>
                  <Link to="/vat-lieu/cot-lieu-tai-che" className="hover:text-emerald-700 text-gray-700 block py-1.5 border-b border-gray-50">
                    {t('Cung cấp cốt liệu tái chế (RCA)', 'Recycled Concrete Aggregate (RCA)')}
                  </Link>
                </li>
                <li>
                  <Link to="/co-so/bai-tap-ket-lien-mac" className="hover:text-emerald-700 text-gray-700 block py-1.5">
                    {t('Bãi tập kết & Xử lý tại Thượng Cát', 'Thuong Cat Reception & Processing Yard')}
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
