export const EMAIL_REGEX =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export const VALIDATION_MESSAGES = {
  fullName:
    'Nama hanya boleh berisi huruf dan spasi (minimal 2 karakter).',
  phone:
    'Nomor telepon wajib diisi dan hanya boleh berisi angka (10-15 digit).',
  email:
    'Masukkan alamat email yang tepat dan valid (contoh: nama@domain.com).',
  url: 'Masukkan tautan URL yang valid, diawali https:// atau http://',
  minDetails:
    'Detail pengaduan atau saran wajib diisi (minimal 10 karakter).',
  positiveNumber:
    'Masukkan angka yang valid dan lebih besar dari 0.',
} as const;

export function sanitizeNameInput(value: string): string {
  return value.replace(/[^a-zA-Z\s]/g, '');
}

export function hasInvalidNameChars(value: string): boolean {
  return /[^a-zA-Z\s]/.test(value);
}

export function validateName(value: string): string | undefined {
  if (hasInvalidNameChars(value)) {
    return VALIDATION_MESSAGES.fullName;
  }
  const compact = value.replace(/\s/g, '');
  if (compact.length < 2) {
    return VALIDATION_MESSAGES.fullName;
  }
  return undefined;
}

export function sanitizeDigitsInput(
  value: string,
  maxLength?: number
): string {
  const digits = value.replace(/\D/g, '');
  return typeof maxLength === 'number' ? digits.slice(0, maxLength) : digits;
}

export function hasNonDigitChars(value: string): boolean {
  return /\D/.test(value);
}

export function validatePhone(value: string): string | undefined {
  const digits = sanitizeDigitsInput(value);
  if (digits.length < 10 || digits.length > 15) {
    return VALIDATION_MESSAGES.phone;
  }
  return undefined;
}

export function sanitizeEmailInput(value: string): string {
  return value.replace(/\s/g, '');
}

export function isValidEmailAddress(value: string): boolean {
  const cleaned = sanitizeEmailInput(value);
  if (!cleaned || !EMAIL_REGEX.test(cleaned)) {
    return false;
  }
  const parts = cleaned.split('@');
  if (parts.length !== 2) return false;
  const domain = parts[1];
  if (
    !domain ||
    domain.startsWith('.') ||
    domain.endsWith('.') ||
    domain.includes('..')
  ) {
    return false;
  }
  return true;
}

export function validateEmail(value: string): string | undefined {
  if (!isValidEmailAddress(value)) {
    return VALIDATION_MESSAGES.email;
  }
  return undefined;
}

export function isValidPositiveDigits(value: string): boolean {
  const digits = value.trim();
  if (!/^\d+$/.test(digits)) return false;
  const numeric = Number(digits);
  return Number.isFinite(numeric) && numeric > 0;
}

export function validatePositiveDigits(
  value: string,
  options: { required?: boolean; label?: string } = {}
): string | undefined {
  const { required = true, label } = options;
  const trimmed = value.trim();
  if (!trimmed) {
    if (!required) return undefined;
    return label
      ? `${label} wajib diisi dengan angka lebih besar dari 0.`
      : VALIDATION_MESSAGES.positiveNumber;
  }
  if (!isValidPositiveDigits(trimmed)) {
    return label
      ? `${label} hanya boleh berisi angka dan harus lebih besar dari 0.`
      : VALIDATION_MESSAGES.positiveNumber;
  }
  return undefined;
}

export function isValidHttpUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (/\s/.test(trimmed)) return false;
  if (!/^https?:\/\//i.test(trimmed)) return false;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return false;
    }
    const hostname = parsed.hostname;
    if (
      !hostname ||
      !hostname.includes('.') ||
      hostname.startsWith('.') ||
      hostname.endsWith('.') ||
      hostname.includes('..')
    ) {
      return false;
    }
    const parts = hostname.split('.');
    const tld = parts[parts.length - 1];
    return /^[a-zA-Z]{2,}$/.test(tld);
  } catch {
    return false;
  }
}

export function validateOptionalUrl(raw: string): string | undefined {
  if (!isValidHttpUrl(raw)) {
    return VALIDATION_MESSAGES.url;
  }
  return undefined;
}

export function validateMinLength(
  value: string,
  minLength = 10,
  message: string = VALIDATION_MESSAGES.minDetails
): string | undefined {
  if (value.trim().length < minLength) {
    return message;
  }
  return undefined;
}

export function scrollAndFocusElement(elementId: string): void {
  if (typeof document === 'undefined') return;
  const target = document.getElementById(elementId);
  if (!target) return;

  target.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const focusable =
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement
      ? target
      : target.querySelector<
          HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >('input, select, textarea');

  if (focusable) {
    focusable.focus({ preventScroll: true });
  }
}
