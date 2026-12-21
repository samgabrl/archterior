'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '@/components/Header';

interface AboutUsPageProps {
  onNavigate: (page: PageId) => void;
}

const ABOUT_IMAGES = {
  heroBranch:
    '/assets/aistudio/Gemini_Generated_Image_cf6c606a4d8ba933_032fded7.webp',
  heroPendant:
    '/assets/aistudio/Gemini_Generated_Image_cf6c606a4d8ba933__1__7cca78a7.webp',
  heroRightScene:
    '/assets/aistudio/Gemini_Generated_Image_cf6c606a4d8ba933__2__271750fe.webp',
  heroFurniture:
    '/assets/aistudio/Gemini_Generated_Image_cf6c606a4d8ba933__3__4c5dcf1e.webp',
  backgroundCutout:
    '/assets/aistudio/Gemini_Generated_Image_6431485082941347__1__711f04cc.webp',
  curationMaterial:
    '/assets/aistudio/Gemini_Generated_Image_519ec502d06a0b6a_54ac6e72.webp',
  closingBanner:
    '/assets/aistudio/Gemini_Generated_Image_7f1c5765cbf918ea__1__a44d4145.webp',
} as const;

const CURATION_HIGHLIGHTS = [
  {
    from: 0,
    to: 100,
    suffix: '%',
    label: 'Lebih Terarah',
    description:
      'Rekomendasi desainer disesuaikan dengan gaya desain dan anggaran proyek Anda.',
  },
  {
    from: 100,
    to: 0,
    suffix: '%',
    label: 'Biaya untuk Klien',
    description:
      'Layanan pencarian dan konsultasi awal melalui Archterior gratis untuk klien.',
  },
] as const;

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  const curationStatsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedCurationRef = useRef(false);
  const [curationValues, setCurationValues] = useState<number[]>(() =>
    CURATION_HIGHLIGHTS.map((item) => item.from)
  );

  useEffect(() => {
    const node = curationStatsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let rafId: number | null = null;
    const DURATION_MS = 1300;

    const startCounters = () => {
      if (hasAnimatedCurationRef.current) return;
      hasAnimatedCurationRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / DURATION_MS);
        const eased = easeOutCubic(progress);

        setCurationValues(
          CURATION_HIGHLIGHTS.map((item) =>
            Math.round(item.from + (item.to - item.from) * eased)
          )
        );

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startCounters();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="w-full overflow-x-clip bg-[#FAF8F5] text-[#1A1816]"
    >
      {/* ====================================================================
          SECTION 1: BAGIAN PEMBUKA (Editorial Architectural Collage Hero)
      ==================================================================== */}
      <section className="relative flex min-h-[720px] flex-col justify-between overflow-hidden border-b border-[#E5DFD5] bg-[#F3EFE6] pt-24 sm:pt-28 lg:min-h-[840px] lg:pt-32">
        {/* Aset 1 (Kiri Atas): Ranting botanikal artistik */}
        <motion.div
          initial={{ opacity: 0, x: -24, rotate: -3 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
          style={{ transformOrigin: 'top left' }}
          className="pointer-events-none absolute left-0 top-16 z-10 w-[160px] sm:top-20 sm:w-[230px] lg:w-[300px]"
        >
          <div className="aboutBranchSway">
            <Image
              src={ABOUT_IMAGES.heroBranch}
              alt=""
              aria-hidden="true"
              width={2304}
              height={1728}
              priority
              sizes="(max-width: 640px) 160px, (max-width: 1024px) 230px, 300px"
              referrerPolicy="no-referrer"
              className="h-auto w-full select-none object-contain opacity-90"
            />
          </div>
        </motion.div>

        {/* Aset 2 (Tengah Atas): Lampu gantung drum alabaster dan perunggu */}
        <div className="pointer-events-none absolute left-1/2 top-14 z-10 w-[150px] -translate-x-1/2 sm:top-16 sm:w-[200px] md:left-[47%] lg:w-[250px]">
          <motion.div
            initial={{ opacity: 0, y: -28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE_OUT_EXPO }}
          >
            <div className="aboutPendantSwing">
              <Image
                src={ABOUT_IMAGES.heroPendant}
                alt=""
                aria-hidden="true"
                width={2304}
                height={1728}
                priority
                sizes="(max-width: 640px) 150px, (max-width: 1024px) 200px, 250px"
                referrerPolicy="no-referrer"
                className="h-auto w-full select-none object-contain"
              />
            </div>
          </motion.div>
        </div>

        {/* Aset 3 (Sisi Kanan): Lukisan abstrak, lampu lantai kayu walnut, dan tirai linen tipis */}
        <motion.div
          initial={{ opacity: 0, x: 28 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
          className="pointer-events-none absolute right-0 top-16 z-10 hidden w-[300px] md:block lg:top-20 lg:w-[410px] xl:w-[460px]"
        >
          <Image
            src={ABOUT_IMAGES.heroRightScene}
            alt=""
            aria-hidden="true"
            width={1728}
            height={2304}
            priority
            sizes="(max-width: 1024px) 300px, (max-width: 1280px) 410px, 460px"
            referrerPolicy="no-referrer"
            className="h-auto w-full select-none object-contain"
          />
        </motion.div>

        {/* Blok Judul dan Deskripsi (Ruang Kosong Kiri-Tengah) */}
        <div className="relative z-30 mx-auto w-full max-w-[1280px] px-6 pt-24 sm:px-10 sm:pt-28 lg:px-14 lg:pt-32">
          <div className="mx-auto max-w-[540px] text-center md:mx-0 md:ml-[2%] md:max-w-[400px] md:text-left lg:ml-[5%] lg:max-w-[480px] xl:ml-[7%] xl:max-w-[540px]">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="font-serif text-[36px] leading-[1.08] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[46px] lg:text-[54px]"
            >
              Mengenal Archterior dan Peran Kami
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-5 font-sans text-[14.5px] leading-[1.7] text-[#5C5752] text-pretty sm:text-[15.5px]"
            >
              Archterior membantu Anda menemukan desainer interior yang sesuai
              dengan selera, kebutuhan, dan anggaran proyek Anda. Kami ingin
              membuat proses mencari desainer interior menjadi lebih mudah,
              praktis, dan terarah, sehingga Anda bisa lebih fokus mewujudkan
              ruang yang diinginkan.
            </motion.p>
          </div>
        </div>

        {/* Aset 4 (Bawah): Rangkaian sofa gelap, karpet jute bundar, meja kopi, dan kursi rotan */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.22, ease: EASE_OUT_EXPO }}
          className="pointer-events-none relative z-20 mx-auto -mt-2 w-full max-w-[1140px] px-4 pb-6 sm:-mt-6 lg:-mt-16 lg:pb-10"
        >
          <Image
            src={ABOUT_IMAGES.heroFurniture}
            alt="Rangkaian furnitur ruang tamu modern dengan sofa gelap, karpet jute bundar, meja samping walnut, meja kopi bundar, dan kursi rotan"
            width={2688}
            height={1512}
            priority
            sizes="(max-width: 1140px) 100vw, 1140px"
            referrerPolicy="no-referrer"
            className="-mt-[18%] h-auto w-full select-none object-contain"
          />
        </motion.div>
      </section>

      {/* ====================================================================
          SECTION 2: LATAR BELAKANG (Dual-Photo Editorial Split)
      ==================================================================== */}
      <section className="w-full bg-[#FDFCFA] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Kolom Kiri: Narasi */}
            <div className="lg:col-span-5">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#85807A]"
              >
                &bull; LATAR BELAKANG
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08,
                  ease: EASE_OUT_EXPO,
                }}
                className="mt-4 font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]"
              >
                Mencari Desainer Interior Kini Lebih Mudah
              </motion.h2>

              <div className="mt-7 space-y-5 font-sans text-[15px] leading-[1.78] text-[#635F5A] text-pretty sm:text-[15.5px]">
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.16,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  Menemukan desainer interior yang tepat bukanlah hal yang
                  mudah. Anda harus mencari berbagai studio, melihat banyak
                  portofolio, membandingkan gaya desain, hingga memastikan biaya
                  jasanya sesuai dengan anggaran.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.24,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  Karena itulah Archterior hadir untuk membantu Anda. Kami
                  mengumpulkan dan memilih desainer interior dari berbagai
                  studio, kemudian membantu mencocokkannya dengan kebutuhan,
                  selera desain, dan anggaran Anda. Dengan begitu, Anda tidak
                  perlu menghabiskan banyak waktu untuk mencari sendiri.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: 0.32,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="group mt-6 inline-flex cursor-pointer items-center gap-2 border-b border-[#1A1816]/40 pb-1.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all hover:border-[#1A1816] active:scale-[0.98]"
                >
                  <span>Lihat Cara Kerja Kami</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </button>
              </motion.div>
            </div>

            {/* Kolom Kanan: Ilustrasi Interior Transparan Tunggal */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.85,
                delay: 0.15,
                ease: EASE_OUT_EXPO,
              }}
              className="lg:col-span-7"
            >
              <div className="about-cutout-float">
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: TIGA HAL YANG MENJADI FOKUS KAMI (Uniform Editorial Cards + Line-Art Illustrations)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5DFD5] bg-[#F3EFE6] py-20 sm:py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          {/* Header Section (Tanpa Eyebrow) */}
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="font-serif text-[32px] leading-[1.12] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[40px] lg:text-[46px]"
            >
              Tiga Hal yang Menjadi Fokus Kami
            </motion.h2>
          </div>

          {/* Grid 3 Kartu Seragam Equal Height */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-7">
            {/* Kartu 1 */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="group flex flex-col rounded-2xl border border-[#E5DFD5] bg-[#FFFFFF] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A1816]/20 hover:shadow-[0_14px_32px_rgba(26,24,22,0.06)] md:p-10"
            >
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c_9202ed5d.webp"
                  alt="Ilustrasi desainer interior yang sedang menggambar denah ruang di meja kerja"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[0.8deg] group-hover:scale-[1.05]"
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
            </motion.article>

            {/* Kartu 2 */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.17, ease: EASE_OUT_EXPO }}
              className="group flex flex-col rounded-2xl border border-[#E5DFD5] bg-[#FFFFFF] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A1816]/20 hover:shadow-[0_14px_32px_rgba(26,24,22,0.06)] md:p-10"
            >
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c__1__a681b911.webp"
                  alt="Ilustrasi klien dan konsultan berdiskusi dengan moodboard dan kopi di meja bundar"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[0.8deg] group-hover:scale-[1.05]"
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
            </motion.article>

            {/* Kartu 3 */}
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.29, ease: EASE_OUT_EXPO }}
              className="group flex flex-col rounded-2xl border border-[#E5DFD5] bg-[#FFFFFF] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A1816]/20 hover:shadow-[0_14px_32px_rgba(26,24,22,0.06)] md:p-10"
            >
              <div className="mb-6 flex h-[180px] w-full items-center justify-center sm:h-[200px]">
                <Image
                  src="/assets/aistudio/Gemini_Generated_Image_ef8c02a5399dfc6c__2__c39dc73d.webp"
                  alt="Ilustrasi klien dan konsultan meninjau daftar rincian anggaran dan kalkulator bersama"
                  width={2304}
                  height={1728}
                  sizes="(max-width: 1024px) 80vw, 28vw"
                  referrerPolicy="no-referrer"
                  className="h-full w-auto max-w-[85%] object-contain mix-blend-multiply transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[0.8deg] group-hover:scale-[1.05]"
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
            </motion.article>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: STANDAR PEMILIHAN DESAINER (2-Column Moodboard Collage)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5DFD5] bg-[#FDFCFA] px-4 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Kolom Kiri: Moodboard Kolase Interior */}
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: -1.5, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5"
          >
            <div className="relative w-full rounded-none border-0 bg-transparent p-0 shadow-none">
              <Image
                src={ABOUT_IMAGES.curationMaterial}
                alt="Moodboard kolase desain interior dengan sketsa denah, potongan kayu beralur, kain tenun, foto ruang tamu hangat, dan potongan furnitur"
                width={1790}
                height={2240}
                sizes="(max-width: 1024px) 100vw, 480px"
                referrerPolicy="no-referrer"
                className="mx-auto block h-auto w-full max-w-[480px] object-contain transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
          </motion.div>

          {/* Kolom Kanan: Judul, Narasi, Metrik Rapat, dan Tombol Shortcut */}
          <div className="flex flex-col items-start lg:col-span-7">
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]"
            >
              Pilihan Desainer untuk Berbagai Kebutuhan Ruang
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-[560px] font-sans text-[15px] leading-[1.7] text-[#5C5752] text-pretty"
            >
              Archterior bekerja sama dengan berbagai desainer interior dan
              studio pilihan di Indonesia. Setiap desainer memiliki gaya,
              keahlian, dan pengalaman proyek yang berbeda. Mulai dari desain
              rumah, apartemen, hingga ruang komersial, kami membantu Anda
              menemukan desainer yang paling sesuai dengan kebutuhan proyek.
            </motion.p>

            {/* Daftar Metrik dengan Jarak Horizontal Rapat & Garis Memanjang */}
            <div ref={curationStatsRef} className="relative mt-8 w-full">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                className="pointer-events-none block h-px w-full origin-left bg-[#E5DFD5]"
              />

              {CURATION_HIGHLIGHTS.map((item, idx) => (
                <div key={item.label} className="relative">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.12 + idx * 0.1,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="grid grid-cols-1 items-center gap-y-2 py-6 sm:grid-cols-[140px_1fr] sm:gap-x-7"
                  >
                    <div>
                      <p className="font-serif text-[40px] leading-none text-[#1A1816] tabular-nums sm:text-[44px]">
                        {curationValues[idx]}
                        {item.suffix}
                      </p>
                      <p className="mt-1.5 font-sans text-[13px] font-medium text-[#1A1816]">
                        {item.label}
                      </p>
                    </div>

                    <p className="max-w-[400px] font-sans text-[14.5px] leading-[1.6] text-[#5C5752] text-pretty">
                      {item.description}
                    </p>
                  </motion.div>

                  <motion.span
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.1 + idx * 0.08,
                      ease: EASE_OUT_EXPO,
                    }}
                    className="pointer-events-none block h-px w-full origin-left bg-[#E5DFD5]"
                  />
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.32, ease: EASE_OUT_EXPO }}
            >
              <button
                type="button"
                onClick={() => onNavigate('designer')}
                className="group mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all hover:border-[#1A1816] hover:bg-[#FAF8F5] active:scale-[0.98]"
              >
                <span>Bandingkan 9 Desainer</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: AJAKAN PENUTUP (Rounded 2-Column Split Card CTA)
      ==================================================================== */}
      <section className="w-full border-t border-[#E5DFD5] bg-[#F3EFE6] px-4 py-16 sm:px-8 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
          className="group mx-auto grid min-h-[420px] max-w-[1280px] grid-cols-1 overflow-hidden rounded-[28px] shadow-[0_16px_48px_rgba(26,24,22,0.08)] lg:min-h-[460px] lg:grid-cols-2"
        >
          {/* Left Column: Warm Charcoal Text Panel */}
          <div className="flex flex-col items-start justify-center bg-[#1A1816] p-8 text-left sm:p-12 lg:p-16">
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="max-w-[460px] font-serif text-[32px] leading-[1.12] tracking-[-0.015em] text-[#FFFFFF] sm:text-[40px] lg:text-[44px]"
            >
              Wujudkan Ruang yang Nyaman Bersama Desainer yang Tepat
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.2, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-[440px] font-sans text-[14.5px] leading-[1.65] text-[#D5CFC7] sm:text-[15.5px]"
            >
              Jelajahi karakter gaya interior dan temukan studio desainer yang
              selaras dengan kebutuhan ruang serta anggaran proyek Anda.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.28, ease: EASE_OUT_EXPO }}
            >
              <button
                type="button"
                onClick={() => onNavigate('designer')}
                className="group/btn mt-8 inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full bg-[#FFFFFF] px-7 py-3.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#F2EFEA] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A1816]"
              >
                <span>Jelajahi Desainer</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* Right Column: 3D Isometric Interior Diorama */}
          <div className="relative min-h-[300px] overflow-hidden bg-[#EFECE6] sm:min-h-[360px] lg:min-h-full">
            <motion.div
              initial={{ scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
              className="absolute inset-0"
            >
              <Image
                src={ABOUT_IMAGES.closingBanner}
                alt="Diorama isometrik 3D ruang keluarga dan area kerja hangat bernuansa kayu dan krem"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </motion.div>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}
