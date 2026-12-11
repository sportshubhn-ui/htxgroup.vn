import type { NavItem, NewsArticle } from './htxData'

export const companyInfoEn = {
  name: 'GREEN PLANET SOLUTIONS TRADING & SERVICE CO., LTD',
  brandName: 'GREEN PLANET',
  englishBrand: 'GREEN PLANET',
  shortName: 'GREEN PLANET (HTX)',
  abbreviation: 'GREEN PLANET (HTX)',
  slogan: 'Lightening the load on our planet.',
  hotline: '0707 155 666',
  phoneAlt: '0707 155 666',
  email: 'admin.htxgroup@gmail.com',
  emailAlt: 'info@htxgroup.vn',
  website: 'https://htxgroup.vn',
  domain: 'htxgroup.vn',
  officeAddress: '4th Floor, Grandeur Palace Building, 138 Giang Vo, Kim Ma Ward, Ba Dinh District, Hanoi',
  yardAddress: 'Alley 46 Lien Mac, Thuong Cat Ward, Hanoi',
  yardNote: 'Construction & Demolition Waste Reception & Processing Yard (Alley 46 Lien Mac, Thuong Cat, Hanoi)',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14891.802319202157!2d105.740889!3d21.096317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134552b9b71e16b%3A0x6bbfec5eb1081518!2zTmfDtSA0NiBMacOqbiBN4bqhYywgVGjGsOG7o25nIEPDoXQsIFTDonkgSOG7kywgSMOgIE7hu5lp!5e0!3m2!1sen!2s!4v1709971200000!5m2!1sen!2s',
  googleMapsDirectUrl: 'https://maps.google.com/?q=Ngõ+46+Liên+Mạc,+Thượng+Cát,+Hà+Nội',
  facebook: 'https://facebook.com/htxgroup.vn',
  zalo: 'https://zalo.me/0707155666',
}

export const companyVisionEn =
  'To become one of the leading enterprises in construction and demolition waste management and recycled materials, contributing to the development of a circular economy in the construction industry.'

export const companyMissionEn =
  'To bring recycled materials from construction and demolition waste into wide application across construction projects and site leveling; delivering tailored solutions and reliable material supplies that meet client needs.'

export const coreValuesEn = [
  {
    key: 'CREDIBILITY',
    title: 'Upholding every commitment',
    tags: ['Quality', 'Safety', 'Commitment', 'Responsibility', 'Reliability'],
  },
  {
    key: 'INTEGRITY',
    title: 'Partnering with sincerity',
    tags: ['Honesty', 'Transparency', 'Cooperation', 'Respect', 'Dedication'],
  },
  {
    key: 'EXCELLENCE',
    title: 'Working with efficiency',
    tags: ['Efficiency', 'Craftsmanship', 'Innovation', 'Precision', 'Discipline'],
  },
]

export const companyStrengthsEn = [
  {
    title: 'Financial Capacity',
    desc: 'Strong financial resources form the foundation to proactively arrange capital, organize large-scale orders, and build flexible supply schedules tailored to each project.',
  },
  {
    title: 'Domestic & International Partnerships',
    desc: 'Established relationships with major domestic and international corporations open opportunities to connect material sources, exchange technologies, and foster long-term partnerships.',
  },
]

export const partnersDataEn = [
  {
    name: 'Van Phu - Invest Real Estate Development JSC',
    shortName: 'Van Phu - Invest',
    logo: '/images/partners/logo-van-phu.png',
  },
  {
    name: 'Compa Design & Construction JSC',
    shortName: 'Compa Design & Construction',
    logo: '/images/partners/logo-compa.png',
  },
  {
    name: 'Guangxi Pinglu Canal Resources Development Co., Ltd',
    shortName: 'Guangxi Pinglu Canal Resources',
    logo: '/images/partners/logo-binh-luc-quang-tay.png',
  },
]

export const navigationItemsEn: NavItem[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'About Us',
    href: '/gioi-thieu',
    children: [
      { title: 'Company Overview', href: '/gioi-thieu' },
      { title: 'Company Profile', href: '/ho-so-nang-luc' },
      { title: 'Quality Control', href: '/chat-luong' },
      { title: 'Privacy Policy', href: '/chinh-sach-bao-mat' },
      { title: 'Terms of Service', href: '/dieu-kien-giao-dich' },
    ],
  },
  {
    title: 'Services',
    href: '/dich-vu',
    children: [
      { title: 'All Services', href: '/dich-vu' },
      { title: 'On-Site Collection', href: '/dich-vu/thu-gom' },
      { title: 'Waste Transportation', href: '/dich-vu/van-chuyen' },
      { title: 'Yard Reception & Sorting', href: '/dich-vu/tiep-nhan-tap-ket' },
      { title: 'Crushing, Screening & Recycling', href: '/dich-vu/phan-loai-tai-che' },
    ],
  },
  {
    title: 'Materials',
    href: '/vat-lieu',
    children: [
      { title: 'Materials Catalog', href: '/vat-lieu' },
      { title: '1×2 Crushed Stone', href: '/vat-lieu/da-1x2' },
      { title: 'Crushed Stone Aggregate Base', href: '/vat-lieu/cap-phoi-da-dam' },
      { title: 'Washed Concrete Sand', href: '/vat-lieu/cat-be-tong' },
      { title: 'Masonry & Plastering Sand', href: '/vat-lieu/cat-xay-to' },
      { title: 'Leveling & Backfill Sand', href: '/vat-lieu/cat-san-lap' },
      { title: 'Recycled Concrete Aggregate (RCA)', href: '/vat-lieu/cot-lieu-tai-che' },
    ],
  },
  {
    title: 'Capabilities',
    href: '/nang-luc',
    children: [
      { title: 'Capability Overview', href: '/nang-luc' },
      { title: 'Lien Mac Reception Yard', href: '/co-so/bai-tap-ket-lien-mac' },
      { title: 'Equipment & Fleet', href: '/thiet-bi' },
      { title: 'Recycling Technology', href: '/cong-nghe' },
    ],
  },
  {
    title: 'News & Media',
    href: '/tin-tuc',
    children: [
      { title: 'Latest News & Regulations', href: '/tin-tuc' },
      { title: 'Circulars & Decrees (C&D Waste)', href: '/tin-tuc?cat=phap-ly' },
      { title: 'Industry Press Coverage', href: '/bao-chi' },
      { title: 'Photo Gallery', href: '/thu-vien' },
      { title: 'Company Documents', href: '/tai-lieu' },
      { title: 'FAQ', href: '/cau-hoi-thuong-gap' },
    ],
  },
  {
    title: 'Contact',
    href: '/lien-he',
  },
]

