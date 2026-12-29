'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { DESIGNERS, STYLE_CATEGORIES } from '@/src/data/designers';

interface HomeAboutTeaserProps {
  onLearnMore: () => void;
}

const PLATFORM_HIGHLIGHTS = [
  {
    from: 0,
    to: DESIGNERS.length,
    suffix: '',
    label: 'Desainer Interior Pilihan',
    subtext: `Seleksi ketat berdasarkan karya terbangun & ${STYLE_CATEGORIES.length} gaya desain`,
  },
  {
    from: 100,
    to: 0,
    suffix: '%',
    label: 'Biaya Rekomendasi Awal',
    subtext:
      'Tinjauan rincian proyek & diskusi awal bersama tim Archterior gratis',
  },
  {
    from: 0,
    to: 100,
    suffix: '%',
    label: 'Transparansi Estimasi',
    subtext:
      'Kisaran anggaran proyek, jasa desain & tarif konsultasi terbuka di awal',
  },
] as const;

const METRIC_DELAYS = [0.1, 0.22, 0.34] as const;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function HomeAboutTeaser({
  onLearnMore,
}: HomeAboutTeaserProps) {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimatedStatsRef = useRef(false);
  const [metricValues, setMetricValues] = useState<number[]>(() =>
    PLATFORM_HIGHLIGHTS.map((item) => item.from)
  );

  useEffect(() => {
    const node = statsRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let rafId: number | null = null;
    const DURATION_MS = 1400;

    const startCounters = () => {
      if (hasAnimatedStatsRef.current) return;
      hasAnimatedStatsRef.current = true;
      const startTime = performance.now();

      const tick = (now: number) => {
        const progress = Math.min(1, (now - startTime) / DURATION_MS);
        const eased = easeOutCubic(progress);

        setMetricValues(
          PLATFORM_HIGHLIGHTS.map((item) =>
            Math.round(item.from + (item.to - item.from) * eased)
          )
        );

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          startCounters();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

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
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: -12, y: -12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute inset-0"
            >
              <div className="h-full w-full translate-x-3 translate-y-3 rounded-[24px] border border-[#DFDBD4] sm:translate-x-4 sm:translate-y-4" />
            </motion.div>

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
            Mengapa Mencari Desainer Interior Lewat Archterior?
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

          {/* Key Platform Metrics with Animated Hairlines & Counting Numbers */}
          <div ref={statsRef} className="relative mb-10 py-7">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#E5E1DA]"
            />

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {PLATFORM_HIGHLIGHTS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: METRIC_DELAYS[idx],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <p className="font-serif text-[32px] leading-none text-[#1A1816] tabular-nums sm:text-[36px]">
                    {metricValues[idx]}
                    {metric.suffix}
                  </p>
                  <p className="mt-1.5 font-sans text-[14px] font-medium text-[#1A1816]">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-sans text-[12.5px] leading-snug text-[#635F5A]">
                    {metric.subtext}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#E5E1DA]"
            />
          </div>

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
              className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#1A1816] px-8 py-4 font-sans text-[15px] font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2EFEA]"
            >
              <span>Tentang Peran Archterior</span>
              <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1.5" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
