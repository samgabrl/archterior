'use client';

import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import { DESIGNERS } from '@/src/data/designers';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const ARCHTERIOR_WHATSAPP_NUMBER = '6285713647127';

const PROPERTY_TYPE_OPTIONS = [
  'Rumah',
  'Apartemen',
  'Kafe atau Restoran',
  'Kantor',
  'Toko',
  'Lainnya',
] as const;

const PROJECT_TYPE_OPTIONS = [
  'Bangun baru',
  'Renovasi',
  'Interior saja',
] as const;

const CURRENT_CONDITION_OPTIONS = [
  'Masih rencana',
  'Sedang dibangun',
  'Kosong',
  'Sudah dihuni',
] as const;

const ROOM_FACILITY_OPTIONS = [
  'Ruang Tamu',
  'Ruang Keluarga',
  'Dapur & Pantry',
  'Kamar Tidur Utama',
  'Kamar Mandi',
  'Ruang Kerja',
  'Area Komersial/Kafe',
  'Outdoor/Taman',
] as const;

const DEFAULT_STYLE_OPTION = 'Belum tahu';
const STYLE_OPTIONS = [
  ...Array.from(new Set(DESIGNERS.map((designer) => designer.styleCategory))),
  DEFAULT_STYLE_OPTION,
];

const BUDGET_RANGE_OPTIONS = [
  'Di bawah Rp 400 Jt',
  'Rp 400 Jt – Rp 750 Jt',
  'Rp 750 Jt – Rp 1,5 M',
  'Rp 1,5 M – Rp 3 M',
  'Rp 3 M – Rp 5 M+',
  'Belum tahu',
] as const;

const TARGET_START_OPTIONS = [
  'Segera (1–2 bulan ke depan)',
  '3–6 bulan ke depan',
  '6–12 bulan ke depan',
  'Belum pasti',
] as const;

const CONSULTATION_METHOD_OPTIONS = [
  'WhatsApp',
  'Video call',
  'Tatap muka',
] as const;

const REFERRAL_SOURCE_OPTIONS = [
  'Instagram',
  'Google',
  'Teman/Keluarga',
  'Lainnya',
] as const;

const DEFAULT_DESIGNER_OPTION = 'Minta direkomendasikan';

interface ContactFormState {
  fullName: string;
  whatsapp: string;
  email: string;
  domicileCity: string;
  propertyType: string;
  projectType: string;
  projectLocation: string;
  landArea: string;
  buildingArea: string;
  floors: string;
  currentCondition: string;
  rooms: string[];
  style: string;
  preferredDesigner: string;
  budgetRange: string;
  targetStart: string;
  story: string;
  files: File[];
  consultationMethod: string;
  preferredSchedule: string;
  referralSources: string[];
  consent: boolean;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  email?: string;
  propertyType?: string;
  projectType?: string;
  projectLocation?: string;
  buildingArea?: string;
  budgetRange?: string;
  targetStart?: string;
  consent?: string;
}

const INITIAL_FORM_STATE: ContactFormState = {
  fullName: '',
  whatsapp: '',
  email: '',
  domicileCity: '',
  propertyType: '',
  projectType: '',
  projectLocation: '',
  landArea: '',
  buildingArea: '',
  floors: '',
  currentCondition: 'Masih rencana',
  rooms: [],
  style: 'Belum tahu',
  preferredDesigner: DEFAULT_DESIGNER_OPTION,
  budgetRange: '',
  targetStart: '',
  story: '',
  files: [],
  consultationMethod: 'WhatsApp',
  preferredSchedule: '',
  referralSources: [],
  consent: false,
};

const LABEL_CLASS =
  'block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]';

const COMPACT_LABEL_CLASS =
  'block font-sans text-[11px] font-medium uppercase tracking-[0.05em] text-[#635F5A] sm:flex sm:min-h-[2.6em] sm:items-end sm:leading-tight xl:min-h-0';

const INPUT_CLASS =
  'mt-2 w-full rounded-xl border border-transparent bg-[#FAF8F5] px-4 py-3 font-sans text-sm text-[#1A1816] placeholder:text-[#85807A]/75 transition-colors focus:border-[#1A1816]/30 focus:outline-none';

