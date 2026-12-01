import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, ChevronDown, Phone, ShoppingCart, MapPin, Send, Globe } from 'lucide-react'
import { useSiteData } from '@/hooks/useSiteData'
import { useQuoteCart } from '@/context/QuoteCartContext'
import { cn } from '@/utils/cn'

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null)
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false)
  const { items, totalCount, removeItem, updateQuantity } = useQuoteCart()
  const { lang, setLang, t, navigationItems, companyInfo } = useSiteData()
  const navigate = useNavigate()

  const toggleSubmenu = (title: string) => {
    setOpenSubmenu(openSubmenu === title ? null : title)
  }

  const handleProceedQuote = () => {
    setCartDrawerOpen(false)
    navigate('/yeu-cau-bao-gia?type=mua-vat-lieu')
  }

  return (
    <header className="sticky top-0 z-50 bg-[#FFFCF6] border-b border-emerald-900/10 shadow-xs w-full max-w-full">
      {/* 1. Top contact bar */}
      <div className="hidden lg:block bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 border-b border-emerald-200/80 py-1.5 text-[11px] xl:text-xs text-[#172D24]">
        <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-extrabold text-[#064D35] uppercase tracking-wide text-[11px] xl:text-xs whitespace-nowrap">
              {companyInfo.name}
            </span>
            <span className="hidden 2xl:inline text-emerald-500 font-bold shrink-0">•</span>
            <span className="hidden 2xl:inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#064D35] text-white font-bold text-[11px] tracking-wide shadow-2xs shrink-0">
              "{companyInfo.slogan}"
            </span>
          </div>

          <div className="flex items-center gap-2.5 xl:gap-3.5 shrink-0">
            <span className="flex items-center gap-1 text-[11px] xl:text-xs text-gray-800 font-semibold whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#064D35] shrink-0" />
              <span className="hidden xl:inline">{t('Bãi tiếp nhận:', 'Yard:')}</span>
              <strong className="text-[#064D35]">{companyInfo.yardAddress}</strong>
            </span>

            {/* Desktop Top Bar Language Switcher */}
            <div
              className="inline-flex items-center bg-white border border-emerald-800/20 rounded-full p-0.5 shadow-2xs"
              role="group"
              aria-label={t('Chuyển đổi ngôn ngữ', 'Switch language')}
            >
              <Globe className="w-3.5 h-3.5 text-[#064D35] ml-1.5 mr-1 shrink-0" />
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={cn(
                  'px-2 py-0.5 rounded-full text-[11px] font-extrabold transition cursor-pointer',
                  lang === 'vi'
                    ? 'bg-[#064D35] text-white'
                    : 'text-gray-600 hover:text-[#064D35]'
                )}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-2 py-0.5 rounded-full text-[11px] font-extrabold transition cursor-pointer',
                  lang === 'en'
                    ? 'bg-[#064D35] text-white'
                    : 'text-gray-600 hover:text-[#064D35]'
                )}
              >
                EN
              </button>
            </div>

            <a
              href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
              className="flex items-center gap-1.5 bg-[#064D35] hover:bg-[#043826] text-white px-3 py-1 rounded-full text-xs font-bold transition shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#B2E5C0]" />
              <span>Hotline 24/7: {companyInfo.hotline}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="max-w-7xl 2xl:max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20 gap-2 xl:gap-4">
          {/* Logo & Slogan area */}
          <Link to="/" className="flex items-center py-1 group shrink-0" title={companyInfo.name}>
            <picture className="flex items-center">
              <source srcSet="/brand/logo-glass.webp" type="image/webp" />
              <img
                src="/brand/logo-glass.png"
                alt={companyInfo.name}
                className="h-9 xs:h-10 sm:h-12 lg:h-13 xl:h-14 w-auto object-contain group-hover:scale-[1.02] transition-transform drop-shadow-2xs"
              />
            </picture>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center space-x-0.5 2xl:space-x-1 shrink-0">
            {navigationItems.map((item) => {
              const hasChildren = item.children && item.children.length > 0

              if (!hasChildren) {
                return (
                  <NavLink
                    key={item.href}
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'px-2.5 2xl:px-3 py-1.5 2xl:py-2 text-[12px] 2xl:text-[13px] font-bold uppercase tracking-wide transition-colors duration-150 rounded-lg whitespace-nowrap',
                        isActive
                          ? 'text-[#064D35] bg-emerald-100/70 font-extrabold'
                          : 'text-[#172D24] hover:text-[#064D35] hover:bg-emerald-50/70'
                      )
                    }
                  >
                    {item.title}
                  </NavLink>
                )
              }

              return (
                <div key={item.href} className="relative group">
                  <NavLink
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        'px-2.5 2xl:px-3 py-1.5 2xl:py-2 text-[12px] 2xl:text-[13px] font-bold uppercase tracking-wide transition-colors flex items-center gap-1 rounded-lg whitespace-nowrap',
                        isActive
                          ? 'text-[#064D35] bg-emerald-100/70 font-extrabold'
                          : 'text-[#172D24] group-hover:text-[#064D35] group-hover:bg-emerald-50/70'
                      )
                    }
                  >
                    <span>{item.title}</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180 opacity-70 group-hover:opacity-100" />
                  </NavLink>

                  {/* Dropdown menu */}
                  <div className="absolute left-0 top-full pt-1 hidden group-hover:block w-72 z-50">
                    <div className="bg-[#FFFCF6] rounded-xl shadow-xl border border-emerald-900/10 py-2 brand-dropdown-shadow">
                      {item.children?.map((sub) => (
                        <NavLink
                          key={sub.href}
                          to={sub.href}
                          className={({ isActive }) =>
                            cn(
                              'block px-4 py-2.5 text-xs font-semibold transition-colors border-l-2',
                              isActive
                                ? 'text-[#064D35] border-[#064D35] bg-emerald-50 font-bold'
                                : 'text-gray-700 border-transparent hover:text-[#064D35] hover:bg-emerald-50/60 hover:border-emerald-600'
                            )
                          }
                        >
                          {sub.title}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          {/* Right Action buttons (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-2.5 shrink-0">
            {/* Tablet Language Switcher (shown when top bar is hidden < lg) */}
            <div
              className="inline-flex lg:hidden items-center bg-white border border-emerald-900/15 rounded-xl p-0.5"
              role="group"
              aria-label={t('Chuyển đổi ngôn ngữ', 'Switch language')}
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={cn(
                  'px-2 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer',
                  lang === 'vi' ? 'bg-[#064D35] text-white' : 'text-gray-600 hover:text-[#064D35]'
                )}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-2 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer',
                  lang === 'en' ? 'bg-[#064D35] text-white' : 'text-gray-600 hover:text-[#064D35]'
                )}
              >
                EN
              </button>
            </div>

            {/* Quote Cart Button */}
            <button
              onClick={() => setCartDrawerOpen(!cartDrawerOpen)}
              className="relative p-2 xl:p-2.5 rounded-xl border border-emerald-900/15 text-[#064D35] hover:bg-emerald-100/50 transition cursor-pointer"
              title={t('Giỏ yêu cầu báo giá vật liệu', 'Material quote cart')}
              aria-label={t('Giỏ báo giá', 'Quote cart')}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#064D35] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-xs">
                  {totalCount}
                </span>
              )}
            </button>

            {/* CTA Button */}
            <Link
              to="/yeu-cau-bao-gia"
              className="px-3 xl:px-4 py-2 xl:py-2.5 bg-[#064D35] hover:bg-[#043826] text-white text-[11px] xl:text-xs font-bold uppercase tracking-wide rounded-xl shadow-2xs transition flex items-center gap-1.5 cursor-pointer border border-[#B2E5C0]/30 shrink-0 whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5 text-[#B2E5C0]" />
              <span>{t('Yêu cầu báo giá', 'Request Quote')}</span>
            </Link>
          </div>

          {/* Mobile right controls */}
          <div className="flex items-center gap-1 xs:gap-1.5 xl:hidden shrink-0">
            {/* Mobile Language Switcher (shown on xs < sm) */}
            <div
              className="inline-flex sm:hidden items-center bg-white border border-emerald-900/15 rounded-lg p-0.5"
              role="group"
              aria-label={t('Chuyển đổi ngôn ngữ', 'Switch language')}
            >
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={cn(
                  'px-1.5 py-1 rounded-md text-[10px] font-extrabold transition cursor-pointer',
                  lang === 'vi' ? 'bg-[#064D35] text-white' : 'text-gray-600'
                )}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-1.5 py-1 rounded-md text-[10px] font-extrabold transition cursor-pointer',
                  lang === 'en' ? 'bg-[#064D35] text-white' : 'text-gray-600'
                )}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setCartDrawerOpen(!cartDrawerOpen)}
              className="relative p-2 rounded-lg text-[#064D35] hover:bg-emerald-50 transition cursor-pointer sm:hidden"
              aria-label={t('Giỏ báo giá', 'Quote cart')}
            >
              <ShoppingCart className="w-5 h-5 xs:w-6 xs:h-6" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#064D35] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </button>

            <button
              type="button"
              className="p-2 rounded-lg text-gray-700 hover:text-[#064D35] hover:bg-emerald-50 transition focus:outline-none cursor-pointer"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6 xs:w-7 xs:h-7" /> : <Menu className="w-6 h-6 xs:w-7 xs:h-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Cart Drawer Overlay */}
      {cartDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs transition-opacity">
          <div className="bg-[#FFFCF6] w-full max-w-full sm:max-w-md h-full shadow-2xl flex flex-col border-l border-emerald-900/10">
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-emerald-50/50">
              <div className="flex items-center gap-2 text-[#064D35]">
                <ShoppingCart className="w-5 h-5" />
                <h3 className="font-extrabold text-sm uppercase">
                  {t(`Giỏ yêu cầu báo giá (${items.length})`, `Quote Cart (${items.length})`)}
                </h3>
              </div>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="p-1.5 text-gray-500 hover:text-gray-800 rounded-lg cursor-pointer"
                aria-label={t('Đóng', 'Close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-12 text-gray-500 space-y-3">
                  <ShoppingCart className="w-12 h-12 mx-auto text-gray-300" />
                  <p className="text-sm font-medium">{t('Giỏ báo giá đang trống', 'Your quote cart is empty')}</p>
                  <p className="text-xs text-gray-400">
                    {t(
                      'Chọn các loại vật liệu xây dựng hoặc cốt liệu tái chế để thêm vào danh sách báo giá.',
                      'Select construction materials or recycled aggregates to add them to your quote list.'
                    )}
                  </p>
                  <Link
                    to="/vat-lieu"
                    onClick={() => setCartDrawerOpen(false)}
                    className="inline-block mt-3 px-4 py-2 bg-[#064D35] text-white rounded-lg text-xs font-bold uppercase tracking-wider"
                  >
                    {t('Xem catalog vật liệu', 'Browse Materials Catalog')}
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.slug} className="p-3 bg-white rounded-xl border border-emerald-900/10 flex items-center justify-between gap-3 shadow-2xs">
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{item.name}</h4>
                      <p className="text-[11px] text-gray-500">
                        {item.category} • {t('Đơn vị:', 'Unit:')} {item.unit}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center border border-gray-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.slug, item.quantity - 5)}
                          className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 cursor-pointer"
                        >
                          -
                        </button>
                        <span className="px-2 py-0.5 text-xs font-bold text-[#064D35] min-w-[28px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.slug, item.quantity + 5)}
                          className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-100 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.slug)}
                        className="text-red-500 hover:text-red-700 text-xs p-1 cursor-pointer"
                        title={t('Xóa', 'Remove')}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-white space-y-3">
                <div className="text-xs text-gray-500 flex justify-between">
                  <span>{t('Tổng số lượng ước tính:', 'Estimated total volume:')}</span>
                  <span className="font-bold text-[#064D35]">
                    {totalCount} {t('(tấn / m³)', '(tons / m³)')}
                  </span>
                </div>
                <button
                  onClick={handleProceedQuote}
                  className="w-full py-3.5 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <Send className="w-4 h-4 text-[#B2E5C0]" />
                  <span>{t('Điền thông tin & Nhận báo giá', 'Proceed to Request Quote')}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#FFFCF6] border-t border-emerald-900/10 shadow-2xl max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2 w-full max-w-full">
          {/* Language switcher inside mobile drawer */}
          <div className="flex items-center justify-between px-3 py-2 mb-2 bg-emerald-50/80 rounded-xl border border-emerald-200/70">
            <span className="text-xs font-bold text-[#064D35] flex items-center gap-1.5">
              <Globe className="w-4 h-4" />
              <span>{t('Ngôn ngữ hiển thị', 'Display Language')}</span>
            </span>
            <div className="inline-flex bg-white rounded-lg p-0.5 border border-emerald-900/15">
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-extrabold transition cursor-pointer',
                  lang === 'vi' ? 'bg-[#064D35] text-white' : 'text-gray-600'
                )}
              >
                Tiếng Việt
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-extrabold transition cursor-pointer',
                  lang === 'en' ? 'bg-[#064D35] text-white' : 'text-gray-600'
                )}
              >
                English
              </button>
            </div>
          </div>

          {navigationItems.map((item) => {
            const hasChildren = item.children && item.children.length > 0

            if (!hasChildren) {
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block px-3 py-2.5 text-sm font-bold uppercase rounded-md transition',
                      isActive ? 'bg-emerald-100/70 text-[#064D35] font-extrabold' : 'text-gray-800 hover:bg-gray-50'
                    )
                  }
                >
                  {item.title}
                </NavLink>
              )
            }

            const isOpen = openSubmenu === item.title

            return (
              <div key={item.href} className="border-b border-gray-100 pb-1">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex-grow px-3 py-2.5 text-sm font-bold uppercase text-gray-800 hover:text-[#064D35]"
                  >
                    {item.title}
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => toggleSubmenu(item.title)}
                    className="p-2 text-gray-500 hover:text-[#064D35]"
                    aria-label={`Toggle ${item.title}`}
                  >
                    <ChevronDown
                      className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div className="pl-4 pr-2 py-1 space-y-1 bg-emerald-50/60 rounded-lg my-1">
                    {item.children?.map((sub) => (
                      <NavLink
                        key={sub.href}
                        to={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            'block px-3 py-2 text-xs font-semibold rounded transition',
                            isActive ? 'text-[#064D35] font-bold bg-white shadow-xs' : 'text-gray-600 hover:text-[#064D35]'
                          )
                        }
                      >
                        {sub.title}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            )
          })}

          {/* Quick contact & quote on mobile */}
          <div className="pt-4 mt-4 border-t border-gray-100 flex flex-col gap-2">
            <Link
              to="/yeu-cau-bao-gia"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 py-3 bg-[#064D35] text-white rounded-xl font-bold shadow-md tracking-wider uppercase text-xs"
            >
              <Send className="w-4 h-4 text-[#B2E5C0]" />
              <span>{t('Yêu cầu báo giá trực tuyến', 'Request an Online Quote')}</span>
            </Link>
            <a
              href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
              className="flex items-center justify-center gap-2 py-3 bg-emerald-100 text-[#064D35] rounded-xl font-bold tracking-wider uppercase text-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Hotline 24/7: {companyInfo.hotline}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
