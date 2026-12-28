'use client';

import { X } from 'lucide-react';
import {
  CONSULTATION_DURATION_MINUTES,
  IS_CONSULTATION_DEMO_MODE,
} from '@/src/config/consultation';
import type { Designer } from '@/src/data/designers';
import {
  CONSULTATION_PRICE_PENDING_TEXT,
  getMethodPriceDisplay,
} from '@/src/utils/consultationPricing';
import {
  NO_CANDIDATE_TEXT,
  SUBMISSION_PAYMENT_NOTE,
  UNAVAILABLE_METHOD_MESSAGE,
  evaluateConsultationSelection,
  getDesignersAboveBudget,
  type ConsideredConsultationMethod,
} from '@/src/utils/projectSubmission';

interface SubmissionPricingSummaryProps {
  designers: readonly Designer[];
  consideredMethod: ConsideredConsultationMethod;
  budgetText: string;
  onRemoveDesigner?: (designerId: string) => void;
  variant?: 'soft' | 'bordered';
  title?: string;
}

export default function SubmissionPricingSummary({
  designers,
  consideredMethod,
  budgetText,
  onRemoveDesigner,
  variant = 'soft',
  title = 'Ringkasan Pengajuan',
}: SubmissionPricingSummaryProps) {
  const {
    activeMethod,
    onlineSummary,
    inStudioSummary,
    activeSummary,
    allUnavailableForSelectedMethod,
  } = evaluateConsultationSelection(designers, consideredMethod);

  const designersAboveBudget = getDesignersAboveBudget(budgetText, designers);

  const containerClass =
    variant === 'bordered'
      ? 'border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6'
      : 'rounded-2xl border border-[#1A1816]/10 bg-[#FAF8F5] p-5 sm:p-6';

  const rowBorderClass =
    variant === 'bordered' ? 'border-[#DFDBD4]/70' : 'border-[#1A1816]/10';

  const durationLabel = `${CONSULTATION_DURATION_MINUTES} menit`;
  const pricePrefix = IS_CONSULTATION_DEMO_MODE
    ? `Simulasi tarif per sesi • ${durationLabel}`
    : `Tarif per sesi • ${durationLabel}`;

  return (
    <div className={containerClass}>
      <div
        className={`flex flex-wrap items-baseline justify-between gap-2 border-b pb-3 ${rowBorderClass}`}
      >
        <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-[#1A1816]">
          {title}
        </h3>
        {designers.length > 0 && (
          <span className="font-sans text-[12.5px] font-medium text-[#5C5752] tabular-nums">
            {designers.length} kandidat
          </span>
        )}
      </div>

      {/* Candidate List */}
      <div className="mt-4">
        {designers.length === 0 ? (
          <p className="font-sans text-[13.5px] leading-relaxed text-[#1A1816]">
            {NO_CANDIDATE_TEXT}
          </p>
        ) : (
          <ul className={`divide-y ${rowBorderClass}`}>
            {designers.map((designer) => {
              const duration =
                designer.consultation?.durationMinutes ??
                CONSULTATION_DURATION_MINUTES;
              const onlineText = getMethodPriceDisplay(
                designer.consultation?.online
              );
              const inStudioText = getMethodPriceDisplay(
                designer.consultation?.inStudio
              );

              return (
                <li
                  key={designer.id}
                  className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-sans text-[13.5px] font-medium text-[#1A1816]">
                      {designer.name}{' '}
                      <span className="font-normal text-[#635F5A]">
                        · {designer.studio}
                      </span>
                    </p>

                    <div className="mt-1 space-y-0.5 font-sans text-[12px] tabular-nums">
                      {(activeMethod === null || activeMethod === 'online') && (
                        <p
                          className={
                            activeMethod === 'online'
                              ? 'font-medium text-[#1A1816]'
                              : 'text-[#635F5A]'
                          }
                        >
                          Online · {duration} menit: {onlineText}
                        </p>
                      )}
                      {(activeMethod === null ||
                        activeMethod === 'inStudio') && (
                        <p
                          className={
                            activeMethod === 'inStudio'
                              ? 'font-medium text-[#1A1816]'
                              : 'text-[#635F5A]'
                          }
                        >
                          Tatap muka di studio · {duration} menit: {inStudioText}
                        </p>
                      )}
                    </div>
                  </div>

                  {onRemoveDesigner && (
                    <button
                      type="button"
                      onClick={() => onRemoveDesigner(designer.id)}
                      aria-label={`Hapus ${designer.name} dari ringkasan pengajuan`}
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#635F5A] transition-colors hover:bg-[#1A1816]/10 hover:text-[#1A1816] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Method Unavailable Notice */}
      {allUnavailableForSelectedMethod && (
        <p
          role="alert"
          className={`mt-4 border-t pt-3 font-sans text-[12.5px] leading-relaxed text-[#8C6244] ${rowBorderClass}`}
        >
          {UNAVAILABLE_METHOD_MESSAGE}
        </p>
      )}

      {/* Consultation Fee Range (Hidden when no candidate selected) */}
      {designers.length > 0 && !allUnavailableForSelectedMethod && (
        <div
          className={`mt-4 border-t pt-3.5 font-sans text-[13px] ${rowBorderClass}`}
        >
          <p className="text-[11.5px] text-[#7A746C]">{pricePrefix}</p>

          {activeMethod === null ? (
            <div className="mt-2 space-y-1.5">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5C5752]">Online · {durationLabel}</span>
                <span className="text-right font-semibold text-[#1A1816] tabular-nums">
                  {onlineSummary.rangeText ?? CONSULTATION_PRICE_PENDING_TEXT}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-[#5C5752]">
                  Tatap muka di studio · {durationLabel}
                </span>
                <span className="text-right font-semibold text-[#1A1816] tabular-nums">
                  {inStudioSummary.rangeText ?? CONSULTATION_PRICE_PENDING_TEXT}
                </span>
              </div>
              {(onlineSummary.label || inStudioSummary.label) && (
                <p className="pt-0.5 text-[11.5px] text-[#7A746C]">
                  {onlineSummary.label ?? inStudioSummary.label}
                </p>
              )}
              {(onlineSummary.hasPendingConfirmation ||
                inStudioSummary.hasPendingConfirmation) && (
                <p className="text-[11.5px] text-[#7A746C]">
                  {onlineSummary.note ?? inStudioSummary.note}
                </p>
              )}
            </div>
          ) : (
            activeSummary && (
              <div className="mt-2 space-y-1">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#1A1816]">
                    {consideredMethod} · {durationLabel}
                  </span>
                  <span className="text-right font-semibold text-[#1A1816] tabular-nums">
                    {activeSummary.rangeText ?? CONSULTATION_PRICE_PENDING_TEXT}
                  </span>
                </div>
                {activeSummary.label && (
                  <p className="text-[11.5px] text-[#7A746C]">
                    {activeSummary.label}
                  </p>
                )}
                {activeSummary.note && (
                  <p className="text-[11.5px] text-[#7A746C]">
                    {activeSummary.note}
                  </p>
                )}
              </div>
            )
          )}
        </div>
      )}

      {/* Friendly Non-blocking Budget Note */}
      {designersAboveBudget.length > 0 && (
        <p
          className={`mt-3.5 border-t pt-3 font-sans text-[12px] leading-relaxed text-[#635F5A] ${rowBorderClass}`}
        >
          Anggaran yang Anda pilih berada di bawah estimasi indikatif proyek
          dari{' '}
          {designersAboveBudget.map((designer) => designer.name).join(', ')}.
          Anda tetap dapat melanjutkan pengajuan untuk mendiskusikan alternatif
          ruang atau rekomendasi desainer lain bersama tim Archterior.
        </p>
      )}

      {/* Consistent Always-Free Summary Rows */}
      <div
        className={`mt-4 space-y-1.5 border-t pt-3.5 font-sans text-[13px] ${rowBorderClass}`}
      >
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[#5C5752]">
            Pengajuan proyek dan diskusi awal
          </span>
          <span className="font-medium text-[#1A1816]">Gratis</span>
        </div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[#5C5752]">
            Biaya yang perlu dibayar sekarang
          </span>
          <span className="font-semibold text-[#1A1816] tabular-nums">Rp0</span>
        </div>
      </div>

      <p className="mt-3 font-sans text-[11.5px] leading-relaxed text-[#7A746C]">
        {SUBMISSION_PAYMENT_NOTE}
      </p>
    </div>
  );
}
