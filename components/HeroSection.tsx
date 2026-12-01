'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_BG_IMAGE } from '@/src/data/designers';

interface HeroSectionProps {
  onExploreDirectory: () => void;
  onStartMatchmaking: () => void;
}

export default function HeroSection({
  onExploreDirectory,
  onStartMatchmaking,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#4A3A34]"
    >
      {/* Full-Bleed Architectural Living Room Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_BG_IMAGE}
          alt="Ruang keluarga arsitektural kontemporer dengan bukaan kaca penuh dan nuansa hangat"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />

        {/* Warm Atmospheric Horizontal Espresso Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(44, 33, 29, 0.92) 0%, rgba(74, 58, 52, 0.72) 52%, rgba(74, 58, 52, 0.32) 100%)',
          }}
        />

        {/* Subtle Top Navbar Gradient for Crisp Navigation Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-44"
          style={{
            background:
              'linear-gradient(180deg, rgba(44, 33, 29, 0.7) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1380px] flex-col justify-center px-6 pb-16 pt-28 sm:px-10 sm:pt-32 lg:px-14 lg:py-28">
        <div className="grid w-full grid-cols-1 items-center lg:grid-cols-12">
          {/* Left Column: Matchmaking Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:col-span-8"
          >
            <p className="mb-4 font-sans text-[11.5px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
              PLATFORM KURASI &amp; PENCOCOKAN ARSITEK INTERIOR INDONESIA
            </p>

            <h1 className="max-w-[760px] font-serif text-[36px] leading-[1.12] tracking-[-0.01em] text-[#F9F2E4] text-balance sm:text-[46px] xl:text-[54px]">
              Temukan Arsitek Interior Terbaik yang Tepat untuk Ruang &amp;
              Anggaran Anda.
            </h1>

            <p className="mt-5 max-w-2xl font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE] sm:text-[16.5px]">
              Archterior bertindak sebagai penengah independen yang mengkurasi 8
              prinsipal desainer interior terkemuka di Indonesia—mempertemukan
              kebutuhan ruang dan gaya desain Anda dengan profesional yang
              paling sesuai secara estetika maupun budget.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExploreDirectory}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-7 py-3.5 font-sans text-[14.5px] font-medium tracking-[0.01em] text-[#F9F2E4] shadow-[0_12px_30px_rgba(32,22,18,0.36)] transition-all duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A3A34]"
              >
                <span>Jelajahi Direktori Arsitek</span>
                <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={onStartMatchmaking}
                className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-[#EBD7BE]/50 bg-[#4A3A34]/45 px-7 py-3.5 font-sans text-[14.5px] font-medium text-[#F9F2E4] backdrop-blur-sm transition-all duration-200 hover:border-[#F9F2E4] hover:bg-[#F9F2E4] hover:text-[#4A3A34] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <span>Ajukan Pencocokan Gratis</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Subtle Editorial Trust Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid max-w-3xl grid-cols-1 gap-6 border-t border-[#EBD7BE]/20 pt-6 sm:grid-cols-3 lg:mt-20"
        >
          <div>
            <p className="font-serif text-[26px] leading-none text-[#F9F2E4] tabular-nums">
              8 Prinsipal
            </p>
            <p className="mt-1.5 font-sans text-[12.5px] font-light text-[#EBD7BE]/85">
              Desainer interior terkemuka &amp; anggota ID12 terkurasi
            </p>
          </div>
          <div>
            <p className="font-serif text-[26px] leading-none text-[#F9F2E4] tabular-nums">
              Rp 400 Jt – 5 M+
            </p>
            <p className="mt-1.5 font-sans text-[12.5px] font-light text-[#EBD7BE]/85">
              Transparansi skala proyek &amp; estimasi fee sejak awal
            </p>
          </div>
          <div>
            <p className="font-serif text-[26px] leading-none text-[#F9F2E4]">
              Independen
            </p>
            <p className="mt-1.5 font-sans text-[12.5px] font-light text-[#EBD7BE]/85">
              Rekomendasi objektif tanpa biaya konsultasi brief
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
