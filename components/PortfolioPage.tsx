'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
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

export default function PortfolioPage({
  onNavigate,
  onSelectDesigner,
  onOpenGallery,
}: PortfolioPageProps) {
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
              Designer
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. POLAROID SPLIT GRID DAFTAR DESAINER
      ==================================================================== */}
      <section className="bg-[#FAF8F5] py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
            {DESIGNERS.map((designer) => (
              <DesignerCard
                key={designer.id}
                designer={designer}
                onSelect={onSelectDesigner}
                onOpenGallery={onOpenGallery}
                variant="directory"
              />
            ))}
          </div>
        </div>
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
