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
import ShowcaseVideoSection from '@/components/ShowcaseVideoSection';
import type { PageId } from '@/components/Header';
import {
  SCROLL_RESET_EVENT,
  SCROLL_TO_EVENT,
  type ScrollToEventDetail,
} from '@/components/SmoothScrollProvider';
import {
  DESIGNERS,
  STYLE_CATEGORY_SLUGS,
  type DesignStyleId,
  type Designer,
  type DesignerStyleCategory,
} from '@/src/data/designers';

export type { DesignStyleId };

interface PortfolioPageProps {
  onNavigate: (page: PageId) => void;
  onSelectDesigner: (designer: Designer) => void;
  onOpenGallery: (designer: Designer) => void;
  initialCategory?: DesignStyleId | 'all' | null;
  isCompareModalOpen?: boolean;
  onCompareModalOpenChange?: (open: boolean) => void;
}

type ActiveCategory = DesignStyleId | 'all' | null;

interface DesignStyleGroup {
  id: DesignStyleId;
  shortLabel: DesignerStyleCategory;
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
    description:
      'Perpaduan desain modern, bentuk geometris, dan nuansa hangat.',
    tags: ['Geometris', 'Hangat', 'Eklektik', 'Modern'],
    leftImage: {
      src: '/assets/aistudio/compressed_1797172810412_7f189620.webp',
      alt: 'Ruang keluarga Mid-Century & Contemporary dengan plafon kayu miring, sofa kulit cokelat, dan kursi aksen berkarakter',
    },
    rightImage: {
      src: '/assets/aistudio/compressed_1797172807359_97636420.webp',
      alt: 'Detail ruang Mid-Century & Contemporary dengan dinding kisi kayu vertikal, sofa hijau zaitun, dan lukisan geometris',
    },
    designerIds: ['agatha-carolina', 'alvin-tjitrowirjo', 'santi-alaysius'],
  },
  {
    id: 'japandi',
    shortLabel: 'Japandi',
    description:
      'Kayu terang, kain linen, dan warna lembut membuat ruangan terasa tenang.',
    tags: ['Kayu terang', 'Linen', 'Warna netral', 'Sederhana'],
    leftImage: {
      src: '/assets/aistudio/japandi-2x1_b989f2e4.webp',
      alt: 'Ruang tamu bergaya Japandi dengan kayu terang, sofa linen krem, dan pencahayaan lembut',
    },
    rightImage: {
      src: '/assets/aistudio/japandi-1x1_1f9cb4e7.webp',
      alt: 'Detail sudut ruang Japandi dengan kursi kayu natural, meja rendah, dan lampu lantai kertas',
    },
    designerIds: ['nadia-clarissa', 'kelvin-thengono', 'adianto-salim'],
  },
  {
    id: 'industrial-modern',
    shortLabel: 'Industrial Modern',
    description:
      'Bata ekspos dan baja hitam memberi kesan tegas, sementara sofa kulit menambah kehangatan.',
    tags: ['Bata ekspos', 'Baja hitam', 'Beton', 'Kulit'],
    leftImage: {
      src: '/assets/aistudio/industrial-modern-2x1_8684b9a3.webp',
      alt: 'Ruang keluarga bergaya Industrial Modern dengan dinding bata ekspos, tangga baja hitam, dan sofa kulit cokelat',
    },
    rightImage: {
      src: '/assets/aistudio/industrial-modern-1x1_51013f4f.webp',
      alt: 'Detail sudut ruang Industrial Modern dengan jendela rangka baja hitam, sofa kulit, dan kursi aksen besi',
    },
    designerIds: ['glenn-hajadi', 'yanuar-pratama-firdaus', 'rafael-arsono'],
  },
  {
    id: 'modern-luxury',
    shortLabel: 'Modern Luxury',
    description:
      'Marmer bermotif, beludru, dan aksen keemasan memberi kesan mewah pada ruang modern.',
    tags: ['Marmer', 'Beludru', 'Aksen emas', 'Elegan'],
    leftImage: {
      src: '/assets/aistudio/modern-luxury-2x1_bf71cf5f.webp',
      alt: 'Ruang tamu bergaya Modern Luxury dengan dinding marmer bermotif, sofa lengkung krem, kursi beludru merah marun, dan aksen emas',
    },
    rightImage: {
      src: '/assets/aistudio/modern-luxury-1x1_f7ba0475.webp',
      alt: 'Detail ruang Modern Luxury dengan kursi aksen beludru, meja samping emas, dan lampu gantung artistik',
    },
    designerIds: ['kezia-karin', 'randy-halim', 'helen-agustine'],
  },
];

