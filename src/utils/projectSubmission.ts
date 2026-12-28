import {
  ARCHTERIOR_WA_NUMBER,
  CONSULTATION_DURATION_MINUTES,
} from '@/src/config/consultation';
import type {
  ConsultationMethod,
  Designer,
} from '@/src/data/designers';
import {
  getConsultationSummaryRange,
  getMethodPriceDisplay,
} from '@/src/utils/consultationPricing';

export const CONSIDERED_CONSULTATION_METHODS = [
  'Belum menentukan',
  'Online',
  'Tatap muka di studio',
] as const;

export type ConsideredConsultationMethod =
  (typeof CONSIDERED_CONSULTATION_METHODS)[number];

export const MEETING_CITY_NOTE =
  'Lokasi pertemuan menunggu persetujuan studio dan tidak termasuk survei atau kunjungan rumah.';

export const SUBMISSION_PAYMENT_NOTE =
  'Tim Archterior akan membahas kebutuhan dan anggaran Anda melalui WhatsApp. Pembayaran dilakukan setelah Anda menyetujui desainer, biaya, dan jadwal konsultasi.';

export const NO_CANDIDATE_TEXT =
  'Tim Archterior akan membantu Anda memilih desainer.';

export const UNAVAILABLE_METHOD_MESSAGE =
  'Seluruh kandidat desainer yang dipilih saat ini belum menyediakan metode konsultasi tersebut. Silakan ganti metode lain atau pilih Belum menentukan.';

interface ParsedBound {
  valueInMillions: number;
  hasPlus: boolean;
}

function parseSingleAmountInMillions(raw: string): ParsedBound | null {
  const cleaned = raw.trim();
  if (!cleaned) return null;

  const match = cleaned.match(/(\d+(?:[.,]\d+)?)\s*(jt|juta|m|miliar|rb|ribu)?(\+)?/i);
  if (!match) return null;

  const rawNum = match[1];
  const unit = (match[2] ?? '').toLowerCase();
  const hasPlus = match[3] === '+';

  let numeric: number;
  if (!unit && /^\d{1,3}(?:\.\d{3})+$/.test(rawNum)) {
    numeric = Number(rawNum.replace(/\./g, '')) / 1_000_000;
  } else {
    numeric = parseFloat(rawNum.replace(',', '.'));
  }

  if (!Number.isFinite(numeric) || numeric <= 0) return null;

  let valueInMillions = numeric;
  if (unit === 'm' || unit === 'miliar') {
    valueInMillions = numeric * 1000;
  } else if (unit === 'rb' || unit === 'ribu') {
    valueInMillions = numeric / 1000;
  } else if (!unit && numeric >= 1_000_000) {
    valueInMillions = numeric / 1_000_000;
  } else if (!unit && numeric >= 1000 && numeric < 1_000_000) {
    valueInMillions = numeric;
  }

  return { valueInMillions, hasPlus };
}

function getDesignerMinProjectBudgetInMillions(designer: Designer): number | null {
  const parts = designer.projectBudget.split(/–|-/);
  const lower = parts[0] ? parseSingleAmountInMillions(parts[0]) : null;
  return lower ? lower.valueInMillions : null;
}

function getUserBudgetUpperBoundInMillions(budgetText: string): number | null {
  const trimmed = budgetText.trim();
  if (!trimmed || trimmed.toLowerCase() === 'belum tahu') return null;

  const belowMatch = trimmed.match(/di bawah\s+rp?\s*(.+)/i);
  if (belowMatch) {
    const bound = parseSingleAmountInMillions(belowMatch[1]);
    return bound ? bound.valueInMillions : null;
  }

  const parts = trimmed.split(/–|-/);
  if (parts.length >= 2) {
    const upper = parseSingleAmountInMillions(parts[parts.length - 1]);
    if (!upper) return null;
    if (upper.hasPlus) return Number.POSITIVE_INFINITY;
    return upper.valueInMillions;
  }

  const single = parseSingleAmountInMillions(trimmed);
  if (!single) return null;
  if (single.hasPlus) return Number.POSITIVE_INFINITY;
  return single.valueInMillions;
}

