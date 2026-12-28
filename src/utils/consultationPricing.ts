import { IS_CONSULTATION_DEMO_MODE } from '@/src/config/consultation';
import type {
  ConsultationMethod,
  ConsultationMethodPricing,
  Designer,
} from '@/src/data/designers';

export const CONSULTATION_PRICE_PENDING_TEXT = 'Konfirmasi dengan tim';
export const CONSULTATION_PRICE_UNAVAILABLE_TEXT = 'Tidak tersedia';
export const CONSULTATION_SUMMARY_RANGE_LABEL =
  'Kisaran biaya per desainer untuk 1 sesi';
export const CONSULTATION_SUMMARY_SINGLE_LABEL =
  'Biaya per desainer untuk 1 sesi';
export const CONSULTATION_PARTIAL_CONFIRMATION_NOTE =
  'Sebagian tarif masih perlu dikonfirmasi.';

const IDR_NUMBER_FORMATTER = new Intl.NumberFormat('id-ID', {
  maximumFractionDigits: 0,
  minimumFractionDigits: 0,
});

export function formatIdr(amount: number): string {
  if (!Number.isFinite(amount)) {
    return CONSULTATION_PRICE_PENDING_TEXT;
  }
  return `Rp${IDR_NUMBER_FORMATTER.format(Math.round(amount))}`;
}

function isValidPositivePrice(priceIdr: number | null | undefined): priceIdr is number {
  return typeof priceIdr === 'number' && Number.isFinite(priceIdr) && priceIdr > 0;
}

export function getMethodPriceDisplay(
  slot: ConsultationMethodPricing | null | undefined,
  isDemoMode: boolean = IS_CONSULTATION_DEMO_MODE
): string {
  if (!slot) {
    return CONSULTATION_PRICE_PENDING_TEXT;
  }
  if (slot.status === 'unavailable') {
    return CONSULTATION_PRICE_UNAVAILABLE_TEXT;
  }
  if (slot.status === 'confirmed' && isValidPositivePrice(slot.priceIdr)) {
    return formatIdr(slot.priceIdr);
  }
  if (
    slot.status === 'simulation' &&
    isDemoMode === true &&
    isValidPositivePrice(slot.priceIdr)
  ) {
    return formatIdr(slot.priceIdr);
  }
  return CONSULTATION_PRICE_PENDING_TEXT;
}

export interface ConsultationDesignerPriceStatus {
  designerId: string;
  designerName: string;
  displayPrice: string;
  priceIdr: number | null;
  needsConfirmation: boolean;
  isUnavailable: boolean;
}

export interface ConsultationSummaryRange {
  method: ConsultationMethod;
  label: string | null;
  rangeText: string | null;
  minPriceIdr: number | null;
  maxPriceIdr: number | null;
  note: string | null;
  hasPendingConfirmation: boolean;
  pendingDesignerNames: string[];
  unavailableDesignerNames: string[];
  perDesigner: ConsultationDesignerPriceStatus[];
}

export function getConsultationSummaryRange(
  designers: readonly Designer[],
  method: ConsultationMethod,
  isDemoMode: boolean = IS_CONSULTATION_DEMO_MODE
): ConsultationSummaryRange {
  if (!designers || designers.length === 0) {
    return {
      method,
      label: null,
      rangeText: null,
      minPriceIdr: null,
      maxPriceIdr: null,
      note: null,
      hasPendingConfirmation: false,
      pendingDesignerNames: [],
      unavailableDesignerNames: [],
      perDesigner: [],
    };
  }

  const perDesigner: ConsultationDesignerPriceStatus[] = [];
  const pendingDesignerNames: string[] = [];
  const unavailableDesignerNames: string[] = [];
  const resolvedPrices: number[] = [];

  for (const designer of designers) {
    const slot = designer.consultation?.[method];
    const displayPrice = getMethodPriceDisplay(slot, isDemoMode);

    if (slot?.status === 'unavailable') {
      unavailableDesignerNames.push(designer.name);
      perDesigner.push({
        designerId: designer.id,
        designerName: designer.name,
        displayPrice,
        priceIdr: null,
        needsConfirmation: false,
        isUnavailable: true,
      });
      continue;
    }

    const hasResolvedPrice =
      slot !== undefined &&
      isValidPositivePrice(slot.priceIdr) &&
      (slot.status === 'confirmed' ||
        (slot.status === 'simulation' && isDemoMode === true));

    if (hasResolvedPrice && slot && isValidPositivePrice(slot.priceIdr)) {
      resolvedPrices.push(slot.priceIdr);
      perDesigner.push({
        designerId: designer.id,
        designerName: designer.name,
        displayPrice,
        priceIdr: slot.priceIdr,
        needsConfirmation: false,
        isUnavailable: false,
      });
    } else {
      pendingDesignerNames.push(designer.name);
      perDesigner.push({
        designerId: designer.id,
        designerName: designer.name,
        displayPrice: CONSULTATION_PRICE_PENDING_TEXT,
        priceIdr: null,
        needsConfirmation: true,
        isUnavailable: false,
      });
    }
  }

  const hasPendingConfirmation = pendingDesignerNames.length > 0;

  if (hasPendingConfirmation) {
    return {
      method,
      label: null,
      rangeText: null,
      minPriceIdr: null,
      maxPriceIdr: null,
      note: CONSULTATION_PARTIAL_CONFIRMATION_NOTE,
      hasPendingConfirmation: true,
      pendingDesignerNames,
      unavailableDesignerNames,
      perDesigner,
    };
  }

  if (resolvedPrices.length === 0) {
    return {
      method,
      label: null,
      rangeText: null,
      minPriceIdr: null,
      maxPriceIdr: null,
      note: null,
      hasPendingConfirmation: false,
      pendingDesignerNames,
      unavailableDesignerNames,
      perDesigner,
    };
  }

  const minPriceIdr = Math.min(...resolvedPrices);
  const maxPriceIdr = Math.max(...resolvedPrices);
  const isSingleValue = minPriceIdr === maxPriceIdr;

  return {
    method,
    label: isSingleValue
      ? CONSULTATION_SUMMARY_SINGLE_LABEL
      : CONSULTATION_SUMMARY_RANGE_LABEL,
    rangeText: isSingleValue
      ? formatIdr(minPriceIdr)
      : `${formatIdr(minPriceIdr)}–${formatIdr(maxPriceIdr)}`,
    minPriceIdr,
    maxPriceIdr,
    note: null,
    hasPendingConfirmation: false,
    pendingDesignerNames,
    unavailableDesignerNames,
    perDesigner,
  };
}
