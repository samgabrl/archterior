export type BudgetFilterOption =
  | 'Semua Budget'
  | 'Rp 400 Jt – Rp 1,5 M'
  | 'Rp 750 Jt – Rp 3 M'
  | 'Rp 1 M – Rp 5 M+';

export const STYLE_CATEGORIES = [
  'Neo-Classic',
  'Tropical Minimalist',
  'Mid-Century & Contemporary',
  'Japandi',
  'Industrial Modern',
  'Modern Luxury',
] as const;

export type DesignerStyleCategory = (typeof STYLE_CATEGORIES)[number];
export type StyleCategoryOption = 'Semua Gaya' | DesignerStyleCategory;

export const STYLE_CATEGORY_SLUGS = [
  { id: 'neo-classic', label: 'Neo-Classic' },
  { id: 'tropical-minimalist', label: 'Tropical Minimalist' },
  { id: 'mid-century-contemporary', label: 'Mid-Century & Contemporary' },
  { id: 'japandi', label: 'Japandi' },
  { id: 'industrial-modern', label: 'Industrial Modern' },
  { id: 'modern-luxury', label: 'Modern Luxury' },
] as const satisfies readonly { id: string; label: DesignerStyleCategory }[];

export type DesignStyleId = (typeof STYLE_CATEGORY_SLUGS)[number]['id'];

export type DesignerBudgetTier = Exclude<BudgetFilterOption, 'Semua Budget'>;

export interface PortfolioProject {
  imageUrl: string;
  projectName: string;
  location: string;
  roomType: string;
}

export type ConsultationPriceStatus =
  | 'simulation'
  | 'confirmed'
  | 'on_request'
  | 'unavailable';

export type ConsultationMethod = 'online' | 'inStudio';

export interface ConsultationMethodPricing {
  priceIdr: number | null;
  status: ConsultationPriceStatus;
}

export interface DesignerConsultation {
  durationMinutes: number;
  online: ConsultationMethodPricing;
  inStudio: ConsultationMethodPricing;
}

export interface Designer {
  id: string;
  prefix: string;
  name: string;
  studio: string;
  city: string;
  featuredOnHome: boolean;
  projectBudget: string;
  designFee: string;
  feeNote: string;
  budgetFilter: DesignerBudgetTier;
  styleCategory: DesignerStyleCategory;
  styles: string[];
  specialty: string;
  bio: string;
  linkedinUrl: string;
  instagramUrl: string;
  avatar: string;
  portfolioProjects: PortfolioProject[];
  portfolioImages: string[];
  consultation: DesignerConsultation;
}

export interface MatchmakingStep {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CurationPillar {
  code: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CuratorMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const HERO_BG_IMAGE =
  '/assets/interiors/Gemini_Generated_Image_clrvmgclrvmgclrv__1__1086c841.jfif';

export const LOGO_IMAGE =
  '/assets/logos/Gemini_Generated_Image_hg9kuhg9kuhg9kuh-Photoroom__1__d1cc992f.png';

export const ABOUT_HERO_IMAGE =
  '/assets/about/about_studio_hero_1795234647437.jpg';

export const ABOUT_PHILOSOPHY_IMAGE =
  '/assets/about/about_philosophy_studio_1795234646166.jpg';

export const HOME_ABOUT_TEASER_IMAGE =
  '/assets/about/home_about_teaser_studio_1795315435477.jpg';

export const SERVICE_JOURNEY_BG =
  '/assets/services/service_journey_corridor_1795238360323.jpg';

export const SERVICE_CTA_TEXTURE =
  '/assets/services/service_3d_visualization_1795238359909.jpg';

export const DIRECTORY_HERO_BG =
  '/assets/services/service_journey_corridor_1795238360323.jpg';

export const HEADER_NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'designer', label: 'Designers', href: '#designer' },
  { id: 'services', label: 'Our Services', href: '#service' },
  { id: 'kontak', label: 'Contact', href: '#contact' },
  { id: 'contact', label: 'Support & Feedback', href: '#pengaduan' },
] as const;

export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'designer', label: 'Designers', href: '#designer' },
  { id: 'services', label: 'Our Services', href: '#cara-kerja' },
  { id: 'about', label: 'About Us', href: '#tentang-kami' },
] as const;

export const FOOTER_MATCHMAKING_LINKS = [
  { label: 'Pemilihan Desainer Sesuai Gaya dan Anggaran', target: 'services' },
  { label: 'Rekomendasi Desainer', target: 'designer' },
  { label: 'Konsultasi Awal', target: 'services' },
  { label: 'Support & Feedback', target: 'contact' },
] as const;

export const BUDGET_FILTER_OPTIONS: BudgetFilterOption[] = [
  'Semua Budget',
  'Rp 400 Jt – Rp 1,5 M',
  'Rp 750 Jt – Rp 3 M',
  'Rp 1 M – Rp 5 M+',
];

export const STYLE_CATEGORY_OPTIONS: StyleCategoryOption[] = [
  'Semua Gaya',
  ...STYLE_CATEGORIES,
];

export const PROPERTY_TYPES = [
  'Rumah Tinggal',
  'Apartemen / Penthouse',
  'Kafe / Restoran',
  'Hotel / Vila',
  'Kantor / Retail',
] as const;

export const CONSULTATION_BUDGET_RANGES = [
  'Rp 400 Jt – Rp 750 Jt',
  'Rp 750 Jt – Rp 1,5 M',
  'Rp 1,5 M – Rp 3 M',
  'Rp 3 M – Rp 5 M+',
] as const;

export const DEFAULT_ARCHITECT_OPTION =
  'Rekomendasikan Arsitek Paling Cocok untuk Saya';

