export type CategoryId =
  | 'fixed-tables'
  | 'extension-tables'
  | 'occasional-furniture'
  | 'dining-chairs'
  | 'occasional-chairs'
  | 'bar-stools'
  | 'outdoor-furniture'
  | 'desks-bedsides';

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  categoryId: CategoryId;
  categoryName: string;
  finish: string;
  swatchHex: string;
  secondarySwatchHex?: string;
  dimensionsNote: string;
  materials: string;
  description: string;
  highlights: string[];
  careNote: string;
  image: string;
  imageAlt: string;
  isNewArrival: boolean;
  pricingNote: string;
  catalogueUrl: string;
}

export interface CategoryItem {
  id: CategoryId;
  index: string;
  name: string;
  tagline: string;
  description: string;
  materialsFocus: string;
  surfaceBg: string;
  accentLine: string;
  darkSurface?: boolean;
  featuredImage?: string;
  featuredImageAlt?: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  featuredImage: string;
  featuredImageAlt: string;
}

export const VETRO_HERO_IMAGE = '/src/assets/images/hero_vetro_living_1796366499251.jpg';

export const VETRO_BUSINESS = {
  brand: 'VETRO',
  legalName: 'Vetro Trading Pty Ltd',
  address: '78-80 St Kilda Road, St Kilda, VIC 3182, Australia',
  phone: '+61 3 8560 1342',
  phoneHref: 'tel:+61385601342',
  email: 'sales@vetrofurniture.com.au',
  emailHref: 'mailto:sales@vetrofurniture.com.au',
  website: 'https://vetrofurniture.com.au/',
  dispatchNote: 'Delivery within 48 hours* for eligible in-stock orders (*subject to terms & conditions).',
};