export const homeHeroSlidesEn = [
  {
    id: 1,
    image: '/images/banner-htx-engineers-crusher.jpg',
    badge: 'Vietnamese Engineers & International Experts',
    title: 'Construction Waste Collection & Recycling Solutions',
    desc: 'Green Planet Solutions Trading & Service Co., Ltd (HTX Group) pioneers a closed-loop circular model for construction waste processing and connects green building materials to projects across Hanoi.',
    primaryCtaText: 'Request Collection',
    primaryCtaLink: '/yeu-cau-bao-gia?type=thu-gom',
    secondaryCtaText: 'Browse Materials',
    secondaryCtaLink: '/vat-lieu',
  },
  {
    id: 2,
    image: '/images/banner-htx-international-team.jpg',
    badge: 'Professional Operations Team',
    title: 'Technical Collaboration & Compliant Transport Fleet',
    desc: 'Fully tarped dump trucks, certified inspections, and strict on-site engineering supervision ensure timely, clean execution for urban infrastructure and civil construction projects.',
    primaryCtaText: 'Transport Quote',
    primaryCtaLink: '/yeu-cau-bao-gia?type=thu-gom',
    secondaryCtaText: 'View Services',
    secondaryCtaLink: '/dich-vu/van-chuyen',
  },
  {
    id: 3,
    image: '/images/banner-htx-facility-eco.jpg',
    badge: 'Licensed Reception Facility',
    title: 'Reception & Processing Yard at Alley 46 Lien Mac, Thuong Cat, Hanoi',
    desc: 'Licensed 24/7 reception and sorting facility with wide riverside dike road access for 2.5T to 30T dump trucks and tractor-trailers.',
    primaryCtaText: 'Book Yard Drop-off',
    primaryCtaLink: '/yeu-cau-bao-gia?type=dua-vao-bai',
    secondaryCtaText: 'Location & Map',
    secondaryCtaLink: '/co-so/bai-tap-ket-lien-mac',
  },
]

export const servicesDataEn = [
  {
    slug: 'thu-gom',
    name: 'On-Site Construction Waste Collection',
    shortDesc: 'On-site inspection, execution planning, and turnkey loading of demolition debris, concrete rubble, and excavation waste directly at your project site.',
    iconName: 'Truck',
    image: '/images/service-htx-thugom.jpg',
    targetCustomers: 'Project owners, general contractors, and civil/industrial renovation & demolition teams.',
    scope: 'All districts across Hanoi and surrounding urban developments.',
    acceptedWaste: ['Broken bricks & tiles', 'Demolished concrete foundations & slabs', 'Excess cement mortar', 'Renovation rubble'],
    process: [
      'Receive request and site coordinates via 24/7 Hotline 0707 155 666',
      'Technical engineers inspect site volume and heavy-vehicle access conditions',
      'Develop collection plan and dispatch grapple excavators and compatible dump trucks',
      'Execute loading and site cleanup with full safety compliance and zero spillage',
      'Sign volume handover minutes and deliver a clean construction site',
    ],
  },
  {
    slug: 'van-chuyen',
    name: 'Specialized Construction Waste Transport',
    shortDesc: 'Multi-capacity dump truck fleet from 2.5T to 30T with enclosed beds and mechanical tarps, strictly complying with urban environmental standards.',
    iconName: 'Navigation',
    image: '/images/service-htx-vanchuyen.jpg',
    targetCustomers: 'Demolition projects, basement excavations, and urban infrastructure site clearance.',
    scope: 'Permitted heavy-truck transport corridors throughout Hanoi.',
    acceptedWaste: ['Excavated foundation soil', 'Demolition solid waste', 'Crushed concrete debris', 'Waste rock & gravel'],
    process: [
      'Confirm transport route and authorized urban operating hours',
      'Inspect mechanical tarps and wash truck tires before exiting the site',
      'Monitor GPS tracking to guarantee delivery to licensed reception facilities',
      'Unload at designated zones inside Alley 46 Lien Mac Yard, Thuong Cat, Hanoi',
      'Issue reconciled transport logs and official reception handover certificates',
    ],
  },
  {
    slug: 'tiep-nhan-tap-ket',
    name: 'Yard Reception & Sorting at Lien Mac Facility',
    shortDesc: 'Licensed reception and transfer yard at Alley 46 Lien Mac, Thuong Cat, Hanoi — open 24/7 for contractors and transport fleets.',
    iconName: 'Warehouse',
    image: '/images/service-htx-tiepnhan.jpg',
    targetCustomers: 'Transport companies, private fleets, and contractors requiring legal waste drop-off.',
    scope: 'Alley 46 Lien Mac Reception Yard, Thuong Cat Ward, Hanoi.',
    acceptedWaste: ['Demolished concrete', 'Brick & stone rubble', 'Hardened mortar', 'Clean excavated soil'],
    process: [
      'Vehicles arrive at the gate of Alley 46 Lien Mac, Thuong Cat, Hanoi',
      'Yard coordinators guide trucks for weight check and preliminary material classification',
      'Direct unloading at designated bays based on material type',
      'Verify volume and issue official reception & acceptance documentation',
      'Provide stamped gate-pass and weighbridge receipts',
    ],
  },
  {
    slug: 'phan-loai-tai-che',
    name: 'Sorting, Crushing, Screening & Recycling',
    shortDesc: 'Mobile jaw crushers and multi-deck vibrating screens separate rebar and impurities to produce high-grade recycled aggregates.',
    iconName: 'RefreshCw',
    image: '/images/service-htx-taiche.jpg',
    targetCustomers: 'Road & infrastructure projects, site leveling, unburnt brick plants, and ESG green buildings.',
    scope: 'Crushing & Screening Plant at Alley 46 Lien Mac, Thuong Cat, Hanoi.',
    acceptedWaste: ['Reinforced concrete debris', 'Large boulders & slabs', 'Construction brick rubble'],
    process: [
      'Hydraulic breakers pre-crush oversized concrete blocks',
      'Hydraulic grapple excavators separate reinforcing steel bars from concrete',
      'Feed debris into the mobile jaw crusher hopper for secondary crushing',
      'Overband magnetic separators extract all remaining ferrous metal',
      '3-deck vibrating screens grade aggregates into 0-5mm, 10-25mm, and road-base sizes',
    ],
  },
]

