'use client';

import {
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/designers/DesignerMedia';
import ConsultationSchedulePicker, {
  CONSULTATION_PAST_DATE_ERROR,
  CONSULTATION_TIME_ERROR,
  formatSchedulePreference,
  isPastConsultationDate,
  isValidConsultationTime,
} from '@/components/consultation/ConsultationSchedulePicker';
import SubmissionPricingSummary from '@/components/consultation/SubmissionPricingSummary';
import { ARCHTERIOR_WA_NUMBER } from '@/config/consultation';
import { DESIGNERS, STYLE_CATEGORIES } from '@/data/designers';
import {
  CONSIDERED_CONSULTATION_METHODS,
  MEETING_CITY_NOTE,
  buildProjectWhatsAppDraft,
  copyTextToClipboard,
  type ConsideredConsultationMethod,
} from '@/utils/projectSubmission';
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
  validateName,
  validatePhone,
  validatePositiveDigits,
} from '@/utils/formValidation';

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
const ARCHTERIOR_WHATSAPP_NUMBER = ARCHTERIOR_WA_NUMBER;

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
const STYLE_OPTIONS = [...STYLE_CATEGORIES, DEFAULT_STYLE_OPTION];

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

const REFERRAL_SOURCE_OPTIONS = [
  'Instagram',
  'Google',
  'Teman/Keluarga',
  'Lainnya',
] as const;

const DEFAULT_DESIGNER_OPTION = 'Minta direkomendasikan';

interface ReferenceLinkItem {
  id: string;
  value: string;
}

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
  referenceLinks: ReferenceLinkItem[];
  consultationMethod: ConsideredConsultationMethod;
  meetingCity: string;
  preferredDate: string;
  preferredTime: string;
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
  landArea?: string;
  buildingArea?: string;
  floors?: string;
  budgetRange?: string;
  targetStart?: string;
  referenceLinks?: Record<string, string>;
  preferredDate?: string;
  preferredTime?: string;
  meetingCity?: string;
  consent?: string;
}

const REFERENCE_URL_ERROR = VALIDATION_MESSAGES.url;

function createInitialReferenceLinks(): ReferenceLinkItem[] {
  return [{ id: 'link-1', value: '' }];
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
  referenceLinks: createInitialReferenceLinks(),
  consultationMethod: 'Belum menentukan',
  meetingCity: '',
  preferredDate: '',
  preferredTime: '',
  referralSources: [],
  consent: false,
};

const LABEL_CLASS =
  'block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]';

const COMPACT_LABEL_CLASS =
  'block font-sans text-[11px] font-medium uppercase tracking-[0.05em] text-[#635F5A] sm:flex sm:min-h-[2.6em] sm:items-end sm:leading-tight xl:min-h-0';

const INPUT_CLASS =
  'mt-2 w-full rounded-xl border border-transparent bg-[#FAF8F5] px-4 py-3 font-sans text-sm text-[#1A1816] placeholder:text-[#85807A]/75 transition-colors focus:border-[#1A1816]/30 focus:outline-none';

const ERROR_INPUT_CLASS = 'border-red-500 focus:border-red-600';

function getFilledReferenceLinks(links: ReferenceLinkItem[]): string[] {
  return links
    .map((item) => item.value.trim())
    .filter((value) => value.length > 0 && isValidHttpUrl(value));
}

function findDesignerByLabel(label: string) {
  if (!label || label === DEFAULT_DESIGNER_OPTION) return null;
  return (
    DESIGNERS.find(
      (designer) => `${designer.name} (${designer.studio})` === label
    ) ?? null
  );
}