const RAW_DESIGNERS: Omit<Designer, 'portfolioImages' | 'consultation'>[] = [
  {
    id: 'agatha-carolina',
    prefix: 'agatha',
    name: 'Agatha Carolina',
    studio: 'Bitte Design Studio',
    city: 'Jakarta',
    featuredOnHome: true,
    projectBudget: 'Rp 400 Jt – Rp 1,5 M',
    designFee: 'Mulai Rp 450 rb / m²',
    feeNote: '8% – 12% RAB',
    budgetFilter: 'Rp 400 Jt – Rp 1,5 M',
    styleCategory: 'Mid-Century & Contemporary',
    styles: [
      'Mid-Century Modern',
      'Walnut & Marmer Hijau',
      'Aksen Warna Hangat',
    ],
    specialty: 'Apartemen Urban, Penthouse & Hunian Mid-Century',
    bio: 'Hunian apartemen bergaya Mid-Century Modern yang memadukan panel kayu walnut hangat, meja marmer hijau, sofa beludru bernuansa terakota, serta pencahayaan indirek plafon dengan jendela panoramik kota.',
    linkedinUrl: 'https://www.linkedin.com/in/agatha-carolina-3353358a',
    instagramUrl: 'https://www.instagram.com/agathacarolina',
    avatar: '/assets/designers/agatha-carolina/agatha-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/agatha-carolina/compressed_1797253761700_663c8b9d.webp',
        projectName: 'Ruang Tamu Utama',
        location: 'Jakarta Selatan',
        roomType: 'Living Room',
      },
      {
        imageUrl: '/assets/portfolios/agatha-carolina/compressed_1797253762504_a483cc25.webp',
        projectName: 'Ruang Makan & Dapur Kering',
        location: 'Jakarta Selatan',
        roomType: 'Dining & Dry Kitchen',
      },
      {
        imageUrl: '/assets/portfolios/agatha-carolina/compressed_1797253763289_eba64e10.webp',
        projectName: 'Sudut Baca & Koleksi Vinyl',
        location: 'Jakarta Selatan',
        roomType: 'Reading Nook & Vinyl Lounge',
      },
      {
        imageUrl: '/assets/portfolios/agatha-carolina/compressed_1797253760820_cf847fe8.webp',
        projectName: 'Ruang Santai Privat',
        location: 'Jakarta Selatan',
        roomType: 'Private Lounge',
      },
      {
        imageUrl: '/assets/portfolios/agatha-carolina/compressed_1797253759886_e7dc37a3.webp',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta Selatan',
        roomType: 'Master Bedroom',
      },
    ],
  },
  {
    id: 'alvin-tjitrowirjo',
    prefix: 'alvin',
    name: 'Alvin Tjitrowirjo',
    studio: 'AlvinT',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 750 Jt – Rp 2,5 M',
    designFee: 'Mulai Rp 550 rb / m²',
    feeNote: '8% – 12% RAB',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Mid-Century & Contemporary',
    styles: [
      'Kayu Walnut & Beton Ekspos',
      'Dinding Lengkung & Glass Block',
      'Pencahayaan Intim',
    ],
    specialty: 'Hunian Privat, Ruang Santai & Interior Tropis-Kontemporer',
    bio: 'Hunian bergaya kontemporer hangat yang menggabungkan panel kayu walnut gelap, langit-langit beton ekspos, dinding plester melengkung, serta elemen glass block dengan bukaan langsung ke taman tropis yang teduh.',
    linkedinUrl: 'https://www.linkedin.com/company/alvint/',
    instagramUrl: 'https://instagram.com/alvint_id',
    avatar: '/assets/designers/alvin-tjitrowirjo/compressed_1797592720090_71f5e165.webp',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/alvin-tjitrowirjo/compressed_1797591832932_1132e867.webp',
        projectName: 'Ruang Makan & Dapur Terbuka',
        location: 'Jakarta',
        roomType: 'Dining & Open Kitchen',
      },
      {
        imageUrl: '/assets/portfolios/alvin-tjitrowirjo/compressed_1797591832261_0d856ad0.webp',
        projectName: 'Foyer & Koridor Masuk',
        location: 'Jakarta',
        roomType: 'Foyer & Entry Corridor',
      },
      {
        imageUrl: '/assets/portfolios/alvin-tjitrowirjo/compressed_1797591833605_b905e51e.webp',
        projectName: 'Ruang Tamu Utama',
        location: 'Jakarta',
        roomType: 'Main Living Room',
      },
      {
        imageUrl: '/assets/portfolios/alvin-tjitrowirjo/compressed_1797591834957_c3153567.webp',
        projectName: 'Ruang Bar & Sudut Vinyl',
        location: 'Jakarta',
        roomType: 'Home Bar & Vinyl Corner',
      },
      {
        imageUrl: '/assets/portfolios/alvin-tjitrowirjo/compressed_1797591834271_354c9996.webp',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta',
        roomType: 'Master Bedroom',
      },
    ],
  },
  {
    id: 'roland-adam',
    prefix: 'roland',
    name: 'Roland Adam',
    studio: 'Goodlife Interior',
    city: 'Jakarta',
    featuredOnHome: true,
    projectBudget: 'Rp 750 Jt – Rp 2,5 M',
    designFee: 'Mulai Rp 600 rb / m²',
    feeNote: '8% – 12% RAB',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Neo-Classic',
    styles: [
      'Neo-Classic Monokrom',
      'Molding Klasik & Aksen Hitam',
      'Plafon Coffered',
    ],
    specialty: 'Hunian Neo-Klasik, Ruang Kerja Privat & Residensial Mewah',
    bio: 'Hunian bergaya Neo-Classic kontras tinggi yang memadukan dinding molding putih dan plafon coffered bersama kabinet serta kusen hitam tegas, dilengkapi lampu gantung klasik, perapian marmer, dan simetri ruang yang rapi.',
    linkedinUrl: 'https://www.linkedin.com/in/roland-adam-a1b01a45',
    instagramUrl: 'https://www.instagram.com/roland_adam08',
    avatar: '/assets/designers/roland-adam/roland-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/roland-adam/compressed_1797665713932_4e2688b4.webp',
        projectName: 'Grand Monochrome Living Salon',
        location: 'Jakarta',
        roomType:
          'Ruang Tamu Utama dengan Dua Sofa Krem, Meja Kopi Hitam Krom, Perapian Batu Kapur, Lemari Buku Hitam & Lampu Gantung Kristal',
      },
      {
        imageUrl: '/assets/portfolios/roland-adam/compressed_1797665713206_b3308bd0.webp',
        projectName: 'Formal Dining & Show Kitchen',
        location: 'Jakarta',
        roomType:
          'Ruang Makan Formal dengan Meja Gelap, Kursi X-Back Hitam, Karpet Berbingkai Hitam & Pintu Lebar ke Show Kitchen',
      },
      {
        imageUrl: '/assets/portfolios/roland-adam/compressed_1797665711169_5f7a877a.webp',
        projectName: 'Coffered Fireplace Lounge',
        location: 'Jakarta',
        roomType:
          'Ruang Santai Berplafon Kotak-Kotak dengan Lis Hitam, Lukisan Abstrak Hitam-Putih di Atas Perapian & Ottoman Kancing',
      },
      {
        imageUrl: '/assets/portfolios/roland-adam/compressed_1797665711925_f767be31.webp',
        projectName: 'Executive Library & Study',
        location: 'Jakarta',
        roomType:
          'Ruang Kerja dengan Rak Buku Hitam Penuh, Meja Kerja Marmer Hitam & Dua Kursi Tamu Bouclé Krem',
      },
      {
        imageUrl: '/assets/portfolios/roland-adam/compressed_1797665712537_f9480f72.webp',
        projectName: 'Monochrome Master Suite',
        location: 'Jakarta',
        roomType:
          'Kamar Tidur Utama Monokrom dengan Kusen Pintu Hitam Tinggi, Dua Nakas Hitam, Kursi Bouclé & Lampu Gantung Kristal',
      },
    ],
  },
  {
    id: 'eko-priharseno',
    prefix: 'eko',
    name: 'Eko Priharseno',
    studio: 'AEDI Design Bureau',
    city: 'Jakarta',
    featuredOnHome: true,
    projectBudget: 'Rp 850 Jt – Rp 3 M',
    designFee: 'Mulai Rp 650 rb / m²',
    feeNote: '8% – 12% RAB',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Tropical Minimalist',
    styles: [
      'Tropical Minimalist',
      'Glass Block & Pergola Kayu',
      'Ruang Semi-Outdoor',
    ],
    specialty: 'Kafe Tropis, Restoran Semi-Outdoor & Ruang Komersial',
    bio: 'Kafe dan restoran bergaya Tropical Minimalist yang mengandalkan pencahayaan alami melimpah, dinding lengkung plester hangat, aksen glass block, bar keramik hijau, serta area makan semi-outdoor beratap pergola kayu yang menyatu dengan taman.',
    linkedinUrl: 'https://www.linkedin.com/in/eko-priharseno-27625a37',
    instagramUrl: 'https://www.instagram.com/aedidesignbureau',
    avatar: '/assets/designers/eko-priharseno/eko-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/eko-priharseno/compressed_1797266602007_d98aa9be.webp',
        projectName: 'Coffee Bar & Arched Entry',
        location: 'Jakarta',
        roomType:
          'Bar Kopi Melengkung Berlapis Ubin Hijau Tua, Mesin Espresso Krem & Dinding Glass Block',
      },
      {
        imageUrl: '/assets/portfolios/eko-priharseno/compressed_1797266604346_83509d3e.webp',
        projectName: 'Skylight & Glass-Block Dining Hall',
        location: 'Jakarta',
        roomType:
          'Ruang Makan Berplafon Tinggi dengan Skylight, Dinding Glass Block & Planter Tropis',
      },
      {
        imageUrl: '/assets/portfolios/eko-priharseno/compressed_1797266606622_ac005f87.webp',
        projectName: 'Tropical Pergola Terrace',
        location: 'Jakarta',
        roomType:
          'Teras Semi-Outdoor Beratap Pergola Bilah Kayu, Lampu Rotan & Sofa Banquette Hijau Zaitun',
      },
      {
        imageUrl: '/assets/portfolios/eko-priharseno/compressed_1797266603234_1de06333.webp',
        projectName: 'Concrete Garden Courtyard',
        location: 'Jakarta',
        roomType:
          'Halaman Dalam Berdinding Beton dengan Balok Besi Hitam, Meja Kayu & Taman Kerikil',
      },
      {
        imageUrl: '/assets/portfolios/eko-priharseno/compressed_1797266605665_25848cf5.webp',
        projectName: 'Shaded Gravel Front Garden',
        location: 'Jakarta',
        roomType:
          'Taman Depan Beralas Batu Kerikil di Bawah Pohon Rindang Menghadap Fasad Kafe',
      },
    ],
  },
  {
    id: 'santi-alaysius',
    prefix: 'santi',
    name: 'Santi Alaysius',
    studio: 'Domisilium Studio',
    city: 'Jakarta & Bali',
    featuredOnHome: true,
    projectBudget: 'Rp 1 M – Rp 3,5 M+',
    designFee: 'Mulai Rp 700 rb / m²',
    feeNote: '10% – 12% RAB',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Mid-Century & Contemporary',
    styles: [
      'Mid-Century Tropis',
      'Terakota & Kayu Hangat',
      'Jendela Kisi & Pergola',
    ],
    specialty: 'Kafe, Bistro Modern & Lounge Komersial Hangat',
    bio: 'Kafe, bistro, dan lounge bergaya Mid-Century tropis yang menonjolkan palet terakota, panel kayu hangat, aksen dinding geometris, serta pintu lipat kaca dan jendela kisi kayu yang mengalirkan cahaya alami ke seluruh ruang.',
    linkedinUrl: 'https://www.linkedin.com/in/santi-alaysius-domisilium',
    instagramUrl: 'https://www.instagram.com/salaysius',
    avatar: '/assets/designers/santi-alaysius/santi-avatar.png',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/santi-alaysius/compressed_1797256553605_3672abff.webp',
        projectName: 'Main Coffee Bar & Counter',
        location: 'Jakarta & Bali',
        roomType:
          'Area Bar Kopi Melengkung dengan Ubin Terakota, Mesin Espresso & Lampu Gantung Bola Putih',
      },
      {
        imageUrl: '/assets/portfolios/santi-alaysius/compressed_1797256550130_90eb99ca.webp',
        projectName: 'Indoor Dining Area',
        location: 'Jakarta & Bali',
        roomType:
          'Area Makan Indoor dengan Sofa Banquette Terakota, Meja Bundar & Lukisan Bingkai',
      },
      {
        imageUrl: '/assets/portfolios/santi-alaysius/compressed_1797256551219_3667aa7e.webp',
        projectName: 'Sunlit Lounge & Reading Nook',
        location: 'Jakarta & Bali',
        roomType:
          'Sudut Baca dengan Rak Buku Kayu, Lampu Lantai Kuningan, Kursi Kulit & Kursi Boucle',
      },
      {
        imageUrl: '/assets/portfolios/santi-alaysius/compressed_1797256548903_0b6cf7e4.webp',
        projectName: 'Communal Table & Feature Wall',
        location: 'Jakarta & Bali',
        roomType:
          'Meja Kayu Panjang Komunal dengan Dinding Aksen Ubin Hijau & Kotak Kayu 3D',
      },
      {
        imageUrl: '/assets/portfolios/santi-alaysius/compressed_1797256552527_9736df31.webp',
        projectName: 'Tropical Courtyard Seating',
        location: 'Jakarta & Bali',
        roomType:
          'Area Duduk Semi-Outdoor dengan Atap Pergola Kayu, Dinding Roster Terakota & Tanaman Tropis',
      },
    ],
  },
  {
    id: 'denny-gondo',
    prefix: 'denny',
    name: 'Denny Gondo',
    studio: 'Studio Air Putih',
    city: 'Jakarta & Bali',
    featuredOnHome: true,
    projectBudget: 'Rp 1,2 M – Rp 4 M+',
    designFee: 'Mulai Rp 750 rb / m²',
    feeNote: '8% – 12% RAB',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Tropical Minimalist',
    styles: [
      'Tropical Minimalist',
      'Kayu Jati & Rotan Alami',
      'Bukaan Kaca ke Taman',
    ],
    specialty: 'Vila Tropis, Hunian Privat & Ruang Keluarga Terbuka',
    bio: 'Vila dan hunian bergaya Tropical Minimalist dengan bukaan pintu kaca tinggi ke taman hijau, memadukan furnitur kayu jati dan rotan, plafon dua lantai yang lapang, panel kayu vertikal, serta kamar mandi bernuansa spa berjendela lengkung.',
    linkedinUrl: 'https://www.linkedin.com/',
    instagramUrl: 'https://www.instagram.com/dennygondo',
    avatar: '/assets/designers/denny-gondo/denny-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/denny-gondo/compressed_1797264045857_360ae876.webp',
        projectName: 'Ruang Tamu Paviliun Terbuka',
        location: 'Jakarta & Bali',
        roomType:
          'Ruang Tamu Terbuka dengan Pintu Kaca Geser, Kursi Rotan & Taman Tropis',
      },
      {
        imageUrl: '/assets/portfolios/denny-gondo/compressed_1797264048497_d5284534.webp',
        projectName: 'Dapur & Ruang Makan Double-Height',
        location: 'Jakarta & Bali',
        roomType:
          'Ruang Makan & Dapur Double-Height dengan Plafon Kayu & Balkon Mezanin',
      },
      {
        imageUrl: '/assets/portfolios/denny-gondo/compressed_1797264047458_4897dc73.webp',
        projectName: 'Sudut Santai & Galeri Seni',
        location: 'Jakarta & Bali',
        roomType:
          'Sudut Santai dengan Sofa Kulit Cokelat, Ambalan Keramik & Lukisan Abstrak',
      },
      {
        imageUrl: '/assets/portfolios/denny-gondo/compressed_1797264046661_6dbf0cc1.webp',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta & Bali',
        roomType:
          'Kamar Tidur dengan Headboard Kisi Kayu Vertikal, Lampu Rotan & Seprai Terakota',
      },
      {
        imageUrl: '/assets/portfolios/denny-gondo/compressed_1797264045055_33155fde.webp',
        projectName: 'Kamar Mandi Spa Tropis',
        location: 'Jakarta & Bali',
        roomType:
          'Kamar Mandi dengan Jendela Arch Besar, Bathtub Batu Alam & Cermin Rotan Bundar',
      },
    ],
  },
  {
    id: 'revano-satria',
    prefix: 'revano',
    name: 'Revano Satria',
    studio: 'RSI Group (Revastudio)',
    city: 'Jakarta & Semarang',
    featuredOnHome: false,
    projectBudget: 'Rp 1,5 M – Rp 5 M+',
    designFee: 'Mulai Rp 800 rb / m²',
    feeNote: '10% – 15% RAB',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Tropical Minimalist',
    styles: [
      'Arsitektur Resor Tropis',
      'Sunken Lounge & Kolam Refleksi',
      'Plafon Kayu & Batu Alam',
    ],
    specialty: 'Vila Resor Tropis, Paviliun Terbuka & Hunian Kolam',
    bio: 'Vila resor bergaya Tropical Minimalist dengan konsep paviliun terbuka tanpa sekat, menampilkan plafon bilah kayu hangat, kolom batu alam, sunken lounge di tepi kolam refleksi, serta kamar tidur yang terbuka ke panorama hijau.',
    linkedinUrl: 'https://www.linkedin.com/in/revano-satria-a6829b17',
    instagramUrl: 'https://www.instagram.com/revanosatria',
    avatar: '/assets/designers/revano-satria/revano-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/revano-satria/compressed_1797264977632_beed89aa.webp',
        projectName: 'Lobi Utama & Kolam Refleksi',
        location: 'Jakarta & Semarang',
        roomType:
          'Lobi Terbuka Berplafon Bilah Kayu dengan Meja Resepsionis Batu & Kolam Refleksi',
      },
      {
        imageUrl: '/assets/portfolios/revano-satria/compressed_1797264978577_746cde6b.webp',
        projectName: 'Sunken Courtyard Lounge',
        location: 'Jakarta & Semarang',
        roomType:
          'Sunken Lounge dengan Sofa Krem, Meja Batu Gelap, Partisi Kisi Kayu & Kolam Refleksi',
      },
      {
        imageUrl: '/assets/portfolios/revano-satria/compressed_1797264979489_8c9b3005.webp',
        projectName: 'Paviliun Restoran Tropis',
        location: 'Jakarta & Semarang',
        roomType:
          'Paviliun Restoran Terbuka dengan Meja Kayu, Kursi Anyaman Rotan & Meja Bar Batu',
      },
      {
        imageUrl: '/assets/portfolios/revano-satria/compressed_1797264980375_b37b4605.webp',
        projectName: 'Wellness Spa & Water Courtyard',
        location: 'Jakarta & Semarang',
        roomType:
          'Halaman Spa Terbuka dengan Kolam Batu Gelap, Kursi Santai & Gerbang Lengkung Batu Alam',
      },
      {
        imageUrl: '/assets/portfolios/revano-satria/compressed_1797264981281_a86a3422.webp',
        projectName: 'Sanctuary Resort Suite',
        location: 'Jakarta & Semarang',
        roomType:
          'Kamar Tidur Suite dengan Dinding Bilah Kayu, Beton Ekspos & Balkon Tropis',
      },
    ],
  },
  {
    id: 'vivianne-faye',
    prefix: 'vivianne',
    name: 'Vivianne Faye',
    studio: 'Vivianne Faye Interiors',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 1,5 M – Rp 5 M+',
    designFee: 'Mulai Rp 850 rb / m²',
    feeNote: '10% – 15% RAB',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Neo-Classic',
    styles: [
      'Neo-Classic Lembut',
      'Molding Krem & Parket Kayu',
      'Marmer & Aksen Kuningan',
    ],
    specialty: 'Hunian Neo-Klasik Modern, Apartemen Mewah & Residensial',
    bio: 'Hunian bergaya Neo-Classic modern bernuansa krem hangat yang memadukan profil dinding molding halus, lantai parket herringbone, kabinet kayu walnut, marmer alami, serta lampu gantung kuningan dalam pencahayaan alami yang terang.',
    linkedinUrl: 'https://www.linkedin.com/',
    instagramUrl: 'https://www.instagram.com/viviannefaye',
    avatar: '/assets/designers/vivianne-faye/vivian-avatar.webp',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/vivianne-faye/126466_14d3f12d.jpg',
        projectName: 'Ruang Tamu & Salon Utama',
        location: 'Jakarta',
        roomType:
          'Ruang Tamu Neo-Classic dengan Sofa L Krem, Kursi Bouclé, Meja Samping Kuningan & Lampu Bola Kaca Susu',
      },
      {
        imageUrl: '/assets/portfolios/vivianne-faye/126463_d5a7735f.jpg',
        projectName: 'Dapur Terbuka & Kitchen Island',
        location: 'Jakarta',
        roomType:
          'Dapur dengan Kitchen Island Kayu Walnut Beralur, Kursi Bar Bouclé, Backsplash Marmer & Lampu Kuningan',
      },
      {
        imageUrl: '/assets/portfolios/vivianne-faye/126464_223d22f7.jpg',
        projectName: 'Ruang Makan Formal & Vitrin',
        location: 'Jakarta',
        roomType:
          'Meja Makan Marmer Berkaki Silinder Beralur dengan 6 Kursi Krem & Dua Lemari Vitrin Menyala',
      },
      {
        imageUrl: '/assets/portfolios/vivianne-faye/126465_da5c07c0.jpg',
        projectName: 'Kamar Tidur Utama Simetris',
        location: 'Jakarta',
        roomType:
          'Kamar Tidur Utama Simetris dengan Panel Kayu Walnut, Lampu Dinding Vertikal & Lampu Gantung Kristal',
      },
      {
        imageUrl: '/assets/portfolios/vivianne-faye/126467_f15d514f.jpg',
        projectName: 'Kamar Mandi Utama Marmer',
        location: 'Jakarta',
        roomType:
          'Kamar Mandi Marmer dengan Bathtub Freestanding, Wastafel Ganda Kayu Beralur & Cermin Lengkung Kuningan',
      },
    ],
  },
  {
    id: 'shirley-gouw',
    prefix: 'shirley',
    name: 'Shirley Gouw',
    studio: 'Shirley Gouw Interior',
    city: 'Jakarta',
    featuredOnHome: true,
    projectBudget: 'Rp 1,5 M – Rp 5 M+',
    designFee: 'Mulai Rp 850 rb / m²',
    feeNote: '10% – 15% RAB',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Neo-Classic',
    styles: [
      'Neo-Classic Elegan',
      'Aksen Perunggu & Plafon Emas',
      'Palet Netral Hangat',
    ],
    specialty: 'Hunian Neo-Klasik Mewah, Ruang Tamu Formal & Residensial',
    bio: 'Hunian bergaya Neo-Classic mewah yang menonjolkan detail garis logam perunggu pada dinding krem, plafon coffered bernuansa emas, cermin dinding berukuran besar, serta perpaduan furnitur kayu gelap dan kain taupe yang tenang.',
    linkedinUrl: 'https://www.linkedin.com/',
    instagramUrl: 'https://www.instagram.com/shirleygouw_interior',
    avatar: '/assets/designers/shirley-gouw/shirley-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-1.jpg',
        projectName: 'Foyer & Area Masuk Utama',
        location: 'Jakarta Selatan',
        roomType: 'Formal Salon',
      },
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-2.jpg',
        projectName: 'Galeri Transisi & Sudut Duduk',
        location: 'Jakarta Pusat',
        roomType: 'Living Room',
      },
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-3.jpg',
        projectName: 'Sudut Teh & Koleksi Seni',
        location: 'Jakarta Selatan',
        roomType: 'Formal Dining',
      },
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-4.jpg',
        projectName: 'Ruang Tamu & Keluarga Utama',
        location: 'Jakarta Selatan',
        roomType: 'Master Bedroom',
      },
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-5.jpg',
        projectName: 'Ruang Makan Formal',
        location: 'Jakarta Selatan',
        roomType: 'Dressing Room',
      },
      {
        imageUrl: '/assets/portfolios/shirley-gouw/shirley-6.jpg',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta Selatan',
        roomType: 'Private Lounge',
      },
    ],
  },
  {
    id: 'nadia-clarissa',
    prefix: 'nadia',
    name: 'Nadia Clarissa',
    studio: 'Studio Smol',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 250 Jt – Rp 1 M+',
    designFee: 'Mulai Rp 350 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 400 Jt – Rp 1,5 M',
    styleCategory: 'Japandi',
    styles: ['Japandi Minimalis', 'Warna Netral', 'Kayu Alami'],
    specialty: 'Rumah Tinggal, Apartemen & Hunian Berukuran Kecil',
    bio: 'Nadia Clarissa menghadirkan interior yang hangat melalui perpaduan kayu alami, warna lembut, dan furnitur sederhana. Penataan ruangnya memperhatikan kebiasaan penghuni agar setiap sudut rumah dapat dimanfaatkan dengan baik.',
    linkedinUrl: 'https://www.linkedin.com/in/nadia-clarissa-a45808112',
    instagramUrl: 'https://www.instagram.com/studiosmol_',
    avatar:
      '/assets/designers/nadia-clarissa/SnapInsta.to_488539993_679229231458691_7015940901755367331_n_358b2e43.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/RF-res-1_945ae976.jpeg',
        projectName: 'Ruang Keluarga & Panel TV Kayu',
        location: 'Jakarta',
        roomType: 'Living & Dining Room',
      },
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/RF-Res-2_baffe418.jpeg',
        projectName: 'Area Makan & Ruang Santai Terbuka',
        location: 'Jakarta',
        roomType: 'Dining & Living Area',
      },
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/RF-Res-3_eae8d76f.jpeg',
        projectName: 'Pantry & Dapur Kering Minimalis',
        location: 'Jakarta',
        roomType: 'Dry Kitchen & Pantry',
      },
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/RF-Res-4_649ff699.jpeg',
        projectName: 'Ruang Keluarga Bawah Tangga',
        location: 'Jakarta',
        roomType: 'Living Room & Staircase',
      },
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/DSC06612-HDR_copy_dacc39ae.jpg',
        projectName: 'Kamar Tidur Utama Japandi',
        location: 'Jakarta',
        roomType: 'Master Bedroom',
      },
      {
        imageUrl: '/assets/portfolios/nadia-clarissa/DSC06855-HDR_d1eedf7d.jpg',
        projectName: 'Meja Rias & Sudut Kamar Utama',
        location: 'Jakarta',
        roomType: 'Vanity & Bedroom Corner',
      },
    ],
  },
  {
    id: 'kelvin-thengono',
    prefix: 'kelvin',
    name: 'Kelvin Thengono',
    studio: 'K-Thengono Design Studio',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 750 Jt – Rp 3 M+',
    designFee: 'Mulai Rp 650 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Japandi',
    styles: ['Japandi Tropis', 'Material Alami', 'Ruang Terbuka'],
    specialty: 'Rumah Tinggal, Vila & Arsitektur Hunian',
    bio: 'Kelvin Thengono memadukan material alami dengan tata ruang terbuka. Penggunaan kayu, batu, dan jendela berukuran besar membuat interior terasa sejuk serta menyatu dengan lingkungan sekitar.',
    linkedinUrl: 'https://www.linkedin.com/in/kelvin-thengono-2472a381',
    instagramUrl: 'https://www.instagram.com/kthengono',
    avatar:
      '/assets/designers/kelvin-thengono/SnapInsta.to_472180169_3847114955617883_4571636235661851142_n_db19d808.jpg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/kelvin-thengono/file_0000000097b492119e8815e13ecbf48a_1d0bcd40.png',
        projectName: 'Ruang Keluarga & Taman Dalam',
        location: 'Jakarta',
        roomType: 'Living Room & Courtyard',
      },
      {
        imageUrl:
          '/assets/portfolios/kelvin-thengono/file_00000000ed4c9211af922835becc6767_90282f74.png',
        projectName: 'Ruang Makan & Dapur Terbuka',
        location: 'Jakarta',
        roomType: 'Dining & Open Kitchen',
      },
      {
        imageUrl:
          '/assets/portfolios/kelvin-thengono/file_000000004c309211a7bb3d06f41a55bc_849f8e50.png',
        projectName: 'Inner Courtyard & Tangga Skylight',
        location: 'Jakarta',
        roomType: 'Inner Courtyard & Atrium',
      },
      {
        imageUrl:
          '/assets/portfolios/kelvin-thengono/file_00000000ae249211957d89b67c4c71eb_484e93c3.png',
        projectName: 'Ruang Kerja Mezanin & Sudut Baca',
        location: 'Jakarta',
        roomType: 'Mezzanine Study & Lounge',
      },
      {
        imageUrl:
          '/assets/portfolios/kelvin-thengono/file_0000000040049211bdc269d7dba9602c_f060dd8b.png',
        projectName: 'Kamar Mandi Utama Bernuansa Spa',
        location: 'Jakarta',
        roomType: 'Master Bathroom & Garden',
      },
    ],
  },
  {
    id: 'adianto-salim',
    prefix: 'adianto',
    name: 'Adianto Salim',
    studio: 'Insignio Studio',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 400 Jt – Rp 1,5 M+',
    designFee: 'Mulai Rp 450 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 400 Jt – Rp 1,5 M',
    styleCategory: 'Japandi',
    styles: ['Japandi Modern', 'Kayu Terang', 'Furnitur Minimalis'],
    specialty: 'Rumah Tinggal, Apartemen & Interior Dapur',
    bio: 'Adianto Salim memadukan kesederhanaan desain Jepang dengan kehangatan gaya Skandinavia. Warna netral, tekstur kayu, dan tempat penyimpanan yang tertata membuat rumah terasa rapi, nyaman, dan lapang.',
    linkedinUrl:
      'https://www.linkedin.com/search/results/all/?keywords=adianto%20salim%20insignio',
    instagramUrl: 'https://www.instagram.com/insigniostudio',
    avatar:
      '/assets/designers/adianto-salim/903005803_18656659852007643_1082098655458356811_n_5996a410.jpg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_00000000492c921198e76b8ff37c7467_4b3b060b.png',
        projectName: 'Ruang Keluarga & Area Makan Terbuka',
        location: 'Jakarta',
        roomType: 'Open-Plan Living & Dining',
      },
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_00000000a15c9211adef6e62ca8d1bba_9388e969.png',
        projectName: 'Dapur & Island Melengkung Japandi',
        location: 'Jakarta',
        roomType: 'Kitchen & Breakfast Island',
      },
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_000000003f6c9211bac871e302fe1c89_81ddfac4.png',
        projectName: 'Ruang Makan & Bukaan Taman',
        location: 'Jakarta',
        roomType: 'Dining Room & Garden View',
      },
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_00000000daa4920889630e1266dfa3d7_626f36d2.png',
        projectName: 'Kamar Tidur Utama Japandi',
        location: 'Jakarta',
        roomType: 'Master Bedroom',
      },
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_000000003754921199ead23c49ad6027_c2c2e4bf.png',
        projectName: 'Ruang Kerja & Sudut Baca Kayu Terang',
        location: 'Jakarta',
        roomType: 'Home Office & Reading Nook',
      },
      {
        imageUrl:
          '/assets/portfolios/adianto-salim/file_0000000028749211b5330e2e0ad9931c_2a58ec3f.png',
        projectName: 'Kamar Mandi Minimalis Kayu Terang',
        location: 'Jakarta',
        roomType: 'Minimalist Bathroom',
      },
    ],
  },
  {
    id: 'glenn-hajadi',
    prefix: 'glenn',
    name: 'Glenn Hajadi',
    studio: 'High Street Studio',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 750 Jt – Rp 3,5 M+',
    designFee: 'Mulai Rp 650 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Industrial Modern',
    styles: ['Industrial Modern', 'Aksen Logam', 'Pencahayaan Hangat'],
    specialty: 'Kafe, Restoran, Perkantoran & Ruang Komersial',
    bio: 'Glenn Hajadi memadukan besi, kayu, dan furnitur kulit dalam interior bergaya industrial. Pemilihan lampu, warna, dan dekorasi disesuaikan dengan konsep bisnis untuk menciptakan suasana yang khas bagi pengunjung.',
    linkedinUrl: 'https://www.linkedin.com/in/glenn-hajadi-05249964/',
    instagramUrl: 'https://www.instagram.com/highstreetstudio.jkt/',
    avatar:
      '/assets/designers/glenn-hajadi/file_000000002d249207ab0d7039e4a1038e_44aaf322.png',
    portfolioProjects: [
      {
        imageUrl: '/assets/portfolios/glenn-hajadi/Hide-and-Seek-129666-4x3_01dab82f.webp',
        projectName: 'Main Bar & Counter Industrial',
        location: 'Jakarta',
        roomType: 'Bar & Lounge Counter',
      },
      {
        imageUrl: '/assets/portfolios/glenn-hajadi/Hide-and-Seek-129668-4x3_f4f8cef4.webp',
        projectName: 'Instalasi Seni Logam & Detail Bar',
        location: 'Jakarta',
        roomType: 'Feature Wall & Bar Detail',
      },
      {
        imageUrl: '/assets/portfolios/glenn-hajadi/Hide-and-Seek-129667-4x3_0081dacf.webp',
        projectName: 'Lounge Sofa Kulit & Jendela Baja',
        location: 'Jakarta',
        roomType: 'Industrial Lounge Area',
      },
      {
        imageUrl: '/assets/portfolios/glenn-hajadi/Hide-and-Seek-129669-4x3_e2bee43b.webp',
        projectName: 'Area Makan Booth Kulit & Mural Industrial',
        location: 'Jakarta',
        roomType: 'Main Dining Area',
      },
      {
        imageUrl: '/assets/portfolios/glenn-hajadi/Hide-and-Seek-129670-4x3_eafe46ff.webp',
        projectName: 'Ruang VIP & Meja Biliar Privat',
        location: 'Jakarta',
        roomType: 'VIP Private Dining & Lounge',
      },
    ],
  },
  {
    id: 'yanuar-pratama-firdaus',
    prefix: 'yanuar',
    name: 'Yanuar Pratama Firdaus',
    studio: 'Aaksen Responsible Aarchitecture',
    city: 'Bandung',
    featuredOnHome: false,
    projectBudget: 'Rp 350 Jt – Rp 1,5 M+',
    designFee: 'Mulai Rp 400 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 400 Jt – Rp 1,5 M',
    styleCategory: 'Industrial Modern',
    styles: ['Industrial Natural', 'Bata Ekspos', 'Beton & Baja'],
    specialty: 'Rumah Tinggal, Kafe & Renovasi Bangunan',
    bio: 'Yanuar Pratama Firdaus menonjolkan tekstur asli bata, beton, dan baja dalam desainnya. Jendela lebar dan tata ruang terbuka membantu menghadirkan suasana industrial yang tetap nyaman untuk aktivitas sehari-hari.',
    linkedinUrl:
      'https://www.linkedin.com/in/yanuar-pratama-firdaus-iai-22445941/',
    instagramUrl: 'https://www.instagram.com/aaksenstudio/',
    avatar:
      '/assets/designers/yanuar-pratama-firdaus/file_000000005e449211903cd17129af6ef2_e915da49.png',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_000000007e2092118deb3c42c8e57b81_45a0f139.png',
        projectName: 'Ruang Tamu & Area Terbuka Industrial',
        location: 'Bandung',
        roomType: 'Open-Plan Living Area',
      },
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_000000008d149211b7d2b58feedf8298_6b200eb2.png',
        projectName: 'Ruang Makan & Dapur Terbuka',
        location: 'Bandung',
        roomType: 'Dining & Open Kitchen',
      },
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_00000000a438921186eb4224047dac74_eef39018.png',
        projectName: 'Tangga Baja & Dinding Bata Ekspos',
        location: 'Bandung',
        roomType: 'Steel Staircase & Exposed Brick',
      },
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_000000003d04921195ccab0bf7645693_bc76809c.png',
        projectName: 'Kamar Tidur Utama Industrial Natural',
        location: 'Bandung',
        roomType: 'Master Bedroom',
      },
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_00000000731892118510d29d7e186bb4_d03147fe.png',
        projectName: 'Ruang Kerja Mezzanine',
        location: 'Bandung',
        roomType: 'Mezzanine Workspace',
      },
      {
        imageUrl:
          '/assets/portfolios/yanuar-pratama-firdaus/file_000000009f249211963a6e253e1a1e09_c6469b56.png',
        projectName: 'Kamar Mandi Beton Natural',
        location: 'Bandung',
        roomType: 'Concrete Bathroom',
      },
    ],
  },
  {
    id: 'rafael-arsono',
    prefix: 'rafael',
    name: 'Rafael Arsono',
    studio: 'Rafael Miranti Architects',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 500 Jt – Rp 2,5 M+',
    designFee: 'Mulai Rp 550 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 750 Jt – Rp 3 M',
    styleCategory: 'Industrial Modern',
    styles: ['Industrial Tropis', 'Beton Ekspos', 'Tanaman Hijau'],
    specialty: 'Rumah Tinggal, Kafe, Restoran & Ruang Komersial',
    bio: 'Rafael Arsono memadukan karakter tegas beton dan besi dengan kehangatan kayu serta tanaman hijau. Cahaya alami dan keterhubungan antara ruang dalam dan luar membuat suasana terasa lebih segar dan terbuka.',
    linkedinUrl: 'https://www.linkedin.com/in/rafael-arsono-3139499b/',
    instagramUrl: 'https://www.instagram.com/rafaelmirantiarchitects/',
    avatar: '/assets/designers/rafael-arsono/rafael-arsono_1e8f6d43.jpeg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/rafael-arsono/Design-Anthology-2020-10-Jakarta-Hunter-_-Grower_11_65b940df.jpg',
        projectName: 'Ruang Kafe Terbuka & Partisi Rak Tanaman',
        location: 'Jakarta',
        roomType: 'Open Café & Plant Partition',
      },
      {
        imageUrl:
          '/assets/portfolios/rafael-arsono/Design-Anthology-2020-10-Jakarta-Hunter-_-Grower_10_44844a5a.jpg',
        projectName: 'Area Teras Semi-Outdoor Tropis',
        location: 'Jakarta',
        roomType: 'Semi-Outdoor Terrace',
      },
      {
        imageUrl: '/assets/portfolios/rafael-arsono/image-asset_865231c2.jpeg',
        projectName: 'Area Makan Utama Kafe Industrial',
        location: 'Jakarta',
        roomType: 'Main Café Dining Area',
      },
      {
        imageUrl:
          '/assets/portfolios/rafael-arsono/Design-Anthology-2020-10-Jakarta-Hunter-_-Grower_02_c189b742.jpg',
        projectName: 'Area Bar Kopi & Rak Pajangan Kayu',
        location: 'Jakarta',
        roomType: 'Coffee Bar & Wood Display',
      },
      {
        imageUrl:
          '/assets/portfolios/rafael-arsono/Design-Anthology-2020-10-Jakarta-Hunter-_-Grower_09_c7c47e51.jpg',
        projectName: 'Sudut Galeri Tanaman & Kolom Beton',
        location: 'Jakarta',
        roomType: 'Plant Gallery & Concrete Column',
      },
      {
        imageUrl: '/assets/portfolios/rafael-arsono/image-asset__1__35f3dc9d.jpeg',
        projectName: 'Sudut Duduk Kafe & Pencahayaan Alami',
        location: 'Jakarta',
        roomType: 'Sunlit Café Seating Corner',
      },
    ],
  },
  {
    id: 'kezia-karin',
    prefix: 'kezia',
    name: 'Kezia Karin',
    studio: 'KEZIA KARIN Studio',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 2 M – Rp 6 M+',
    designFee: 'Mulai Rp 1 jt / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Modern Luxury',
    styles: ['Kemewahan Artistik', 'Marmer & Logam', 'Furnitur Eksklusif'],
    specialty: 'Hunian Mewah, Apartemen, Hotel & Restoran',
    bio: 'Kezia Karin menghadirkan kemewahan modern melalui perpaduan marmer, detail logam, dan furnitur yang dirancang khusus. Karya seni serta pencahayaan dekoratif menjadi bagian penting dalam membentuk karakter setiap ruangan.',
    linkedinUrl: 'https://www.linkedin.com/in/kezia-karin-b71b3428/',
    instagramUrl: 'https://www.instagram.com/keziakarin.studio/',
    avatar:
      '/assets/designers/kezia-karin/From_the_archive_of__herworldindonesia_..._Should_I_wear_more_red_f5a68eaf.jpg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/kezia-karin/file_0000000018409211a20ac40a0794698d_8aee55b2.webp',
        projectName: 'Grand Lobby & Area Resepsi Mewah',
        location: 'Jakarta',
        roomType: 'Grand Lobby & Reception',
      },
      {
        imageUrl:
          '/assets/portfolios/kezia-karin/file_000000006d24921198b0ba775a781780_b0b2f4d3.webp',
        projectName: 'Area Lounge Utama & Bar Marmer Geometris',
        location: 'Jakarta',
        roomType: 'Main Lounge & Marble Bar',
      },
      {
        imageUrl: '/assets/portfolios/kezia-karin/Archterior-01-4x3_7f18f991.webp',
        projectName: 'Counter Bar Marmer & Panel Perforasi',
        location: 'Jakarta',
        roomType: 'Marble Bar Counter',
      },
      {
        imageUrl:
          '/assets/portfolios/kezia-karin/file_00000000efdc9211ba71926e758bce82_c36ec5fd.webp',
        projectName: 'Ruang Duduk Simetris & Jendela Tinggi',
        location: 'Jakarta',
        roomType: 'Symmetric Lounge Area',
      },
      {
        imageUrl:
          '/assets/portfolios/kezia-karin/file_000000001a08921199c1cff9971ffb5d_add4f1c3.webp',
        projectName: 'Sky Lounge & Furnitur Beludru Zamrud',
        location: 'Jakarta',
        roomType: 'Sky Lounge & Emerald Seating',
      },
    ],
  },
  {
    id: 'randy-halim',
    prefix: 'randy',
    name: 'Randy Halim',
    studio: 'Rand Hal Interior Design',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 1,5 M – Rp 5 M+',
    designFee: 'Mulai Rp 850 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Modern Luxury',
    styles: ['Modern Luxury', 'Furnitur Artistik', 'Warna Hangat'],
    specialty: 'Rumah Mewah, Apartemen & Ruang Komersial',
    bio: 'Randy Halim menggabungkan furnitur modern, material marmer, dan koleksi karya seni dalam desain interiornya. Pemilihan warna, pencahayaan, dan dekorasi disesuaikan dengan selera penghuni sehingga setiap ruangan memiliki karakter tersendiri.',
    linkedinUrl:
      'https://www.linkedin.com/search/results/people/?keywords=Randy%20Halim%20Rand%20Hal',
    instagramUrl: 'https://www.instagram.com/randhal.id/',
    avatar:
      '/assets/designers/randy-halim/SnapInsta.to_483023868_2402496153435969_8528983912841290385_n_907ff1f8.jpg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_0000000045fc9211a566f1fed5ffd5ed_58568aee.png',
        projectName: 'Ruang Tamu Double-Height & Galeri Seni',
        location: 'Jakarta',
        roomType: 'Double-Height Living Room',
      },
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_00000000c85c92119d8072c22adb003f_bf9a38c3.png',
        projectName: 'Ruang Makan & Dapur Marmer Artistik',
        location: 'Jakarta',
        roomType: 'Dining & Marble Kitchen',
      },
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_0000000002789211a4b4b137b8c99c70_d4384120.png',
        projectName: 'Area Bar & Lounge Artistik',
        location: 'Jakarta',
        roomType: 'Artistic Bar & Lounge',
      },
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_000000006a889211bfbddc31c6ca5209_e5e663e3.png',
        projectName: 'Ruang Keluarga & Rak Pajangan Kayu',
        location: 'Jakarta',
        roomType: 'Family Room & Display Wall',
      },
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_00000000e184921180f96badd230ddb5_704ebba7.png',
        projectName: 'Kamar Tidur Utama & Walk-in Closet Mewah',
        location: 'Jakarta',
        roomType: 'Master Bedroom & Walk-in Closet',
      },
      {
        imageUrl:
          '/assets/portfolios/randy-halim/file_000000006c5c9211b8efccaa70d7c7b0_b9755409.png',
        projectName: 'Ruang Tamu Utama & Tangga Marmer',
        location: 'Jakarta',
        roomType: 'Main Living & Marble Staircase',
      },
    ],
  },
  {
    id: 'helen-agustine',
    prefix: 'helen',
    name: 'Helen Agustine',
    studio: 'Helen Agustine Studio',
    city: 'Jakarta',
    featuredOnHome: false,
    projectBudget: 'Rp 1 M – Rp 3,5 M+',
    designFee: 'Mulai Rp 750 rb / m²',
    feeNote: 'Simulasi anggaran Archterior',
    budgetFilter: 'Rp 1 M – Rp 5 M+',
    styleCategory: 'Modern Luxury',
    styles: ['Kemewahan Kontemporer', 'Warna Netral', 'Bentuk Melengkung'],
    specialty: 'Rumah Tinggal, Hotel Butik, Restoran & Ruang Komersial',
    bio: 'Helen Agustine menghadirkan interior modern yang elegan melalui warna netral, tekstur alami, dan bentuk melengkung. Detail seperti tangga spiral, partisi kaca, dan pencahayaan tersembunyi memberikan kesan mewah tanpa terasa berlebihan.',
    linkedinUrl: 'https://www.linkedin.com/in/helen-agustine-a7b367b8/',
    instagramUrl: 'https://www.instagram.com/helenagustine.studio/',
    avatar: '/assets/designers/helen-agustine/1798460144242_fa10f4fb.jpg',
    portfolioProjects: [
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_00000000b5b092119787d43b1a74ba18_5670407c.png',
        projectName: 'Tangga Spiral Putih & Partisi Kaca',
        location: 'Jakarta',
        roomType: 'Spiral Staircase & Glass Partition',
      },
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_000000006de8921196b755bc60f4f2ce_737a983e.png',
        projectName: 'Ruang Makan, Dapur Terazzo & Ruang Keluarga',
        location: 'Jakarta',
        roomType: 'Open-Plan Dining, Kitchen & Living',
      },
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_000000007cdc9211a663c584f650c65b_4cad2df4.png',
        projectName: 'Detail Tangga Spiral & Pencahayaan Tersembunyi',
        location: 'Jakarta',
        roomType: 'Spiral Staircase Detail',
      },
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_00000000c5509208b3ba54403815542a_9aa7721b.png',
        projectName: 'Area Makan Terbuka & Sudut Tangga Spiral',
        location: 'Jakarta',
        roomType: 'Dining Area & Spiral Stair',
      },
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_0000000049149211b1112ad92853efd2_c98d9e1c.png',
        projectName: 'Area Wastafel Kontemporer & Kaca Fluted',
        location: 'Jakarta',
        roomType: 'Contemporary Vanity & Fluted Glass',
      },
      {
        imageUrl:
          '/assets/portfolios/helen-agustine/file_000000002fbc92118737b4a551203061_6bf8efee.png',
        projectName: 'Kamar Mandi Modern Terazzo & Ubin Vertikal',
        location: 'Jakarta',
        roomType: 'Modern Terrazzo Bathroom',
      },
    ],
  },
];

