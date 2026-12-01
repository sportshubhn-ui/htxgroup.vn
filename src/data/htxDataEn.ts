import type { NavItem } from './htxData'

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
      { title: 'Industry & Company News', href: '/tin-tuc' },
      { title: 'Press & Media', href: '/bao-chi' },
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

export const newsArticlesEn = [
  {
    slug: 'giai-phap-tai-che-chat-thai-ran-xay-dung-ha-noi',
    title: 'Circular Economy Solutions for Construction Waste Collection & Recycling in Hanoi',
    date: '08/11/2026',
    image: '/images/banner-htx-engineers-crusher.jpg',
    excerpt: 'Hanoi accelerates mobile crushing and screening technologies to recycle construction debris into standard aggregates and relieve pressure on landfills.',
    content: 'Rapid urbanization across the capital generates millions of tons of construction and demolition waste each year. Green Planet’s mobile jaw crushing and multi-deck screening lines recycle up to 85% of concrete debris into high-quality aggregates for site leveling and road infrastructure.',
  },
  {
    slug: 'cong-bo-diem-tap-ket-ctrxd-lien-mac-tay-ho',
    title: 'Announcement of Licensed C&D Waste Reception Yard at Alley 46 Lien Mac, Thuong Cat, Hanoi',
    date: '05/11/2026',
    image: '/images/banner-htx-facility-eco.jpg',
    excerpt: 'Licensed 24/7 reception and transfer facility serving urban construction and renovation projects across Hanoi.',
    content: 'To provide project owners and contractors with a transparent, compliant drop-off destination, Green Planet Solutions operates its licensed reception yard at Alley 46 Lien Mac, Thuong Cat, Hanoi, complete with environmental documentation, mist dust suppression, and specialized sorting machinery.',
  },
  {
    slug: 'ung-dung-cot-lieu-be-tong-tai-che-rca',
    title: 'Applying Recycled Concrete Aggregate (RCA) in Road Pavements & Infrastructure',
    date: '01/11/2026',
    image: '/images/materials-cotlieutaiche.jpg',
    excerpt: 'RCA delivers compelling economic value, saving 25–30% in material costs while lowering project carbon emissions.',
    content: 'After removing steel and impurities and grading particles according to TCVN 8859, Recycled Concrete Aggregate (RCA) achieves compressive strength and load-bearing performance comparable to natural crushed stone, making it an ideal choice for sub-base layers and internal roads.',
  },
]