export const productsDataEn = [
  {
    slug: 'da-1x2',
    name: '1×2 Crushed Stone (Concrete Aggregate)',
    category: 'Construction Stone',
    status: 'draft',
    verified: false,
    price: 'Contact for quote',
    unit: 'm³ / Ton',
    specification: '10×25mm to 10×28mm cubical blue-gray crushed stone, washed clean of clay dust, low flakiness index',
    applications: 'Structural concrete for beams, slabs, high-rise foundations, bored piles, and airport runways',
    image: '/images/materials-da-1x2.jpg',
    isRecycled: false,
  },
  {
    slug: 'cap-phoi-da-dam',
    name: 'Crushed Stone Aggregate Base (Type 1 & Type 2)',
    category: 'Construction Stone',
    status: 'draft',
    verified: false,
    price: 'Contact for quote',
    unit: 'm³ / Ton',
    specification: 'Continuous 0–37.5mm grading complying with TCVN 8859:2011 compaction standards',
    applications: 'Road base and sub-base layers for highways, industrial yards, and logistics hubs',
    image: '/images/materials-capphoida.jpg',
    isRecycled: false,
  },
  {
    slug: 'cat-be-tong',
    name: 'Concrete Sand (Washed Golden Sand)',
    category: 'Construction Sand',
    status: 'draft',
    verified: false,
    price: 'Contact for quote',
    unit: 'm³ / Ton',
    specification: 'Fineness modulus 2.0–3.3, uniform coarse golden grains, silt & clay content < 1.5%',
    applications: 'High-strength ready-mix concrete, precast concrete components, load-bearing structures',
    image: '/images/materials-catbetong.jpg',
    isRecycled: false,
  },
  {
    slug: 'cat-xay-to',
    name: 'Masonry & Plastering Sand',
    category: 'Construction Sand',
    status: 'draft',
    verified: false,
    price: 'Contact for quote',
    unit: 'm³ / Ton',
    specification: 'Fineness modulus 1.0–1.5, screened clean of pebbles and organic matter, smooth consistency',
    applications: 'Bricklaying mortar, smooth interior and exterior wall plastering resistant to hairline cracks',
    image: '/images/materials-catxayto.jpg',
    isRecycled: false,
  },
  {
    slug: 'cat-san-lap',
    name: 'Leveling & Backfill Sand',
    category: 'Construction Sand',
    status: 'draft',
    verified: false,
    price: 'Contact for quote',
    unit: 'm³ / Ton',
    specification: 'Backfill sand achieving K90–K95 compaction ratio with stable drainage characteristics',
    applications: 'Site leveling for industrial parks, factory foundations, and weak-soil reinforcement',
    image: '/images/materials-catsanlap.jpg',
    isRecycled: false,
  },
  {
    slug: 'cot-lieu-tai-che',
    name: 'Recycled Concrete Aggregate (RCA)',
    category: 'Recycled Materials',
    status: 'draft',
    verified: false,
    price: 'Special green quote',
    unit: 'm³ / Ton',
    specification: '100% produced from crushed & screened concrete waste, graded 0–40mm, completely steel-free',
    applications: 'Green building sub-base, internal roadbeds, foundation leveling, reducing CO2 footprint',
    image: '/images/materials-cotlieutaiche.jpg',
    isRecycled: true,
  },
]

