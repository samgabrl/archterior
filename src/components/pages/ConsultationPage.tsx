'use client';

import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/designers/DesignerMedia';
import type { PageId } from '@/components/layout/Header';
import { ARCHTERIOR_WA_NUMBER } from '@/config/consultation';
import {
  DESIGNERS,
  STYLE_CATEGORIES,
  type Designer,
} from '@/data/designers';
import {
  VALIDATION_MESSAGES,
  hasFormErrors,
  hasInvalidNameChars,
  hasNonDigitChars,
  isValidHttpUrl,
  sanitizeDigitsInput,
  sanitizeEmailInput,
  sanitizeNameInput,
  scrollAndFocusElement,
  validateEmail,
  validateMinLength,
  validateName,
  validateOptionalUrl,
  validatePhone,
} from '@/utils/formValidation';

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

const DEFAULT_COMPLAINT_STYLE = 'Umum / Tidak Spesifik';
const COMPLAINT_STYLE_OPTIONS = [
  ...STYLE_CATEGORIES,
  DEFAULT_COMPLAINT_STYLE,
];

const ARCHTERIOR_WHATSAPP_NUMBER = ARCHTERIOR_WA_NUMBER;
const ARCHTERIOR_WHATSAPP_BASE_URL = `https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}`;
const ILLUSTRATION_SRC = '/assets/services/126384_5aa4263d.png';

interface EvidenceLinkItem {
  id: string;
  value: string;
}

function createInitialEvidenceLinks(): EvidenceLinkItem[] {
  return [{ id: 'evidence-1', value: '' }];
}

function getFilledEvidenceLinks(links: EvidenceLinkItem[]): string[] {
  return links
    .map((item) => item.value.trim())
    .filter((value) => value.length > 0 && isValidHttpUrl(value));
}

interface CareFormState {
  reportType: ReportType;
  category: string;
  designType: string;
  architectId: string;
  fullName: string;
  incidentDate: string;
  phone: string;
  email: string;
  details: string;
  evidenceLinks: EvidenceLinkItem[];
}

interface CareFormErrors {
  category?: string;
  designType?: string;
  architectId?: string;
  fullName?: string;
  phone?: string;
  email?: string;
  details?: string;
  evidenceLinks?: Record<string, string>;
}

interface SubmittedReport extends CareFormState {
  ticketNumber: string;
  architectLabel: string;
  whatsappUrl: string;
}

