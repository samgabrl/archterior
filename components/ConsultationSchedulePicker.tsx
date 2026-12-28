'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
} from 'lucide-react';

const MONTH_NAMES_FULL = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

const MONTH_NAMES_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'Mei',
  'Jun',
  'Jul',
  'Agu',
  'Sep',
  'Okt',
  'Nov',
  'Des',
] as const;

const DAY_HEADERS = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;

export const CONSULTATION_HOURS = [
  '09',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
] as const;

export const CONSULTATION_MINUTES: readonly string[] = Array.from(
  { length: 60 },
  (_, index) => String(index).padStart(2, '0')
);

export const CONSULTATION_TIME_ERROR =
  'Jam konsultasi tersedia antara 09:00 hingga 17:00 WIB.';

function parseTimeValue(
  timeValue: string
): { hour: string; minute: string } | null {
  const match = timeValue.trim().match(/^(\d{2}):(\d{2})$/);
  if (!match) return null;
  const hourNum = Number(match[1]);
  const minuteNum = Number(match[2]);
  if (
    Number.isNaN(hourNum) ||
    Number.isNaN(minuteNum) ||
    hourNum < 0 ||
    hourNum > 23 ||
    minuteNum < 0 ||
    minuteNum > 59
  ) {
    return null;
  }
  return { hour: match[1], minute: match[2] };
}

