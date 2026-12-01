import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Sprout,
  Navigation,
  ExternalLink,
  AlertCircle
} from 'lucide-react'
import { useSiteData } from '@/hooks/useSiteData'

export function ContactPage() {
  const { companyInfo, t } = useSiteData()

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    website: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedCode, setSubmittedCode] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    setSubmitting(true)

    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'lien-he',
          customerName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          website: formData.website,
          wasteType: formData.subject || t('Tư vấn dịch vụ / Hỗ trợ', 'Service Consultation / Support'),
          notes: formData.subject ? `[${formData.subject}] ${formData.message}` : formData.message,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; error?: string; inquiry?: { code: string } }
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

      setSubmitting(false)
      setSubmittedCode(data.inquiry.code)
      setFormData({ fullName: '', email: '', phone: '', subject: '', message: '', website: '' })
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

  return (
    <div className="bg-[#FFFCF6] py-10 lg:py-14 min-h-[75vh]">
      <SEO
        title={t('Liên Hệ & Công Bố Bãi Tiếp Nhận CTRXD', 'Contact & Licensed C&D Waste Reception Yard')}
        description={t(
          'Thông tin liên hệ Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh - Bãi tập kết CTRXD Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội. Trụ sở 138 Giảng Võ, Ba Đình. Hotline 0707 155 666.',
          'Contact Green Planet Solutions Trading & Service Co., Ltd. Reception Yard: Alley 46 Lien Mac, Thuong Cat, Hanoi. Office: 138 Giang Vo, Ba Dinh, Hanoi. Hotline: 0707 155 666.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Liên Hệ', 'Contact')}</span>
        </nav>

        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <Sprout className="w-3.5 h-3.5" />
            <span>{t('Kết nối & Hợp tác', 'Connect & Partner')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {t('THÔNG TIN LIÊN HỆ & BÃI TIẾP NHẬN CTRXD', 'CONTACT INFORMATION & RECEPTION FACILITY')}
          </h1>
          <p className="mt-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
            {t(
              'Hành Tinh Xanh sẵn sàng đồng hành cùng các chủ đầu tư, nhà thầu xây dựng trong việc tiếp nhận xử lý phế thải và cung ứng vật liệu cát đá tái chế.',
              'Green Planet is ready to partner with developers and contractors on construction waste management and recycled/natural building material supplies.'
            )}
          </p>
        </div>

        {/* Pinned Map Section */}
        <div className="bg-white rounded-3xl p-4 sm:p-6 border border-emerald-900/10 shadow-sm mb-12 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-[#064D35]" />
              <div>
                <h3 className="font-bold text-sm text-gray-900 uppercase">
                  {t(
                    'Vị trí ghim định vị Google Maps – Bãi tập kết xử lý CTRXD Hành Tinh Xanh',
                    'Google Maps Pin – Green Planet C&D Waste Reception Yard'
                  )}
                </h3>
                <p className="text-xs text-gray-500">
                  {t('Địa chỉ:', 'Address:')} {companyInfo.yardAddress}
                </p>
              </div>
            </div>

            <a
              href={companyInfo.googleMapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold transition shadow-xs shrink-0"
            >
              <span>{t('Mở bản đồ dẫn đường', 'Open Directions in Maps')}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#B2E5C0]" />
            </a>
          </div>

          <div className="relative w-full h-[360px] sm:h-[440px] rounded-2xl overflow-hidden border border-gray-200">
            <iframe
              src={companyInfo.mapEmbedUrl}
              title={`Google Maps ${companyInfo.yardAddress}`}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-emerald-900/10 space-y-6">
              <div>
                <h2 className="text-base font-extrabold uppercase text-[#064D35]">
                  {companyInfo.name}
                </h2>
                <p className="text-xs text-emerald-800 font-semibold italic mt-0.5">
                  "{companyInfo.slogan}"
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-gray-700">
                <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <MapPin className="w-5 h-5 text-[#064D35] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block font-bold">{t('Văn phòng trụ sở:', 'Head Office:')}</strong>
                    <span>{companyInfo.officeAddress}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-emerald-50/70 rounded-2xl border border-emerald-200/60">
                  <Sprout className="w-5 h-5 text-[#064D35] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#064D35] block font-bold">{t('Bãi tập kết & Xử lý CTRXD:', 'C&D Waste Reception Yard:')}</strong>
                    <span className="text-gray-900 font-medium">{companyInfo.yardAddress}</span>
                    <p className="text-[11px] text-emerald-800 mt-0.5">
                      {t('Bãi chính quy được cấp phép • Tiếp nhận xe 24/7', 'Licensed facility • Open 24/7')}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3 py-2.5 bg-gray-50 rounded-2xl">
                  <Phone className="w-5 h-5 text-[#064D35] shrink-0" />
                  <div>
                    <strong className="text-gray-900 block font-bold">{t('Hotline tiếp nhận 24/7:', '24/7 Dispatch Hotline:')}</strong>
                    <a href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`} className="text-[#064D35] font-extrabold text-base hover:underline">
                      {companyInfo.hotline}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-3 py-2.5 bg-gray-50 rounded-2xl">
                  <Mail className="w-5 h-5 text-[#064D35] shrink-0" />
                  <div>
                    <strong className="text-gray-900 block font-bold">{t('Email chính thức:', 'Official Email:')}</strong>
                    <span>{companyInfo.email}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 px-3 py-2.5 bg-gray-50 rounded-2xl">
                  <Clock className="w-5 h-5 text-[#064D35] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-gray-900 block font-bold">{t('Thời gian làm việc:', 'Operating Hours:')}</strong>
                    <span>
                      {t(
                        'Văn phòng: Thứ 2 – Thứ 7 (08:00 – 17:30) • Bãi đón xe: 24/7',
                        'Office: Mon – Sat (08:00 – 17:30) • Reception Yard: 24/7'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Environmental Commitment Card */}
            <div className="p-6 bg-gradient-to-br from-[#064D35] to-[#03271B] text-white rounded-3xl shadow-sm space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#B2E5C0]" />
                <h3 className="font-bold text-sm uppercase tracking-wide">
                  {t('Cam kết vì môi trường Thủ đô', 'Commitment to Hanoi’s Environment')}
                </h3>
              </div>
              <p className="text-xs text-emerald-100 leading-relaxed">
                {t(
                  'Chúng tôi cam kết cấp đầy đủ hóa đơn, hợp đồng vận chuyển và biên bản bàn giao - xử lý chất thải rắn xây dựng (CTRXD) theo đúng quy định hiện hành của UBND TP Hà Nội và Sở TN&MT.',
                  'We provide full VAT invoices, haulage contracts, and official construction waste handover & processing records in strict compliance with Hanoi People’s Committee and DONRE regulations.'
                )}
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xs border border-emerald-900/10">
              <h2 className="text-lg font-bold uppercase text-gray-900 mb-1">
                {t('GỬI YÊU CẦU TIẾP NHẬN & BÁO GIÁ', 'SEND AN INQUIRY OR QUOTE REQUEST')}
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                {t(
                  'Quý khách vui lòng cung cấp thông tin công trình hoặc nhu cầu vật liệu tái sinh:',
                  'Please share your project details or material supply requirements:'
                )}
              </p>

              {submittedCode ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#064D35] mx-auto" />
                  <h3 className="text-lg font-bold text-gray-900">
                    {t('Gửi yêu cầu thành công!', 'Inquiry Submitted Successfully!')}
                  </h3>
                  <p className="text-xs font-mono font-bold text-[#064D35]">
                    {t('Mã tra cứu:', 'Reference Code:')} {submittedCode}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed max-w-md mx-auto">
                    {t(
                      'Cảm ơn Quý khách đã liên hệ với Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh. Bộ phận điều phối sẽ liên hệ lại qua số điện thoại của Quý khách trong thời gian sớm nhất.',
                      'Thank you for contacting Green Planet Solutions. Our dispatch team will call you back shortly.'
                    )}
                  </p>
                  <button
                    onClick={() => setSubmittedCode(null)}
                    className="mt-4 px-5 py-2.5 bg-[#064D35] text-white rounded-xl text-xs font-bold uppercase hover:bg-[#043826] cursor-pointer"
                  >
                    {t('Gửi biểu mẫu khác', 'Send Another Inquiry')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t('Họ và tên / Đơn vị', 'Full Name / Company')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder={t('Nguyễn Văn A / Công ty CP Xây Dựng...', 'John Doe / Construction Corp...')}
                        className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t('Số điện thoại', 'Phone Number')} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0912 345 678"
                        className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@example.com"
                        className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 mb-1">
                        {t('Dịch vụ cần tư vấn', 'Service of Interest')}
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full h-11 px-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none bg-white"
                      >
                        <option value="">{t('-- Chọn dịch vụ --', '-- Select a service --')}</option>
                        <option value="Tiếp nhận CTRXD tại bãi Liên Mạc - Thượng Cát">
                          {t('Tiếp nhận CTRXD tại bãi Liên Mạc - Thượng Cát', 'C&D Waste Drop-off at Lien Mac Yard')}
                        </option>
                        <option value="Thu gom & Vận chuyển phế thải công trình">
                          {t('Thu gom & Vận chuyển phế thải công trình', 'On-Site Collection & Waste Transport')}
                        </option>
                        <option value="Mua cốt liệu tái chế (RCA) & Cát đá">
                          {t('Mua cốt liệu tái chế (RCA) & Cát đá', 'Purchase Recycled Aggregates (RCA) & Materials')}
                        </option>
                        <option value="Thuê máy nghiền kẹp hàm công suất lớn">
                          {t('Thuê máy nghiền kẹp hàm công suất lớn', 'High-Capacity Jaw Crusher Rental')}
                        </option>
                        <option value="Hợp tác khác">
                          {t('Hợp tác khác', 'Other Partnership Inquiry')}
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      {t('Nội dung yêu cầu / Địa điểm công trình', 'Inquiry Details / Project Location')} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t(
                        'Mô tả chi tiết công trình, địa chỉ phát sinh CTRXD, khối lượng dự kiến (tấn/m³), loại xe...',
                        'Describe project details, site address, estimated volume (tons/m³), vehicle access...'
                      )}
                      className="w-full p-3.5 text-xs sm:text-sm border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#064D35] focus:outline-none"
                    />
                  </div>

                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  {submitError && (
                    <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto px-8 py-3.5 bg-[#064D35] hover:bg-[#043826] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shadow-md"
                  >
                    <Send className="w-4 h-4 text-[#B2E5C0]" />
                    <span>
                      {submitting
                        ? t('Đang gửi...', 'Submitting...')
                        : t('Gửi yêu cầu', 'Submit Inquiry')}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
