'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import type { PageId } from '@/components/Header';
import {
  ABOUT_HERO_IMAGE,
  ABOUT_PHILOSOPHY_IMAGE,
  MATCHMAKING_FAQS,
  MATCHMAKING_STEPS,
  SERVICE_CTA_TEXTURE,
  SERVICE_JOURNEY_BG,
} from '@/src/data/designers';

interface ServicesPageProps {
  onNavigate: (page: PageId) => void;
}

const INTERMEDIARY_BENEFITS = [
  {
    number: '01',
    title: 'Hemat Waktu Riset & Seleksi',
    description:
      'Alih-alih menelusuri ratusan akun media sosial dan menghubungi studio satu per satu, Anda langsung mendapatkan akses ke 8 prinsipal terverifikasi dengan rekam jejak karya terbangun.',
  },
  {
    number: '02',
    title: 'Hindari Ketidakcocokan Budget Sejak Awal',
    description:
      'Banyak proyek terhenti di tengah jalan karena ekspektasi anggaran tidak sejalan dengan skala kerja studio. Archterior menyelaraskan estimasi total proyek dan fee sejak langkah pertama.',
  },
  {
    number: '03',
    title: 'Rekomendasi Netral & Independen',
    description:
      'Archterior bukan studio desain internal—kami bertindak sebagai penengah objektif yang memprioritaskan kecocokan karakter ruang, kebutuhan fungsional, dan kenyamanan komunikasi Anda.',
  },
  {
    number: '04',
    title: 'Brief Terstruktur Sebelum Discovery Call',
    description:
      'Tim kami membantu merapikan kebutuhan properti, preferensi gaya, dan target timeline Anda menjadi ringkasan brief yang jelas agar pertemuan perdana dengan prinsipal jauh lebih produktif.',
  },
] as const;

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(MATCHMAKING_FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-[#F9F2E4] text-[#4A3A34]"
    >
      {/* ====================================================================
          1. HERO CARA KERJA (Warm Moody Full-Bleed Banner)
      ==================================================================== */}
      <section className="relative min-h-[450px] w-full overflow-hidden bg-[#4A3A34] pb-20 pt-36">
        <div className="absolute inset-0 z-0">
          <Image
            src={ABOUT_HERO_IMAGE}
            alt="Diskusi kuratorial dan pencocokan arsitek interior ARCHTERIOR"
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
                'linear-gradient(100deg, rgba(44, 33, 29, 0.94) 0%, rgba(74, 58, 52, 0.76) 55%, rgba(74, 58, 52, 0.48) 100%)',
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-36"
            style={{
              background:
                'linear-gradient(180deg, rgba(44, 33, 29, 0.65) 0%, transparent 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.2em] text-[#D0AE92]"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="cursor-pointer transition-colors duration-200 hover:text-[#F9F2E4] focus-visible:outline-none focus-visible:underline"
            >
              Home
            </button>
            <span aria-hidden="true" className="text-[#D0AE92]/60">
              /
            </span>
            <span className="text-[#F9F2E4]">Cara Kerja</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 mt-6 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
              ALUR PENCOCOKAN INDEPENDEN
            </p>
            <h1 className="max-w-3xl font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#F9F2E4] text-balance sm:text-[48px] lg:text-[54px]">
              Bagaimana Archterior Mempertemukan Anda dengan Prinsipal yang
              Tepat
            </h1>
            <p className="mt-5 max-w-2xl font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE] sm:text-[16px]">
              Proses pencocokan terkurasi yang dirancang untuk memangkas waktu
              riset, menjaga transparansi anggaran, dan memastikan kecocokan
              estetika sebelum Anda menandatangani kontrak desain.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ====================================================================
          2. SEKSI 01: MENGAPA MENGGUNAKAN KURATOR INDEPENDEN
      ==================================================================== */}
      <section className="bg-[#F9F2E4] py-20 text-[#4A3A34] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A8836C]">
                01. PERAN PENENGAH INDEPENDEN
              </p>
              <h2 className="mt-2 font-serif text-[34px] leading-[1.14] text-[#4A3A34] text-balance sm:text-[42px]">
                Mengapa Kurasi Pihak Ketiga Menghemat Waktu &amp; Anggaran Anda
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-[15.5px] leading-relaxed text-[#77574A]">
                Memilih arsitek interior terbaik bukan sekadar melihat foto
                portofolio yang indah, melainkan mencocokkan bahasa desain,
                skala tim, metode kerja, dan realitas anggaran. Archterior hadir
                di sisi klien sebagai kurator independen agar setiap keputusan
                dimulai dengan informasi yang jernih.
              </p>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INTERMEDIARY_BENEFITS.map((benefit) => (
              <article
                key={benefit.number}
                className="rounded-2xl border border-[#D0AE92]/45 bg-[#FDFBF7] p-7 sm:p-8"
              >
                <span className="font-sans text-[12px] font-medium tracking-[0.18em] text-[#A8836C] tabular-nums">
                  {benefit.number}
                </span>
                <h3 className="mt-3 font-serif text-[23px] leading-snug text-[#4A3A34]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#77574A]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SEKSI 02: 4 TAHAPAN PENCOCOKAN (Atmospheric Dark Journey Band)
      ==================================================================== */}
      <section className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden bg-[#4A3A34] py-20 text-[#F9F2E4]">
        <div className="absolute inset-0 z-0">
          <Image
            src={SERVICE_JOURNEY_BG}
            alt="Koridor arsitektur modern bernuansa kayu walnut dan pencahayaan hangat"
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(44, 33, 29, 0.80) 0%, rgba(74, 58, 52, 0.68) 45%, rgba(44, 33, 29, 0.94) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
            02. EMPAT TAHAP PENCOCOKAN
          </p>
          <h2 className="mt-2 max-w-2xl font-serif text-[34px] leading-[1.14] text-[#F9F2E4] text-balance sm:text-[44px]">
            Dari Brief Ruang Hingga Kesepakatan Studio Terpilih
          </h2>
        </div>

        <div className="relative z-10 mx-auto mt-14 w-full max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8 border-t border-[#EBD7BE]/25 pt-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#EBD7BE]/20">
            {MATCHMAKING_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <p className="font-sans text-[12px] font-medium tracking-[0.16em] text-[#D0AE92] tabular-nums">
                    {step.number}.
                  </p>
                  <h3 className="mt-2.5 font-serif text-[22px] leading-snug text-[#F9F2E4]">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14px] font-light leading-relaxed text-[#EBD7BE]">
                    {step.detailedDescription}
                  </p>
                </div>
                <p className="mt-5 border-t border-[#EBD7BE]/15 pt-3.5 font-sans text-[12px] text-[#D0AE92]">
                  {step.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          4. SEKSI 03: FAQ ACCORDION (4 Pertanyaan Utama)
      ==================================================================== */}
      <section className="bg-[#EBD7BE]/30 py-24 text-[#4A3A34]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Vertical Editorial Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#D0AE92]/25">
                <Image
                  src={ABOUT_PHILOSOPHY_IMAGE}
                  alt="Detail interior kontemporer hangat dengan pencahayaan alami"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Interactive 4-Item Accordion */}
            <div className="lg:col-span-7">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A8836C]">
                03. PERTANYAAN UMUM
              </p>
              <h2 className="mb-8 mt-2 font-serif text-[34px] leading-[1.15] text-[#4A3A34] sm:text-[42px]">
                Hal yang Sering Ditanyakan Klien
              </h2>

              <div className="divide-y divide-[#D0AE92]/50 border-y border-[#D0AE92]/50">
                {MATCHMAKING_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-5">
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="group flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-none"
                      >
                        <span className="font-serif text-[20px] leading-snug text-[#4A3A34] transition-colors group-hover:text-[#77574A] sm:text-[22px]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                            isOpen
                              ? 'border-[#4A3A34] bg-[#4A3A34] text-[#F9F2E4]'
                              : 'border-[#4A3A34]/25 text-[#4A3A34] group-hover:border-[#A8836C] group-hover:text-[#A8836C]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4 stroke-[1.8]" />
                          ) : (
                            <Plus className="h-4 w-4 stroke-[1.8]" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{
                              duration: 0.24,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="pr-10 pt-3.5 font-sans text-[15px] leading-relaxed text-[#77574A]">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          5. SEKSI 04: CTA BANNER
      ==================================================================== */}
      <section className="bg-[#F9F2E4] px-6 py-4 md:px-12">
        <div className="relative mx-auto my-16 max-w-7xl overflow-hidden rounded-[32px] bg-[#4A3A34] p-10 text-[#F9F2E4] md:p-16">
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <Image
              src={SERVICE_CTA_TEXTURE}
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              referrerPolicy="no-referrer"
              className="object-cover opacity-20"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(44, 33, 29, 0.94) 0%, rgba(74, 58, 52, 0.84) 60%, rgba(74, 58, 52, 0.74) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#D0AE92]">
                04. MULAI PENCOCOKAN ANDA
              </p>
              <h2 className="mb-3 mt-2 font-serif text-[34px] leading-[1.14] text-[#F9F2E4] text-balance sm:text-[44px]">
                Siap Mengirim Brief Proyek Anda?
              </h2>
              <p className="max-w-xl font-sans text-[15.5px] font-light leading-relaxed text-[#EBD7BE] sm:text-[16px]">
                Lengkapi kebutuhan ruang dan kisaran budget Anda dalam 3 menit—
                tim kurator Archterior akan menyiapkan rekomendasi prinsipal
                terbaik secara gratis.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#A8836C] px-8 py-4 font-sans text-[15px] font-medium text-[#F9F2E4] shadow-[0_12px_30px_rgba(24,16,13,0.34)] transition-colors duration-200 hover:bg-[#77574A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F9F2E4]"
              >
                <span>Konsultasi Brief</span>
                <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[#EBD7BE]/40 px-6 py-4 font-sans text-[14.5px] font-medium text-[#F9F2E4] transition-colors duration-200 hover:border-[#F9F2E4] hover:bg-[#F9F2E4]/10"
              >
                <span>Lihat Direktori Arsitek</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