export function isValidConsultationTime(timeValue: string): boolean {
  const trimmed = timeValue.trim();
  if (!trimmed) return true;
  const parsed = parseTimeValue(trimmed);
  if (!parsed) return false;
  const totalMinutes = Number(parsed.hour) * 60 + Number(parsed.minute);
  return totalMinutes >= 9 * 60 && totalMinutes <= 17 * 60;
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(
    day
  ).padStart(2, '0')}`;
}

function parseIsoDate(
  iso: string
): { year: number; monthIndex: number; day: number } | null {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) return null;
  return { year, monthIndex, day };
}

export function formatIndonesianDateShort(isoDate: string): string {
  const parsed = parseIsoDate(isoDate);
  if (!parsed) return '';
  return `${parsed.day} ${MONTH_NAMES_SHORT[parsed.monthIndex]} ${parsed.year}`;
}

export function formatSchedulePreference(
  isoDate: string,
  timeValue: string
): string {
  const formattedDate = isoDate.trim() ? formatIndonesianDateShort(isoDate) : '';
  const formattedTime = timeValue.trim() ? `${timeValue.trim()} WIB` : '';

  if (formattedDate && formattedTime) {
    return `${formattedDate}, ${formattedTime}`;
  }
  return formattedDate || formattedTime || '';
}

interface ConsultationSchedulePickerProps {
  selectedDate: string;
  selectedTime: string;
  onDateChange: (isoDate: string) => void;
  onTimeChange: (timeValue: string) => void;
  variant?: 'soft' | 'bordered';
  timeError?: string;
  timeTriggerId?: string;
}

export default function ConsultationSchedulePicker({
  selectedDate,
  selectedTime,
  onDateChange,
  onTimeChange,
  variant = 'soft',
  timeError,
  timeTriggerId,
}: ConsultationSchedulePickerProps) {
  const [openMenu, setOpenMenu] = useState<'date' | 'time' | null>(null);
  const [viewMonth, setViewMonth] = useState<{
    year: number;
    monthIndex: number;
  }>(() => {
    const parsed = parseIsoDate(selectedDate);
    if (parsed) return { year: parsed.year, monthIndex: parsed.monthIndex };
    const now = new Date();
    return { year: now.getFullYear(), monthIndex: now.getMonth() };
  });

  const containerRef = useRef<HTMLDivElement | null>(null);
  const hourListRef = useRef<HTMLDivElement | null>(null);
  const minuteListRef = useRef<HTMLDivElement | null>(null);

  const parsedSelectedTime = useMemo(() => {
    if (!selectedTime.trim() || !isValidConsultationTime(selectedTime)) {
      return null;
    }
    return parseTimeValue(selectedTime);
  }, [selectedTime]);

  const activeHour = parsedSelectedTime?.hour ?? '09';
  const activeMinute =
    activeHour === '17' ? '00' : (parsedSelectedTime?.minute ?? '00');

  const resolvedTimeError =
    timeError ||
    (selectedTime.trim() && !isValidConsultationTime(selectedTime)
      ? CONSULTATION_TIME_ERROR
      : '');

  const activeTimeRef = useRef({ hour: activeHour, minute: activeMinute });
  useEffect(() => {
    activeTimeRef.current = { hour: activeHour, minute: activeMinute };
  }, [activeHour, activeMinute]);

  useEffect(() => {
    if (openMenu !== 'time') return;

    const scrollColumnToActive = (
      container: HTMLDivElement | null,
      value: string
    ) => {
      if (!container) return;
      const target = container.querySelector<HTMLButtonElement>(
        `[data-time-value="${value}"]`
      );
      if (!target) return;
      const nextTop =
        target.offsetTop -
        container.clientHeight / 2 +
        target.clientHeight / 2;
      container.scrollTop = Math.max(0, nextTop);
    };

    const frameId = window.requestAnimationFrame(() => {
      scrollColumnToActive(hourListRef.current, activeTimeRef.current.hour);
      scrollColumnToActive(minuteListRef.current, activeTimeRef.current.minute);
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [openMenu]);

  const today = useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      monthIndex: now.getMonth(),
      day: now.getDate(),
      iso: toIsoDate(now.getFullYear(), now.getMonth(), now.getDate()),
    };
  }, []);

  useEffect(() => {
    if (!openMenu) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpenMenu(null);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [openMenu]);

  const calendarCells = useMemo(() => {
    const firstDayWeekday = new Date(
      viewMonth.year,
      viewMonth.monthIndex,
      1
    ).getDay();
    const daysInMonth = new Date(
      viewMonth.year,
      viewMonth.monthIndex + 1,
      0
    ).getDate();

    const cells: ({ day: number; iso: string; isPast: boolean } | null)[] = [];
    for (let i = 0; i < firstDayWeekday; i++) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const iso = toIsoDate(viewMonth.year, viewMonth.monthIndex, day);
      cells.push({
        day,
        iso,
        isPast: iso < today.iso,
      });
    }
    return cells;
  }, [viewMonth.year, viewMonth.monthIndex, today.iso]);

  const isViewingCurrentOrPastMonth =
    viewMonth.year < today.year ||
    (viewMonth.year === today.year && viewMonth.monthIndex <= today.monthIndex);

  const handleToggleDate = () => {
    if (openMenu === 'date') {
      setOpenMenu(null);
      return;
    }
    const parsed = parseIsoDate(selectedDate);
    if (parsed) {
      setViewMonth({ year: parsed.year, monthIndex: parsed.monthIndex });
    } else {
      setViewMonth({ year: today.year, monthIndex: today.monthIndex });
    }
    setOpenMenu('date');
  };

  const handlePrevMonth = () => {
    if (isViewingCurrentOrPastMonth) return;
    setViewMonth((prev) => {
      if (prev.monthIndex === 0) {
        return { year: prev.year - 1, monthIndex: 11 };
      }
      return { year: prev.year, monthIndex: prev.monthIndex - 1 };
    });
  };

  const handleNextMonth = () => {
    setViewMonth((prev) => {
      if (prev.monthIndex === 11) {
        return { year: prev.year + 1, monthIndex: 0 };
      }
      return { year: prev.year, monthIndex: prev.monthIndex + 1 };
    });
  };

  const handleSelectDate = (iso: string) => {
    onDateChange(iso);
    setOpenMenu(null);
  };

  const handleSelectHour = (hour: string) => {
    const nextMinute = hour === '17' ? '00' : activeMinute;
    onTimeChange(`${hour}:${nextMinute}`);
    if (hour === '17' && minuteListRef.current) {
      minuteListRef.current.scrollTop = 0;
    }
  };

  const handleSelectMinute = (minute: string) => {
    if (activeHour === '17' && minute !== '00') return;
    onTimeChange(`${activeHour}:${minute}`);
  };

  const handleApplyTime = () => {
    onTimeChange(`${activeHour}:${activeMinute}`);
    setOpenMenu(null);
  };

  const triggerBaseClass =
    variant === 'bordered'
      ? 'flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-4 py-3 text-left font-sans text-sm transition-colors hover:border-[#1A1816]/45 hover:bg-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]/30'
      : 'flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#1A1816]/12 bg-[#FAF8F5] px-4 py-3 text-left font-sans text-sm transition-colors hover:border-[#1A1816]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]/30';

  const dateDisplayText = selectedDate
    ? formatIndonesianDateShort(selectedDate)
    : 'Pilih tanggal';
  const timeDisplayText = selectedTime ? `${selectedTime} WIB` : 'Pilih jam';

  return (
    <div ref={containerRef} className="space-y-3">
      <div>
        <p
          className={
            variant === 'bordered'
              ? 'font-sans text-[12px] font-medium uppercase tracking-[0.1em] text-[#5C5752]'
              : 'font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]'
          }
        >
          Preferensi Jadwal Konsultasi
        </p>
        <p className="mt-1 font-sans text-[12px] text-[#7A746C]">
          Zona waktu: WIB (GMT +07:00) · Jadwal akan dikonfirmasi ulang sesuai
          ketersediaan tim/desainer via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* Left: Date Trigger + Custom Calendar Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={handleToggleDate}
            aria-expanded={openMenu === 'date'}
            aria-haspopup="dialog"
            className={`${triggerBaseClass} ${
              openMenu === 'date' ? 'border-[#1A1816] bg-[#FFFFFF]' : ''
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Calendar
                aria-hidden="true"
                className="h-4 w-4 shrink-0 stroke-[1.7] text-[#635F5A]"
              />
              <span
                className={`truncate tabular-nums ${
                  selectedDate ? 'font-medium text-[#1A1816]' : 'text-[#85807A]'
                }`}
              >
                {dateDisplayText}
              </span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-[#635F5A] transition-transform duration-200 ${
                openMenu === 'date' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {openMenu === 'date' && (
              <motion.div
                role="dialog"
                aria-label="Pilih tanggal konsultasi"
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-full z-50 mt-2 w-full min-w-[272px] max-w-[320px] rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-4 shadow-[0_14px_38px_rgba(26,24,22,0.14)]"
              >
                {/* Header: Prev / Month Year / Next */}
                <div className="flex items-center justify-between gap-2 pb-3">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    disabled={isViewingCurrentOrPastMonth}
                    aria-label="Bulan sebelumnya"
                    className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                      isViewingCurrentOrPastMonth
                        ? 'cursor-not-allowed text-[#85807A]/35'
                        : 'cursor-pointer text-[#1A1816] hover:bg-[#F2EFEA]'
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <span className="font-sans text-[14px] font-semibold text-[#1A1816]">
                    {MONTH_NAMES_FULL[viewMonth.monthIndex]} {viewMonth.year}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Bulan berikutnya"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-[#1A1816] transition-colors hover:bg-[#F2EFEA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                {/* Weekday Headers */}
                <div className="grid grid-cols-7 gap-y-1 text-center">
                  {DAY_HEADERS.map((label) => (
                    <span
                      key={label}
                      className="py-1 font-sans text-[11.5px] font-medium text-[#85807A]"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Day Cells */}
                <div className="mt-1 grid grid-cols-7 gap-1 text-center">
                  {calendarCells.map((cell, index) => {
                    if (!cell) {
                      return <span key={`empty-${index}`} className="h-9" />;
                    }
                    const isSelected = selectedDate === cell.iso;
                    const isToday = cell.iso === today.iso;

                    return (
                      <button
                        key={cell.iso}
                        type="button"
                        disabled={cell.isPast}
                        onClick={() => handleSelectDate(cell.iso)}
                        aria-label={`${cell.day} ${MONTH_NAMES_FULL[viewMonth.monthIndex]} ${viewMonth.year}`}
                        aria-pressed={isSelected}
                        className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl font-sans text-[13px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                          cell.isPast
                            ? 'cursor-not-allowed text-[#85807A]/35'
                            : isSelected
                              ? 'cursor-pointer bg-[#1C1917] font-semibold text-[#FFFFFF]'
                              : isToday
                                ? 'cursor-pointer border border-[#1C1917]/30 font-medium text-[#1A1816] hover:bg-[#F2EFEA]'
                                : 'cursor-pointer text-[#1A1816] hover:bg-[#F2EFEA]'
                        }`}
                      >
                        {cell.day}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Time Trigger + Custom 2-Column Hour/Minute Popover */}
        <div className="relative">
          <button
            id={timeTriggerId}
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === 'time' ? null : 'time'))
            }
            aria-expanded={openMenu === 'time'}
            aria-haspopup="dialog"
            aria-describedby={
              resolvedTimeError && timeTriggerId
                ? `${timeTriggerId}-error`
                : undefined
            }
            className={`${triggerBaseClass} ${
              resolvedTimeError
                ? 'border-red-500 hover:border-red-500 focus-visible:ring-red-500/30'
                : openMenu === 'time'
                  ? 'border-[#1A1816] bg-[#FFFFFF]'
                  : ''
            }`}
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <Clock
                aria-hidden="true"
                className="h-4 w-4 shrink-0 stroke-[1.7] text-[#635F5A]"
              />
              <span
                className={`truncate tabular-nums ${
                  selectedTime ? 'font-medium text-[#1A1816]' : 'text-[#85807A]'
                }`}
              >
                {timeDisplayText}
              </span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className={`h-4 w-4 shrink-0 text-[#635F5A] transition-transform duration-200 ${
                openMenu === 'time' ? 'rotate-180' : ''
              }`}
            />
          </button>

          {resolvedTimeError && (
            <p
              id={timeTriggerId ? `${timeTriggerId}-error` : undefined}
              className="mt-1.5 font-sans text-[12px] text-red-600"
            >
              {resolvedTimeError}
            </p>
          )}

          <AnimatePresence>
            {openMenu === 'time' && (
              <motion.div
                role="dialog"
                aria-label="Pilih jam konsultasi WIB"
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute left-0 top-full z-50 mt-2 w-full min-w-[244px] rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-4 shadow-[0_14px_38px_rgba(26,24,22,0.14)] sm:left-auto sm:right-0 sm:w-[264px]"
              >
                <p className="border-b border-[#EAE5DC] pb-2.5 font-sans text-[11.5px] font-medium text-[#7A746C]">
                  Jam operasional: 09:00 - 17:00 WIB
                </p>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  {/* Hour Column */}
                  <div>
                    <p className="mb-1.5 text-center font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#85807A]">
                      Jam
                    </p>
                    <div
                      ref={hourListRef}
                      role="listbox"
                      aria-label="Pilih jam"
                      data-lenis-prevent
                      data-lenis-prevent-wheel
                      data-lenis-prevent-touch
                      className="h-48 space-y-1 overflow-y-auto overscroll-contain pr-1 [scrollbar-color:#D6D0C6_transparent] [scrollbar-width:thin]"
                    >
                      {CONSULTATION_HOURS.map((hour) => {
                        const isSelected = activeHour === hour;
                        return (
                          <button
                            key={hour}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            data-time-value={hour}
                            onClick={() => handleSelectHour(hour)}
                            className={`flex h-9 w-full cursor-pointer items-center justify-center rounded-xl font-sans text-[13.5px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isSelected
                                ? 'bg-[#1C1917] font-semibold text-[#FFFFFF]'
                                : 'text-[#1A1816] hover:bg-[#F2EFEA]'
                            }`}
                          >
                            {hour}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Minute Column */}
                  <div>
                    <p className="mb-1.5 text-center font-sans text-[11px] font-medium uppercase tracking-[0.08em] text-[#85807A]">
                      Menit
                    </p>
                    <div
                      ref={minuteListRef}
                      role="listbox"
                      aria-label="Pilih menit"
                      data-lenis-prevent
                      data-lenis-prevent-wheel
                      data-lenis-prevent-touch
                      className="h-48 space-y-1 overflow-y-auto overscroll-contain pr-1 [scrollbar-color:#D6D0C6_transparent] [scrollbar-width:thin]"
                    >
                      {CONSULTATION_MINUTES.map((minute) => {
                        const isDisabled =
                          activeHour === '17' && minute !== '00';
                        const isSelected =
                          !isDisabled && activeMinute === minute;
                        return (
                          <button
                            key={minute}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            disabled={isDisabled}
                            data-time-value={minute}
                            onClick={() => handleSelectMinute(minute)}
                            className={`flex h-9 w-full items-center justify-center rounded-xl font-sans text-[13.5px] tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] ${
                              isDisabled
                                ? 'cursor-not-allowed text-[#85807A]/35'
                                : isSelected
                                  ? 'cursor-pointer bg-[#1C1917] font-semibold text-[#FFFFFF]'
                                  : 'cursor-pointer text-[#1A1816] hover:bg-[#F2EFEA]'
                            }`}
                          >
                            {minute}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Footer Preview & Apply */}
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#EAE5DC] pt-3">
                  <span className="font-sans text-[12px] font-medium tabular-nums text-[#5C5752]">
                    {activeHour}:{activeMinute} WIB
                  </span>
                  <button
                    type="button"
                    onClick={handleApplyTime}
                    className="cursor-pointer rounded-xl bg-[#1C1917] px-3.5 py-1.5 font-sans text-[12px] font-medium text-[#FFFFFF] transition-colors hover:bg-[#332E2A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-1"
                  >
                    Selesai
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