function formatDateDisplay(rawDate: string): string {
  if (!rawDate) return '-';
  const parts = rawDate.split('-');
  if (parts.length !== 3) return rawDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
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
  designType: string;
  architectLabel: string;
  fullName: string;
  phone: string;
  email: string;
  incidentDate: string;
  details: string;
  evidenceLinks: EvidenceLinkItem[];
}): string {
  const filledLinks = getFilledEvidenceLinks(params.evidenceLinks);
  const linkLines =
    filledLinks.length > 0
      ? [
          'Link Bukti / Lampiran:',
          ...filledLinks.map((link, idx) => `${idx + 1}. ${link}`),
        ]
      : [];

  const lines = [
    'Halo Tim Customer Care Archterior,',
    '',
    'Saya mengirimkan laporan melalui halaman Layanan Pengaduan & Saran dengan rincian berikut:',
    '',
    `Nomor Tiket: ${params.ticketNumber}`,
    `Jenis Laporan: ${params.reportType}`,
    `Kategori Topik: ${params.category}`,
    `Tipe Desain yang Dikeluhkan: ${params.designType}`,
    `Arsitek Terkait: ${params.architectLabel}`,
    `Nama Lengkap: ${params.fullName.trim()}`,
    `Nomor Telepon / WhatsApp: ${normalizePhoneForDisplay(params.phone)}`,
    `Email: ${params.email.trim()}`,
    `Tanggal Kejadian / Proyek: ${formatDateDisplay(params.incidentDate)}`,
    ...linkLines,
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
    designType: DEFAULT_COMPLAINT_STYLE,
    architectId: GENERAL_ARCHITECT_OPTION,
    fullName: '',
    incidentDate: '',
    phone: '',
    email: '',
    details: '',
    evidenceLinks: createInitialEvidenceLinks(),
  });
  const [errors, setErrors] = useState<CareFormErrors>({});
  const [submittedReport, setSubmittedReport] =
    useState<SubmittedReport | null>(null);
  const nextEvidenceIdRef = useRef(2);
  const formTopRef = useRef<HTMLDivElement | null>(null);

  const submittedEvidenceLinks = useMemo(
    () =>
      submittedReport
        ? getFilledEvidenceLinks(submittedReport.evidenceLinks)
        : [],
    [submittedReport]
  );

  const filteredDesigners = useMemo<Designer[]>(() => {
    if (formData.designType === DEFAULT_COMPLAINT_STYLE) {
      return orderedArchitects;
    }
    return orderedArchitects.filter(
      (designer) => designer.styleCategory === formData.designType
    );
  }, [formData.designType, orderedArchitects]);

  const selectedArchitect = useMemo<Designer | null>(() => {
    if (formData.architectId === GENERAL_ARCHITECT_OPTION) return null;
    return (
      filteredDesigners.find((item) => item.id === formData.architectId) ?? null
    );
  }, [formData.architectId, filteredDesigners]);

  const activeTopics = TOPIC_OPTIONS[formData.reportType];

  const handleDesignTypeChange = (nextDesignType: string) => {
    const nextFiltered =
      nextDesignType === DEFAULT_COMPLAINT_STYLE
        ? orderedArchitects
        : orderedArchitects.filter(
            (designer) => designer.styleCategory === nextDesignType
          );

    setFormData((prev) => {
      const isStillValid =
        nextDesignType === DEFAULT_COMPLAINT_STYLE
          ? prev.architectId === GENERAL_ARCHITECT_OPTION ||
            nextFiltered.some((designer) => designer.id === prev.architectId)
          : nextFiltered.some((designer) => designer.id === prev.architectId);

      const nextArchitectId = isStillValid
        ? prev.architectId
        : (nextFiltered[0]?.id ?? GENERAL_ARCHITECT_OPTION);

      return {
        ...prev,
        designType: nextDesignType,
        architectId: nextArchitectId,
      };
    });
  };

  const handleReportTypeChange = (nextType: ReportType) => {
    if (nextType === formData.reportType) return;
    setFormData((prev) => ({
      ...prev,
      reportType: nextType,
      category: TOPIC_OPTIONS[nextType][0],
    }));
    if (errors.category) {
      setErrors((prev) => ({ ...prev, category: undefined }));
    }
  };

  const handleEvidenceLinkChange = (id: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      evidenceLinks: prev.evidenceLinks.map((item) =>
        item.id === id ? { ...item, value } : item
      ),
    }));
    setErrors((prev) => {
      if (!prev.evidenceLinks?.[id]) return prev;
      if (isValidHttpUrl(value)) {
        const nextLinkErrors = { ...prev.evidenceLinks };
        delete nextLinkErrors[id];
        return {
          ...prev,
          evidenceLinks:
            Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
        };
      }
      return prev;
    });
  };

  const handleEvidenceLinkBlur = (id: string, value: string) => {
    const urlError = validateOptionalUrl(value);
    if (urlError) {
      setErrors((prev) => ({
        ...prev,
        evidenceLinks: {
          ...prev.evidenceLinks,
          [id]: urlError,
        },
      }));
    } else {
      setErrors((prev) => {
        if (!prev.evidenceLinks?.[id]) return prev;
        const nextLinkErrors = { ...prev.evidenceLinks };
        delete nextLinkErrors[id];
        return {
          ...prev,
          evidenceLinks:
            Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
        };
      });
    }
  };

  const handleAddEvidenceLink = () => {
    const newId = `evidence-${nextEvidenceIdRef.current++}`;
    setFormData((prev) => ({
      ...prev,
      evidenceLinks: [...prev.evidenceLinks, { id: newId, value: '' }],
    }));
  };

  const handleRemoveEvidenceLink = (id: string) => {
    setFormData((prev) => {
      if (prev.evidenceLinks.length <= 1) return prev;
      return {
        ...prev,
        evidenceLinks: prev.evidenceLinks.filter((item) => item.id !== id),
      };
    });
    setErrors((prev) => {
      if (!prev.evidenceLinks?.[id]) return prev;
      const nextLinkErrors = { ...prev.evidenceLinks };
      delete nextLinkErrors[id];
      return {
        ...prev,
        evidenceLinks:
          Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
      };
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: CareFormErrors = {};
    if (!formData.category.trim()) {
      nextErrors.category = 'Mohon pilih topik.';
    }
    if (!formData.designType.trim()) {
      nextErrors.designType = 'Pilih tipe desain terlebih dahulu.';
    }
    if (!formData.architectId.trim()) {
      nextErrors.architectId = 'Pilih arsitek terkait terlebih dahulu.';
    }

    const nameError = validateName(formData.fullName);
    if (nameError) nextErrors.fullName = nameError;

    const phoneError = validatePhone(formData.phone);
    if (phoneError) nextErrors.phone = phoneError;

    const emailError = validateEmail(formData.email);
    if (emailError) nextErrors.email = emailError;

    const detailsError = validateMinLength(
      formData.details,
      10,
      VALIDATION_MESSAGES.minDetails
    );
    if (detailsError) nextErrors.details = detailsError;

    const evidenceErrors: Record<string, string> = {};
    formData.evidenceLinks.forEach((item) => {
      const urlError = validateOptionalUrl(item.value);
      if (urlError) {
        evidenceErrors[item.id] = urlError;
      }
    });
    if (Object.keys(evidenceErrors).length > 0) {
      nextErrors.evidenceLinks = evidenceErrors;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldOrder: { key: keyof CareFormErrors; elementId: string }[] = [
        { key: 'category', elementId: 'care-field-category' },
        { key: 'designType', elementId: 'care-design-type' },
        { key: 'architectId', elementId: 'care-architect' },
        { key: 'fullName', elementId: 'care-full-name' },
        { key: 'phone', elementId: 'care-phone' },
        { key: 'email', elementId: 'care-email' },
        { key: 'details', elementId: 'care-details' },
      ];
      const firstInvalid = fieldOrder.find((item) => nextErrors[item.key]);
      if (firstInvalid) {
        scrollAndFocusElement(firstInvalid.elementId);
      } else if (nextErrors.evidenceLinks) {
        const firstInvalidLinkId = Object.keys(nextErrors.evidenceLinks)[0];
        scrollAndFocusElement(`care-evidence-link-${firstInvalidLinkId}`);
      }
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
      designType: formData.designType,
      architectLabel,
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      incidentDate: formData.incidentDate,
      details: formData.details,
      evidenceLinks: formData.evidenceLinks,
    });

    setErrors({});
    setSubmittedReport({
      ...formData,
      ticketNumber,
      architectLabel,
      whatsappUrl,
    });

    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    nextEvidenceIdRef.current = 2;
    setErrors({});
    setSubmittedReport(null);
    setFormData({
      reportType: 'Pengaduan Layanan',
      category: TOPIC_OPTIONS['Pengaduan Layanan'][0],
      designType: DEFAULT_COMPLAINT_STYLE,
      architectId: GENERAL_ARCHITECT_OPTION,
      fullName: '',
      incidentDate: '',
      phone: '',
      email: '',
      details: '',
      evidenceLinks: createInitialEvidenceLinks(),
    });
    formTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1A1816]">
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:pt-32 md:px-12 lg:pt-36">
        {/* Editorial Header Row + Illustration */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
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
              className="mt-4 max-w-2xl font-sans text-[15px] leading-relaxed text-[#5C5752] sm:text-[15.5px]"
            >
              Sampaikan kendala layanan, evaluasi kualitas desain maupun gambar
              kerja, sikap arsitek, serta saran pengembangan untuk membantu kami
              menjaga standar pemilihan desainer Archterior.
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

          <div className="flex items-center justify-center lg:justify-start lg:-ml-3 py-2">
            <Image
              src={ILLUSTRATION_SRC}
              alt="Ilustrasi seseorang mengetik laporan pada laptop bersama dokumen"
              width={735}
              height={919}
              priority
              referrerPolicy="no-referrer"
              className="h-auto max-h-[260px] w-full max-w-[250px] sm:max-w-[280px] object-contain mix-blend-multiply"
            />
          </div>
        </div>

        {/* Full-Width Customer Care Form / Ticket Confirmation */}
        <div ref={formTopRef} className="mt-10 w-full max-w-none scroll-mt-28">
          <AnimatePresence mode="wait">
            {submittedReport ? (
              <motion.div
                key="care-submitted"
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                className="w-full max-w-none rounded-2xl border border-[#DFDBD4] bg-[#F7F5F2] p-6 sm:p-8 lg:p-10"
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
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Jenis Laporan</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.reportType}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Kategori Topik</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.category}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">
                        Tipe Desain yang Dikeluhkan
                      </dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.designType}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Arsitek Terkait</dt>
                      <dd className="font-medium text-[#1A1816]">
                        {submittedReport.architectLabel}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Nama Pelapor</dt>
                      <dd className="text-[#1A1816]">
                        {submittedReport.fullName}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Nomor Telepon</dt>
                      <dd className="text-[#1A1816] tabular-nums">
                        {normalizePhoneForDisplay(submittedReport.phone)}
                      </dd>
                    </div>
                    <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                      <dt className="text-[#5C5752]">Email</dt>
                      <dd className="text-[#1A1816]">
                        {submittedReport.email}
                      </dd>
                    </div>
                    {submittedReport.incidentDate && (
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                        <dt className="text-[#5C5752]">Tanggal Kejadian</dt>
                        <dd className="text-[#1A1816] tabular-nums">
                          {formatDateDisplay(submittedReport.incidentDate)}
                        </dd>
                      </div>
                    )}
                    {submittedEvidenceLinks.length > 0 && (
                      <div className="grid grid-cols-1 gap-1 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-3">
                        <dt className="text-[#5C5752]">
                          Link Bukti / Lampiran
                        </dt>
                        <dd className="min-w-0 text-[#1A1816]">
                          <ol className="space-y-1.5">
                            {submittedEvidenceLinks.map((link, idx) => (
                              <li
                                key={`${link}-${idx}`}
                                className="flex items-start gap-1.5"
                              >
                                <span className="shrink-0 text-[#5C5752] tabular-nums">
                                  {idx + 1}.
                                </span>
                                <a
                                  href={link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="break-all underline decoration-[#8C6244]/50 underline-offset-4 hover:text-[#8C6244]"
                                >
                                  {link}
                                </a>
                              </li>
                            ))}
                          </ol>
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

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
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
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[13.5px] font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] sm:w-auto sm:shrink-0"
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
                className="w-full max-w-none rounded-2xl border border-[#DFDBD4] bg-[#F7F5F2] p-6 sm:p-8 lg:p-10"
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
                  <div id="care-field-category">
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
                              onClick={() => {
                                setFormData((prev) => ({
                                  ...prev,
                                  category: topic,
                                }));
                                if (errors.category) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    category: undefined,
                                  }));
                                }
                              }}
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
                    {errors.category && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.category}
                      </p>
                    )}
                  </div>

                  {/* 3. Tipe Desain yang Dikeluhkan */}
                  <div>
                    <label
                      htmlFor="care-design-type"
                      className="block text-[12px] font-medium text-[#1A1816]"
                    >
                      Tipe Desain yang Dikeluhkan
                    </label>
                    <select
                      id="care-design-type"
                      value={formData.designType}
                      onChange={(e) => {
                        handleDesignTypeChange(e.target.value);
                        if (errors.designType && e.target.value.trim()) {
                          setErrors((prev) => ({
                            ...prev,
                            designType: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.designType)}
                      className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] transition-colors focus:outline-none ${
                        errors.designType
                          ? 'border-red-500'
                          : 'border-[#DFDBD4] focus:border-[#1A1816]'
                      }`}
                    >
                      {COMPLAINT_STYLE_OPTIONS.map((styleOption) => (
                        <option key={styleOption} value={styleOption}>
                          {styleOption}
                        </option>
                      ))}
                    </select>
                    {errors.designType && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.designType}
                      </p>
                    )}
                  </div>

                  {/* 4. Pilih Arsitek Terkait + Preview 1-2 Foto Contoh Desain */}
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
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          architectId: e.target.value,
                        }));
                        if (errors.architectId && e.target.value.trim()) {
                          setErrors((prev) => ({
                            ...prev,
                            architectId: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.architectId)}
                      className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] transition-colors focus:outline-none ${
                        errors.architectId
                          ? 'border-red-500'
                          : 'border-[#DFDBD4] focus:border-[#1A1816]'
                      }`}
                    >
                      {formData.designType === DEFAULT_COMPLAINT_STYLE && (
                        <option value={GENERAL_ARCHITECT_OPTION}>
                          Tidak Terkait Arsitek Tertentu
                        </option>
                      )}
                      {filteredDesigners.map((designer) => (
                        <option key={designer.id} value={designer.id}>
                          {designer.name} ({designer.studio})
                        </option>
                      ))}
                    </select>
                    {errors.architectId && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.architectId}
                      </p>
                    )}

                    {/* Preview Card when one of the architects is selected */}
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
                              {selectedArchitect.styleCategory}
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-2">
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
                                    sizes="(max-width: 768px) 45vw, 480px"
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

                  {/* 5. Identitas Pelapor (2-Column Grid on Desktop) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="care-full-name"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Nama Lengkap <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="care-full-name"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => {
                          const raw = e.target.value;
                          const sanitized = sanitizeNameInput(raw);
                          setFormData((prev) => ({
                            ...prev,
                            fullName: sanitized,
                          }));
                          if (hasInvalidNameChars(raw)) {
                            setErrors((prev) => ({
                              ...prev,
                              fullName: VALIDATION_MESSAGES.fullName,
                            }));
                          } else if (errors.fullName) {
                            setErrors((prev) => ({
                              ...prev,
                              fullName: validateName(sanitized),
                            }));
                          }
                        }}
                        onBlur={(e) =>
                          setErrors((prev) => ({
                            ...prev,
                            fullName: validateName(e.target.value),
                          }))
                        }
                        aria-invalid={Boolean(errors.fullName)}
                        placeholder="Masukkan nama lengkap"
                        className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                          errors.fullName
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-[12px] text-red-600">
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
                        <span className="text-red-600">*</span>
                      </label>
                      <div
                        className={`mt-2 flex items-stretch overflow-hidden rounded-lg border bg-[#FFFFFF] ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus-within:border-[#1A1816]'
                        }`}
                      >
                        <span className="flex shrink-0 items-center border-r border-[#DFDBD4] bg-[#FAF8F5] px-3.5 text-[13.5px] font-medium text-[#5C5752] tabular-nums">
                          +62
                        </span>
                        <input
                          id="care-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={15}
                          required
                          value={formData.phone}
                          onChange={(e) => {
                            const raw = e.target.value;
                            const sanitized = sanitizeDigitsInput(raw, 15);
                            setFormData((prev) => ({
                              ...prev,
                              phone: sanitized,
                            }));
                            if (hasNonDigitChars(raw)) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: VALIDATION_MESSAGES.phone,
                              }));
                            } else if (errors.phone) {
                              setErrors((prev) => ({
                                ...prev,
                                phone: validatePhone(sanitized),
                              }));
                            }
                          }}
                          onBlur={(e) =>
                            setErrors((prev) => ({
                              ...prev,
                              phone: validatePhone(e.target.value),
                            }))
                          }
                          aria-invalid={Boolean(errors.phone)}
                          placeholder="81234567890"
                          className="min-w-0 flex-1 bg-transparent px-3.5 py-3 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:outline-none"
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="care-email"
                        className="block text-[12px] font-medium text-[#1A1816]"
                      >
                        Email Klien <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="care-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => {
                          const sanitized = sanitizeEmailInput(e.target.value);
                          setFormData((prev) => ({
                            ...prev,
                            email: sanitized,
                          }));
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: validateEmail(sanitized),
                            }));
                          }
                        }}
                        onBlur={(e) =>
                          setErrors((prev) => ({
                            ...prev,
                            email: validateEmail(e.target.value),
                          }))
                        }
                        aria-invalid={Boolean(errors.email)}
                        placeholder="nama@email.com"
                        className={`mt-2 w-full rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* 6. Detail Pengaduan / Saran */}
                  <div>
                    <label
                      htmlFor="care-details"
                      className="block text-[12px] font-medium text-[#1A1816]"
                    >
                      Detail Pengaduan / Saran{' '}
                      <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="care-details"
                      rows={5}
                      required
                      value={formData.details}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData((prev) => ({ ...prev, details: value }));
                        if (errors.details) {
                          setErrors((prev) => ({
                            ...prev,
                            details: validateMinLength(
                              value,
                              10,
                              VALIDATION_MESSAGES.minDetails
                            ),
                          }));
                        }
                      }}
                      onBlur={(e) =>
                        setErrors((prev) => ({
                          ...prev,
                          details: validateMinLength(
                            e.target.value,
                            10,
                            VALIDATION_MESSAGES.minDetails
                          ),
                        }))
                      }
                      aria-invalid={Boolean(errors.details)}
                      placeholder="Ceritakan kronologi kendala (misalnya pelayanan, komunikasi arsitek, atau kualitas gambar kerja) atau tuliskan saran perbaikan yang Anda harapkan..."
                      className={`mt-2 w-full resize-y rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] leading-relaxed text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                        errors.details
                          ? 'border-red-500'
                          : 'border-[#DFDBD4] focus:border-[#1A1816]'
                      }`}
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.details}
                      </p>
                    )}
                  </div>

                  {/* 7. Link Bukti / Lampiran (Opsional) */}
                  <div>
                    <label
                      htmlFor={`care-evidence-link-${formData.evidenceLinks[0]?.id ?? 'evidence-1'}`}
                      className="block text-[12px] font-medium text-[#1A1816]"
                    >
                      Link Bukti / Lampiran{' '}
                      <span className="font-normal text-[#5C5752]">
                        (Opsional)
                      </span>
                    </label>

                    <div className="mt-2 space-y-2.5">
                      {formData.evidenceLinks.map((item, index) => {
                        const linkError = errors.evidenceLinks?.[item.id];
                        return (
                          <div key={item.id}>
                            <div className="flex items-center gap-2">
                              <input
                                id={`care-evidence-link-${item.id}`}
                                type="url"
                                value={item.value}
                                onChange={(e) =>
                                  handleEvidenceLinkChange(
                                    item.id,
                                    e.target.value
                                  )
                                }
                                onBlur={(e) =>
                                  handleEvidenceLinkBlur(
                                    item.id,
                                    e.target.value
                                  )
                                }
                                aria-label={`Link bukti atau lampiran ${index + 1}`}
                                aria-invalid={Boolean(linkError)}
                                placeholder="https://drive.google.com/... atau tautan screenshot/bukti"
                                className={`w-full min-w-0 flex-1 rounded-lg border bg-[#FFFFFF] px-4 py-3 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:outline-none ${
                                  linkError
                                    ? 'border-red-500'
                                    : 'border-[#DFDBD4] focus:border-[#1A1816]'
                                }`}
                              />
                              {formData.evidenceLinks.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveEvidenceLink(item.id)
                                  }
                                  aria-label={`Hapus link bukti atau lampiran ${index + 1}`}
                                  className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DFDBD4] bg-[#FFFFFF] text-[#5C5752] transition-colors hover:border-red-500/40 hover:text-red-600"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              )}
                            </div>
                            {linkError && (
                              <p className="mt-1.5 text-[12px] text-red-600">
                                {linkError}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      onClick={handleAddEvidenceLink}
                      className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#8C6244] hover:underline"
                    >
                      + Tambah Link Bukti / Lampiran
                    </button>
                  </div>

                  {/* 8. Submit Pill Button */}
                  <div className="pt-2">
                    {hasFormErrors(errors) && (
                      <p
                        role="alert"
                        className="mb-3 text-[12px] font-medium text-red-600"
                      >
                        {VALIDATION_MESSAGES.submitSummary}
                      </p>
                    )}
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

        {/* Info Boxes Below Full-Width Form (2 Columns on Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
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
                      href="mailto:semi.gm27@gmail.com"
                      className="font-medium text-[#1A1816] transition-colors duration-200 hover:text-[#8C6244]"
                    >
                      semi.gm27@gmail.com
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
