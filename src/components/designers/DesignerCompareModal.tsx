'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Check, Copy, MessageCircle, X } from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/designers/DesignerMedia';
import {
  SCROLL_LOCK_EVENT,
  SCROLL_UNLOCK_EVENT,
} from '@/components/layout/SmoothScrollProvider';
import ConsultationSchedulePicker, {
  CONSULTATION_PAST_DATE_ERROR,
  CONSULTATION_TIME_ERROR,
  formatSchedulePreference,
  isPastConsultationDate,
  isValidConsultationTime,
} from '@/components/consultation/ConsultationSchedulePicker';
import SubmissionPricingSummary from '@/components/consultation/SubmissionPricingSummary';
import { STYLE_CATEGORIES, type Designer } from '@/data/designers';
import {
  CONSULTATION_PRICE_PENDING_TEXT,
  getConsultationSummaryRange,
  getMethodPriceDisplay,
} from '@/utils/consultationPricing';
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

interface DesignerCompareModalProps {
  isOpen: boolean;
  designers: Designer[];
  totalDesignerCount: number;
  styleLabelByDesignerId: Record<string, string>;
  onClose: () => void;
  onRemoveDesigner: (designerId: string) => void;
  onResetSelections: () => void;
  onOpenPortfolio: (designer: Designer) => void;
  onHelpMeChoose?: () => void;
  initialView?: 'compare' | 'brief';
  briefBackLabel?: string;
  onBriefBack?: () => void;
}

const ORDERED_STYLE_CATEGORIES = STYLE_CATEGORIES;

const BRIEF_PROPERTY_TYPES = [
  'Rumah Tinggal',
  'Apartemen',
  'Vila / Resort',
  'Kafe / Restoran',
  'Ruang Komersial / Kantor',
] as const;

const BUDGET_PRESETS = ['500 Jt', '1 M', '2,5 M', '5 M+', 'Belum tahu'] as const;

const FACILITY_PRESETS = [
  'Kolam Renang',
  'Taman / Inner Courtyard',
  'Carport / Garasi',
  'Rumah Pintar',
  'Dapur Bersih & Kotor',
  'Ruang Kerja',
  'Ruang Ganti',
  'Rooftop / Balkon',
  'Area Bar / Ruang Santai',
  'Mushola',
  'Kamar ART',
] as const;

interface ReferenceLinkItem {
  id: string;
  value: string;
}

function createInitialReferenceLinks(): ReferenceLinkItem[] {
  return [{ id: 'brief-link-1', value: '' }];
}

function getFilledReferenceLinks(links: ReferenceLinkItem[]): string[] {
  return links
    .map((item) => item.value.trim())
    .filter((value) => value.length > 0 && isValidHttpUrl(value));
}

interface BriefFormState {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  propertyType: (typeof BRIEF_PROPERTY_TYPES)[number];
  budget: string;
  landArea: string;
  buildingArea: string;
  facilities: string[];
  customFacilities: string[];
  notes: string;
  referenceLinks: ReferenceLinkItem[];
  consultationMethod: ConsideredConsultationMethod;
  meetingCity: string;
  preferredDate: string;
  preferredTime: string;
}

interface BriefFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  budget?: string;
  landArea?: string;
  buildingArea?: string;
  referenceLinks?: Record<string, string>;
  preferredDate?: string;
  preferredTime?: string;
  meetingCity?: string;
}

interface ParsedBudgetBound {
  valueInMillions: number;
  hasPlus: boolean;
}

function parseBudgetToken(token: string): ParsedBudgetBound | null {
  const match = token.trim().match(/(\d+(?:,\d+)?)\s*(Jt|M)(\+?)/i);
  if (!match) return null;
  const numericValue = parseFloat(match[1].replace(',', '.'));
  if (Number.isNaN(numericValue)) return null;
  const isBillion = match[2].toUpperCase() === 'M';
  return {
    valueInMillions: isBillion ? numericValue * 1000 : numericValue,
    hasPlus: match[3] === '+',
  };
}

function formatMillionAmount(
  valueInMillions: number,
  hasPlus = false
): string {
  const suffix = hasPlus ? '+' : '';
  if (valueInMillions >= 1000) {
    const billions = valueInMillions / 1000;
    const formatted = Number.isInteger(billions)
      ? String(billions)
      : billions.toFixed(1).replace('.', ',');
    return `Rp ${formatted} M${suffix}`;
  }
  const formatted = Number.isInteger(valueInMillions)
    ? String(valueInMillions)
    : valueInMillions.toFixed(0);
  return `Rp ${formatted} Jt${suffix}`;
}

function getProjectBudgetRange(designers: Designer[]): string {
  if (designers.length === 0) return '-';
  if (designers.length === 1) return designers[0].projectBudget;

  let minBound: number | null = null;
  let maxBound: number | null = null;
  let maxHasPlus = false;

  designers.forEach((designer) => {
    const parts = designer.projectBudget.split(/–|-/);
    const lower = parts[0] ? parseBudgetToken(parts[0]) : null;
    const upper = parts[1] ? parseBudgetToken(parts[1]) : lower;

    if (lower && (minBound === null || lower.valueInMillions < minBound)) {
      minBound = lower.valueInMillions;
    }
    if (upper) {
      if (maxBound === null || upper.valueInMillions > maxBound) {
        maxBound = upper.valueInMillions;
        maxHasPlus = upper.hasPlus;
      } else if (upper.valueInMillions === maxBound && upper.hasPlus) {
        maxHasPlus = true;
      }
    }
  });

  if (minBound === null || maxBound === null) {
    return designers[0].projectBudget;
  }

  return `${formatMillionAmount(minBound)} – ${formatMillionAmount(
    maxBound,
    maxHasPlus
  )}`;
}

