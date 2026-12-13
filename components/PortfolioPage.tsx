'use client';

import { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Circle } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import type { PageId } from '@/components/Header';
import {
  DESIGNERS,
  DIRECTORY_HERO_BG,
  type Designer,
} from '@/src/data/designers';

interface PortfolioPageProps {
  onNavigate: (page: PageId) => void;
  onSelectDesigner: (designer: Designer) => void;
  onOpenGallery: (designer: Designer) => void;
}

type DesignStyleId =
  | 'neo-classic'
  | 'tropical-minimalist'
  | 'mid-century-contemporary';

type ActiveCategory = DesignStyleId | 'all' | null;

interface DesignStyleGroup {
  id: DesignStyleId;
  shortLabel: string;
  rowLabel: string;
  title: string;
  tags: readonly string[];
  leftImage: {
    src: string;
    alt: string;
  };
  rightImage: {
    src: string;
    alt: string;
  };
  designerIds: readonly string[];
}

const DESIGN_STYLE_GROUPS: readonly DesignStyleGroup[] = [
  {
    id: 'neo-classic',
    shortLabel: 'Neo-Classic',
    rowLabel: '01 — Neo-Classic · 3 Desainer',
    title: 'Neo-Classic: Proporsi Simetris dan Kemewahan Klasik yang Abadi',
    tags: ['Simetris', 'Moulding', 'Timeless', 'Elegan'],
    leftImage: {
      src: '/assets/aistudio/compressed_1797172806505_f51065fe.webp',
      alt: 'Ruang tamu bergaya Neo-Classic dengan wall moulding putih, sofa melengkung krem, dan pintu lengkung elegan',
    },
    rightImage: {
      src: '/assets/aistudio/compressed_1797172808137_5fa127ea.webp',
      alt: 'Detail interior Neo-Classic dengan panel dinding krem, slab marmer travertine, dan lampu dinding ramping',
    },
    designerIds: ['shirley-gouw', 'roland-adam', 'vivianne-faye'],
  },
  {
    id: 'tropical-minimalist',
    shortLabel: 'Tropical Minimalist',
    rowLabel: '02 — Tropical Minimalist · 3 Desainer',
    title:
      'Tropical Minimalist: Garis Bersih dengan Material Alami dan Cahaya Tropis',
    tags: ['Tropis', 'Natural', 'Minimalis', 'Tenang'],
    leftImage: {
      src: '/assets/aistudio/compressed_1797172808864_fd0677e4.webp',
      alt: 'Ruang keluarga bergaya Tropical Minimalist dengan dinding beton ekspos, jendela kaca tinggi, dan tanaman hijau tropis',
    },
    rightImage: {
      src: '/assets/aistudio/compressed_1797172809640_28c094ae.webp',
      alt: 'Sudut ruang hangat Tropical Minimalist dengan panel kayu gelap, lampu gantung rotan, dan meja kayu solid',
    },
    designerIds: ['denny-gondo', 'eko-priharseno', 'revano-satria'],
  },
  {
    id: 'mid-century-contemporary',
    shortLabel: 'Mid-Century & Contemporary',
    rowLabel: '03 — Mid-Century & Contemporary · 2 Desainer',
    title:
      'Mid-Century & Contemporary: Hangatnya Garis Geometris dan Tekstur Modern',
    tags: ['Geometris', 'Hangat', 'Eklektik', 'Modern'],
    leftImage: {
      src: '/assets/aistudio/compressed_1797172810412_7f189620.webp',
      alt: 'Ruang keluarga Mid-Century & Contemporary dengan plafon kayu miring, sofa kulit cokelat, dan kursi aksen ikonik',
    },
    rightImage: {
      src: '/assets/aistudio/compressed_1797172807359_97636420.webp',
      alt: 'Detail ruang Mid-Century & Contemporary dengan dinding kisi kayu vertikal, sofa hijau zaitun, dan lukisan geometris',
    },
    designerIds: ['agatha-carolina', 'santi-alaysius'],
  },
];

const QUICK_SWITCHER_ITEMS: readonly {
  id: DesignStyleId | 'all';
  label: string;
}[] = [
  { id: 'neo-classic', label: 'Neo-Classic' },
  { id: 'tropical-minimalist', label: 'Tropical Minimalist' },
  { id: 'mid-century-contemporary', label: 'Mid-Century & Contemporary' },
  { id: 'all', label: 'Semua' },
];

