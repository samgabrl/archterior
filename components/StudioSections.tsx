'use client';

import { ArrowRight } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import HomeAboutTeaser from '@/components/HomeAboutTeaser';
import type { DesignStyleId } from '@/components/PortfolioPage';
import {
  DESIGNERS,
  MATCHMAKING_STEPS,
  type Designer,
} from '@/src/data/designers';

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
  return (
    <>
      {/* ====================================================================
          SEKSI 01: PRINSIPAL DESAINER TERKURASI (6-Card Staggered Bento Grid)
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
          SEKSI 02: CARA KERJA ARCHTERIOR (4-Step Matchmaking Process)
      ==================================================================== */}
      <section
        id="cara-kerja"
        className="bg-[#FAF8F5] py-20 text-[#1A1816] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="max-w-xl font-serif text-[32px] leading-[1.15] text-[#1A1816] text-balance sm:text-[42px]">
                Empat Langkah Menuju Arsitek Interior yang Paling Tepat
              </h2>
            </div>

            <button
              type="button"
              onClick={onViewHowItWorks}
              className="group inline-flex w-fit shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[14px] font-medium text-[#1A1816] transition-all duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
            >
              <span>Pelajari Alur Lengkap</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MATCHMAKING_STEPS.map((step) => (
              <article
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E1DA] bg-[#FFFFFF] p-7 transition-colors duration-200 hover:border-[#1A1816]/30"
              >
                <div>
                  <span className="font-serif text-[32px] leading-none text-[#1A1816] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-5 font-serif text-[22px] leading-snug text-[#1A1816]">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14.5px] font-light leading-relaxed text-[#635F5A]">
                    {step.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E5E1DA] pt-4">
                  <p className="font-sans text-[12px] tracking-[0.04em] text-[#85807A]">
                    {step.deliverable}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SEKSI 03: KURATOR INDEPENDEN (Home About Teaser)
      ==================================================================== */}
      <HomeAboutTeaser onLearnMore={onViewAbout} />
    </>
  );
}