function formatBudgetInputValue(rawValue: string): string {
  const trimmed = rawValue.trim();
  if (!trimmed) return rawValue;

  if (/^[0-9.]+$/.test(trimmed)) {
    const digitsOnly = trimmed.replace(/\./g, '');
    if (!digitsOnly) return '';
    return digitsOnly.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  return rawValue;
}

function isValidBudgetValue(rawValue: string): boolean {
  const trimmed = rawValue.trim();
  if (!trimmed) return false;
  if (
    BUDGET_PRESETS.some(
      (preset) => preset.toLowerCase() === trimmed.toLowerCase()
    )
  ) {
    return true;
  }
  const normalizedDigits = trimmed.replace(/\./g, '');
  if (/^\d+$/.test(normalizedDigits)) {
    return Number(normalizedDigits) > 0;
  }
  const rangePattern =
    /^\d+(?:[.,]\d+)?\s*(?:jt|juta|m|miliar|rb|ribu)?\+?(?:\s*[-–]\s*\d+(?:[.,]\d+)?\s*(?:jt|juta|m|miliar|rb|ribu)?\+?)?$/i;
  if (!rangePattern.test(trimmed)) return false;
  const firstNumMatch = trimmed.match(/\d+(?:[.,]\d+)?/);
  if (!firstNumMatch) return false;
  const numeric = Number(firstNumMatch[0].replace(',', '.'));
  return Number.isFinite(numeric) && numeric > 0;
}

function getBriefWhatsAppDraft(
  designers: Designer[],
  formData: BriefFormState
) {
  const allFacilities = [...formData.facilities, ...formData.customFacilities];
  return buildProjectWhatsAppDraft({
    fullName: formData.fullName,
    phoneDisplay: formData.phone.trim(),
    email: formData.email,
    propertyType: formData.propertyType,
    projectLocation: formData.city,
    landArea: formData.landArea.trim() ? `${formData.landArea.trim()} m²` : '',
    buildingArea: formData.buildingArea.trim()
      ? `${formData.buildingArea.trim()} m²`
      : '',
    roomsOrFacilities: allFacilities,
    budgetRange: formData.budget.trim(),
    notes: formData.notes,
    referenceLinks: getFilledReferenceLinks(formData.referenceLinks),
    consideredMethod: formData.consultationMethod,
    meetingCity:
      formData.consultationMethod === 'Tatap muka di studio'
        ? formData.meetingCity
        : '',
    preferredSchedule: formatSchedulePreference(
      formData.preferredDate,
      formData.preferredTime
    ),
    designers,
  });
}

export default function DesignerCompareModal({
  isOpen,
  designers,
  totalDesignerCount,
  styleLabelByDesignerId,
  onClose,
  onRemoveDesigner,
  onResetSelections,
  onOpenPortfolio,
  onHelpMeChoose,
  initialView = 'compare',
  briefBackLabel = 'Kembali ke Bandingkan',
  onBriefBack,
}: DesignerCompareModalProps) {
  const overlayKey = initialView === 'brief' ? 'brief-single' : 'compare';

  return (
    <AnimatePresence>
      {isOpen && (
        <DesignerCompareOverlay
          key={overlayKey}
          designers={designers}
          totalDesignerCount={totalDesignerCount}
          styleLabelByDesignerId={styleLabelByDesignerId}
          onClose={onClose}
          onRemoveDesigner={onRemoveDesigner}
          onResetSelections={onResetSelections}
          onOpenPortfolio={onOpenPortfolio}
          onHelpMeChoose={onHelpMeChoose}
          initialView={initialView}
          briefBackLabel={briefBackLabel}
          onBriefBack={onBriefBack}
        />
      )}
    </AnimatePresence>
  );
}

function DesignerCompareOverlay({
  designers,
  totalDesignerCount,
  styleLabelByDesignerId,
  onClose,
  onRemoveDesigner,
  onResetSelections,
  onOpenPortfolio,
  onHelpMeChoose,
  initialView = 'compare',
  briefBackLabel = 'Kembali ke Bandingkan',
  onBriefBack,
}: Omit<DesignerCompareModalProps, 'isOpen'>) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const nextLinkIdRef = useRef(2);
  const [view, setView] = useState<'compare' | 'brief' | 'summary'>(
    initialView
  );
  const [customFacilityInput, setCustomFacilityInput] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const [errors, setErrors] = useState<BriefFormErrors>({});
  const [formData, setFormData] = useState<BriefFormState>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    propertyType: BRIEF_PROPERTY_TYPES[0],
    budget: '',
    landArea: '',
    buildingArea: '',
    facilities: [],
    customFacilities: [],
    notes: '',
    referenceLinks: createInitialReferenceLinks(),
    consultationMethod: 'Belum menentukan',
    meetingCity: '',
    preferredDate: '',
    preferredTime: '',
  });

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new Event(SCROLL_LOCK_EVENT));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(new Event(SCROLL_UNLOCK_EVENT));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const scrollToTop = () => {
    overlayRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoToBrief = () => {
    setErrors({});
    setCopyStatus('idle');
    setView('brief');
    scrollToTop();
  };

  const handleBackToCompare = () => {
    setErrors({});
    setCopyStatus('idle');
    setView('compare');
    scrollToTop();
  };

  const handleCopyDraft = async (text: string) => {
    const ok = await copyTextToClipboard(text);
    setCopyStatus(ok ? 'copied' : 'error');
  };

  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();

    designers.forEach((designer) => {
      const category =
        styleLabelByDesignerId[designer.id] ?? designer.styleCategory;
      counts.set(category, (counts.get(category) ?? 0) + 1);
    });

    const ordered: { category: string; count: number }[] = [];
    ORDERED_STYLE_CATEGORIES.forEach((category) => {
      const count = counts.get(category);
      if (count) {
        ordered.push({ category, count });
        counts.delete(category);
      }
    });
    counts.forEach((count, category) => {
      ordered.push({ category, count });
    });

    return ordered;
  }, [designers, styleLabelByDesignerId]);

  const projectBudgetRange = useMemo(
    () => getProjectBudgetRange(designers),
    [designers]
  );

  const onlineConsultationSummary = useMemo(
    () => getConsultationSummaryRange(designers, 'online'),
    [designers]
  );

  const inStudioConsultationSummary = useMemo(
    () => getConsultationSummaryRange(designers, 'inStudio'),
    [designers]
  );

  const briefDraft = useMemo(
    () => getBriefWhatsAppDraft(designers, formData),
    [designers, formData]
  );

  const togglePresetFacility = (facility: string) => {
    setFormData((prev) => {
      const exists = prev.facilities.includes(facility);
      return {
        ...prev,
        facilities: exists
          ? prev.facilities.filter((item) => item !== facility)
          : [...prev.facilities, facility],
      };
    });
  };

  const handleAddCustomFacility = () => {
    const trimmed = customFacilityInput.trim();
    if (!trimmed) return;

    const normalized = trimmed.toLowerCase();
    const matchedPreset = FACILITY_PRESETS.find(
      (preset) => preset.toLowerCase() === normalized
    );

    if (matchedPreset) {
      setFormData((prev) => ({
        ...prev,
        facilities: prev.facilities.includes(matchedPreset)
          ? prev.facilities
          : [...prev.facilities, matchedPreset],
      }));
      setCustomFacilityInput('');
      return;
    }

    setFormData((prev) => {
      const alreadyAdded = prev.customFacilities.some(
        (item) => item.toLowerCase() === normalized
      );
      if (alreadyAdded) return prev;
      return {
        ...prev,
        customFacilities: [...prev.customFacilities, trimmed],
      };
    });
    setCustomFacilityInput('');
  };

  const handleRemoveCustomFacility = (facilityToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      customFacilities: prev.customFacilities.filter(
        (item) => item !== facilityToRemove
      ),
    }));
  };

  const handleCustomFacilityKeyDown = (
    e: ReactKeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustomFacility();
    }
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
          [id]: VALIDATION_MESSAGES.url,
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
    const newId = `brief-link-${nextLinkIdRef.current++}`;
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

  const handleSubmitBrief = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: BriefFormErrors = {};
    const nameError = validateName(formData.fullName);
    if (nameError) nextErrors.fullName = nameError;

    const phoneError = validatePhone(formData.phone);
    if (phoneError) nextErrors.phone = phoneError;

    const emailError = validateEmail(formData.email);
    if (emailError) nextErrors.email = emailError;

    if (!formData.city.trim()) {
      nextErrors.city = 'Lokasi proyek atau kota wajib diisi.';
    }

    if (!formData.budget.trim()) {
      nextErrors.budget = 'Estimasi anggaran proyek wajib diisi.';
    } else if (!isValidBudgetValue(formData.budget)) {
      nextErrors.budget =
        'Masukkan nominal anggaran yang valid (lebih dari 0) atau pilih preset.';
    }

    const landAreaError = validatePositiveDigits(formData.landArea, {
      required: true,
      label: 'Luas tanah',
    });
    if (landAreaError) nextErrors.landArea = landAreaError;

    const buildingAreaError = validatePositiveDigits(formData.buildingArea, {
      required: true,
      label: 'Luas bangunan',
    });
    if (buildingAreaError) nextErrors.buildingArea = buildingAreaError;

    const linkErrors: Record<string, string> = {};
    formData.referenceLinks.forEach((item) => {
      if (!isValidHttpUrl(item.value)) {
        linkErrors[item.id] = VALIDATION_MESSAGES.url;
      }
    });
    if (Object.keys(linkErrors).length > 0) {
      nextErrors.referenceLinks = linkErrors;
    }

    const hasDate = Boolean(formData.preferredDate.trim());
    const hasTime = Boolean(formData.preferredTime.trim());

    if (hasDate && isPastConsultationDate(formData.preferredDate)) {
      nextErrors.preferredDate = CONSULTATION_PAST_DATE_ERROR;
    } else if (!hasDate && hasTime) {
      nextErrors.preferredDate = VALIDATION_MESSAGES.preferredDateWithTime;
    }

    if (hasTime && !isValidConsultationTime(formData.preferredTime)) {
      nextErrors.preferredTime = CONSULTATION_TIME_ERROR;
    } else if (hasDate && !hasTime) {
      nextErrors.preferredTime = VALIDATION_MESSAGES.preferredTimeWithDate;
    }

    if (
      formData.consultationMethod === 'Tatap muka di studio' &&
      !formData.meetingCity.trim()
    ) {
      nextErrors.meetingCity = VALIDATION_MESSAGES.meetingCity;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const fieldOrder: { key: keyof BriefFormErrors; elementId: string }[] = [
        { key: 'fullName', elementId: 'brief-full-name' },
        { key: 'phone', elementId: 'brief-phone' },
        { key: 'email', elementId: 'brief-email' },
        { key: 'city', elementId: 'brief-city' },
        { key: 'budget', elementId: 'brief-budget' },
        { key: 'landArea', elementId: 'brief-land-area' },
        { key: 'buildingArea', elementId: 'brief-building-area' },
        { key: 'referenceLinks', elementId: '' },
        { key: 'meetingCity', elementId: 'brief-meeting-city' },
        { key: 'preferredDate', elementId: 'brief-preferred-date' },
        { key: 'preferredTime', elementId: 'brief-preferred-time' },
      ];
      const firstInvalid = fieldOrder.find((item) => nextErrors[item.key]);
      if (firstInvalid?.key === 'referenceLinks' && nextErrors.referenceLinks) {
        const firstLinkId = Object.keys(nextErrors.referenceLinks)[0];
        scrollAndFocusElement(`brief-reference-link-${firstLinkId}`);
        return;
      }
      if (firstInvalid) {
        scrollAndFocusElement(firstInvalid.elementId);
      }
      return;
    }

    setErrors({});
    setCopyStatus('idle');
    setView('summary');
    scrollToTop();
  };

  return (
    <motion.div
      ref={overlayRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22 }}
      role="dialog"
      aria-modal="true"
      aria-label={
        view === 'compare'
          ? 'Bandingkan Desainer Interior'
          : view === 'summary'
            ? 'Ringkasan Pengajuan'
            : 'Formulir Pengajuan Proyek'
      }
      data-lenis-prevent
      data-lenis-prevent-wheel
      data-lenis-prevent-touch
      className="fixed inset-0 z-[95] overflow-y-auto overscroll-contain bg-[#FAF8F5] text-[#1A1816]"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 md:px-10 md:pt-7"
      >
        {/* Top Utility Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={
              view === 'compare'
                ? onClose
                : view === 'summary'
                  ? handleGoToBrief
                  : (onBriefBack ?? handleBackToCompare)
            }
            className="inline-flex cursor-pointer items-center gap-2 font-sans text-xs font-medium text-[#1A1816] transition-colors hover:text-[#8C6244] focus-visible:outline-none focus-visible:underline sm:text-[13px]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>
              {view === 'compare'
                ? 'Kembali ke Daftar Desainer'
                : view === 'summary'
                  ? 'Kembali ke Formulir'
                  : briefBackLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={
              view === 'compare'
                ? 'Tutup halaman Bandingkan'
                : view === 'summary'
                  ? 'Tutup Ringkasan Pengajuan'
                  : 'Tutup Formulir Pengajuan Proyek'
            }
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Centered Editorial Title */}
        <div className="mt-4 border-b border-[#DFDBD4] pb-6 text-center">
          <h2 className="font-serif text-[32px] font-normal leading-tight tracking-[0.02em] text-[#1A1816] sm:text-[40px]">
            {view === 'compare'
              ? 'Bandingkan'
              : view === 'summary'
                ? 'Ringkasan Pengajuan'
                : 'Formulir Pengajuan Proyek'}
          </h2>
        </div>

        {view === 'compare' && designers.length === 0 ? (
          /* Empty State */
          <div className="mx-auto mt-10 max-w-lg border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-12 text-center sm:px-10">
            <p className="font-serif text-2xl text-[#1A1816]">
              Belum ada desainer yang dipilih.
            </p>
            <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#5C5752]">
              Pilih satu atau lebih desainer interior pada halaman Designers
              untuk membandingkan karakter ruang, estimasi proyek, dan
              mengajukan proyek sekaligus.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="inline-flex cursor-pointer items-center justify-center bg-[#1A1816] px-7 py-3 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
              >
                Pilih Desainer
              </button>
              {onHelpMeChoose && (
                <button
                  type="button"
                  onClick={onHelpMeChoose}
                  className="cursor-pointer font-sans text-xs font-medium text-[#1A1816] underline underline-offset-4 transition-colors hover:text-[#8C6244] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                >
                  Bantu saya memilih
                </button>
              )}
            </div>
          </div>
        ) : view === 'compare' ? (
          /* ================================================================
             VIEW 1: BANDINGKAN 2-COLUMN LAYOUT (~65% Left / ~35% Right)
          ================================================================ */
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:items-start lg:gap-8">
            {/* Left Column: Vertical Stack of Horizontal Designer Cards */}
            <div className="space-y-4">
              {designers.map((designer) => {
                const coverImage =
                  designer.portfolioProjects[0]?.imageUrl ??
                  designer.portfolioImages[0] ??
                  '';
                const styleLabel =
                  styleLabelByDesignerId[designer.id] ??
                  designer.styleCategory;

                return (
                  <article
                    key={designer.id}
                    className="flex flex-col border border-[#DFDBD4] bg-[#FFFFFF] sm:flex-row"
                  >
                    {/* Left Photo */}
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#F2EFEA] sm:aspect-auto sm:w-44 md:w-52">
                      <DesignerPortfolioImage
                        src={coverImage}
                        alt={`Karya ruang utama ${designer.name} · ${designer.studio}`}
                        sizes="(max-width: 640px) 100vw, 208px"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Right Info Area */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        {/* Header + Top-Right Remove Icon */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-serif text-[20px] font-bold leading-snug text-[#1A1816] sm:text-[22px]">
                              {designer.name}
                            </h3>
                            <p className="mt-0.5 font-sans text-[13.5px] text-[#5C5752]">
                              {designer.studio}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveDesigner(designer.id)}
                            aria-label={`Hapus ${designer.name} dari Bandingkan`}
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-[#5C5752] transition-colors hover:bg-[#F2EFEA] hover:text-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>

                        {/* 2-Column Specification Rows */}
                        <dl className="mt-4 space-y-2 border-t border-[#DFDBD4]/70 pt-3.5 font-sans text-[13px]">
                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">Aliran Gaya:</dt>
                            <dd className="font-medium text-[#1A1816]">
                              {styleLabel}
                            </dd>
                          </div>

                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">
                              Estimasi Total Proyek:
                            </dt>
                            <dd className="font-semibold text-[#1A1816] tabular-nums">
                              {designer.projectBudget}
                            </dd>
                          </div>

                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">
                              Estimasi Jasa Desain:
                            </dt>
                            <dd className="text-[#1A1816] tabular-nums">
                              {designer.designFee}
                            </dd>
                          </div>

                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">Tipe Ruang:</dt>
                            <dd className="text-[#1A1816]">
                              {designer.specialty}
                            </dd>
                          </div>

                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">
                              Online ·{' '}
                              {designer.consultation?.durationMinutes ?? 60}{' '}
                              menit:
                            </dt>
                            <dd className="font-medium text-[#1A1816] tabular-nums">
                              {getMethodPriceDisplay(
                                designer.consultation?.online
                              )}
                            </dd>
                          </div>

                          <div className="grid grid-cols-[140px_minmax(0,1fr)] items-baseline gap-x-4 sm:grid-cols-[190px_minmax(0,1fr)]">
                            <dt className="text-[#5C5752]">
                              Tatap muka di studio ·{' '}
                              {designer.consultation?.durationMinutes ?? 60}{' '}
                              menit:
                            </dt>
                            <dd className="font-medium text-[#1A1816] tabular-nums">
                              {getMethodPriceDisplay(
                                designer.consultation?.inStudio
                              )}
                            </dd>
                          </div>
                        </dl>
                      </div>

                      {/* Bottom Row: Outline Portfolio Button + Compact Style Tags */}
                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DFDBD4]/70 pt-3.5">
                        <button
                          type="button"
                          onClick={() => onOpenPortfolio(designer)}
                          className="shrink-0 cursor-pointer border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-2 font-sans text-xs font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                        >
                          Lihat Portofolio
                        </button>

                        {designer.styles.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#DFDBD4] bg-[#FAF8F5] px-2.5 py-1 font-sans text-[11px] text-[#5C5752]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Column: Sticky Summary & Consultation Flow Info */}
            <aside className="space-y-4 lg:sticky lg:top-6">
              {/* Box 1: Ringkasan Bandingkan */}
              <div className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1816]">
                  RINGKASAN BANDINGKAN
                </h3>

                {/* Breakdown by Selected Category */}
                <div className="mt-4 space-y-2 font-sans text-[13.5px]">
                  {categoryBreakdown.map(({ category, count }) => (
                    <div
                      key={category}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-[#5C5752]">{category}</span>
                      <span className="font-medium text-[#1A1816] tabular-nums">
                        {count}
                      </span>
                    </div>
                  ))}
                </div>

                <hr className="my-4 border-t border-[#DFDBD4]" />

                {/* Totals & Budget Span */}
                <div className="space-y-2.5 font-sans text-[13.5px]">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[#5C5752]">
                      Total Desainer Dipilih
                    </span>
                    <span className="text-right font-semibold text-[#1A1816] tabular-nums">
                      {designers.length} dari {totalDesignerCount} Desainer
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[#5C5752]">
                      Rentang Estimasi Proyek
                    </span>
                    <span className="text-right font-semibold text-[#1A1816] tabular-nums">
                      {projectBudgetRange}
                    </span>
                  </div>

                  <div className="border-t border-[#DFDBD4]/70 pt-2.5">
                    <p className="text-[11.5px] text-[#7A746C]">
                      Tarif per sesi • 60 menit
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[#5C5752]">
                          Online · 60 menit
                        </span>
                        <span className="text-right font-medium text-[#1A1816] tabular-nums">
                          {onlineConsultationSummary.rangeText ??
                            CONSULTATION_PRICE_PENDING_TEXT}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-[#5C5752]">
                          Tatap muka di studio · 60 menit
                        </span>
                        <span className="text-right font-medium text-[#1A1816] tabular-nums">
                          {inStudioConsultationSummary.rangeText ??
                            CONSULTATION_PRICE_PENDING_TEXT}
                        </span>
                      </div>
                    </div>
                    {(onlineConsultationSummary.label ||
                      inStudioConsultationSummary.label) && (
                      <p className="mt-1.5 text-[11px] text-[#7A746C]">
                        {onlineConsultationSummary.label ??
                          inStudioConsultationSummary.label}
                      </p>
                    )}
                    {(onlineConsultationSummary.hasPendingConfirmation ||
                      inStudioConsultationSummary.hasPendingConfirmation) && (
                      <p className="mt-1 text-[11px] text-[#7A746C]">
                        {onlineConsultationSummary.note ??
                          inStudioConsultationSummary.note}
                      </p>
                    )}
                  </div>
                </div>

                {/* Full-Width Primary CTA Opening Formulir Pengajuan Brief */}
                <button
                  type="button"
                  onClick={handleGoToBrief}
                  className="mt-5 flex w-full cursor-pointer items-center justify-center bg-[#1A1816] px-5 py-3.5 font-sans text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                >
                  AJUKAN PROYEK
                </button>

                <p className="mt-3 font-sans text-[12px] leading-relaxed text-[#5C5752]">
                  Anda bisa memilih satu atau beberapa desainer setelah
                  berdiskusi dengan tim kami. Kandidat yang dibandingkan belum
                  dipesan, dan Anda tetap bisa menghapus kandidat sebelum
                  mengirim.
                </p>

                {/* Secondary Action Links */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFDBD4]/70 pt-3.5 font-sans text-[12.5px]">
                  <button
                    type="button"
                    onClick={onClose}
                    className="cursor-pointer font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#8C6244] hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    Tambah Desainer Lain
                  </button>

                  {onHelpMeChoose && (
                    <button
                      type="button"
                      onClick={onHelpMeChoose}
                      className="cursor-pointer font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#8C6244] hover:underline focus-visible:outline-none focus-visible:underline"
                    >
                      Bantu saya memilih
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={onResetSelections}
                    className="cursor-pointer text-[#5C5752] underline-offset-4 transition-colors hover:text-[#1A1816] hover:underline focus-visible:outline-none focus-visible:underline"
                  >
                    Atur Ulang Pilihan
                  </button>
                </div>
              </div>

              {/* Box 2: Alur Konsultasi Archterior */}
              <div className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
                <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1816]">
                  ALUR KONSULTASI ARCHTERIOR
                </h3>

                <ul className="mt-3.5 space-y-2.5 font-sans text-[12.5px] leading-relaxed text-[#5C5752]">
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6244]"
                    />
                    <span>
                      Daftar seluruh desainer pilihan dikirim sekaligus dalam
                      satu pesan WhatsApp terstruktur.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6244]"
                    />
                    <span>
                      Tim Archterior membantu menyaring ketersediaan jadwal dan
                      kesesuaian anggaran proyek Anda.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C6244]"
                    />
                    <span>
                      Anda bebas berdiskusi dengan beberapa desainer lintas gaya
                      sebelum mengambil keputusan.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        ) : view === 'summary' ? (
          /* ================================================================
             VIEW 3: RINGKASAN PENGAJUAN & PRATINJAU WHATSAPP
          ================================================================ */
          <div className="mx-auto mt-8 max-w-3xl space-y-6">
            <SubmissionPricingSummary
              designers={designers}
              consideredMethod={formData.consultationMethod}
              budgetText={formData.budget}
              onRemoveDesigner={onRemoveDesigner}
              variant="bordered"
              title="Kandidat & Estimasi Konsultasi"
            />

            <section className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
              <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1816]">
                Rincian Proyek
              </h3>
              <dl className="mt-4 divide-y divide-[#DFDBD4]/70 font-sans text-[13.5px]">
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Nama Lengkap</dt>
                  <dd className="font-medium text-[#1A1816]">
                    {formData.fullName.trim()}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Nomor Telepon</dt>
                  <dd className="font-medium text-[#1A1816] tabular-nums">
                    {formData.phone.trim()}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Email</dt>
                  <dd className="font-medium text-[#1A1816]">
                    {formData.email.trim()}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Lokasi &amp; Properti</dt>
                  <dd className="font-medium text-[#1A1816]">
                    {formData.city.trim()} · {formData.propertyType}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Anggaran Proyek</dt>
                  <dd className="font-medium text-[#1A1816] tabular-nums">
                    {formData.budget.trim()}
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Luas Tanah / Bangunan</dt>
                  <dd className="font-medium text-[#1A1816] tabular-nums">
                    {formData.landArea.trim()} m² /{' '}
                    {formData.buildingArea.trim()} m²
                  </dd>
                </div>
                <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                  <dt className="text-[#5C5752]">Metode Konsultasi</dt>
                  <dd className="font-medium text-[#1A1816]">
                    {formData.consultationMethod}
                    {formData.consultationMethod === 'Tatap muka di studio' &&
                    formData.meetingCity.trim()
                      ? ` · ${formData.meetingCity.trim()}`
                      : ''}
                  </dd>
                </div>
                {formatSchedulePreference(
                  formData.preferredDate,
                  formData.preferredTime
                ) && (
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-[#5C5752]">Preferensi Jadwal</dt>
                    <dd className="font-medium text-[#1A1816] tabular-nums">
                      {formatSchedulePreference(
                        formData.preferredDate,
                        formData.preferredTime
                      )}
                    </dd>
                  </div>
                )}
                {getFilledReferenceLinks(formData.referenceLinks).length >
                  0 && (
                  <div className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-4">
                    <dt className="text-[#5C5752]">Link Referensi</dt>
                    <dd className="min-w-0 font-medium text-[#1A1816]">
                      <ol className="space-y-1.5">
                        {getFilledReferenceLinks(formData.referenceLinks).map(
                          (link, idx) => (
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
                                className="break-all underline decoration-[#1A1816]/30 underline-offset-2 transition-colors hover:text-[#8C6244] hover:decoration-[#8C6244]"
                              >
                                {link}
                              </a>
                            </li>
                          )
                        )}
                      </ol>
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            <section className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
              <p className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1816]">
                Pratinjau Pesan WhatsApp
              </p>
              <p className="mt-1.5 font-sans text-[12.5px] leading-relaxed text-[#5C5752]">
                Membuka tautan WhatsApp hanya menyiapkan draf pesan. Pesan belum
                terkirim dan jadwal belum terkunci sampai Anda mengirimkannya
                dan dikonfirmasi oleh tim Archterior.
              </p>
              <pre className="mt-3 max-h-64 overflow-y-auto whitespace-pre-wrap break-words border border-[#DFDBD4]/70 bg-[#FAF8F5] p-4 font-sans text-[12.5px] leading-relaxed text-[#1A1816]">
                {briefDraft.message}
              </pre>
            </section>

            <div className="space-y-3 border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
              <a
                href={briefDraft.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#1A1816] px-6 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Lanjut ke WhatsApp</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => handleCopyDraft(briefDraft.message)}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-3 font-sans text-[13px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                >
                  <Copy className="h-4 w-4" />
                  <span>Salin rincian</span>
                </button>

                <button
                  type="button"
                  onClick={handleGoToBrief}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 border border-[#DFDBD4] bg-[#FFFFFF] px-5 py-3 font-sans text-[13px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali ke Formulir</span>
                </button>
              </div>

              {copyStatus === 'copied' && (
                <p className="text-center font-sans text-xs font-medium text-[#1A1816]">
                  Rincian berhasil disalin ke clipboard.
                </p>
              )}
              {copyStatus === 'error' && (
                <p className="text-center font-sans text-xs text-red-600">
                  Gagal menyalin otomatis. Silakan blok dan salin teks dari
                  pratinjau di atas.
                </p>
              )}

              <p className="pt-1 text-center font-sans text-[12.5px] text-[#5C5752]">
                Jika tautan tidak terbuka otomatis,{' '}
                <a
                  href={briefDraft.plainChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1A1816] underline underline-offset-4 hover:text-[#8C6244]"
                >
                  buka chat WhatsApp biasa
                </a>{' '}
                lalu tempel rincian yang telah disalin.
              </p>
            </div>
          </div>
        ) : (
          /* ================================================================
             VIEW 2: FORMULIR PENGAJUAN BRIEF (KONSEP SPESIFIKASI PROPERTI)
          ================================================================ */
          <div className="mx-auto mt-8 max-w-3xl space-y-6">
            {/* Bagian Atas: Ringkasan Kandidat & Tarif */}
            <SubmissionPricingSummary
              designers={designers}
              consideredMethod={formData.consultationMethod}
              budgetText={formData.budget}
              onRemoveDesigner={onRemoveDesigner}
              variant="bordered"
              title="Ringkasan Pengajuan"
            />

            {/* Brief Submission Form */}
            <form
              onSubmit={handleSubmitBrief}
              noValidate
              className="space-y-6"
            >
              {/* Bagian 1: Informasi Pemohon & Proyek */}
              <section className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
                <h3 className="font-serif text-[22px] leading-snug text-[#1A1816]">
                  Informasi Pemohon &amp; Proyek
                </h3>

                <div className="mt-5 space-y-5 font-sans">
                  {/* Nama Lengkap */}
                  <div>
                    <label
                      htmlFor="brief-full-name"
                      className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                    >
                      Nama Lengkap <span className="text-[#8C6244]">*</span>
                    </label>
                    <input
                      id="brief-full-name"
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
                      placeholder="Contoh: Hendra Wijaya"
                      className={`mt-1.5 w-full border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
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

                  {/* Nomor Telepon / WhatsApp & Email Klien (2 Kolom di Desktop) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-phone"
                        className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                      >
                        Nomor Telepon / WhatsApp{' '}
                        <span className="text-[#8C6244]">*</span>
                      </label>
                      <input
                        id="brief-phone"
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
                        placeholder="Contoh: 081234567890"
                        className={`mt-1.5 w-full border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
                          errors.phone
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="brief-email"
                        className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                      >
                        Email Klien <span className="text-[#8C6244]">*</span>
                      </label>
                      <input
                        id="brief-email"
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
                        placeholder="Contoh: nama@email.com"
                        className={`mt-1.5 w-full border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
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

                  {/* Lokasi Proyek / Kota */}
                  <div>
                    <label
                      htmlFor="brief-city"
                      className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                    >
                      Lokasi Proyek / Kota{' '}
                      <span className="text-[#8C6244]">*</span>
                    </label>
                    <input
                      id="brief-city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFormData((prev) => ({ ...prev, city: value }));
                        if (errors.city && value.trim()) {
                          setErrors((prev) => ({ ...prev, city: undefined }));
                        }
                      }}
                      onBlur={(e) => {
                        if (!e.target.value.trim()) {
                          setErrors((prev) => ({
                            ...prev,
                            city: 'Lokasi proyek atau kota wajib diisi.',
                          }));
                        }
                      }}
                      aria-invalid={Boolean(errors.city)}
                      placeholder="Surakarta, Jawa Tengah"
                      className={`mt-1.5 w-full border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
                        errors.city
                          ? 'border-red-500'
                          : 'border-[#DFDBD4] focus:border-[#1A1816]'
                      }`}
                    />
                    {errors.city && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* Tipe Properti */}
                  <div>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]">
                      Tipe Properti
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Tipe Properti"
                      className="mt-2 flex flex-wrap gap-2"
                    >
                      {BRIEF_PROPERTY_TYPES.map((type) => {
                        const isSelected = formData.propertyType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                propertyType: type,
                              }))
                            }
                            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isSelected
                                ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                : 'border-[#DFDBD4] bg-[#FAF8F5] text-[#1A1816] hover:border-[#8C6244]'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>

              {/* Bagian 2: Spesifikasi Properti & Budget */}
              <section className="border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
                <h3 className="font-serif text-[22px] leading-snug text-[#1A1816]">
                  Spesifikasi Properti &amp; Anggaran
                </h3>

                <div className="mt-5 space-y-5 font-sans">
                  {/* Estimasi Anggaran Proyek */}
                  <div>
                    <label
                      htmlFor="brief-budget"
                      className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                    >
                      Estimasi Anggaran Proyek{' '}
                      <span className="text-[#8C6244]">*</span>
                    </label>
                    <div
                      className={`mt-1.5 flex items-stretch border bg-[#FAF8F5] focus-within:bg-[#FFFFFF] ${
                        errors.budget
                          ? 'border-red-500'
                          : 'border-[#DFDBD4] focus-within:border-[#1A1816]'
                      }`}
                    >
                      <span className="flex shrink-0 items-center border-r border-[#DFDBD4] bg-[#F2EFEA] px-3.5 text-[14px] font-medium text-[#5C5752]">
                        Rp
                      </span>
                      <input
                        id="brief-budget"
                        type="text"
                        required
                        value={formData.budget}
                        onChange={(e) => {
                          const formatted = formatBudgetInputValue(
                            e.target.value
                          );
                          setFormData((prev) => ({
                            ...prev,
                            budget: formatted,
                          }));
                          if (errors.budget && isValidBudgetValue(formatted)) {
                            setErrors((prev) => ({
                              ...prev,
                              budget: undefined,
                            }));
                          }
                        }}
                        onBlur={(e) => {
                          const val = e.target.value;
                          if (!val.trim()) {
                            setErrors((prev) => ({
                              ...prev,
                              budget: 'Estimasi anggaran proyek wajib diisi.',
                            }));
                          } else if (!isValidBudgetValue(val)) {
                            setErrors((prev) => ({
                              ...prev,
                              budget:
                                'Masukkan nominal anggaran yang valid (lebih dari 0) atau pilih preset.',
                            }));
                          }
                        }}
                        aria-invalid={Boolean(errors.budget)}
                        placeholder="850.000.000 atau 750 Jt - 1,2 M"
                        className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:outline-none"
                      />
                    </div>
                    {errors.budget && (
                      <p className="mt-1.5 text-[12px] text-red-600">
                        {errors.budget}
                      </p>
                    )}

                    {/* Quick Budget Presets */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <span className="text-[11.5px] text-[#5C5752]">
                        Preset cepat:
                      </span>
                      {BUDGET_PRESETS.map((preset) => {
                        const isActive = formData.budget.trim() === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                budget: preset,
                              }));
                              if (errors.budget) {
                                setErrors((prev) => ({
                                  ...prev,
                                  budget: undefined,
                                }));
                              }
                            }}
                            className={`cursor-pointer rounded-full border px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isActive
                                ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                : 'border-[#DFDBD4] bg-[#FAF8F5] text-[#5C5752] hover:border-[#1A1816] hover:text-[#1A1816]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Luas Tanah & Luas Bangunan (2 Kolom di Desktop) */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brief-land-area"
                        className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                      >
                        Luas Tanah <span className="text-[#8C6244]">*</span>
                      </label>
                      <div
                        className={`mt-1.5 flex items-stretch border bg-[#FAF8F5] focus-within:bg-[#FFFFFF] ${
                          errors.landArea
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus-within:border-[#1A1816]'
                        }`}
                      >
                        <input
                          id="brief-land-area"
                          type="text"
                          inputMode="numeric"
                          required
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
                                  required: true,
                                  label: 'Luas tanah',
                                }),
                              }));
                            }
                          }}
                          onBlur={(e) =>
                            setErrors((prev) => ({
                              ...prev,
                              landArea: validatePositiveDigits(e.target.value, {
                                required: true,
                                label: 'Luas tanah',
                              }),
                            }))
                          }
                          aria-invalid={Boolean(errors.landArea)}
                          placeholder="200"
                          className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:outline-none"
                        />
                        <span className="flex shrink-0 items-center border-l border-[#DFDBD4] bg-[#F2EFEA] px-3.5 text-[13.5px] font-medium text-[#5C5752]">
                          m²
                        </span>
                      </div>
                      {errors.landArea && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.landArea}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="brief-building-area"
                        className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                      >
                        Luas Bangunan <span className="text-[#8C6244]">*</span>
                      </label>
                      <div
                        className={`mt-1.5 flex items-stretch border bg-[#FAF8F5] focus-within:bg-[#FFFFFF] ${
                          errors.buildingArea
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus-within:border-[#1A1816]'
                        }`}
                      >
                        <input
                          id="brief-building-area"
                          type="text"
                          inputMode="numeric"
                          required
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
                                  'Luas bangunan hanya boleh berisi angka dan harus lebih besar dari 0.',
                              }));
                            } else if (errors.buildingArea) {
                              setErrors((prev) => ({
                                ...prev,
                                buildingArea: validatePositiveDigits(
                                  sanitized,
                                  {
                                    required: true,
                                    label: 'Luas bangunan',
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
                                  label: 'Luas bangunan',
                                }
                              ),
                            }))
                          }
                          aria-invalid={Boolean(errors.buildingArea)}
                          placeholder="180"
                          className="min-w-0 flex-1 bg-transparent px-3.5 py-2.5 text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#5C5752]/60 focus:outline-none"
                        />
                        <span className="flex shrink-0 items-center border-l border-[#DFDBD4] bg-[#F2EFEA] px-3.5 text-[13.5px] font-medium text-[#5C5752]">
                          m²
                        </span>
                      </div>
                      {errors.buildingArea && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.buildingArea}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Fasilitas yang Diinginkan */}
                  <div>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]">
                      Fasilitas yang Diinginkan
                    </span>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {FACILITY_PRESETS.map((facility) => {
                        const isSelected =
                          formData.facilities.includes(facility);
                        return (
                          <button
                            key={facility}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => togglePresetFacility(facility)}
                            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isSelected
                                ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                : 'border-[#DFDBD4] bg-[#FAF8F5] text-[#1A1816] hover:border-[#8C6244]'
                            }`}
                          >
                            {isSelected && (
                              <Check className="h-3.5 w-3.5 shrink-0" />
                            )}
                            <span>{facility}</span>
                          </button>
                        );
                      })}

                      {/* Custom Added Facilities */}
                      {formData.customFacilities.map((customFacility) => (
                        <span
                          key={customFacility}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#8C6244] bg-[#1A1816] py-1.5 pl-3.5 pr-2 text-[12.5px] font-medium text-[#FFFFFF]"
                        >
                          <span>{customFacility}</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleRemoveCustomFacility(customFacility)
                            }
                            aria-label={`Hapus fasilitas ${customFacility}`}
                            className="flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-[#FAF8F5]/80 transition-colors hover:bg-white/15 hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>

                    {/* Input Tambah Fasilitas Custom */}
                    <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        aria-label="Tambah fasilitas lain"
                        value={customFacilityInput}
                        onChange={(e) => setCustomFacilityInput(e.target.value)}
                        onKeyDown={handleCustomFacilityKeyDown}
                        placeholder="Tambah fasilitas lain... (misal: Home Theater, Lift Pribadi)"
                        className="min-w-0 flex-1 border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2 text-[13.5px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddCustomFacility}
                        className="inline-flex shrink-0 cursor-pointer items-center justify-center border border-[#DFDBD4] bg-[#FFFFFF] px-4 py-2 text-[13px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                      >
                        <span>+ Tambah</span>
                      </button>
                    </div>
                  </div>

                  {/* Catatan Khusus Proyek */}
                  <div>
                    <label
                      htmlFor="brief-notes"
                      className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                    >
                      Catatan Khusus Proyek{' '}
                      <span className="font-normal normal-case tracking-normal text-[#5C5752]">
                        (Opsional)
                      </span>
                    </label>
                    <textarea
                      id="brief-notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          notes: e.target.value,
                        }))
                      }
                      placeholder="Tuliskan detail tambahan seperti jumlah kamar tidur, gaya material favorit, atau target waktu pengerjaan..."
                      className="mt-1.5 w-full resize-y border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  {/* Link Referensi, Denah, atau Foto Ruangan (Opsional) */}
                  <div id="brief-field-referenceLinks">
                    <label
                      htmlFor={`brief-reference-link-${formData.referenceLinks[0]?.id ?? 'brief-link-1'}`}
                      className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                    >
                      Link Referensi, Denah, atau Foto Ruangan{' '}
                      <span className="font-normal normal-case tracking-normal text-[#5C5752]">
                        (Opsional)
                      </span>
                    </label>

                    <div className="mt-2 space-y-2.5">
                      {formData.referenceLinks.map((item, index) => {
                        const linkError = errors.referenceLinks?.[item.id];
                        return (
                          <div key={item.id}>
                            <div className="flex items-center gap-2">
                              <input
                                id={`brief-reference-link-${item.id}`}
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
                                className={`min-w-0 flex-1 border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
                                  linkError
                                    ? 'border-red-500'
                                    : 'border-[#DFDBD4] focus:border-[#1A1816]'
                                }`}
                              />
                              {formData.referenceLinks.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveReferenceLink(item.id)
                                  }
                                  aria-label={`Hapus link referensi ${index + 1}`}
                                  className="flex h-[44px] w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#DFDBD4] bg-[#FAF8F5] text-[#5C5752] transition-colors hover:border-red-500/40 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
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
                      onClick={handleAddReferenceLink}
                      className="mt-2.5 inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#8C6244] hover:underline focus-visible:outline-none focus-visible:underline"
                    >
                      + Tambah Link Referensi
                    </button>
                  </div>

                  {/* Metode Konsultasi yang Dipertimbangkan */}
                  <div>
                    <span className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]">
                      Metode konsultasi yang Anda pertimbangkan
                    </span>
                    <div
                      role="radiogroup"
                      aria-label="Metode konsultasi yang Anda pertimbangkan"
                      className="mt-2 flex flex-wrap gap-2"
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
                              if (
                                method !== 'Tatap muka di studio' &&
                                errors.meetingCity
                              ) {
                                setErrors((prev) => ({
                                  ...prev,
                                  meetingCity: undefined,
                                }));
                              }
                            }}
                            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isSelected
                                ? 'border-[#1A1816] bg-[#1A1816] text-[#FFFFFF]'
                                : 'border-[#DFDBD4] bg-[#FAF8F5] text-[#1A1816] hover:border-[#8C6244]'
                            }`}
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {formData.consultationMethod === 'Tatap muka di studio' && (
                    <div>
                      <label
                        htmlFor="brief-meeting-city"
                        className="block text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]"
                      >
                        Kota pertemuan yang diinginkan{' '}
                        <span className="text-[#8C6244]">*</span>
                      </label>
                      <input
                        id="brief-meeting-city"
                        type="text"
                        value={formData.meetingCity}
                        onChange={(e) => {
                          const value = e.target.value;
                          setFormData((prev) => ({
                            ...prev,
                            meetingCity: value,
                          }));
                          if (errors.meetingCity && value.trim()) {
                            setErrors((prev) => ({
                              ...prev,
                              meetingCity: undefined,
                            }));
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
                        className={`mt-1.5 w-full border bg-[#FAF8F5] px-3.5 py-2.5 text-[14px] text-[#1A1816] placeholder:text-[#5C5752]/60 focus:bg-[#FFFFFF] focus:outline-none ${
                          errors.meetingCity
                            ? 'border-red-500'
                            : 'border-[#DFDBD4] focus:border-[#1A1816]'
                        }`}
                      />
                      {errors.meetingCity && (
                        <p className="mt-1.5 text-[12px] text-red-600">
                          {errors.meetingCity}
                        </p>
                      )}
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#5C5752]">
                        {MEETING_CITY_NOTE}
                      </p>
                    </div>
                  )}

                  {/* Preferensi Jadwal Konsultasi (Kalender Kustom & Slot Jam WIB) */}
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
                    variant="bordered"
                    dateError={errors.preferredDate}
                    dateTriggerId="brief-preferred-date"
                    timeError={errors.preferredTime}
                    timeTriggerId="brief-preferred-time"
                  />
                </div>
              </section>

              {/* Bagian Bawah: Aksi & Validasi */}
              <div className="space-y-3 border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6">
                {hasFormErrors(errors) && (
                  <p
                    role="alert"
                    className="text-[12px] font-medium text-red-600"
                  >
                    {VALIDATION_MESSAGES.submitSummary}
                  </p>
                )}
                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center bg-[#1A1816] px-6 py-4 font-sans text-[13px] font-medium uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                >
                  LIHAT RINGKASAN PENGAJUAN
                </button>

                <button
                  type="button"
                  onClick={onBriefBack ?? handleBackToCompare}
                  className="flex w-full cursor-pointer items-center justify-center border border-[#DFDBD4] bg-[#FFFFFF] px-6 py-3 font-sans text-[13px] font-medium text-[#1A1816] transition-colors hover:border-[#1A1816] hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                >
                  {briefBackLabel}
                </button>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