const ERROR_INPUT_CLASS = 'border-red-500/70 focus:border-red-600';

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function buildWhatsAppSummaryUrl(data: ContactFormState): string {
  const lines = [
    'Halo Tim CS Archterior,',
    '',
    'Saya baru saja mengajukan formulir konsultasi awal gratis melalui website Archterior dengan rincian berikut:',
    '',
    'DATA DIRI',
    `- Nama Lengkap: ${data.fullName.trim()}`,
    `- WhatsApp: +62 ${data.whatsapp.trim()}`,
  ];

  if (data.email.trim()) lines.push(`- Email: ${data.email.trim()}`);
  if (data.domicileCity.trim()) {
    lines.push(`- Kota Domisili: ${data.domicileCity.trim()}`);
  }

  lines.push(
    '',
    'PROPERTI & PROYEK',
    `- Jenis Properti: ${data.propertyType}`,
    `- Jenis Proyek: ${data.projectType}`,
    `- Lokasi Proyek: ${data.projectLocation.trim()}`
  );

  if (data.landArea.trim()) lines.push(`- Luas Tanah: ${data.landArea.trim()}`);
  lines.push(`- Luas Bangunan / Area: ${data.buildingArea.trim()}`);
  if (data.floors.trim()) lines.push(`- Jumlah Lantai: ${data.floors.trim()}`);
  if (data.currentCondition) {
    lines.push(`- Kondisi Saat Ini: ${data.currentCondition}`);
  }
  if (data.rooms.length > 0) {
    lines.push(`- Ruangan & Fasilitas: ${data.rooms.join(', ')}`);
  }

  lines.push(
    '',
    'DESAIN & ANGGARAN',
    `- Gaya Pilihan: ${data.style || 'Belum tahu'}`,
    `- Desainer Pilihan: ${data.preferredDesigner}`,
    `- Kisaran Anggaran: ${data.budgetRange}`,
    `- Target Mulai: ${data.targetStart}`
  );

  if (data.story.trim()) lines.push(`- Cerita Kebutuhan: ${data.story.trim()}`);
  if (data.files.length > 0) {
    lines.push(
      `- Berkas Lampiran (akan dikirim di chat ini): ${data.files
        .map((file) => file.name)
        .join(', ')}`
    );
  }

  lines.push(
    '',
    'JADWAL KONSULTASI',
    `- Cara Konsultasi: ${data.consultationMethod}`
  );
  if (data.preferredSchedule.trim()) {
    lines.push(`- Hari & Jam: ${data.preferredSchedule.trim()}`);
  }
  if (data.referralSources.length > 0) {
    lines.push(`- Tahu Archterior dari: ${data.referralSources.join(', ')}`);
  }

  lines.push(
    '',
    'Mohon bantuannya untuk rekomendasi desainer dan penjadwalan meeting awal. Terima kasih!'
  );

  return `https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export default function ContactCsPage() {
  const [formData, setFormData] =
    useState<ContactFormState>(INITIAL_FORM_STATE);
  const [customRoomInput, setCustomRoomInput] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(
    null
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cardTopRef = useRef<HTMLDivElement | null>(null);

  const filteredDesigners = useMemo(() => {
    if (!formData.style || formData.style === DEFAULT_STYLE_OPTION) {
      return DESIGNERS;
    }
    return DESIGNERS.filter(
      (designer) => designer.styleCategory === formData.style
    );
  }, [formData.style]);

  const selectedDesignerObj = useMemo(() => {
    if (formData.preferredDesigner === DEFAULT_DESIGNER_OPTION) return null;
    return (
      filteredDesigners.find(
        (designer) =>
          `${designer.name} (${designer.studio})` === formData.preferredDesigner
      ) ?? null
    );
  }, [formData.preferredDesigner, filteredDesigners]);

  const handleStyleChange = (nextStyle: string) => {
    const nextFiltered =
      !nextStyle || nextStyle === DEFAULT_STYLE_OPTION
        ? DESIGNERS
        : DESIGNERS.filter((designer) => designer.styleCategory === nextStyle);

    setFormData((prev) => {
      const isCurrentDesignerValid =
        prev.preferredDesigner === DEFAULT_DESIGNER_OPTION ||
        nextFiltered.some(
          (designer) =>
            `${designer.name} (${designer.studio})` === prev.preferredDesigner
        );

      return {
        ...prev,
        style: nextStyle,
        preferredDesigner: isCurrentDesignerValid
          ? prev.preferredDesigner
          : DEFAULT_DESIGNER_OPTION,
      };
    });
  };

  const clearError = (field: keyof FormErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      return { ...prev, [field]: undefined };
    });
  };

  const toggleArrayValue = (
    field: 'rooms' | 'referralSources',
    value: string
  ) => {
    setFormData((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists
          ? prev[field].filter((item) => item !== value)
          : [...prev[field], value],
      };
    });
  };

  const handleAddCustomRoom = () => {
    const trimmed = customRoomInput.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    const matchedPreset = ROOM_FACILITY_OPTIONS.find(
      (option) => option.toLowerCase() === lower
    );

    setFormData((prev) => {
      const alreadyExists = prev.rooms.some(
        (room) => room.toLowerCase() === lower
      );
      if (alreadyExists) return prev;
      return {
        ...prev,
        rooms: [...prev.rooms, matchedPreset ?? trimmed],
      };
    });
    setCustomRoomInput('');
  };

  const handleRemoveCustomRoom = (roomToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      rooms: prev.rooms.filter((room) => room !== roomToRemove),
    }));
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;
    setFormData((prev) => {
      const existingKeys = new Set(
        prev.files.map((file) => `${file.name}-${file.size}`)
      );
      const uniqueNew = selected.filter(
        (file) => !existingKeys.has(`${file.name}-${file.size}`)
      );
      return { ...prev, files: [...prev.files, ...uniqueNew] };
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveFile = (indexToRemove: number) => {
    setFormData((prev) => ({
      ...prev,
      files: prev.files.filter((_, index) => index !== indexToRemove),
    }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!formData.fullName.trim()) {
      next.fullName = 'Nama lengkap wajib diisi.';
    }
    const digits = formData.whatsapp.replace(/\D/g, '');
    if (!digits) {
      next.whatsapp = 'Nomor WhatsApp wajib diisi.';
    } else if (digits.length < 8) {
      next.whatsapp = 'Masukkan nomor WhatsApp yang valid (minimal 8 digit).';
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email.trim())
    ) {
      next.email = 'Format email belum valid (contoh: nama@email.com).';
    }
    if (!formData.propertyType) {
      next.propertyType = 'Pilih jenis properti Anda.';
    }
    if (!formData.projectType) {
      next.projectType = 'Pilih jenis proyek yang direncanakan.';
    }
    if (!formData.projectLocation.trim()) {
      next.projectLocation = 'Lokasi proyek wajib diisi.';
    }
    if (!formData.buildingArea.trim()) {
      next.buildingArea = 'Luas bangunan atau area pengerjaan wajib diisi.';
    }
    if (!formData.budgetRange) {
      next.budgetRange = 'Pilih kisaran anggaran proyek Anda.';
    }
    if (!formData.targetStart) {
      next.targetStart = 'Pilih target mulai proyek.';
    }
    if (!formData.consent) {
      next.consent =
        'Centang persetujuan terlebih dahulu sebelum mengirim formulir.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`cs-field-${firstField}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setErrors({});
    setSubmittedData(formData);
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData(INITIAL_FORM_STATE);
    setCustomRoomInput('');
    setErrors({});
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full bg-[#FAF8F5] text-[#1A1816]">
      <div className="mx-auto w-full max-w-7xl px-6 py-28 sm:py-32 md:px-12">
        <div className="flex flex-col gap-10">
          {/* ================================================================
              BAGIAN ATAS: Editorial Heading & 4 Info Kontak CS
          ================================================================ */}
          <div className="w-full">
            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
                className="font-serif text-[42px] font-normal leading-[1.06] tracking-[-0.02em] text-[#1A1816] text-balance sm:text-[52px] lg:text-[58px]"
              >
                Mari Diskusikan Ruang Anda.
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-4 max-w-2xl font-sans text-[15px] leading-relaxed text-[#635F5A]"
            >
              Tim CS Archterior membantu tanya-tanya awal, rekomendasi desainer
              sesuai gaya dan anggaran, serta penjadwalan meeting awal secara
              gratis.
            </motion.p>
          </div>

          {/* ================================================================
              KARTU FORM CS ARCHTERIOR (100% Lebar Penuh, 5 Bagian)
          ================================================================ */}
          <div ref={cardTopRef} className="w-full scroll-mt-28">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="w-full max-w-none rounded-[28px] bg-[#EDE7DF] p-6 sm:p-10"
            >
              <AnimatePresence mode="wait">
                {submittedData ? (
                  <motion.div
                    key="cs-form-success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="space-y-6"
                  >
                    <div className="flex items-start gap-3.5">
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-6 w-6 shrink-0 stroke-[1.75] text-[#1A1816]"
                      />
                      <div>
                        <h2 className="font-serif text-[26px] leading-tight text-[#1A1816] sm:text-[30px]">
                          Terima Kasih, {submittedData.fullName.trim()}
                        </h2>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-[#635F5A]">
                          Rincian kebutuhan ruang Anda telah siap ditinjau oleh
                          tim CS Archterior. Kami akan merespon dalam 1–2 hari
                          kerja atau Anda dapat langsung melanjutkan chat ke
                          WhatsApp CS di bawah ini.
                        </p>
                      </div>
                    </div>

                    <dl className="divide-y divide-[#1A1816]/10 rounded-2xl bg-[#FAF8F5] px-5 py-2 font-sans text-[13.5px]">
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">WhatsApp</dt>
                        <dd className="font-medium text-[#1A1816] tabular-nums">
                          +62 {submittedData.whatsapp}
                        </dd>
                      </div>
                      {submittedData.email.trim() && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Email</dt>
                          <dd className="font-medium text-[#1A1816]">
                            {submittedData.email.trim()}
                          </dd>
                        </div>
                      )}
                      {submittedData.domicileCity.trim() && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Kota Domisili</dt>
                          <dd className="font-medium text-[#1A1816]">
                            {submittedData.domicileCity.trim()}
                          </dd>
                        </div>
                      )}
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Properti &amp; Proyek</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.propertyType} ·{' '}
                          {submittedData.projectType}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Lokasi Proyek</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.projectLocation.trim()}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Luas Area</dt>
                        <dd className="font-medium text-[#1A1816] tabular-nums">
                          {submittedData.buildingArea.trim()}
                          {submittedData.landArea.trim()
                            ? ` (Tanah: ${submittedData.landArea.trim()})`
                            : ''}
                        </dd>
                      </div>
                      {submittedData.rooms.length > 0 && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Ruangan &amp; Fasilitas</dt>
                          <dd className="font-medium text-[#1A1816]">
                            {submittedData.rooms.join(', ')}
                          </dd>
                        </div>
                      )}
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Gaya &amp; Desainer</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.style || 'Belum tahu'} ·{' '}
                          {submittedData.preferredDesigner}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Anggaran &amp; Target</dt>
                        <dd className="font-medium text-[#1A1816] tabular-nums">
                          {submittedData.budgetRange} ·{' '}
                          {submittedData.targetStart}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Konsultasi</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.consultationMethod}
                          {submittedData.preferredSchedule.trim()
                            ? ` · ${submittedData.preferredSchedule.trim()}`
                            : ''}
                        </dd>
                      </div>
                      {submittedData.files.length > 0 && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Berkas Dipilih</dt>
                          <dd className="font-medium text-[#1A1816]">
                            {submittedData.files
                              .map((file) => file.name)
                              .join(', ')}
                          </dd>
                        </div>
                      )}
                    </dl>

                    {submittedData.files.length > 0 && (
                      <p className="font-sans text-[12.5px] leading-relaxed text-[#635F5A]">
                        Catatan: saat melanjutkan ke WhatsApp, silakan lampirkan
                        kembali file denah atau referensi langsung di ruang
                        chat.
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={buildWhatsAppSummaryUrl(submittedData)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-7 py-3.5 font-sans text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Lanjutkan ke WhatsApp CS</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1A1816]/25 bg-transparent px-5 py-3.5 font-sans text-sm font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#FAF8F5]"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Kirim Formulir Baru</span>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="cs-form-fields"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-8"
                  >
                    {/* ------------------------------------------------
                        BAGIAN 1: DATA DIRI
                    ------------------------------------------------ */}
                    <section className="space-y-5">
                      <h2 className="font-serif text-[22px] font-normal text-[#1A1816]">
                        Data Diri
                      </h2>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div id="cs-field-fullName">
                          <label htmlFor="cs-full-name" className={LABEL_CLASS}>
                            Nama Lengkap <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="cs-full-name"
                            type="text"
                            value={formData.fullName}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                fullName: e.target.value,
                              }));
                              clearError('fullName');
                            }}
                            placeholder="Nama lengkap Anda"
                            className={`${INPUT_CLASS} ${
                              errors.fullName ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.fullName && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.fullName}
                            </p>
                          )}
                        </div>

                        <div id="cs-field-whatsapp">
                          <label htmlFor="cs-whatsapp" className={LABEL_CLASS}>
                            Nomor WhatsApp{' '}
                            <span className="text-red-600">*</span>
                          </label>
                          <div
                            className={`mt-2 flex items-stretch overflow-hidden rounded-xl border bg-[#FAF8F5] transition-colors focus-within:border-[#1A1816]/30 ${
                              errors.whatsapp
                                ? 'border-red-500/70 focus-within:border-red-600'
                                : 'border-transparent'
                            }`}
                          >
                            <span className="flex shrink-0 items-center border-r border-[#1A1816]/10 px-3.5 font-sans text-sm font-medium text-[#635F5A]">
                              +62
                            </span>
                            <input
                              id="cs-whatsapp"
                              type="tel"
                              inputMode="numeric"
                              value={formData.whatsapp}
                              onChange={(e) => {
                                const onlyDigits = e.target.value.replace(
                                  /\D/g,
                                  ''
                                );
                                setFormData((prev) => ({
                                  ...prev,
                                  whatsapp: onlyDigits,
                                }));
                                clearError('whatsapp');
                              }}
                              placeholder="81234567890"
                              className="min-w-0 flex-1 bg-transparent px-3.5 py-3 font-sans text-sm text-[#1A1816] tabular-nums placeholder:text-[#85807A]/75 focus:outline-none"
                            />
                          </div>
                          {errors.whatsapp && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.whatsapp}
                            </p>
                          )}
                        </div>

                        <div id="cs-field-email">
                          <label htmlFor="cs-email" className={LABEL_CLASS}>
                            Email
                          </label>
                          <input
                            id="cs-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                email: e.target.value,
                              }));
                              clearError('email');
                            }}
                            placeholder="nama@email.com"
                            className={`${INPUT_CLASS} ${
                              errors.email ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.email && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="cs-domicile-city"
                            className={LABEL_CLASS}
                          >
                            Kota Domisili
                          </label>
                          <input
                            id="cs-domicile-city"
                            type="text"
                            value={formData.domicileCity}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                domicileCity: e.target.value,
                              }))
                            }
                            placeholder="Contoh: Surakarta"
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>
                    </section>

                    {/* ------------------------------------------------
                        BAGIAN 2: PROPERTI DAN PROYEK
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <h2 className="font-serif text-[22px] font-normal text-[#1A1816]">
                        Properti dan Proyek
                      </h2>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div id="cs-field-propertyType">
                          <label
                            htmlFor="cs-property-type"
                            className={LABEL_CLASS}
                          >
                            Jenis Properti{' '}
                            <span className="text-red-600">*</span>
                          </label>
                          <div className="relative">
                            <select
                              id="cs-property-type"
                              value={formData.propertyType}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  propertyType: e.target.value,
                                }));
                                clearError('propertyType');
                              }}
                              className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10 ${
                                !formData.propertyType
                                  ? 'text-[#85807A]'
                                  : 'text-[#1A1816]'
                              } ${errors.propertyType ? ERROR_INPUT_CLASS : ''}`}
                            >
                              <option value="">Pilih jenis properti</option>
                              {PROPERTY_TYPE_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#635F5A]"
                            />
                          </div>
                          {errors.propertyType && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.propertyType}
                            </p>
                          )}
                        </div>

                        <div id="cs-field-projectType">
                          <label
                            htmlFor="cs-project-type"
                            className={LABEL_CLASS}
                          >
                            Jenis Proyek <span className="text-red-600">*</span>
                          </label>
                          <div className="relative">
                            <select
                              id="cs-project-type"
                              value={formData.projectType}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  projectType: e.target.value,
                                }));
                                clearError('projectType');
                              }}
                              className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10 ${
                                !formData.projectType
                                  ? 'text-[#85807A]'
                                  : 'text-[#1A1816]'
                              } ${errors.projectType ? ERROR_INPUT_CLASS : ''}`}
                            >
                              <option value="">Pilih jenis proyek</option>
                              {PROJECT_TYPE_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#635F5A]"
                            />
                          </div>
                          {errors.projectType && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.projectType}
                            </p>
                          )}
                        </div>
                      </div>

                      <div id="cs-field-projectLocation">
                        <label
                          htmlFor="cs-project-location"
                          className={LABEL_CLASS}
                        >
                          Lokasi Proyek <span className="text-red-600">*</span>
                        </label>
                        <input
                          id="cs-project-location"
                          type="text"
                          value={formData.projectLocation}
                          onChange={(e) => {
                            setFormData((prev) => ({
                              ...prev,
                              projectLocation: e.target.value,
                            }));
                            clearError('projectLocation');
                          }}
                          placeholder="Area / kota lokasi proyek"
                          className={`${INPUT_CLASS} ${
                            errors.projectLocation ? ERROR_INPUT_CLASS : ''
                          }`}
                        />
                        {errors.projectLocation && (
                          <p className="mt-1.5 font-sans text-xs text-red-600">
                            {errors.projectLocation}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-3">
                        <div className="flex flex-col">
                          <label
                            htmlFor="cs-land-area"
                            className={COMPACT_LABEL_CLASS}
                          >
                            Luas Tanah (jika ada)
                          </label>
                          <input
                            id="cs-land-area"
                            type="text"
                            value={formData.landArea}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                landArea: e.target.value,
                              }))
                            }
                            placeholder="Contoh: 180 m²"
                            className={`${INPUT_CLASS} tabular-nums`}
                          />
                        </div>

                        <div
                          id="cs-field-buildingArea"
                          className="flex flex-col"
                        >
                          <label
                            htmlFor="cs-building-area"
                            className={COMPACT_LABEL_CLASS}
                          >
                            <span>
                              Luas Bangunan /{' '}
                              <span className="whitespace-nowrap">
                                Area <span className="text-red-600">*</span>
                              </span>
                            </span>
                          </label>
                          <input
                            id="cs-building-area"
                            type="text"
                            value={formData.buildingArea}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                buildingArea: e.target.value,
                              }));
                              clearError('buildingArea');
                            }}
                            placeholder="Contoh: 150 m²"
                            className={`${INPUT_CLASS} tabular-nums ${
                              errors.buildingArea ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.buildingArea && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.buildingArea}
                            </p>
                          )}
                        </div>

                        <div className="flex flex-col">
                          <label
                            htmlFor="cs-floors"
                            className={COMPACT_LABEL_CLASS}
                          >
                            Jumlah Lantai
                          </label>
                          <input
                            id="cs-floors"
                            type="text"
                            value={formData.floors}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                floors: e.target.value,
                              }))
                            }
                            placeholder="Contoh: 2 lantai"
                            className={`${INPUT_CLASS} tabular-nums`}
                          />
                        </div>
                      </div>

                      <div>
                        <span className={LABEL_CLASS}>Kondisi Saat Ini</span>
                        <div
                          role="radiogroup"
                          aria-label="Kondisi properti saat ini"
                          className="mt-2.5 flex flex-wrap gap-2"
                        >
                          {CURRENT_CONDITION_OPTIONS.map((option) => {
                            const isSelected =
                              formData.currentCondition === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() =>
                                  setFormData((prev) => ({
                                    ...prev,
                                    currentCondition: option,
                                  }))
                                }
                                className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-[13px] font-medium transition-colors ${
                                  isSelected
                                    ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                    : 'border-[#1A1816]/15 bg-[#FAF8F5] text-[#1A1816] hover:border-[#1A1816]/45'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <span className={LABEL_CLASS}>
                          Ruangan dan Fasilitas yang Dibutuhkan
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {ROOM_FACILITY_OPTIONS.map((room) => {
                            const isSelected = formData.rooms.includes(room);
                            return (
                              <button
                                key={room}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => toggleArrayValue('rooms', room)}
                                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 font-sans text-[13px] transition-colors ${
                                  isSelected
                                    ? 'border-[#1A1816] bg-[#1A1816] font-medium text-[#FFFFFF]'
                                    : 'border-[#1A1816]/15 bg-[#FAF8F5] text-[#1A1816] hover:border-[#1A1816]/45'
                                }`}
                              >
                                {isSelected && (
                                  <Check
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 stroke-[2.2]"
                                  />
                                )}
                                <span>{room}</span>
                              </button>
                            );
                          })}
                          {formData.rooms
                            .filter(
                              (room) =>
                                !(
                                  ROOM_FACILITY_OPTIONS as readonly string[]
                                ).includes(room)
                            )
                            .map((customRoom) => (
                              <button
                                key={customRoom}
                                type="button"
                                onClick={() =>
                                  handleRemoveCustomRoom(customRoom)
                                }
                                aria-label={`Hapus ${customRoom}`}
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1A1816] bg-[#1A1816] px-3.5 py-2 font-sans text-[13px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#33302D]"
                              >
                                <span>{customRoom}</span>
                                <X
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 stroke-[2.2]"
                                />
                              </button>
                            ))}
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          <input
                            id="cs-custom-room"
                            type="text"
                            value={customRoomInput}
                            onChange={(e) => setCustomRoomInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleAddCustomRoom();
                              }
                            }}
                            placeholder="Tambah ruangan/fasilitas lain (misal: Mushola, Walk-in Closet, Rooftop)..."
                            aria-label="Tambah ruangan atau fasilitas custom"
                            className="min-w-0 flex-1 rounded-xl border border-transparent bg-[#FAF8F5] px-4 py-2.5 font-sans text-sm text-[#1A1816] placeholder:text-[#85807A]/75 transition-colors focus:border-[#1A1816]/30 focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleAddCustomRoom}
                            className="shrink-0 cursor-pointer rounded-full bg-[#1A1816] px-4 py-2.5 font-sans text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#33302D]"
                          >
                            + Tambah
                          </button>
                        </div>
                      </div>
                    </section>

                    {/* ------------------------------------------------
                        BAGIAN 3: DESAIN DAN ANGGARAN
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <h2 className="font-serif text-[22px] font-normal text-[#1A1816]">
                        Desain dan Anggaran
                      </h2>

                      <div>
                        <span className={LABEL_CLASS}>Gaya</span>
                        <div
                          role="radiogroup"
                          aria-label="Pilihan gaya desain"
                          className="mt-2.5 flex flex-wrap gap-2"
                        >
                          {STYLE_OPTIONS.map((styleOption) => {
                            const isSelected = formData.style === styleOption;
                            return (
                              <button
                                key={styleOption}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => handleStyleChange(styleOption)}
                                className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-[13px] font-medium transition-colors ${
                                  isSelected
                                    ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                    : 'border-[#1A1816]/15 bg-[#FAF8F5] text-[#1A1816] hover:border-[#1A1816]/45'
                                }`}
                              >
                                {styleOption}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="cs-preferred-designer"
                          className={LABEL_CLASS}
                        >
                          Desainer Pilihan
                        </label>
                        <div className="relative">
                          <select
                            id="cs-preferred-designer"
                            value={formData.preferredDesigner}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                preferredDesigner: e.target.value,
                              }))
                            }
                            className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10`}
                          >
                            <option value={DEFAULT_DESIGNER_OPTION}>
                              {DEFAULT_DESIGNER_OPTION}
                            </option>
                            {filteredDesigners.map((designer) => (
                              <option
                                key={designer.id}
                                value={`${designer.name} (${designer.studio})`}
                              >
                                {designer.name} — {designer.studio}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#635F5A]"
                          />
                        </div>

                        <AnimatePresence mode="wait">
                          {selectedDesignerObj && (
                            <motion.div
                              key={selectedDesignerObj.id}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{
                                duration: 0.22,
                                ease: EASE_OUT_EXPO,
                              }}
                              className="mt-3 rounded-2xl border border-[#E5E1DA] bg-[#FAF8F5] p-4 shadow-sm"
                            >
                              <div className="flex items-center gap-3">
                                <DesignerAvatar
                                  src={selectedDesignerObj.avatar}
                                  name={selectedDesignerObj.name}
                                  sizeClass="h-11 w-11"
                                  textSizeClass="text-sm"
                                  borderClass="border border-[#E5E1DA]"
                                />
                                <div className="min-w-0">
                                  <p className="truncate font-serif text-[17px] leading-snug text-[#1A1816]">
                                    {selectedDesignerObj.name}
                                  </p>
                                  <p className="truncate font-sans text-[12.5px] text-[#635F5A]">
                                    {selectedDesignerObj.studio} /{' '}
                                    {selectedDesignerObj.styleCategory}
                                  </p>
                                </div>
                              </div>

                              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {selectedDesignerObj.portfolioProjects
                                  .slice(0, 2)
                                  .map((project) => (
                                    <div key={project.imageUrl}>
                                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2EFEA]">
                                        <DesignerPortfolioImage
                                          src={project.imageUrl}
                                          alt={`${project.projectName} oleh ${selectedDesignerObj.name}`}
                                          sizes="(max-width: 640px) 90vw, 320px"
                                          className="h-full w-full object-cover"
                                        />
                                      </div>
                                      <p className="mt-1.5 truncate font-sans text-[12px] text-[#635F5A]">
                                        {project.projectName}
                                      </p>
                                    </div>
                                  ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div id="cs-field-budgetRange">
                          <label
                            htmlFor="cs-budget-range"
                            className={LABEL_CLASS}
                          >
                            Kisaran Anggaran{' '}
                            <span className="text-red-600">*</span>
                          </label>
                          <div className="relative">
                            <select
                              id="cs-budget-range"
                              value={formData.budgetRange}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  budgetRange: e.target.value,
                                }));
                                clearError('budgetRange');
                              }}
                              className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10 ${
                                !formData.budgetRange
                                  ? 'text-[#85807A]'
                                  : 'text-[#1A1816]'
                              } ${errors.budgetRange ? ERROR_INPUT_CLASS : ''}`}
                            >
                              <option value="">Pilih kisaran anggaran</option>
                              {BUDGET_RANGE_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#635F5A]"
                            />
                          </div>
                          {errors.budgetRange && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.budgetRange}
                            </p>
                          )}
                        </div>

                        <div id="cs-field-targetStart">
                          <label
                            htmlFor="cs-target-start"
                            className={LABEL_CLASS}
                          >
                            Target Mulai <span className="text-red-600">*</span>
                          </label>
                          <div className="relative">
                            <select
                              id="cs-target-start"
                              value={formData.targetStart}
                              onChange={(e) => {
                                setFormData((prev) => ({
                                  ...prev,
                                  targetStart: e.target.value,
                                }));
                                clearError('targetStart');
                              }}
                              className={`${INPUT_CLASS} cursor-pointer appearance-none pr-10 ${
                                !formData.targetStart
                                  ? 'text-[#85807A]'
                                  : 'text-[#1A1816]'
                              } ${errors.targetStart ? ERROR_INPUT_CLASS : ''}`}
                            >
                              <option value="">Pilih target mulai</option>
                              {TARGET_START_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              aria-hidden="true"
                              className="pointer-events-none absolute right-3.5 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-[#635F5A]"
                            />
                          </div>
                          {errors.targetStart && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.targetStart}
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="cs-story" className={LABEL_CLASS}>
                          Cerita Kebutuhan
                        </label>
                        <textarea
                          id="cs-story"
                          rows={4}
                          value={formData.story}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              story: e.target.value,
                            }))
                          }
                          placeholder="Ceritakan jumlah penghuni, kebiasaan sehari-hari, kebutuhan penyimpanan, hewan peliharaan, atau hal khusus lainnya..."
                          className={`${INPUT_CLASS} resize-y leading-relaxed`}
                        />
                      </div>

                      <div>
                        <label htmlFor="cs-files" className={LABEL_CLASS}>
                          Unggah Denah, Foto Ruangan, atau Referensi
                        </label>
                        <input
                          ref={fileInputRef}
                          id="cs-files"
                          type="file"
                          multiple
                          accept="image/*,.pdf"
                          onChange={handleFileChange}
                          className="sr-only"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="mt-2 flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#1A1816]/25 bg-[#FAF8F5] px-4 py-4 font-sans text-sm text-[#635F5A] transition-colors hover:border-[#1A1816]/50 hover:text-[#1A1816]"
                        >
                          <Upload className="h-4 w-4 shrink-0" />
                          <span>
                            Pilih file gambar atau PDF (bisa lebih dari satu)
                          </span>
                        </button>

                        {formData.files.length > 0 && (
                          <ul className="mt-3 space-y-2">
                            {formData.files.map((file, index) => (
                              <li
                                key={`${file.name}-${file.size}`}
                                className="flex items-center justify-between gap-3 rounded-xl bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[13px] text-[#1A1816]"
                              >
                                <div className="flex min-w-0 items-center gap-2.5">
                                  <FileText
                                    aria-hidden="true"
                                    className="h-4 w-4 shrink-0 text-[#8C6244]"
                                  />
                                  <span className="truncate font-medium">
                                    {file.name}
                                  </span>
                                  <span className="shrink-0 text-xs text-[#635F5A] tabular-nums">
                                    {formatFileSize(file.size)}
                                  </span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => handleRemoveFile(index)}
                                  aria-label={`Hapus file ${file.name}`}
                                  className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#635F5A] transition-colors hover:bg-[#EDE7DF] hover:text-[#1A1816]"
                                >
                                  <X className="h-3.5 w-3.5" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </section>

                    {/* ------------------------------------------------
                        BAGIAN 4: JADWAL KONSULTASI
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <h2 className="font-serif text-[22px] font-normal text-[#1A1816]">
                        Jadwal Konsultasi
                      </h2>

                      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
                        <div>
                          <span className={LABEL_CLASS}>Cara Konsultasi</span>
                          <div
                            role="radiogroup"
                            aria-label="Cara konsultasi"
                            className="mt-2.5 flex flex-wrap gap-2"
                          >
                            {CONSULTATION_METHOD_OPTIONS.map((method) => {
                              const isSelected =
                                formData.consultationMethod === method;
                              return (
                                <button
                                  key={method}
                                  type="button"
                                  role="radio"
                                  aria-checked={isSelected}
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      consultationMethod: method,
                                    }))
                                  }
                                  className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-[13px] font-medium transition-colors ${
                                    isSelected
                                      ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                      : 'border-[#1A1816]/15 bg-[#FAF8F5] text-[#1A1816] hover:border-[#1A1816]/45'
                                  }`}
                                >
                                  {method}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="cs-preferred-schedule"
                            className={LABEL_CLASS}
                          >
                            Hari dan Jam yang Diinginkan
                          </label>
                          <input
                            id="cs-preferred-schedule"
                            type="text"
                            value={formData.preferredSchedule}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                preferredSchedule: e.target.value,
                              }))
                            }
                            placeholder="Contoh: Rabu sore pukul 15.00 WIB atau Sabtu pagi"
                            className={INPUT_CLASS}
                          />
                        </div>
                      </div>

                      <div>
                        <span className={LABEL_CLASS}>
                          Tahu Archterior dari mana? (Opsional)
                        </span>
                        <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2.5">
                          {REFERRAL_SOURCE_OPTIONS.map((source) => {
                            const checked =
                              formData.referralSources.includes(source);
                            return (
                              <label
                                key={source}
                                className="inline-flex cursor-pointer items-center gap-2 font-sans text-[13.5px] text-[#1A1816]"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() =>
                                    toggleArrayValue('referralSources', source)
                                  }
                                  className="h-4 w-4 cursor-pointer rounded border-[#1A1816]/30 accent-[#1A1816]"
                                />
                                <span>{source}</span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    </section>

                    {/* ------------------------------------------------
                        BAGIAN 5: KONFIRMASI & SUBMIT
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <div id="cs-field-consent">
                        <label className="flex cursor-pointer items-start gap-3 font-sans text-[13.5px] leading-relaxed text-[#1A1816]">
                          <input
                            type="checkbox"
                            checked={formData.consent}
                            onChange={(e) => {
                              setFormData((prev) => ({
                                ...prev,
                                consent: e.target.checked,
                              }));
                              clearError('consent');
                            }}
                            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-[#1A1816]/30 accent-[#1A1816]"
                          />
                          <span>
                            Saya setuju data ini digunakan untuk keperluan
                            konsultasi.{' '}
                            <span className="text-red-600">*</span>
                          </span>
                        </label>
                        {errors.consent && (
                          <p className="mt-1.5 font-sans text-xs text-red-600">
                            {errors.consent}
                          </p>
                        )}
                      </div>

                      <div>
                        <button
                          type="submit"
                          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1A1816] px-7 py-3.5 font-sans text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDE7DF]"
                        >
                          <span>Ajukan Konsultasi Gratis</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>

                        <p className="mt-3.5 max-w-2xl font-sans text-[12.5px] leading-relaxed text-[#635F5A]">
                          Gratis untuk rekomendasi dan konsultasi awal. Biaya
                          desain dan pengerjaan diinformasikan terpisah dalam
                          penawaran.
                        </p>
                      </div>
                    </section>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* ================================================================
              BLOK 2 KARTU INFO CS (Seragam dengan halaman Support & Feedback)
          ================================================================ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          >
            {/* Kartu Kiri: Standar Layanan Konsultasi CS */}
            <div className="rounded-2xl border border-[#E5E1DA] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 stroke-[1.6] text-[#8A6B52]"
                  aria-hidden="true"
                />
                <h2 className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1816]">
                  STANDAR LAYANAN KONSULTASI CS
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5 font-sans text-sm leading-relaxed text-[#5C5752]">
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6B52]"
                  />
                  <span>
                    Respon awal dan kurasi rekomendasi desainer maksimal 1-2
                    hari kerja setelah formulir diterima tim CS Archterior.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6B52]"
                  />
                  <span>
                    Layanan tanya-tanya, rekomendasi desainer sesuai gaya serta
                    anggaran, dan penjadwalan meeting awal dengan CS bersifat
                    gratis.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8A6B52]"
                  />
                  <span>
                    Jaminan kerahasiaan data diri, denah, foto ruangan, dan
                    referensi proyek Anda selama proses konsultasi berlangsung.
                  </span>
                </li>
              </ul>
            </div>

            {/* Kartu Kanan: Kontak CS Archterior */}
            <div className="rounded-2xl border border-[#E5E1DA] bg-[#FFFFFF] p-6 sm:p-8">
              <h2 className="font-sans text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#1A1816]">
                KONTAK CS ARCHTERIOR
              </h2>
              <ul className="mt-5 space-y-4 font-sans text-sm leading-relaxed text-[#5C5752]">
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#8A6B52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      WHATSAPP RESMI
                    </p>
                    <a
                      href={`https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1A1816] tabular-nums transition-colors duration-200 hover:text-[#8A6B52]"
                    >
                      +62 857 1364 7127
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#8A6B52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      EMAIL
                    </p>
                    <a
                      href="mailto:archterior.design@gmail.com"
                      className="font-medium text-[#1A1816] transition-colors duration-200 hover:text-[#8A6B52]"
                    >
                      archterior.design@gmail.com
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#8A6B52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      KANTOR
                    </p>
                    <p className="font-medium text-[#1A1816]">
                      Jl. Slamet Riyadi No. 248, Sriwedari, Laweyan, Surakarta,
                      Jawa Tengah
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 stroke-[1.6] text-[#8A6B52]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#5C5752]/80">
                      JAM OPERASIONAL
                    </p>
                    <p className="font-medium text-[#1A1816]">
                      Senin - Sabtu, 09.00 - 17.00 WIB
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
