'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import DesignerCard from '@/components/designers/DesignerCard';
import HomeAboutTeaser from '@/components/home/HomeAboutTeaser';
import type { DesignStyleId } from '@/components/pages/PortfolioPage';
import { DESIGNERS, type Designer } from '@/data/designers';

interface HomeProcessStep {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const HOME_PROCESS_STEPS: readonly HomeProcessStep[] = [
  {
    id: 'tahap-1',
    badge: '01',
    title: 'Bandingkan Gaya & Desainer',
    description:
      'Temukan 18 desainer interior dalam 6 pilihan gaya desain: Mid-Century, Neo-Classic, Tropical Minimalist, Japandi, Industrial Modern, dan Modern Luxury. Masukkan pilihan Anda ke daftar Bandingkan untuk melihat estimasi proyek dan biaya desainnya sekaligus.',
    image: '/assets/interiors/image_9345ed63.png',
    alt: 'Ilustrasi klien di depan laptop membandingkan tiga denah ruang',
  },
  {
    id: 'tahap-2',
    badge: '02',
    title: 'Isi Rincian Properti & Anggaran',
    description:
      'Lengkapi luas tanah, luas bangunan, fasilitas yang dibutuhkan, serta kisaran anggaran Anda. Satu formulir rincian proyek langsung dikirim ke Tim Archterior lewat WhatsApp.',
    image: '/assets/interiors/image_9fa753c8.png',
    alt: 'Ilustrasi klien mengisi lembar checklist brief dan denah rumah dengan pena',
  },
  {
    id: 'tahap-3',
    badge: '03',
    title: 'Sesi Perkenalan dengan Studio',
    description:
      'Tim Archterior mengecek ketersediaan jadwal dan ruang lingkup proyek, lalu menjadwalkan pertemuan awal langsung dengan desainer pilihan Anda tanpa biaya rekomendasi.',
    image: '/assets/interiors/image_d2cbc8d8.png',
    alt: 'Ilustrasi arsitek dan klien berdiskusi melihat buku portofolio dan denah ruang',
  },
  {
    id: 'tahap-4',
    badge: '04',
    title: 'Lanjut ke Proposal & Kontrak',
    description:
      'Setelah menemukan arsitek yang cocok, Anda langsung menerima penawaran resmi, gambar kerja teknis, dan jadwal eksekusi dari studio terpilih.',
    image: '/assets/interiors/image_8a4d7595.png',
    alt: 'Ilustrasi arsitek membawa tabung gambar kerja dan klien memegang dokumen berjabat tangan',
  },
];

interface StudioSectionsProps {
  onSelectStyleCategory: (styleId: DesignStyleId) => void;
  onViewDirectory: () => void;
  onViewHowItWorks: () => void;
  onViewAbout: () => void;
}

const findDesigner = (prefix: string): Designer =>
  DESIGNERS.find((d) => d.prefix === prefix) ?? DESIGNERS[0];

/**
 * 3 staggered columns of 6 featured principals (Agatha, Roland, Eko, Santi, Denny, Shirley).
 * Alternating short (260px) and tall (400px) cards keep all 3 columns flush top and bottom.
 */
const FEATURED_BENTO_COLUMNS: {
  designer: Designer;
  heightClass: string;
  styleId: DesignStyleId;
  styleLabel: string;
}[][] = [
  [
    {
      designer: findDesigner('agatha'),
      heightClass: 'h-[260px]',
      styleId: 'mid-century-contemporary',
      styleLabel: 'Mid-Century & Contemporary',
    },
    {
      designer: findDesigner('santi'),
      heightClass: 'h-[400px]',
      styleId: 'mid-century-contemporary',
      styleLabel: 'Mid-Century & Contemporary',
    },
  ],
  [
    {
      designer: findDesigner('roland'),
      heightClass: 'h-[400px]',
      styleId: 'neo-classic',
      styleLabel: 'Neo-Classic',
    },
    {
      designer: findDesigner('denny'),
      heightClass: 'h-[260px]',
      styleId: 'tropical-minimalist',
      styleLabel: 'Tropical Minimalist',
    },
  ],
  [
    {
      designer: findDesigner('eko'),
      heightClass: 'h-[260px]',
      styleId: 'tropical-minimalist',
      styleLabel: 'Tropical Minimalist',
    },
    {
      designer: findDesigner('shirley'),
      heightClass: 'h-[400px]',
      styleId: 'neo-classic',
      styleLabel: 'Neo-Classic',
    },
  ],
];

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const SCROLL_VIEWPORT = { once: true, amount: 0.2 } as const;

export default function StudioSections({
  onSelectStyleCategory,
  onViewDirectory,
  onViewHowItWorks,
  onViewAbout,
}: StudioSectionsProps) {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <>
      {/* ====================================================================
          SEKSI 01: DESAINER INTERIOR PILIHAN (6-Card Staggered Bento Grid)
      ==================================================================== */}
      <section
        id="featured-designers"
        className="bg-[#F2EFEA] px-6 py-24 text-[#1A1816] md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          {/* Split Editorial Header */}
          <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.65, delay: 0, ease: EASE_OUT_EXPO }}
              className="text-left"
            >
              <h2 className="max-w-xl font-serif text-[36px] leading-[1.12] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]">
                Karya &amp; Desainer Pilihan
              </h2>

              <p className="mt-3 max-w-xl text-left font-sans text-[13.5px] leading-relaxed text-[#635F5A]">
                Temukan desainer interior pilihan dari berbagai studio terbaik
                di Indonesia, dengan karakter desain dan kisaran anggaran yang
                disesuaikan dengan kebutuhan proyek Anda.
              </p>
            </motion.div>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
              onClick={onViewDirectory}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#1A1816] px-6 py-2.5 font-sans text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]"
            >
              <span>Lihat Semua</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </motion.button>
          </div>

          {/* Staggered 3-Column Bento Grid (Flush Top & Bottom) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURED_BENTO_COLUMNS.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {column.map(
                  ({ designer, heightClass, styleId, styleLabel }, cardIdx) => (
                    <motion.div
                      key={designer.id}
                      initial={{ opacity: 0, y: 26, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.18 }}
                      transition={{
                        duration: 0.7,
                        delay: colIdx * 0.1 + cardIdx * 0.08,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <div className="transition-transform duration-300 hover:-translate-y-1">
                        <DesignerCard
                          designer={designer}
                          onSelect={() => onSelectStyleCategory(styleId)}
                          onClickAction={() => onSelectStyleCategory(styleId)}
                          styleLabel={styleLabel}
                          variant="bento"
                          sizeClass={heightClass}
                          imageSizes="(max-width: 768px) 100vw, 33vw"
                        />
                      </div>
                    </motion.div>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEKSI 02: CARA KERJA ARCHTERIOR (Open 4-Column Editorial Layout)
      ==================================================================== */}
      <section
        id="cara-kerja"
        className="bg-[#FFFFFF] py-20 text-[#1A1816] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          {/* Open Panel With Hairline Outer Left/Right Lines */}
          <div className="border-x border-[#DFDBD4]/60">
            {/* Centered Editorial Section Title */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="px-6 pb-12 pt-4 text-center sm:px-10 sm:pb-14 sm:pt-6"
            >
              <h2 className="mx-auto max-w-2xl font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]">
                Dari Pilih Gaya hingga Kontrak Studio
              </h2>
            </motion.div>

            {/* 4-Column Grid With Hairline Vertical Dividers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {HOME_PROCESS_STEPS.map((step, index) => {
                const isActive = activeStepIndex === index;
                const borderClasses = [
                  index < 3
                    ? 'border-b border-[#DFDBD4]/60 lg:border-b-0'
                    : '',
                  index < 2
                    ? 'sm:border-b sm:border-[#DFDBD4]/60'
                    : 'sm:border-b-0',
                  index % 2 === 0 ? 'sm:border-r sm:border-[#DFDBD4]/60' : '',
                  index < 3
                    ? 'lg:border-r lg:border-[#DFDBD4]/60'
                    : 'lg:border-r-0',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <motion.article
                    key={step.id}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.1,
                      ease: EASE_OUT_EXPO,
                    }}
                    onMouseEnter={() => setActiveStepIndex(index)}
                    onClick={() => setActiveStepIndex(index)}
                    className={`group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden px-6 pb-8 pt-2 transition-colors duration-300 hover:bg-[#F3EFE6]/60 sm:px-7 sm:pb-10 lg:px-8 ${borderClasses} ${
                      isActive ? 'bg-[#FAF8F5]/70' : 'bg-transparent'
                    }`}
                  >
                    <div>
                      {/* Editorial Serif Step Numeral */}
                      <span
                        className={`block font-serif text-[28px] leading-none tracking-[-0.02em] tabular-nums transition-all duration-300 group-hover:translate-x-1 md:text-[32px] ${
                          isActive
                            ? 'text-[#1A1816]'
                            : 'text-[#A39E96] group-hover:text-[#1A1816]'
                        }`}
                      >
                        {step.badge}
                      </span>

                      {/* Clean Whitespace Above Step Title */}
                      <h3 className="mt-8 font-sans text-[17px] font-semibold leading-snug text-[#1A1816]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-left font-sans text-[14px] leading-relaxed text-[#5C5752]">
                        {step.description}
                      </p>
                    </div>

                    {/* Transparent Blended Illustration (No Box, No Border) */}
                    <div className="mt-8 flex aspect-[4/3] w-full items-center justify-center">
                      <Image
                        src={step.image}
                        alt={step.alt}
                        width={1152}
                        height={864}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.05] transition-transform duration-300 group-hover:-translate-y-1 ${
                          isActive ? 'scale-[1.02]' : 'scale-100'
                        }`}
                      />
                    </div>

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#1A1816] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                    />
                  </motion.article>
                );
              })}
            </div>
          </div>

          {/* Centered Secondary Action Button Below the 4 Columns */}
          <div className="mt-12 flex justify-center sm:mt-14">
            <button
              type="button"
              onClick={onViewHowItWorks}
              className="group inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-7 py-3 font-sans text-[14px] font-medium text-[#1A1816] transition-all duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <span>Pelajari Alur Lengkap</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEKSI 03: PLATFORM REKOMENDASI INDEPENDEN (Home About Teaser)
      ==================================================================== */}
      <HomeAboutTeaser onLearnMore={onViewAbout} />
    </>
  );
}