const DEFAULT_UNCONFIRMED_CONSULTATION: DesignerConsultation = {
  durationMinutes: 60,
  online: { priceIdr: null, status: 'on_request' },
  inStudio: { priceIdr: null, status: 'on_request' },
};

const DESIGNER_CONSULTATION_BY_ID: Record<string, DesignerConsultation> = {
  'shirley-gouw': {
    durationMinutes: 60,
    online: { priceIdr: 1500000, status: 'simulation' },
    inStudio: { priceIdr: 1750000, status: 'simulation' },
  },
  'roland-adam': {
    durationMinutes: 60,
    online: { priceIdr: 750000, status: 'simulation' },
    inStudio: { priceIdr: 1000000, status: 'simulation' },
  },
  'vivianne-faye': {
    durationMinutes: 60,
    online: { priceIdr: 1500000, status: 'simulation' },
    inStudio: { priceIdr: 1750000, status: 'simulation' },
  },
  'denny-gondo': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'eko-priharseno': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'revano-satria': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'agatha-carolina': {
    durationMinutes: 60,
    online: { priceIdr: 500000, status: 'simulation' },
    inStudio: { priceIdr: 750000, status: 'simulation' },
  },
  'alvin-tjitrowirjo': {
    durationMinutes: 60,
    online: { priceIdr: 750000, status: 'simulation' },
    inStudio: { priceIdr: 1000000, status: 'simulation' },
  },
  'santi-alaysius': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'nadia-clarissa': {
    durationMinutes: 60,
    online: { priceIdr: 500000, status: 'simulation' },
    inStudio: { priceIdr: 750000, status: 'simulation' },
  },
  'kelvin-thengono': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'adianto-salim': {
    durationMinutes: 60,
    online: { priceIdr: 500000, status: 'simulation' },
    inStudio: { priceIdr: 750000, status: 'simulation' },
  },
  'glenn-hajadi': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
  'yanuar-pratama-firdaus': {
    durationMinutes: 60,
    online: { priceIdr: 500000, status: 'simulation' },
    inStudio: { priceIdr: 750000, status: 'simulation' },
  },
  'rafael-arsono': {
    durationMinutes: 60,
    online: { priceIdr: 750000, status: 'simulation' },
    inStudio: { priceIdr: 1000000, status: 'simulation' },
  },
  'kezia-karin': {
    durationMinutes: 60,
    online: { priceIdr: 1500000, status: 'simulation' },
    inStudio: { priceIdr: 1750000, status: 'simulation' },
  },
  'randy-halim': {
    durationMinutes: 60,
    online: { priceIdr: 1500000, status: 'simulation' },
    inStudio: { priceIdr: 1750000, status: 'simulation' },
  },
  'helen-agustine': {
    durationMinutes: 60,
    online: { priceIdr: 1000000, status: 'simulation' },
    inStudio: { priceIdr: 1250000, status: 'simulation' },
  },
};

