'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Instagram,
  Linkedin,
  UserRound,
  X,
} from 'lucide-react';
import { DesignerPortfolioImage } from '@/components/DesignerMedia';
import type { Designer } from '@/src/data/designers';

interface PortfolioGalleryModalProps {
  designer: Designer | null;
  onClose: () => void;
  onOpenProfile: (designer: Designer) => void;
  onRequestConsultation: (designer: Designer) => void;
}

const SWIPE_THRESHOLD_PX = 40;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 40 : -40,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -40 : 40,
    opacity: 0,
  }),
};

export default function PortfolioGalleryModal({
  designer,
  onClose,
  onOpenProfile,
  onRequestConsultation,
}: PortfolioGalleryModalProps) {
  return (
    <AnimatePresence>
      {designer && (
        <PortfolioGalleryContent
          key={designer.id}
          designer={designer}
          onClose={onClose}
          onOpenProfile={onOpenProfile}
          onRequestConsultation={onRequestConsultation}
        />
      )}
    </AnimatePresence>
  );
}

function PortfolioGalleryContent({
  designer,
  onClose,
  onOpenProfile,
  onRequestConsultation,
}: {
  designer: Designer;
  onClose: () => void;
  onOpenProfile: (designer: Designer) => void;
  onRequestConsultation: (designer: Designer) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchCurrentRef = useRef<{ x: number; y: number } | null>(null);

  const projects = designer.portfolioProjects;
  const totalSlides = projects.length;
  const activeProject = projects[activeIndex] ?? projects[0];

  const goToSlide = useCallback(
    (nextIndex: number, dir?: number) => {
      if (totalSlides <= 1) return;
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setDirection(dir ?? (normalized >= activeIndex ? 1 : -1));
      setActiveIndex(normalized);
    },
    [activeIndex, totalSlides]
  );

  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % totalSlides);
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
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1A1816]/90 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri Portofolio ${designer.name}`}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-y-auto rounded-2xl border border-white/[0.12] bg-[#1A1816] p-4 text-[#FFFFFF] shadow-2xl sm:p-6"
      >
        {/* ================================================================
            MODAL HEADER
        ================================================================ */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.12] pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2 className="font-serif text-xl leading-tight text-[#FFFFFF] sm:text-2xl">
                {designer.name}
              </h2>
              <span className="font-sans text-xs text-[#D4D0CA] sm:text-sm">
                {designer.studio}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <a
                href={designer.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FAF8F5] px-3 py-1 font-sans text-[11px] font-medium text-[#1A1816] transition-colors duration-200 hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <Instagram className="h-3 w-3 shrink-0" />
                <span>Instagram</span>
              </a>

              {designer.linkedinUrl && (
                <a
                  href={designer.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#DFDBD4] bg-[#FAF8F5] px-3 py-1 font-sans text-[11px] font-medium text-[#1A1816] transition-colors duration-200 hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
                >
                  <Linkedin className="h-3 w-3 shrink-0" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="hidden rounded-full border border-white/15 bg-white/10 px-3 py-1 font-sans text-[11px] font-medium text-[#FFFFFF] tabular-nums sm:inline-flex">
              {designer.projectBudget}
            </span>

            <span
              aria-live="polite"
              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-sans text-xs font-medium text-[#FFFFFF] tabular-nums"
            >
              {activeIndex + 1} / {totalSlides}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup galeri portofolio"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#FFFFFF] transition-colors duration-200 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Mobile Budget Pill Row */}
        <div className="mb-3 flex items-center justify-between sm:hidden">
          <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-sans text-[11px] font-medium text-[#FFFFFF] tabular-nums">
            {designer.projectBudget}
          </span>
          <span className="font-sans text-[11px] text-[#A6A19C]">
            Geser foto untuk melihat proyek lain
          </span>
        </div>

        {/* ================================================================
            SWIPEABLE MAIN CAROUSEL FRAME (4:3 mobile / 16:10 desktop)
        ================================================================ */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-[4/3] w-full select-none touch-pan-y overflow-hidden rounded-xl bg-[#141210] sm:aspect-[16/10]"
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={`${designer.id}-${activeIndex}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full"
            >
              <DesignerPortfolioImage
                src={activeProject?.imageUrl ?? ''}
                alt={`${activeProject?.projectName ?? designer.name} · ${activeProject?.roomType ?? 'Interior'}`}
                priority
                sizes="(max-width: 896px) 100vw, 860px"
                className="h-full w-full object-cover"
                draggable={false}
              />
            </motion.div>
          </AnimatePresence>

          {/* Left / Right Navigation Arrow Buttons */}
          {totalSlides > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto proyek sebelumnya"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1A1816]/75 text-[#FFFFFF] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto proyek berikutnya"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#1A1816]/75 text-[#FFFFFF] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {/* Subtle Bottom Caption Bar */}
          {activeProject && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#141210]/95 via-[#141210]/65 to-transparent px-4 pb-4 pt-12 sm:px-6 sm:pb-5">
              <p className="font-serif text-lg leading-snug text-[#FFFFFF] sm:text-xl">
                {activeProject.projectName}
              </p>
            </div>
          )}
        </div>

        {/* ================================================================
            MODAL FOOTER: MINI THUMBNAIL STRIP, PAGINATION DOTS & QUICK CTAs
        ================================================================ */}
        <div className="mt-4 flex flex-col gap-4">
          {/* Clickable Thumbnail Strip */}
          <div
            role="tablist"
            aria-label="Pilih foto portofolio"
            className="no-scrollbar flex items-center gap-2.5 overflow-x-auto py-1"
          >
            {projects.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`${project.projectName}-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Lihat ${project.projectName} (${idx + 1} dari ${totalSlides})`}
                  onClick={() =>
                    goToSlide(idx, idx >= activeIndex ? 1 : -1)
                  }
                  className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF] sm:h-16 sm:w-24 ${
                    isActive
                      ? 'opacity-100 ring-2 ring-[#FFFFFF]'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <Image
                    src={project.imageUrl}
                    alt={project.projectName}
                    fill
                    sizes="96px"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Bar: Pagination Dots + Secondary Profile & Consultation Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.12] pt-3.5">
            {/* Pagination Dots */}
            <div className="flex items-center gap-1.5">
              {projects.map((_, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() =>
                      goToSlide(idx, idx >= activeIndex ? 1 : -1)
                    }
                    className="cursor-pointer py-1 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'w-5 bg-[#FFFFFF]'
                          : 'w-1.5 bg-[#FFFFFF]/40 hover:bg-[#FFFFFF]/75'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenProfile(designer)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 px-4 py-2 font-sans text-xs font-medium text-[#FFFFFF] transition-colors hover:border-[#FFFFFF] hover:bg-white/10"
              >
                <UserRound className="h-3.5 w-3.5" />
                <span>Profil &amp; Estimasi</span>
              </button>

              <button
                type="button"
                onClick={() => onRequestConsultation(designer)}
                className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full bg-[#FFFFFF] px-4 py-2 font-sans text-xs font-medium text-[#1A1816] transition-colors hover:bg-[#EAE6DF]"
              >
                <span>Ajukan Proyek</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
