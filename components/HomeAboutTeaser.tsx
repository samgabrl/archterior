'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';

interface HomeAboutTeaserProps {
  onLearnMore: () => void;
}

const PLATFORM_HIGHLIGHTS = [
  {
    value: '9',
    label: 'Interior Desainer Pilihan',
    subtext: 'Seleksi ketat berdasarkan karya terbangun & karakter gaya',
  },
  {
    value: '0%',
    label: 'Biaya Rekomendasi Awal',
    subtext: 'Seleksi rincian proyek & sesi Konsultasi Awal gratis bagi klien',
  },
  {
    value: '100%',
    label: 'Transparansi Estimasi',
    subtext: 'Kisaran anggaran proyek & biaya studio terbuka sebelum kontak',
  },
] as const;

export default function HomeAboutTeaser({
  onLearnMore,
}: HomeAboutTeaserProps) {
  return (
    <section
      id="home-about-teaser"
      className="bg-[#F2EFEA] px-6 py-24 md:px-12 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Column: Editorial Architectural Photo with Offset Hairline Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto max-w-[460px] lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[24px] border border-[#DFDBD4] sm:translate-x-4 sm:translate-y-4"
            />

            <div className="relative z-10">
              <BeforeAfterSlider
                leftImageSrc="/assets/aistudio/Gemini_Generated_Image_ed9d25e16c1a27ca__2__5ff27fad.webp"
                leftImageAlt="Realisasi interior ruang makan dan ruang keluarga bernuansa kayu walnut dan rak batu travertine"
                rightImageSrc="/assets/aistudio/Gemini_Generated_Image_ed9d25e16c1a27ca__1__fa1729e5.webp"
                rightImageAlt="Sketsa garis arsitektur ruang makan dan ruang keluarga yang sejajar dengan realisasi interior"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Independent Intermediary Narrative */}
        <div className="lg:col-span-7">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 font-serif text-[34px] leading-[1.15] text-[#1A1816] text-balance sm:text-[40px] lg:text-[44px]"
          >
            Mengapa Memilih Desainer Interior Melalui Mitra Independen?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-10 max-w-2xl font-sans text-[16px] leading-relaxed text-[#635F5A]"
          >
            Mencari desainer interior yang tepat sering kali memakan waktu
            berbulan-bulan dan berisiko tidak sesuai selera desain maupun
            anggaran. Sebagai platform pencarian dan rekomendasi desainer
            interior yang netral, Archterior memetakan kekuatan spesifik tiap
            desainer sehingga Anda langsung terhubung dengan studio yang
            benar-benar sesuai dengan kebutuhan ruang dan anggaran proyek Anda.
          </motion.p>

          {/* Key Platform Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mb-10 grid grid-cols-1 gap-6 border-y border-[#E5E1DA] py-7 sm:grid-cols-3"
          >
            {PLATFORM_HIGHLIGHTS.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif text-[32px] leading-none text-[#1A1816] tabular-nums sm:text-[36px]">
                  {metric.value}
                </p>
                <p className="mt-1.5 font-sans text-[14px] font-medium text-[#1A1816]">
                  {metric.label}
                </p>
                <p className="mt-1 font-sans text-[12.5px] leading-snug text-[#635F5A]">
                  {metric.subtext}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              delay: 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <button
              type="button"
              onClick={onLearnMore}
              className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#1A1816] px-8 py-4 font-sans text-[15px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]"
            >
              <span>Tentang Peran Archterior</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
