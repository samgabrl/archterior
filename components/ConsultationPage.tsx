'use client';

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Clock,
  FileText,
  Mail,
  MapPin,
  Paperclip,
  Phone,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import type { PageId } from '@/components/Header';
import { DESIGNERS, type Designer } from '@/src/data/designers';

interface ConsultationPageProps {
  onNavigate: (page: PageId) => void;
}

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

type ReportType = 'Pengaduan Layanan' | 'Saran & Masukan';

const REPORT_TYPES: readonly ReportType[] = [
  'Pengaduan Layanan',
  'Saran & Masukan',
];

const TOPIC_OPTIONS: Record<ReportType, readonly string[]> = {
  'Pengaduan Layanan': [
    'Pelayanan Tim Archterior / Admin',
    'Sikap & Komunikasi Arsitek',
    'Kualitas Gambar Kerja Teknis',
    'Ketepatan Waktu & Jadwal',
    'Kesesuaian Estimasi Biaya',
    'Kendala Teknis Website',
    'Lainnya',
  ],
  'Saran & Masukan': [
    'Penambahan Gaya Desain / Arsitek',
    'Fitur & Kemudahan Website',
    'Peningkatan Layanan Rekomendasi Desainer',
    'Lainnya',
  ],
};

const GENERAL_ARCHITECT_OPTION = 'umum';

const ORDERED_ARCHITECT_IDS = [
  'agatha-carolina',
  'alvin-tjitrowirjo',
  'santi-alaysius',
  'roland-adam',
  'vivianne-faye',
  'shirley-gouw',
  'eko-priharseno',
  'denny-gondo',
  'revano-satria',
] as const;

const STYLE_LABEL_BY_ID: Record<string, string> = {
  'shirley-gouw': 'Neo-Classic',
  'roland-adam': 'Neo-Classic',
  'vivianne-faye': 'Neo-Classic',
  'denny-gondo': 'Tropical Minimalist',
  'eko-priharseno': 'Tropical Minimalist',
  'revano-satria': 'Tropical Minimalist',
  'agatha-carolina': 'Mid-Century & Contemporary',
  'alvin-tjitrowirjo': 'Mid-Century & Contemporary',
  'santi-alaysius': 'Mid-Century & Contemporary',
};

const ARCHTERIOR_WHATSAPP_NUMBER = '6285713647127';
const ARCHTERIOR_WHATSAPP_BASE_URL = `https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}`;
const ILLUSTRATION_SRC = '/assets/aistudio/126384_5aa4263d.png';

const ACCEPTED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'application/pdf',
]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

interface AttachmentState {
  name: string;
  size: number;
  type: string;
  previewUrl: string | null;
}

interface CareFormState {
  reportType: ReportType;
  category: string;
  architectId: string;
  fullName: string;
  incidentDate: string;
  phone: string;
  email: string;
  details: string;
}

interface CareFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  details?: string;
  attachment?: string;
}

interface SubmittedReport extends CareFormState {
  ticketNumber: string;
  architectLabel: string;
  attachmentName: string | null;
  whatsappUrl: string;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDateDisplay(rawDate: string): string {
  if (!rawDate) return '-';
  const parts = rawDate.split('-');
  if (parts.length !== 3) return rawDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}

function isValidPhoneDigits(rawPhone: string): boolean {
  const digitsOnly = rawPhone.replace(/\D/g, '');
  return digitsOnly.length >= 8;
}

function isValidEmail(rawEmail: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail.trim());
}

function normalizePhoneForDisplay(rawPhone: string): string {
  const trimmed = rawPhone.trim().replace(/^\+?62\s*/, '').replace(/^0+/, '');
  return `+62 ${trimmed || rawPhone.trim()}`;
}

function generateTicketNumber(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `ARC-CS-${randomDigits}`;
}

