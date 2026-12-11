import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ShieldCheck,
  Truck,
  MapPin,
  Phone,
  Send,
  Layers,
  Sparkles,
  ExternalLink,
  Newspaper
} from 'lucide-react'
import { useSiteData } from '@/hooks/useSiteData'
import { SEO } from '@/components/common/SEO'
import { useQuoteCart } from '@/context/QuoteCartContext'

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const { addItem } = useQuoteCart()
  const {
    t,
    homeHeroSlides,
    servicesData,
    productsData,
    equipmentData,
    partnersData,
    newsArticles,
    companyInfo,
  } = useSiteData()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % homeHeroSlides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [homeHeroSlides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % homeHeroSlides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + homeHeroSlides.length) % homeHeroSlides.length)
  }

  const processSteps = [
    {
      step: '01',
      title: t('Tiếp nhận nhu cầu', 'Receive Inquiry'),
      desc: t(
        'Qua hotline 0707 155 666 hoặc form trực tuyến trên website.',
        'Via 24/7 hotline 0707 155 666 or our online quote form.'
      ),
    },
    {
      step: '02',
      title: t('Khảo sát & Xác nhận', 'Survey & Verification'),
      desc: t(
        'Cán bộ kỹ thuật kiểm tra vị trí công trình, điều kiện tiếp cận xe và mẫu phế thải.',
        'Engineers inspect site location, truck access conditions, and waste samples.'
      ),
    },
    {
      step: '03',
      title: t('Báo giá & Hợp đồng', 'Quotation & Contract'),
      desc: t(
        'Gửi bảng báo giá chi tiết, phương án xe và ký kết hợp đồng vận chuyển xử lý.',
        'Provide detailed quotation, fleet plan, and sign transparent service contract.'
      ),
    },
    {
      step: '04',
      title: t('Triển khai thi công', 'Execution & Haulage'),
      desc: t(
        'Bốc xúc, vận chuyển xe ben phủ bạt hoặc tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty.',
        'Load and transport via tarped dump trucks or receive directly at our licensed yard.'
      ),
    },
    {
      step: '05',
      title: t('Bàn giao & Đối soát', 'Handover & Reconciliation'),
      desc: t(
        'Ký biên bản bàn giao mặt bằng sạch và cung cấp đầy đủ biên bản nghiệm thu giao nhận.',
        'Sign clean site handover minutes and issue complete acceptance documentation.'
      ),
    },
  ]

  return (
    <div className="bg-[#FFFCF6] text-[#172D24]">
      <SEO
        title={t('Trang Chủ – Giải Pháp Hành Tinh Xanh', 'Home – Green Planet Solutions')}
        description={t(
          'Giải pháp thu gom, vận chuyển, tiếp nhận và tái chế chất thải xây dựng, kết nối nguồn vật liệu với nhu cầu công trình tại Hà Nội. Hotline: 0707 155 666.',
          'Construction waste collection, transport, reception, and recycling solutions connecting green building materials to projects across Hanoi. Hotline: 0707 155 666.'
        )}
      />

      {/* 1. HERO SLIDER */}
      <section className="relative h-[500px] sm:h-[580px] lg:h-[640px] overflow-hidden bg-slate-950">
        {homeHeroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#03271B]/95 via-[#064D35]/80 to-transparent" />

            <div className="absolute inset-0 flex items-center">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="max-w-3xl space-y-4 text-white">
                  <div className="inline-flex items-center gap-2 bg-[#B2E5C0]/20 text-[#B2E5C0] border border-[#B2E5C0]/40 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                    <Sparkles className="w-3.5 h-3.5 text-[#B2E5C0]" />
                    <span>{companyInfo.slogan}</span>
                  </div>

                  <h1 className="text-xl xs:text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight drop-shadow-md break-words">
                    {slide.title}
                  </h1>

                  <p className="text-xs sm:text-base text-emerald-100/90 bg-[#03271B]/70 p-3 sm:p-4 rounded-xl backdrop-blur-xs max-w-2xl leading-relaxed border border-emerald-500/20">
                    {slide.desc}
                  </p>

                  <div className="pt-2 flex flex-col xs:flex-row gap-2.5 sm:gap-3 w-full sm:w-auto">
                    <Link
                      to={slide.primaryCtaLink}
                      className="inline-flex items-center justify-center gap-2 bg-[#064D35] hover:bg-[#043826] text-white px-6 py-3.5 rounded-xl font-bold uppercase text-xs tracking-wider transition shadow-lg shadow-emerald-950/40 cursor-pointer border border-[#B2E5C0]/40 text-center"
                    >
                      <span>{slide.primaryCtaText}</span>
                      <ArrowRight className="w-4 h-4 text-[#B2E5C0]" />
                    </Link>

                    <Link
                      to={slide.secondaryCtaLink}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider backdrop-blur-xs border border-white/20 transition cursor-pointer text-center"
                    >
                      <span>{slide.secondaryCtaText}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#064D35] text-white items-center justify-center transition backdrop-blur-xs cursor-pointer"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-[#064D35] text-white items-center justify-center transition backdrop-blur-xs cursor-pointer"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {homeHeroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide ? 'bg-[#B2E5C0] w-8' : 'bg-white/50 hover:bg-white w-2.5'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. HAI THẺ NHU CẦU CHÍNH */}
      <section className="relative z-20 -mt-6 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Journey 1 */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-900/10 shadow-lg flex flex-col justify-between group hover:border-[#064D35] transition">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold uppercase rounded-full">
                <Truck className="w-3.5 h-3.5" />
                <span>{t('Hành trình 1 • Quản lý chất thải', 'Solution 1 • Waste Management')}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-[#064D35] transition">
                {t(
                  'Bạn cần thu gom phế thải công trình hoặc đưa xe vào bãi?',
                  'Need on-site construction waste removal or yard drop-off?'
                )}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {t(
                  'Khảo sát hiện trường tận nơi, xúc dọn trọn gói bằng máy xúc gầu kẹp và xe ben; hoặc tiếp nhận và tập kết tại bãi chính quy được cấp phép của công ty tại Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội.',
                  'On-site inspection and turnkey loading with grapple excavators and dump trucks, or direct drop-off at our licensed reception yard at Alley 46 Lien Mac, Thuong Cat, Hanoi.'
                )}
              </p>
            </div>
            <div className="pt-6 flex flex-col xs:flex-row gap-2.5 sm:gap-3">
              <Link
                to="/yeu-cau-bao-gia?type=thu-gom"
                className="px-5 py-2.5 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow-xs text-center"
              >
                <span>{t('Yêu cầu thu gom', 'Request Collection')}</span>
                <ArrowRight className="w-4 h-4 text-[#B2E5C0]" />
              </Link>
              <Link
                to="/yeu-cau-bao-gia?type=dua-vao-bai"
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold uppercase transition text-center justify-center flex items-center"
              >
                {t('Đăng ký vào bãi Liên Mạc', 'Book Lien Mac Drop-off')}
              </Link>
            </div>
          </div>

          {/* Journey 2 */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-emerald-900/10 shadow-lg flex flex-col justify-between group hover:border-[#064D35] transition">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold uppercase rounded-full">
                <Layers className="w-3.5 h-3.5" />
                <span>{t('Hành trình 2 • Cung ứng vật tư', 'Solution 2 • Material Supply')}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-[#064D35] transition">
                {t(
                  'Bạn cần tìm vật liệu xây dựng hoặc cốt liệu tái chế (RCA)?',
                  'Looking for construction materials or Recycled Concrete Aggregate (RCA)?'
                )}
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                {t(
                  'Cung cấp đá 1x2, cấp phối đá dăm, cát bê tông, cát xây tô, cát san lấp và cốt liệu bê tông tái chế (RCA) đạt chuẩn kỹ thuật, tối ưu chi phí và thân thiện môi trường.',
                  'Supplying 1×2 stone, crushed stone base, concrete sand, plastering sand, backfill sand, ready-mix concrete, cement, and eco-friendly RCA meeting technical standards.'
                )}
              </p>
            </div>
            <div className="pt-6 flex flex-col xs:flex-row gap-2.5 sm:gap-3">
              <Link
                to="/vat-lieu"
                className="px-5 py-2.5 bg-[#064D35] hover:bg-[#043826] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition flex items-center justify-center gap-1.5 shadow-xs text-center"
              >
                <span>{t('Xem catalog vật liệu', 'Browse Materials Catalog')}</span>
                <ArrowRight className="w-4 h-4 text-[#B2E5C0]" />
              </Link>
              <Link
                to="/yeu-cau-bao-gia?type=mua-vat-lieu"
                className="px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl text-xs font-bold uppercase transition text-center justify-center flex items-center"
              >
                {t('Nhận báo giá theo khối lượng', 'Get Volume Quote')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BỐN DỊCH VỤ CỐT LÕI */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Dịch vụ trọn gói', 'Turnkey Solutions')}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('CHUỖI DỊCH VỤ XỬ LÝ CHẤT THẢI RẮN XÂY DỰNG', 'CONSTRUCTION WASTE MANAGEMENT CHAIN')}
            </h2>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
              {t(
                'Quy trình khép kín từ chân công trình đến nhà máy tái chế, bảo đảm pháp lý minh bạch 100% cho chủ đầu tư và nhà thầu.',
                'Closed-loop operations from project site to recycling plant, guaranteeing 100% legal transparency for developers and contractors.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicesData.map((svc, i) => (
              <div
                key={svc.slug}
                className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs hover:shadow-lg transition flex flex-col group"
              >
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={svc.image}
                    alt={svc.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded backdrop-blur-xs">
                    {t('Hình minh họa', 'Illustrative Photo')}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#064D35] text-[#B2E5C0] text-xs font-bold flex items-center justify-center absolute top-3 left-3 shadow-sm">
                    0{i + 1}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#064D35] transition leading-snug">
                      {svc.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                      {svc.shortDesc}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-gray-100">
                    <Link
                      to={`/dich-vu/${svc.slug}`}
                      className="text-xs font-bold uppercase text-[#064D35] hover:text-emerald-700 flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      <span>{t('Xem chi tiết', 'View Details')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VẬT LIỆU XÂY DỰNG & CỐT LIỆU TÁI CHẾ */}
      <section className="py-16 bg-white border-y border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
                {t('Danh Mục Sản Phẩm', 'Product Catalog')}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
                {t('VẬT LIỆU XÂY DỰNG & CỐT LIỆU TÁI CHẾ', 'CONSTRUCTION MATERIALS & RECYCLED AGGREGATES')}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-gray-600">
                {t(
                  'Đá 1x2, cấp phối đá dăm, cát xây tô, cát bê tông, cát san lấp và cốt liệu tái sinh (RCA).',
                  '1×2 crushed stone, road-base aggregate, concrete sand, plastering sand, backfill sand, and recycled concrete aggregate (RCA).'
                )}
              </p>
            </div>

            <Link
              to="/vat-lieu"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#064D35] text-[#064D35] hover:bg-emerald-50 rounded-xl text-xs font-bold uppercase tracking-wider transition"
            >
              <span>{t('Xem toàn bộ catalog', 'View Full Catalog')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productsData.map((p) => (
              <div
                key={p.slug}
                className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-2xs hover:shadow-md transition flex flex-col group"
              >
                <div className="relative h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded backdrop-blur-xs">
                    {t('Hình minh họa', 'Illustrative Photo')}
                  </span>
                  {p.isRecycled && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 bg-[#064D35] text-[#B2E5C0] text-[10px] font-bold rounded uppercase">
                      {t('Tái chế sinh thái', 'Eco Recycled')}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-semibold text-emerald-800">{p.category}</span>
                    <h3 className="text-sm font-bold text-gray-900 group-hover:text-[#064D35] transition">
                      {p.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{p.specification}</p>
                  </div>

                  <div className="pt-2 border-t border-gray-200 flex items-center justify-between text-xs">
                    <span className="font-semibold text-gray-500">
                      {t('Đơn vị:', 'Unit:')} {p.unit}
                    </span>
                    <button
                      onClick={() => addItem({
                        slug: p.slug,
                        name: p.name,
                        category: p.category,
                        unit: p.unit,
                        isRecycled: p.isRecycled,
                        image: p.image
                      }, 10)}
                      className="px-3 py-1.5 bg-[#064D35] text-white rounded-lg text-xs font-bold uppercase hover:bg-[#043826] transition cursor-pointer"
                    >
                      {t('+ Thêm vào giỏ', '+ Add to Cart')}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. QUY TRÌNH GIAO DỊCH 5 BƯỚC */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Quy trình minh bạch', 'Transparent Workflow')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('QUY TRÌNH GIAO DỊCH TIÊU CHUẨN 5 BƯỚC', '5-STEP STANDARD SERVICE WORKFLOW')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              {t(
                'Từ tiếp nhận yêu cầu ban đầu đến bàn giao mặt bằng và nghiệm thu khối lượng.',
                'From initial inquiry to clean site handover and documented volume reconciliation.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {processSteps.map((s) => (
              <div key={s.step} className="bg-white p-5 rounded-2xl border border-emerald-900/10 shadow-xs space-y-2">
                <span className="w-8 h-8 rounded-full bg-emerald-100 text-[#064D35] font-black text-xs flex items-center justify-center">
                  {s.step}
                </span>
                <h4 className="font-bold text-xs sm:text-sm text-gray-900">{s.title}</h4>
                <p className="text-[11px] text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. CƠ SỞ BÃI LIÊN MẠC & GOOGLE MAPS */}
      <section className="py-16 bg-white border-t border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50 rounded-3xl p-5 sm:p-10 border-2 border-emerald-600/30 mb-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#064D35] text-white text-[11px] font-extrabold uppercase rounded-md tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#B2E5C0]" />
                  <span>{t('Công bố điểm tập kết chính thức', 'Official Reception Facility')}</span>
                </div>
                <h3 className="text-lg sm:text-2xl font-extrabold text-[#064D35]">
                  {t(
                    'BÃI TẬP KẾT & XỬ LÝ CHẤT THẢI RẮN XÂY DỰNG HÀNH TINH XANH',
                    'GREEN PLANET C&D WASTE RECEPTION & PROCESSING YARD'
                  )}
                </h3>
                <p className="text-xs sm:text-sm text-gray-800 flex items-start sm:items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#064D35] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    {t('Địa chỉ tiếp nhận:', 'Facility Address:')} <strong>{companyInfo.yardAddress}</strong>
                  </span>
                </p>
                <p className="text-xs text-emerald-800 italic">
                  * {t('Địa bàn tiếp nhận:', 'Service Area:')} {companyInfo.yardAddress}
                </p>
              </div>

              <div className="w-full lg:w-auto flex flex-col xs:flex-row gap-2.5 sm:gap-3">
                <Link
                  to="/yeu-cau-bao-gia?type=dua-vao-bai"
                  className="px-5 py-3 bg-[#064D35] hover:bg-[#043826] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md flex items-center justify-center gap-2 text-center"
                >
                  <Send className="w-4 h-4 text-[#B2E5C0]" />
                  <span>{t('Đăng ký đưa xe vào bãi', 'Book Yard Drop-off')}</span>
                </Link>
                <a
                  href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
                  className="px-4 py-3 bg-white border border-[#064D35] text-[#064D35] font-bold text-xs uppercase rounded-xl transition hover:bg-emerald-50 flex items-center justify-center gap-1.5 text-center"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{companyInfo.hotline}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Map interactive section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 bg-white rounded-3xl p-3 sm:p-4 border border-emerald-900/10 shadow-md">
              <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 pb-3 px-1 sm:px-2 border-b border-gray-100 text-xs">
                <span className="font-bold text-[#064D35] flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {t('Định vị Google Maps:', 'Google Maps Pin:')} {companyInfo.yardAddress}
                  </span>
                </span>
                <a
                  href={companyInfo.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#064D35] hover:underline font-bold flex items-center gap-1 shrink-0"
                >
                  <span>{t('Mở Google Maps', 'Open Google Maps')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="h-[280px] xs:h-[340px] sm:h-[420px] rounded-2xl overflow-hidden mt-3 border border-gray-200">
                <iframe
                  src={companyInfo.mapEmbedUrl}
                  title={`Google Maps ${companyInfo.yardAddress}`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Yard specifications */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-[#FFFCF6] p-6 rounded-3xl border border-emerald-900/10 space-y-4 shadow-2xs">
                <h4 className="font-bold text-sm text-[#064D35] uppercase border-b border-gray-200 pb-2">
                  {t('Thông số vận hành bãi tiếp nhận', 'Facility Operating Specs')}
                </h4>
                <div className="space-y-3 text-xs text-gray-700">
                  <div>
                    <span className="text-gray-500 block">{t('Thời gian tiếp nhận:', 'Operating Hours:')}</span>
                    <strong className="text-gray-900">
                      {t('24/7 (Cả Thứ Bảy, Chủ Nhật & Ngày Lễ)', '24/7 (Including Weekends & Public Holidays)')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">{t('Quy chuẩn cơ sở:', 'Compliance Standard:')}</span>
                    <strong className="text-gray-900">
                      {t('Bãi chính quy được cấp phép của công ty', 'Licensed Formal Reception & Sorting Yard')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">{t('Tiếp cận phương tiện:', 'Vehicle Access:')}</span>
                    <strong className="text-gray-900">
                      {t('Xe ben 2.5T, xe 3 chân, 4 chân, xe đầu kéo', '2.5T, 3-axle, 4-axle dump trucks & tractor-trailers')}
                    </strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block">{t('Trụ sở công ty:', 'Head Office:')}</span>
                    <span className="text-gray-900">{companyInfo.officeAddress}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/co-so/bai-tap-ket-lien-mac"
                    className="w-full py-2.5 bg-emerald-100 hover:bg-emerald-200 text-[#064D35] font-bold text-xs uppercase rounded-xl transition flex items-center justify-center gap-1.5"
                  >
                    <span>{t('Xem hướng dẫn chi tiết', 'View Detailed Guide')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NĂNG LỰC THIẾT BỊ MÁY MÓC */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Trang thiết bị', 'Machinery & Fleet')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('NĂNG LỰC MÁY MÓC & ĐỘI XE CHUYÊN DỤNG', 'HEAVY MACHINERY & SPECIALIZED FLEET')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              {t(
                'Đầu tư hệ thống cơ giới công suất cao đáp ứng yêu cầu xử lý phế thải khối lượng lớn.',
                'Investing in high-capacity heavy machinery to handle large-scale demolition waste processing.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipmentData.map((eq) => (
              <div key={eq.slug} className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs group">
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <img src={eq.image} alt={eq.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded backdrop-blur-xs">
                    {t('Hình minh họa', 'Illustrative Photo')}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-[#064D35] transition">{eq.name}</h4>
                  <p className="text-[11px] text-gray-600 line-clamp-2">{eq.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ĐỐI TÁC THÂN THIẾT */}
      <section className="py-14 sm:py-16 bg-[#FFFCF6] border-t border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
              {t('Mạng lưới hợp tác', 'Partner Network')}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
              {t('Khách hàng thân thiết & đối tác', 'Valued Clients & Partners')}
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-600">
              {t(
                'Hành Tinh Xanh trân trọng các mối quan hệ đã được thiết lập với khách hàng và đối tác trong nước, quốc tế.',
                'Green Planet values long-standing relationships established with domestic and international clients and partners.'
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center max-w-4xl mx-auto">
            {partnersData.map((p, idx) => (
              <div
                key={p.name}
                className="p-6 rounded-2xl border border-emerald-900/10 bg-white shadow-2xs flex flex-col items-center justify-center text-center hover:shadow-md transition min-h-[175px]"
              >
                <div className="h-20 flex items-center justify-center mb-3">
                  <img
                    src={p.logo}
                    alt={p.name}
                    className={`${
                      idx === 0 ? 'max-h-12 sm:max-h-14' : 'max-h-16 sm:max-h-20'
                    } w-auto max-w-[85%] object-contain mix-blend-multiply`}
                  />
                </div>
                <span className="text-xs font-bold text-gray-800 leading-snug">
                  {p.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs font-semibold text-[#064D35]">
              {t(
                'Cùng phát triển quan hệ hợp tác trên cơ sở uy tín, minh bạch và lợi ích lâu dài.',
                'Growing enduring partnerships built on credibility, transparency, and mutual long-term value.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 9.5. TIN TỨC BÁO CHÍ & THÔNG TƯ NGHỊ ĐỊNH MỚI NHẤT */}
      <section className="py-16 bg-white border-t border-emerald-900/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#064D35] bg-emerald-100 px-3.5 py-1 rounded-full">
                {t('Pháp lý & Báo chí', 'Regulations & Press')}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold uppercase text-[#064D35] tracking-tight mt-3">
                {t('BÁO CHÍ & THÔNG TƯ NGHỊ ĐỊNH CTRXD MỚI NHẤT', 'LATEST PRESS & C&D WASTE REGULATIONS')}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-gray-600 max-w-2xl">
                {t(
                  'Điểm tin nguyên bản từ báo chí chính thống cùng các văn bản Thông tư, Nghị định, Quyết định mới nhất về quản lý và tái chế chất thải rắn xây dựng.',
                  'Original coverage from leading newspapers alongside the latest official decrees, circulars, and directives on construction waste recycling.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <Link
                to="/bao-chi"
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#064D35] text-[#064D35] hover:bg-emerald-50 rounded-xl text-xs font-bold uppercase tracking-wider transition"
              >
                <span>{t('Điểm tin báo chí', 'Press Digest')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/tin-tuc?cat=phap-ly"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064D35] text-white hover:bg-[#043826] rounded-xl text-xs font-bold uppercase tracking-wider transition"
              >
                <span>{t('Thông tư & Nghị định', 'Circulars & Decrees')}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B2E5C0]" />
              </Link>
            </div>
          </div>

          {/* 3 Authentic Press Articles (Original titles, authentic press photos & source citations) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {newsArticles
              .filter((a) => a.category === 'bao-chi')
              .slice(0, 3)
              .map((article) => (
                <article
                  key={article.slug}
                  className="bg-[#FFFCF6] rounded-2xl overflow-hidden border border-emerald-900/10 shadow-2xs hover:shadow-md transition flex flex-col justify-between group"
                >
                  <div>
                    {article.image ? (
                      <Link
                        to={`/${article.slug}`}
                        className={`block relative h-44 overflow-hidden ${article.imageCaption ? 'bg-[#F4F9F6]' : 'bg-gray-100'}`}
                      >
                        <img
                          src={article.image}
                          alt={article.imageAlt || article.title}
                          className={`w-full h-full ${article.imageCaption ? 'object-contain' : 'object-cover group-hover:scale-105'} transition-transform duration-500`}
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-1 bg-[#064D35]/95 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md shadow-xs">
                          {article.imageCaption
                            ? t('Đồ họa minh họa', 'Editorial Graphic')
                            : `${t('Nguồn:', 'Source:')} ${article.sourceName}`}
                        </span>
                      </Link>
                    ) : (
                      <Link
                        to={`/${article.slug}`}
                        className="flex flex-col justify-between h-44 p-4 bg-gradient-to-br from-[#064D35] via-[#043826] to-[#022016] text-white"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 bg-white/15 text-[#B2E5C0] text-[10px] font-bold uppercase rounded-md">
                            {t('Nguồn tin:', 'Source:')} {article.sourceName}
                          </span>
                          <Newspaper className="w-4 h-4 text-[#B2E5C0]/80 shrink-0" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B2E5C0]">
                            {t('Bản tin biên tập • Chính sách CTRXD', 'Edited Press Brief • C&D Waste Policy')}
                          </span>
                          <p className="text-xs sm:text-sm font-extrabold leading-snug line-clamp-2 text-white group-hover:text-[#B2E5C0] transition">
                            {article.title}
                          </p>
                        </div>
                      </Link>
                    )}
                    <div className="p-5 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[11px] text-gray-500">
                        <span className="font-semibold text-emerald-800">
                          {t('Nguồn tin:', 'Source:')} {article.sourceName}
                        </span>
                        <span className="shrink-0">{article.date}</span>
                      </div>
                      <h3 className="font-bold text-sm text-gray-900 group-hover:text-[#064D35] transition line-clamp-3 leading-snug">
                        <Link to={`/${article.slug}`}>
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-gray-600 line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <Link
                      to={`/${article.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#064D35] hover:text-emerald-700"
                    >
                      <span>{t('Đọc chi tiết', 'Read Details')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
          </div>

          {/* Clean Typographic Legal Reference Strip (Zero AI images) */}
          <div className="bg-[#FFFCF6] rounded-2xl p-5 border border-emerald-900/15">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-extrabold uppercase text-[#064D35] tracking-wider">
                {t('Văn bản Thông tư, Nghị định & Quyết định mới cập nhật:', 'Recently Updated Circulars, Decrees & Decisions:')}
              </span>
              <Link to="/tin-tuc?cat=phap-ly" className="text-xs font-bold text-[#064D35] hover:underline shrink-0">
                {t('Xem tất cả →', 'View all →')}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {newsArticles
                .filter((a) => a.category === 'phap-ly')
                .slice(0, 3)
                .map((doc) => (
                  <Link
                    key={doc.slug}
                    to={`/${doc.slug}`}
                    className="p-3.5 bg-white rounded-xl border border-emerald-900/10 border-l-4 border-l-[#064D35] hover:shadow-xs transition group flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2 py-0.5 bg-emerald-50 text-[#064D35] font-mono text-[10px] font-extrabold rounded">
                        {doc.docNumber}
                      </span>
                      <span className="text-[10px] text-gray-400">{doc.date}</span>
                    </div>
                    <p className="text-xs font-bold text-gray-900 group-hover:text-[#064D35] line-clamp-2 leading-snug">
                      {doc.title}
                    </p>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. FORM BÁO GIÁ NHANH & CAM KẾT */}
      <section className="py-16 bg-gradient-to-br from-[#064D35] to-[#03271B] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#B2E5C0]/20 text-[#B2E5C0] border border-[#B2E5C0]/40 rounded-full text-xs font-bold uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('Đồng hành cùng công trình thủ đô', 'Partnering with Hanoi Construction Projects')}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-white">
            {t('LIÊN HỆ KHẢO SÁT & NHẬN BÁO GIÁ TRONG 30 PHÚT', 'REQUEST A SITE SURVEY & QUOTE WITHIN 30 MINUTES')}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            {t(
              'Hành Tinh Xanh sẵn sàng phục vụ Quý khách 24/7. Hỗ trợ đầy đủ thủ tục hóa đơn, biên bản xử lý chất thải rắn xây dựng theo đúng quy chuẩn pháp luật.',
              'Green Planet is ready to serve you 24/7 with full VAT invoicing and legally compliant construction waste handover documentation.'
            )}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
            <Link
              to="/yeu-cau-bao-gia"
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-[#B2E5C0] hover:bg-emerald-200 text-[#064D35] font-extrabold text-xs uppercase tracking-wider rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <Send className="w-4 h-4" />
              <span>{t('Gửi yêu cầu báo giá trực tuyến', 'Submit Online Quote Request')}</span>
            </Link>

            <a
              href={`tel:${companyInfo.hotline.replace(/\s/g, '')}`}
              className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition border border-white/20 flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <Phone className="w-4 h-4 text-[#B2E5C0]" />
              <span>Hotline 24/7: {companyInfo.hotline}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
