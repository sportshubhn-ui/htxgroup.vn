import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
import { Newspaper, ChevronRight, Calendar, ArrowRight, Scale } from 'lucide-react'

export function PressPage() {
  const { newsArticles, t } = useSiteData()

  const pressItems = newsArticles.filter((a) => a.category === 'bao-chi')
  const policyHighlights = newsArticles.filter((a) => a.category === 'phap-ly')

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title={t('Điểm Tin Báo Chí Ngành CTRXD – Hành Tinh Xanh', 'Industry Press Coverage – Green Planet')}
        description={t(
          'Tổng hợp nguyên bản tiêu đề, hình ảnh và trích dẫn nguồn từ Báo Thanh Niên, Báo Xây dựng, VnExpress, Hà Nội Mới, Tin tức TTXVN và Nhà báo & Công luận về tái chế chất thải rắn xây dựng.',
          'Original headlines, authentic newsroom photos, and source-cited reports from leading Vietnamese newspapers on construction solid waste recycling.'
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
              'Tổng hợp nguyên bản tiêu đề, hình ảnh báo chí thực tế và ghi rõ trích dẫn nguồn từ các cơ quan báo chí chính thống về chính sách quản lý, tái chế chất thải rắn xây dựng tại Hà Nội.',
              'Original article headlines, authentic newsroom photography, and verified press citations covering Hanoi’s construction solid waste management and recycling policies.'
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
                {article.image ? (
                  <Link
                    to={`/${article.slug}`}
                    className={`block h-52 overflow-hidden relative ${article.imageCaption ? 'bg-[#F4F9F6]' : 'bg-gray-100'}`}
                  >
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      className={`w-full h-full ${article.imageCaption ? 'object-contain' : 'object-cover group-hover:scale-105'} transition duration-500`}
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#064D35]/95 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md shadow-xs">
                      {article.imageCaption
                        ? t('Đồ họa minh họa', 'Editorial Graphic')
                        : `${t('Nguồn:', 'Source:')} ${article.sourceName}`}
                    </span>
                  </Link>
                ) : (
                  <Link
                    to={`/${article.slug}`}
                    className="flex flex-col justify-between h-52 p-5 bg-gradient-to-br from-[#064D35] via-[#043826] to-[#022016] text-white relative overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 bg-white/15 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md">
                        {t('Nguồn tin:', 'Source:')} {article.sourceName}
                      </span>
                      <Newspaper className="w-5 h-5 text-[#B2E5C0]/80 shrink-0" />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B2E5C0]">
                        {t('Bản tin biên tập • Chính sách CTRXD', 'Edited Press Brief • C&D Waste Policy')}
                      </span>
                      <p className="text-sm font-extrabold leading-snug line-clamp-3 text-white group-hover:text-[#B2E5C0] transition">
                        {article.title}
                      </p>
                    </div>
                  </Link>
                )}
                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] text-gray-500">
                    <span className="font-bold text-emerald-800">
                      {t('Nguồn tin:', 'Source:')} {article.sourceName}
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{article.date}</span>
                    </span>
                  </div>
                  <h2 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#064D35] transition leading-snug">
                    <Link to={`/${article.slug}`}>
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-3 border-t border-gray-100">
                <Link
                  to={`/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#064D35] hover:text-emerald-700"
                >
                  <span>{t('Đọc chi tiết', 'Read Article')}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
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