function buildCustomerCareWhatsAppUrl(params: {
  ticketNumber: string;
  reportType: ReportType;
  category: string;
  architectLabel: string;
  fullName: string;
  phone: string;
  email: string;
  incidentDate: string;
  details: string;
  attachmentName: string | null;
}): string {
  const lines = [
    'Halo Tim Customer Care Archterior,',
    '',
    'Saya mengirimkan laporan melalui halaman Layanan Pengaduan & Saran dengan rincian berikut:',
    '',
    `Nomor Tiket: ${params.ticketNumber}`,
    `Jenis Laporan: ${params.reportType}`,
    `Kategori Topik: ${params.category}`,
    `Arsitek Terkait: ${params.architectLabel}`,
    `Nama Lengkap: ${params.fullName.trim()}`,
    `Nomor Telepon / WhatsApp: ${normalizePhoneForDisplay(params.phone)}`,
    `Email: ${params.email.trim()}`,
    `Tanggal Kejadian / Proyek: ${formatDateDisplay(params.incidentDate)}`,
    ...(params.attachmentName
      ? [
          `Lampiran Bukti: ${params.attachmentName} (file akan saya lampirkan langsung di chat ini)`,
        ]
      : []),
    '',
    'Detail Pengaduan / Saran:',
    params.details.trim(),
    '',
    'Mohon tindak lanjut dari tim Customer Care Archterior. Terima kasih.',
  ];

  return `${ARCHTERIOR_WHATSAPP_BASE_URL}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export default function ConsultationPage({
  onNavigate,
}: ConsultationPageProps) {
  const orderedArchitects = useMemo<Designer[]>(() => {
    const mapped = ORDERED_ARCHITECT_IDS.map((id) =>
      DESIGNERS.find((d) => d.id === id)
    ).filter((d): d is Designer => Boolean(d));
    const extras = DESIGNERS.filter(
      (d) =>
        !ORDERED_ARCHITECT_IDS.includes(
          d.id as (typeof ORDERED_ARCHITECT_IDS)[number]
        )
    );
    return [...mapped, ...extras];
  }, []);

  const [formData, setFormData] = useState<CareFormState>({
    reportType: 'Pengaduan Layanan',
    category: TOPIC_OPTIONS['Pengaduan Layanan'][0],
    architectId: GENERAL_ARCHITECT_OPTION,
    fullName: '',
    incidentDate: '',
    phone: '',
    email: '',
    details: '',
  });
  const [attachment, setAttachment] = useState<AttachmentState | null>(null);
  const [errors, setErrors] = useState<CareFormErrors>({});
  const [submittedReport, setSubmittedReport] =
    useState<SubmittedReport | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const selectedArchitect = useMemo<Designer | null>(() => {
    if (formData.architectId === GENERAL_ARCHITECT_OPTION) return null;
    return (
      orderedArchitects.find((item) => item.id === formData.architectId) ?? null
    );
  }, [formData.architectId, orderedArchitects]);

  const activeTopics = TOPIC_OPTIONS[formData.reportType];

  const handleReportTypeChange = (nextType: ReportType) => {
    if (nextType === formData.reportType) return;
    setFormData((prev) => ({
      ...prev,
      reportType: nextType,
      category: TOPIC_OPTIONS[nextType][0],
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const isAllowedExt =
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.png') ||
      lowerName.endsWith('.pdf');

    if (!ACCEPTED_MIME_TYPES.has(file.type) && !isAllowedExt) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Format file harus berupa JPG, PNG, atau PDF.',
      }));
      e.target.value = '';
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        attachment: 'Ukuran file maksimal 10 MB.',
      }));
      e.target.value = '';
      return;
    }

    const isImage =
      file.type.startsWith('image/') ||
      lowerName.endsWith('.jpg') ||
      lowerName.endsWith('.jpeg') ||
      lowerName.endsWith('.png');

    setErrors((prev) => ({ ...prev, attachment: undefined }));

    if (isImage) {
      const reader = new FileReader();
      reader.onload = () => {
        setAttachment({
          name: file.name,
          size: file.size,
          type: file.type,
          previewUrl:
            typeof reader.result === 'string' ? reader.result : null,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setAttachment({
        name: file.name,
        size: file.size,
        type: file.type,
        previewUrl: null,
      });
    }
  };

  const handleRemoveAttachment = () => {
    setAttachment(null);
    setErrors((prev) => ({ ...prev, attachment: undefined }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: CareFormErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Nama lengkap wajib diisi.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Nomor telepon / WhatsApp wajib diisi.';
    } else if (!isValidPhoneDigits(formData.phone)) {
      nextErrors.phone =
        'Masukkan nomor telepon yang valid (minimal 8 digit angka setelah +62).';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email klien wajib diisi.';
    } else if (!isValidEmail(formData.email)) {
      nextErrors.email = 'Masukkan format email yang valid (nama@email.com).';
    }
    if (!formData.details.trim()) {
      nextErrors.details = 'Detail pengaduan atau saran wajib diisi.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const ticketNumber = generateTicketNumber();
    const architectLabel = selectedArchitect
      ? `${selectedArchitect.name} (${selectedArchitect.studio})`
      : 'Umum / Tim Archterior (Bukan Arsitek Tertentu)';

    const whatsappUrl = buildCustomerCareWhatsAppUrl({
      ticketNumber,
      reportType: formData.reportType,
      category: formData.category,
      architectLabel,
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      incidentDate: formData.incidentDate,
      details: formData.details,
      attachmentName: attachment?.name ?? null,
    });

    setErrors({});
    setSubmittedReport({
      ...formData,
      ticketNumber,
      architectLabel,
      attachmentName: attachment?.name ?? null,
      whatsappUrl,
    });

    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    setAttachment(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setErrors({});
    setSubmittedReport(null);
    setFormData({
      reportType: 'Pengaduan Layanan',
      category: TOPIC_OPTIONS['Pengaduan Layanan'][0],
      architectId: GENERAL_ARCHITECT_OPTION,
      fullName: '',
      incidentDate: '',
      phone: '',
      email: '',
      details: '',
    });
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1A1816]">
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:pt-32 md:px-12 lg:pt-36">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2.5 font-sans text-[12px] uppercase tracking-[0.18em] text-[#5C5752]"
        >
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="cursor-pointer transition-colors duration-200 hover:text-[#1A1816] focus-visible:outline-none focus-visible:underline"
          >
            Home
          </button>
          <span aria-hidden="true" className="text-[#5C5752]/50">
            /
          </span>
          <span className="text-[#1A1816]">Pengaduan &amp; Saran</span>
        </nav>

        {/* Main 2-Column Editorial Layout (~45% Left / ~55% Right) */}
        <div className="mt-8 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,45%)_minmax(0,55%)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-6 xl:gap-x-16">
          {/* ================================================================
              1. EDITORIAL INTRO & CARTOON ILLUSTRATION (Desktop: Left Top)
          ================================================================ */}
          <div className="space-y-6 lg:col-start-1 lg:row-start-1">
            <div>
              <div className="overflow-hidden pb-1">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                  className="font-serif text-[38px] leading-[1.12] tracking-[-0.01em] text-[#1A1816] sm:text-[46px] xl:text-[50px]"
                >
                  <span className="block font-normal">Layanan Pengaduan</span>
                  <span className="block italic">&amp; Saran Archterior</span>
                </motion.h1>
              </div>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: EASE_OUT_EXPO,
                }}
                className="mt-4 max-w-xl font-sans text-[15px] leading-relaxed text-[#5C5752] sm:text-[15.5px]"
              >
                Sampaikan kendala layanan, evaluasi kualitas desain maupun
                gambar kerja, sikap arsitek, serta saran pengembangan untuk
                membantu kami menjaga standar pemilihan desainer Archterior.
              </motion.p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="group mt-5 inline-flex cursor-pointer items-center gap-2 border-b border-[#1A1816]/40 pb-1.5 font-sans text-[13.5px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816]"
              >
                <span>Baca Panduan &amp; FAQ Layanan</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            {/* Minimalist Monochrome Line-Art Cartoon Laptop Card */}
            <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-[#DFDBD4] bg-[#F5EFE6] p-6 sm:p-8">
              <Image
                src={ILLUSTRATION_SRC}
                alt="Ilustrasi seseorang mengetik laporan pada laptop bersama dokumen"
                width={735}
                height={919}
                priority
                referrerPolicy="no-referrer"
                className="h-auto max-h-[340px] w-full max-w-[320px] object-contain"
              />
            </div>

          </div>

          {/* ================================================================
              2. CUSTOMER CARE FORM OR TICKET CONFIRMATION (Desktop: Right Col)
          ================================================================ */}
          <div
            ref={formTopRef}
            className="scroll-mt-28 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          >
            <AnimatePresence mode="wait">
              {submittedReport ? (
                <motion.div
                  key="care-submitted"
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  className="rounded-2xl border border-[#DFDBD4] bg-[#F7F5F2] p-6 sm:p-8 lg:p-10"
                >
                <div className="rounded-xl border border-[#DFDBD4] bg-[#FFFFFF] p-6 sm:p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1A1816] text-[#FFFFFF]">
                    <Check className="h-6 w-6" />
                  </span>

                  <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8C6244]">
                    Laporan Berhasil Dicatat
                  </p>
                  <h2 className="mt-1.5 font-serif text-[28px] leading-tight text-[#1A1816] sm:text-[32px]">
                    Nomor Tiket:{' '}
                    <span className="tabular-nums">
                      {submittedReport.ticketNumber}
                    </span>
                  </h2>
                  <p className="mt-3 font-sans text-[14.5px] leading-relaxed text-[#5C5752]">
                    Terima kasih, {submittedReport.fullName}. Laporan Anda telah
                    kami rangkum dan siap diteruskan ke WhatsApp resmi Layanan
                    Pelanggan Archterior untuk tindak lanjut dalam 1x24 jam kerja.
                  </p>

                  {/* Summary Card */}
                  <dl className="mt-6 space-y-3 rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] p-5 font-sans text-[13.5px]">
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Jenis Laporan</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.reportType}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Kategori Topik</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.category}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Arsitek Terkait</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.architectLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Nama Pelapor</dt>
                      <dd className="text-[#1A1816]">
                        {submittedReport.fullName}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Nomor Telepon</dt>
                      <dd className="text-[#1A1816] tabular-nums">
                        {normalizePhoneForDisplay(submittedReport.phone)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Email</dt>
                      <dd className="text-[#1A1816]">
                        {submittedReport.email}
                      </dd>
                    </div>
                    {submittedReport.incidentDate && (
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                        <dt className="text-[#5C5752]">Tanggal Kejadian</dt>
                        <dd className="text-[#1A1816] tabular-nums">
                          {formatDateDisplay(submittedReport.incidentDate)}
                        </dd>
                      </div>
                    )}
                    {submittedReport.attachmentName && (
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-3">
                        <dt className="text-[#5C5752]">Lampiran Bukti</dt>
                        <dd className="text-[#1A1816]">
                          {submittedReport.attachmentName}
                        </dd>
                      </div>
                    )}
                    <div className="border-t border-[#DFDBD4] pt-3">
                      <dt className="text-[#5C5752]">
                        Detail Pengaduan / Saran
                      </dt>
                      <dd className="mt-1 whitespace-pre-line leading-relaxed text-[#1A1816]">
                        {submittedReport.details}
                      </dd>
                    </div>
                  </dl>

                  {submittedReport.attachmentName && (
                    <p className="mt-3 font-sans text-[12px] leading-relaxed text-[#5C5752]">
                      Catatan: Mohon lampirkan kembali file{' '}
                      <span className="font-medium text-[#1A1816]">
                        {submittedReport.attachmentName}
                      </span>{' '}
                      secara manual setelah chat WhatsApp terbuka.
                    </p>
                  )}

                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={submittedReport.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center rounded-full bg-[#1A1816] px-6 py-4 text-center font-sans text-[13.5px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                    >
                      Kirim Salinan ke WhatsApp Tim Archterior
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[13.5px] font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Buat Laporan Baru</span>
                    </button>
                  </div>
                </div>
              </motion.div>
              ) : (
                <motion.form
                  key="care-form"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease: EASE_OUT_EXPO }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#DFDBD4] bg-[#F7F5F2] p-6 sm:p-8 lg:p-10"
                >
                <div className="space-y-6 font-sans">
                  {/* 1. Jenis Laporan */}
                  <div>
                    <span className="block text-[12px] font-medium text-[#1A1816]">
                      Jenis Laporan
                    </span>
                    <div
                      role="tablist"
                      aria-label="Jenis Laporan"
                      className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    >
                      {REPORT_TYPES.map((type) => {
                        const isActive = formData.reportType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => handleReportTypeChange(type)}
                            className={`relative cursor-pointer overflow-hidden rounded-full border px-4 py-2.5 text-[13.5px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isActive
                                ? 'border-[#1A1816] text-[#FFFFFF]'
                                : 'border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] hover:border-[#8C6244]'
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="careReportTypePill"
                                transition={{
                                  type: 'spring',
                                  stiffness: 380,
                                  damping: 32,
                                }}
                                className="absolute inset-0 rounded-full bg-[#1A1816]"
                              />
                            )}
                            <span className="relative z-10">{type}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* 2. Kategori Topik */}
                  <div>
                    <span className="block text-[12px] font-medium text-[#1A1816]">
                      Kategori Topik
                    </span>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={formData.reportType}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className="mt-2.5 flex flex-wrap gap-2"
                      >
                        {activeTopics.map((topic) => {
                          const isSelected = formData.category === topic;
                          return (
                            <button
                              key={topic}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  category: topic,
                                }))
                              }
                              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                                isSelected
                                  ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                  : 'border-[#DFDBD4] bg-[#FFFFFF] text-[#5C5752] hover:border-[#8C6244] hover:text-[#1A1816]'
                              }`}
                            >
                              {topic}
                            </button>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* 3. Pilih Arsitek Terkait + Preview 1-2 Foto Contoh Desain */}
                  <div>
                    <label
                      htmlFor="care-architect"
                      className="block text-[12px] font-medium text-[#1A1816]"
                    >
                      Pilih Arsitek Terkait
                    </label>
                    <select
                      id="care-architect"
                      value={formData.architectId}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          architectId: e.target.value,
                        }))
                      }
                      className="mt-2 w-full rounded-lg border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] transition-colors focus:border-[#1A1816] focus:outline-none"
                    >
                      <option value={GENERAL_ARCHITECT_OPTION}>
                        Umum / Tim Archterior (Bukan Arsitek Tertentu)
                      </option>
                      {orderedArchitects.map((designer) => (
                        <option key={designer.id} value={designer.id}>
                          {designer.name} ({designer.studio})
                        </option>
                      ))}
                    </select>

                    {/* Preview Card when one of the 9 architects is selected */}
                    {selectedArchitect && (
                      <motion.div
                        key={selectedArchitect.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 rounded-xl border border-[#DFDBD4] bg-[#FFFFFF] p-4"
                      >
                        <div className="flex items-center gap-3">
                          <DesignerAvatar
                            src={selectedArchitect.avatar}
                            name={selectedArchitect.name}
                            sizeClass="h-11 w-11"
                            textSizeClass="text-sm"
                            borderClass="border border-[#DFDBD4]"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-serif text-[17px] leading-snug text-[#1A1816]">
                              {selectedArchitect.name}
                            </p>
                            <p className="truncate text-[12.5px] text-[#5C5752]">
                              {selectedArchitect.studio} /{' '}
                              {STYLE_LABEL_BY_ID[selectedArchitect.id] ??
                                selectedArchitect.styleCategory}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          {selectedArchitect.portfolioProjects
                            .slice(0, 2)
                            .map((project) => (
                              <div
                                key={project.imageUrl}
                                className="overflow-hidden rounded-lg border border-[#DFDBD4]/70 bg-[#F2EFEA]"
                              >
                                <div className="relative aspect-[4/3] w-full overflow-hidden">
                                  <DesignerPortfolioImage
                                    src={project.imageUrl}
                                    alt={`${project.projectName} oleh ${selectedArchitect.name}`}
                                    sizes="(max-width: 768px) 45vw, 240px"
                                    className="h-full w-full object-cover"
                                  />
                                </div>
                                <p className="truncate px-2.5 py-1.5 text-[11.5px] text-[#5C5752]">
                                  {project.projectName}
                                </p>
                              </div>
                            ))}
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* 4. Identitas Pelapor (2-Column Grid on Desktop) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="care-full-name"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Nama Lengkap <span className="text-[#8C6244]">*</span>
                      </label>
                      <input
                        id="care-full-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData((prev) => ({ ...prev, fullName: value }));
                          if (errors.fullName && value.trim()) {
                            setErrors((prev) => ({
                              ...prev,
                              fullName: undefined,
                            }));
                          }
                        }}
                        placeholder="Masukkan nama lengkap"
                        className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                          errors.fullName
                            ? 'border-[#B91C1C]'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="care-incident-date"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Tanggal Kejadian / Proyek{' '}
                        <span className="font-normal text-[#5C5752]">
                          (Opsional)
                        </span>
                      </label>
                      <input
                        id="care-incident-date"
                        type="date"
                        value={formData.incidentDate}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            incidentDate: e.target.value,
                          }))
                        }
                        className="mt-2 w-full rounded-lg border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] tabular-nums focus:border-[#1A1816] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="care-phone"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Nomor Telepon / WhatsApp{' '}
                        <span className="text-[#8C6244]">*</span>
                      </label>
                      <div
                        className={`mt-2 flex items-stretch overflow-hidden rounded-lg border bg-[#FFFFFF] ${
                          errors.phone
                            ? 'border-[#B91C1C]'
                            : 'border-[#DFDBD4] focus-within:border-[#1A1816]'
                        }`}
                      >
                        <span className="flex shrink-0 items-center border-r border-[#DFDBD4] bg-[#FAF8F5] px-3.5 text-[13.5px] font-medium text-[#5C5752] tabular-nums">
                          +62
                        </span>
                        <input
                          id="care-phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => {
                            const value = e.target.value;
                            setFormData((prev) => ({ ...prev, phone: value }));
                            if (errors.phone && isValidPhoneDigits(value)) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: undefined,
                              }));
                            }
                          }}
                          placeholder="812 3456 7890"
                          className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="care-email"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Email Klien <span className="text-[#8C6244]">*</span>
                      </label>
                      <input
                        id="care-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData((prev) => ({ ...prev, email: value }));
                          if (errors.email && isValidEmail(value)) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="nama@email.com"
                        className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                          errors.email
                            ? 'border-[#B91C1C]'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 5. Detail Pengaduan / Saran */}
                  <div>
                    <label
                      htmlFor="care-details"
                      className="block text-[12px] font-medium text-[#1A1816]"
                    >
                      Detail Pengaduan / Saran{' '}
                      <span className="text-[#8C6244]">*</span>
                    </label>
                    <textarea
                      id="care-details"
                      rows={5}
                      required
                      value={formData.details}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData((prev) => ({ ...prev, details: value }));
                        if (errors.details && value.trim()) {
                          setErrors((prev) => ({
                            ...prev,
                            details: undefined,
                          }));
                        }
                      }}
                      placeholder="Ceritakan kronologi kendala (misalnya pelayanan, komunikasi arsitek, atau kualitas blueprint) atau tuliskan saran perbaikan yang Anda harapkan..."
                      className={`mt-2 w-full resize-y rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] leading-relaxed text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                        errors.details
                          ? 'border-[#B91C1C]'
                          : 'border-[#DFDBD4] focus:border-[#1A1816]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* 6. Lampiran Bukti Pendukung (Opsional) */}
                  <div>
                    <span className="block text-[12px] font-medium text-[#1A1816]">
                      Lampiran Bukti Pendukung{' '}
                      <span className="font-normal text-[#5C5752]">
                        (Opsional)
                      </span>
                    </span>

                    <input
                      ref={fileInputRef}
                      id="care-attachment"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />

                    {attachment ? (
                      <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-[#DFDBD4] bg-[#FFFFFF] p-3">
                        <div className="flex min-w-0 items-center gap-3">
                          {attachment.previewUrl ? (
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-[#DFDBD4] bg-[#F2EFEA]">
                              <Image
                                src={attachment.previewUrl}
                                alt={`Pratinjau ${attachment.name}`}
                                fill
                                sizes="48px"
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                            </div>
                          ) : (
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[#DFDBD4] bg-[#FAF8F5] text-[#8C6244]">
                              <FileText className="h-5 w-5" />
                            </span>
                          )}
                          <div className="min-w-0">
                            <p className="truncate text-[13.5px] font-medium text-[#1A1816]">
                              {attachment.name}
                            </p>
                            <p className="text-[12px] text-[#5C5752] tabular-nums">
                              {formatFileSize(attachment.size)}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleRemoveAttachment}
                          aria-label={`Hapus lampiran ${attachment.name}`}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] text-[#5C5752] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF]"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="care-attachment"
                        className="mt-2 flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-[#DFDBD4] bg-[#FFFFFF] px-4 py-4 transition-colors hover:border-[#8C6244] hover:bg-[#FAF8F5]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F5F2] text-[#8C6244]">
                          <Paperclip className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[13.5px] font-medium text-[#1A1816]">
                            Unggah screenshot chat atau dokumen blueprint
                          </p>
                          <p className="text-[12px] text-[#5C5752]">
                            Format JPG, PNG, atau PDF (maksimal 10 MB)
                          </p>
                        </div>
                      </label>
                    )}

                    {errors.attachment && (
                      <p className="mt-1.5 text-[12px] text-[#B91C1C]">
                        {errors.attachment}
                      </p>
                    )}

                    <p className="mt-2 text-[12px] leading-relaxed text-[#5C5752]">
                      File bukti dapat dilampirkan kembali saat melanjutkan
                      salinan laporan ke WhatsApp Customer Care.
                    </p>
                  </div>

                  {/* 7. Submit Pill Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="flex w-full cursor-pointer items-center justify-center rounded-full bg-[#1A1816] px-7 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F2]"
                    >
                      KIRIM PENGADUAN &amp; SARAN
                    </button>
                  </div>
                </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* ================================================================
              3. INFO BOXES (Mobile: Below Form, Desktop: Left Below Visual)
          ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EASE_OUT_EXPO }}
            className="space-y-6 lg:col-start-1 lg:row-start-2"
          >
            {/* Box 1: Standar Penanganan Layanan */}
            <div className="rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-[#8C6244]"
                  aria-hidden="true"
                />
                <h2 className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1816]">
                  Standar Penanganan Layanan
                </h2>
              </div>
              <ul className="mt-4 space-y-3 font-sans text-[13.5px] leading-relaxed text-[#5C5752]">
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C6244]"
                  />
                  <span>
                    Konfirmasi awal maksimal 1x24 jam kerja setelah laporan
                    diterima oleh tim Customer Care.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C6244]"
                  />
                  <span>
                    Tindak lanjut objektif bersama Tim Archterior dan desainer
                    terkait sesuai dokumentasi proyek.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C6244]"
                  />
                  <span>
                    Jaminan kerahasiaan data pelapor dan lampiran bukti selama
                    proses peninjauan berlangsung.
                  </span>
                </li>
              </ul>
            </div>

            {/* Box 2: Kontak Customer Care */}
            <div className="rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-6">
              <h2 className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1816]">
                Kontak Customer Care
              </h2>
              <ul className="mt-4 space-y-3.5 font-sans text-[13.5px] leading-relaxed text-[#5C5752]">
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6244]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      WhatsApp Resmi
                    </p>
                    <a
                      href={ARCHTERIOR_WHATSAPP_BASE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1A1816] tabular-nums transition-colors duration-200 hover:text-[#8C6244]"
                    >
                      +62 857 1364 7127
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6244]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      Email
                    </p>
                    <a
                      href="mailto:archterior.design@gmail.com"
                      className="font-medium text-[#1A1816] transition-colors duration-200 hover:text-[#8C6244]"
                    >
                      archterior.design@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6244]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      Kantor
                    </p>
                    <p className="text-[#1A1816]">
                      Jl. Slamet Riyadi No. 248, Sriwedari, Laweyan, Surakarta,
                      Jawa Tengah
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6244]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      Jam Operasional
                    </p>
                    <p className="text-[#1A1816]">
                      Senin - Sabtu, 09.00 - 17.00 WIB
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* ==================================================================
            OFFICE LOCATION MAP SECTION (Full-Width Within Container)
        ================================================================== */}
        <section
          aria-labelledby="office-location-heading"
          className="mt-16 border-t border-[#DFDBD4] pt-14 sm:mt-20 sm:pt-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <h2
                  id="office-location-heading"
                  className="font-serif text-[32px] font-normal leading-[1.16] tracking-[-0.01em] text-[#1A1816] sm:text-[38px]"
                >
                  Lokasi Kantor Archterior
                </h2>
                <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-[#5C5752]">
                  Jl. Slamet Riyadi No. 248, Sriwedari, Laweyan, Surakarta, Jawa
                  Tengah
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Jl.+Slamet+Riyadi+No.+248+Sriwedari+Laweyan+Surakarta+Jawa+Tengah"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center gap-1.5 self-start font-sans text-[13px] font-medium text-[#1A1816] transition-all duration-200 hover:text-[#8C6244] active:scale-[0.98] focus-visible:outline-none focus-visible:underline sm:self-end"
              >
                <span>Buka di Google Maps</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="relative mt-8 h-[320px] w-full overflow-hidden rounded-2xl border border-[#DFDBD4] bg-[#F5EFE6] md:h-[420px]">
              <iframe
                title="Peta Lokasi Kantor Archterior Surakarta"
                src="https://maps.google.com/maps?q=Jl.%20Slamet%20Riyadi%20No.%20248%2C%20Sriwedari%2C%20Laweyan%2C%20Surakarta%2C%20Jawa%20Tengah&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 [filter:grayscale(100%)_sepia(24%)_contrast(92%)_brightness(104%)_saturate(65%)]"
              />

              {/* Soft Warm Editorial Tint Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#EAE2D6]/20 mix-blend-multiply"
              />

              {/* Minimalist Dashed Radius Circle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[210px] w-[210px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#8C6244]/35 sm:h-[280px] sm:w-[280px] md:h-[310px] md:w-[310px]"
              />
            </div>
          </motion.div>
        </section>
      </section>
    </div>
  );
}
