'use client';

import { ArrowUpRight } from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPolaroidPortrait,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import type { Designer } from '@/src/data/designers';

interface DesignerCardProps {
  designer: Designer;
  onSelect: (designer: Designer) => void;
  onOpenGallery?: (designer: Designer) => void;
  variant?: 'directory' | 'bento';
  sizeClass?: string;
  imageSizes?: string;
}

export default function DesignerCard({
  designer,
  onSelect,
  onOpenGallery,
  variant = 'directory',
  sizeClass = 'h-[360px]',
  imageSizes = '(max-width: 768px) 62vw, (max-width: 1280px) 58vw, 32vw',
}: DesignerCardProps) {
  const coverProject = designer.portfolioProjects[0];
  const coverImage = coverProject?.imageUrl ?? designer.portfolioImages[0] ?? '';

  if (variant === 'bento') {
    return (
      <button
        type="button"
        onClick={() => onSelect(designer)}
        aria-label={`Lihat profil dan portofolio ${designer.name} dari ${designer.studio}`}
        className={`group relative block w-full ${sizeClass} cursor-pointer overflow-hidden rounded-[20px] bg-[#4A3A34] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F2E4]`}
      >
        <DesignerPortfolioImage
          src={coverImage}
          alt={`Karya desain interior ${designer.name} — ${designer.studio}`}
          sizes={imageSizes}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C211D]/95 via-[#4A3A34]/45 to-transparent"
        />

        <span className="absolute left-3.5 top-3.5 z-10 rounded-full border border-[#EBD7BE]/25 bg-[#4A3A34]/85 px-3 py-1 font-sans text-[11px] font-medium tracking-wide text-[#F9F2E4] backdrop-blur-md tabular-nums">
          {designer.projectBudget}
        </span>

        <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-4 md:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <DesignerAvatar
              src={designer.avatar}
              name={designer.name}
              sizeClass="h-12 w-12"
              textSizeClass="text-[15px]"
              borderClass="border border-[#F9F2E4]/85 shadow-md"
              fallbackBgClass="bg-[#3A2D27] text-[#F5F0EC]"
            />

            <div className="min-w-0">
              <p className="truncate font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#EBD7BE]">
                {designer.styles[0]}
              </p>
              <h3 className="mt-0.5 truncate font-serif text-[18px] leading-tight text-[#F9F2E4] md:text-[20px]">
                {designer.name}
              </h3>
              <p className="truncate font-sans text-[12px] text-[#EBD7BE]/90">
                {designer.studio}
              </p>
            </div>
          </div>

          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F9F2E4] text-[#4A3A34] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D0AE92]"
          >
            <ArrowUpRight className="h-4 w-4 stroke-[1.8]" />
          </span>
        </div>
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
    <article className="flex flex-row items-stretch gap-4 rounded-2xl border border-[#E6DFD5] bg-[#FAF8F5] p-3.5 shadow-[0_2px_12px_rgba(36,27,23,0.05)] transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(36,27,23,0.09)] sm:p-4">
      {/* Left Column (~38%): Polaroid Portrait with Masking Tape + Left-Aligned Typography */}
      <button
        type="button"
        onClick={() => onSelect(designer)}
        aria-label={`Lihat profil lengkap ${designer.name} — ${designer.studio}`}
        className="group/profile flex w-[38%] shrink-0 cursor-pointer flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] rounded-lg"
      >
        {/* Realistic White Polaroid Frame with Paper Masking Tape */}
        <div className="relative mt-2 border border-stone-200/80 bg-white p-2 pb-5 shadow-[0_4px_14px_rgba(0,0,0,0.10)] transition-transform duration-300 group-hover/profile:-rotate-[0.6deg]">
          {/* Semi-transparent Paper Masking Tape Strip */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-4 w-14 -translate-x-1/2 border-x border-white/70 bg-[#EAE5DC]/90 shadow-xs backdrop-blur-[1px]"
          />

          <DesignerPolaroidPortrait src={designer.avatar} name={designer.name} />
        </div>

        {/* Designer Identity Stack Below Polaroid */}
        <div className="mt-3 min-w-0">
          <p className="font-sans text-[10px] font-semibold uppercase leading-tight tracking-wider text-[#75655A]">
            {designer.styles[0]} &bull; {designer.city}
          </p>
          <h3 className="mt-0.5 font-serif text-base font-bold leading-snug text-[#241B17] transition-colors group-hover/profile:text-[#77574A] sm:text-lg">
            {designer.name}
          </h3>
          <p className="mt-0.5 font-sans text-xs leading-tight text-[#5C4D44] sm:text-sm">
            {designer.studio}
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
        className="group/photo relative w-[62%] min-h-[220px] cursor-pointer overflow-hidden rounded-xl bg-[#241B17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A8836C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] sm:min-h-[250px]"
      >
        <DesignerPortfolioImage
          src={coverImage}
          alt={
            coverProject
              ? `${coverProject.projectName} — ${coverProject.roomType} oleh ${designer.name}`
              : `Portofolio interior ${designer.name} — ${designer.studio}`
          }
          sizes={imageSizes}
          className="h-full w-full min-h-[220px] object-cover transition-transform duration-500 ease-out group-hover/photo:scale-105 sm:min-h-[250px]"
        />

        {/* Subtle Top/Bottom Vignettes for Crisp Contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#241B17]/30 via-transparent to-[#241B17]/40"
        />

        {/* Top-Left Translucent Budget Pill */}
        <span className="absolute left-3 top-3 z-10 rounded-full border border-white/10 bg-[#241B17]/80 px-3 py-1 font-sans text-[11px] font-medium text-[#F7F4EF] backdrop-blur-md tabular-nums">
          {designer.projectBudget}
        </span>

        {/* Bottom-Right Dark Espresso Circular Action Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleGalleryOpen();
          }}
          aria-label={`Lihat galeri karya ${designer.name}`}
          className="absolute bottom-3 right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#3A2D27]/95 text-[#F7F4EF] shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#241B17] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F4EF]"
        >
          <ArrowUpRight className="h-[18px] w-[18px] stroke-[1.9]" />
        </button>
      </div>
    </article>
  );
}
