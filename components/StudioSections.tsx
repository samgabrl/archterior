'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import HomeAboutTeaser from '@/components/HomeAboutTeaser';
import type { DesignStyleId } from '@/components/PortfolioPage';
import { DESIGNERS, type Designer } from '@/src/data/designers';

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
    badge: 'Tahap 1',
    title: 'Bandingkan Gaya & Desainer',
    description:
      'Jelajahi 9 interior desainer dari gaya Mid-Century, Neo-Classic, dan Tropical Minimalist. Masukkan pilihan Anda ke daftar Bandingkan untuk melihat estimasi proyek dan fee desainnya sekaligus.',
    image: '/assets/aistudio/image_9345ed63.png',
    alt: 'Ilustrasi klien di depan laptop membandingkan tiga denah ruang',
  },
  {
    id: 'tahap-2',
    badge: 'Tahap 2',
    title: 'Isi Brief Properti & Budget',
    description:
      'Lengkapi luas tanah, luas bangunan, fasilitas yang dibutuhkan, serta kisaran anggaran Anda. Satu formulir brief langsung dikirim ke Tim Archterior lewat WhatsApp.',
    image: '/assets/aistudio/image_9fa753c8.png',
    alt: 'Ilustrasi klien mengisi lembar checklist brief dan denah rumah dengan pena',
  },
  {
    id: 'tahap-3',
    badge: 'Tahap 3',
    title: 'Sesi Perkenalan dengan Studio',
    description:
      'Tim Archterior mengecek ketersediaan jadwal dan ruang lingkup proyek, lalu menjadwalkan pertemuan awal langsung dengan desainer pilihan Anda tanpa biaya rekomendasi.',
    image: '/assets/aistudio/image_d2cbc8d8.png',
    alt: 'Ilustrasi arsitek dan klien berdiskusi melihat buku portofolio dan denah ruang',
  },
  {
    id: 'tahap-4',
    badge: 'Tahap 4',
    title: 'Lanjut ke Proposal & Kontrak',
    description:
      'Setelah menemukan arsitek yang cocok, Anda langsung menerima penawaran resmi, gambar kerja blueprint, dan jadwal eksekusi dari studio terpilih.',
    image: '/assets/aistudio/image_8a4d7595.png',
    alt: 'Ilustrasi arsitek membawa tabung blueprint dan klien memegang dokumen berjabat tangan',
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
          SEKSI 01: INTERIOR DESAINER PILIHAN (6-Card Staggered Bento Grid)
      ==================================================================== */}
      <section
        id="featured-designers"
        className="bg-[#F2EFEA] px-6 py-24 text-[#1A1816] md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          {/* Split Editorial Header */}
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-xl font-serif text-[36px] leading-[1.12] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]">
                Gaya Desain Interior
              </h2>
            </div>

            <div className="flex max-w-md flex-col items-start gap-4 md:items-end md:text-right">
              <button
                type="button"
                onClick={onViewDirectory}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#1A1816] px-6 py-2.5 font-sans text-sm font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]"
              >
                <span>View All</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <p className="font-sans text-[13.5px] leading-relaxed text-[#635F5A]">
                Temukan desainer interior pilihan dari berbagai studio terbaik
                di Indonesia, dengan karakter desain dan kisaran anggaran yang
                disesuaikan dengan kebutuhan proyek Anda.
              </p>
            </div>
          </div>

          {/* Staggered 3-Column Bento Grid (Flush Top & Bottom) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURED_BENTO_COLUMNS.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {column.map(({ designer, heightClass, styleId, styleLabel }) => (
                  <DesignerCard
                    key={designer.id}
                    designer={designer}
                    onSelect={() => onSelectStyleCategory(styleId)}
                    onClickAction={() => onSelectStyleCategory(styleId)}
                    styleLabel={styleLabel}
                    variant="bento"
                    sizeClass={heightClass}
                    imageSizes="(max-width: 768px) 100vw, 33vw"
                  />
                ))}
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
            <div className="px-6 pb-12 pt-4 text-center sm:px-10 sm:pb-14 sm:pt-6">
              <h2 className="mx-auto max-w-2xl font-serif text-[32px] leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[42px] lg:text-[46px]">
                Dari Pilih Gaya hingga Kontrak Studio
              </h2>
            </div>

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
                  <article
                    key={step.id}
                    onMouseEnter={() => setActiveStepIndex(index)}
                    onClick={() => setActiveStepIndex(index)}
                    className={`group flex h-full cursor-pointer flex-col justify-between px-6 pb-8 pt-2 transition-colors duration-300 sm:px-7 sm:pb-10 lg:px-8 ${borderClasses} ${
                      isActive ? 'bg-[#FAF8F5]/70' : 'bg-transparent'
                    }`}
                  >
                    <div>
                      {/* Step Square-Rounded Button */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveStepIndex(index);
                        }}
                        aria-pressed={isActive}
                        className={`inline-flex cursor-pointer items-center rounded-lg border px-3 py-1.5 font-sans text-[12px] font-medium tracking-[0.01em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 ${
                          isActive
                            ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                            : 'border-[#DFDBD4]/80 bg-[#F2EFEA] text-[#5C5752] hover:border-[#1A1816]/35 hover:text-[#1A1816]'
                        }`}
                      >
                        {step.badge}
                      </button>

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
                        className={`h-full w-full object-contain mix-blend-multiply brightness-[1.06] contrast-[1.05] transition-transform duration-300 ${
                          isActive ? 'scale-[1.02]' : 'scale-100'
                        }`}
                      />
                    </div>
                  </article>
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
