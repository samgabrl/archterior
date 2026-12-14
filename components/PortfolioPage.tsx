'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import DesignerCard from '@/components/DesignerCard';
import DesignerCompareModal from '@/components/DesignerCompareModal';
import { DesignerAvatar } from '@/components/DesignerMedia';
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
  description: string;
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
    rowLabel: '01',
    description: 'Perpaduan gaya klasik dan modern yang elegan dan mewah.',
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
    rowLabel: '02',
    description:
      'Desain sederhana dengan sentuhan alam yang segar dan nyaman.',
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
    rowLabel: '03',
    description:
      'Perpaduan desain modern, bentuk geometris, dan nuansa hangat.',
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

const COMPARE_STORAGE_KEY = 'archterior_compare_shortlist_v1';
const COMPARE_CHANGE_EVENT = 'archterior-compare-shortlist-change';
const MAX_COMPARE_DESIGNERS = 3;

const STYLE_LABEL_BY_DESIGNER_ID: Record<string, string> =
  DESIGN_STYLE_GROUPS.reduce<Record<string, string>>((acc, group) => {
    group.designerIds.forEach((id) => {
      acc[id] = group.shortLabel;
    });
    return acc;
  }, {});

function subscribeCompareStorage(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handleChange = () => callback();
  window.addEventListener('storage', handleChange);
  window.addEventListener(COMPARE_CHANGE_EVENT, handleChange);
  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(COMPARE_CHANGE_EVENT, handleChange);
  };
}

function getCompareStorageSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  try {
    return window.localStorage.getItem(COMPARE_STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function getCompareServerSnapshot(): string {
  return '[]';
}

function writeCompareStorage(nextIds: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(nextIds));
    window.dispatchEvent(new Event(COMPARE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export default function PortfolioPage({
  onNavigate,
  onSelectDesigner,
  onOpenGallery,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>(null);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const directorySectionRef = useRef<HTMLElement | null>(null);
  const limitTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const compareRawSnapshot = useSyncExternalStore(
    subscribeCompareStorage,
    getCompareStorageSnapshot,
    getCompareServerSnapshot
  );

  const compareIds = useMemo(() => {
    try {
      const parsed: unknown = JSON.parse(compareRawSnapshot);
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter(
          (id): id is string =>
            typeof id === 'string' &&
            DESIGNERS.some((designer) => designer.id === id)
        )
        .slice(0, MAX_COMPARE_DESIGNERS);
    } catch {
      return [];
    }
  }, [compareRawSnapshot]);

  useEffect(() => {
    return () => {
      if (limitTimeoutRef.current) {
        clearTimeout(limitTimeoutRef.current);
      }
    };
  }, []);

  const showLimitNotice = () => {
    setLimitNotice('Maksimal 3 desainer dapat dibandingkan.');
    if (limitTimeoutRef.current) {
      clearTimeout(limitTimeoutRef.current);
    }
    limitTimeoutRef.current = setTimeout(() => {
      setLimitNotice(null);
    }, 3200);
  };

  const handleToggleCompare = (designer: Designer) => {
    if (compareIds.includes(designer.id)) {
      const next = compareIds.filter((id) => id !== designer.id);
      writeCompareStorage(next);
      if (next.length < 2) {
        setIsCompareModalOpen(false);
      }
      return;
    }

    if (compareIds.length >= MAX_COMPARE_DESIGNERS) {
      showLimitNotice();
      return;
    }

    const next = [...compareIds, designer.id];
    writeCompareStorage(next);
    setLimitNotice(null);
  };

  const handleRemoveCompare = (designerId: string) => {
    const next = compareIds.filter((id) => id !== designerId);
    writeCompareStorage(next);
    if (next.length < 2) {
      setIsCompareModalOpen(false);
    }
  };

  const handleResetCompare = () => {
    setIsCompareModalOpen(false);
    setLimitNotice(null);
    writeCompareStorage([]);
  };

  const comparedDesigners = useMemo(
    () =>
      compareIds
        .map((id) => DESIGNERS.find((designer) => designer.id === id))
        .filter((designer): designer is Designer => Boolean(designer)),
    [compareIds]
  );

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
            <span className="text-[#FFFFFF]">GAYA DESAIN</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="mt-4 max-w-3xl font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#FFFFFF] text-balance sm:text-[48px] lg:text-[54px]">
              Gaya Desain Interior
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
                <div className="max-w-2xl">
                  <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#85807A]">
                    • PILIH ALIRAN DESAIN
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance md:text-5xl">
                    Temukan Desain Interior yang Sesuai dengan Gaya Anda.
                  </h2>
                  <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[#635F5A] md:text-base">
                    Jelajahi berbagai karakter dan aliran gaya desain interior
                    pilihan yang dikurasi untuk membantu Anda menemukan estetika
                    ruang paling tepat sebelum terhubung dengan desainer
                    spesialis kami.
                  </p>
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
                    aria-label={`Eksplorasi Gaya ${group.shortLabel}`}
                    className="group cursor-pointer border-t border-[#E5E1DA] py-10 outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F5] md:py-14"
                  >
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                      {/* Left Column (Desktop): Single number label at top-left, open editorial whitespace below */}
                      <div className="hidden items-start pt-1.5 lg:col-span-4 lg:flex">
                        <span className="font-sans text-xs tracking-[0.06em] text-[#635F5A]">
                          {group.rowLabel}
                        </span>
                      </div>

                      {/* Right Column: Title, Description, 4 Keyword Pills, 2 Asymmetric Photos, Bottom-Left CTA */}
                      <div className="lg:col-span-8">
                        {/* Mobile Number Row */}
                        <div className="mb-3 lg:hidden">
                          <span className="font-sans text-xs tracking-[0.06em] text-[#635F5A]">
                            {group.rowLabel}
                          </span>
                        </div>

                        {/* Style Name (Large Serif) & Description (Smaller Sans-Serif) */}
                        <div>
                          <h3 className="font-serif text-2xl font-normal leading-tight text-[#1A1816] transition-opacity duration-200 group-hover:opacity-80 sm:text-3xl md:text-4xl">
                            {group.shortLabel}
                          </h3>
                          <p className="mt-2.5 max-w-xl font-sans text-sm leading-relaxed text-[#635F5A] md:text-base">
                            {group.description}
                          </p>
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

                        {/* Bottom-Left Black Pill Button */}
                        <div className="mt-6 flex justify-start">
                          <span className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#1A1816] px-6 py-2.5 font-sans text-xs font-medium text-[#FFFFFF] transition hover:opacity-90 group-hover:opacity-90 md:text-sm">
                            Eksplorasi Gaya
                          </span>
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
                  <span>Kembali ke Gaya Desain</span>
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
                    <h2 className="max-w-3xl font-serif text-2xl leading-[1.2] text-[#1A1816] text-balance sm:text-3xl md:text-4xl">
                      {selectedStyleGroup.shortLabel}
                    </h2>
                    <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-[#635F5A] md:text-base">
                      {selectedStyleGroup.description}
                    </p>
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
                    <h2 className="max-w-3xl font-serif text-2xl leading-[1.2] text-[#1A1816] text-balance sm:text-3xl md:text-4xl">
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
                    isCompared={compareIds.includes(designer.id)}
                    onToggleCompare={handleToggleCompare}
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
              Belum Yakin Desainer Mana yang Paling Tepat?
            </h2>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-4 font-sans text-[15px] font-medium text-[#1A1816] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors duration-200 hover:bg-[#EAE6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <span>Konsultasi Gratis</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>
      {/* ====================================================================
          4. SUBTLE LIMIT NOTIFICATION & FLOATING COMPARE BAR
      ==================================================================== */}
      <AnimatePresence>
        {limitNotice && (
          <motion.div
            key="compare-limit-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-2 font-sans text-xs font-medium text-[#1A1816] shadow-lg sm:bottom-24 sm:text-[13px]"
          >
            {limitNotice}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {comparedDesigners.length > 0 && (
          <motion.div
            key="floating-compare-bar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-4xl -translate-x-1/2 rounded-2xl border border-white/15 bg-[#1A1816] px-4 py-3 text-[#FAF8F5] shadow-[0_18px_45px_rgba(26,24,22,0.38)] sm:rounded-full sm:px-5 sm:py-3"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Left Side: Count Indicator + Selected Designer Chips */}
              <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto pb-0.5 sm:pb-0">
                <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-sans text-xs font-medium text-[#FAF8F5] tabular-nums">
                  {comparedDesigners.length}/{MAX_COMPARE_DESIGNERS}
                </span>

                <div className="flex items-center gap-2">
                  {comparedDesigners.map((designer) => (
                    <div
                      key={designer.id}
                      className="flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 py-1 pl-1.5 pr-2.5"
                    >
                      <DesignerAvatar
                        src={designer.avatar}
                        name={designer.name}
                        sizeClass="h-6 w-6"
                        textSizeClass="text-[10px]"
                        borderClass="border border-white/20"
                      />
                      <span className="max-w-[115px] truncate font-sans text-xs font-medium text-[#FAF8F5] sm:max-w-[130px]">
                        {designer.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveCompare(designer.id)}
                        aria-label={`Hapus ${designer.name} dari perbandingan`}
                        className="flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#D4D0CA] transition-colors hover:bg-white/15 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Reset + Compare CTA */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-2.5 sm:justify-end sm:border-t-0 sm:pt-0">
                {comparedDesigners.length === 1 && (
                  <span className="font-sans text-[11.5px] text-[#D4D0CA]">
                    Pilih 1 lagi untuk membandingkan
                  </span>
                )}

                <div className="ml-auto flex items-center gap-3 sm:ml-0">
                  <button
                    type="button"
                    onClick={handleResetCompare}
                    className="cursor-pointer font-sans text-xs font-medium text-[#D4D0CA] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    disabled={comparedDesigners.length < 2}
                    onClick={() => setIsCompareModalOpen(true)}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] sm:text-[13px] ${
                      comparedDesigners.length >= 2
                        ? 'cursor-pointer bg-[#FFFFFF] text-[#1A1816] hover:bg-[#EAE6DF]'
                        : 'cursor-not-allowed bg-[#FFFFFF]/25 text-[#FAF8F5]/65'
                    }`}
                  >
                    Bandingkan Sekarang ({comparedDesigners.length})
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          5. DESIGNER COMPARISON & SHORTLIST BRIEF MODAL
      ==================================================================== */}
      <DesignerCompareModal
        isOpen={isCompareModalOpen}
        designers={comparedDesigners}
        styleLabelByDesignerId={STYLE_LABEL_BY_DESIGNER_ID}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveDesigner={handleRemoveCompare}
        onOpenPortfolio={(designer) => {
          setIsCompareModalOpen(false);
          onOpenGallery(designer);
        }}
      />
    </motion.div>
  );
}
