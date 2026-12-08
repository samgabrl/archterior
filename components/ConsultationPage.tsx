'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { DesignerAvatar } from '@/components/DesignerMedia';
import type { PageId } from '@/components/Header';
import {
  CONSULTATION_BUDGET_RANGES,
  DEFAULT_ARCHITECT_OPTION,
  DESIGNERS,
  PROPERTY_TYPES,
  type Designer,
} from '@/src/data/designers';

interface ConsultationPageProps {
  preselectedDesignerId: string | null;
  onClearPreselectedDesigner: () => void;
  onNavigate: (page: PageId) => void;
}

interface BriefFormData {
  fullName: string;
  whatsapp: string;
  city: string;
  propertyType: string;
  selectedArchitect: string;
  projectBudget: string;
  notes: string;
}

const ARCHTERIOR_WHATSAPP_NUMBER = '6285713647127';
const ARCHTERIOR_WHATSAPP_BASE_URL = `https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}`;

function buildWhatsAppBriefUrl(
  data: BriefFormData,
  matchedDesigner: Designer | null
): string {
  const designerLabel = matchedDesigner
    ? `${matchedDesigner.name} — ${matchedDesigner.studio}`
    : data.selectedArchitect !== DEFAULT_ARCHITECT_OPTION
      ? data.selectedArchitect
      : '-';

  const messageLines = [
    'Halo tim Archterior, saya ingin mengirimkan brief dan mengajukan pencocokan desainer interior dengan detail berikut:',
    '',
    `• Nama: ${data.fullName.trim()}`,
    `• Kontak / WhatsApp: ${data.whatsapp.trim()}`,
    `• Jenis Ruang / Properti: ${data.propertyType}`,
    `• Lokasi Proyek: ${data.city.trim()}`,
    `• Kisaran Anggaran: ${data.projectBudget}`,
    `• Desainer Interior Pilihan (Opsional): ${designerLabel}`,
    '• Detail Kebutuhan:',
    data.notes.trim() || '-',
    '',
    'Terima kasih.',
  ];

  return `${ARCHTERIOR_WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    messageLines.join('\n')
  )}`;
}

