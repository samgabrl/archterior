'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import type { Designer } from '@/src/data/designers';

interface DesignerDetailModalProps {
  designer: Designer | null;
  onClose: () => void;
  onRequestConsultation: (designer: Designer) => void;
}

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
}: DesignerDetailModalProps) {
  return (
    <AnimatePresence>
      {designer && (
        <DesignerModalContent
          key={designer.id}
          designer={designer}
          onClose={onClose}
          onRequestConsultation={onRequestConsultation}
        />
      )}
    </AnimatePresence>
  );
}

function DesignerModalContent({
  designer,
  onClose,
  onRequestConsultation,
}: {
  designer: Designer;
  onClose: () => void;
  onRequestConsultation: (designer: Designer) => void;
}) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);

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
      aria-label={`Profil Prinsipal ${designer.name}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#2C211D]/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[24px] bg-[#F9F2E4] text-[#4A3A34] shadow-2xl"
      >
        {/* 1. TOP DYNAMIC PORTFOLIO SLIDER */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative h-[360px] w-full select-none touch-pan-y overflow-hidden bg-[#4A3A34] sm:h-[420px]"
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
                alt={`Portofolio ${designer.name} (${designer.studio}) — foto ${currentSlide + 1} dari ${totalSlides}`}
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
            className="pointer-events-none absolute left-4 top-4 z-20 rounded-full bg-[#4A3A34]/70 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.1em] text-[#F9F2E4] backdrop-blur-sm tabular-nums"
          >
            {currentSlide + 1} / {totalSlides}
          </div>

          {/* Top-right Circular Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil prinsipal"
            className="absolute right-4 top-4 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#4A3A34]/75 text-[#F9F2E4] backdrop-blur-sm transition-colors duration-200 hover:bg-[#4A3A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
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
                className="absolute left-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#4A3A34]/65 text-[#F9F2E4] backdrop-blur-sm transition-colors duration-200 hover:bg-[#4A3A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto berikutnya"
                className="absolute right-3.5 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#4A3A34]/65 text-[#F9F2E4] backdrop-blur-sm transition-colors duration-200 hover:bg-[#4A3A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Subtle Bottom Gradient Scrim for Pagination Dots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 bg-gradient-to-t from-[#2C211D]/75 via-[#2C211D]/25 to-transparent"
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
                          ? 'w-5 bg-[#F9F2E4]'
                          : 'w-1.5 bg-[#F9F2E4]/50 group-hover:bg-[#F9F2E4]/80'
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
              borderClass="border-2 border-[#D0AE92]"
            />

            <div className="min-w-0">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#A8836C]">
                PRINSIPAL TERKURASI · {designer.city}
              </p>
              <h3 className="mt-0.5 font-serif text-[26px] leading-tight text-[#4A3A34] sm:text-[30px]">
                {designer.name}
              </h3>
              <p className="mt-0.5 font-sans text-[13.5px] leading-snug text-[#77574A]">
                {designer.studio} — {designer.specialty}
              </p>
            </div>
          </div>

          {/* 3. 2-COLUMN INVESTMENT TRANSPARENCY BOX */}
          <div className="my-5 grid grid-cols-2 gap-3 rounded-2xl border border-[#D0AE92]/50 bg-[#EBD7BE]/45 p-4">
            <div>
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#77574A]">
                ESTIMASI TOTAL PROYEK
              </p>
              <p className="mt-1 font-sans text-sm font-semibold text-[#4A3A34] tabular-nums sm:text-base">
                {designer.projectBudget}
              </p>
              <p className="mt-0.5 font-sans text-[11.5px] text-[#77574A]">
                Konstruksi &amp; Furnitur
              </p>
            </div>

            <div className="border-l border-[#D0AE92]/55 pl-3">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#77574A]">
                ESTIMASI JASA DESAIN
              </p>
              <p className="mt-1 font-sans text-sm font-semibold text-[#4A3A34] tabular-nums sm:text-base">
                {designer.designFee}
              </p>
              <p className="mt-0.5 font-sans text-[11.5px] text-[#77574A] tabular-nums">
                {designer.feeNote}
              </p>
            </div>
          </div>

          <p className="-mt-2.5 mb-5 font-sans text-[11px] italic leading-relaxed text-[#77574A]/85">
            *Estimasi kuratorial Archterior berdasarkan skala proyek rata-rata
            studio; penawaran resmi ditentukan setelah survei &amp; brief.
          </p>

          {/* 4. SIGNATURE STYLE TAGS & CURATORIAL BIO */}
          <div className="flex flex-wrap gap-2">
            {designer.styles.map((style) => (
              <span
                key={style}
                className="rounded-full border border-[#D0AE92] bg-[#F9F2E4] px-3 py-1 font-sans text-xs text-[#4A3A34]"
              >
                {style}
              </span>
            ))}
          </div>

          <p className="mt-4 font-sans text-[14.5px] leading-relaxed text-[#4A3A34]/85">
            {designer.bio}
          </p>

          {/* 5. CONDITIONAL SOCIAL LINKS & PRIMARY MATCHMAKING CTA */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            {designer.linkedinUrl && (
              <a
                href={designer.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#4A3A34]/30 px-4 py-2 font-sans text-[13px] font-medium text-[#4A3A34] transition-colors duration-200 hover:border-[#4A3A34] hover:bg-[#4A3A34]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <a
              href={designer.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#4A3A34]/30 px-4 py-2 font-sans text-[13px] font-medium text-[#4A3A34] transition-colors duration-200 hover:border-[#4A3A34] hover:bg-[#4A3A34]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] whitespace-nowrap"
            >
              <span>Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => onRequestConsultation(designer)}
            className="mt-4 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4A3A34] px-6 py-3.5 font-sans text-[14.5px] font-medium text-[#F9F2E4] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F2E4]"
          >
            <span>Ajukan Konsultasi dengan {designer.name}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