export const NEW_ARRIVALS: Product[] = [
  {
    id: 'riva-dining-table-natural',
    slug: 'riva-dining-table-natural',
    name: 'Riva Dining Table Natural',
    subtitle: 'Natural Finish · Sculptural Architectural Dining',
    categoryId: 'fixed-tables',
    categoryName: 'Fixed Tables',
    finish: 'Natural',
    swatchHex: '#C7A984',
    dimensionsNote: 'Fixed dining profile · Specifications on enquiry',
    materials: 'Natural timber finish with softly contoured tabletop and sculpted twin pillar base',
    description:
      'Anchored by architectural poise, the Riva Dining Table in Natural brings quiet European warmth to contemporary dining rooms. Softly rounded contours meet tactile timber grain for effortless everyday gathering.',
    highlights: [
      'European-inspired architectural pedestal silhouette',
      'Warm natural timber finish suited to sunlit interiors',
      'Curated for residential dining rooms and hospitality spaces',
    ],
    careNote:
      'Wipe gently with a dry or lightly dampened microfibre cloth. Protect from prolonged direct heat and standing moisture using coasters and placemats.',
    image: '/src/assets/images/product_riva_dining_1796366496419.jpg',
    imageAlt: 'Riva Dining Table in Natural oak finish inside a sunlit European minimalist dining room',
    isNewArrival: true,
    pricingNote: 'Trade & retail pricing on enquiry',
    catalogueUrl: 'https://vetrofurniture.com.au/',
  },
  {
    id: 'sano-sideboard-natural',
    slug: 'sano-sideboard-natural',
    name: 'Sano Sideboard Natural',
    subtitle: 'Natural White Oak Veneer · 180 cm Wide',
    categoryId: 'occasional-furniture',
    categoryName: 'Occasional Furniture',
    finish: 'Natural White Oak Veneer',
    swatchHex: '#CEB28C',
    dimensionsNote: 'Width 180 cm · Full specification sheet on enquiry',
    materials: 'Natural white oak veneer with clean architectural vertical detailing',
    description:
      'Crafted with a 180 cm linear silhouette in natural white oak veneer, the Sano Sideboard balances generous concealed storage with serene, gallery-like proportion.',
    highlights: [
      '180 cm wide architectural credenza footprint',
      'Natural white oak veneer with fine linear timber texture',
      'Refined low plinth base for a calm visual line across living and dining spaces',
    ],
    careNote:
      'Dust regularly along the timber grain with a soft dry cloth. Avoid abrasive cleaners or silicone polishes to preserve the natural matte sheen.',
    image: '/src/assets/images/product_sano_sideboard_1796366601350.jpg',
    imageAlt: 'Sano Sideboard in Natural white oak veneer styled against a warm ivory plaster wall',
    isNewArrival: true,
    pricingNote: 'Trade & retail pricing on enquiry',
    catalogueUrl: 'https://vetrofurniture.com.au/',
  },
  {
    id: 'jaffa-side-table-matte-chestnut',
    slug: 'jaffa-side-table-matte-chestnut',
    name: 'Jaffa Side Table Matte Chestnut',
    subtitle: 'Matte Chestnut · Sculptural Occasional Accent',
    categoryId: 'occasional-furniture',
    categoryName: 'Occasional Furniture',
    finish: 'Matte Chestnut',
    swatchHex: '#6F4733',
    dimensionsNote: 'Compact occasional side table · Specifications on enquiry',
    materials: 'Tactile Matte Chestnut finish with organic rounded pedestal profile',
    description:
      'Defined by grounded geometry and an earthy Matte Chestnut finish, the Jaffa Side Table offers sculptural calm beside lounge seating, occasional chairs, or reading corners.',
    highlights: [
      'Organic rounded tabletop paired with a grounded cylindrical base',
      'Rich Matte Chestnut tone designed to layer with linen, wool, and travertine',
      'Coordinates directly with the Jaffa Coffee Table series',
    ],
    careNote:
      'Clean with a soft damp cloth and dry immediately. Use protective felt pads beneath ceramic or stone decor objects.',
    image: '/src/assets/images/product_jaffa_side_chestnut_1796366602270.jpg',
    imageAlt: 'Jaffa Side Table in Matte Chestnut finish next to a cream boucle armchair',
    isNewArrival: true,
    pricingNote: 'Trade & retail pricing on enquiry',
    catalogueUrl: 'https://vetrofurniture.com.au/',
  },
  {
    id: 'florence-sideboard-gold-jade-oak',
    slug: 'florence-sideboard-gold-jade-natural-oak',
    name: 'Florence Sideboard Gold Jade Marble / Natural Oak',
    subtitle: 'Gold Jade Marble & Natural White Oak Veneer · 200 cm Wide',
    categoryId: 'occasional-furniture',
    categoryName: 'Occasional Furniture',
    finish: 'Gold Jade Marble / Natural Oak',
    swatchHex: '#4F6353',
    secondarySwatchHex: '#C9AB84',
    dimensionsNote: 'Width 200 cm · Full specification sheet on enquiry',
    materials: 'High-gloss natural Gold Jade marble top paired with natural white oak veneer cabinetry',
    description:
      'A centerpiece of materiality, the 200 cm Florence Sideboard pairs luminous green-and-gold veined Gold Jade natural marble with sculpted natural white oak veneer and softened curved corners.',
    highlights: [
      '200 cm statement storage credenza for open-plan interiors',
      'Authentic natural Gold Jade marble slab with unique organic veining',
      'Natural white oak veneer body with soft curved architectural ends',
    ],
    careNote:
      'Wipe marble surfaces promptly with a pH-neutral stone cleaner and soft cloth. Avoid acidic liquids directly on natural stone.',
    image: '/src/assets/images/product_florence_sideboard_1796366602488.jpg',
    imageAlt: 'Florence Sideboard with Gold Jade natural marble top and Natural Oak curved timber doors',
    isNewArrival: true,
    pricingNote: 'Trade & retail pricing on enquiry',
    catalogueUrl: 'https://vetrofurniture.com.au/',
  },
  {
    id: 'jaffa-coffee-table-matte-khaki',
    slug: 'jaffa-coffee-table-matte-khaki',
    name: 'Jaffa Coffee Table Matte Khaki',
    subtitle: 'Matte Khaki · Low Sculptural Centrepiece',
    categoryId: 'occasional-furniture',
    categoryName: 'Occasional Furniture',
    finish: 'Matte Khaki',
    swatchHex: '#7A7662',
    dimensionsNote: 'Low living room centerpiece · Specifications on enquiry',
    materials: 'Smooth earthy Matte Khaki finish with sculptural rounded contours and architectural pillar legs',
    description:
      'With its soft, organic silhouette and muted Matte Khaki finish, the Jaffa Coffee Table anchors modern living rooms with effortless European serenity and sculptural presence.',
    highlights: [
      'Softly contoured low-profile silhouette with generous surface area',
      'Earthy Matte Khaki finish crafted for contemporary neutral palettes',
      'Pairs effortlessly with the Jaffa Side Table in Matte Chestnut or Matte Khaki',
    ],
    careNote:
      'Clean using a soft, slightly dampened cloth without harsh chemicals. Dry promptly to maintain the velvety matte surface.',
    image: '/src/assets/images/product_jaffa_coffee_khaki_1796366604050.jpg',
    imageAlt: 'Jaffa Coffee Table in Matte Khaki finish styled on a woven wool rug in a sunlit living room',
    isNewArrival: true,
    pricingNote: 'Trade & retail pricing on enquiry',
    catalogueUrl: 'https://vetrofurniture.com.au/',
  },
];

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'fixed-tables',
    index: '01',
    name: 'Fixed Tables',
    tagline: 'Architectural dining focal points',
    description:
      'Sculptural natural oak, sintered stone, ceramic, and marble-topped fixed dining tables engineered as the enduring anchor of residential and hospitality rooms.',
    materialsFocus: 'Natural Oak · Travertine · Ceramic · Natural Marble',
    surfaceBg: '#EFEAE1',
    accentLine: '#777B62',
    featuredImage: '/src/assets/images/product_riva_dining_1796366496419.jpg',
    featuredImageAlt: 'Riva Dining Table Natural representing Vetro Fixed Tables',
  },
  {
    id: 'extension-tables',
    index: '02',
    name: 'Extension Tables',
    tagline: 'Precision European expanding mechanisms',
    description:
      'Effortlessly adaptable dining tables with concealed synchronised extension leaves—shifting cleanly from intimate weekday meals to generous gatherings.',
    materialsFocus: 'Synchronised Alloy Tracks · Matte Ceramic · White Oak',
    surfaceBg: '#E8DFD3',
    accentLine: '#5E624D',
  },
  {
    id: 'occasional-furniture',
    index: '03',
    name: 'Occasional Furniture',
    tagline: 'Sideboards, coffee tables & sculptural accents',
    description:
      'Tactile sideboards, consoles, coffee tables, and side tables—including the Sano, Florence, and Jaffa collections—crafted in oak veneers, natural marble, and matte earth tones.',
    materialsFocus: 'White Oak Veneer · Gold Jade Marble · Matte Finishes',
    surfaceBg: '#E4DACB',
    accentLine: '#777B62',
    featuredImage: '/src/assets/images/product_florence_sideboard_1796366602488.jpg',
    featuredImageAlt: 'Florence Sideboard representing Vetro Occasional Furniture',
  },
  {
    id: 'dining-chairs',
    index: '04',
    name: 'Dining Chairs',
    tagline: 'Ergonomic comfort in contemporary silhouettes',
    description:
      'Upholstered boucle, supple leather-look, and solid timber dining chairs tailored for long table conversations across homes and hospitality venues.',
    materialsFocus: 'Textured Boucle · Sculpted Timber · Powder-Coated Steel',
    surfaceBg: '#EFEAE1',
    accentLine: '#6A5D54',
  },
  {
    id: 'occasional-chairs',
    index: '05',
    name: 'Occasional Chairs',
    tagline: 'Curated lounge & accent seating',
    description:
      'Statement armchairs and low-slung lounge silhouettes that bring tactile warmth, generous proportion, and European elegance to quiet living corners.',
    materialsFocus: 'Soft Boucle · Woven Linen · Warm Timber Frames',
    surfaceBg: '#EAE2D6',
    accentLine: '#777B62',
  },
  {
    id: 'bar-stools',
    index: '06',
    name: 'Bar Stools',
    tagline: 'Kitchen island & counter architecture',
    description:
      'Refined counter-height and bar-height stools balancing minimalist silhouettes, supportive curved backs, and durable architectural footrests.',
    materialsFocus: 'Counter & Bar Heights · Textured Upholstery · Matte Metal',
    surfaceBg: '#E6DDD0',
    accentLine: '#5E624D',
  },
  {
    id: 'outdoor-furniture',
    index: '07',
    name: 'Outdoor Furniture',
    tagline: 'Sunlit courtyard & alfresco living',
    description:
      'Weather-considered architectural dining and lounge pieces crafted for Australian terraces, courtyards, and seamless indoor-outdoor entertaining.',
    materialsFocus: 'Weather-Resistant Aluminium · Rope Weave · Outdoor Timber',
    surfaceBg: '#30251F',
    accentLine: '#C7B8A5',
    darkSurface: true,
  },
  {
    id: 'desks-bedsides',
    index: '08',
    name: 'Desks & Bedsides',
    tagline: 'Composed studies & serene bedrooms',
    description:
      'Clean-lined writing desks, workspace consoles, and tactile bedside tables uniting concealed storage with calm, clutter-free European design.',
    materialsFocus: 'Natural Oak Veneer · Soft-Close Joinery · Matte Earth Tones',
    surfaceBg: '#EFEAE1',
    accentLine: '#777B62',
  },
];