function getContactDraft(data: ContactFormState) {
  const designer = findDesignerByLabel(data.preferredDesigner);
  return buildProjectWhatsAppDraft({
    fullName: data.fullName,
    phoneDisplay: data.whatsapp.trim() ? `+62 ${data.whatsapp.trim()}` : '',
    email: data.email,
    domicileCity: data.domicileCity,
    propertyType: data.propertyType,
    projectType: data.projectType,
    projectLocation: data.projectLocation,
    landArea: data.landArea.trim() ? `${data.landArea.trim()} m²` : '',
    buildingArea: data.buildingArea.trim()
      ? `${data.buildingArea.trim()} m²`
      : '',
    floors: data.floors,
    currentCondition: data.currentCondition,
    roomsOrFacilities: data.rooms,
    style: data.style || 'Belum tahu',
    budgetRange: data.budgetRange,
    targetStart: data.targetStart,
    notes: data.story,
    referenceLinks: getFilledReferenceLinks(data.referenceLinks),
    consideredMethod: data.consultationMethod,
    meetingCity:
      data.consultationMethod === 'Tatap muka di studio'
        ? data.meetingCity
        : '',
    preferredSchedule: formatSchedulePreference(
      data.preferredDate,
      data.preferredTime
    ),
    referralSources: data.referralSources,
    designers: designer ? [designer] : [],
  });
}

