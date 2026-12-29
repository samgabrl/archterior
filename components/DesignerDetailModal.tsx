'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Linkedin,
  X,
} from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import type { Designer } from '@/src/data/designers';
import { getMethodPriceDisplay } from '@/src/utils/consultationPricing';

interface DesignerDetailModalProps {
  designer: Designer | null;
  onClose: () => void;
  onRequestConsultation: (designer: Designer) => void;
  compareIds: string[];
  onAddToCompare: (designer: Designer) => boolean;
  onOpenCompare: () => void;
  compareLimitMessage?: string;
}

const DEFAULT_COMPARE_LIMIT_MESSAGE =
  'Anda bisa membandingkan hingga 3 desainer. Hapus salah satu untuk mengganti pilihan.';

const SWIPE_THRESHOLD_PX = 40;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 28 : -28,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -28 : 28,
    opacity: 0,
  }),
};

export default function DesignerDetailModal({
  designer,
  onClose,
  onRequestConsultation,
  compareIds,
  onAddToCompare,
  onOpenCompare,
  compareLimitMessage = DEFAULT_COMPARE_LIMIT_MESSAGE,
}: DesignerDetailModalProps) {
  return (
    <AnimatePresence>
      {designer && (
        <DesignerModalContent
          key={designer.id}
          designer={designer}
          onClose={onClose}
          onRequestConsultation={onRequestConsultation}
          compareIds={compareIds}
          onAddToCompare={onAddToCompare}
          onOpenCompare={onOpenCompare}
          compareLimitMessage={compareLimitMessage}
        />
      )}
    </AnimatePresence>
  );
}

