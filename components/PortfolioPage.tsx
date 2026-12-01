'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import type { PageId } from '@/components/Header';
import {
  BUDGET_FILTER_OPTIONS,
  DESIGNERS,
  DIRECTORY_HERO_BG,
  type BudgetFilterOption,
  type Designer,
} from '@/src/data/designers';

interface PortfolioPageProps {
  onNavigate: (page: PageId) => void;
  onSelectDesigner: (designer: Designer) => void;
  onOpenGallery: (designer: Designer) => void;
}

type QuickStyleOption =
  | 'All'
  | 'Contemporary'
  | 'Tropical Modern'
  | 'Mid-Century'
  | 'Classic Luxury';

const QUICK_STYLE_OPTIONS: QuickStyleOption[] = [
  'All',
  'Contemporary',
  'Tropical Modern',
  'Mid-Century',
  'Classic Luxury',
];

function matchesQuickStyle(
  designer: Designer,
  styleFilter: QuickStyleOption
): boolean {
  if (styleFilter === 'All') return true;
  const combined =
    `${designer.styleCategory} ${designer.styles.join(' ')}`.toLowerCase();

  switch (styleFilter) {
    case 'Contemporary':
      return combined.includes('contemporary');
    case 'Tropical Modern':
      return (
        combined.includes('tropical') ||
        designer.styleCategory === 'Tropical & Warm Modern'
      );
    case 'Mid-Century':
      return combined.includes('mid-century');
    case 'Classic Luxury':
      return (
        combined.includes('classic') ||
        designer.styleCategory === 'Modern Classic & Luxury'
      );
    default:
      return true;
  }
}

