'use client';

import { ArrowRight } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import HomeAboutTeaser from '@/components/HomeAboutTeaser';
import {
  DESIGNERS,
  MATCHMAKING_STEPS,
  type Designer,
} from '@/src/data/designers';

interface StudioSectionsProps {
  onSelectDesigner: (designer: Designer) => void;
  onViewDirectory: () => void;
  onViewHowItWorks: () => void;
  onViewAbout: () => void;
  onStartConsultation: () => void;
}

const findDesigner = (prefix: string): Designer =>
  DESIGNERS.find((d) => d.prefix === prefix) ?? DESIGNERS[0];

/**
 * 3 staggered columns of 6 featured principals (Agatha, Roland, Eko, Santi, Denny, Shirley).
 * Alternating short (260px) and tall (400px) cards keep all 3 columns flush top and bottom.
 */
const FEATURED_BENTO_COLUMNS: { designer: Designer; heightClass: string }[][] =
  [
    [
      {
        designer: findDesigner('agatha'),
        heightClass: 'h-[260px]',
      },
      {
        designer: findDesigner('santi'),
        heightClass: 'h-[400px]',
      },
    ],
    [
      {
        designer: findDesigner('roland'),
        heightClass: 'h-[400px]',
      },
      {
        designer: findDesigner('denny'),
        heightClass: 'h-[260px]',
      },
    ],
    [
      {
        designer: findDesigner('eko'),
        heightClass: 'h-[260px]',
      },
      {
        designer: findDesigner('shirley'),
        heightClass: 'h-[400px]',
      },
    ],
  ];

export default function StudioSections({
  onSelectDesigner,
  onViewDirectory,
  onViewHowItWorks,
  onViewAbout,
  onStartConsultation,
}: StudioSectionsProps) {
  return (
    <>
      {/* ====================================================================
          SEKSI 01: PRINSIPAL DESAINER TERKURASI (6-Card Staggered Bento Grid)
      ==================================================================== */}
      <section
        id="featured-designers"
        className="bg-[#F9F2E4] px-6 py-24 text-[#4A3A34] md:px-12"
      >
        <div className="mx-auto max-w-7xl">
          {/* Split Editorial Header */}
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-2 font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-[#A8836C]">
                01. PRINSIPAL DESAINER TERKURASI
              </p>
              <h2 className="max-w-xl font-serif text-[36px] leading-[1.12] text-[#4A3A34] text-balance sm:text-[42px] lg:text-[46px]">
                Prinsipal Desainer Terkurasi
              </h2>
            </div>

            <div className="flex max-w-sm flex-col items-start gap-4 md:items-end md:text-right">
              <button
                type="button"
                onClick={onViewDirectory}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#4A3A34] px-6 py-2.5 font-sans text-sm font-medium text-[#F9F2E4] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F2E4]"
              >
                <span>View All (8)</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <p className="font-sans text-[13.5px] leading-relaxed text-[#77574A]">
                Enam prinsipal pilihan dari direktori 8 desainer interior
                terbaik Indonesia dengan transparansi karakter gaya dan rentang
                anggaran proyek.
              </p>
            </div>
          </div>

          {/* Staggered 3-Column Bento Grid (Flush Top & Bottom) */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURED_BENTO_COLUMNS.map((column, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-5">
                {column.map(({ designer, heightClass }) => (
                  <DesignerCard
                    key={designer.id}
                    designer={designer}
                    onSelect={onSelectDesigner}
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
        className="bg-[#77574A] py-20 text-[#F9F2E4] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-[#D0AE92]">
                02. CARA KERJA ARCHTERIOR
              </p>
              <h2 className="mt-3 max-w-xl font-serif text-[32px] leading-[1.15] text-[#F9F2E4] text-balance sm:text-[42px]">
                Empat Langkah Menuju Arsitek Interior yang Paling Tepat
              </h2>
            </div>

            <button
              type="button"
              onClick={onViewHowItWorks}
              className="group inline-flex w-fit shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-[#EBD7BE]/40 px-6 py-3 font-sans text-[14px] font-medium text-[#F9F2E4] transition-all duration-200 hover:border-[#F9F2E4] hover:bg-[#F9F2E4] hover:text-[#4A3A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
            >
              <span>Pelajari Alur Lengkap</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {MATCHMAKING_STEPS.map((step) => (
              <article
                key={step.number}
                className="flex flex-col justify-between rounded-2xl border border-[#EBD7BE]/20 bg-[#4A3A34]/35 p-7 transition-colors duration-200 hover:border-[#EBD7BE]/40 hover:bg-[#4A3A34]/50"
              >
                <div>
                  <span className="font-serif text-[32px] leading-none text-[#D0AE92] tabular-nums">
                    {step.number}.
                  </span>
                  <h3 className="mt-5 font-serif text-[22px] leading-snug text-[#F9F2E4]">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14.5px] font-light leading-relaxed text-[#EBD7BE]">
                    {step.shortDescription}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EBD7BE]/15 pt-4">
                  <p className="font-sans text-[12px] tracking-[0.04em] text-[#D0AE92]">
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

      {/* ====================================================================
          SEKSI 04: BOTTOM CTA BANNER (Dark Espresso Rounded Card)
      ==================================================================== */}
      <section id="cta-pencocokan" className="bg-[#F9F2E4] pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
          <div className="relative overflow-hidden rounded-3xl bg-[#4A3A34] px-7 py-14 text-[#F9F2E4] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20"
              style={{
                background:
                  'radial-gradient(circle, #D0AE92 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-sans text-[12px] font-medium uppercase tracking-[0.2em] text-[#D0AE92]">
                  04. MULAI PENCOCOKAN ANDA
                </p>
                <h2 className="mt-3 font-serif text-[34px] leading-[1.14] text-[#F9F2E4] text-balance sm:text-[42px] lg:text-[44px]">
                  Bingung Memilih Arsitek yang Tepat?
                </h2>
                <p className="mt-4 max-w-2xl font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE]">
                  Ceritakan karakter ruang, referensi gaya, serta estimasi
                  budget proyek Anda—tim kurator Archterior akan merekomendasikan
                  prinsipal terbaik secara gratis.
                </p>
              </div>

              <button
                type="button"
                onClick={onStartConsultation}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-8 py-4 font-sans text-[15px] font-medium text-[#F9F2E4] shadow-[0_12px_30px_rgba(24,16,13,0.35)] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <span>Mulai Konsultasi Pencocokan</span>
                <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
