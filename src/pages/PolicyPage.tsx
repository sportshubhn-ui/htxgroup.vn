import { Link, useLocation } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
import { Shield, FileCheck, ChevronRight, AlertCircle } from 'lucide-react'

export function PolicyPage() {
  const location = useLocation()
  const isPrivacy = location.pathname.includes('chinh-sach-bao-mat')
  const { companyInfo, t } = useSiteData()

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title={
          isPrivacy
            ? t('Chính Sách Bảo Mật Thông Tin', 'Information Privacy Policy')
            : t('Điều Kiện Giao Dịch & Quy Định Bãi Đổ', 'Terms of Service & Yard Regulations')
        }
        description={t(
          'Văn bản quy định của Công ty TNHH TM&DV Giải Pháp Hành Tinh Xanh.',
          'Official policy documentation of Green Planet Solutions Trading & Service Co., Ltd.'
        )}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">
            {isPrivacy
              ? t('Chính sách bảo mật', 'Privacy Policy')
              : t('Điều kiện giao dịch', 'Terms of Service')}
          </span>
        </nav>

        {/* Heading */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            {isPrivacy ? <Shield className="w-3.5 h-3.5" /> : <FileCheck className="w-3.5 h-3.5" />}
            <span>{t('Văn bản pháp lý', 'Legal Policy')}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35]">
            {isPrivacy
              ? t('CHÍNH SÁCH BẢO MẬT THÔNG TIN KHÁCH HÀNG', 'CLIENT INFORMATION PRIVACY POLICY')
              : t('ĐIỀU KIỆN TIẾP NHẬN & GIAO DỊCH DỊCH VỤ', 'RECEPTION CONDITIONS & TERMS OF SERVICE')}
          </h1>
          <p className="mt-2 text-xs text-gray-500">
            {t(
              `Áp dụng cho khách hàng, đối tác giao dịch với ${companyInfo.name} qua website htxgroup.vn`,
              `Applicable to all clients and partners engaging with ${companyInfo.name} via htxgroup.vn`
            )}
          </p>
        </div>

        {/* Notice */}
        <div className="mb-8 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 text-xs text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">{t('Thông báo pháp lý:', 'Legal Notice:')}</span>{' '}
            {t(
              'Nội dung chính sách được bộ phận pháp chế của Hành Tinh Xanh rà soát định kỳ theo quy chuẩn pháp luật hiện hành.',
              'Policy terms are periodically reviewed by Green Planet’s legal department to maintain full compliance with current regulations.'
            )}
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald-900/10 shadow-xs space-y-6 text-xs sm:text-sm text-gray-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('1. Mục đích thu thập thông tin', '1. Purpose of Information Collection')}
                </h3>
                <p>
                  {t(
                    'Hành Tinh Xanh chỉ thu thập các thông tin tối thiểu cần thiết để phục vụ công tác liên hệ, khảo sát khối lượng thực tế, lập phương án vận chuyển và gửi bảng báo giá theo yêu cầu của Quý khách.',
                    'Green Planet collects only the minimal information necessary to contact clients, inspect project volumes, coordinate transport, and deliver requested quotations.'
                  )}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('2. Phạm vi sử dụng thông tin', '2. Scope of Information Use')}
                </h3>
                <p>
                  {t(
                    'Thông tin thu thập từ các biểu mẫu "Yêu cầu báo giá" hoặc "Liên hệ" được sử dụng nội bộ để:',
                    'Information submitted through "Request a Quote" or "Contact" forms is used internally to:'
                  )}
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    {t(
                      'Điều phối nhân viên liên hệ xác nhận tọa độ công trình và thời gian đón xe.',
                      'Assign staff to confirm project coordinates and truck dispatch schedules.'
                    )}
                  </li>
                  <li>
                    {t(
                      'Lập biên bản giao nhận và đối soát khối lượng tại bãi chính quy của công ty.',
                      'Prepare handover records and volume reconciliations at our licensed facility.'
                    )}
                  </li>
                  <li>
                    {t(
                      'Gửi hợp đồng nguyên tắc hoặc biên bản bàn giao - xử lý chất thải rắn xây dựng.',
                      'Issue master service agreements and official C&D waste acceptance certificates.'
                    )}
                  </li>
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('3. Cam kết không chia sẻ dữ liệu', '3. Data Protection Commitment')}
                </h3>
                <p>
                  {t(
                    'Chúng tôi tuyệt đối không bán, cho thuê hoặc chuyển nhượng thông tin liên hệ của Quý khách cho bất kỳ bên thứ ba nào vì mục đích quảng cáo không mong muốn.',
                    'We never sell, rent, or transfer client contact information to third parties for unauthorized marketing purposes.'
                  )}
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('1. Quy định về chủng loại phế thải đưa vào bãi', '1. Accepted Waste Material Regulations')}
                </h3>
                <p>
                  {t(
                    'Bãi tập kết tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội chỉ tiếp nhận chất thải rắn xây dựng thông thường (bê tông, trạc gạch vữa, đất đào sạch). Tuyệt đối không tiếp nhận chất thải nguy hại, bùn độc hại hoặc rác sinh hoạt.',
                    'Our facility at Alley 46 Lien Mac, Thuong Cat, Hanoi accepts only non-hazardous construction solid waste (concrete, brick rubble, clean excavated soil). Hazardous waste, toxic sludge, and household trash are strictly prohibited.'
                  )}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('2. Quy định về phương tiện vận tải', '2. Transport Vehicle Requirements')}
                </h3>
                <p>
                  {t(
                    'Phương tiện lưu thông vào bãi phải chấp hành Luật Giao thông đường bộ, có bạt phủ cơ học che kín thành thùng, đảm bảo vệ sinh và không rơi vãi trên tuyến đường vận chuyển. Lái xe tuân thủ hướng dẫn của cán bộ điều phối tại bãi chính quy được cấp phép của công ty.',
                    'All incoming vehicles must obey traffic laws, use enclosed beds with mechanical tarps to prevent spillage, and follow yard coordinator instructions.'
                  )}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-bold text-gray-900 text-sm uppercase">
                  {t('3. Nghiệm thu khối lượng & Thanh toán', '3. Volume Acceptance & Payment')}
                </h3>
                <p>
                  {t(
                    'Khối lượng giao dịch căn cứ theo biên bản nghiệm thu giao nhận lập tại bãi chính quy được cấp phép của công ty. Các điều khoản thanh toán, xuất hóa đơn VAT được thực hiện theo hợp đồng cung ứng dịch vụ đã ký kết giữa hai bên.',
                    'Transaction volumes are verified against official handover records issued at our licensed yard. Payment terms and VAT invoicing follow the executed service agreement.'
                  )}
                </p>
              </section>
            </>
          )}

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-gray-500 text-xs">{t('Mọi thắc mắc xin liên hệ Hotline:', 'For inquiries please call Hotline:')}</span>
            <span className="font-bold text-[#064D35]">{companyInfo.hotline}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