const QUICK_SWITCHER_ITEMS: readonly {
  id: DesignStyleId | 'all';
  label: string;
}[] = [...STYLE_CATEGORY_SLUGS, { id: 'all', label: 'Semua' }];

const COMPARE_STORAGE_KEY = 'archterior_compare_shortlist_v1';
const COMPARE_CHANGE_EVENT = 'archterior-compare-shortlist-change';
export const MAX_COMPARE_DESIGNERS = 3;
export const COMPARE_LIMIT_MESSAGE =
  'Anda bisa membandingkan hingga 3 desainer. Hapus salah satu untuk mengganti pilihan.';
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

export const STYLE_LABEL_BY_DESIGNER_ID: Record<string, string> =
  DESIGNERS.reduce<Record<string, string>>((acc, designer) => {
    acc[designer.id] = designer.styleCategory;
    return acc;
  }, {});

export function subscribeCompareStorage(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handleChange = () => callback();
  window.addEventListener('storage', handleChange);
  window.addEventListener(COMPARE_CHANGE_EVENT, handleChange);
  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(COMPARE_CHANGE_EVENT, handleChange);
  };
}

export function getCompareStorageSnapshot(): string {
  if (typeof window === 'undefined') return '[]';
  try {
    return window.localStorage.getItem(COMPARE_STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

export function getCompareServerSnapshot(): string {
  return '[]';
}

export function writeCompareStorage(nextIds: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(nextIds));
    window.dispatchEvent(new Event(COMPARE_CHANGE_EVENT));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function parseCompareIds(rawSnapshot: string): string[] {
  try {
    const parsed: unknown = JSON.parse(rawSnapshot);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    const validIds: string[] = [];
    for (const id of parsed) {
      if (
        typeof id === 'string' &&
        !seen.has(id) &&
        DESIGNERS.some((designer) => designer.id === id)
      ) {
        seen.add(id);
        validIds.push(id);
        if (validIds.length >= MAX_COMPARE_DESIGNERS) break;
      }
    }
    return validIds;
  } catch {
    return [];
  }
}

export default function PortfolioPage({
  onNavigate,
  onSelectDesigner,
  onOpenGallery,
  initialCategory = null,
  isCompareModalOpen: controlledCompareModalOpen,
  onCompareModalOpenChange,
}: PortfolioPageProps) {
  const [activeCategory, setActiveCategory] = useState<ActiveCategory>(
    initialCategory ?? null
  );
  const [prevInitialCategory, setPrevInitialCategory] = useState<
    DesignStyleId | 'all' | null
  >(initialCategory);
  if (initialCategory !== prevInitialCategory) {
    setPrevInitialCategory(initialCategory);
    setActiveCategory(initialCategory ?? null);
  }
  const [internalCompareModalOpen, setInternalCompareModalOpen] =
    useState(false);
  const isCompareModalOpen =
    controlledCompareModalOpen ?? internalCompareModalOpen;
  const setIsCompareModalOpen = (open: boolean) => {
    if (onCompareModalOpenChange) {
      onCompareModalOpenChange(open);
    } else {
      setInternalCompareModalOpen(open);
    }
  };
  const [compareLimitMessage, setCompareLimitMessage] = useState<string | null>(
    null
  );
  const directorySectionRef = useRef<HTMLElement | null>(null);
  const savedCatalogScrollRef = useRef<number>(0);
  const pendingScrollActionRef = useRef<
    { type: 'top' } | { type: 'restore'; top: number } | null
  >(null);

  const performInstantScroll = (targetTop: number) => {
    if (typeof window === 'undefined') return;
    window.scrollTo({
      top: targetTop,
      left: 0,
      behavior: 'instant' as ScrollBehavior,
    });
    if (targetTop === 0) {
      window.dispatchEvent(new Event(SCROLL_RESET_EVENT));
    } else {
      window.dispatchEvent(
        new CustomEvent<ScrollToEventDetail>(SCROLL_TO_EVENT, {
          detail: { top: targetTop, immediate: true },
        })
      );
    }
  };

  useEffect(() => {
    if (!initialCategory) return;
    const rafId = window.requestAnimationFrame(() => {
      performInstantScroll(0);
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [initialCategory]);

  const compareRawSnapshot = useSyncExternalStore(
    subscribeCompareStorage,
    getCompareStorageSnapshot,
    getCompareServerSnapshot
  );

  const compareIds = useMemo(
    () => parseCompareIds(compareRawSnapshot),
    [compareRawSnapshot]
  );

  const handleToggleCompare = (designer: Designer) => {
    if (compareIds.includes(designer.id)) {
      const next = compareIds.filter((id) => id !== designer.id);
      setCompareLimitMessage(null);
      writeCompareStorage(next);
      return;
    }

    if (compareIds.length >= MAX_COMPARE_DESIGNERS) {
      setCompareLimitMessage(COMPARE_LIMIT_MESSAGE);
      return;
    }

    setCompareLimitMessage(null);
    const next = [...compareIds, designer.id];
    writeCompareStorage(next);
  };

  const handleRemoveCompare = (designerId: string) => {
    const next = compareIds.filter((id) => id !== designerId);
    setCompareLimitMessage(null);
    writeCompareStorage(next);
  };

  const handleClearCompareSelections = () => {
    setCompareLimitMessage(null);
    writeCompareStorage([]);
  };

  const handleResetCompare = () => {
    setIsCompareModalOpen(false);
    setCompareLimitMessage(null);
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

    return DESIGNERS.filter(
      (designer) => designer.styleCategory === group.shortLabel
    ).sort((a, b) => {
      const idxA = group.designerIds.indexOf(a.id);
      const idxB = group.designerIds.indexOf(b.id);
      return (idxA === -1 ? 999 : idxA) - (idxB === -1 ? 999 : idxB);
    });
  }, [activeCategory]);

  const handleSelectCategory = (category: DesignStyleId | 'all') => {
    if (activeCategory === null && typeof window !== 'undefined') {
      savedCatalogScrollRef.current = window.scrollY;
      pendingScrollActionRef.current = { type: 'top' };
      performInstantScroll(0);
      setActiveCategory(category);
      return;
    }

    pendingScrollActionRef.current = null;
    setActiveCategory(category);
    requestAnimationFrame(() => {
      performInstantScroll(0);
    });
  };

  const handleBackToStyles = () => {
    pendingScrollActionRef.current = {
      type: 'restore',
      top: savedCatalogScrollRef.current,
    };
    setActiveCategory(null);
  };

  const handleViewTransitionExitComplete = () => {
    const action = pendingScrollActionRef.current;
    pendingScrollActionRef.current = null;
    if (!action) return;

    const targetTop = action.type === 'top' ? 0 : action.top;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        performInstantScroll(targetTop);
      });
    });
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1A1816]">
      {/* ====================================================================
          1. DIREKTORI ALIRAN DESAIN & DAFTAR DESAINER INTERIOR (2-STATE)
      ==================================================================== */}
      <section
        ref={directorySectionRef}
        className="scroll-mt-24 bg-[#FAF8F5] pb-16 md:pb-20"
      >
        <AnimatePresence
          mode="wait"
          onExitComplete={handleViewTransitionExitComplete}
        >
          {activeCategory === null ? (
            <motion.div
              key="design-style-overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            >
              {/* Editorial Intro Header */}
              <div className="mx-auto max-w-7xl px-6 pb-10 pt-28 md:px-12 md:pt-36 lg:pb-12">
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                  {/* Kolom Kiri: Teks Pengantar & Tombol Shortcut */}
                  <div className="lg:col-span-6">
                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0, ease: EASE_OUT_EXPO }}
                      className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#85807A]"
                    >
                      • PILIH ALIRAN DESAIN
                    </motion.p>
                    <motion.h2
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
                      className="mt-3 font-serif text-3xl leading-[1.15] tracking-[-0.01em] text-[#1A1816] text-balance md:text-5xl"
                    >
                      Temukan Desain Interior yang Sesuai dengan Gaya Anda.
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
                      className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[#635F5A] md:text-base"
                    >
                      Jelajahi berbagai karakter dan gaya desain interior
                      pilihan yang diseleksi untuk membantu Anda menemukan
                      estetika
                      ruang paling tepat sebelum terhubung dengan desainer
                      spesialis kami.
                    </motion.p>
                    <motion.button
                      type="button"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
                      onClick={() => onNavigate('services')}
                      className="group mt-4 inline-flex cursor-pointer items-center gap-2 border-b border-[#1A1816]/40 pb-1.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-all duration-200 hover:border-[#1A1816] active:scale-[0.98]"
                    >
                      <span>Pelajari Alur Rekomendasi</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
                    </motion.button>
                  </div>

                  {/* Kolom Kanan: Kolase Material Mid-Century Modern */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.96, rotate: 1.2 }}
                    animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.85, delay: 0.14, ease: EASE_OUT_EXPO }}
                    className="flex items-center justify-center rounded-none border-0 bg-transparent p-0 shadow-none lg:col-span-6 lg:justify-end"
                  >
                    <Image
                      src="/assets/aistudio/Code_Generated_Image__1__b434d4fd.webp"
                      alt="Kolase moodboard material Mid-Century Modern dengan kayu walnut hangat, beludru terakota, kain bouclé dan linen, aksen kuningan, keramik terakota bergalur, travertine, dan marmer hijau"
                      width={1114}
                      height={838}
                      priority
                      sizes="(max-width: 640px) 440px, (max-width: 1024px) 500px, 540px"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none block h-auto w-full max-w-[440px] select-none rounded-none border-0 bg-transparent object-contain shadow-none sm:max-w-[500px] lg:max-w-[540px]"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Showcase Portofolio & Alur Pengajuan Video (Only in 6-Style Overview) */}
              <div className="mx-auto max-w-7xl px-6 md:px-12">
                <ShowcaseVideoSection
                  id="designers-showcase-video"
                  heading="Showcase Portofolio & Alur Pengajuan"
                  description="Lihat ragam karya desainer interior Archterior serta panduan singkat mengajukan rincian proyek dan konsultasi."
                  videoSrc="/videos/archterior-showcase.mp4"
                  videoAriaLabel="Video showcase portofolio dan alur pengajuan Archterior"
                  sectionClassName="border-t border-[#DFDBD4] bg-[#FAF8F5] py-12 md:py-16"
                />
              </div>

              {/* 6 Full-Width Centered Design-Style Blocks */}
              <div className="mx-auto max-w-7xl px-6 md:px-12">
                {DESIGN_STYLE_GROUPS.map((group) => (
                  <motion.article
                    key={group.id}
                    role="button"
                    tabIndex={0}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
                    onClick={() => handleSelectCategory(group.id)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleSelectCategory(group.id);
                      }
                    }}
                    aria-label={`Eksplorasi Gaya ${group.shortLabel}`}
                    className="group cursor-pointer border-t border-[#DFDBD4] py-10 outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FAF8F5] md:py-14"
                  >
                    {/* Style Name (DM Serif Text), Description & 4 Keyword Pills */}
                    <div>
                      <h3 className="font-serif text-2xl font-normal leading-tight text-[#1A1816] transition-opacity duration-200 group-hover:opacity-80 sm:text-3xl md:text-4xl">
                        {group.shortLabel}
                      </h3>
                      <p className="mt-2.5 max-w-2xl font-sans text-sm leading-relaxed text-[#635F5A] md:text-base">
                        {group.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {group.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#DFDBD4] bg-transparent px-3 py-1 font-sans text-[11px] text-[#635F5A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* 2 Balanced Interior Photos (Stacked on Mobile, 12-Col Grid on Desktop) */}
                    <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
                      <div className="relative h-60 overflow-hidden rounded-[2px] bg-[#F2EFEA] sm:h-72 md:col-span-8 md:h-[380px]">
                        <motion.div
                          initial={{ scale: 1.06, opacity: 0.85 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
                          className="relative h-full w-full"
                        >
                          <Image
                            src={group.leftImage.src}
                            alt={group.leftImage.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 66vw"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </motion.div>
                      </div>
                      <div className="relative h-60 overflow-hidden rounded-[2px] bg-[#F2EFEA] sm:h-72 md:col-span-4 md:h-[380px]">
                        <motion.div
                          initial={{ scale: 1.06, opacity: 0.85 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.85, delay: 0.1, ease: EASE_OUT_EXPO }}
                          className="relative h-full w-full"
                        >
                          <Image
                            src={group.rightImage.src}
                            alt={group.rightImage.alt}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          />
                        </motion.div>
                      </div>
                    </div>

                    {/* Bottom-Left Black Pill Button */}
                    <div className="mt-6 flex justify-start">
                      <span className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#1A1816] px-6 py-2.5 font-sans text-xs font-medium text-[#FFFFFF] transition-all duration-200 group-hover:translate-x-1 group-hover:bg-[#33302D] active:scale-[0.98] md:text-sm">
                        Eksplorasi Gaya
                      </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="designer-list"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              className="mx-auto max-w-7xl px-6 pt-28 md:px-10 md:pt-36"
            >
              {/* Top Navigation Bar: Back Button + Quick-Switcher Pills */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E1DA] pb-8">
                <button
                  type="button"
                  onClick={handleBackToStyles}
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-2.5 font-sans text-xs font-medium text-[#1A1816] transition-all duration-200 hover:bg-[#F2EFEA] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] md:text-sm"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
                  <span>Kembali ke Designers</span>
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
                        onClick={() => handleSelectCategory(item.id)}
                        className={`relative min-h-[38px] cursor-pointer rounded-full border px-4 py-1.5 font-sans text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                          isActive
                            ? 'border-[#1A1816] text-[#FFFFFF]'
                            : 'border-[#E5E1DA] bg-transparent text-[#635F5A] hover:border-[#1A1816]/40 hover:text-[#1A1816]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="designersActiveStyleTab"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 rounded-full bg-[#1A1816]"
                          />
                        )}
                        <span className="relative z-10">{item.label}</span>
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

                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1.5 border-b border-[#1A1816]/40 pb-1 font-sans text-[13px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:text-[#635F5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                >
                  <span>Bantu saya memilih</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Designer Cards Grid or Temporary Empty State */}
              {filteredDesigners.length === 0 ? (
                <div className="rounded-2xl border border-[#DFDBD4] bg-[#F7F5F2] px-6 py-16 text-center sm:px-10">
                  <p className="font-serif text-xl text-[#1A1816] sm:text-2xl">
                    Daftar desainer untuk gaya ini sedang disiapkan.
                  </p>
                  <button
                    type="button"
                    onClick={handleBackToStyles}
                    className="group mt-6 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#1A1816] px-6 py-2.5 font-sans text-xs font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] md:text-sm"
                  >
                    <ArrowLeft className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
                    <span>Kembali ke Pilihan Gaya</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
                  {filteredDesigners.map((designer, index) => (
                    <motion.div
                      key={`${activeCategory}-${designer.id}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: Math.min(index * 0.07, 0.42),
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <DesignerCard
                        designer={designer}
                        onSelect={onSelectDesigner}
                        onOpenGallery={onOpenGallery}
                        isCompared={compareIds.includes(designer.id)}
                        onToggleCompare={handleToggleCompare}
                        variant="directory"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ====================================================================
          3. MATCHMAKING CTA BANNER
      ==================================================================== */}
      <section className="bg-[#FAF8F5] px-6 pb-20 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-[#1A1816] px-8 py-10 text-[#FFFFFF] sm:px-10 sm:py-12 md:px-14 md:py-12"
        >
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
              Ada Kendala Layanan atau Saran untuk Archterior?
            </h2>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-4 font-sans text-[15px] font-medium text-[#1A1816] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-all duration-200 hover:bg-[#EAE6DF] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <span>Pengaduan &amp; Saran</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </section>
      {/* ====================================================================
          4. FLOATING COMPARE BAR (1 TO 3 DESIGNERS)
      ==================================================================== */}
      <AnimatePresence>
        {comparedDesigners.length > 0 && (
          <motion.div
            key="floating-compare-bar"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className={`fixed bottom-5 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-white/15 bg-[#1A1816] px-4 py-3 text-[#FAF8F5] shadow-[0_18px_45px_rgba(26,24,22,0.38)] sm:px-5 sm:py-3 ${
              compareLimitMessage ? 'sm:rounded-2xl' : 'sm:rounded-full'
            }`}
          >
            {compareLimitMessage && (
              <div
                role="alert"
                className="mb-2.5 flex items-center justify-between gap-3 border-b border-white/10 pb-2 font-sans text-xs text-[#F2EFEA]"
              >
                <span>{compareLimitMessage}</span>
                <button
                  type="button"
                  onClick={() => setCompareLimitMessage(null)}
                  aria-label="Tutup pesan batas perbandingan"
                  className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#D4D0CA] transition-colors hover:bg-white/15 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Left Side: Dynamic Count Indicator + Horizontally Scrollable Designer Chips */}
              <div className="flex min-w-0 flex-1 items-center gap-2.5">
                <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-sans text-xs font-medium text-[#FAF8F5] tabular-nums">
                  {comparedDesigners.length}/{MAX_COMPARE_DESIGNERS}
                </span>

                <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                  <AnimatePresence mode="popLayout">
                    {comparedDesigners.map((designer) => (
                      <motion.div
                        key={designer.id}
                        layout
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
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
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {/* Right Side: Reset + Compare CTA */}
              <div className="flex shrink-0 items-center justify-end gap-3 border-t border-white/10 pt-2.5 sm:border-t-0 sm:pt-0">
                <button
                  type="button"
                  onClick={handleResetCompare}
                  className="cursor-pointer font-sans text-xs font-medium text-[#D4D0CA] underline-offset-4 transition-colors hover:text-[#FFFFFF] hover:underline focus-visible:outline-none focus-visible:underline"
                >
                  Reset
                </button>

                <button
                  type="button"
                  onClick={() => setIsCompareModalOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#FFFFFF] px-4 py-2 font-sans text-xs font-medium text-[#1A1816] transition-colors duration-200 hover:bg-[#EAE6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] sm:text-[13px]"
                >
                  Bandingkan Sekarang ({comparedDesigners.length})
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================================
          5. BANDINGKAN 2-COLUMN COMPARISON VIEW
      ==================================================================== */}
      <DesignerCompareModal
        isOpen={isCompareModalOpen}
        designers={comparedDesigners}
        totalDesignerCount={MAX_COMPARE_DESIGNERS}
        styleLabelByDesignerId={STYLE_LABEL_BY_DESIGNER_ID}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveDesigner={handleRemoveCompare}
        onResetSelections={handleClearCompareSelections}
        onOpenPortfolio={(designer) => {
          setIsCompareModalOpen(false);
          onOpenGallery(designer);
        }}
        onHelpMeChoose={() => {
          setIsCompareModalOpen(false);
          onNavigate('kontak');
        }}
      />
    </div>
  );
}