export const DESIGNERS: Designer[] = RAW_DESIGNERS.map((designer) => ({
  ...designer,
  portfolioImages: designer.portfolioProjects.map((p) => p.imageUrl),
  consultation:
    DESIGNER_CONSULTATION_BY_ID[designer.id] ??
    DEFAULT_UNCONFIRMED_CONSULTATION,
}));

export function getDesignerInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return 'AR';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const MATCHMAKING_STEPS: MatchmakingStep[] = [
  {
    number: '01',
    title: 'Pilih Gaya & Bandingkan Desainer',
    description:
      'Jelajahi 6 gaya desain utama di Archterior dan lihat portofolio 18 desainer pilihan kami. Masukkan favorit Anda ke fitur Bandingkan untuk melihat kecocokan gaya dan perkiraan biayanya sejak awal.',
    image: '/assets/interiors/Code_Generated_Image_70235243.png',
    imageAlt:
      'Ilustrasi pasangan duduk di sofa krem melihat contoh material dan laptop di atas meja kopi',
  },
  {
    number: '02',
    title: 'Kirim Kebutuhan & Anggaran',
    description:
      'Isi formulir singkat berisi jenis properti, lokasi, perkiraan luas, gaya yang disukai, dan kisaran anggaran Anda. Tim Archterior akan merapikan data ini sebagai acuan pencarian.',
    image: '/assets/interiors/Code_Generated_Image__1__ad965d3d.png',
    imageAlt:
      'Ilustrasi klien memegang papan catatan berdiri meninjau sketsa ukuran dan tata letak ruang tamu',
  },
  {
    number: '03',
    title: 'Rekomendasi Desainer yang Sesuai',
    description:
      'Anda tidak perlu lagi menghubungi banyak studio satu per satu. Kami memilihkan 2 sampai 3 desainer terbaik yang paling cocok dengan jenis ruang, selera desain, jadwal, dan anggaran Anda.',
    image: '/assets/interiors/Code_Generated_Image__2__5f6ad2fb.png',
    imageAlt:
      'Ilustrasi tim meninjau pilihan papan referensi dan contoh material di atas meja travertine',
  },
  {
    number: '04',
    title: 'Konsultasi Awal',
    description:
      'Kami jadwalkan obrolan awal bersama desainer pilihan secara online maupun tatap muka. Anda bisa berdiskusi langsung untuk menilai kecocokan komunikasi dan cara kerja studio tanpa tekanan.',
    image: '/assets/interiors/Code_Generated_Image__3__d5c2df01.png',
    imageAlt:
      'Ilustrasi klien dan desainer interior berdiskusi santai di meja kayu bulat bersama buku portofolio',
  },
  {
    number: '05',
    title: 'Kesepakatan yang Jelas & Terbuka',
    description:
      'Setelah menemukan desainer yang cocok, Anda bisa langsung melanjutkan survei lokasi, penawaran resmi, dan kontrak kerja bersama studio pilihan. Seluruh rincian biaya disampaikan secara terbuka sejak awal.',
    image: '/assets/interiors/Code_Generated_Image__4__207a6f00.png',
    imageAlt:
      'Ilustrasi klien dan desainer interior berjabat tangan sepakat di depan sketsa ruang makan',
  },
];

