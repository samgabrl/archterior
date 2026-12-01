'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HOME_ABOUT_TEASER_IMAGE } from '@/src/data/designers';

interface HomeAboutTeaserProps {
  onLearnMore: () => void;
}

const PLATFORM_HIGHLIGHTS = [
  {
    value: '8',
    label: 'Prinsipal Terkurasi',
    subtext: 'Seleksi ketat berdasarkan karya terbangun & karakter gaya',
  },
  {
    value: '0%',
    label: 'Biaya Pencocokan Awal',
    subtext: 'Kurasi brief & sesi Discovery Call gratis bagi klien',
  },
  {
    value: '100%',
    label: 'Transparansi Estimasi',
    subtext: 'Skala budget proyek & fee studio terbuka sebelum kontak',
  },
] as const;

export default function HomeAboutTeaser({
  onLearnMore,
}: HomeAboutTeaserProps) {
  return (
    <section
      id="home-about-teaser"
      className="bg-[#F9F2E4] px-6 py-24 md:px-12 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Architectural Photo with Offset Hairline Frame */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[460px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] border border-[#D0AE92] sm:translate-x-4 sm:translate-y-4"
            />

            <div className="group relative z-10 aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#EBD7BE] via-[#D0AE92]/40 to-[#A8836C]/25">
              <Image
                src={HOME_ABOUT_TEASER_IMAGE}
                alt="Ruang keluarga arsitektural minimalis hangat dengan panel kayu ek, batu travertine, dan pencahayaan alami"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                referrerPolicy="no-referrer"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Independent Intermediary Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-3 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A8836C]">
            03. KURATOR INDEPENDEN
          </p>

          <h2 className="mb-6 font-serif text-[34px] leading-[1.15] text-[#4A3A34] text-balance sm:text-[40px] lg:text-[44px]">
            Mengapa Memilih Arsitek Interior Melalui Penengah Independen?
          </h2>

          <p className="mb-10 max-w-2xl font-sans text-[16px] leading-relaxed text-[#77574A]">
            Mencari desainer interior yang tepat sering kali memakan waktu
            berbulan-bulan dan berisiko tidak cocok secara estetika maupun
            skala biaya. Sebagai platform kurasi pihak ketiga yang netral,
            Archterior memetakan kekuatan spesifik tiap prinsipal sehingga Anda
            langsung terhubung dengan studio yang benar-benar selaras dengan
            visi ruang dan anggaran proyek Anda.
          </p>

          {/* Key Platform Metrics */}
          <div className="mb-10 grid grid-cols-1 gap-6 border-y border-[#D0AE92]/50 py-7 sm:grid-cols-3">
            {PLATFORM_HIGHLIGHTS.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif text-[32px] leading-none text-[#4A3A34] tabular-nums sm:text-[36px]">
                  {metric.value}
                </p>
                <p className="mt-1.5 font-sans text-[14px] font-medium text-[#4A3A34]">
                  {metric.label}
                </p>
                <p className="mt-1 font-sans text-[12.5px] leading-snug text-[#77574A]">
                  {metric.subtext}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onLearnMore}
            className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-8 py-4 font-sans text-[15px] font-medium text-[#F9F2E4] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4A3A34] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F9F2E4]"
          >
            <span>Tentang Peran Archterior</span>
            <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
