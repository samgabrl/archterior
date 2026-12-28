'use client';

import { ArrowUpRight } from 'lucide-react';
import {
  DesignerPolaroidPortrait,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import { IS_CONSULTATION_DEMO_MODE } from '@/src/config/consultation';
import type { Designer } from '@/src/data/designers';
import { getMethodPriceDisplay } from '@/src/utils/consultationPricing';

interface DesignerCardProps {
  designer: Designer;
  onSelect: (designer: Designer) => void;
  onOpenGallery?: (designer: Designer) => void;
  onClickAction?: () => void;
  styleLabel?: string;
  isCompared?: boolean;
  onToggleCompare?: (designer: Designer) => void;
  variant?: 'directory' | 'bento';
  sizeClass?: string;
  imageSizes?: string;
}

export default function DesignerCard({
  designer,
  onSelect,
  onOpenGallery,
  onClickAction,
  styleLabel,
  isCompared = false,
  onToggleCompare,
  variant = 'directory',
  sizeClass = 'h-[360px]',
  imageSizes = '(max-width: 768px) 62vw, (max-width: 1280px) 58vw, 32vw',
}: DesignerCardProps) {
  const coverProject = designer.portfolioProjects[0];
  const coverImage = coverProject?.imageUrl ?? designer.portfolioImages[0] ?? '';

  if (variant === 'bento') {
    const handleClick = onClickAction ?? (() => onSelect(designer));
    const accessibleLabel = styleLabel
      ? `Lihat desainer gaya ${styleLabel}`
      : `Lihat profil dan portofolio ${designer.name} dari ${designer.studio}`;

    return (
      <button
        type="button"
        onClick={handleClick}
        aria-label={accessibleLabel}
        className={`group relative block w-full ${sizeClass} cursor-pointer overflow-hidden rounded-[20px] bg-[#1A1816] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]`}
      >
        <DesignerPortfolioImage
          src={coverImage}
          alt={
            styleLabel
              ? `Inspirasi interior gaya ${styleLabel}`
              : `Karya desain interior ${designer.name} · ${designer.studio}`
          }
          sizes={imageSizes}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {styleLabel && (
          <>
            {/* Mobile Compact Category Badge (No Hover Devices) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#1A1816]/65 via-[#1A1816]/25 to-transparent p-4 pr-16 md:hidden">
              <span className="inline-block rounded-full bg-[#1A1816]/75 px-3 py-1 font-sans text-[12px] font-medium leading-tight text-[#FAF8F5] backdrop-blur-[2px]">
                {styleLabel}
              </span>
            </div>

            {/* Desktop Hover Dark Bottom Gradient & Category Prompt */}
            <div className="pointer-events-none absolute inset-0 z-10 hidden items-end bg-gradient-to-t from-[#1A1816]/80 via-[#1A1816]/30 to-transparent p-5 pr-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
              <div className="translate-y-2 transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                <p className="font-serif text-[20px] leading-snug text-[#FFFFFF]">
                  {styleLabel}
                </p>
                <p className="mt-0.5 font-sans text-[12.5px] font-medium text-[#F2EFEA]/90">
                  Lihat Desainer Gaya Ini
                </p>
              </div>
            </div>
          </>
        )}

        <span
          aria-hidden="true"
          className="absolute bottom-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1816]/10 bg-[#FFFFFF] text-[#1A1816] shadow-[0_4px_14px_rgba(26,24,22,0.18)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-[#EAE6DF] md:bottom-5 md:right-5"
        >
          <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
        </span>
      </button>
    );
  }

  const handleGalleryOpen = () => {
    if (onOpenGallery) {
      onOpenGallery(designer);
    } else {
      onSelect(designer);
    }
  };

  return (
    <article className="flex flex-row items-stretch gap-4 rounded-2xl border border-[#E6E2DC] bg-[#FFFFFF] p-3.5 shadow-[0_2px_12px_rgba(26,24,22,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D6D1C9] hover:shadow-[0_10px_28px_rgba(26,24,22,0.08)] sm:p-4">
      {/* Left Column (~38%): Polaroid Portrait with Masking Tape + Left-Aligned Typography */}
      <button
        type="button"
        onClick={() => onSelect(designer)}
        aria-label={`Lihat profil lengkap ${designer.name} · ${designer.studio}`}
        className="group/profile flex w-[38%] shrink-0 cursor-pointer flex-col justify-between rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
      >
        {/* Realistic White Polaroid Frame with Paper Masking Tape */}
        <div className="relative mt-2 border border-[#E6E2DC] bg-[#FFFFFF] p-2 pb-5 shadow-[0_4px_14px_rgba(0,0,0,0.08)] transition-transform duration-300 group-hover/profile:-translate-y-0.5 group-hover/profile:-rotate-1">
          {/* Semi-transparent Paper Masking Tape Strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-14 -translate-x-1/2 border-x border-white/70 bg-[#EAE6DF]/90 shadow-xs backdrop-blur-[1px]"
          />

          <DesignerPolaroidPortrait src={designer.avatar} name={designer.name} />
        </div>

        {/* Designer Identity Stack Below Polaroid */}
        <div className="mt-3 min-w-0">
          <h3 className="font-serif text-base font-bold leading-snug text-[#1A1816] transition-colors group-hover/profile:text-[#635F5A] sm:text-lg">
            {designer.name}
          </h3>
          <p className="mt-0.5 font-sans text-xs leading-tight text-[#635F5A] sm:text-sm">
            {designer.studio}
          </p>
          <p className="mt-2 font-sans text-[11px] leading-snug text-[#1A1816] tabular-nums sm:text-[11.5px]">
            <span className="inline-block whitespace-nowrap">
              Online {getMethodPriceDisplay(designer.consultation?.online)}
            </span>
            <span className="mx-1 text-[#85807A]" aria-hidden="true">
              ·
            </span>
            <span className="inline-block whitespace-nowrap">
              Tatap muka{' '}
              {getMethodPriceDisplay(designer.consultation?.inStudio)}
            </span>
          </p>
          <p className="mt-0.5 font-sans text-[10.5px] leading-tight text-[#7A746C]">
            {IS_CONSULTATION_DEMO_MODE
              ? `Simulasi tarif per sesi • ${designer.consultation?.durationMinutes ?? 60} menit`
              : `Tarif per sesi • ${designer.consultation?.durationMinutes ?? 60} menit`}
          </p>
        </div>
      </button>

      {/* Right Column (~62%): Full-Height Interior Portfolio Preview + Overlaid Controls */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleGalleryOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleGalleryOpen();
          }
        }}
        aria-label={`Buka galeri portofolio ${designer.name} (${designer.portfolioProjects.length} foto)`}
        className="group/photo relative min-h-[220px] w-[62%] cursor-pointer overflow-hidden rounded-xl bg-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] sm:min-h-[250px]"
      >
        <DesignerPortfolioImage
          src={coverImage}
          alt={
            coverProject
              ? `${coverProject.projectName} · ${coverProject.roomType} oleh ${designer.name}`
              : `Portofolio interior ${designer.name} · ${designer.studio}`
          }
          sizes={imageSizes}
          className="h-full min-h-[220px] w-full object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105 sm:min-h-[250px]"
        />

        {/* Subtle Bottom Vignette for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1816]/40 via-transparent to-transparent"
        />

        {/* Top-Right Compare Pill Button */}
        {onToggleCompare && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(designer);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.stopPropagation();
              }
            }}
            aria-pressed={isCompared}
            aria-label={
              isCompared
                ? `Hapus ${designer.name} dari perbandingan`
                : `Bandingkan ${designer.name}`
            }
            className={`absolute right-3 top-3 z-10 inline-flex cursor-pointer items-center rounded-full border px-3 py-1 font-sans text-xs font-medium shadow-sm transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
              isCompared
                ? 'border-[#1A1816] bg-[#1A1816] text-[#FAF8F5] hover:bg-[#33302D]'
                : 'border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] hover:border-[#1A1816]'
            }`}
          >
            {isCompared ? '✓ Dipilih' : '+ Bandingkan'}
          </button>
        )}

        {/* Bottom-Right Matte Charcoal Circular Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleGalleryOpen();
          }}
          aria-label={`Lihat galeri karya ${designer.name}`}
          className="absolute bottom-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#1A1816]/90 text-[#FFFFFF] shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
        >
          <ArrowUpRight className="h-[18px] w-[18px] stroke-[1.9] transition-transform duration-200 group-hover/photo:-translate-y-0.5 group-hover/photo:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}
