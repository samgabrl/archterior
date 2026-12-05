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
      className="w-full bg-[#FAF8F5] text-[#1A1816]"
    >
      {/* ====================================================================
          1. HERO CARA KERJA (Matte Charcoal Full-Bleed Banner)
      ==================================================================== */}
      <section className="relative min-h-[450px] w-full overflow-hidden bg-[#1A1816] pb-20 pt-36">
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
                'linear-gradient(100deg, rgba(26, 24, 22, 0.94) 0%, rgba(26, 24, 22, 0.78) 55%, rgba(26, 24, 22, 0.52) 100%)',
            }}
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-36"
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
            <span className="text-[#FFFFFF]">Cara Kerja</span>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="mb-3 mt-6 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A6A19C]">
              ALUR PENCOCOKAN INDEPENDEN
            </p>
            <h1 className="max-w-3xl font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#FFFFFF] text-balance sm:text-[48px] lg:text-[54px]">
              Bagaimana Archterior Mempertemukan Anda dengan Prinsipal yang
              Tepat
            </h1>
            <p className="mt-5 max-w-2xl font-sans text-[15.5px] font-light leading-relaxed text-[#D4D0CA] sm:text-[16px]">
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
      <section className="bg-[#FAF8F5] py-20 text-[#1A1816] md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                01. PERAN PENENGAH INDEPENDEN
              </p>
              <h2 className="mt-2 font-serif text-[34px] leading-[1.14] text-[#1A1816] text-balance sm:text-[42px]">
                Mengapa Kurasi Pihak Ketiga Menghemat Waktu &amp; Anggaran Anda
              </h2>
            </div>
            <div className="lg:col-span-7">
              <p className="font-sans text-[15.5px] leading-relaxed text-[#635F5A]">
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
                className="rounded-2xl border border-[#E6E2DC] bg-[#FFFFFF] p-7 sm:p-8"
              >
                <span className="font-sans text-[12px] font-medium tracking-[0.18em] text-[#85807A] tabular-nums">
                  {benefit.number}
                </span>
                <h3 className="mt-3 font-serif text-[23px] leading-snug text-[#1A1816]">
                  {benefit.title}
                </h3>
                <p className="mt-2.5 font-sans text-[14.5px] leading-relaxed text-[#635F5A]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          3. SEKSI 02: 4 TAHAPAN PENCOCOKAN (Atmospheric Matte Charcoal Band)
      ==================================================================== */}
      <section className="relative flex min-h-[540px] w-full flex-col justify-between overflow-hidden bg-[#1A1816] py-20 text-[#FFFFFF]">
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
                'linear-gradient(180deg, rgba(26, 24, 22, 0.86) 0%, rgba(26, 24, 22, 0.74) 45%, rgba(26, 24, 22, 0.96) 100%)',
            }}
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A6A19C]">
            02. EMPAT TAHAP PENCOCOKAN
          </p>
          <h2 className="mt-2 max-w-2xl font-serif text-[34px] leading-[1.14] text-[#FFFFFF] text-balance sm:text-[44px]">
            Dari Brief Ruang Hingga Kesepakatan Studio Terpilih
          </h2>
        </div>

        <div className="relative z-10 mx-auto mt-14 w-full max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 gap-8 border-t border-white/[0.15] pt-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.12]">
            {MATCHMAKING_STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col justify-between lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <p className="font-sans text-[12px] font-medium tracking-[0.16em] text-[#A6A19C] tabular-nums">
                    {step.number}.
                  </p>
                  <h3 className="mt-2.5 font-serif text-[22px] leading-snug text-[#FFFFFF]">
                    {step.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14px] font-light leading-relaxed text-[#D4D0CA]">
                    {step.detailedDescription}
                  </p>
                </div>
                <p className="mt-5 border-t border-white/[0.12] pt-3.5 font-sans text-[12px] text-[#A6A19C]">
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
      <section className="bg-[#F2EFEA] py-24 text-[#1A1816]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Vertical Editorial Photo */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[24px] bg-[#E6E2DC]">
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
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
                03. PERTANYAAN UMUM
              </p>
              <h2 className="mb-8 mt-2 font-serif text-[34px] leading-[1.15] text-[#1A1816] sm:text-[42px]">
                Hal yang Sering Ditanyakan Klien
              </h2>

              <div className="divide-y divide-[#E5E1DA] border-y border-[#E5E1DA]">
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
                        <span className="font-serif text-[20px] leading-snug text-[#1A1816] transition-colors group-hover:text-[#635F5A] sm:text-[22px]">
                          {faq.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                            isOpen
                              ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                              : 'border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] group-hover:border-[#1A1816] group-hover:bg-[#1A1816] group-hover:text-[#FFFFFF]'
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
                            <p className="pr-10 pt-3.5 font-sans text-[15px] leading-relaxed text-[#635F5A]">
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
      <section className="bg-[#FAF8F5] px-6 py-4 md:px-12">
        <div className="relative mx-auto my-16 max-w-7xl overflow-hidden rounded-[32px] bg-[#1A1816] p-10 text-[#FFFFFF] md:p-16">
          <div aria-hidden="true" className="absolute inset-0 z-0">
            <Image
              src={SERVICE_CTA_TEXTURE}
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              referrerPolicy="no-referrer"
              className="object-cover opacity-15"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(100deg, rgba(26, 24, 22, 0.94) 0%, rgba(26, 24, 22, 0.86) 60%, rgba(26, 24, 22, 0.78) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#A6A19C]">
                04. MULAI PENCOCOKAN ANDA
              </p>
              <h2 className="mb-3 mt-2 font-serif text-[34px] leading-[1.14] text-[#FFFFFF] text-balance sm:text-[44px]">
                Siap Mengirim Brief Proyek Anda?
              </h2>
              <p className="max-w-xl font-sans text-[15.5px] font-light leading-relaxed text-[#A6A19C] sm:text-[16px]">
                Lengkapi kebutuhan ruang dan kisaran budget Anda dalam 3 menit—
                tim kurator Archterior akan menyiapkan rekomendasi prinsipal
                terbaik secara gratis.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#FFFFFF] px-8 py-4 font-sans text-[15px] font-medium text-[#1A1816] shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition-colors duration-200 hover:bg-[#EAE6DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFFFF]"
              >
                <span>Konsultasi Brief</span>
                <ArrowRight className="h-[17px] w-[17px] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('designer')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-6 py-4 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-white/10"
              >
                <span>Lihat Designer</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