export default function ContactCsPage() {
  const [formData, setFormData] =
    useState<ContactFormState>(INITIAL_FORM_STATE);
  const [customRoomInput, setCustomRoomInput] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(
    null
  );
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const nextLinkIdRef = useRef(2);
  const cardTopRef = useRef<HTMLDivElement | null>(null);

  const submittedDraft = useMemo(
    () => (submittedData ? getContactDraft(submittedData) : null),
    [submittedData]
  );

  const submittedDesignerObj = useMemo(
    () =>
      submittedData
        ? findDesignerByLabel(submittedData.preferredDesigner)
        : null,
    [submittedData]
  );

  const submittedReferenceLinks = useMemo(
    () =>
      submittedData
        ? getFilledReferenceLinks(submittedData.referenceLinks)
        : [],
    [submittedData]
  );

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

  const handleReferenceLinkChange = (id: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      referenceLinks: prev.referenceLinks.map((item) =>
        item.id === id ? { ...item, value } : item
      ),
    }));
    setErrors((prev) => {
      if (!prev.referenceLinks?.[id]) return prev;
      if (isValidHttpUrl(value)) {
        const nextLinkErrors = { ...prev.referenceLinks };
        delete nextLinkErrors[id];
        return {
          ...prev,
          referenceLinks:
            Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
        };
      }
      return prev;
    });
  };

  const handleReferenceLinkBlur = (id: string, value: string) => {
    if (!isValidHttpUrl(value)) {
      setErrors((prev) => ({
        ...prev,
        referenceLinks: {
          ...prev.referenceLinks,
          [id]: REFERENCE_URL_ERROR,
        },
      }));
    } else {
      setErrors((prev) => {
        if (!prev.referenceLinks?.[id]) return prev;
        const nextLinkErrors = { ...prev.referenceLinks };
        delete nextLinkErrors[id];
        return {
          ...prev,
          referenceLinks:
            Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
        };
      });
    }
  };

  const handleAddReferenceLink = () => {
    const newId = `link-${nextLinkIdRef.current++}`;
    setFormData((prev) => ({
      ...prev,
      referenceLinks: [...prev.referenceLinks, { id: newId, value: '' }],
    }));
  };

  const handleRemoveReferenceLink = (id: string) => {
    setFormData((prev) => {
      if (prev.referenceLinks.length <= 1) return prev;
      return {
        ...prev,
        referenceLinks: prev.referenceLinks.filter((item) => item.id !== id),
      };
    });
    setErrors((prev) => {
      if (!prev.referenceLinks?.[id]) return prev;
      const nextLinkErrors = { ...prev.referenceLinks };
      delete nextLinkErrors[id];
      return {
        ...prev,
        referenceLinks:
          Object.keys(nextLinkErrors).length > 0 ? nextLinkErrors : undefined,
      };
    });
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const nameError = validateName(formData.fullName);
    if (nameError) next.fullName = nameError;

    const phoneError = validatePhone(formData.whatsapp);
    if (phoneError) next.whatsapp = phoneError;

    const emailError = validateEmail(formData.email);
    if (emailError) next.email = emailError;

    if (!formData.propertyType) {
      next.propertyType = 'Pilih jenis properti Anda.';
    }
    if (!formData.projectType) {
      next.projectType = 'Pilih jenis proyek yang direncanakan.';
    }
    if (!formData.projectLocation.trim()) {
      next.projectLocation = 'Lokasi proyek wajib diisi.';
    }

    const landAreaError = validatePositiveDigits(formData.landArea, {
      required: false,
      label: 'Luas tanah',
    });
    if (landAreaError) next.landArea = landAreaError;

    const buildingAreaError = validatePositiveDigits(formData.buildingArea, {
      required: true,
      label: 'Luas bangunan atau area pengerjaan',
    });
    if (buildingAreaError) next.buildingArea = buildingAreaError;

    const floorsError = validatePositiveDigits(formData.floors, {
      required: false,
      label: 'Jumlah lantai',
    });
    if (floorsError) next.floors = floorsError;

    if (!formData.budgetRange) {
      next.budgetRange = 'Pilih kisaran anggaran proyek Anda.';
    }
    if (!formData.targetStart) {
      next.targetStart = 'Pilih target mulai proyek.';
    }
    const linkErrors: Record<string, string> = {};
    formData.referenceLinks.forEach((item) => {
      if (!isValidHttpUrl(item.value)) {
        linkErrors[item.id] = REFERENCE_URL_ERROR;
      }
    });
    if (Object.keys(linkErrors).length > 0) {
      next.referenceLinks = linkErrors;
    }
    const hasDate = Boolean(formData.preferredDate.trim());
    const hasTime = Boolean(formData.preferredTime.trim());

    if (hasDate && isPastConsultationDate(formData.preferredDate)) {
      next.preferredDate = CONSULTATION_PAST_DATE_ERROR;
    } else if (!hasDate && hasTime) {
      next.preferredDate = VALIDATION_MESSAGES.preferredDateWithTime;
    }

    if (hasTime && !isValidConsultationTime(formData.preferredTime)) {
      next.preferredTime = CONSULTATION_TIME_ERROR;
    } else if (hasDate && !hasTime) {
      next.preferredTime = VALIDATION_MESSAGES.preferredTimeWithDate;
    }

    if (
      formData.consultationMethod === 'Tatap muka di studio' &&
      !formData.meetingCity.trim()
    ) {
      next.meetingCity = VALIDATION_MESSAGES.meetingCity;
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
      const orderedKeys: (keyof FormErrors)[] = [
        'fullName',
        'whatsapp',
        'email',
        'propertyType',
        'projectType',
        'projectLocation',
        'landArea',
        'buildingArea',
        'floors',
        'budgetRange',
        'targetStart',
        'referenceLinks',
        'preferredDate',
        'preferredTime',
        'meetingCity',
        'consent',
      ];
      const firstField = orderedKeys.find((key) => validationErrors[key]);
      if (firstField === 'referenceLinks' && validationErrors.referenceLinks) {
        const firstLinkId = Object.keys(validationErrors.referenceLinks)[0];
        scrollAndFocusElement(`cs-reference-link-${firstLinkId}`);
        return;
      }
      if (firstField === 'preferredDate') {
        scrollAndFocusElement('cs-preferred-date');
        return;
      }
      if (firstField === 'preferredTime') {
        scrollAndFocusElement('cs-preferred-time');
        return;
      }
      if (firstField === 'meetingCity') {
        scrollAndFocusElement('cs-meeting-city');
        return;
      }
      if (firstField) {
        scrollAndFocusElement(`cs-field-${firstField}`);
      }
      return;
    }

    setErrors({});
    setCopyStatus('idle');
    setSubmittedData(formData);
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBackToForm = () => {
    setSubmittedData(null);
    setCopyStatus('idle');
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleRemoveSubmittedCandidate = () => {
    setFormData((prev) => ({
      ...prev,
      preferredDesigner: DEFAULT_DESIGNER_OPTION,
    }));
    setSubmittedData((prev) =>
      prev ? { ...prev, preferredDesigner: DEFAULT_DESIGNER_OPTION } : prev
    );
    setCopyStatus('idle');
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    const ok = await copyTextToClipboard(submittedDraft.message);
    setCopyStatus(ok ? 'copied' : 'error');
  };

  const handleReset = () => {
    nextLinkIdRef.current = 2;
    setSubmittedData(null);
    setCopyStatus('idle');
    setFormData({
      ...INITIAL_FORM_STATE,
      referenceLinks: createInitialReferenceLinks(),
    });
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
                Mari Diskusikan Ruang Anda dengan Tim Archterior.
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
                {submittedData && submittedDraft ? (
                  <motion.div
                    key="cs-form-summary"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="space-y-6"
                  >
                    <div>
                      <h2 className="font-serif text-[26px] leading-tight text-[#1A1816] sm:text-[30px]">
                        Ringkasan Pengajuan
                      </h2>
                      <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-[#635F5A]">
                        Periksa kembali rincian Anda sebelum membuka WhatsApp.
                        Membuka tautan WhatsApp hanya menyiapkan draf pesan —
                        pesan belum terkirim dan jadwal belum terkunci sampai
                        Anda mengirimnya dan dikonfirmasi tim Archterior.
                      </p>
                    </div>

                    <SubmissionPricingSummary
                      designers={
                        submittedDesignerObj ? [submittedDesignerObj] : []
                      }
                      consideredMethod={submittedData.consultationMethod}
                      budgetText={submittedData.budgetRange}
                      onRemoveDesigner={handleRemoveSubmittedCandidate}
                      variant="soft"
                      title="Kandidat & Estimasi Konsultasi"
                    />

                    <dl className="divide-y divide-[#1A1816]/10 rounded-2xl bg-[#FAF8F5] px-5 py-2 font-sans text-[13.5px]">
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Nama Lengkap</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.fullName.trim()}
                        </dd>
                      </div>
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
                          {submittedData.buildingArea.trim()} m²
                          {submittedData.landArea.trim()
                            ? ` (Tanah: ${submittedData.landArea.trim()} m²)`
                            : ''}
                        </dd>
                      </div>
                      {submittedData.rooms.length > 0 && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">
                            Ruangan &amp; Fasilitas
                          </dt>
                          <dd className="font-medium text-[#1A1816]">
                            {submittedData.rooms.join(', ')}
                          </dd>
                        </div>
                      )}
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Gaya</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.style || 'Belum tahu'}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">
                          Anggaran &amp; Target
                        </dt>
                        <dd className="font-medium text-[#1A1816] tabular-nums">
                          {submittedData.budgetRange} ·{' '}
                          {submittedData.targetStart}
                        </dd>
                      </div>
                      <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                        <dt className="text-[#635F5A]">Konsultasi</dt>
                        <dd className="font-medium text-[#1A1816]">
                          {submittedData.consultationMethod}
                          {submittedData.consultationMethod ===
                            'Tatap muka di studio' &&
                          submittedData.meetingCity.trim()
                            ? ` · ${submittedData.meetingCity.trim()}`
                            : ''}
                        </dd>
                      </div>
                      {formatSchedulePreference(
                        submittedData.preferredDate,
                        submittedData.preferredTime
                      ) && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Preferensi Jadwal</dt>
                          <dd className="font-medium text-[#1A1816] tabular-nums">
                            {formatSchedulePreference(
                              submittedData.preferredDate,
                              submittedData.preferredTime
                            )}
                          </dd>
                        </div>
                      )}
                      {submittedReferenceLinks.length > 0 && (
                        <div className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4">
                          <dt className="text-[#635F5A]">Link Referensi</dt>
                          <dd className="min-w-0 font-medium text-[#1A1816]">
                            <ol className="space-y-1.5">
                              {submittedReferenceLinks.map((link, idx) => (
                                <li
                                  key={`${link}-${idx}`}
                                  className="flex items-start gap-1.5"
                                >
                                  <span className="shrink-0 text-[#635F5A] tabular-nums">
                                    {idx + 1}.
                                  </span>
                                  <a
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="break-all underline decoration-[#1A1816]/30 underline-offset-2 transition-colors hover:text-[#8A6B52] hover:decoration-[#8A6B52]"
                                  >
                                    {link}
                                  </a>
                                </li>
                              ))}
                            </ol>
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="rounded-2xl border border-[#1A1816]/10 bg-[#FAF8F5] p-5">
                      <p className={LABEL_CLASS}>Pratinjau Pesan WhatsApp</p>
                      <pre className="mt-2.5 max-h-64 overflow-y-auto whitespace-pre-wrap break-words font-sans text-[12.5px] leading-relaxed text-[#1A1816]">
                        {submittedDraft.message}
                      </pre>
                    </div>

                    <div className="space-y-3 pt-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <a
                          href={submittedDraft.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[#1A1816] px-7 py-3.5 font-sans text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98]"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>Lanjut ke WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1A1816]/25 bg-[#FAF8F5] px-5 py-3.5 font-sans text-sm font-medium text-[#1A1816] transition-colors hover:border-[#1A1816]"
                        >
                          <Copy className="h-4 w-4" />
                          <span>Salin rincian</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleBackToForm}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1A1816]/25 bg-transparent px-5 py-3.5 font-sans text-sm font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#FAF8F5]"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          <span>Kembali ke Formulir</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-transparent px-4 py-3.5 font-sans text-sm font-medium text-[#635F5A] transition-colors hover:text-[#1A1816]"
                        >
                          <RotateCcw className="h-4 w-4" />
                          <span>Kirim Formulir Baru</span>
                        </button>
                      </div>

                      {copyStatus === 'copied' && (
                        <p className="font-sans text-xs font-medium text-[#1A1816]">
                          Rincian berhasil disalin ke clipboard.
                        </p>
                      )}
                      {copyStatus === 'error' && (
                        <p className="font-sans text-xs text-red-600">
                          Gagal menyalin otomatis. Silakan blok dan salin teks
                          dari pratinjau di atas.
                        </p>
                      )}

                      <p className="font-sans text-[12.5px] text-[#635F5A]">
                        Jika tombol WhatsApp tidak terbuka otomatis,{' '}
                        <a
                          href={submittedDraft.plainChatUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-[#1A1816] underline underline-offset-4 hover:text-[#8A6B52]"
                        >
                          buka chat WhatsApp biasa
                        </a>{' '}
                        lalu tempel rincian yang telah disalin.
                      </p>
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
                                ? 'border-red-500 focus-within:border-red-600'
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
                              maxLength={15}
                              value={formData.whatsapp}
                              onChange={(e) => {
                                const raw = e.target.value;
                                const sanitized = sanitizeDigitsInput(raw, 15);
                                setFormData((prev) => ({
                                  ...prev,
                                  whatsapp: sanitized,
                                }));
                                if (hasNonDigitChars(raw)) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    whatsapp: VALIDATION_MESSAGES.phone,
                                  }));
                                } else if (errors.whatsapp) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    whatsapp: validatePhone(sanitized),
                                  }));
                                }
                              }}
                              onBlur={(e) =>
                                setErrors((prev) => ({
                                  ...prev,
                                  whatsapp: validatePhone(e.target.value),
                                }))
                              }
                              aria-invalid={Boolean(errors.whatsapp)}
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
                            Email <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="cs-email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => {
                              const sanitized = sanitizeEmailInput(
                                e.target.value
                              );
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
                              onBlur={(e) => {
                                if (!e.target.value) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    propertyType: 'Pilih jenis properti Anda.',
                                  }));
                                }
                              }}
                              aria-invalid={Boolean(errors.propertyType)}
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
                              onBlur={(e) => {
                                if (!e.target.value) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    projectType:
                                      'Pilih jenis proyek yang direncanakan.',
                                  }));
                                }
                              }}
                              aria-invalid={Boolean(errors.projectType)}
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
                          onBlur={(e) => {
                            if (!e.target.value.trim()) {
                              setErrors((prev) => ({
                                ...prev,
                                projectLocation: 'Lokasi proyek wajib diisi.',
                              }));
                            }
                          }}
                          aria-invalid={Boolean(errors.projectLocation)}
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
                        <div
                          id="cs-field-landArea"
                          className="flex flex-col"
                        >
                          <label
                            htmlFor="cs-land-area"
                            className={COMPACT_LABEL_CLASS}
                          >
                            Luas Tanah (jika ada)
                          </label>
                          <input
                            id="cs-land-area"
                            type="text"
                            inputMode="numeric"
                            value={formData.landArea}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const sanitized = sanitizeDigitsInput(raw);
                              setFormData((prev) => ({
                                ...prev,
                                landArea: sanitized,
                              }));
                              if (hasNonDigitChars(raw)) {
                                setErrors((prev) => ({
                                  ...prev,
                                  landArea:
                                    'Luas tanah hanya boleh berisi angka dan harus lebih besar dari 0.',
                                }));
                              } else if (errors.landArea) {
                                setErrors((prev) => ({
                                  ...prev,
                                  landArea: validatePositiveDigits(sanitized, {
                                    required: false,
                                    label: 'Luas tanah',
                                  }),
                                }));
                              }
                            }}
                            onBlur={(e) =>
                              setErrors((prev) => ({
                                ...prev,
                                landArea: validatePositiveDigits(
                                  e.target.value,
                                  {
                                    required: false,
                                    label: 'Luas tanah',
                                  }
                                ),
                              }))
                            }
                            aria-invalid={Boolean(errors.landArea)}
                            placeholder="Contoh: 180"
                            className={`${INPUT_CLASS} tabular-nums ${
                              errors.landArea ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.landArea && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.landArea}
                            </p>
                          )}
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
                            inputMode="numeric"
                            value={formData.buildingArea}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const sanitized = sanitizeDigitsInput(raw);
                              setFormData((prev) => ({
                                ...prev,
                                buildingArea: sanitized,
                              }));
                              if (hasNonDigitChars(raw)) {
                                setErrors((prev) => ({
                                  ...prev,
                                  buildingArea:
                                    'Luas bangunan atau area pengerjaan hanya boleh berisi angka dan harus lebih besar dari 0.',
                                }));
                              } else if (errors.buildingArea) {
                                setErrors((prev) => ({
                                  ...prev,
                                  buildingArea: validatePositiveDigits(
                                    sanitized,
                                    {
                                      required: true,
                                      label:
                                        'Luas bangunan atau area pengerjaan',
                                    }
                                  ),
                                }));
                              }
                            }}
                            onBlur={(e) =>
                              setErrors((prev) => ({
                                ...prev,
                                buildingArea: validatePositiveDigits(
                                  e.target.value,
                                  {
                                    required: true,
                                    label: 'Luas bangunan atau area pengerjaan',
                                  }
                                ),
                              }))
                            }
                            aria-invalid={Boolean(errors.buildingArea)}
                            placeholder="Contoh: 150"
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

                        <div id="cs-field-floors" className="flex flex-col">
                          <label
                            htmlFor="cs-floors"
                            className={COMPACT_LABEL_CLASS}
                          >
                            Jumlah Lantai
                          </label>
                          <input
                            id="cs-floors"
                            type="text"
                            inputMode="numeric"
                            value={formData.floors}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const sanitized = sanitizeDigitsInput(raw);
                              setFormData((prev) => ({
                                ...prev,
                                floors: sanitized,
                              }));
                              if (hasNonDigitChars(raw)) {
                                setErrors((prev) => ({
                                  ...prev,
                                  floors:
                                    'Jumlah lantai hanya boleh berisi angka dan harus lebih besar dari 0.',
                                }));
                              } else if (errors.floors) {
                                setErrors((prev) => ({
                                  ...prev,
                                  floors: validatePositiveDigits(sanitized, {
                                    required: false,
                                    label: 'Jumlah lantai',
                                  }),
                                }));
                              }
                            }}
                            onBlur={(e) =>
                              setErrors((prev) => ({
                                ...prev,
                                floors: validatePositiveDigits(e.target.value, {
                                  required: false,
                                  label: 'Jumlah lantai',
                                }),
                              }))
                            }
                            aria-invalid={Boolean(errors.floors)}
                            placeholder="Contoh: 2"
                            className={`${INPUT_CLASS} tabular-nums ${
                              errors.floors ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.floors && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.floors}
                            </p>
                          )}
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
                              onBlur={(e) => {
                                if (!e.target.value) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    budgetRange:
                                      'Pilih kisaran anggaran proyek Anda.',
                                  }));
                                }
                              }}
                              aria-invalid={Boolean(errors.budgetRange)}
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
                              onBlur={(e) => {
                                if (!e.target.value) {
                                  setErrors((prev) => ({
                                    ...prev,
                                    targetStart: 'Pilih target mulai proyek.',
                                  }));
                                }
                              }}
                              aria-invalid={Boolean(errors.targetStart)}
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

                      <div id="cs-field-referenceLinks">
                        <label
                          htmlFor={`cs-reference-link-${formData.referenceLinks[0]?.id ?? 'link-1'}`}
                          className={LABEL_CLASS}
                        >
                          LINK REFERENSI, DENAH, ATAU FOTO RUANGAN (OPSIONAL)
                        </label>

                        <div className="mt-2 space-y-2.5">
                          {formData.referenceLinks.map((item, index) => {
                            const linkError = errors.referenceLinks?.[item.id];
                            return (
                              <div key={item.id}>
                                <div className="flex items-center gap-2">
                                  <input
                                    id={`cs-reference-link-${item.id}`}
                                    type="url"
                                    value={item.value}
                                    onChange={(e) =>
                                      handleReferenceLinkChange(
                                        item.id,
                                        e.target.value
                                      )
                                    }
                                    onBlur={(e) =>
                                      handleReferenceLinkBlur(
                                        item.id,
                                        e.target.value
                                      )
                                    }
                                    placeholder="https://pinterest.com/... atau https://drive.google.com/..."
                                    aria-label={`Link referensi ${index + 1}`}
                                    aria-invalid={Boolean(linkError)}
                                    className={`w-full min-w-0 flex-1 rounded-xl border bg-[#FAF8F5] px-4 py-3 font-sans text-sm text-[#1A1816] placeholder:text-[#85807A]/75 transition-colors focus:outline-none ${
                                      linkError
                                        ? 'border-red-500 focus:border-red-600'
                                        : 'border-transparent focus:border-[#1A1816]/30'
                                    }`}
                                  />
                                  {formData.referenceLinks.length > 1 && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleRemoveReferenceLink(item.id)
                                      }
                                      aria-label={`Hapus link referensi ${index + 1}`}
                                      className="flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-transparent bg-[#FAF8F5] text-[#635F5A] transition-colors hover:border-red-500/30 hover:text-red-600"
                                    >
                                      <X className="h-4 w-4" />
                                    </button>
                                  )}
                                </div>
                                {linkError && (
                                  <p className="mt-1.5 font-sans text-xs text-red-600">
                                    {linkError}
                                  </p>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={handleAddReferenceLink}
                          className="mt-3 inline-flex cursor-pointer items-center gap-1 font-sans text-[13px] font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#8A6B52] hover:underline"
                        >
                          + Tambah Link Referensi
                        </button>
                      </div>
                    </section>

                    {/* ------------------------------------------------
                        BAGIAN 4: JADWAL KONSULTASI
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <h2 className="font-serif text-[22px] font-normal text-[#1A1816]">
                        Jadwal Konsultasi
                      </h2>

                      <div>
                        <span className={LABEL_CLASS}>
                          Metode konsultasi yang Anda pertimbangkan
                        </span>
                        <div
                          role="radiogroup"
                          aria-label="Metode konsultasi yang Anda pertimbangkan"
                          className="mt-2.5 flex flex-wrap gap-2"
                        >
                          {CONSIDERED_CONSULTATION_METHODS.map((method) => {
                            const isSelected =
                              formData.consultationMethod === method;
                            return (
                              <button
                                key={method}
                                type="button"
                                role="radio"
                                aria-checked={isSelected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    consultationMethod: method,
                                  }));
                                  if (method !== 'Tatap muka di studio') {
                                    clearError('meetingCity');
                                  }
                                }}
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

                      <ConsultationSchedulePicker
                        selectedDate={formData.preferredDate}
                        selectedTime={formData.preferredTime}
                        onDateChange={(preferredDate) => {
                          setFormData((prev) => ({ ...prev, preferredDate }));
                          setErrors((prev) => {
                            const nextPreferredTime =
                              !preferredDate.trim() &&
                              prev.preferredTime ===
                                VALIDATION_MESSAGES.preferredTimeWithDate
                                ? undefined
                                : prev.preferredTime;
                            if (
                              !prev.preferredDate &&
                              nextPreferredTime === prev.preferredTime
                            ) {
                              return prev;
                            }
                            return {
                              ...prev,
                              preferredDate: undefined,
                              preferredTime: nextPreferredTime,
                            };
                          });
                        }}
                        onTimeChange={(preferredTime) => {
                          setFormData((prev) => ({ ...prev, preferredTime }));
                          setErrors((prev) => {
                            const nextPreferredDate =
                              !preferredTime.trim() &&
                              prev.preferredDate ===
                                VALIDATION_MESSAGES.preferredDateWithTime
                                ? undefined
                                : prev.preferredDate;
                            if (
                              !prev.preferredTime &&
                              nextPreferredDate === prev.preferredDate
                            ) {
                              return prev;
                            }
                            return {
                              ...prev,
                              preferredTime: undefined,
                              preferredDate: nextPreferredDate,
                            };
                          });
                        }}
                        variant="soft"
                        dateError={errors.preferredDate}
                        dateTriggerId="cs-preferred-date"
                        timeError={errors.preferredTime}
                        timeTriggerId="cs-preferred-time"
                      />

                      {formData.consultationMethod ===
                        'Tatap muka di studio' && (
                        <div>
                          <label
                            htmlFor="cs-meeting-city"
                            className={LABEL_CLASS}
                          >
                            Kota pertemuan yang diinginkan{' '}
                            <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="cs-meeting-city"
                            type="text"
                            value={formData.meetingCity}
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormData((prev) => ({
                                ...prev,
                                meetingCity: value,
                              }));
                              if (errors.meetingCity && value.trim()) {
                                clearError('meetingCity');
                              }
                            }}
                            onBlur={(e) => {
                              if (!e.target.value.trim()) {
                                setErrors((prev) => ({
                                  ...prev,
                                  meetingCity: VALIDATION_MESSAGES.meetingCity,
                                }));
                              }
                            }}
                            aria-invalid={Boolean(errors.meetingCity)}
                            placeholder="Contoh: Jakarta Selatan atau Surakarta"
                            className={`${INPUT_CLASS} ${
                              errors.meetingCity ? ERROR_INPUT_CLASS : ''
                            }`}
                          />
                          {errors.meetingCity && (
                            <p className="mt-1.5 font-sans text-xs text-red-600">
                              {errors.meetingCity}
                            </p>
                          )}
                          <p className="mt-1.5 font-sans text-xs leading-relaxed text-[#635F5A]">
                            {MEETING_CITY_NOTE}
                          </p>
                        </div>
                      )}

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
                        BAGIAN 5: RINGKASAN & KONFIRMASI
                    ------------------------------------------------ */}
                    <section className="space-y-5 border-t border-[#1A1816]/10 pt-7">
                      <SubmissionPricingSummary
                        designers={
                          selectedDesignerObj ? [selectedDesignerObj] : []
                        }
                        consideredMethod={formData.consultationMethod}
                        budgetText={formData.budgetRange}
                        onRemoveDesigner={() =>
                          setFormData((prev) => ({
                            ...prev,
                            preferredDesigner: DEFAULT_DESIGNER_OPTION,
                          }))
                        }
                        variant="soft"
                        title="Ringkasan Pengajuan"
                      />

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
                            aria-invalid={Boolean(errors.consent)}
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
                        {hasFormErrors(errors) && (
                          <p
                            role="alert"
                            className="mb-3 font-sans text-xs font-medium text-red-600"
                          >
                            {VALIDATION_MESSAGES.submitSummary}
                          </p>
                        )}
                        <button
                          type="submit"
                          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1A1816] px-7 py-3.5 font-sans text-sm font-medium text-[#FFFFFF] transition-all duration-200 hover:bg-[#33302D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#EDE7DF]"
                        >
                          <span>Lihat Ringkasan Pengajuan</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </button>

                        <p className="mt-3.5 max-w-2xl font-sans text-[12.5px] leading-relaxed text-[#635F5A]">
                          Pengajuan proyek dan diskusi awal gratis. Biaya
                          konsultasi desainer, desain, dan pengerjaan
                          diinformasikan terpisah sebelum Anda menyetujuinya.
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
                      href="mailto:semi.gm27@gmail.com"
                      className="font-medium text-[#1A1816] transition-colors duration-200 hover:text-[#8A6B52]"
                    >
                      semi.gm27@gmail.com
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
