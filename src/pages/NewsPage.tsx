import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSiteData } from '@/hooks/useSiteData'
import { SEO } from '@/components/common/SEO'
import {
  Calendar,
  ArrowRight,
  ChevronRight,
  Scale,
  Newspaper,
  Sprout,
  Search,
  FileText,
  BookOpen
} from 'lucide-react'

export function NewsPage() {
  const { newsArticles, t } = useSiteData()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCat = searchParams.get('cat') || 'all'
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 'all', label: t('Tất cả tin tức', 'All Articles'), icon: BookOpen },
    { id: 'phap-ly', label: t('Thông tư & Nghị định', 'Circulars & Decrees'), icon: Scale },
    { id: 'bao-chi', label: t('Thông tin Báo chí', 'Press & Media'), icon: Newspaper },
    { id: 'hoat-dong', label: t('Tin tức HTX', 'HTX Updates'), icon: Sprout },
  ]

  const filteredArticles = useMemo(() => {
    return newsArticles.filter((article) => {
      const matchCat = activeCat === 'all' || article.category === activeCat
      const q = searchQuery.trim().toLowerCase()
      const matchSearch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        (article.docNumber && article.docNumber.toLowerCase().includes(q)) ||
        (article.sourceName && article.sourceName.toLowerCase().includes(q))
      return matchCat && matchSearch
    })
  }, [newsArticles, activeCat, searchQuery])

  const legalDocs = useMemo(
    () => newsArticles.filter((a) => a.category === 'phap-ly'),
    [newsArticles]
  )

  return (
    <div className="bg-[#FFFCF6] py-10 lg:py-14 min-h-[75vh]">
      <SEO
        title={t('Tin Tức Báo Chí, Thông Tư & Nghị Định CTRXD', 'Press News, Circulars & Decrees on C&D Waste')}
        description={t(
          'Tổng hợp thông tin báo chí, Quyết định 164/2026/QĐ-UBND, Chỉ thị 18/CT-UBND, Nghị định 05/2025/NĐ-CP, Thông tư 07/2025/TT-BTNMT, Nghị định 45/2022/NĐ-CP và Thông tư 08/2017/TT-BXD về xử lý chất thải rắn xây dựng.',
          'Curated press coverage and key Vietnam & Hanoi decrees and circulars on construction and demolition waste management and recycling.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Tin tức, Báo chí & Pháp lý', 'News, Press & Regulations')}</span>
        </nav>

        {/* Page Heading */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            <span>{t('Cập nhật Pháp lý & Báo chí ngành', 'Legal & Press Hub')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {t('TIN TỨC, BÁO CHÍ & THÔNG TƯ NGHỊ ĐỊNH CTRXD', 'C&D WASTE NEWS, PRESS & REGULATIONS')}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
            {t(
              'Hệ thống thông tin cập nhật các Nghị định, Thông tư, Quyết định mới nhất của Chính phủ, Bộ Xây dựng, Bộ TN&MT và UBND TP Hà Nội cùng điểm tin báo chí về quản lý, tái chế chất thải rắn xây dựng.',
              'Up-to-date legal briefings on Government decrees, ministerial circulars, Hanoi directives, and industry press coverage regarding construction waste management and recycling.'
            )}
          </p>
        </div>

        {/* Quick-Access Legal Documents Strip */}
        <div className="bg-gradient-to-br from-[#022016] via-[#043826] to-[#064E3B] text-white rounded-3xl p-5 sm:p-7 mb-10 shadow-md">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#B2E5C0] shrink-0" />
              <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-white">
                {t('Tra cứu nhanh Văn bản Pháp lý cốt lõi về CTRXD', 'Quick Reference: Key C&D Waste Legal Documents')}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setSearchParams({ cat: 'phap-ly' })}
              className="text-xs font-bold text-[#B2E5C0] hover:underline self-start md:self-auto cursor-pointer"
            >
              {t(`Xem tất cả (${legalDocs.length} văn bản) →`, `View all (${legalDocs.length} docs) →`)}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {legalDocs.map((doc) => (
              <Link
                key={doc.slug}
                to={`/${doc.slug}`}
                className="p-3.5 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/15 transition flex flex-col justify-between gap-2 group"
              >
                <div className="space-y-1">
                  <span className="inline-block px-2 py-0.5 rounded bg-[#B2E5C0]/20 text-[#B2E5C0] font-mono text-[11px] font-extrabold">
                    {doc.docNumber}
                  </span>
                  <p className="text-xs font-bold text-white line-clamp-2 group-hover:text-[#B2E5C0] transition leading-snug">
                    {doc.title}
                  </p>
                </div>
                <span className="text-[10px] text-emerald-200/80 font-medium">
                  {doc.sourceName} • {doc.date}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="bg-white p-4 rounded-2xl border border-emerald-900/10 shadow-xs mb-8 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon
              const isSelected = activeCat === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSearchParams(cat.id === 'all' ? {} : { cat: cat.id })}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold uppercase transition cursor-pointer ${
                    isSelected
                      ? 'bg-[#064D35] text-white shadow-xs'
                      : 'bg-gray-100 text-gray-700 hover:bg-emerald-50 hover:text-[#064D35]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(
                'Tìm số hiệu văn bản, nghị định, báo chí...',
                'Search decree number, circular, or news...'
              )}
              className="w-full pl-9 pr-4 py-2 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 space-y-3">
            <p className="text-sm text-gray-600">
              {t('Không tìm thấy bài viết hoặc văn bản pháp lý phù hợp.', 'No matching articles or legal documents found.')}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setSearchParams({})
              }}
              className="px-4 py-2 bg-[#064D35] text-white rounded-lg text-xs font-bold uppercase cursor-pointer"
            >
              {t('Xem tất cả bài viết', 'Reset Filters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.slug}
                className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs hover:shadow-lg transition flex flex-col justify-between group"
              >
                <div>
                  <div className="h-48 overflow-hidden relative bg-gray-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#064D35]/95 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md shadow-xs">
                      {article.categoryLabel}
                    </span>
                    {article.docNumber && (
                      <span className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/75 text-white text-[10px] font-mono font-bold rounded backdrop-blur-xs">
                        {article.docNumber}
                      </span>
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-emerald-800 font-semibold mb-2">
                      <span className="truncate">{article.sourceName}</span>
                      <span className="flex items-center gap-1 text-gray-500 shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{article.date}</span>
                      </span>
                    </div>
                    <h2 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-[#064D35] transition line-clamp-2 leading-snug">
                      <Link to={`/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className="mt-2 text-xs text-gray-600 line-clamp-3 leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    to={`/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#064D35] hover:text-emerald-700"
                  >
                    <span>{t('Đọc chi tiết', 'Read Details')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
