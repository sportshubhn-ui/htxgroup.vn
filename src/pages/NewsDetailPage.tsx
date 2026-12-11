import { useParams, Link } from 'react-router-dom'
import { useSiteData } from '@/hooks/useSiteData'
import { SEO } from '@/components/common/SEO'
import { Calendar, ChevronRight, Share2, Printer, ArrowLeft, Scale, Newspaper, ArrowRight } from 'lucide-react'

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const { newsArticles, companyInfo, t } = useSiteData()

  const found = newsArticles.find((a) => a.slug === slug)
  const article = found || {
    slug: '',
    category: 'hoat-dong' as const,
    categoryLabel: t('Tin tức', 'News'),
    docNumber: undefined,
    sourceName: companyInfo.shortName,
    title: t('Bài viết không tìm thấy', 'Article Not Found'),
    date: '',
    image: undefined,
    excerpt: t(
      'Bài viết bạn yêu cầu hiện không tồn tại hoặc đã bị di chuyển.',
      'The article you requested does not exist or has been moved.'
    ),
    content: t(
      '<p>Xin lỗi, bài viết bạn đang tìm kiếm không tồn tại.</p>',
      '<p>Sorry, the article you are looking for could not be found.</p>'
    ),
  }

  const isPress = article.category === 'bao-chi'

  const relatedArticles = newsArticles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3)

  return (
    <div className="bg-[#FFFCF6] py-10 lg:py-14 min-h-[75vh]">
      <SEO
        title={article.title}
        description={article.excerpt}
        image={article.image}
        type="article"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2 flex-wrap">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link to={isPress ? '/bao-chi' : '/tin-tuc'} className="hover:text-[#064D35]">
            {isPress ? t('Điểm tin Báo chí', 'Press Coverage') : t('Tin Tức & Pháp Lý', 'News & Regulations')}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-medium truncate max-w-xs">{article.title}</span>
        </nav>

        <article className="bg-white rounded-3xl p-6 sm:p-10 shadow-xs border border-emerald-900/10">
          {/* Category & Document Number badges */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold uppercase rounded-full">
              {isPress ? <Newspaper className="w-3.5 h-3.5" /> : <Scale className="w-3.5 h-3.5" />}
              <span>{article.categoryLabel}</span>
            </span>
            {article.docNumber && (
              <span className="px-3 py-1 bg-[#064D35] text-[#B2E5C0] font-mono text-xs font-bold rounded-full">
                {t('Số hiệu:', 'Ref:')} {article.docNumber}
              </span>
            )}
            {article.date && (
              <span className="inline-flex items-center gap-1.5 text-xs text-gray-500 font-medium ml-auto">
                <Calendar className="w-3.5 h-3.5 text-[#064D35]" />
                <span>{isPress ? t('Ngày đăng:', 'Published:') : t('Cập nhật:', 'Updated:')} {article.date}</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight mb-5">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500 pb-4 mb-6 border-b border-gray-100">
            <span>
              {isPress ? t('Nguồn tin:', 'Source:') : t('Nguồn / Cơ quan ban hành:', 'Source / Issuing Authority:')}{' '}
              <strong className="text-gray-800">{article.sourceName || companyInfo.name}</strong>
            </span>
            <div className="flex items-center gap-3">
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1 hover:text-[#064D35] cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t('In', 'Print')}</span>
              </button>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href)
                  alert(t('Đã sao chép liên kết bài viết!', 'Article link copied to clipboard!'))
                }}
                className="flex items-center gap-1 hover:text-[#064D35] cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{t('Chia sẻ', 'Share')}</span>
              </button>
            </div>
          </div>

          {/* Only render image when an authentic image or verified editorial graphic is attached */}
          {article.image && (
            <figure className="mb-8 rounded-2xl overflow-hidden border border-gray-100 shadow-xs bg-[#F4F9F6]">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                className={
                  article.imageCaption
                    ? 'w-full h-auto object-contain mx-auto'
                    : 'w-full h-auto max-h-[460px] object-cover mx-auto'
                }
              />
              {(article.imageCaption || (isPress && article.sourceName)) && (
                <figcaption className="px-4 py-2 text-[11px] text-gray-500 italic text-right border-t border-gray-100 bg-gray-50">
                  {article.imageCaption
                    ? article.imageCaption
                    : `${t('Ảnh tư liệu — Nguồn:', 'Press photo — Source:')} ${article.sourceName}`}
                </figcaption>
              )}
            </figure>
          )}

          {article.excerpt && (
            <div className="p-4 sm:p-5 bg-emerald-50/70 border-l-4 border-[#064D35] text-sm sm:text-base font-semibold text-emerald-950 mb-6 italic leading-relaxed rounded-r-xl">
              {article.excerpt}
            </div>
          )}

          <div
            className="prose max-w-none text-gray-700 leading-relaxed text-sm sm:text-base space-y-4 [&>p]:mb-4 [&>p]:leading-relaxed [&>img]:rounded-xl [&>img]:my-4 [&>h2]:text-lg [&>h2]:sm:text-xl [&>h2]:font-extrabold [&>h2]:text-[#064D35] [&>h2]:pt-2 [&>h3]:text-base [&>h3]:font-bold [&>ul]:list-disc [&>ul]:pl-5 [&>ul]:space-y-2 [&>ul>li]:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Clear Source Citation Footer */}
          {article.sourceName && (
            <div className="mt-8 px-4 py-3 bg-[#FFFCF6] border border-emerald-900/15 rounded-xl flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600">
              <span>
                {isPress ? t('Nguồn tin:', 'Source:') : t('Cơ quan ban hành / Nguồn:', 'Issuing Authority / Source:')}{' '}
                <strong className="text-[#064D35]">{article.sourceName}</strong>
              </span>
              {article.date && (
                <span className="text-gray-500">
                  {t('Ngày đăng:', 'Published:')} {article.date}
                </span>
              )}
            </div>
          )}

          {/* Consultation CTA */}
          <div className="mt-8 p-5 bg-gradient-to-r from-[#064D35] to-[#03271B] text-white rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <strong className="text-sm font-bold block">
                {t('Cần hỗ trợ hồ sơ pháp lý thu gom & tái chế CTRXD?', 'Need compliant C&D waste handover & recycling support?')}
              </strong>
              <p className="text-xs text-[#B2E5C0]">
                {t(
                  'Bãi tiếp nhận chính quy Ngõ 46 Liên Mạc – Thượng Cát, đầy đủ biên bản nghiệm thu & hóa đơn VAT.',
                  'Licensed Alley 46 Lien Mac Reception Yard with complete handover minutes & VAT invoicing.'
                )}
              </p>
            </div>
            <Link
              to="/yeu-cau-bao-gia"
              className="px-5 py-2.5 bg-[#B2E5C0] hover:bg-emerald-200 text-[#064D35] font-extrabold text-xs uppercase rounded-xl transition shrink-0"
            >
              {t('Yêu cầu tư vấn', 'Request Consultation')}
            </Link>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
            <Link
              to={isPress ? '/bao-chi' : '/tin-tuc'}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#064D35] hover:text-emerald-700"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {isPress
                  ? t('Quay lại điểm tin báo chí', 'Back to Press Coverage')
                  : t('Quay lại danh mục tin tức & văn bản', 'Back to News & Regulations')}
              </span>
            </Link>
            <a
              href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
              className="text-xs font-semibold text-gray-700 hover:text-[#064D35]"
            >
              Hotline 24/7: <strong>{companyInfo.hotline}</strong>
            </a>
          </div>
        </article>

        {/* Related Legal Documents & Articles */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base sm:text-lg font-extrabold uppercase text-[#064D35]">
              {t('Văn bản & Tin tức liên quan', 'Related Regulations & Articles')}
            </h3>
            <Link to="/tin-tuc" className="text-xs font-bold text-[#064D35] hover:underline flex items-center gap-1">
              <span>{t('Xem tất cả', 'View All')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                to={`/${rel.slug}`}
                className="bg-white rounded-2xl p-4 border border-emerald-900/10 shadow-2xs hover:shadow-md transition flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase text-[#064D35] bg-emerald-50 px-2 py-0.5 rounded inline-block">
                    {rel.docNumber || rel.categoryLabel}
                  </span>
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-[#064D35] line-clamp-2 leading-snug">
                    {rel.title}
                  </h4>
                </div>
                <span className="text-[11px] text-gray-400 mt-3 block">{rel.date}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