export function getDesignersAboveBudget(
  budgetText: string,
  designers: readonly Designer[]
): Designer[] {
  if (!designers.length) return [];
  const userUpperBound = getUserBudgetUpperBoundInMillions(budgetText);
  if (userUpperBound === null || !Number.isFinite(userUpperBound)) return [];

  return designers.filter((designer) => {
    const designerMin = getDesignerMinProjectBudgetInMillions(designer);
    return designerMin !== null && userUpperBound < designerMin;
  });
}

export function toPricingMethod(
  method: ConsideredConsultationMethod
): ConsultationMethod | null {
  if (method === 'Online') return 'online';
  if (method === 'Tatap muka di studio') return 'inStudio';
  return null;
}

export function evaluateConsultationSelection(
  designers: readonly Designer[],
  consideredMethod: ConsideredConsultationMethod
) {
  const activeMethod = toPricingMethod(consideredMethod);
  const onlineSummary = getConsultationSummaryRange(designers, 'online');
  const inStudioSummary = getConsultationSummaryRange(designers, 'inStudio');

  const activeSummary =
    activeMethod === 'online'
      ? onlineSummary
      : activeMethod === 'inStudio'
        ? inStudioSummary
        : null;

  const allUnavailableForSelectedMethod =
    designers.length > 0 &&
    activeSummary !== null &&
    activeSummary.unavailableDesignerNames.length === designers.length;

  return {
    activeMethod,
    onlineSummary,
    inStudioSummary,
    activeSummary,
    allUnavailableForSelectedMethod,
  };
}

export interface ProjectWhatsAppDraftInput {
  fullName: string;
  phoneDisplay: string;
  email: string;
  domicileCity?: string;
  propertyType?: string;
  projectType?: string;
  projectLocation?: string;
  landArea?: string;
  buildingArea?: string;
  floors?: string;
  currentCondition?: string;
  roomsOrFacilities?: readonly string[];
  style?: string;
  budgetRange?: string;
  targetStart?: string;
  notes?: string;
  referenceLinks?: readonly string[];
  consideredMethod: ConsideredConsultationMethod;
  meetingCity?: string;
  preferredSchedule?: string;
  referralSources?: readonly string[];
  designers: readonly Designer[];
}

export interface ProjectWhatsAppDraftResult {
  message: string;
  whatsappUrl: string;
  plainChatUrl: string;
}