export const facilitiesDataEn = [
  {
    id: 'bai-lien-mac',
    slug: 'bai-tap-ket-lien-mac',
    name: 'Green Planet C&D Waste Reception & Processing Yard',
    address: 'Alley 46 Lien Mac, Thuong Cat Ward, Hanoi',
    note: 'Licensed Construction & Demolition Waste Reception & Processing Yard (Alley 46 Lien Mac, Thuong Cat, Hanoi)',
    image: '/images/facility-lienmac.jpg',
    coordinates: '21.0963° N, 105.7485° E',
    openingHours: 'Open 24/7 (Including Weekends & Public Holidays)',
    roadAccess: 'Wide Lien Mac dike road allowing smooth access for 3-axle, 4-axle dump trucks and tractor-trailers',
    weighbridge: 'Licensed formal reception & transfer facility operated by Green Planet',
    acceptedMaterials: [
      'Demolished concrete blocks, beams, and columns',
      'Broken bricks, mortar rubble, and renovation debris',
      'Clean excavated foundation soil',
    ],
    equipment: [
      'Mobile jaw crushing plant',
      '3-deck vibrating aggregate screening station',
      'Hydraulic grapple tracked excavators',
      'High-pressure mist dust suppression system',
    ],
  },
]

export const equipmentDataEn = [
  {
    slug: 'may-nghien-kep-ham',
    name: 'Mobile Jaw Crushing Plant',
    role: 'Primary crushing of oversized demolished concrete blocks into graded aggregates',
    status: 'Operating at Lien Mac Yard',
    image: '/images/equip-htx-crusher.jpg',
    features: ['120–180 tons/hour crushing capacity', 'Wide feed hopper for large concrete slabs', 'Integrated magnetic conveyor for rebar extraction'],
  },
  {
    slug: 'may-sang-rung',
    name: '3-Deck Vibrating Screening Station',
    role: 'Grades crushed output into 1×2 stone, stone dust, and road-base aggregate',
    status: 'In Operation',
    image: '/images/equip-htx-screen.jpg',
    features: ['Flexible 3-deck screen meshes', 'High-precision particle size separation', 'Anti-clogging high-frequency vibration'],
  },
  {
    slug: 'doi-xe-ben',
    name: '3-Axle & 4-Axle Dump Truck Fleet',
    role: 'Transports project demolition waste and delivers construction materials',
    status: 'Ready 24/7',
    image: '/images/equip-htx-fleet.jpg',
    features: ['Mechanical tarped beds preventing dust & spillage', 'Fully licensed for Hanoi urban corridors', 'Real-time GPS route monitoring'],
  },
  {
    slug: 'may-xuc-gau-kep',
    name: 'Hydraulic Grapple Tracked Excavators',
    role: 'Loads debris, feeds crushers, and separates reinforcing steel on-site',
    status: 'In Operation',
    image: '/images/equip-htx-excavator.jpg',
    features: ['360-degree rotating hydraulic grapple', 'High crushing force for reinforced concrete', 'Continuous heavy-duty loading efficiency'],
  },
]

export const faqListEn = [
  {
    question: 'What types of waste are accepted at the Alley 46 Lien Mac Reception Yard?',
    category: 'Reception',
    answer: 'We accept non-hazardous construction and demolition waste including demolished concrete, broken bricks and stone, renovation rubble, hardened mortar, and clean excavated soil. Household trash, hazardous chemicals, and asbestos are strictly prohibited.',
  },
  {
    question: 'What is the procedure for bringing dump trucks into Lien Mac Yard?',
    category: 'Operations',
    answer: 'Drivers proceed to the gate at Alley 46 Lien Mac, Thuong Cat, Hanoi. Our yard coordinators guide vehicles through inspection, weighing, designated bay unloading, and issue official volume handover minutes.',
  },
  {
    question: 'Does Green Planet offer turnkey on-site waste collection?',
    category: 'Services',
    answer: 'Yes. We provide complete site surveys and turnkey execution: mobilizing labor, grapple excavators, and enclosed dump trucks to clear your site and haul waste to our licensed yard.',
  },
  {
    question: 'Does Recycled Concrete Aggregate (RCA) meet construction quality standards?',
    category: 'Materials',
    answer: 'Our RCA undergoes multi-stage crushing, magnetic steel removal, and vibrating screening. It is ideal for internal roadbeds, parking sub-bases, and green-project site leveling, reducing costs while conserving natural resources.',
  },
  {
    question: 'What is the fastest way to request a site survey and quote?',
    category: 'Quotation',
    answer: 'Please call our 24/7 Hotline at 0707 155 666 or submit an inquiry via the "Request a Quote" form on htxgroup.vn for a response within 30 minutes.',
  },
]

