import { useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useQuoteCart } from '@/context/QuoteCartContext'
import { useSiteData } from '@/hooks/useSiteData'
import {
  Send,
  Truck,
  Warehouse,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
  FileText,
  Clock,
  Phone,
  Trash2,
  ChevronRight
} from 'lucide-react'

type QuoteType = 'thu-gom' | 'dua-vao-bai' | 'mua-vat-lieu'

interface InquiryPayload {
  code: string
  type: QuoteType
  submittedAt: string
  customerName: string
  companyName: string
  phone: string
  email: string
  projectLocation: string
  wasteType: string
  estimatedVolume: string
  expectedDate: string
  accessCondition: string
  vehicleCount: string
  notes: string
  cartItems: any[]
}

export function QuoteRequestPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const tabParam = (searchParams.get('type') as QuoteType) || 'thu-gom'
  const [activeTab, setActiveTab] = useState<QuoteType>(tabParam)
  const { items, removeItem, clearCart } = useQuoteCart()
  const { companyInfo, t, isEn } = useSiteData()

  const [customerName, setCustomerName] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [projectLocation, setProjectLocation] = useState('')
  const [wasteType, setWasteType] = useState('Bê tông tháo dỡ')
  const [estimatedVolume, setEstimatedVolume] = useState('20')
  const [volumeUnit, setVolumeUnit] = useState('m³')
  const [expectedDate, setExpectedDate] = useState('')
  const [accessCondition, setAccessCondition] = useState('Đường rộng, xe tải 4 chân tiếp cận được')
  const [vehicleCount, setVehicleCount] = useState('2')
  const [notes, setNotes] = useState('')
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(true)

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [quoteSuccess, setQuoteSuccess] = useState<InquiryPayload | null>(null)

  useEffect(() => {
    const typeParam = searchParams.get('type') as QuoteType
    if (typeParam && ['thu-gom', 'dua-vao-bai', 'mua-vat-lieu'].includes(typeParam)) {
      setActiveTab(typeParam)
    }
  }, [searchParams])

  const handleTabChange = (nextTab: QuoteType) => {
    setActiveTab(nextTab)
    setSearchParams({ type: nextTab })
    setSubmitError(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)

    if (activeTab === 'mua-vat-lieu' && items.length === 0 && !notes.trim()) {
      setSubmitError(
        t(
          'Vui lòng chọn ít nhất 1 mặt hàng vật liệu từ catalog hoặc nhập tên vật liệu cần mua trong phần Ghi chú.',
          'Please select at least 1 material from the catalog or specify your required materials in the Notes field.'
        )
      )
      return
    }

    setSubmitting(true)

    const payload = {
      type: activeTab,
      customerName,
      companyName,
      phone,
      email,
      website,
      projectLocation:
        activeTab === 'dua-vao-bai'
          ? 'Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội'
          : projectLocation,
      wasteType:
        activeTab === 'mua-vat-lieu'
          ? `Đặt mua vật liệu (${items.length} mặt hàng)`
          : wasteType,
      estimatedVolume:
        activeTab === 'thu-gom'
          ? `${estimatedVolume} ${volumeUnit}`
          : activeTab === 'dua-vao-bai'
          ? `${vehicleCount} xe`
          : items.length > 0
          ? items.map((i) => `${i.name}: ${i.quantity} ${i.unit}`).join('; ')
          : 'Theo yêu cầu ghi chú',
      expectedDate,
      accessCondition: activeTab === 'thu-gom' ? accessCondition : '',
      vehicleCount: activeTab === 'dua-vao-bai' ? vehicleCount : '',
      notes,
      cartItems: activeTab === 'mua-vat-lieu' ? items : [],
    }

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string; inquiry?: InquiryPayload }

      if (!res.ok || !data.ok || !data.inquiry) {
        setSubmitError(
          data.error ||
            t(
              'Không thể gửi yêu cầu lúc này. Vui lòng gọi Hotline 0707 155 666.',
              'Unable to submit your request right now. Please call Hotline 0707 155 666.'
            )
        )
        setSubmitting(false)
        return
      }

      if (activeTab === 'mua-vat-lieu') {
        clearCart()
      }
      setSubmitting(false)
      setQuoteSuccess(data.inquiry)
    } catch {
      setSubmitError(
        t(
          'Lỗi kết nối máy chủ. Vui lòng thử lại hoặc gọi trực tiếp Hotline 0707 155 666.',
          'Server connection error. Please try again or call Hotline 0707 155 666 directly.'
        )
      )
      setSubmitting(false)
    }
  }

  const downloadDraftSummary = () => {
    if (!quoteSuccess) return
    const text = isEn
      ? `QUOTE REQUEST SUMMARY — GREEN PLANET SOLUTIONS\n` +
        `Reference Code: ${quoteSuccess.code}\n` +
        `Submitted At: ${quoteSuccess.submittedAt}\n` +
        `Request Type: ${quoteSuccess.type === 'thu-gom' ? 'On-Site Collection' : quoteSuccess.type === 'dua-vao-bai' ? 'Lien Mac Yard Drop-off' : 'Construction Material Order'}\n` +
        `Client: ${quoteSuccess.customerName} (${quoteSuccess.companyName || 'Individual'})\n` +
        `Phone: ${quoteSuccess.phone}\n` +
        `Email: ${quoteSuccess.email || 'N/A'}\n` +
        `Location: ${quoteSuccess.projectLocation || 'Not provided'}\n` +
        `Notes: ${quoteSuccess.notes || 'None'}\n` +
        `Status: Successfully sent to Green Planet dispatch — Awaiting coordinator confirmation.\n` +
        `24/7 Hotline: 0707 155 666`
      : `PHIẾU YÊU CẦU BÁO GIÁ — HÀNH TINH XANH\n` +
        `Mã yêu cầu: ${quoteSuccess.code}\n` +
        `Thời điểm tạo: ${quoteSuccess.submittedAt}\n` +
        `Loại hình: ${quoteSuccess.type === 'thu-gom' ? 'Thu gom công trình' : quoteSuccess.type === 'dua-vao-bai' ? 'Tiếp nhận vào bãi Liên Mạc' : 'Mua vật liệu xây dựng'}\n` +
        `Khách hàng: ${quoteSuccess.customerName} (${quoteSuccess.companyName || 'Cá nhân'})\n` +
        `Điện thoại: ${quoteSuccess.phone}\n` +
        `Email: ${quoteSuccess.email || 'Không có'}\n` +
        `Địa điểm: ${quoteSuccess.projectLocation || 'Chưa cung cấp'}\n` +
        `Nội dung chi tiết: ${quoteSuccess.notes || 'Không có ghi chú'}\n` +
        `Trạng thái: Đã gửi thành công tới hệ thống điều phối Hành Tinh Xanh — Đang chờ nhân viên xác nhận.\n` +
        `Hotline hỗ trợ: 0707 155 666`

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${quoteSuccess.code}-Quote-HTX.txt`
    a.click()
  }

  return (
    <div className="bg-[#FFFCF6] min-h-[85vh] py-10 lg:py-14">
      <SEO
        title={t('Yêu Cầu Báo Giá Trực Tuyến', 'Online Quote & Booking Request')}
        description={t(
          'Gửi yêu cầu báo giá thu gom phế thải công trình, đăng ký đưa xe vào bãi Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội, hoặc đặt mua cát đá cốt liệu tái chế từ Hành Tinh Xanh.',
          'Request quotes for on-site waste removal, book drop-offs at Alley 46 Lien Mac Yard, or order construction materials and recycled aggregates from Green Planet.'
        )}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Yêu cầu báo giá', 'Request a Quote')}</span>
        </nav>

        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {t('YÊU CẦU BÁO GIÁ & ĐẶT LỊCH TIẾP NHẬN', 'REQUEST A QUOTE & SCHEDULE RECEPTION')}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
            {t(
              'Hệ thống tiếp nhận nhu cầu trực tuyến của Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh. Phản hồi báo giá minh bạch trong vòng 30 phút.',
              'Online inquiry portal of Green Planet Solutions Trading & Service Co., Ltd. Transparent quotation response within 30 minutes.'
            )}
          </p>
        </div>

        {/* Success confirmation view */}
        {quoteSuccess ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-900/10 shadow-lg text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-[#064D35]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                {t('Ghi nhận yêu cầu thành công', 'Request Received Successfully')}
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                {t('Mã tra cứu của bạn:', 'Your Reference Code:')}{' '}
                <span className="text-[#064D35] font-mono">{quoteSuccess.code}</span>
              </h2>
              <p className="text-xs text-gray-500">
                {t('Thời gian tiếp nhận:', 'Submitted at:')} {quoteSuccess.submittedAt} ({t('Giờ Hà Nội', 'Hanoi Time')})
              </p>
            </div>

            <div className="p-4 bg-emerald-50/70 border border-emerald-200/80 rounded-2xl max-w-lg mx-auto text-xs text-emerald-950 text-left space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-[#064D35]">
                <Clock className="w-4 h-4" />
                <span>{t('Quy trình xử lý tiếp theo:', 'Next Steps:')}</span>
              </div>
              <p className="leading-relaxed">
                {t(
                  `Cán bộ điều phối của Hành Tinh Xanh sẽ kiểm tra điều kiện bãi / đội xe và liên hệ lại trực tiếp qua số điện thoại ${quoteSuccess.phone} để chốt lịch và gửi bản báo giá chính thức.`,
                  `A Green Planet coordinator will verify yard/fleet availability and call you back at ${quoteSuccess.phone} to confirm your schedule and issue an official quotation.`
                )}
              </p>
              {quoteSuccess.type === 'dua-vao-bai' && (
                <p className="font-semibold text-emerald-800 text-[11px] bg-white p-2 rounded-lg border border-emerald-300">
                  ⚠️{' '}
                  {t(
                    'Lưu ý: Đây là lịch đề nghị, chờ nhân viên bãi xác nhận trước khi phương tiện xuất phát vào Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội.',
                    'Note: This is a requested slot; please await yard coordinator confirmation before dispatching trucks to Alley 46 Lien Mac, Thuong Cat, Hanoi.'
                  )}
                </p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={downloadDraftSummary}
                className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t('Tải bản tóm tắt nhu cầu (.txt)', 'Download Summary (.txt)')}</span>
              </button>

              <button
                onClick={() => {
                  setQuoteSuccess(null)
                  if (activeTab === 'mua-vat-lieu') clearCart()
                }}
                className="px-6 py-2.5 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition cursor-pointer shadow-md"
              >
                {t('Gửi yêu cầu khác', 'Submit Another Request')}
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-emerald-900/10 shadow-sm overflow-hidden">
            {/* Tab navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-gray-200 bg-gray-50/60">
              <button
                type="button"
                onClick={() => handleTabChange('thu-gom')}
                className={`py-4 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer border-b-2 ${
                  activeTab === 'thu-gom'
                    ? 'border-[#064D35] text-[#064D35] bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>{t('1. Thu gom tại công trình', '1. On-Site Collection')}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('dua-vao-bai')}
                className={`py-4 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer border-b-2 ${
                  activeTab === 'dua-vao-bai'
                    ? 'border-[#064D35] text-[#064D35] bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <Warehouse className="w-4 h-4" />
                <span>{t('2. Đưa hàng vào bãi Liên Mạc', '2. Lien Mac Yard Drop-off')}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange('mua-vat-lieu')}
                className={`py-4 px-4 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition cursor-pointer border-b-2 ${
                  activeTab === 'mua-vat-lieu'
                    ? 'border-[#064D35] text-[#064D35] bg-white'
                    : 'border-transparent text-gray-500 hover:text-gray-900'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{t(`3. Mua vật liệu (${items.length})`, `3. Order Materials (${items.length})`)}</span>
              </button>
            </div>

            {/* Form body */}
            <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-6">
              {activeTab === 'thu-gom' && (
                <div className="p-3.5 bg-emerald-50 rounded-xl text-xs text-emerald-900 flex items-center gap-2.5">
                  <Truck className="w-5 h-5 text-[#064D35] shrink-0" />
                  <span>
                    {t(
                      'Dịch vụ thu gom trọn gói: Nhân công, máy xúc bốc xúc, đội xe tải ben vận chuyển phế thải từ công trình về bãi xử lý.',
                      'Turnkey collection service: Labor, grapple excavators, and enclosed dump trucks hauling waste from your site to our licensed yard.'
                    )}
                  </span>
                </div>
              )}

              {activeTab === 'dua-vao-bai' && (
                <div className="p-3.5 bg-amber-50 rounded-xl text-xs text-amber-900 flex items-center gap-2.5 border border-amber-200">
                  <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
                  <span>
                    <strong>{t('Điểm đổ:', 'Drop-off Point:')}</strong>{' '}
                    {t(
                      'Bãi chính quy được cấp phép của công ty tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội. Giờ làm việc: 24/7. "Lịch đề nghị — Chờ nhân viên điều phối xác nhận slot trước khi xe đến".',
                      'Licensed reception yard at Alley 46 Lien Mac, Thuong Cat, Hanoi. Open 24/7. Requested slot — please await dispatch confirmation prior to arrival.'
                    )}
                  </span>
                </div>
              )}

              {activeTab === 'mua-vat-lieu' && (
                <div className="space-y-4">
                  <div className="p-3.5 bg-emerald-50 rounded-xl text-xs text-emerald-900 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShoppingCart className="w-4 h-4 text-[#064D35]" />
                      <span>
                        {t(
                          `Các loại vật liệu đã chọn từ catalog (${items.length} mặt hàng)`,
                          `Selected catalog materials (${items.length} items)`
                        )}
                      </span>
                    </div>
                    <Link to="/vat-lieu" className="text-xs font-bold text-[#064D35] hover:underline">
                      {t('+ Thêm sản phẩm khác', '+ Add More Items')}
                    </Link>
                  </div>

                  {items.length === 0 ? (
                    <div className="text-center py-6 border border-dashed border-gray-300 rounded-xl bg-gray-50">
                      <p className="text-xs text-gray-500">
                        {t('Chưa có sản phẩm nào trong giỏ báo giá.', 'No materials currently in your quote cart.')}
                      </p>
                      <Link
                        to="/vat-lieu"
                        className="inline-block mt-2 px-4 py-1.5 bg-[#064D35] text-white rounded text-xs font-bold uppercase"
                      >
                        {t('Chọn vật liệu ngay', 'Browse Materials')}
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.slug} className="p-3 bg-gray-50 rounded-lg flex items-center justify-between text-xs">
                          <div>
                            <span className="font-bold text-gray-900">{item.name}</span>
                            <span className="text-gray-500 ml-2">({item.category})</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-[#064D35]">{item.quantity} {item.unit}</span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.slug)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Shared Contact Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('Họ và tên người liên hệ', 'Contact Full Name')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t('Nguyễn Văn A', 'John Doe')}
                    className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('Tên công ty / Nhà thầu (nếu có)', 'Company / Contractor Name (Optional)')}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder={t('Công ty CP Xây Dựng & Thương Mại...', 'ABC Construction JSC...')}
                    className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('Số điện thoại', 'Phone Number')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    {t('Email nhận báo giá', 'Email for Quotation')}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@example.com"
                    className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                  />
                </div>
              </div>

              {/* Dynamic inputs based on activeTab */}
              {activeTab === 'thu-gom' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Địa điểm công trình phát sinh', 'Project Site Location')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder={t('Số nhà, đường phố, quận/huyện tại Hà Nội...', 'Street address, district in Hanoi...')}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Loại chất thải chính', 'Primary Waste Type')}
                    </label>
                    <select
                      value={wasteType}
                      onChange={(e) => setWasteType(e.target.value)}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none bg-white"
                    >
                      <option value="Bê tông tháo dỡ">{t('Bê tông tháo dỡ dầm móng', 'Demolished Concrete Slabs & Beams')}</option>
                      <option value="Trạc xà bần, gạch vỡ">{t('Trạc xà bần, gạch vụn cải tạo', 'Renovation Rubble & Broken Bricks')}</option>
                      <option value="Đất đào móng công trình">{t('Đất đào móng công trình', 'Excavated Foundation Soil')}</option>
                      <option value="Hỗn hợp phế thải xây dựng">{t('Hỗn hợp phế thải xây dựng tổng hợp', 'Mixed Construction Debris')}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Khối lượng ước tính', 'Estimated Volume')}
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="1"
                        value={estimatedVolume}
                        onChange={(e) => setEstimatedVolume(e.target.value)}
                        className="w-2/3 h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                      />
                      <select
                        value={volumeUnit}
                        onChange={(e) => setVolumeUnit(e.target.value)}
                        className="w-1/3 h-11 px-2 text-xs border border-gray-300 rounded-xl bg-white"
                      >
                        <option value="m³">m³</option>
                        <option value="Tấn">{t('Tấn', 'Tons')}</option>
                        <option value="Chuyến xe">{t('Chuyến xe', 'Truckloads')}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Điều kiện đường tiếp cận xe', 'Truck Access Conditions')}
                    </label>
                    <input
                      type="text"
                      value={accessCondition}
                      onChange={(e) => setAccessCondition(e.target.value)}
                      placeholder={t('Xe 2.5T, xe 3 chân, hay ngõ hẹp...', '2.5T truck, 3-axle, narrow alley...')}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'dua-vao-bai' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Bãi tiếp nhận', 'Reception Facility')}
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={companyInfo.yardAddress}
                      className="w-full h-11 px-3.5 text-xs bg-gray-100 text-gray-700 border border-gray-300 rounded-xl cursor-not-allowed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Số lượng xe dự kiến đến bãi', 'Expected Number of Trucks')}
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={vehicleCount}
                      onChange={(e) => setVehicleCount(e.target.value)}
                      placeholder={t('Số lượng xe (vd: 3)', 'Number of trucks (e.g. 3)')}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Thời gian dự kiến vào bãi', 'Expected Arrival Date & Time')}
                    </label>
                    <input
                      type="datetime-local"
                      value={expectedDate}
                      onChange={(e) => setExpectedDate(e.target.value)}
                      className="w-full h-11 px-3.5 text-xs border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Loại chất thải trên xe', 'Waste Material on Truck')}
                    </label>
                    <select
                      value={wasteType}
                      onChange={(e) => setWasteType(e.target.value)}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none bg-white"
                    >
                      <option value="Bê tông tháo dỡ">{t('Bê tông tháo dỡ', 'Demolished Concrete')}</option>
                      <option value="Trạc xà bần, gạch vỡ">{t('Trạc gạch vỡ công trình', 'Construction Brick Rubble')}</option>
                      <option value="Đất đào sạch">{t('Đất đào móng sạch', 'Clean Excavated Soil')}</option>
                    </select>
                  </div>
                </div>
              )}

              {activeTab === 'mua-vat-lieu' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Địa chỉ nhận hàng / Công trình', 'Delivery Address / Project Site')}
                    </label>
                    <input
                      type="text"
                      required
                      value={projectLocation}
                      onChange={(e) => setProjectLocation(e.target.value)}
                      placeholder={t('Địa chỉ công trường cần cấp vật liệu...', 'Project site address for delivery...')}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      {t('Tiến độ giao hàng mong muốn', 'Desired Delivery Schedule')}
                    </label>
                    <input
                      type="text"
                      value={expectedDate}
                      onChange={(e) => setExpectedDate(e.target.value)}
                      placeholder={t('Giao ngay trong tuần / Cấp theo ngày...', 'Within this week / Daily schedule...')}
                      className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Note input */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('Ghi chú hoặc yêu cầu kỹ thuật đặc biệt', 'Notes or Special Technical Requirements')}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t(
                    'Yêu cầu kiểm nghiệm chất lượng, kích thước hạt, giấy tờ hóa đơn VAT, thời gian xe vào công trình...',
                    'Quality testing specs, aggregate gradation, VAT invoice requirements, delivery time windows...'
                  )}
                  className="w-full p-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                />
              </div>

              {/* Honeypot anti-spam */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {/* Consent checkbox */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="consent"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 w-4 h-4 text-[#064D35] rounded focus:ring-[#064D35]"
                />
                <label htmlFor="consent" className="text-xs text-gray-600 leading-tight">
                  {t(
                    'Tôi đồng ý để Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh liên hệ theo số điện thoại đã cung cấp để trao đổi phương án và gửi báo giá theo chính sách bảo mật thông tin.',
                    'I agree for Green Planet Solutions Trading & Service Co., Ltd to contact me via the phone number provided to discuss operational plans and send a quotation in accordance with the privacy policy.'
                  )}
                </label>
              </div>

              {submitError && (
                <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting || !consent}
                  className="w-full sm:w-auto px-8 py-3.5 bg-[#064D35] hover:bg-[#043826] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-[#B2E5C0]" />
                  <span>
                    {submitting
                      ? t('Đang gửi yêu cầu...', 'Submitting request...')
                      : t('Gửi yêu cầu báo giá ngay', 'Submit Quote Request')}
                  </span>
                </button>

                <div className="text-xs text-gray-500 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#064D35]" />
                  <span>
                    {t('Cần hỗ trợ tức thì? Gọi Hotline', 'Need immediate support? Call Hotline')}{' '}
                    <strong>{companyInfo.hotline}</strong>
                  </span>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
