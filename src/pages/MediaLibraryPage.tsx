import { useState } from 'react'
import { Link } from 'react-router-dom'
import { SEO } from '@/components/common/SEO'
import { useSiteData } from '@/hooks/useSiteData'
import { Image, ChevronRight } from 'lucide-react'

export function MediaLibraryPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const { t } = useSiteData()

  const mediaList = [
    {
      title: t('Dây chuyền máy nghiền kẹp hàm tại bãi', 'Mobile Jaw Crushing Plant at Yard'),
      category: 'machinery',
      image: '/images/equip-htx-crusher.jpg',
    },
    {
      title: t('Trạm máy sàng rung 3 tầng phân cấp', '3-Deck Vibrating Screening Station'),
      category: 'machinery',
      image: '/images/equip-htx-screen.jpg',
    },
    {
      title: t('Máy xúc bánh xích gầu kẹp chuyên dụng', 'Hydraulic Grapple Tracked Excavator'),
      category: 'machinery',
      image: '/images/equip-htx-excavator.jpg',
    },
    {
      title: t('Đoàn xe ben 3 chân 4 chân vận chuyển', '3-Axle & 4-Axle Dump Truck Fleet'),
      category: 'fleet',
      image: '/images/equip-htx-fleet.jpg',
    },
    {
      title: t('Tiếp nhận xe tại bãi chính quy được cấp phép của công ty', 'Vehicle Reception at Licensed Facility'),
      category: 'facility',
      image: '/images/service-htx-tiepnhan.jpg',
    },
    {
      title: t('Mặt bằng bãi tập kết Ngõ 46 Liên Mạc', 'Alley 46 Lien Mac Reception Yard'),
      category: 'facility',
      image: '/images/facility-lienmac.jpg',
    },
    {
      title: t('Đội ngũ kỹ sư hiện trường và trạm nghiền hiện đại', 'Field Engineering Team & Crushing Line'),
      category: 'facility',
      image: '/images/banner-htx-engineers-crusher.jpg',
    },
    {
      title: t('Cốt liệu bê tông tái chế (RCA) 10-25mm', 'Recycled Concrete Aggregate (RCA) 10–25mm'),
      category: 'materials',
      image: '/images/materials-cotlieutaiche.jpg',
    },
    {
      title: t('Đá 1x2 xây dựng tiêu chuẩn', 'Standard 1×2 Crushed Stone'),
      category: 'materials',
      image: '/images/materials-da-1x2.jpg',
    },
    {
      title: t('Cát bê tông vàng rửa sạch', 'Washed Golden Concrete Sand'),
      category: 'materials',
      image: '/images/materials-catbetong.jpg',
    },
    {
      title: t('Cát san lấp mặt bằng móng', 'Foundation Leveling & Backfill Sand'),
      category: 'materials',
      image: '/images/materials-catsanlap.jpg',
    },
    {
      title: t('Cấp phối đá dăm loại 1 và loại 2', 'Crushed Stone Aggregate Base Type 1 & 2'),
      category: 'materials',
      image: '/images/materials-capphoida.jpg',
    },
  ]

  const filtered = activeFilter === 'all'
    ? mediaList
    : mediaList.filter((m) => m.category === activeFilter)

  return (
    <div className="bg-[#FFFCF6] min-h-[80vh] py-10 lg:py-14">
      <SEO
        title={t('Thư Viện Hình Ảnh & Hoạt Động – Hành Tinh Xanh', 'Photo Gallery & Operations – Green Planet')}
        description={t(
          'Thư viện hình ảnh hoạt động bãi tập kết Ngõ 46 Liên Mạc - Thượng Cát - Hà Nội, dây chuyền máy nghiền, đội ngũ kỹ sư và cốt liệu xây dựng.',
          'Photo gallery of Alley 46 Lien Mac Yard, mobile crushing lines, engineering teams, and recycled aggregates.'
        )}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center text-xs text-gray-500 mb-6 gap-2">
          <Link to="/" className="hover:text-[#064D35]">{t('Trang Chủ', 'Home')}</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-900 font-semibold">{t('Thư viện hình ảnh', 'Photo Gallery')}</span>
        </nav>

        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 text-[#064D35] text-xs font-bold rounded-full mb-3 uppercase tracking-wider">
            <Image className="w-3.5 h-3.5" />
            <span>{t('Hình ảnh & Video', 'Photos & Media')}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold uppercase text-[#064D35] tracking-tight">
            {t('THƯ VIỆN HÌNH ẢNH HOẠT ĐỘNG', 'OPERATIONS PHOTO GALLERY')}
          </h1>
          <p className="mt-3 text-sm text-gray-600 leading-relaxed">
            {t(
              'Ghi nhận các góc hình hoạt động vận hành thực tế và hình ảnh minh họa quy trình thu gom, tiếp nhận và nghiền sàng cốt liệu xanh.',
              'Visual highlights of our real-world collection, yard reception, crushing, screening, and green aggregate distribution.'
            )}
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: t('Tất cả hình ảnh', 'All Photos') },
            { id: 'facility', label: t('Bãi tập kết Liên Mạc', 'Lien Mac Yard') },
            { id: 'machinery', label: t('Máy móc & Dây chuyền', 'Machinery & Plant') },
            { id: 'fleet', label: t('Đội xe vận tải & Cân', 'Transport Fleet') },
            { id: 'materials', label: t('Vật liệu & Cốt liệu RCA', 'Materials & RCA') },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition cursor-pointer ${
                activeFilter === btn.id
                  ? 'bg-[#064D35] text-white shadow-xs'
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl overflow-hidden border border-emerald-900/10 shadow-xs group"
            >
              <div className="relative h-60 bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/60 text-white text-[10px] rounded backdrop-blur-xs">
                  {t('Hình minh họa', 'Illustrative Photo')}
                </span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-xs sm:text-sm text-gray-900 group-hover:text-[#064D35] transition">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
