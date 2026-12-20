'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '@/components/Header';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

const ABOUT_IMAGES = {
  heroLeftTop: '/images/designers/revano-1.jpg',
  heroLeftMid: '/assets/services/service_3d_visualization_1795238359909.jpg',
  heroLeftBottom: '/images/designers/eko-2.jpg',
  heroRightTop: '/images/designers/shirley-3.jpg',
  heroRightMid: '/images/designers/shirley-1.jpg',
  heroRightBottom: '/images/designers/vivian-2.webp',
  backgroundCutout:
    '/assets/aistudio/Gemini_Generated_Image_6431485082941347__1__711f04cc.webp',
  curationMaterial: '/assets/services/service_material_curation_1795238362184.jpg',
  closingBanner:
    '/assets/aistudio/Gemini_Generated_Image_7f1c5765cbf918ea__1__a44d4145.webp',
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
          SECTION 1: BAGIAN PEMBUKA (Wide Centered Hero + 6 Sharp Square Photos)
      ==================================================================== */}
      <section className="w-full overflow-x-clip bg-[#FAF8F5] pb-24 pt-28 sm:pb-28 sm:pt-32 md:pb-36 md:pt-36">
        <div className="mx-auto max-w-[1440px] px-4 pt-6 sm:px-8 sm:pt-4 lg:px-12 lg:pt-0">
          {/* Mobile & Tablet (< 1024px): Baris Atas 2 Foto Kotak (Kiri Atas blur & Kanan Atas tajam) */}
          <div className="mb-10 flex items-start justify-between gap-4 sm:mb-12 lg:hidden">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="relative ml-[6%] aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-24 sm:w-24 md:h-28 md:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftTop}
                alt="Interior ruang bernuansa kayu hangat dan pencahayaan lembut"
                fill
                priority
                sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="relative mr-[3%] mt-4 aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-24 sm:w-24 md:h-28 md:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroRightTop}
                alt="Sudut ruang klasik modern dengan dinding panel hangat dan karya seni"
                fill
                sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>
          </div>

          {/* Stage Utama Desktop (>= 1024px) & Area Teks Tengah */}
          <div className="relative flex flex-col items-center justify-center lg:min-h-[600px] lg:py-24 xl:min-h-[640px] xl:py-28">
            {/* ===== SISI KIRI: 3 FOTO KOTAK (DESKTOP >= 1024px) ===== */}
            {/* Foto 1 (Kiri Atas - soft blur) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute left-[10%] top-2 hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:left-[12%] xl:top-3 xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftTop}
                alt="Interior ruang bernuansa kayu hangat dan pencahayaan lembut"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            {/* Foto 2 (Kiri Tengah-Bawah - tajam) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute left-[1%] top-[41%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:left-[3%] xl:top-[40%] xl:h-36 xl:w-36"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftMid}
                alt="Ruang keluarga dan ruang makan interior modern terang dengan bukaan kaca luas"
                fill
                priority
                sizes="(max-width: 1280px) 112px, 144px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Foto 3 (Kiri Bawah - tajam, jauh terpisah dari Foto 2) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute bottom-2 left-[14%] hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:bottom-3 xl:left-[16%] xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroLeftBottom}
                alt="Ruang duduk kontemporer dengan panel kayu vertikal dan rak buku terintegrasi"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* ===== SISI KANAN: 3 FOTO KOTAK (DESKTOP >= 1024px, ANTI-TUMPUK) ===== */}
            {/* Foto 4 (Kanan Atas - tajam) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute right-[5%] top-3 hidden aspect-square h-24 w-24 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:right-[7%] xl:top-4 xl:h-28 xl:w-28"
            >
              <Image
                src={ABOUT_IMAGES.heroRightTop}
                alt="Sudut ruang klasik modern dengan dinding panel hangat dan karya seni"
                fill
                sizes="112px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* Foto 5 (Kanan Tengah - soft blur, terpisah jelas dari Foto 4 & Foto 6) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute right-[2%] top-[37%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:right-[9%] xl:top-[37%] xl:h-32 xl:w-32"
            >
              <Image
                src={ABOUT_IMAGES.heroRightMid}
                alt="Sudut foyer elegan dengan cermin besar dan pencahayaan hangat"
                fill
                sizes="(max-width: 1280px) 112px, 128px"
                referrerPolicy="no-referrer"
                className="scale-[1.06] object-cover object-center blur-[1px]"
              />
            </motion.div>

            {/* Foto 6 (Kanan Bawah - tajam, terpisah vertikal jauh dari Foto 5) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="pointer-events-none absolute bottom-2 right-[3%] hidden aspect-square h-28 w-28 overflow-hidden rounded-none bg-[#F2EFEA] lg:block xl:bottom-2 xl:right-[4%] xl:h-36 xl:w-36"
            >
              <Image
                src={ABOUT_IMAGES.heroRightBottom}
                alt="Ruang makan residensial mewah dengan panel kayu dan pencahayaan hangat"
                fill
                sizes="(max-width: 1280px) 112px, 144px"
                referrerPolicy="no-referrer"
                className="object-cover object-center"
              />
            </motion.div>

            {/* ===== AREA TEKS UTAMA RATA TENGAH (LEBAR MAKSIMAL & PROPORSIONAL) ===== */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="relative z-20 mx-auto w-[90%] text-center sm:w-[88%] lg:w-full lg:max-w-[660px] xl:max-w-3xl"
            >
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                &bull; ABOUT US
              </p>

              <h1 className="mx-auto mt-4 font-serif text-2xl leading-tight tracking-[-0.02em] text-[#1A1816] text-balance sm:text-4xl md:text-5xl">
                Mengenal Archterior dan Peran Kami
              </h1>

              <p className="mx-auto mt-6 max-w-xl font-sans text-[15px] leading-[1.8] text-[#635F5A] text-pretty sm:text-[15.5px]">
                Archterior membantu Anda menemukan desainer interior yang sesuai
                dengan selera, kebutuhan, dan anggaran proyek Anda. Kami ingin
                membuat proses mencari desainer interior menjadi lebih mudah,
                praktis, dan terarah, sehingga Anda bisa lebih fokus mewujudkan
                ruang yang diinginkan.
              </p>
            </motion.div>
          </div>

          {/* Mobile & Tablet (< 1024px): 4 Foto Kotak Bawah Asimetris & Anti-Tumpuk */}
          <div className="mt-10 space-y-6 sm:mt-12 sm:space-y-8 lg:hidden">
            {/* Baris Tengah-Bawah: Foto 2 (Kiri tajam) & Foto 5 (Kanan soft blur) */}
            <div className="flex items-start justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.54,
                  delay: 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative ml-[2%] aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-28 sm:w-28 md:h-36 md:w-36"
              >
                <Image
                  src={ABOUT_IMAGES.heroLeftMid}
                  alt="Ruang keluarga dan ruang makan interior modern terang dengan bukaan kaca luas"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 144px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.56,
                  delay: 0.1,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative mr-[10%] mt-3 aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:mr-[14%] sm:h-28 sm:w-28 md:h-32 md:w-32"
              >
                <Image
                  src={ABOUT_IMAGES.heroRightMid}
                  alt="Sudut foyer elegan dengan cermin besar dan pencahayaan hangat"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 128px"
                  referrerPolicy="no-referrer"
                  className="scale-[1.06] object-cover object-center blur-[1px]"
                />
              </motion.div>
            </div>

            {/* Baris Paling Bawah: Foto 3 (Kiri Bawah tajam) & Foto 6 (Kanan Bawah tajam) */}
            <div className="flex items-start justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.56,
                  delay: 0.12,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative ml-[14%] aspect-square h-14 w-14 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:ml-[18%] sm:h-24 sm:w-24 md:h-28 md:w-28"
              >
                <Image
                  src={ABOUT_IMAGES.heroLeftBottom}
                  alt="Ruang duduk kontemporer dengan panel kayu vertikal dan rak buku terintegrasi"
                  fill
                  sizes="(max-width: 640px) 56px, (max-width: 768px) 96px, 112px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.58,
                  delay: 0.14,
                  ease: EASE_OUT_EXPO,
                }}
                className="relative mr-[2%] mt-2 aspect-square h-16 w-16 shrink-0 overflow-hidden rounded-none bg-[#F2EFEA] sm:h-28 sm:w-28 md:h-36 md:w-36"
              >
                <Image
                  src={ABOUT_IMAGES.heroRightBottom}
                  alt="Ruang makan residensial mewah dengan panel kayu dan pencahayaan hangat"
                  fill
                  sizes="(max-width: 640px) 64px, (max-width: 768px) 112px, 144px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
              </motion.div>
            </div>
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

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="group mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-[#1A1816]/40 pb-1.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816]"
              >
                <span>Lihat Cara Kerja Kami</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Kolom Kanan: Ilustrasi Interior Transparan Tunggal */}
            <div className="lg:col-span-7">
              <Image
                src={ABOUT_IMAGES.backgroundCutout}
                alt="Komposisi furnitur ruang tamu modern dengan sofa bouclé krem, kursi kulit cokelat, meja kopi kayu walnut, lampu lantai lengkung, cermin bulat, dan rak pajang hitam"
                width={2304}
                height={1728}
                sizes="(max-width: 1024px) 100vw, 58vw"
                referrerPolicy="no-referrer"
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: TIGA HAL YANG MENJADI FOKUS KAMI (Uniform Editorial Cards + Line-Art Illustrations)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#FAF8F5] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header Section (Tanpa Eyebrow) */}
          <div className="max-w-2xl">
            <h2 className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
              Tiga Hal yang Menjadi Fokus Kami
            </h2>
          </div>

          {/* Grid 3 Kartu Seragam Equal Height */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {/* Kartu 1 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c_9202ed5d.webp"
                  alt="Ilustrasi desainer interior yang sedang menggambar denah ruang di meja kerja"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply"
                />
              </div>

              <div>
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Desainer Pilihan Berkualitas
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Setiap desainer dipilih berdasarkan kualitas portofolio,
                  pengalaman proyek, karakter desain, dan profesionalisme agar
                  Anda mendapatkan desainer yang terpercaya.
                </p>
              </div>
            </article>

            {/* Kartu 2 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c__1__a681b911.webp"
                  alt="Ilustrasi klien dan konsultan berdiskusi dengan moodboard dan kopi di meja bundar"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply"
                />
              </div>

              <div>
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Sesuai Gaya dan Anggaran
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami membantu menemukan desainer yang sesuai dengan gaya
                  interior dan anggaran Anda, mulai dari Neo-Classic, Tropical
                  Minimalist, hingga Mid-Century dan Contemporary.
                </p>
              </div>
            </article>

            {/* Kartu 3 */}
            <article className="flex flex-col rounded-2xl border border-[#1A1816]/10 bg-[#FDFBF7] p-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 md:p-10">
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c__2__c39dc73d.webp"
                  alt="Ilustrasi klien dan konsultan meninjau daftar rincian anggaran dan kalkulator bersama"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply"
                />
              </div>

              <div>
                <h3 className="font-serif text-[25px] leading-[1.2] tracking-[-0.015em] text-[#1A1816] sm:text-[27px]">
                  Informasi Biaya yang Transparan
                </h3>
                <p className="mt-3 font-sans text-[14.5px] leading-[1.7] text-[#635F5A]">
                  Kami menyediakan informasi kisaran biaya dan layanan setiap
                  studio sejak awal, sehingga Anda dapat membandingkan pilihan
                  dengan mudah tanpa khawatir biaya tersembunyi dari Archterior.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: STANDAR PEMILIHAN DESAINER (Hairline-Divided Highlights)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5E1DA] bg-[#F2EFEA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Baris Atas: Split Header */}
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <h2 className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]">
                Pilihan Desainer untuk Berbagai Kebutuhan Ruang
              </h2>
            </div>

            <div className="lg:col-span-6 lg:pt-2">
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

              <button
                type="button"
                onClick={() => onNavigate('designer')}
                className="group mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all hover:border-[#1A1816] hover:bg-[#FAF8F5]"
              >
                <span>Bandingkan 9 Desainer</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: AJAKAN PENUTUP (Rounded 2-Column Split Card CTA)
      ==================================================================== */}
      <section className="w-full bg-[#FAF8F5] px-4 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid min-h-[420px] max-w-[1280px] grid-cols-1 overflow-hidden rounded-[28px] shadow-[0_16px_48px_rgba(26,24,22,0.08)] lg:min-h-[460px] lg:grid-cols-2">
          {/* Left Column: Warm Charcoal Text Panel */}
          <div className="flex flex-col items-start justify-center bg-[#1A1816] p-8 text-left sm:p-12 lg:p-16">
            <h2 className="max-w-[460px] font-serif text-[32px] leading-[1.12] tracking-[-0.015em] text-[#FFFFFF] sm:text-[40px] lg:text-[44px]">
              Wujudkan Ruang yang Nyaman Bersama Desainer yang Tepat
            </h2>

            <p className="mt-4 max-w-[440px] font-sans text-[14.5px] leading-[1.65] text-[#D5CFC7] sm:text-[15.5px]">
              Jelajahi karakter gaya interior dan temukan studio desainer yang
              selaras dengan kebutuhan ruang serta anggaran proyek Anda.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('designer')}
              className="group mt-8 inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
            >
              <span>Jelajahi Desainer</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right Column: 3D Isometric Interior Diorama */}
          <div className="relative min-h-[300px] bg-[#EFECE6] sm:min-h-[360px] lg:min-h-full">
            <Image
              src={ABOUT_IMAGES.closingBanner}
              alt="Diorama isometrik 3D ruang keluarga dan area kerja hangat bernuansa kayu dan krem"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
}
