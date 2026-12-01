import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
import { Newspaper, ChevronRight, Calendar, ExternalLink, Scale } from 'lucide-react'

export function PressPage() {
  const { newsArticles, t } = useSiteData()

  const pressItems = newsArticles.filter((a) => a.category === 'bao-chi')
  const policyHighlights = newsArticles.filter((a) => a.category === 'phap-ly')

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title={t('Điểm Tin Báo Chí Ngành CTRXD – Hành Tinh Xanh', 'Industry Press Coverage – Green Planet')}
        description={t(
          'Tổng hợp nguyên bản tiêu đề, hình ảnh và liên kết bài viết gốc từ Báo Thanh Niên, Báo Xây dựng, VnExpress, Hà Nội Mới, Tin tức TTXVN và Nhà báo & Công luận về tái chế chất thải rắn xây dựng.',
          'Original headlines, authentic newsroom photos, and direct links to leading Vietnamese press coverage on construction solid waste recycling.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            {t('ĐIỂM TIN BÁO CHÍ NGÀNH XỬ LÝ & TÁI CHẾ CTRXD', 'PRESS COVERAGE ON C&D WASTE RECYCLING')}
          </h1>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            {t(
              'Trích dẫn nguyên bản tiêu đề, hình ảnh báo chí thực tế và đường dẫn trực tiếp tới các cơ quan báo chí chính thống đưa tin về chính sách quản lý, tái chế chất thải rắn xây dựng tại Hà Nội.',
              'Original article headlines, authentic newsroom photography, and direct links to verified press reports on Hanoi’s construction solid waste management and recycling policies.'
            )}
          </p>
        </div>

        {/* Authentic Press Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-14">
          {pressItems.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs hover:shadow-lg transition flex flex-col justify-between group"
            >
              <div>
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block h-52 overflow-hidden relative bg-gray-100"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#064D35]/95 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md shadow-xs">
                    {article.sourceName}
                  </span>
                </a>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-gray-500">
                    <span className="font-bold text-emerald-800">{article.sourceName}</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </span>
                  </div>
                  <h2 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#064D35] transition leading-snug">
                    <a
                      href={article.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {article.title}
                    </a>
                  </h2>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <a
                  href={article.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#064D35] hover:text-emerald-700"
                >
                  <span>{t('Đọc bài gốc', 'Read Original Article')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Highlighted Legal Decrees & Circulars (Clean typographic, zero AI images) */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-[#064D35]">
              <Scale className="w-5 h-5" />
              <h3 className="text-lg font-extrabold uppercase">
                {t('Hệ thống Thông tư, Nghị định & Quyết định mới về CTRXD', 'Key Circulars, Decrees & Decisions on C&D Waste')}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {policyHighlights.map((doc) => (
              <Link
                key={doc.slug}
                to={`/${doc.slug}`}
                className="p-5 rounded-2xl bg-[#FFFCF6] border border-emerald-900/10 border-l-4 border-l-[#064D35] hover:shadow-md transition flex flex-col justify-between space-y-3 group"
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