export const MATERIAL_ATELIER = [
  {
    name: 'Natural White Oak',
    origin: 'Riva & Sano Collections',
    tone: '#CEB28C',
    grain: 'linear-gradient(125deg, #D8BE9B 0%, #C7A87F 48%, #B9966B 100%)',
    note: 'Open-pore matte timber grain with warm honey undertones.',
  },
  {
    name: 'Gold Jade Marble',
    origin: 'Florence 200 cm Sideboard',
    tone: '#4A5D4E',
    grain: 'linear-gradient(135deg, #3A4D3E 0%, #5F7361 42%, #B59C6B 68%, #344438 100%)',
    note: 'High-gloss natural stone veined with deep mineral jade and warm ochre.',
  },
  {
    name: 'Matte Chestnut',
    origin: 'Jaffa Occasional Series',
    tone: '#6F4733',
    grain: 'linear-gradient(140deg, #7D523B 0%, #653E2B 55%, #553323 100%)',
    note: 'Velvety roasted earth finish that grounds light plaster interiors.',
  },
  {
    name: 'Matte Khaki',
    origin: 'Jaffa Coffee Table',
    tone: '#777B62',
    grain: 'linear-gradient(135deg, #868971 0%, #73765E 55%, #61644E 100%)',
    note: 'Muted botanical olive-taupe tailored to natural limestone floors.',
  },
];