function DesignerModalContent({
  designer,
  onClose,
  onRequestConsultation,
  compareIds,
  onAddToCompare,
  onOpenCompare,
  compareLimitMessage,
}: {
  designer: Designer;
  onClose: () => void;
  onRequestConsultation: (designer: Designer) => void;
  compareIds: string[];
  onAddToCompare: (designer: Designer) => boolean;
  onOpenCompare: () => void;
  compareLimitMessage: string;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [showCompareLimitAlert, setShowCompareLimitAlert] = useState(false);

  const isInCompare = compareIds.includes(designer.id);
  const compareCount = compareIds.length;
  const visibleLimitAlert = showCompareLimitAlert && compareCount >= 3 && !isInCompare;

  const handleCompareButtonClick = () => {
    if (isInCompare) {
      if (compareCount >= 2) {
        onOpenCompare();
      } else {
        onClose();
      }
      return;
    }

    const added = onAddToCompare(designer);
    if (added) {
      setShowCompareLimitAlert(false);
      onClose();
    } else {
      setShowCompareLimitAlert(true);
    }
  };

  const compareButtonLabel = !isInCompare
    ? 'Bandingkan dengan Desainer Lainnya'
    : compareCount >= 2
      ? `Lihat Perbandingan (${compareCount} Desainer)`
      : '✓ Di Daftar Perbandingan · Pilih Desainer Lain';

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchCurrentRef = useRef<{ x: number; y: number } | null>(null);

  const slides =
    designer.portfolioImages.length > 0 ? designer.portfolioImages : [''];
  const totalSlides = slides.length;

  const goToSlide = useCallback(
    (nextIndex: number, dir?: number) => {
      if (totalSlides <= 1) return;
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir ?? (normalized >= currentSlide ? 1 : -1));
      setCurrentSlide(normalized);
    },
    [currentSlide, totalSlides]
  );

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlePrev, handleNext, onClose]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    touchCurrentRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchCurrentRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = () => {
    if (!touchStartRef.current || !touchCurrentRef.current) {
      touchStartRef.current = null;
      touchCurrentRef.current = null;
      return;
    }

    const deltaX = touchStartRef.current.x - touchCurrentRef.current.x;
    const deltaY = touchStartRef.current.y - touchCurrentRef.current.y;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY)
    ) {
      if (deltaX > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    touchStartRef.current = null;
    touchCurrentRef.current = null;
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Profil Desainer ${designer.name}`}
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1A1816]/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        data-lenis-prevent
        data-lenis-prevent-wheel
        data-lenis-prevent-touch
        className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-[24px] bg-[#FAF8F5] text-[#1A1816] shadow-2xl"
      >
        {/* 1. TOP DYNAMIC PORTFOLIO SLIDER */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative h-[360px] w-full select-none touch-pan-y overflow-hidden bg-[#1A1816] sm:h-[420px]"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`${designer.id}-${currentSlide}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full"
            >
              <DesignerPortfolioImage
                src={slides[currentSlide] ?? ''}
                alt={`Portofolio ${designer.name} (${designer.studio}) · foto ${currentSlide + 1} dari ${totalSlides}`}
                designerName={designer.name}
                studioName={designer.studio}
                priority
                sizes="(max-width: 640px) 100vw, 576px"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Top-left Slide Counter Pill */}
          <div
            aria-live="polite"
            className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-[#1A1816]/75 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.1em] text-[#FFFFFF] backdrop-blur-sm tabular-nums"
          >
            {currentSlide + 1} / {totalSlides}
          </div>

          {/* Top-right Circular Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil desainer"
            className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1A1816]/75 text-[#FFFFFF] backdrop-blur-sm transition-colors duration-200 hover:bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
          >
            <X className="h-4 w-4" />
          </button>

          {/* Prev / Next Glassmorphism Buttons */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto sebelumnya"
                className="absolute left-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1A1816]/70 text-[#FFFFFF] backdrop-blur-sm transition-colors duration-200 hover:bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="absolute right-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#1A1816]/70 text-[#FFFFFF] backdrop-blur-sm transition-colors duration-200 hover:bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Subtle Bottom Gradient Scrim for Pagination Dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#1A1816]/80 via-[#1A1816]/30 to-transparent"
          />

          {/* Bottom-center Responsive Pagination Dots */}
          {totalSlides > 1 && (
            <div
              role="tablist"
              aria-label="Pilih foto portofolio"
              className="absolute inset-x-0 bottom-3.5 z-20 flex flex-wrap items-center justify-center gap-1.5 px-4"
            >
              {slides.map((_, idx) => {
                const isActive = idx === currentSlide;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan foto ${idx + 1} dari ${totalSlides}`}
                    onClick={() =>
                      goToSlide(idx, idx >= currentSlide ? 1 : -1)
                    }
                    className="group flex cursor-pointer items-center justify-center py-1 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-5 bg-[#FFFFFF]'
                          : 'w-1.5 bg-[#FFFFFF]/50 group-hover:bg-[#FFFFFF]/80'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 2. DESIGNER PROFILE BODY */}
        <div className="p-6 md:p-7">
          {/* Horizontal Identity Lockup */}
          <div className="flex items-center gap-4">
            <DesignerAvatar
              src={designer.avatar}
              name={designer.name}
              sizeClass="h-16 w-16"
              textSizeClass="text-[20px]"
              borderClass="border-2 border-[#E5E1DA]"
            />

            <div className="min-w-0">
              <h3 className="font-serif text-[26px] leading-tight text-[#1A1816] sm:text-[30px]">
                {designer.name}
              </h3>
              <p className="mt-1 font-sans text-[13.5px] leading-snug text-[#635F5A]">
                {designer.studio} · {designer.specialty}
              </p>
            </div>
          </div>

          {/* 3. 2-COLUMN INVESTMENT TRANSPARENCY BOX */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#E6E2DC] bg-[#F2EFEA] p-4">
            <div>
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#85807A]">
                ESTIMASI TOTAL PROYEK
              </p>
              <p className="mt-1.5 font-sans text-sm font-semibold text-[#1A1816] tabular-nums sm:text-base">
                {designer.projectBudget}
              </p>
            </div>

            <div className="border-l border-[#E5E1DA] pl-3">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#85807A]">
                ESTIMASI JASA DESAIN
              </p>
              <p className="mt-1.5 font-sans text-sm font-semibold text-[#1A1816] tabular-nums sm:text-base">
                {designer.designFee}
              </p>
            </div>
          </div>

          <p className="mb-5 mt-2.5 font-sans text-[11.5px] leading-relaxed text-[#7A746C]">
            Angka di atas merupakan simulasi anggaran dari Archterior. Biaya
            aktual dapat berbeda sesuai luas ruangan, pilihan material,
            kompleksitas desain, dan penawaran resmi dari studio.
          </p>

          {/* 4. SIGNATURE STYLE TAGS & DESIGNER BIO */}
          <div className="flex flex-wrap gap-2">
            {designer.styles.map((style) => (
              <span
                key={style}
                className="rounded-full border border-[#E5E1DA] bg-[#FFFFFF] px-3 py-1 font-sans text-xs text-[#1A1816]"
              >
                {style}
              </span>
            ))}
          </div>

          <p className="mt-4 font-sans text-[14.5px] leading-relaxed text-[#635F5A]">
            {designer.bio}
          </p>

          {/* 5. CONDITIONAL SOCIAL LINKS & PRIMARY MATCHMAKING CTA */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {designer.linkedinUrl && (
              <a
                href={designer.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-2 font-sans text-[13px] font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816]/40 hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
              >
                <Linkedin className="h-3.5 w-3.5 shrink-0" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
              </a>
            )}

            <a
              href={designer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-2 font-sans text-[13px] font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816]/40 hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
            >
              <Instagram className="h-3.5 w-3.5 shrink-0" />
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
            </a>
          </div>

          {/* 6. CONSULTATION SESSION PRICING */}
          <div className="mt-5 rounded-2xl border border-[#E6E2DC] bg-[#F2EFEA] p-4">
            <p className="font-sans text-[12px] font-medium text-[#1A1816]">
              Tarif per sesi • {designer.consultation?.durationMinutes ?? 60}{' '}
              menit
            </p>

            <div className="mt-3 divide-y divide-[#E5E1DA]">
              <div className="flex items-start justify-between gap-4 pb-2.5">
                <div className="min-w-0">
                  <p className="font-sans text-[13px] font-medium text-[#1A1816]">
                    Online · {designer.consultation?.durationMinutes ?? 60}{' '}
                    menit
                  </p>
                  <p className="mt-0.5 font-sans text-[11.5px] text-[#7A746C]">
                    Panggilan video
                  </p>
                </div>
                <p className="shrink-0 font-sans text-sm font-semibold text-[#1A1816] tabular-nums">
                  {getMethodPriceDisplay(designer.consultation?.online)}
                </p>
              </div>

              <div className="flex items-start justify-between gap-4 pt-2.5">
                <div className="min-w-0">
                  <p className="font-sans text-[13px] font-medium text-[#1A1816]">
                    Tatap muka di studio ·{' '}
                    {designer.consultation?.durationMinutes ?? 60} menit
                  </p>
                  <p className="mt-0.5 font-sans text-[11.5px] text-[#7A746C]">
                    Berdasarkan kesepakatan lokasi
                  </p>
                </div>
                <p className="shrink-0 font-sans text-sm font-semibold text-[#1A1816] tabular-nums">
                  {getMethodPriceDisplay(designer.consultation?.inStudio)}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-2.5 font-sans text-[11.5px] leading-relaxed text-[#7A746C]">
            Tarif dan ketersediaan akan dikonfirmasi oleh tim Archterior.
            Diskusi awal dengan tim Archterior gratis. Anda hanya membayar jika
            sepakat berkonsultasi dengan desainer.
          </p>

          <button
            type="button"
            onClick={() => onRequestConsultation(designer)}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1A1816] px-6 py-3.5 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
          >
            <span>Ajukan Proyek dengan {designer.name}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={handleCompareButtonClick}
            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3.5 font-sans text-[14.5px] font-medium text-neutral-900 transition-colors duration-200 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
          >
            <span>{compareButtonLabel}</span>
          </button>

          {visibleLimitAlert && (
            <p
              role="alert"
              className="mt-2.5 rounded-xl border border-[#DFDBD4] bg-[#F2EFEA] px-3.5 py-2.5 text-center font-sans text-[12px] leading-relaxed text-[#5C5752]"
            >
              {compareLimitMessage}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