export default function PortfolioPage({
  onNavigate,
  onSelectDesigner,
  onOpenGallery,
}: PortfolioPageProps) {
  const [selectedStyle, setSelectedStyle] = useState<QuickStyleOption>('All');
  const [selectedBudget, setSelectedBudget] =
    useState<BudgetFilterOption>('Semua Budget');

  const filteredDesigners = DESIGNERS.filter((designer) => {
    const matchesStyle = matchesQuickStyle(designer, selectedStyle);
    const matchesBudget =
      selectedBudget === 'Semua Budget' ||
      designer.budgetFilter === selectedBudget;
    return matchesStyle && matchesBudget;
  });

  const hasActiveFilter =
    selectedStyle !== 'All' || selectedBudget !== 'Semua Budget';

  const handleResetFilters = () => {
    setSelectedStyle('All');
    setSelectedBudget('Semua Budget');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#F2EDE4] text-[#4A3A34]"
    >
      {/* ====================================================================
          1. DIRECTORY HERO BANNER (Warm Moody Espresso)
      ==================================================================== */}
      <section className="relative min-h-[430px] w-full overflow-hidden bg-[#4A3A34] pb-20 pt-36">
        <div className="absolute inset-0 z-0">
          <Image
            src={DIRECTORY_HERO_BG}
            alt="Direktori prinsipal arsitek dan desainer interior terkurasi ARCHTERIOR"
            fill
            priority
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(100deg, rgba(44, 33, 29, 0.94) 0%, rgba(74, 58, 52, 0.78) 55%, rgba(74, 58, 52, 0.48) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-36"
            style={{
              background:
                'linear-gradient(180deg, rgba(44, 33, 29, 0.65) 0%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.2em] text-[#D0AE92]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors duration-200 hover:text-[#F9F2E4] focus-visible:outline-none focus-visible:underline"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-[#D0AE92]/60">
              /
            </span>
            <span className="text-[#F9F2E4]">Direktori Arsitek</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 mt-6 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
              8 PRINSIPAL DESAINER INTERIOR TERKURASI
            </p>
            <h1 className="max-w-3xl font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#F9F2E4] text-balance sm:text-[48px] lg:text-[54px]">
              Direktori Arsitek &amp; Desainer Interior
            </h1>
            <p className="mt-5 max-w-2xl font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE] sm:text-[16px]">
              Telusuri 8 prinsipal desainer interior terkemuka di Indonesia
              berdasarkan karakter estetika dan skala anggaran proyek yang
              transparan—klik foto atau ikon panah untuk menjelajahi galeri
              karya lengkap setiap prinsipal.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. QUICK HORIZONTAL SCROLLABLE FILTER BAR & POLAROID SPLIT GRID
      ==================================================================== */}
      <section className="bg-[#F2EDE4] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          {/* Quick Scrollable Filter Bar */}
          <div className="rounded-2xl border border-[#E6DFD5] bg-[#FAF8F5] p-5 shadow-[0_2px_12px_rgba(36,27,23,0.04)] sm:p-6">
            <div className="space-y-4">
              {/* Row 1: Design Style Quick Filter */}
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-4">
                <span className="shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#75655A] sm:w-32">
                  Design Style
                </span>
                <div
                  role="group"
                  aria-label="Filter Design Style"
                  className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-0.5"
                >
                  {QUICK_STYLE_OPTIONS.map((option) => {
                    const isActive = selectedStyle === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedStyle(option)}
                        aria-pressed={isActive}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-sans text-[13px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] ${
                          isActive
                            ? 'bg-[#241B17] text-[#FAF8F5]'
                            : 'border border-[#E6DFD5] bg-[#F2EDE4]/70 text-[#5C4D44] hover:border-[#241B17] hover:text-[#241B17]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Budget Range Quick Filter */}
              <div className="flex flex-col gap-2.5 border-t border-[#E6DFD5] pt-4 sm:flex-row sm:items-center sm:gap-4">
                <span className="shrink-0 font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#75655A] sm:w-32">
                  Budget Range
                </span>
                <div
                  role="group"
                  aria-label="Filter Budget Range"
                  className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-0.5"
                >
                  {BUDGET_FILTER_OPTIONS.map((option) => {
                    const isActive = selectedBudget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedBudget(option)}
                        aria-pressed={isActive}
                        className={`shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 font-sans text-[13px] font-medium tabular-nums transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] ${
                          isActive
                            ? 'bg-[#241B17] text-[#FAF8F5]'
                            : 'border border-[#E6DFD5] bg-[#F2EDE4]/70 text-[#5C4D44] hover:border-[#241B17] hover:text-[#241B17]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Result Counter + Reset Action */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD5] pt-4">
              <p
                aria-live="polite"
                className="font-sans text-[13.5px] font-medium text-[#241B17] tabular-nums"
              >
                Menampilkan {filteredDesigners.length} dari {DESIGNERS.length}{' '}
                Prinsipal
              </p>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[13px] font-medium text-[#75655A] transition-colors hover:text-[#241B17]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Filter</span>
                </button>
              )}
            </div>
          </div>

          {/* Horizontal Polaroid Split-Card Grid (1-col mobile/tablet, 2-col xl desktop) */}
          {filteredDesigners.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
              {filteredDesigners.map((designer) => (
                <DesignerCard
                  key={designer.id}
                  designer={designer}
                  onSelect={onSelectDesigner}
                  onOpenGallery={onOpenGallery}
                  variant="directory"
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-[#E6DFD5] bg-[#FAF8F5] px-6 py-16 text-center">
              <p className="font-serif text-[26px] text-[#241B17]">
                Belum Ada Prinsipal yang Cocok dengan Kombinasi Filter Ini
              </p>
              <p className="mx-auto mt-2.5 max-w-md font-sans text-[14.5px] leading-relaxed text-[#5C4D44]">
                Coba ubah pilihan Design Style atau Budget Range, atau serahkan
                kurasi rekomendasi langsung kepada tim Archterior.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4A3A34] px-6 py-3 font-sans text-[14px] font-medium text-[#F9F2E4] transition-colors hover:bg-[#77574A]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset Semua Filter</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#4A3A34]/35 px-6 py-3 font-sans text-[14px] font-medium text-[#4A3A34] transition-colors hover:border-[#4A3A34] hover:bg-[#4A3A34]/5"
                >
                  <span>Minta Rekomendasi Kurator</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          3. MATCHMAKING CTA BANNER
      ==================================================================== */}
      <section className="bg-[#F2EDE4] px-6 pb-20 md:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#4A3A34] p-10 text-[#F9F2E4] md:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-20"
            style={{
              background:
                'radial-gradient(circle, #D0AE92 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
                PENDAMPINGAN KURATORIAL GRATIS
              </p>
              <h2 className="mb-3 mt-2 font-serif text-[34px] leading-[1.14] text-[#F9F2E4] text-balance sm:text-[42px]">
                Belum Yakin Prinsipal Mana yang Paling Tepat?
              </h2>
              <p className="font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE]">
                Kirim brief singkat ruang dan anggaran proyek Anda—tim kurator
                Archterior akan menyusun shortlist 2–3 prinsipal yang paling
                selaras tanpa biaya konsultasi awal.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-8 py-4 font-sans text-[15px] font-medium text-[#F9F2E4] shadow-[0_12px_30px_rgba(24,16,13,0.34)] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
            >
              <span>Mulai Konsultasi Pencocokan</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