export const WHY_VETRO_PILLARS = [
  {
    id: 'huge-range',
    title: 'Huge Range',
    highlight: 'Stock on hand for immediate delivery',
    description:
      'An expansive Melbourne-held portfolio spanning fixed and extension tables, dining and occasional seating, sideboards, bar stools, desks, and outdoor furniture.',
    iconKey: 'layers' as const,
  },
  {
    id: 'on-trend-designs',
    title: 'On-Trend Designs',
    highlight: 'Sourced globally in contemporary finishes',
    description:
      'Every release is curated from leading international makers, uniting European architectural forms with tactile oak veneers, natural stone, and matte palettes.',
    iconKey: 'compass' as const,
  },
  {
    id: 'speedy-dispatch',
    title: 'Speedy Dispatch',
    highlight: 'Delivery within 48 hours*',
    description:
      'Reliable fulfilment from our Australian warehousing network, with dispatch within 48 hours on eligible in-stock orders (*subject to Vetro Trading terms & conditions).',
    iconKey: 'truck' as const,
  },
  {
    id: 'customer-care',
    title: 'Customer Care',
    highlight: 'Priority No. 1',
    description:
      'Dedicated, responsive service for Australia’s leading furniture retailers, interior designers, architects, hospitality venues, and residential clients.',
    iconKey: 'shield' as const,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'natural-stone-oak-pairing',
    category: 'Materiality',
    date: 'Autumn 2026',
    readTime: '4 min read',
    title: 'Pairing Gold Jade Marble with Natural White Oak in Open-Plan Rooms',
    excerpt:
      'How the 200 cm Florence Sideboard bridges organic mineral veining and warm European timber without overwhelming quiet neutral interiors.',
    body: [
      'Warm minimalism thrives on tactile contrast rather than visual noise. When limewash plaster and travertine floors establish a serene architectural shell, a single natural stone surface introduces effortless depth.',
      'The Florence Sideboard balances a glossy Gold Jade marble top with softly rounded natural white oak cabinetry—allowing green-and-ochre mineral movement to converse naturally with foliage, brushed brass, and woven linen.',
      'For designers specifying open-plan dining and living zones, echoing the oak grain across the Riva Dining Table creates continuity while letting the stone credenza anchor the perimeter wall.',
    ],
    featuredImage: '/src/assets/images/product_florence_sideboard_1796366602488.jpg',
    featuredImageAlt: 'Florence Sideboard featuring Gold Jade Marble and Natural Oak',
  },
  {
    id: 'sculptural-occasional-tables',
    category: 'Living Spaces',
    date: 'Autumn 2026',
    readTime: '3 min read',
    title: 'Grounded Geometry: Styling Matte Khaki & Matte Chestnut Occasional Tables',
    excerpt:
      'Why softened architectural cylinders and earthy matte lacquers from the Jaffa collection are replacing sharp-edged glass coffee tables.',
    body: [
      'Contemporary European living rooms increasingly favour low-slung, organic geometry that softens rectilinear sofas and architectural glazing.',
      'In the Jaffa collection, generous radiused edges and grounded cylindrical bases invite tactile calm. Pairing the Jaffa Coffee Table in Matte Khaki with the Jaffa Side Table in Matte Chestnut layers muted botanical tones against warm roasted earth.',
      'Rest both silhouettes over a high-texture ivory wool rug to let soft morning light trace their matte profiles.',
    ],
    featuredImage: '/src/assets/images/product_jaffa_coffee_khaki_1796366604050.jpg',
    featuredImageAlt: 'Jaffa Coffee Table in Matte Khaki inside a minimalist living space',
  },
  {
    id: 'melbourne-design-trade-aiff',
    category: 'Vetro Studio',
    date: 'Winter 2026',
    readTime: '4 min read',
    title: 'From Global Sourcing to Melbourne Showrooms: Inside Vetro’s Seasonal Releases',
    excerpt:
      'How Vetro Trading collaborates with international ateliers and Australian interior designers to bring enduring European forms to local projects.',
    body: [
      'Headquartered at St Kilda Road in Melbourne, Vetro Furniture bridges global furniture craftsmanship with the pace and practicalities of Australian retail, commercial, and hospitality projects.',
      'From trade showcases such as the Australian International Furniture Fair (AIFF) to private showroom previews, our curation prioritises timeless proportion, honest veneers, and immediate local availability.',
      'Whether specifying a single Sano Sideboard for a coastal residence or a full suite of dining tables and chairs for a boutique venue, our team supports every stage from sample selection to dispatch.',
    ],
    featuredImage: '/src/assets/images/product_sano_sideboard_1796366601350.jpg',
    featuredImageAlt: 'Sano Sideboard Natural in sunlit architectural showroom',
  },
];