export const CURATION_PILLARS: CurationPillar[] = [
  {
    code: '01',
    title: 'Rekam Jejak Terbangun',
    description:
      'Setiap desainer interior dalam direktori Archterior dipilih berdasarkan portofolio proyek nyata, bukan sekadar konsep visual, dengan standar eksekusi detail yang telah teruji di proyek residensial, komersial, maupun hospitality.',
  },
  {
    code: '02',
    title: 'Kejujuran Karakter Gaya',
    description:
      'Kami memetakan identitas desain masing-masing desainer secara jernih, mulai dari Neo-Classic, Tropical Minimalist, Mid-Century & Contemporary, Japandi, Industrial Modern, hingga Modern Luxury, sehingga klien tidak salah memilih desainer di luar kekuatan utamanya.',
  },
  {
    code: '03',
    title: 'Transparansi Investasi',
    description:
      'Archterior menampilkan rentang estimasi total proyek dan kisaran jasa desain sejak halaman pertama agar ekspektasi antara pemilik proyek dan studio selaras sebelum sesi diskusi dimulai.',
  },
];

export const MATCHMAKING_FAQS: FaqItem[] = [
  {
    id: 'faq-biaya-awal',
    question:
      'Apakah layanan rekomendasi dan konsultasi awal di Archterior berbayar?',
    answer:
      'Layanan di Archterior terbagi menjadi dua tahap. Tahap pertama melalui tim CS Archterior—mulai dari tanya-tanya kebutuhan ruang dan anggaran, penyusunan rekomendasi desainer, hingga penjadwalan meeting awal—sepenuhnya gratis tanpa biaya komitmen. Tahap kedua, yaitu konsultasi langsung dengan prinsipal atau desainer interior pilihan untuk pembahasan konsep ruang, estimasi RAB, dan penawaran resmi, bersifat berbayar sesuai tarif konsultasi dan skema penawaran masing-masing studio.',
  },
  {
    id: 'faq-transparansi-kontrak',
    question:
      'Bagaimana sistem kontrak dan transparansi biaya dengan desainer?',
    answer:
      'Archterior berperan sebagai penghubung antara klien dan desainer. Setelah Anda menemukan desainer yang cocok, penawaran resmi, jadwal pembayaran, dan kontrak kerja disepakati langsung antara Anda dan studio desainer pilihan tanpa biaya tambahan tersembunyi.',
  },
  {
    id: 'faq-durasi-proses',
    question:
      'Berapa lama proses dari pengisian rincian proyek hingga Konsultasi Awal?',
    answer:
      'Setelah Anda mengirimkan rincian proyek, tim Archterior biasanya membutuhkan 1 hingga 2 hari kerja untuk meninjau kebutuhan ruang serta anggaran Anda, lalu mengirimkan daftar rekomendasi desainer dan membantu menjadwalkan sesi Konsultasi Awal.',
  },
  {
    id: 'faq-belum-yakin-gaya',
    question:
      'Bagaimana jika saya belum yakin memilih satu desainer tertentu?',
    answer:
      'Anda cukup membuka halaman Designers untuk membandingkan beberapa desainer sekaligus, lalu klik tombol Ajukan Proyek. Tim Archterior akan mempelajari jenis properti, gaya ruang yang diinginkan, dan anggaran Anda untuk memberikan 2 sampai 3 rekomendasi desainer yang paling sesuai.',
  },
];

export const CURATORIAL_TEAM: CuratorMember[] = [
  {
    id: 'samuel-gabriel',
    name: 'Samuel Gabriel',
    role: 'FOUNDER & HEAD OF SELECTION',
    bio: 'Memimpin standar seleksi desainer, audit portofolio proyek nyata, dan keselarasan brief strategis proyek.',
    image: '/assets/about/team_samuel_gabriel_1795234648644.jpg',
  },
  {
    id: 'nadia-larasati',
    name: 'Nadia Larasati',
    role: 'ARCHITECTURAL STYLE ADVISOR',
    bio: 'Memetakan karakter estetika, bahasa material, dan kesesuaian gaya desain antara referensi klien dan portofolio studio.',
    image: '/assets/about/team_nadia_larasati_1795234648578.jpg',
  },
  {
    id: 'raka-pratama',
    name: 'Raka Pratama',
    role: 'CLIENT MATCHMAKING ADVISOR',
    bio: 'Mendampingi klien menyusun estimasi anggaran proyek, menjadwalkan Konsultasi Awal, dan memastikan transisi brief berjalan mulus.',
    image: '/assets/about/team_raka_pratama_1795234649067.jpg',
  },
];
