export interface PlotOption {
  guntas: number;
  sqYards: number;
  sqFeet: number;
  acresShare: string;
  idealFor: string;
  villaFootprint: string;
  orchardTrees: string;
  dimensionsNote: string;
}

export interface AmenityItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: 'trees' | 'home' | 'road' | 'sprout' | 'waves' | 'playground' | 'shield';
  detail: string;
}

export interface LocationPoint {
  id: string;
  place: string;
  value: string;
  metric: number;
  unit: 'mins' | 'kms';
  category: 'connectivity' | 'employment' | 'lifestyle';
  note: string;
}

export const IMAGES = {
  heroAerial: '/src/assets/images/hero_farmland_aerial_1797664777426.jpg',
  aboutVilla: '/src/assets/images/about_farm_villa_1797664777579.jpg',
  clubhousePool: '/src/assets/images/amenity_clubhouse_pool_1797664777770.jpg',
  fruitOrchard: '/src/assets/images/amenity_fruit_orchard_1797664778863.jpg',
  kerbedRoad: '/src/assets/images/amenity_kerbed_road_1797664777735.jpg',
} as const;

export const PROJECT_INFO = {
  brand: 'Laharika Green Projects',
  name: 'Rolling Hills Ranch',
  tagline: 'Natural Farming Community & Weekend Farm Villas',
  totalExtent: '60 Acres',
  totalExtentNumber: 60,
  location: 'Near Srisailam Highway & Kandukuru, Hyderabad',
  phone: '+91 994 946 7733',
  phoneHref: 'tel:+919949467733',
  email: 'info@laharika.com',
  emailHref: 'mailto:info@laharika.com',
  compliance: '100% Clear Title · Spot Registration · Vastu Compliant',
} as const;

export const KEY_METRICS = [
  {
    value: '60 Acres',
    label: 'Total Extent',
    sublabel: 'Gated natural farmland community',
  },
  {
    value: '2–5 Guntas',
    label: 'Plot Sizes',
    sublabel: '242 to 605 sq. yds. options',
  },
  {
    value: '9 Varieties',
    label: 'Fruit Tree Varieties',
    sublabel: 'Planted across estate orchards',
  },
  {
    value: '30–40 ft',
    label: 'Internal Roads',
    sublabel: '30, 33 & 40 ft with concrete kerbing',
  },
] as const;

export const PLOT_OPTIONS: PlotOption[] = [
  {
    guntas: 2,
    sqYards: 242,
    sqFeet: 2178,
    acresShare: '0.05 Acres',
    idealFor: 'Compact weekend cottage & private kitchen garden',
    villaFootprint: '1 BHK courtyard villa with shaded verandah',
    orchardTrees: 'Curated mixed fruit border & native shade trees',
    dimensionsNote: 'Approx. 33 ft × 66 ft layout equivalent',
  },
  {
    guntas: 3,
    sqYards: 363,
    sqFeet: 3267,
    acresShare: '0.075 Acres',
    idealFor: 'Family farm retreat with lawn and orchard grove',
    villaFootprint: '2 BHK terracotta-roof villa with open deck',
    orchardTrees: 'Dedicated mini-orchard row across plot perimeter',
    dimensionsNote: 'Approx. 45 ft × 72 ft layout equivalent',
  },
  {
    guntas: 4,
    sqYards: 484,
    sqFeet: 4356,
    acresShare: '0.10 Acres',
    idealFor: 'Expansive sanctuary with outdoor dining & pergola',
    villaFootprint: '2–3 BHK eco-villa with private garden court',
    orchardTrees: 'Multi-variety orchard with rainwater catchment pit',
    dimensionsNote: 'Approx. 55 ft × 79 ft layout equivalent',
  },
  {
    guntas: 5,
    sqYards: 605,
    sqFeet: 5445,
    acresShare: '0.125 Acres',
    idealFor: 'Signature estate villa & generous natural farming plot',
    villaFootprint: '3 BHK custom farm residence with plunge pool option',
    orchardTrees: 'Full 9-variety botanical & fruiting plantation zone',
    dimensionsNote: 'Approx. 60 ft × 90 ft layout equivalent',
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    id: 'extent',
    number: '01',
    title: '60 Acres of Lush Natural Farming Community',
    description:
      'Spanning 60 contiguous acres of gently contoured farmland designed around organic cultivation, rich red-loam soil preservation, and uninterrupted green buffers.',
    icon: 'trees',
    detail: '60 Acres · Gated perimeter',
  },
  {
    id: 'villas',
    number: '02',
    title: 'Gated Weekend Farm Villas',
    description:
      'Sustainable residences crafted with sloped terracotta clay roofing, breathable natural materials, warm interiors, and landscaped private gardens.',
    icon: 'home',
    detail: 'Terracotta roofing · Ready landscapes',
  },
  {
    id: 'roads',
    number: '03',
    title: 'Internal Roads at 30, 33 & 40 Feet',
    description:
      'Wide, tree-lined internal avenues built with crisp concrete kerbing to ensure smooth access across every corner of the 60-acre estate.',
    icon: 'road',
    detail: '30 ft · 33 ft · 40 ft avenues',
  },
  {
    id: 'orchard',
    number: '04',
    title: '9 Varieties of Fruit-Bearing Trees',
    description:
      'Each parcel and common green corridor is nurtured with nine distinct fruit-bearing species, delivering seasonal harvests, shade, and biodiversity.',
    icon: 'sprout',
    detail: 'Natural farming · Chemical-free',
  },
  {
    id: 'clubhouse',
    number: '05',
    title: 'Clubhouse & Swimming Pool',
    description:
      'A tranquil stone-and-timber gathering pavilion paired with a serene swimming pool for unhurried weekends with family and visiting guests.',
    icon: 'waves',
    detail: 'Community pavilion · Pool deck',
  },
  {
    id: 'play-area',
    number: '06',
    title: "Children's Play Area",
    description:
      'Shaded, nature-integrated outdoor play lawns designed for young explorers to step away from screens and spend weekends outdoors.',
    icon: 'playground',
    detail: 'Safe lawns · Family spaces',
  },
  {
    id: 'utilities',
    number: '07',
    title: '24/7 Security & Essential Utilities',
    description:
      'Round-the-clock manned entrance security, well-lit internal street lamps, dedicated electricity lines, and reliable estate water supply.',
    icon: 'shield',
    detail: 'Power · Water · Street lights',
  },
];