export default function PortfolioPage({
  onNavigate,
  onSelectDesigner,
  onOpenGallery,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>(null);
  const directorySectionRef = useRef<HTMLElement | null>(null);

  const selectedStyleGroup = useMemo(() => {
    if (!activeCategory || activeCategory === 'all') return null;
    return (
      DESIGN_STYLE_GROUPS.find((group) => group.id === activeCategory) ?? null
    );
  }, [activeCategory]);

  const filteredDesigners = useMemo(() => {
    if (!activeCategory || activeCategory === 'all') {
      return DESIGNERS;
    }
    const group = DESIGN_STYLE_GROUPS.find((item) => item.id === activeCategory);
    if (!group) return DESIGNERS;

    return group.designerIds
      .map((id) => DESIGNERS.find((designer) => designer.id === id))
      .filter((designer): designer is Designer => Boolean(designer));
  }, [activeCategory]);

  const scrollToDirectoryTop = () => {
    requestAnimationFrame(() => {
      directorySectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  const handleSelectCategory = (category: DesignStyleId | 'all') => {
    setActiveCategory(category);
    scrollToDirectoryTop();
  };

  const handleBackToStyles = () => {
    setActiveCategory(null);
    scrollToDirectoryTop();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#FAF8F5] text-[#1A1816]"
    >
      {/* ====================================================================
          1. DIRECTORY HERO BANNER (Matte Charcoal)
      ==================================================================== */}
      <section className="relative w-full overflow-hidden bg-[#1A1816] pb-14 pt-32 sm:pb-16 sm:pt-36">
        <div className="absolute inset-0 z-0">
          <Image
            src={DIRECTORY_HERO_BG}
            alt="Direktori prinsipal desainer interior terkurasi ARCHTERIOR"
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
                'linear-gradient(100deg, rgba(26, 24, 22, 0.94) 0%, rgba(26, 24, 22, 0.78) 55%, rgba(26, 24, 22, 0.52) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-32"
            style={{
              background:
                'linear-gradient(180deg, rgba(26, 24, 22, 0.65) 0%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.2em] text-[#A6A19C]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors duration-200 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:underline"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-[#A6A19C]/60">
              /
            </span>
            <span className="text-[#FFFFFF]">DESIGNER PILIHAN</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mt-4 max-w-3xl font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#FFFFFF] text-balance sm:text-[48px] lg:text-[54px]">
              Designer Pilihan
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. DIREKTORI ALIRAN DESAIN & DAFTAR DESAINER INTERIOR (2-STATE)
      ==================================================================== */}
      <section
        ref={directorySectionRef}
        className="scroll-mt-24 bg-[#FAF8F5] pb-16 md:pb-20"
      >
        <AnimatePresence mode="wait">
          {activeCategory === null ? (
            <motion.div
              key="design-style-overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Editorial Intro Header */}
              <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 md:px-10">
                <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#85807A]">
                      • PILIH ALIRAN DESAIN
                    </p>
                    <h2 className="mt-3 font-serif text-3xl leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance md:text-5xl">
                      Ruang yang Dikurasi Berdasarkan Karakter Gaya dan
                      Kebutuhan Anda.
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectCategory('all')}
                    className="shrink-0 cursor-pointer rounded-full bg-[#1A1816] px-6 py-3 font-sans text-xs font-medium text-[#FFFFFF] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] md:mb-1 md:text-sm"
                  >
                    Lihat Semua Desainer
                  </button>
                </div>
              </div>

              {/* 3 Editorial Horizontal Design-Style Rows */}
              <div className="mx-auto max-w-7xl px-6 md:px-10">
                {DESIGN_STYLE_GROUPS.map((group) => (
                  <article
                    key={group.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleSelectCategory(group.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleSelectCategory(group.id);
                      }
                    }}
                    aria-label={`Lihat Desainer aliran ${group.shortLabel}`}
                    className="group cursor-pointer border-t border-[#E5E1DA] py-10 outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F5] md:py-14"
                  >
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                      {/* Left Column (Desktop): Single label at top-left, open editorial whitespace below */}
                      <div className="hidden items-start pt-1.5 lg:col-span-4 lg:flex">
                        <span className="inline-flex items-center gap-2 font-sans text-xs text-[#635F5A]">
                          <Circle
                            aria-hidden="true"
                            className="h-2.5 w-2.5 shrink-0 stroke-[1.5] text-[#635F5A]"
                          />
                          <span>{group.rowLabel}</span>
                        </span>
                      </div>

                      {/* Right Column: Title, Link, 4 Keyword Pills, 2 Asymmetric Photos */}
                      <div className="lg:col-span-8">
                        {/* Mobile Meta Row */}
                        <div className="mb-3 flex items-center justify-between gap-4 lg:hidden">
                          <span className="inline-flex items-center gap-2 font-sans text-xs text-[#635F5A]">
                            <Circle
                              aria-hidden="true"
                              className="h-2.5 w-2.5 shrink-0 stroke-[1.5] text-[#635F5A]"
                            />
                            <span>{group.rowLabel}</span>
                          </span>
                          <span className="shrink-0 font-sans text-xs text-[#1A1816] underline underline-offset-4">
                            Lihat Desainer
                          </span>
                        </div>

                        {/* Title & Desktop Underlined Link */}
                        <div className="flex items-start justify-between gap-6">
                          <h3 className="max-w-lg font-serif text-xl leading-snug text-[#1A1816] transition-opacity duration-200 group-hover:opacity-80 md:text-[26px]">
                            {group.title}
                          </h3>
                          <span className="hidden shrink-0 pt-1 font-sans text-xs text-[#1A1816] underline underline-offset-4 transition-opacity duration-200 group-hover:opacity-70 md:text-sm lg:inline-block">
                            Lihat Desainer
                          </span>
                        </div>

                        {/* 4 Minimal Keyword Pill Tags */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {group.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#E5E1DA] bg-transparent px-3 py-1 font-sans text-[11px] text-[#635F5A]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* 2 Asymmetric Equal-Height Interior Photos (col-span-8 + col-span-4) */}
                        <div className="mt-6 grid grid-cols-12 gap-3 md:gap-4">
                          <div className="relative col-span-8 h-44 overflow-hidden rounded-[2px] bg-[#F2EFEA] sm:h-64 md:h-[340px]">
                            <Image
                              src={group.leftImage.src}
                              alt={group.leftImage.alt}
                              fill
                              sizes="(max-width: 1024px) 66vw, 44vw"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="relative col-span-4 h-44 overflow-hidden rounded-[2px] bg-[#F2EFEA] sm:h-64 md:h-[340px]">
                            <Image
                              src={group.rightImage.src}
                              alt={group.rightImage.alt}
                              fill
                              sizes="(max-width: 1024px) 33vw, 22vw"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`designer-list-${activeCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-7xl px-6 pt-12 md:px-10 md:pt-14"
            >
              {/* Top Navigation Bar: Back Button + Quick-Switcher Pills */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1DA] pb-8">
                <button
                  type="button"
                  onClick={handleBackToStyles}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-2.5 font-sans text-xs font-medium text-[#1A1816] transition-colors duration-200 hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] md:text-sm"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" />
                  <span>Kembali ke Aliran Desain</span>
                </button>

                <div
                  role="tablist"
                  aria-label="Filter aliran desain"
                  className="flex flex-wrap items-center gap-2"
                >
                  {QUICK_SWITCHER_ITEMS.map((item) => {
                    const isActive = activeCategory === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(item.id)}
                        className={`min-h-[38px] cursor-pointer rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                          isActive
                            ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                            : 'border-[#E5E1DA] bg-transparent text-[#635F5A] hover:border-[#1A1816]/40 hover:text-[#1A1816]'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Style Header */}
              <div className="pb-10 pt-10">
                {selectedStyleGroup ? (
                  <>
                    <span className="inline-flex items-center gap-2 font-sans text-xs text-[#635F5A]">
                      <Circle
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 stroke-[1.5] text-[#635F5A]"
                      />
                      <span>{selectedStyleGroup.rowLabel}</span>
                    </span>
                    <h2 className="mt-3 max-w-3xl font-serif text-2xl leading-[1.2] text-[#1A1816] text-balance sm:text-3xl md:text-4xl">
                      {selectedStyleGroup.title}
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {selectedStyleGroup.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#E5E1DA] bg-transparent px-3 py-1 font-sans text-[11px] text-[#635F5A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-2 font-sans text-xs text-[#635F5A]">
                      <Circle
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 stroke-[1.5] text-[#635F5A]"
                      />
                      <span>
                        Semua Aliran Desain · {DESIGNERS.length} Desainer
                        Interior
                      </span>
                    </span>
                    <h2 className="mt-3 max-w-3xl font-serif text-2xl leading-[1.2] text-[#1A1816] text-balance sm:text-3xl md:text-4xl">
                      Seluruh Desainer Interior Pilihan Archterior
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {DESIGN_STYLE_GROUPS.map((group) => (
                        <span
                          key={group.id}
                          className="rounded-full border border-[#E5E1DA] bg-transparent px-3 py-1 font-sans text-[11px] text-[#635F5A]"
                        >
                          {group.shortLabel}
                        </span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Designer Cards Grid */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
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
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ====================================================================
          3. MATCHMAKING CTA BANNER
      ==================================================================== */}
      <section className="bg-[#FAF8F5] px-6 pb-20 md:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#1A1816] px-8 py-10 text-[#FFFFFF] sm:px-10 sm:py-12 md:px-14 md:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-15"
            style={{
              background:
                'radial-gradient(circle, rgba(255,255,255,0.22) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="max-w-xl font-serif text-[32px] leading-[1.15] text-[#FFFFFF] text-balance sm:text-[40px]">
              Belum Yakin Prinsipal Mana yang Paling Tepat?
            </h2>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-4 font-sans text-[15px] font-medium text-[#1A1816] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors duration-200 hover:bg-[#EAE6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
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