export default function ConsultationPage({
  preselectedDesignerId,
  onClearPreselectedDesigner,
  onNavigate,
}: ConsultationPageProps) {
  const resolveArchitectValue = (designerId: string | null): string => {
    if (!designerId) return DEFAULT_ARCHITECT_OPTION;
    const match = DESIGNERS.find((d) => d.id === designerId);
    return match ? match.name : DEFAULT_ARCHITECT_OPTION;
  };

  const [formData, setFormData] = useState<BriefFormData>({
    fullName: '',
    whatsapp: '',
    city: '',
    propertyType: PROPERTY_TYPES[0],
    selectedArchitect: resolveArchitectValue(preselectedDesignerId),
    projectBudget: CONSULTATION_BUDGET_RANGES[1],
    notes: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [submittedBrief, setSubmittedBrief] = useState<BriefFormData | null>(
    null
  );
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');

  const matchedDesigner: Designer | null =
    DESIGNERS.find((d) => d.name === formData.selectedArchitect) ?? null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !formData.fullName.trim() ||
      !formData.whatsapp.trim() ||
      !formData.city.trim()
    ) {
      setErrorMessage(
        'Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Kota / Lokasi Proyek Anda.'
      );
      return;
    }

    const whatsappUrl = buildWhatsAppBriefUrl(formData, matchedDesigner);
    setErrorMessage('');
    setSubmittedBrief({ ...formData });
    setSubmittedWhatsappUrl(whatsappUrl);

    if (typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetForm = () => {
    setSubmittedBrief(null);
    setSubmittedWhatsappUrl('');
    setErrorMessage('');
    onClearPreselectedDesigner();
    setFormData({
      fullName: '',
      whatsapp: '',
      city: '',
      propertyType: PROPERTY_TYPES[0],
      selectedArchitect: DEFAULT_ARCHITECT_OPTION,
      projectBudget: CONSULTATION_BUDGET_RANGES[1],
      notes: '',
    });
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
          TOP EDITORIAL HEADER
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 pb-10 pt-32 md:px-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.18em] text-[#85807A]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-colors duration-200 hover:text-[#1A1816] focus-visible:outline-none focus-visible:underline"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#85807A]/60">
            /
          </span>
          <span className="text-[#1A1816]">Konsultasi Brief</span>
        </nav>

        <div className="mt-6 max-w-3xl">
          <p className="mb-3 font-sans text-[12px] font-medium uppercase tracking-[0.22em] text-[#85807A]">
            FORMULIR PENCOCOKAN PRINSIPAL · GRATIS
          </p>
          <h1 className="font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#1A1816] text-balance sm:text-[48px]">
            Sampaikan Brief Ruang &amp; Estimasi Anggaran Proyek Anda
          </h1>
          <p className="mt-4 font-sans text-[15.5px] leading-relaxed text-[#635F5A] sm:text-[16px]">
            Tim kurator independen Archterior akan meninjau kebutuhan ruang,
            preferensi estetika, dan skala budget Anda untuk menyiapkan
            rekomendasi prinsipal serta menjadwalkan sesi Discovery Call dalam
            1×24 jam hari kerja.
          </p>
        </div>
      </section>

      {/* ====================================================================
          MAIN 2-COLUMN CONSULTATION BRIEF LAYOUT
      ==================================================================== */}
      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (7 cols): Brief Form or Confirmation Summary */}
          <div className="lg:col-span-7">
            {submittedBrief ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-[24px] border border-[#E6E2DC] bg-[#FFFFFF] p-7 shadow-sm sm:p-10"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1816] text-[#FFFFFF]">
                  <Check className="h-6 w-6" />
                </span>

                <p className="mt-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#85807A]">
                  BRIEF PENCOCOKAN DITERIMA
                </p>
                <h2 className="mt-1.5 font-serif text-[30px] leading-tight text-[#1A1816] sm:text-[34px]">
                  Terima Kasih, {submittedBrief.fullName}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#635F5A]">
                  Tim kurator Archterior telah menerima detail brief Anda dan
                  akan menghubungi Anda melalui WhatsApp di{' '}
                  <strong className="font-medium text-[#1A1816] tabular-nums">
                    {submittedBrief.whatsapp}
                  </strong>{' '}
                  dalam 1×24 jam hari kerja untuk langkah kurasi &amp;
                  penjadwalan Discovery Call.
                </p>

                {/* Brief Summary Breakdown */}
                <div className="mt-7 rounded-2xl border border-[#E5E1DA] bg-[#F2EFEA] p-5 sm:p-6">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#85807A]">
                    Ringkasan Brief Proyek Anda
                  </p>
                  <dl className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                        Pilihan Arsitek
                      </dt>
                      <dd className="mt-0.5 font-serif text-[18px] text-[#1A1816]">
                        {submittedBrief.selectedArchitect}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                        Estimasi Total Budget
                      </dt>
                      <dd className="mt-0.5 font-sans text-[15px] font-semibold text-[#1A1816] tabular-nums">
                        {submittedBrief.projectBudget}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                        Tipe Properti
                      </dt>
                      <dd className="mt-0.5 font-sans text-[14.5px] text-[#1A1816]">
                        {submittedBrief.propertyType}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                        Kota / Lokasi Proyek
                      </dt>
                      <dd className="mt-0.5 font-sans text-[14.5px] text-[#1A1816]">
                        {submittedBrief.city}
                      </dd>
                    </div>
                    {submittedBrief.notes.trim() && (
                      <div className="sm:col-span-2">
                        <dt className="font-sans text-[11px] uppercase tracking-[0.12em] text-[#85807A]">
                          Catatan Kebutuhan &amp; Gaya Ruang
                        </dt>
                        <dd className="mt-1 font-sans text-[14px] leading-relaxed text-[#635F5A]">
                          {submittedBrief.notes}
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {submittedWhatsappUrl && (
                    <a
                      href={submittedWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1A1816] px-6 py-3 font-sans text-[14px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#33302D]"
                    >
                      <span>Lanjutkan ke WhatsApp</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onNavigate('designer')}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-3 font-sans text-[14px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF]"
                  >
                    <span>Kembali ke Designer Pilihan</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-3 font-sans text-[14px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Kirim Brief Lainnya</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[24px] border border-[#E6E2DC] bg-[#FFFFFF] p-6 shadow-sm sm:p-9"
              >
                <div className="space-y-5">
                  {/* Row 1: Nama Lengkap + Nomor WhatsApp */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-fullname"
                        className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                      >
                        Nama Lengkap <span className="text-[#1A1816]">*</span>
                      </label>
                      <input
                        id="brief-fullname"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            fullName: e.target.value,
                          }))
                        }
                        placeholder="Contoh: Hendra Wijaya"
                        className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="brief-whatsapp"
                        className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                      >
                        Nomor WhatsApp <span className="text-[#1A1816]">*</span>
                      </label>
                      <input
                        id="brief-whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            whatsapp: e.target.value,
                          }))
                        }
                        placeholder="Contoh: 0812-3456-7890"
                        className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] tabular-nums placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Row 2: Kota / Lokasi Proyek + Tipe Properti */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-city"
                        className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                      >
                        Kota / Lokasi Proyek{' '}
                        <span className="text-[#1A1816]">*</span>
                      </label>
                      <input
                        id="brief-city"
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        placeholder="Contoh: Jakarta Selatan / Canggu, Bali"
                        className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="brief-property-type"
                        className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                      >
                        Tipe Properti
                      </label>
                      <select
                        id="brief-property-type"
                        value={formData.propertyType}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            propertyType: e.target.value,
                          }))
                        }
                        className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                      >
                        {PROPERTY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Pilihan Arsitek */}
                  <div>
                    <label
                      htmlFor="brief-architect"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Pilihan Arsitek
                    </label>
                    <select
                      id="brief-architect"
                      value={formData.selectedArchitect}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          selectedArchitect: e.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      <option value={DEFAULT_ARCHITECT_OPTION}>
                        {DEFAULT_ARCHITECT_OPTION}
                      </option>
                      {DESIGNERS.map((designer) => (
                        <option key={designer.id} value={designer.name}>
                          {designer.name} — {designer.studio} (
                          {designer.projectBudget})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 4: Estimasi Total Budget Proyek */}
                  <div>
                    <label
                      htmlFor="brief-budget"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Estimasi Total Budget Proyek
                    </label>
                    <select
                      id="brief-budget"
                      value={formData.projectBudget}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          projectBudget: e.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] tabular-nums focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {CONSULTATION_BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 5: Catatan Kebutuhan & Gaya Ruang */}
                  <div>
                    <label
                      htmlFor="brief-notes"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Catatan Kebutuhan &amp; Gaya Ruang
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={4}
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                      placeholder="Ceritakan perkiraan luas ruang (m²), referensi gaya desain yang Anda sukai, target jadwal mulai, atau kebutuhan khusus proyek..."
                      className="mt-2 w-full resize-none rounded-xl border border-[#E6E2DC] bg-[#FAF8F5] px-4 py-3 font-sans text-[14.5px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl border border-[#1A1816]/25 bg-[#F2EFEA] px-4 py-3 font-sans text-[13.5px] font-medium text-[#1A1816]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#1A1816] px-7 py-4 font-sans text-[15px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                    >
                      <span>Kirim Brief &amp; Ajukan Pencocokan Gratis</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right Column (5 cols): Selected Principal Preview + Platform Contact */}
          <aside className="space-y-6 lg:col-span-5">
            {matchedDesigner ? (
              <div className="rounded-[24px] border border-[#E6E2DC] bg-[#F2EFEA] p-6 sm:p-7">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#85807A]">
                  PRINSIPAL PILIHAN ANDA
                </p>
                <div className="mt-4 flex items-center gap-4">
                  <DesignerAvatar
                    src={matchedDesigner.avatar}
                    name={matchedDesigner.name}
                    sizeClass="h-14 w-14"
                    textSizeClass="text-[18px]"
                    borderClass="border-2 border-[#E5E1DA]"
                  />
                  <div className="min-w-0">
                    <h3 className="font-serif text-[22px] leading-tight text-[#1A1816]">
                      {matchedDesigner.name}
                    </h3>
                    <p className="font-sans text-[13px] text-[#635F5A]">
                      {matchedDesigner.studio} · {matchedDesigner.city}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-[#E5E1DA] bg-[#FFFFFF] p-3.5">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#85807A]">
                      Skala Proyek
                    </p>
                    <p className="mt-0.5 font-sans text-[13px] font-semibold text-[#1A1816] tabular-nums">
                      {matchedDesigner.projectBudget}
                    </p>
                  </div>
                  <div className="border-l border-[#E5E1DA] pl-3">
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-[#85807A]">
                      Jasa Desain
                    </p>
                    <p className="mt-0.5 font-sans text-[13px] font-semibold text-[#1A1816] tabular-nums">
                      {matchedDesigner.designFee}
                    </p>
                  </div>
                </div>

                <p className="mt-4 font-sans text-[13.5px] leading-relaxed text-[#635F5A]">
                  Tim Archterior akan memverifikasi ketersediaan jadwal{' '}
                  <strong className="font-medium text-[#1A1816]">
                    {matchedDesigner.studio}
                  </strong>{' '}
                  dan menyiapkan sesi perkenalan langsung sesuai brief Anda.
                </p>
              </div>
            ) : (
              <div className="rounded-[24px] border border-[#E6E2DC] bg-[#F2EFEA] p-6 sm:p-7">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-[#85807A]">
                  KURASI REKOMENDASI OBJEKTIF
                </p>
                <h3 className="mt-2 font-serif text-[24px] leading-snug text-[#1A1816]">
                  Biar Kurator Kami Menyusun Shortlist Terbaik
                </h3>
                <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-[#635F5A]">
                  Dengan memilih rekomendasi otomatis, tim Archterior akan
                  membandingkan 8 prinsipal terkurasi berdasarkan tipe properti,
                  bahasa desain, dan rentang investasi Anda untuk menghadirkan
                  2–3 kandidat paling cocok.
                </p>
              </div>
            )}

            {/* Platform Contact Card */}
            <div className="rounded-[24px] bg-[#1A1816] p-6 text-[#FFFFFF] sm:p-7">
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[#A6A19C]">
                KONTAK PLATFORM
              </p>
              <h3 className="mt-2 font-serif text-[24px] leading-snug text-[#FFFFFF]">
                Butuh Diskusi Cepat Bersama Tim Kurator?
              </h3>
              <ul className="mt-5 space-y-3.5 font-sans text-[14px] font-light text-[#D4D0CA]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A6A19C]" />
                  <span>
                    Jl. Slamet Riyadi No. 248, Sriwedari, Laweyan, Surakarta
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#A6A19C]" />
                  <a
                    href="mailto:hello@archterior.id"
                    className="transition-colors hover:text-[#FFFFFF]"
                  >
                    hello@archterior.id
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#A6A19C]" />
                  <a
                    href={ARCHTERIOR_WHATSAPP_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tabular-nums transition-colors hover:text-[#FFFFFF]"
                  >
                    +62 857-1364-7127
                  </a>
                </li>
              </ul>

              <div className="mt-6 border-t border-white/[0.12] pt-5">
                <p className="font-sans text-[12.5px] leading-relaxed text-[#A6A19C]">
                  Layanan konsultasi brief &amp; sesi Discovery Call awal
                  sepenuhnya gratis bagi pemilik proyek.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </motion.div>
  );
}