export function buildProjectWhatsAppDraft(
  input: ProjectWhatsAppDraftInput
): ProjectWhatsAppDraftResult {
  const pushIfPresent = (arr: string[], label: string, value?: string) => {
    const trimmed = value?.trim();
    if (trimmed) arr.push(`- ${label}: ${trimmed}`);
  };

  const sections: string[] = [];

  sections.push(
    [
      'Halo Tim Archterior,',
      'Saya ingin melanjutkan pengajuan proyek dan diskusi awal melalui WhatsApp dengan rincian berikut:',
    ].join('\n')
  );

  const applicantLines: string[] = [];
  pushIfPresent(applicantLines, 'Nama', input.fullName);
  pushIfPresent(applicantLines, 'WhatsApp / Telepon', input.phoneDisplay);
  pushIfPresent(applicantLines, 'Email', input.email);
  pushIfPresent(applicantLines, 'Kota domisili', input.domicileCity);
  if (applicantLines.length > 0) {
    sections.push(['DATA PEMOHON', ...applicantLines].join('\n'));
  }

  const projectLines: string[] = [];
  pushIfPresent(projectLines, 'Jenis properti', input.propertyType);
  pushIfPresent(projectLines, 'Jenis proyek', input.projectType);
  pushIfPresent(projectLines, 'Lokasi proyek', input.projectLocation);
  pushIfPresent(projectLines, 'Luas tanah', input.landArea);
  pushIfPresent(projectLines, 'Luas bangunan / area', input.buildingArea);
  pushIfPresent(projectLines, 'Jumlah lantai', input.floors);
  pushIfPresent(projectLines, 'Kondisi saat ini', input.currentCondition);
  if (input.roomsOrFacilities && input.roomsOrFacilities.length > 0) {
    projectLines.push(
      `- Ruangan & fasilitas: ${input.roomsOrFacilities.join(', ')}`
    );
  }
  pushIfPresent(projectLines, 'Gaya pilihan', input.style);
  pushIfPresent(projectLines, 'Kisaran anggaran', input.budgetRange);
  pushIfPresent(projectLines, 'Target mulai', input.targetStart);
  pushIfPresent(projectLines, 'Catatan kebutuhan', input.notes);

  const validLinks = (input.referenceLinks ?? [])
    .map((link) => link.trim())
    .filter((link) => link.length > 0);
  if (validLinks.length > 0) {
    projectLines.push('- Link referensi:');
    validLinks.forEach((link, idx) => {
      projectLines.push(`  ${idx + 1}. ${link}`);
    });
  }

  if (projectLines.length > 0) {
    sections.push(['DETAIL PROYEK', ...projectLines].join('\n'));
  }

  const consultationLines: string[] = [];
  pushIfPresent(
    consultationLines,
    'Metode konsultasi yang dipertimbangkan',
    input.consideredMethod
  );
  if (input.consideredMethod === 'Tatap muka di studio') {
    pushIfPresent(
      consultationLines,
      'Kota pertemuan yang diinginkan',
      input.meetingCity
    );
    consultationLines.push(
      '- Catatan lokasi: Menunggu persetujuan studio (tidak termasuk survei/kunjungan rumah)'
    );
  }
  pushIfPresent(
    consultationLines,
    'Preferensi jadwal',
    input.preferredSchedule
  );
  if (input.referralSources && input.referralSources.length > 0) {
    consultationLines.push(
      `- Sumber informasi: ${input.referralSources.join(', ')}`
    );
  }
  sections.push(['KONSULTASI', ...consultationLines].join('\n'));

  const candidateLines: string[] = [];

  if (input.designers.length === 0) {
    candidateLines.push(
      '- Belum memilih desainer (minta bantuan tim Archterior untuk memilih)'
    );
    sections.push(['KANDIDAT DESAINER', ...candidateLines].join('\n'));
  } else {
    input.designers.forEach((designer, idx) => {
      const duration =
        designer.consultation?.durationMinutes ?? CONSULTATION_DURATION_MINUTES;
      candidateLines.push(`${idx + 1}. ${designer.name} (${designer.studio})`);
      if (input.consideredMethod === 'Online') {
        candidateLines.push(
          `   - Online (${duration} menit): ${getMethodPriceDisplay(designer.consultation?.online)}`
        );
      } else if (input.consideredMethod === 'Tatap muka di studio') {
        candidateLines.push(
          `   - Tatap muka di studio (${duration} menit): ${getMethodPriceDisplay(designer.consultation?.inStudio)}`
        );
      } else {
        candidateLines.push(
          `   - Online (${duration} menit): ${getMethodPriceDisplay(designer.consultation?.online)}`
        );
        candidateLines.push(
          `   - Tatap muka di studio (${duration} menit): ${getMethodPriceDisplay(designer.consultation?.inStudio)}`
        );
      }
    });
    sections.push(
      [
        `Desainer yang saya pertimbangkan (tarif per sesi ${CONSULTATION_DURATION_MINUTES} menit):`,
        ...candidateLines,
      ].join('\n')
    );
  }

  sections.push(
    [
      'BIAYA PENGAJUAN',
      '- Pengajuan proyek dan diskusi awal: Gratis',
      '- Biaya yang perlu dibayar sekarang: Rp0',
    ].join('\n')
  );

  sections.push(
    'Mohon bantuan tim Archterior untuk meninjau kebutuhan proyek, ketersediaan jadwal, dan konfirmasi tarif. Terima kasih.'
  );

  const message = sections.join('\n\n');
  const plainChatUrl = `https://wa.me/${ARCHTERIOR_WA_NUMBER}`;
  const whatsappUrl = `${plainChatUrl}?text=${encodeURIComponent(message)}`;

  return { message, whatsappUrl, plainChatUrl };
}

export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframe contexts
    }
  }

  if (typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand('copy');
      textarea.remove();
      return copied;
    } catch {
      return false;
    }
  }

  return false;
}
