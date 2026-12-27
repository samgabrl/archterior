export type BudgetFilterOption =
  | 'Semua Budget'
  | 'Rp 400 Jt – Rp 1,5 M'
  | 'Rp 750 Jt – Rp 3 M'
  | 'Rp 1 M – Rp 5 M+';

export type StyleCategoryOption =
  | 'Semua Gaya'
  | 'Contemporary & Eclectic'
  | 'Tropical & Warm Modern'
  | 'Modern Classic & Luxury';

export type DesignerBudgetTier = Exclude<BudgetFilterOption, 'Semua Budget'>;
export type DesignerStyleCategory = Exclude<StyleCategoryOption, 'Semua Gaya'>;

export interface PortfolioProject {
  imageUrl: string;
  projectName: string;
  location: string;
  roomType: string;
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
  linkedinUrl: string | null;
  instagramUrl: string;
  avatar: string;
  portfolioProjects: PortfolioProject[];
  portfolioImages: string[];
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
  '/assets/aistudio/Gemini_Generated_Image_clrvmgclrvmgclrv__1__1086c841.jfif';

export const LOGO_IMAGE =
  '/assets/aistudio/Gemini_Generated_Image_hg9kuhg9kuhg9kuh-Photoroom__1__d1cc992f.png';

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
  'Contemporary & Eclectic',
  'Tropical & Warm Modern',
  'Modern Classic & Luxury',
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

const RAW_DESIGNERS: Omit<Designer, 'portfolioImages'>[] = [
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
    styleCategory: 'Contemporary & Eclectic',
    styles: [
      'Mid-Century Modern',
      'Walnut & Marmer Hijau',
      'Aksen Warna Hangat',
    ],
    specialty: 'Apartemen Urban, Penthouse & Hunian Mid-Century',
    bio: 'Hunian apartemen bergaya Mid-Century Modern yang memadukan panel kayu walnut hangat, meja marmer hijau, sofa beludru bernuansa terakota, serta pencahayaan indirek plafon dengan jendela panoramik kota.',
    linkedinUrl: 'https://www.linkedin.com/in/agatha-carolina-3353358a',
    instagramUrl: 'https://www.instagram.com/agathacarolina',
    avatar: '/images/designers/agatha-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797253761700_663c8b9d.webp',
        projectName: 'Ruang Tamu Utama',
        location: 'Jakarta Selatan',
        roomType: 'Living Room',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797253762504_a483cc25.webp',
        projectName: 'Ruang Makan & Dapur Kering',
        location: 'Jakarta Selatan',
        roomType: 'Dining & Dry Kitchen',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797253763289_eba64e10.webp',
        projectName: 'Sudut Baca & Koleksi Vinyl',
        location: 'Jakarta Selatan',
        roomType: 'Reading Nook & Vinyl Lounge',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797253760820_cf847fe8.webp',
        projectName: 'Ruang Santai Privat',
        location: 'Jakarta Selatan',
        roomType: 'Private Lounge',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797253759886_e7dc37a3.webp',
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
    styleCategory: 'Contemporary & Eclectic',
    styles: [
      'Kayu Walnut & Beton Ekspos',
      'Dinding Lengkung & Glass Block',
      'Pencahayaan Intim',
    ],
    specialty: 'Hunian Privat, Ruang Santai & Interior Tropis-Kontemporer',
    bio: 'Hunian bergaya kontemporer hangat yang menggabungkan panel kayu walnut gelap, langit-langit beton ekspos, dinding plester melengkung, serta elemen glass block dengan bukaan langsung ke taman tropis yang teduh.',
    linkedinUrl: 'https://www.linkedin.com/company/alvint/',
    instagramUrl: 'https://instagram.com/alvint_id',
    avatar: '/assets/aistudio/compressed_1797592720090_71f5e165.webp',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797591832932_1132e867.webp',
        projectName: 'Ruang Makan & Dapur Terbuka',
        location: 'Jakarta',
        roomType: 'Dining & Open Kitchen',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797591832261_0d856ad0.webp',
        projectName: 'Foyer & Koridor Masuk',
        location: 'Jakarta',
        roomType: 'Foyer & Entry Corridor',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797591833605_b905e51e.webp',
        projectName: 'Ruang Tamu Utama',
        location: 'Jakarta',
        roomType: 'Main Living Room',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797591834957_c3153567.webp',
        projectName: 'Ruang Bar & Sudut Vinyl',
        location: 'Jakarta',
        roomType: 'Home Bar & Vinyl Corner',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797591834271_354c9996.webp',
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
    styleCategory: 'Contemporary & Eclectic',
    styles: [
      'Neo-Classic Monokrom',
      'Molding Klasik & Aksen Hitam',
      'Plafon Coffered',
    ],
    specialty: 'Hunian Neo-Klasik, Ruang Kerja Privat & Residensial Mewah',
    bio: 'Hunian bergaya Neo-Classic kontras tinggi yang memadukan dinding molding putih dan plafon coffered bersama kabinet serta kusen hitam tegas, dilengkapi lampu gantung klasik, perapian marmer, dan simetri ruang yang rapi.',
    linkedinUrl: 'https://www.linkedin.com/in/roland-adam-a1b01a45',
    instagramUrl: 'https://www.instagram.com/roland_adam08',
    avatar: '/images/designers/roland-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797665713932_4e2688b4.webp',
        projectName: 'Grand Monochrome Living Salon',
        location: 'Jakarta',
        roomType:
          'Ruang Tamu Utama dengan Dua Sofa Krem, Meja Kopi Hitam Krom, Perapian Batu Kapur, Lemari Buku Hitam & Lampu Gantung Kristal',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797665713206_b3308bd0.webp',
        projectName: 'Formal Dining & Show Kitchen',
        location: 'Jakarta',
        roomType:
          'Ruang Makan Formal dengan Meja Gelap, Kursi X-Back Hitam, Karpet Berbingkai Hitam & Pintu Lebar ke Show Kitchen',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797665711169_5f7a877a.webp',
        projectName: 'Coffered Fireplace Lounge',
        location: 'Jakarta',
        roomType:
          'Ruang Santai Berplafon Kotak-Kotak dengan Lis Hitam, Lukisan Abstrak Hitam-Putih di Atas Perapian & Ottoman Kancing',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797665711925_f767be31.webp',
        projectName: 'Executive Library & Study',
        location: 'Jakarta',
        roomType:
          'Ruang Kerja dengan Rak Buku Hitam Penuh, Meja Kerja Marmer Hitam & Dua Kursi Tamu Bouclé Krem',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797665712537_f9480f72.webp',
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
    styleCategory: 'Tropical & Warm Modern',
    styles: [
      'Tropical Minimalist',
      'Glass Block & Pergola Kayu',
      'Ruang Semi-Outdoor',
    ],
    specialty: 'Kafe Tropis, Restoran Semi-Outdoor & Ruang Komersial',
    bio: 'Kafe dan restoran bergaya Tropical Minimalist yang mengandalkan pencahayaan alami melimpah, dinding lengkung plester hangat, aksen glass block, bar keramik hijau, serta area makan semi-outdoor beratap pergola kayu yang menyatu dengan taman.',
    linkedinUrl: 'https://www.linkedin.com/in/eko-priharseno-27625a37',
    instagramUrl: 'https://www.instagram.com/aedidesignbureau',
    avatar: '/images/designers/eko-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797266602007_d98aa9be.webp',
        projectName: 'Coffee Bar & Arched Entry',
        location: 'Jakarta',
        roomType:
          'Bar Kopi Melengkung Berlapis Ubin Hijau Tua, Mesin Espresso Krem & Dinding Glass Block',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797266604346_83509d3e.webp',
        projectName: 'Skylight & Glass-Block Dining Hall',
        location: 'Jakarta',
        roomType:
          'Ruang Makan Berplafon Tinggi dengan Skylight, Dinding Glass Block & Planter Tropis',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797266606622_ac005f87.webp',
        projectName: 'Tropical Pergola Terrace',
        location: 'Jakarta',
        roomType:
          'Teras Semi-Outdoor Beratap Pergola Bilah Kayu, Lampu Rotan & Sofa Banquette Hijau Zaitun',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797266603234_1de06333.webp',
        projectName: 'Concrete Garden Courtyard',
        location: 'Jakarta',
        roomType:
          'Halaman Dalam Berdinding Beton dengan Balok Besi Hitam, Meja Kayu & Taman Kerikil',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797266605665_25848cf5.webp',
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
    styleCategory: 'Contemporary & Eclectic',
    styles: [
      'Mid-Century Tropis',
      'Terakota & Kayu Hangat',
      'Jendela Kisi & Pergola',
    ],
    specialty: 'Kafe, Bistro Modern & Lounge Komersial Hangat',
    bio: 'Kafe, bistro, dan lounge bergaya Mid-Century tropis yang menonjolkan palet terakota, panel kayu hangat, aksen dinding geometris, serta pintu lipat kaca dan jendela kisi kayu yang mengalirkan cahaya alami ke seluruh ruang.',
    linkedinUrl: 'https://www.linkedin.com/in/santi-alaysius-domisilium',
    instagramUrl: 'https://www.instagram.com/salaysius',
    avatar: '/images/designers/santi-avatar.png',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797256553605_3672abff.webp',
        projectName: 'Main Coffee Bar & Counter',
        location: 'Jakarta & Bali',
        roomType:
          'Area Bar Kopi Melengkung dengan Ubin Terakota, Mesin Espresso & Lampu Gantung Bola Putih',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797256550130_90eb99ca.webp',
        projectName: 'Indoor Dining Area',
        location: 'Jakarta & Bali',
        roomType:
          'Area Makan Indoor dengan Sofa Banquette Terakota, Meja Bundar & Lukisan Bingkai',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797256551219_3667aa7e.webp',
        projectName: 'Sunlit Lounge & Reading Nook',
        location: 'Jakarta & Bali',
        roomType:
          'Sudut Baca dengan Rak Buku Kayu, Lampu Lantai Kuningan, Kursi Kulit & Kursi Boucle',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797256548903_0b6cf7e4.webp',
        projectName: 'Communal Table & Feature Wall',
        location: 'Jakarta & Bali',
        roomType:
          'Meja Kayu Panjang Komunal dengan Dinding Aksen Ubin Hijau & Kotak Kayu 3D',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797256552527_9736df31.webp',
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
    styleCategory: 'Tropical & Warm Modern',
    styles: [
      'Tropical Minimalist',
      'Kayu Jati & Rotan Alami',
      'Bukaan Kaca ke Taman',
    ],
    specialty: 'Vila Tropis, Hunian Privat & Ruang Keluarga Terbuka',
    bio: 'Vila dan hunian bergaya Tropical Minimalist dengan bukaan pintu kaca tinggi ke taman hijau, memadukan furnitur kayu jati dan rotan, plafon dua lantai yang lapang, panel kayu vertikal, serta kamar mandi bernuansa spa berjendela lengkung.',
    linkedinUrl: null,
    instagramUrl: 'https://www.instagram.com/dennygondo',
    avatar: '/images/designers/denny-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797264045857_360ae876.webp',
        projectName: 'Ruang Tamu Paviliun Terbuka',
        location: 'Jakarta & Bali',
        roomType:
          'Ruang Tamu Terbuka dengan Pintu Kaca Geser, Kursi Rotan & Taman Tropis',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264048497_d5284534.webp',
        projectName: 'Dapur & Ruang Makan Double-Height',
        location: 'Jakarta & Bali',
        roomType:
          'Ruang Makan & Dapur Double-Height dengan Plafon Kayu & Balkon Mezanin',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264047458_4897dc73.webp',
        projectName: 'Sudut Santai & Galeri Seni',
        location: 'Jakarta & Bali',
        roomType:
          'Sudut Santai dengan Sofa Kulit Cokelat, Ambalan Keramik & Lukisan Abstrak',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264046661_6dbf0cc1.webp',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta & Bali',
        roomType:
          'Kamar Tidur dengan Headboard Kisi Kayu Vertikal, Lampu Rotan & Seprai Terakota',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264045055_33155fde.webp',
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
    styleCategory: 'Tropical & Warm Modern',
    styles: [
      'Arsitektur Resor Tropis',
      'Sunken Lounge & Kolam Refleksi',
      'Plafon Kayu & Batu Alam',
    ],
    specialty: 'Vila Resor Tropis, Paviliun Terbuka & Hunian Kolam',
    bio: 'Vila resor bergaya Tropical Minimalist dengan konsep paviliun terbuka tanpa sekat, menampilkan plafon bilah kayu hangat, kolom batu alam, sunken lounge di tepi kolam refleksi, serta kamar tidur yang terbuka ke panorama hijau.',
    linkedinUrl: 'https://www.linkedin.com/in/revano-satria-a6829b17',
    instagramUrl: 'https://www.instagram.com/revanosatria',
    avatar: '/images/designers/revano-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/compressed_1797264977632_beed89aa.webp',
        projectName: 'Lobi Utama & Kolam Refleksi',
        location: 'Jakarta & Semarang',
        roomType:
          'Lobi Terbuka Berplafon Bilah Kayu dengan Meja Resepsionis Batu & Kolam Refleksi',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264978577_746cde6b.webp',
        projectName: 'Sunken Courtyard Lounge',
        location: 'Jakarta & Semarang',
        roomType:
          'Sunken Lounge dengan Sofa Krem, Meja Batu Gelap, Partisi Kisi Kayu & Kolam Refleksi',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264979489_8c9b3005.webp',
        projectName: 'Paviliun Restoran Tropis',
        location: 'Jakarta & Semarang',
        roomType:
          'Paviliun Restoran Terbuka dengan Meja Kayu, Kursi Anyaman Rotan & Meja Bar Batu',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264980375_b37b4605.webp',
        projectName: 'Wellness Spa & Water Courtyard',
        location: 'Jakarta & Semarang',
        roomType:
          'Halaman Spa Terbuka dengan Kolam Batu Gelap, Kursi Santai & Gerbang Lengkung Batu Alam',
      },
      {
        imageUrl: '/assets/aistudio/compressed_1797264981281_a86a3422.webp',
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
    styleCategory: 'Modern Classic & Luxury',
    styles: [
      'Neo-Classic Lembut',
      'Molding Krem & Parket Kayu',
      'Marmer & Aksen Kuningan',
    ],
    specialty: 'Hunian Neo-Klasik Modern, Apartemen Mewah & Residensial',
    bio: 'Hunian bergaya Neo-Classic modern bernuansa krem hangat yang memadukan profil dinding molding halus, lantai parket herringbone, kabinet kayu walnut, marmer alami, serta lampu gantung kuningan dalam pencahayaan alami yang terang.',
    linkedinUrl: null,
    instagramUrl: 'https://www.instagram.com/viviannefaye',
    avatar: '/images/designers/vivian-avatar.webp',
    portfolioProjects: [
      {
        imageUrl: '/assets/aistudio/126466_14d3f12d.jpg',
        projectName: 'Ruang Tamu & Salon Utama',
        location: 'Jakarta',
        roomType:
          'Ruang Tamu Neo-Classic dengan Sofa L Krem, Kursi Bouclé, Meja Samping Kuningan & Lampu Bola Kaca Susu',
      },
      {
        imageUrl: '/assets/aistudio/126463_d5a7735f.jpg',
        projectName: 'Dapur Terbuka & Kitchen Island',
        location: 'Jakarta',
        roomType:
          'Dapur dengan Kitchen Island Kayu Walnut Beralur, Kursi Bar Bouclé, Backsplash Marmer & Lampu Kuningan',
      },
      {
        imageUrl: '/assets/aistudio/126464_223d22f7.jpg',
        projectName: 'Ruang Makan Formal & Vitrin',
        location: 'Jakarta',
        roomType:
          'Meja Makan Marmer Berkaki Silinder Beralur dengan 6 Kursi Krem & Dua Lemari Vitrin Menyala',
      },
      {
        imageUrl: '/assets/aistudio/126465_da5c07c0.jpg',
        projectName: 'Kamar Tidur Utama Simetris',
        location: 'Jakarta',
        roomType:
          'Kamar Tidur Utama Simetris dengan Panel Kayu Walnut, Lampu Dinding Vertikal & Lampu Gantung Kristal',
      },
      {
        imageUrl: '/assets/aistudio/126467_f15d514f.jpg',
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
    styleCategory: 'Modern Classic & Luxury',
    styles: [
      'Neo-Classic Elegan',
      'Aksen Perunggu & Plafon Emas',
      'Palet Netral Hangat',
    ],
    specialty: 'Hunian Neo-Klasik Mewah, Ruang Tamu Formal & Residensial',
    bio: 'Hunian bergaya Neo-Classic mewah yang menonjolkan detail garis logam perunggu pada dinding krem, plafon coffered bernuansa emas, cermin dinding berukuran besar, serta perpaduan furnitur kayu gelap dan kain taupe yang tenang.',
    linkedinUrl: null,
    instagramUrl: 'https://www.instagram.com/shirleygouw_interior',
    avatar: '/images/designers/shirley-avatar.jpg',
    portfolioProjects: [
      {
        imageUrl: '/images/designers/shirley-1.jpg',
        projectName: 'Foyer & Area Masuk Utama',
        location: 'Jakarta Selatan',
        roomType: 'Formal Salon',
      },
      {
        imageUrl: '/images/designers/shirley-2.jpg',
        projectName: 'Galeri Transisi & Sudut Duduk',
        location: 'Jakarta Pusat',
        roomType: 'Living Room',
      },
      {
        imageUrl: '/images/designers/shirley-3.jpg',
        projectName: 'Sudut Teh & Koleksi Seni',
        location: 'Jakarta Selatan',
        roomType: 'Formal Dining',
      },
      {
        imageUrl: '/images/designers/shirley-4.jpg',
        projectName: 'Ruang Tamu & Keluarga Utama',
        location: 'Jakarta Selatan',
        roomType: 'Master Bedroom',
      },
      {
        imageUrl: '/images/designers/shirley-5.jpg',
        projectName: 'Ruang Makan Formal',
        location: 'Jakarta Selatan',
        roomType: 'Dressing Room',
      },
      {
        imageUrl: '/images/designers/shirley-6.jpg',
        projectName: 'Kamar Tidur Utama',
        location: 'Jakarta Selatan',
        roomType: 'Private Lounge',
      },
    ],
  },
];

export const DESIGNERS: Designer[] = RAW_DESIGNERS.map((designer) => ({
  ...designer,
  portfolioImages: designer.portfolioProjects.map((p) => p.imageUrl),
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
      'Jelajahi tiga gaya desain utama di Archterior dan lihat portofolio 9 desainer pilihan kami. Masukkan favorit Anda ke fitur Bandingkan untuk melihat kecocokan gaya dan perkiraan biayanya sejak awal.',
    image: '/assets/aistudio/Code_Generated_Image_70235243.png',
    imageAlt:
      'Ilustrasi pasangan duduk di sofa krem melihat contoh material dan laptop di atas meja kopi',
  },
  {
    number: '02',
    title: 'Kirim Kebutuhan & Anggaran',
    description:
      'Isi formulir singkat berisi jenis properti, lokasi, perkiraan luas, gaya yang disukai, dan kisaran anggaran Anda. Tim Archterior akan merapikan data ini sebagai acuan pencarian.',
    image: '/assets/aistudio/Code_Generated_Image__1__ad965d3d.png',
    imageAlt:
      'Ilustrasi klien memegang papan catatan berdiri meninjau sketsa ukuran dan tata letak ruang tamu',
  },
  {
    number: '03',
    title: 'Rekomendasi Desainer yang Sesuai',
    description:
      'Anda tidak perlu lagi menghubungi banyak studio satu per satu. Kami memilihkan 2 sampai 3 desainer terbaik yang paling cocok dengan jenis ruang, selera desain, jadwal, dan anggaran Anda.',
    image: '/assets/aistudio/Code_Generated_Image__2__5f6ad2fb.png',
    imageAlt:
      'Ilustrasi tim meninjau pilihan papan referensi dan contoh material di atas meja travertine',
  },
  {
    number: '04',
    title: 'Konsultasi Awal',
    description:
      'Kami jadwalkan obrolan awal bersama desainer pilihan secara online maupun tatap muka. Anda bisa berdiskusi langsung untuk menilai kecocokan komunikasi dan cara kerja studio tanpa tekanan.',
    image: '/assets/aistudio/Code_Generated_Image__3__d5c2df01.png',
    imageAlt:
      'Ilustrasi klien dan desainer interior berdiskusi santai di meja kayu bulat bersama buku portofolio',
  },
  {
    number: '05',
    title: 'Kesepakatan yang Jelas & Terbuka',
    description:
      'Setelah menemukan desainer yang cocok, Anda bisa langsung melanjutkan survei lokasi, penawaran resmi, dan kontrak kerja bersama studio pilihan. Seluruh rincian biaya disampaikan secara terbuka sejak awal.',
    image: '/assets/aistudio/Code_Generated_Image__4__207a6f00.png',
    imageAlt:
      'Ilustrasi klien dan desainer interior berjabat tangan sepakat di depan sketsa ruang makan',
  },
];

export const CURATION_PILLARS: CurationPillar[] = [
  {
    code: '01',
    title: 'Rekam Jejak Terbangun',
    description:
      'Setiap interior desainer dalam direktori Archterior dipilih berdasarkan portofolio proyek nyata, bukan sekadar konsep visual, dengan standar eksekusi detail yang telah teruji di proyek residensial, komersial, maupun hospitality.',
  },
  {
    code: '02',
    title: 'Kejujuran Karakter Gaya',
    description:
      'Kami memetakan identitas desain masing-masing desainer secara jernih, mulai dari Contemporary & Eclectic, Tropical & Warm Modern, hingga Modern Classic & Luxury, sehingga klien tidak salah memilih desainer di luar kekuatan utamanya.',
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