export const newsArticlesEn: NewsArticle[] = [
  // === PRESS COVERAGE (ORIGINAL HEADLINE, AUTHENTIC PHOTO & SOURCE CITATION — READ ON-SITE) ===
  {
    slug: 'ha-noi-thong-qua-chinh-sach-thuc-day-su-dung-vat-lieu-tai-che-tu-chat-thai-xay-dung',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Báo Xây dựng, Hà Nội Mới',
    date: '08/12/2026',
    image: '/images/press/do-hoa-ctrxd-vat-lieu-tai-che-hdnd-ha-noi.svg',
    imageAlt: 'Editorial graphic illustrating the circular flow from construction solid waste to recycled building materials – Green Planet',
    imageCaption: 'Editorial illustration: Green Planet (Đồ họa minh họa: Hành Tinh Xanh)',
    title: 'Hanoi Adopts Policy Promoting Recycled Materials from Construction Waste',
    excerpt: 'At its December 8 session, the Hanoi People’s Council voted to adopt a resolution promoting construction solid waste recycling and recycled material use, focusing on temporary land allocation and suitable use in public investment projects.',
    content: `<p>At its December 8 session, the Hanoi People’s Council voted to adopt a resolution promoting construction solid waste recycling and the use of recycled materials. According to reports published by Construction Newspaper (Báo Xây dựng) and Hanoi Moi (Hà Nội Mới), the resolution focuses on two pillars: allocating temporary land for recycling activities and incorporating suitable recycled materials into public investment projects within its scope of application.</p>
    <p>For contractors and material suppliers, key points to monitor include the technical requirements of each project and the scope of covered projects. Any temporary land-use arrangement must meet the conditions and procedures set by competent authorities; the People’s Council’s passage of the resolution does not constitute approval for any specific site.</p>
    <p>At the time of publication, the official signed text and appendices have not yet been verified. This news brief will be updated once the official document is available.</p>
    <p><strong>Sources:</strong> Báo Xây dựng (<a href="https://baoxaydung.vn/ha-noi-thuc-day-san-xuat-va-su-dung-vat-lieu-tai-che-tu-chat-thai-ran-xay-dung-192261208133703418.htm" target="_blank" rel="noopener noreferrer" class="text-[#064D35] underline break-all hover:text-emerald-700">https://baoxaydung.vn/ha-noi-thuc-day-san-xuat-va-su-dung-vat-lieu-tai-che-tu-chat-thai-ran-xay-dung-192261208133703418.htm</a>) and Hà Nội Mới (<a href="https://hanoimoi.vn/ha-noi-thuc-day-su-dung-vat-lieu-tai-che-trong-cac-du-an-dau-tu-cong-1769535.html" target="_blank" rel="noopener noreferrer" class="text-[#064D35] underline break-all hover:text-emerald-700">https://hanoimoi.vn/ha-noi-thuc-day-su-dung-vat-lieu-tai-che-trong-cac-du-an-dau-tu-cong-1769535.html</a>).</p>`
  },
  {
    slug: 'congluan-ha-noi-tim-loi-giai-dua-vat-lieu-tai-che-vao-cong-trinh-xay-dung',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Cong Luan Newspaper (Báo Nhà báo & Công luận)',
    date: '28/11/2026',
    image: '/images/press/congluan-vat-lieu-tai-che.webp',
    title: 'Hà Nội tìm lời giải đưa vật liệu tái chế vào công trình xây dựng',
    excerpt: 'Facing demolition waste accumulation alongside leveling material shortages, Hanoi opens demand via public investment, standardized technical norms, and stricter site oversight.',
    content: `<p>Since early 2026, construction and demolition (C&amp;D) waste volumes in Hanoi have peaked at up to <strong>10,000 tons per day</strong>, driven by old housing demolition and site clearance for major infrastructure corridors including Ring Roads 1, 2.5, 3, and 3.5, new urban townships, and flood-control works.</p>
    <h2>Rising Disposal Pressure vs. Material Shortages</h2>
    <p>Surging debris volumes strain collection fleets and reception yards while rapid infrastructure construction spikes demand for leveling and backfill aggregates amid finite natural sand and stone supplies.</p>
    <h2>Unlocking Demand through Public Works &amp; Technical Norms</h2>
    <p>Hanoi is shifting its mindset from landfilling to treating demolition rubble as a valuable <strong>secondary resource</strong>, anchored in its 2030 Master Scheme, newly issued economic-technical norms, and mandatory legal waste-transfer contracts for developers and contractors.</p>`
  },
  {
    slug: 'thanhnien-ha-noi-yeu-cau-phan-loai-chat-thai-ran-xay-dung-truoc-khi-tai-che',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Thanh Nien Newspaper (Báo Thanh Niên)',
    date: '26/11/2026',
    image: '/images/press/thanhnien-phan-loai-ctrxd.png',
    title: 'Hà Nội yêu cầu phân loại chất thải rắn xây dựng trước khi tái chế',
    excerpt: 'Hanoi People’s Committee issued Decision 164/2026/QD-UBND (Nov 23, 2026) establishing economic-technical norms for producing recycled materials from demolition waste using mobile RM 70 GO crushers.',
    content: `<p>The Hanoi People’s Committee has issued <strong>Decision No. 164/2026/QD-UBND</strong> (dated Nov 23, 2026; effective Dec 3, 2026) setting economic-technical norms for producing recycled aggregates from demolished structures using mobile crushing and screening plants.</p>
    <h2>Three Official Norm Codes</h2>
    <ul>
      <li><strong>TC.0001:</strong> Recycled leveling and backfill material from demolition debris.</li>
      <li><strong>TC.0002:</strong> Recycled road-base aggregate for urban traffic roads.</li>
      <li><strong>TC.0003:</strong> Coarse recycled aggregate for concrete production.</li>
    </ul>
    <h2>Mandatory Pre-Sorting &amp; Quality Testing</h2>
    <p>Effective December 3, 2026, C&amp;D waste entering recycling lines must be pre-sorted, sized under 600mm, and completely free of hazardous or household waste. All finished recycled aggregates must undergo laboratory quality verification prior to project application.</p>`
  },
  {
    slug: 'baotintuc-ha-noi-de-xuat-uu-dai-doanh-nghiep-tai-che-phe-thai-xay-dung',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Vietnam News Agency (Báo Tin tức - TTXVN)',
    date: '26/11/2026',
    image: '/images/press/baotintuc-uu-dai-tai-che.webp',
    title: 'Hà Nội đề xuất ưu đãi doanh nghiệp tái chế phế thải xây dựng',
    excerpt: 'Hanoi proposes financial, land, and tax incentives supporting enterprises engaged in C&D waste collection, haulage, recycling, and reuse.',
    content: `<p>At a social feedback conference hosted by the Hanoi Fatherland Front Committee on November 25, 2026, municipal authorities presented a draft People’s Council Resolution proposing financial, land, and tax incentives for construction waste collection, transport, recycling, and reuse.</p>
    <h2>Proposed Financial, Land &amp; Tax Support</h2>
    <ul>
      <li>Quality-testing expenses and on-site pilot construction costs for recycled materials are proposed to be deductible at <strong>200% of actual expenditure</strong> for corporate tax calculation.</li>
      <li>Eligible beneficiaries include licensed haulers, recycling plant investors, building material producers, and developers utilizing recycled products.</li>
      <li>Qualified organizations may access preferential loans, land-lease incentives, and fee reductions.</li>
    </ul>
    <h2>End-to-End Digital Tracking</h2>
    <p>The draft also outlines a digital database tracking C&amp;D waste from generation to recycled product utilization via GPS fleet monitoring, handover manifests, and weighbridge volume confirmation.</p>`
  },
  {
    slug: 'hanoimoi-do-phe-thai-xay-dung-o-ha-noi-xu-phat-nghiem-dong-thoi-khuyen-khich-tai-che',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Hanoi Moi Newspaper (Báo Hà Nội Mới)',
    date: '25/11/2026',
    image: '/images/press/hanoimoi-xu-phat-tai-che.jpg',
    title: 'Đổ phế thải xây dựng ở Hà Nội: Xử phạt nghiêm, đồng thời khuyến khích tái chế',
    excerpt: 'Alongside strict enforcement against illegal C&D dumping, Hanoi develops incentive policies for lawful waste collection, transport, and recycling toward a greener city.',
    content: `<p>Construction, renovation, and demolition generate large volumes of soil, stone, bricks, concrete, and mortar. Without compliant haulage and disposal, unmanaged rubble causes urban dust pollution, blocks drainage canals, and degrades streetscapes.</p>
    <h2>Shared Accountability for Project Owners &amp; Haulers</h2>
    <p>Under Article 6 of Vietnam’s Law on Environmental Protection, improper dumping or transport of solid waste is strictly prohibited. Environmental liability extends beyond truck operators to developers, site owners, and contractors who hire unlicensed disposal services.</p>
    <h2>Pairing Strict Penalties with Recycling Incentives</h2>
    <p>Alongside heightened inspections and heavy fines against illegal dumping, Hanoi is finalizing incentive mechanisms for lawful collection and recycling enterprises to build a greener, sustainable capital.</p>`
  },
  {
    slug: 'baoxaydung-ha-noi-yeu-cau-bo-tri-quy-dat-dua-cong-nghe-vao-xu-ly-ctrxd-tai-cho',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'Construction Newspaper (Báo Xây dựng)',
    date: '19/08/2026',
    image: '/images/press/baoxaydung-quy-dat-cong-nghe.jpg',
    title: 'Hà Nội yêu cầu bố trí quỹ đất, đưa công nghệ vào xử lý chất thải rắn xây dựng tại chỗ',
    excerpt: 'Hanoi instructs local wards and communes to allocate land for C&D waste reception yards and deploy on-site recycling technology to cut transport costs and curb illegal dumping.',
    content: `<p>During a dedicated municipal working session on August 19, 2026, Hanoi leadership reviewed comprehensive plans for managing construction solid waste, domestic waste, and sludge across the city.</p>
    <h2>3,000–3,400 Tons/Day Average, Peaking at 10,000 Tons/Day</h2>
    <p>According to Hanoi’s Department of Agriculture and Environment, the capital currently generates <strong>3,000–3,400 tons of C&amp;D waste daily</strong> (peaking near <strong>10,000 tons/day</strong> during major clearance drives), of which roughly 90% is recyclable inert material. Daily average volumes are forecast to reach 5,000 tons by 2030.</p>
    <h2>Local Reception Land &amp; Processing Technology</h2>
    <p>City leaders instructed local wards and communes to urgently allocate land for licensed reception yards equipped with modern crushing and screening technology, reducing haulage distances and eliminating illegal dumping.</p>`
  },
  {
    slug: 'vnexpress-ha-noi-se-tai-che-phe-thai-xay-dung-ngay-tai-cong-truong',
    category: 'bao-chi',
    categoryLabel: 'Press',
    sourceName: 'VnExpress (Báo VnExpress)',
    date: '28/07/2026',
    image: '/images/press/vnexpress-tai-che-tai-cong-truong.png',
    title: 'Hà Nội sẽ tái chế phế thải xây dựng ngay tại công trường',
    excerpt: 'The city directs site-clearance projects to recycle construction solid waste on-site into backfill, roadbed, and foundation materials.',
    content: `<p>On July 27, 2026, the Chairman of the Hanoi People’s Committee signed a Directive strengthening the management, stabilization, and recycling of construction solid waste for direct reuse in urban projects.</p>
    <h2>Maximizing Reuse of Natural Subgrades &amp; Excavated Soil</h2>
    <p>For upcoming projects, project management boards and consultants must conduct thorough geotechnical surveys to maximize natural subgrades and stabilize excavated soil for reuse in site leveling and internal roadbases rather than excavating and discarding it.</p>
    <h2>On-Site Recycling During Site Clearance</h2>
    <p>For active and upcoming construction sites with adequate space, developers are directed to crush and recycle demolition waste right on-site during land clearance and reuse the resulting aggregates for leveling, embankment fill, and foundation sub-bases.</p>`
  },

  // === OFFICIAL LEGAL DECREES & CIRCULARS (CLEAN DOCUMENT FORMAT, NO AI PHOTOS) ===
  {
    slug: 'quyet-dinh-164-2026-qd-ubnd-ha-noi-dinh-muc-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '164/2026/QD-UBND',
    sourceName: 'Hanoi People’s Committee',
    date: '23/11/2026',
    title: 'Decision 164/2026/QD-UBND of Hanoi People’s Committee: Economic-Technical Norms for Recycled C&D Materials',
    excerpt: 'Introduces three official norm codes TC.0001, TC.0002 (TCVN 13694:2023), and TC.0003 (TCVN 11969:2018) for crushing and recycling demolition waste, effective Dec 3, 2026.',
    content: `<p>On <strong>November 23, 2026</strong>, the Hanoi People’s Committee officially issued <strong>Decision No. 164/2026/QD-UBND</strong> (effective December 3, 2026) establishing economic and technical norms for producing recycled materials from construction and demolition (C&amp;D) waste using mobile crushing and screening lines.</p>
    <h2>1. Three Official Norm Codes Established</h2>
    <ul>
      <li><strong>TC.0001:</strong> Production of recycled backfill and leveling material from demolition waste.</li>
      <li><strong>TC.0002:</strong> Production of recycled road-base aggregate from C&amp;D waste for urban traffic roadbeds (TCVN 13694:2023).</li>
      <li><strong>TC.0003:</strong> Production of coarse recycled aggregate for concrete from demolished structures (TCVN 11969:2018).</li>
    </ul>
    <h2>2. Mandatory Quality &amp; Sorting Requirements</h2>
    <ul>
      <li>Incoming C&amp;D waste must be pre-sorted prior to crushing, sized under 600mm for mobile crushers, and <strong>strictly free of hazardous or household waste</strong>.</li>
      <li>Finished recycled aggregates must pass laboratory testing before use in site leveling, roadbases, or concrete.</li>
    </ul>`
  },
  {
    slug: 'chi-thi-18-ct-ubnd-ha-noi-tang-cuong-quan-ly-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '18/CT-UBND',
    sourceName: 'Hanoi People’s Committee',
    date: '27/07/2026',
    title: 'Directive 18/CT-UBND of Hanoi Chairman: Tightening C&D Waste Management, Ending Illegal Dumping & Prioritizing Recycling',
    excerpt: 'Enforcing the "6 Clarities, 1 Unified Ownership" principle, Directive 18/CT-UBND mandates an immediate end to illegal dumping and prioritizes on-site and centralized recycling.',
    content: `<p>On <strong>July 27, 2026</strong>, the Chairman of the Hanoi People’s Committee signed <strong>Directive No. 18/CT-UBND</strong> to strengthen the management, processing, and recycling of construction solid waste for reuse across urban projects.</p>
    <h2>1. The "6 Clarities, 1 Unified Ownership" Principle</h2>
    <p>Departments and local authorities must enforce clear accountability across people, tasks, timelines, responsibilities, outputs, and results, with single-point oversight across the entire waste lifecycle.</p>
    <h2>2. Ending Illegal Dumping &amp; Local Accountability</h2>
    <ul>
      <li>Ward and commune authorities bear direct accountability if illegal C&amp;D waste dumping occurs on vacant lots, riverbanks, dikes, or drainage corridors.</li>
      <li>Project owners and contractors must contract licensed transport operators and formal reception yards with full handover records.</li>
    </ul>`
  },
  {
    slug: 'nghi-dinh-05-2025-nd-cp-va-thong-tu-07-2025-tt-btnmt-luat-bvmt',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '05/2025/ND-CP & 07/2025/TT-BTNMT',
    sourceName: 'Government • MONRE',
    date: '28/02/2025',
    title: 'Key Updates in Decree 05/2025/ND-CP & Circular 07/2025/TT-BTNMT on Environmental Dossiers & Construction Waste Control',
    excerpt: 'Amending Decree 08/2022/ND-CP and Circular 02/2022/TT-BTNMT: Decentralizing EIA approvals, strengthening temporary C&D waste storage declarations, and tightening site compliance.',
    content: `<p>In early 2025, the Government issued <strong>Decree No. 05/2025/ND-CP</strong> (effective January 6, 2025, amending Decree 08/2022/ND-CP) alongside <strong>Circular No. 07/2025/TT-BTNMT</strong> (February 28, 2025, amending Circular 02/2022/TT-BTNMT) to refine implementation of the <strong>2020 Law on Environmental Protection</strong>.</p>
    <h2>1. Highlights of Decree 05/2025/ND-CP</h2>
    <ul>
      <li><strong>Administrative Reform &amp; Decentralization:</strong> Delegates Environmental Impact Assessment (EIA) appraisal authority from ministerial level to provincial People’s Committees for numerous public investment and infrastructure projects.</li>
      <li><strong>Stricter On-Site Waste Storage Standards:</strong> Clarifies environmental permit documentation and requirements for temporary storage zones separating ordinary C&amp;D waste from hazardous waste.</li>
    </ul>
    <h2>2. Reporting Obligations under Circular 07/2025/TT-BTNMT</h2>
    <ul>
      <li>Project environmental dossiers must specify the scale, location, and pollution-control measures of temporary storage areas for solid waste generated during surveys, demolition, renovation, and construction.</li>
      <li>Encourages enterprises to conduct periodic internal environmental audits on waste handling and resource efficiency.</li>
    </ul>`
  },
  {
    slug: 'nghi-dinh-45-2022-nd-cp-xu-phat-do-trom-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '45/2022/ND-CP',
    sourceName: 'Government • 2020 Env. Law',
    date: '15/05/2025',
    title: 'Article 26 of Decree 45/2022/ND-CP: Heavy Administrative Penalties for Illegal C&D Waste Dumping & Uncovered Haulage',
    excerpt: 'Organizations face fines double those of individuals (reaching hundreds of millions of VND), mandatory site remediation, and full liability for lawful collection and disposal costs.',
    content: `<p>Under <strong>Article 64 of the 2020 Law on Environmental Protection</strong>, developers and contractors must collect, transport, and deliver C&amp;D waste strictly to planned, licensed facilities. Violations incur severe penalties under <strong>Decree No. 45/2022/ND-CP</strong>.</p>
    <h2>1. Penalty Framework under Article 26 of Decree 45/2022/ND-CP</h2>
    <ul>
      <li>Unlawful dumping or burial of ordinary solid waste incurs progressive fines based on volume, reaching <strong>hundreds of millions of VND</strong> for large quantities or dumping in sensitive areas.</li>
      <li><strong>Double Penalties for Organizations:</strong> Corporate entities and contractors are fined <strong>twice the amount</strong> imposed on individuals for the same violation.</li>
      <li>Trucks hauling construction waste without secure tarps that spill debris onto public roads face separate environmental and traffic fines.</li>
    </ul>
    <h2>2. Mandatory Remedial Measures</h2>
    <ul>
      <li>Mandatory restoration of the affected site to its original environmental condition.</li>
      <li>Full financial responsibility for excavating, transporting, and disposing of dumped waste at a state-licensed facility.</li>
    </ul>`
  },
  {
    slug: 'thong-tu-08-2017-tt-bxd-nguyen-tac-phan-loai-quan-ly-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '08/2017/TT-BXD',
    sourceName: 'Ministry of Construction',
    date: '10/03/2025',
    title: 'Circular 08/2017/TT-BXD & Core Principles for On-Site Sorting, Storage & Transfer of Construction Solid Waste',
    excerpt: 'Technical guidelines on source-sorting into three streams (recyclable/reusable, landfill, hazardous), non-mixing rules, and compliant enclosed transport.',
    content: `<p><strong>Circular No. 08/2017/TT-BXD</strong> issued by the Ministry of Construction established foundational technical principles for managing construction solid waste, which continue to guide provincial C&amp;D waste regulations alongside the 2020 Law on Environmental Protection.</p>
    <h2>1. Mandatory Source Sorting into Three Streams</h2>
    <ul>
      <li><strong>Recyclable &amp; Reusable Stream:</strong> Concrete blocks, broken bricks, stone, rebar, metals, clean wood, and plastics — prioritized for crushing into Recycled Concrete Aggregate (RCA) or reuse.</li>
      <li><strong>Non-Recyclable Stream:</strong> Contaminated soil or unusable inert debris directed to authorized disposal sites.</li>
      <li><strong>Hazardous Construction Waste:</strong> Oily rags, paint cans, chemical containers, and fluorescent lamps — <em>must never be mixed</em> with ordinary C&amp;D waste.</li>
    </ul>
    <h2>2. Compliant Storage &amp; Lawful Handover</h2>
    <p>Debris must be neatly staged within project boundaries with dust covers and hauled in tarped vehicles during authorized hours to licensed reception and recycling yards.</p>`
  },

  // === HTX OPERATIONAL UPDATES ===
  {
    slug: 'cong-bo-diem-tap-ket-ctrxd-lien-mac-tay-ho',
    category: 'hoat-dong',
    categoryLabel: 'HTX Updates',
    sourceName: 'Green Planet (HTX Group)',
    date: '05/11/2026',
    image: '/images/facility-lienmac.jpg',
    title: 'Announcement of Licensed C&D Waste Reception Yard at Alley 46 Lien Mac, Thuong Cat, Hanoi',
    excerpt: 'Licensed 24/7 reception and transfer facility serving urban construction and renovation projects across Hanoi.',
    content: `<p>To provide project owners and contractors with a transparent, compliant drop-off destination, <strong>Green Planet Solutions Trading &amp; Service Co., Ltd</strong> operates its licensed reception yard at <strong>Alley 46 Lien Mac, Thuong Cat Ward, Hanoi</strong>.</p>
    <h2>Integrated 24/7 Reception Infrastructure</h2>
    <ul>
      <li>Spacious facility along Lien Mac dike road with smooth 24/7 access for 2.5T, 3-axle, 4-axle dump trucks, and tractor-trailers.</li>
      <li>Equipped with high-pressure mist dust suppression and strict intake sorting controls.</li>
      <li>Complete handover minutes, waste acceptance certificates, and valid VAT invoices for seamless project settlement.</li>
    </ul>`
  },
  {
    slug: 'ung-dung-cot-lieu-be-tong-tai-che-rca',
    category: 'hoat-dong',
    categoryLabel: 'HTX Updates',
    sourceName: 'Green Planet (HTX Group)',
    date: '01/11/2026',
    image: '/images/materials-cotlieutaiche.jpg',
    title: 'Applying Recycled Concrete Aggregate (RCA) in Road Pavements & Infrastructure',
    excerpt: 'RCA delivers compelling economic value, saving 15–30% in material costs while lowering project carbon emissions.',
    content: `<p><strong>Recycled Concrete Aggregate (RCA)</strong> is manufactured from demolished concrete debris after complete steel extraction, impurity removal, and precision particle grading.</p>
    <h2>Proven Engineering &amp; Economic Value</h2>
    <ul>
      <li>Reliable compressive strength and load-bearing performance ideal for site leveling, road sub-base layers, internal roads, parking lots, and factory foundations.</li>
      <li>Helps developers and contractors <strong>save 15%–30% in material costs</strong> compared to distant virgin quarries.</li>
      <li>Fully aligned with recycled material mandates under Hanoi’s Decision 164/2026/QD-UBND and 2030 Master Scheme.</li>
    </ul>`
  }
]
