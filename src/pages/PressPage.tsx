import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
import { Newspaper, ChevronRight, Calendar, ArrowRight, Scale } from 'lucide-react'

export function PressPage() {
  const { newsArticles, t } = useSiteData()

  const pressItems = newsArticles.filter((a) => a.category === 'bao-chi')
  const policyHighlights = newsArticles.filter((a) => a.category === 'phap-ly').slice(0, 3)

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title={t('Báo Chí & Truyền Thông Ngành CTRXD – Hành Tinh Xanh', 'Industry Press & Regulatory Coverage – Green Planet')}
        description={t(
          'Tổng hợp thông tin báo chí chính thống từ Báo Xây dựng, Cổng TTĐT TP Hà Nội, Báo Thanh Niên về thực trạng quản lý chất thải rắn xây dựng và các văn bản quy phạm mới nhất.',
          'Curated press coverage from Construction Newspaper, Hanoi Official Portal, and national media on construction waste management and circular economy regulations.'
        )}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Điểm tin Báo chí', 'Press Coverage')}</span>
        </nav>

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <Newspaper className="w-3.5 h-3.5" />
            <span>{t('Báo chí & Truyền thông', 'Press & Media')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {t('GÓC NHÌN BÁO CHÍ & CHÍNH SÁCH NGÀNH', 'PRESS DIGEST & INDUSTRY POLICY')}
          </h1>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            {t(
              'Tổng hợp các bài viết, ghi nhận báo chí chính thống về bài toán 3.000 – 3.400 tấn CTRXD/ngày tại Hà Nội, xu hướng kinh tế tuần hoàn và các quy định mới của cơ quan quản lý nhà nước.',
              'Verified press briefings covering Hanoi’s 3,000–3,400 tons/day C&D waste challenge, circular recycling adoption, and new municipal and national policies.'
            )}
          </p>
        </div>

        {/* Featured Press Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          {pressItems.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-3xl overflow-hidden border border-emerald-900/10 shadow-xs hover:shadow-lg transition flex flex-col justify-between group"
            >
              <div>
                <div className="h-56 overflow-hidden relative bg-gray-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#064D35]/95 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md">
                    {article.categoryLabel}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-emerald-800 font-semibold">
                    <span>{article.sourceName}</span>
                    <span className="flex items-center gap-1 text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </span>
                  </div>
                  <h2 className="font-bold text-base sm:text-lg text-gray-900 group-hover:text-[#064D35] transition leading-snug">
                    <Link to={`/${article.slug}`}>{article.title}</Link>
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-6">
                <Link
                  to={`/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#064D35] hover:text-emerald-700"
                >
                  <span>{t('Đọc bài phân tích', 'Read Full Briefing')}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Highlighted Legal Decrees & Circulars */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#064D35]">
              <Scale className="w-5 h-5" />
              <h3 className="text-lg font-extrabold uppercase">
                {t('Văn bản Thông tư & Nghị định mới nổi bật', 'Highlighted Circulars & Decrees')}
              </h3>
            </div>
            <Link
              to="/tin-tuc?cat=phap-ly"
              className="text-xs font-bold uppercase text-[#064D35] hover:underline flex items-center gap-1"
            >
              <span>{t('Xem kho văn bản pháp lý', 'Browse All Legal Docs')}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {policyHighlights.map((doc) => (
              <Link
                key={doc.slug}
                to={`/${doc.slug}`}
                className="p-5 rounded-2xl bg-[#FFFCF6] border border-emerald-900/10 hover:border-[#064D35] transition flex flex-col justify-between space-y-3 group"
              >
                <div className="space-y-2">
                  <span className="inline-block px-2.5 py-0.5 bg-[#064D35] text-[#B2E5C0] font-mono text-[11px] font-bold rounded">
                    {doc.docNumber}
                  </span>
                  <h4 className="font-bold text-sm text-gray-900 group-hover:text-[#064D35] leading-snug line-clamp-3">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {doc.excerpt}
                  </p>
                </div>
                <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-200/70 flex items-center justify-between">
                  <span>{doc.sourceName}</span>
                  <span>{doc.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