export const LOCATION_POINTS: LocationPoint[] = [
  {
    id: 'srisailam-hwy',
    place: 'Srisailam Highway',
    value: '5 mins',
    metric: 5,
    unit: 'mins',
    category: 'connectivity',
    note: 'Direct corridor access linking Hyderabad south to key growth hubs.',
  },
  {
    id: 'kandukuru',
    place: 'Kandukuru',
    value: '5 kms',
    metric: 5,
    unit: 'kms',
    category: 'connectivity',
    note: 'Nearest municipal hub for daily essentials, banking, and services.',
  },
  {
    id: 'pharma-city',
    place: 'Pharma City',
    value: '7.2 kms',
    metric: 7.2,
    unit: 'kms',
    category: 'employment',
    note: 'Proximity to one of the largest proposed life-sciences clusters.',
  },
  {
    id: 'education',
    place: 'Many Educational Institutions',
    value: '15 mins',
    metric: 15,
    unit: 'mins',
    category: 'lifestyle',
    note: 'Reputed schools, colleges, and university campuses along the corridor.',
  },
  {
    id: 'orr',
    place: 'Outer Ring Road (ORR)',
    value: '17 kms',
    metric: 17,
    unit: 'kms',
    category: 'connectivity',
    note: 'Seamless ring-road connectivity to Financial District and Gachibowli.',
  },
  {
    id: 'foxconn',
    place: 'Foxconn, R.R. Collectorate & E-City',
    value: '20 mins',
    metric: 20,
    unit: 'mins',
    category: 'employment',
    note: 'Major electronics manufacturing and administrative district nearby.',
  },
  {
    id: 'wonderla',
    place: 'Wonderla Amusement Park',
    value: '20 mins',
    metric: 20,
    unit: 'mins',
    category: 'lifestyle',
    note: 'Popular weekend family destination just a short drive away.',
  },
  {
    id: 'rgia',
    place: 'Rajiv Gandhi International Airport (RGIA)',
    value: '25 mins',
    metric: 25,
    unit: 'mins',
    category: 'connectivity',
    note: 'Quick drive for effortless domestic and international travel.',
  },
  {
    id: 'tcs-adibatla',
    place: 'TCS Adibatla',
    value: '30 mins',
    metric: 30,
    unit: 'mins',
    category: 'employment',
    note: 'Direct access to the Adibatla IT and aerospace hub.',
  },
];

export const FRUIT_VARIETIES = [
  'Mango',
  'Guava',
  'Sapota',
  'Pomegranate',
  'Custard Apple',
  'Sweet Lime',
  'Amla',
  'Jamun',
  'Coconut',
] as const;
