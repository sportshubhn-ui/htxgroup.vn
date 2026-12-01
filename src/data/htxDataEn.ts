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
  {
    slug: 'quyet-dinh-164-2026-qd-ubnd-ha-noi-dinh-muc-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '164/2026/QD-UBND',
    sourceName: 'Hanoi People’s Committee',
    date: '23/11/2026',
    image: '/images/equip-htx-crusher.jpg',
    title: 'Decision 164/2026/QD-UBND of Hanoi People’s Committee: Landmark Economic-Technical Norms for Recycled C&D Materials',
    excerpt: 'Hanoi officially introduces three norm codes (TC.0001, TC.0002, TC.0003) for crushing and recycling demolition waste, removing the long-standing bottleneck in budgeting and cost settlement.',
    content: `<p>On <strong>November 23, 2026</strong>, the Hanoi People’s Committee officially issued <strong>Decision No. 164/2026/QD-UBND</strong> establishing economic and technical norms for producing recycled materials from construction and demolition (C&D) waste using mobile crushing and screening lines.</p>
    <h2>1. Three Official Norm Codes Established</h2>
    <p>Decision 164/2026/QD-UBND creates a clear legal basis for cost estimation, appraisal, and project settlement across Hanoi through three dedicated codes:</p>
    <ul>
      <li><strong>TC.0001:</strong> Production of recycled backfill and leveling material from demolition waste.</li>
      <li><strong>TC.0002:</strong> Production of recycled road-base aggregate from C&D waste for urban traffic roadbeds.</li>
      <li><strong>TC.0003:</strong> Production of coarse recycled aggregate for concrete from demolished structures.</li>
    </ul>
    <h2>2. Mandatory Quality & Sorting Requirements</h2>
    <ul>
      <li>Incoming C&D waste must be pre-sorted prior to crushing, sized appropriately for mobile crushers (under 600mm), and <strong>strictly free of hazardous or household waste</strong>.</li>
      <li>Finished recycled aggregates must pass laboratory testing and meet applicable technical standards before use in site leveling, roadbases, or concrete.</li>
    </ul>
    <h2>3. Practical Impact for Developers & Contractors</h2>
    <p>With official norms in place, developers, project management boards, and contractors can confidently integrate Recycled Concrete Aggregate (RCA) into project budgets, saving 15–30% on materials while advancing Hanoi’s circular economy goals.</p>`
  },
  {
    slug: 'chi-thi-18-ct-ubnd-ha-noi-tang-cuong-quan-ly-tai-che-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '18/CT-UBND',
    sourceName: 'Hanoi People’s Committee',
    date: '27/07/2026',
    image: '/images/service-htx-tiepnhan.jpg',
    title: 'Directive 18/CT-UBND of Hanoi Chairman: Tightening C&D Waste Management, Ending Illegal Dumping & Prioritizing Recycling',
    excerpt: 'Enforcing the "6 Clarities, 1 Unified Ownership" principle, Directive 18/CT-UBND mandates an immediate end to illegal dumping and prioritizes on-site and centralized recycling.',
    content: `<p>On <strong>July 27, 2026</strong>, the Chairman of the Hanoi People’s Committee signed <strong>Directive No. 18/CT-UBND</strong> to strengthen the management, processing, and recycling of construction solid waste for reuse across urban projects.</p>
    <h2>1. The "6 Clarities, 1 Unified Ownership" Principle</h2>
    <p>Departments and local authorities must enforce clear accountability across people, tasks, timelines, responsibilities, outputs, and results, with single-point oversight across the entire waste lifecycle.</p>
    <h2>2. Ending Illegal Dumping & Local Accountability</h2>
    <ul>
      <li>Ward and commune authorities bear direct accountability if illegal C&D waste dumping occurs on vacant lots, riverbanks, dikes, or drainage corridors.</li>
      <li>Project owners and contractors must contract licensed transport operators and formal reception yards with full handover records.</li>
    </ul>
    <h2>3. Prioritizing Source Recycling for Urban Infrastructure</h2>
    <p>The city strongly promotes sorting and crushing debris on-site or at licensed recycling yards to supply leveling and roadbase aggregates directly to Hanoi’s key infrastructure projects.</p>`
  },
  {
    slug: 'nghi-dinh-05-2025-nd-cp-va-thong-tu-07-2025-tt-btnmt-luat-bvmt',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '05/2025/ND-CP & 07/2025/TT-BTNMT',
    sourceName: 'Government • MONRE',
    date: '28/02/2025',
    image: '/images/quality-lab.jpg',
    title: 'Key Updates in Decree 05/2025/ND-CP & Circular 07/2025/TT-BTNMT on Environmental Dossiers & Construction Waste Control',
    excerpt: 'Amending Decree 08/2022/ND-CP and Circular 02/2022/TT-BTNMT: Decentralizing EIA approvals, strengthening temporary C&D waste storage declarations, and tightening site compliance.',
    content: `<p>In early 2025, the Government issued <strong>Decree No. 05/2025/ND-CP</strong> (effective January 6, 2025, amending Decree 08/2022/ND-CP) alongside <strong>Circular No. 07/2025/TT-BTNMT</strong> (February 28, 2025, amending Circular 02/2022/TT-BTNMT) to refine implementation of the <strong>2020 Law on Environmental Protection</strong>.</p>
    <h2>1. Highlights of Decree 05/2025/ND-CP</h2>
    <ul>
      <li><strong>Administrative Reform & Decentralization:</strong> Delegates Environmental Impact Assessment (EIA) appraisal authority from ministerial level to provincial People’s Committees for numerous public investment and infrastructure projects.</li>
      <li><strong>Stricter On-Site Waste Storage Standards:</strong> Clarifies environmental permit documentation and requirements for temporary storage zones separating ordinary C&D waste from hazardous waste.</li>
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
    image: '/images/service-htx-vanchuyen.jpg',
    title: 'Article 26 of Decree 45/2022/ND-CP: Heavy Administrative Penalties for Illegal C&D Waste Dumping & Uncovered Haulage',
    excerpt: 'Organizations face fines double those of individuals (reaching hundreds of millions of VND), mandatory site remediation, and full liability for lawful collection and disposal costs.',
    content: `<p>Under <strong>Article 64 of the 2020 Law on Environmental Protection</strong>, developers and contractors must collect, transport, and deliver C&D waste strictly to planned, licensed facilities. Violations incur severe penalties under <strong>Decree No. 45/2022/ND-CP</strong>.</p>
    <h2>1. Penalty Framework under Article 26 of Decree 45/2022/ND-CP</h2>
    <ul>
      <li>Unlawful dumping or burial of ordinary solid waste (including construction rubble, concrete, and excavated soil) incurs progressive fines based on volume, reaching <strong>hundreds of millions of VND</strong> for large quantities or dumping in sensitive areas (sidewalks, roads, lakes, river corridors).</li>
      <li><strong>Double Penalties for Organizations:</strong> Corporate entities and contractors are fined <strong>twice the amount</strong> imposed on individuals for the same violation.</li>
      <li>Trucks hauling construction waste without secure tarps that spill debris onto public roads also face separate environmental and traffic fines.</li>
    </ul>
    <h2>2. Mandatory Remedial Measures</h2>
    <ul>
      <li>Mandatory restoration of the affected site to its original environmental condition.</li>
      <li>Full financial responsibility for excavating, transporting, and disposing of dumped waste at a state-licensed facility.</li>
    </ul>
    <p>Partnering with compliant haulers and licensed facilities such as <strong>Green Planet’s Alley 46 Lien Mac Yard</strong> ensures complete handover records, VAT invoices, and zero legal risk.</p>`
  },
  {
    slug: 'thong-tu-08-2017-tt-bxd-nguyen-tac-phan-loai-quan-ly-ctrxd',
    category: 'phap-ly',
    categoryLabel: 'Circulars & Decrees',
    docNumber: '08/2017/TT-BXD',
    sourceName: 'Ministry of Construction',
    date: '10/03/2025',
    image: '/images/service-htx-thugom.jpg',
    title: 'Circular 08/2017/TT-BXD & Core Principles for On-Site Sorting, Storage & Transfer of Construction Solid Waste',
    excerpt: 'Technical guidelines on source-sorting into three streams (recyclable/reusable, landfill, hazardous), non-mixing rules, and compliant enclosed transport.',
    content: `<p><strong>Circular No. 08/2017/TT-BXD</strong> issued by the Ministry of Construction established foundational technical principles for managing construction solid waste, which continue to guide provincial C&D waste regulations alongside the 2020 Law on Environmental Protection.</p>
    <h2>1. Mandatory Source Sorting into Three Streams</h2>
    <ul>
      <li><strong>Recyclable & Reusable Stream:</strong> Concrete blocks, broken bricks, stone, rebar, metals, clean wood, and plastics — prioritized for crushing into Recycled Concrete Aggregate (RCA) or reuse.</li>
      <li><strong>Non-Recyclable Stream:</strong> Contaminated soil or unusable inert debris directed to authorized disposal sites.</li>
      <li><strong>Hazardous Construction Waste:</strong> Oily rags, paint cans, chemical containers, and fluorescent lamps — <em>must never be mixed</em> with ordinary C&D waste, otherwise the entire mixed load must be treated as hazardous waste.</li>
    </ul>
    <h2>2. Compliant Storage & Lawful Handover</h2>
    <p>Debris must be neatly staged within project boundaries with dust covers—never on sidewalks or drains—and hauled in tarped vehicles during authorized hours to licensed reception and recycling yards.</p>`
  },
  {
    slug: 'ha-noi-3400-tan-ctrxd-ngay-lo-trinh-2030-bat-buoc-vat-lieu-tai-che',
    category: 'bao-chi',
    categoryLabel: 'Press & Media',
    sourceName: 'Construction Newspaper • Hanoi Portal • Thanh Nien',
    date: '25/11/2026',
    image: '/images/banner-htx-international-team.jpg',
    title: 'Hanoi Generates 3,000–3,400 Tons of C&D Waste Daily: 2030 Roadmap Mandates 100% Public Projects Use Recycled Materials',
    excerpt: 'Under Hanoi’s Master Scheme for C&D Waste Management to 2030 reported by national press, the capital targets 90% collection, at least 60% recycling, and mandatory recycled materials in state-funded works.',
    content: `<p>As reported by the <strong>Construction Newspaper (Bao Xay Dung)</strong>, <strong>Hanoi Official Portal</strong>, and <strong>Thanh Nien</strong>, rapid infrastructure and urban redevelopment across Hanoi generate approximately <strong>3,000 to 3,400 tons of construction solid waste every day</strong>, predominantly inert concrete, bricks, and excavation rubble.</p>
    <h2>1. Key 2030 Master Scheme Targets</h2>
    <ul>
      <li>Collect and properly treat <strong>90%</strong> of all urban construction solid waste generated across Hanoi.</li>
      <li>Achieve a recycling rate of <strong>at least 60%</strong> into leveling materials, road-base aggregates, and recycled concrete aggregates.</li>
      <li>Establish a mandatory roadmap requiring <strong>100% of state-budget construction projects</strong> to use recycled C&D materials in place of virgin quarried aggregates, while actively encouraging private-sector adoption.</li>
    </ul>
    <h2>2. Turning Environmental Pressure into Secondary Resources</h2>
    <p>Paired with Directive 18/CT-UBND and Decision 164/2026/QD-UBND in 2026, Hanoi’s policy push is unlocking rapid growth for construction waste recycling and easing sand and stone shortages for major ring-road and urban infrastructure projects.</p>`
  },
  {
    slug: 'giai-phap-tai-che-chat-thai-ran-xay-dung-ha-noi',
    category: 'bao-chi',
    categoryLabel: 'Press & Media',
    sourceName: 'Construction Newspaper • Circular Economy',
    date: '08/11/2026',
    image: '/images/banner-htx-engineers-crusher.jpg',
    title: 'Circular Economy Solutions for Construction Waste Collection & Recycling in Hanoi',
    excerpt: 'Mobile jaw crushers and multi-deck vibrating screens enable up to 85% of concrete demolition debris to be recycled into standard aggregates, relieving landfill pressure.',
    content: `<p>Amid rising landfill constraints and dwindling natural quarry reserves, the <strong>circular economy in construction</strong> is widely recognized by industry media and associations as the sustainable path forward.</p>
    <h2>Closed-Loop Crushing & Screening Technology</h2>
    <p>Deploying hydraulic grapple excavators, 120–180 T/h mobile jaw crushers, magnetic rebar separators, and 3-deck vibrating screens, <strong>Green Planet (HTX Group)</strong> recycles up to <strong>85%</strong> of concrete debris into clean 0–5mm, 10–25mm, and road-base aggregates.</p>
    <p>This turnkey model helps contractors clear sites rapidly with full legal compliance while supporting carbon-reduction goals and green building certifications (LOTUS, LEED, ESG).</p>`
  },
  {
    slug: 'cong-bo-diem-tap-ket-ctrxd-lien-mac-tay-ho',
    category: 'hoat-dong',
    categoryLabel: 'HTX Updates',
    sourceName: 'Green Planet (HTX Group)',
    date: '05/11/2026',
    image: '/images/banner-htx-facility-eco.jpg',
    title: 'Announcement of Licensed C&D Waste Reception Yard at Alley 46 Lien Mac, Thuong Cat, Hanoi',
    excerpt: 'Licensed 24/7 reception and transfer facility serving urban construction and renovation projects across Hanoi.',
    content: `<p>To provide project owners and contractors with a transparent, compliant drop-off destination, <strong>Green Planet Solutions Trading & Service Co., Ltd</strong> operates its licensed reception yard at <strong>Alley 46 Lien Mac, Thuong Cat Ward, Hanoi</strong>.</p>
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
    <h2>Proven Engineering & Economic Value</h2>
    <ul>
      <li>Reliable compressive strength and load-bearing performance ideal for site leveling, road sub-base layers, internal roads, parking lots, and factory foundations.</li>
      <li>Helps developers and contractors <strong>save 15%–30% in material costs</strong> compared to distant virgin quarries.</li>
      <li>Fully aligned with recycled material mandates under Hanoi’s Decision 164/2026/QD-UBND and 2030 Master Scheme.</li>
    </ul>`
  }
]
