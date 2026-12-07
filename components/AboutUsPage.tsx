'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '@/components/Header';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

const ABOUT_IMAGES = {
  heroMain: '/assets/services/service_3d_visualization_1795238359909.jpg',
  heroAccent: '/images/designers/shirley-1.jpg',
  backgroundPrimary: '/assets/about/about_philosophy_studio_1795234646166.jpg',
  backgroundSecondary: '/images/designers/vivian-1.webp',
  pillarOne: '/assets/about/home_about_teaser_studio_1795315435477.jpg',
  curationMaterial: '/assets/services/service_material_curation_1795238362184.jpg',
  closingBanner: '/assets/services/service_journey_corridor_1795238360323.jpg',
} as const;

const CURATION_HIGHLIGHTS = [
  {
    metric: '100%',
    label: 'Lebih Terarah',
    description:
      'Rekomendasi desainer disesuaikan dengan gaya desain dan anggaran proyek Anda.',
  },
  {
    metric: '0%',
    label: 'Biaya untuk Klien',
    description:
      'Layanan pencarian dan konsultasi awal melalui Archterior gratis untuk klien.',
  },
] as const;

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export default function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="w-full overflow-x-clip bg-[#FAF8F5] text-[#1A1816]"
    >
      {/* ====================================================================
          SECTION 1: BAGIAN PEMBUKA (Editorial Asymmetric Hero)
      ==================================================================== */}
      <section className="w-full bg-[#FAF8F5] pb-20 pt-28 sm:pb-24 sm:pt-36 lg:pb-28 lg:pt-40">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Baris Atas: Eyebrow + Judul Utama (Kolom 1–7 di Desktop) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; ABOUT US
              </p>
              <h1 className="mt-4 font-serif text-[34px] leading-[1.09] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[46px] lg:text-[56px] xl:text-[62px]">
                Temukan Desainer Interior yang Tepat untuk Ruang Impian Anda
              </h1>
            </motion.div>
          </div>

          {/* Baris Bawah: Komposisi Asimetris 3 Blok (4 / 5 / 3 Kolom) */}
          <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-12 lg:gap-8">
            {/* Kiri (4 kolom): Paragraf Pengantar */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="lg:col-span-4 lg:pr-4"
            >
              <p className="max-w-[44ch] font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                Archterior membantu Anda menemukan desainer interior yang sesuai
                dengan selera, kebutuhan, dan anggaran proyek Anda. Kami ingin
                membuat proses mencari desainer interior menjadi lebih mudah,
                praktis, dan terarah, sehingga Anda bisa lebih fokus mewujudkan
                ruang yang diinginkan.
              </p>
            </motion.div>

            {/* Tengah (5 kolom): Foto Utama Landscape Terang & Mewah */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.52,
                delay: 0.1,
                ease: EASE_OUT_EXPO,
              }}
              className="lg:col-span-5"
            >
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#F2EFEA]">
                <Image
                  src={ABOUT_IMAGES.heroMain}
                  alt="Ruang keluarga dan ruang makan interior modern terang dengan bukaan kaca luas"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
            </motion.div>

            {/* Kanan (3 kolom): Foto Aksen Vertikal Ringkas di Bagian Atas */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.56,
                delay: 0.14,
                ease: EASE_OUT_EXPO,
              }}
              className="hidden sm:block lg:col-span-3"
            >
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F2EFEA] lg:aspect-[4/4.6]">
                <Image
                  src={ABOUT_IMAGES.heroAccent}
                  alt="Detail interior foyer elegan dengan cermin besar dan pencahayaan hangat"
                  fill
                  sizes="(max-width: 1024px) 50vw, 24vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: LATAR BELAKANG (Dual-Photo Editorial Split)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#F2EFEA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Kolom Kiri: Narasi */}
            <div className="lg:col-span-5">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; LATAR BELAKANG
              </p>
              <h2 className="mt-4 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
                Mencari Desainer Interior Kini Lebih Mudah
              </h2>

              <div className="mt-7 space-y-5 font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                <p>
                  Menemukan desainer interior yang tepat bukanlah hal yang
                  mudah. Anda harus mencari berbagai studio, melihat banyak
                  portofolio, membandingkan gaya desain, hingga memastikan biaya
                  jasanya sesuai dengan anggaran.
                </p>
                <p>
                  Karena itulah Archterior hadir untuk membantu Anda. Kami
                  mengumpulkan dan memilih desainer interior dari berbagai
                  studio, kemudian membantu mencocokkannya dengan kebutuhan,
                  selera desain, dan anggaran Anda. Dengan begitu, Anda tidak
                  perlu menghabiskan banyak waktu untuk mencari sendiri.
                </p>
              </div>
            </div>

            {/* Kolom Kanan: Komposisi 2 Foto Asimetris Sejajar Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-12 lg:gap-6">
                {/* Foto Kecil Sejajar Bawah-Kiri (Desktop & Tablet) */}
                <div className="hidden sm:col-span-5 sm:block">
                  <div className="group relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl bg-[#E5E1DA]">
                    <Image
                      src={ABOUT_IMAGES.backgroundSecondary}
                      alt="Sudut ruang duduk kontemporer bernuansa batu alam dan kayu hangat"
                      fill
                      sizes="(max-width: 1024px) 40vw, 24vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                </div>

                {/* Foto Utama Vertikal Tinggi di Sisi Kanan */}
                <div className="sm:col-span-7">
                  <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#E5E1DA] lg:aspect-[3/4]">
                    <Image
                      src={ABOUT_IMAGES.backgroundPrimary}
                      alt="Lorong hunian modern dengan pintu kayu beralur, dinding plaster hangat, dan lantai travertine"
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 35vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: TIGA PILAR LAYANAN (Numbered Editorial Cards)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#FAF8F5] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header Section */}
          <div className="max-w-2xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
              &bull; PRINSIP KAMI
            </p>
            <h2 className="mt-4 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
              Tiga Hal yang Menjadi Fokus Kami
            </h2>
          </div>

          {/* Grid 3 Kartu Sejajar Equal Height */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-16 lg:grid-cols-3 lg:gap-7">
            {/* Kartu 01: Aksen Foto Penuh dengan Gradient Scrim */}
            <article className="group relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-2xl bg-[#1A1816] p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 sm:p-8 lg:min-h-[500px]">
              <Image
                src={ABOUT_IMAGES.pillarOne}
                alt="Ruang tamu bernuansa hangat dengan sofa linen, meja batu alam, dan panel kayu"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1816]/90 via-[#1A1816]/40 to-[#1A1816]/25"
              />

              <div className="relative z-10">
                <span className="font-sans text-[13px] font-medium tracking-[0.14em] text-[#FFFFFF]/90 tabular-nums">
                  01
                </span>
              </div>

              <div className="relative z-10 mt-auto pt-24">
                <h3 className="font-serif text-[26px] leading-[1.18] tracking-[-0.015em] text-[#FFFFFF] sm:text-[28px]">
                  Desainer Pilihan Berkualitas
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#EAE6DF]">
                  Kami memilih desainer interior berdasarkan kualitas
                  portofolio, pengalaman proyek, gaya desain, dan
                  profesionalisme dalam bekerja.
                </p>
              </div>
            </article>

            {/* Kartu 02: Kartu Putih Minimalis + Ilustrasi Sketsa Interior */}
            <article className="flex min-h-[430px] flex-col justify-between rounded-2xl border border-[#E5E1DA] bg-[#FFFFFF] p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 sm:p-8 lg:min-h-[500px]">
              <div>
                <span className="font-sans text-[13px] font-medium tracking-[0.14em] text-[#85807A] tabular-nums">
                  02
                </span>
              </div>

              {/* Ilustrasi Garis Tipis Sketsa Ruang & Furnitur Interior */}
              <div
                aria-hidden="true"
                className="my-8 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 220 170"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-36 w-auto text-[#1A1816] opacity-40 sm:h-40"
                >
                  {/* Garis grid ruang tipis */}
                  <line
                    x1="28"
                    y1="146"
                    x2="192"
                    y2="146"
                    stroke="currentColor"
                    strokeWidth="0.85"
                    strokeOpacity="0.45"
                  />
                  {/* Panel ruang latar belakang */}
                  <rect
                    x="44"
                    y="22"
                    width="132"
                    height="92"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeDasharray="3 4"
                    strokeOpacity="0.45"
                  />
                  {/* Meja sculptural oval */}
                  <ellipse
                    cx="110"
                    cy="92"
                    rx="46"
                    ry="11"
                    stroke="currentColor"
                    strokeWidth="1.05"
                  />
                  <path
                    d="M84 102V146M136 102V146"
                    stroke="currentColor"
                    strokeWidth="1.05"
                  />
                  <path
                    d="M84 126H136"
                    stroke="currentColor"
                    strokeWidth="0.85"
                    strokeOpacity="0.6"
                  />
                  {/* Vas & ranting botani minimalis */}
                  <path
                    d="M102 90C102 80 105 74 110 74C115 74 118 80 118 90"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <path
                    d="M110 74C109 61 103 48 94 37"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M110 74C112 58 119 46 128 34"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M104 56C97 53 91 55 86 59"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />
                  <path
                    d="M118 52C125 49 132 51 136 55"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />
                  {/* Stool kanan & kiri */}
                  <ellipse
                    cx="56"
                    cy="118"
                    rx="14"
                    ry="4.5"
                    stroke="currentColor"
                    strokeWidth="0.95"
                  />
                  <path
                    d="M46 121V146M66 121V146"
                    stroke="currentColor"
                    strokeWidth="0.95"
                  />
                  <ellipse
                    cx="164"
                    cy="118"
                    rx="14"
                    ry="4.5"
                    stroke="currentColor"
                    strokeWidth="0.95"
                  />
                  <path
                    d="M154 121V146M174 121V146"
                    stroke="currentColor"
                    strokeWidth="0.95"
                  />
                </svg>
              </div>

              <div>
                <h3 className="font-serif text-[26px] leading-[1.18] tracking-[-0.015em] text-[#1A1816] sm:text-[28px]">
                  Sesuai Gaya dan Anggaran
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami membantu mencocokkan desainer dengan gaya yang Anda
                  sukai, seperti Japandi, Modern, Kontemporer, atau Klasik,
                  serta menyesuaikannya dengan anggaran yang Anda miliki.
                </p>
              </div>
            </article>

            {/* Kartu 03: Kartu Putih Minimalis + Ilustrasi Lampu Gantung Interior */}
            <article className="flex min-h-[430px] flex-col justify-between rounded-2xl border border-[#E5E1DA] bg-[#FFFFFF] p-7 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 sm:p-8 lg:min-h-[500px]">
              <div>
                <span className="font-sans text-[13px] font-medium tracking-[0.14em] text-[#85807A] tabular-nums">
                  03
                </span>
              </div>

              {/* Ilustrasi Garis Tipis Lampu Gantung Sculptural Interior */}
              <div
                aria-hidden="true"
                className="my-8 flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 220 170"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-36 w-auto text-[#1A1816] opacity-40 sm:h-40"
                >
                  {/* Plafon */}
                  <line
                    x1="36"
                    y1="14"
                    x2="184"
                    y2="14"
                    stroke="currentColor"
                    strokeWidth="0.85"
                    strokeOpacity="0.55"
                  />
                  {/* Lampu gantung 1 (kiri atas) */}
                  <line
                    x1="74"
                    y1="14"
                    x2="74"
                    y2="54"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M74 54C66 56 60 66 54 78H94C88 66 82 56 74 54Z"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="74"
                    cy="78"
                    rx="20"
                    ry="4"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />

                  {/* Lampu gantung 2 (tengah bawah) */}
                  <line
                    x1="110"
                    y1="14"
                    x2="110"
                    y2="82"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M110 82C98 85 88 102 82 122H138C132 102 122 85 110 82Z"
                    stroke="currentColor"
                    strokeWidth="1.05"
                  />
                  <ellipse
                    cx="110"
                    cy="122"
                    rx="28"
                    ry="5.5"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <circle
                    cx="110"
                    cy="124"
                    r="3"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />

                  {/* Lampu gantung 3 (kanan tengah) */}
                  <line
                    x1="148"
                    y1="14"
                    x2="148"
                    y2="66"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M148 66C140 70 134 84 128 98H168C162 84 156 70 148 66Z"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx="148"
                    cy="98"
                    rx="20"
                    ry="4"
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />

                  {/* Garis proporsi ruang di bawah */}
                  <line
                    x1="54"
                    y1="148"
                    x2="166"
                    y2="148"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeDasharray="3 4"
                    strokeOpacity="0.45"
                  />
                </svg>
              </div>

              <div>
                <h3 className="font-serif text-[26px] leading-[1.18] tracking-[-0.015em] text-[#1A1816] sm:text-[28px]">
                  Informasi yang Transparan
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami membantu memberikan gambaran mengenai kisaran biaya dan
                  layanan setiap studio sejak awal, sehingga Anda bisa
                  mempertimbangkan pilihan dengan lebih jelas tanpa khawatir
                  biaya tersembunyi dari layanan Archterior.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: STANDAR KURASI (Hairline-Divided Highlights)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#F2EFEA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Baris Atas: Split Header */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; STANDAR KURASI
              </p>
              <h2 className="mt-4 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
                Pilihan Desainer untuk Berbagai Kebutuhan Ruang
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-7">
              <p className="max-w-[58ch] font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                Archterior bekerja sama dengan berbagai desainer interior dan
                studio pilihan di Indonesia. Setiap desainer memiliki gaya,
                keahlian, dan pengalaman proyek yang berbeda. Mulai dari desain
                rumah, apartemen, hingga ruang komersial, kami membantu Anda
                menemukan desainer yang paling sesuai dengan kebutuhan proyek.
              </p>
            </div>
          </div>

          {/* Baris Bawah: Asimetris 12 Kolom (4 Kolom Foto Material + 8 Kolom Daftar Hairline) */}
          <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
            {/* Kiri (4 kolom): Foto Detail Material & Sketsa Interior */}
            <div className="lg:col-span-4">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E5E1DA] lg:aspect-[4/3.6]">
                <Image
                  src={ABOUT_IMAGES.curationMaterial}
                  alt="Komposisi sampel material batu travertine, kayu beralur, kain linen, dan sketsa desain interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                />
              </div>
            </div>

            {/* Kanan (8 kolom): Daftar Keunggulan Berbatas Garis Tipis */}
            <div className="border-t border-[#E5E1DA] lg:col-span-8">
              {CURATION_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 items-baseline gap-4 border-b border-[#E5E1DA] py-8 sm:grid-cols-12 sm:gap-8 sm:py-10"
                >
                  <div className="sm:col-span-5">
                    <p className="font-serif text-[44px] leading-none tracking-[-0.03em] text-[#1A1816] tabular-nums sm:text-[52px] lg:text-[56px]">
                      {item.metric}
                    </p>
                    <p className="mt-2.5 font-sans text-[14px] font-semibold tracking-[0.01em] text-[#1A1816] sm:text-[15px]">
                      {item.label}
                    </p>
                  </div>

                  <div className="sm:col-span-7">
                    <p className="max-w-[46ch] font-sans text-[15px] leading-[1.75] text-[#635F5A] text-pretty sm:text-[15.5px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: AJAKAN PENUTUP (Full-Bleed Atmospheric Photo CTA)
      ==================================================================== */}
      <section className="relative w-full overflow-hidden border-b border-white/[0.12] bg-[#1A1816] py-24 sm:py-32 lg:py-40">
        <Image
          src={ABOUT_IMAGES.closingBanner}
          alt="Koridor interior hangat berpanel kayu dan lantai batu alam dengan pencahayaan atmosferik"
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#1A1816]/[0.58]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-4 text-center sm:px-8 lg:px-12">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#EAE6DF]">
            &bull; MULAI LANGKAH ANDA
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-serif text-[34px] leading-[1.12] tracking-[-0.02em] text-[#FFFFFF] text-balance sm:text-[44px] lg:text-[52px]">
            Wujudkan Ruang Impian Bersama Desainer yang Tepat
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('designer')}
              className="group inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-3 font-sans text-[14.5px] font-medium text-[#1A1816] transition-all duration-200 hover:bg-[#EAE6DF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
            >
              <span>Jelajahi Desainer</span>
              <ArrowRight className="h-4 w-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/50 bg-transparent px-8 py-3 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-all duration-200 hover:border-white/80 hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
            >
              Hubungi Kami
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
