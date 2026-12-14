'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Eye, Trash2, X } from 'lucide-react';
import {
  DesignerAvatar,
  DesignerPortfolioImage,
} from '@/components/DesignerMedia';
import { PROPERTY_TYPES, type Designer } from '@/src/data/designers';

interface DesignerCompareModalProps {
  isOpen: boolean;
  designers: Designer[];
  styleLabelByDesignerId: Record<string, string>;
  onClose: () => void;
  onRemoveDesigner: (designerId: string) => void;
  onOpenPortfolio: (designer: Designer) => void;
}

interface ShortlistBriefFormState {
  fullName: string;
  whatsapp: string;
  city: string;
  propertyType: string;
  projectBudget: string;
  notes: string;
}

const ARCHTERIOR_WHATSAPP_NUMBER = '6285713647127';

function buildShortlistWhatsAppUrl(
  designers: Designer[],
  data: ShortlistBriefFormState
): string {
  const shortlistLines = designers.map(
    (designer, index) => `  ${index + 1}. ${designer.name} (${designer.studio})`
  );

  const messageLines = [
    'Halo Tim Archterior, saya ingin meminta bantuan kurator untuk mencocokkan shortlist desainer pilihan saya:',
    '- Shortlist Desainer:',
    ...shortlistLines,
    `- Nama Lengkap: ${data.fullName.trim()}`,
    `- Nomor WhatsApp: ${data.whatsapp.trim()}`,
    `- Kota / Lokasi Proyek: ${data.city.trim()}`,
    `- Tipe Properti: ${data.propertyType}`,
    `- Estimasi Budget: ${data.projectBudget.trim() || '-'}`,
    `- Catatan Kebutuhan: ${data.notes.trim() || '-'}`,
  ];

  return `https://wa.me/${ARCHTERIOR_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    messageLines.join('\n')
  )}`;
}

export default function DesignerCompareModal({
  isOpen,
  designers,
  styleLabelByDesignerId,
  onClose,
  onRemoveDesigner,
  onOpenPortfolio,
}: DesignerCompareModalProps) {
  return (
    <AnimatePresence>
      {isOpen && designers.length >= 2 && (
        <DesignerCompareModalContent
          designers={designers}
          styleLabelByDesignerId={styleLabelByDesignerId}
          onClose={onClose}
          onRemoveDesigner={onRemoveDesigner}
          onOpenPortfolio={onOpenPortfolio}
        />
      )}
    </AnimatePresence>
  );
}

function DesignerCompareModalContent({
  designers,
  styleLabelByDesignerId,
  onClose,
  onRemoveDesigner,
  onOpenPortfolio,
}: Omit<DesignerCompareModalProps, 'isOpen'>) {
  const [view, setView] = useState<'compare' | 'brief'>('compare');
  const [formData, setFormData] = useState<ShortlistBriefFormState>({
    fullName: '',
    whatsapp: '',
    city: '',
    propertyType: PROPERTY_TYPES[0],
    projectBudget: '',
    notes: '',
  });
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.whatsapp.trim() ||
      !formData.city.trim()
    ) {
      setErrorMessage(
        'Mohon lengkapi Nama Lengkap, Nomor WhatsApp, dan Kota / Lokasi Proyek Anda.'
      );
      return;
    }

    setErrorMessage('');
    const whatsappUrl = buildShortlistWhatsAppUrl(designers, formData);

    const openedWindow = window.open(
      whatsappUrl,
      '_blank',
      'noopener,noreferrer'
    );
    if (!openedWindow && typeof document !== 'undefined') {
      const anchor = document.createElement('a');
      anchor.href = whatsappUrl;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    }
  };

  const columnGridClass =
    designers.length === 2
      ? 'grid-flow-col auto-cols-[minmax(265px,82vw)] md:grid-flow-row md:grid-cols-2'
      : 'grid-flow-col auto-cols-[minmax(265px,82vw)] lg:grid-flow-row lg:grid-cols-3';

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={
        view === 'compare'
          ? 'Perbandingan Desainer Pilihan'
          : 'Ajukan Brief untuk Shortlist Anda'
      }
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1A1816]/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className={`relative z-10 max-h-[90vh] w-full overflow-y-auto rounded-[24px] border border-[#DFDBD4] bg-[#FAF8F5] p-5 text-[#1A1816] shadow-2xl sm:p-7 ${
          view === 'compare' ? 'max-w-5xl' : 'max-w-2xl'
        }`}
      >
        {view === 'compare' ? (
          <div>
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DFDBD4] pb-4">
              <h2 className="font-serif text-[26px] leading-[1.18] text-[#1A1816] sm:text-[32px]">
                Perbandingan Desainer Pilihan
              </h2>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup modal perbandingan"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 2 to 3 Side-by-Side Designer Columns (Horizontally Scrollable on Mobile) */}
            <div className="mt-6 overflow-x-auto pb-2">
              <div className={`grid gap-4 sm:gap-5 ${columnGridClass}`}>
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
                      className="flex flex-col overflow-hidden rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF]"
                    >
                      {/* Cover Photo */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A1816]">
                        <DesignerPortfolioImage
                          src={coverImage}
                          alt={`Portofolio ${designer.name} — ${designer.studio}`}
                          sizes="(max-width: 768px) 82vw, 33vw"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Designer Info & Comparison Rows */}
                      <div className="flex flex-1 flex-col p-4 sm:p-5">
                        <div>
                          <h3 className="font-serif text-[21px] leading-snug text-[#1A1816]">
                            {designer.name}
                          </h3>
                          <p className="mt-0.5 font-sans text-[13.5px] text-[#635F5A]">
                            {designer.studio}
                          </p>
                        </div>

                        <dl className="mt-4 flex-1 divide-y divide-[#EAE6DF] border-t border-[#EAE6DF] font-sans">
                          <div className="py-3">
                            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]">
                              Aliran Gaya
                            </dt>
                            <dd className="mt-1 text-[14px] font-medium text-[#1A1816]">
                              {styleLabel}
                            </dd>
                          </div>

                          <div className="py-3">
                            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]">
                              Estimasi Total Proyek
                            </dt>
                            <dd className="mt-1 text-[14px] font-semibold text-[#1A1816] tabular-nums">
                              {designer.projectBudget}
                            </dd>
                          </div>

                          <div className="py-3">
                            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]">
                              Estimasi Jasa Desain
                            </dt>
                            <dd className="mt-1 text-[14px] font-medium text-[#1A1816] tabular-nums">
                              {designer.designFee}
                              <span className="ml-1.5 text-[12.5px] font-normal text-[#635F5A]">
                                ({designer.feeNote})
                              </span>
                            </dd>
                          </div>

                          <div className="py-3">
                            <dt className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#635F5A]">
                              Karakteristik / Tipe Ruang
                            </dt>
                            <dd className="mt-1 text-[13.5px] leading-relaxed text-[#1A1816]">
                              {designer.specialty}
                            </dd>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {designer.styles.map((style) => (
                                <span
                                  key={style}
                                  className="rounded-full border border-[#DFDBD4] bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] text-[#635F5A]"
                                >
                                  {style}
                                </span>
                              ))}
                            </div>
                          </div>
                        </dl>

                        {/* Column Footer Links */}
                        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#EAE6DF] pt-3.5">
                          <button
                            type="button"
                            onClick={() => onOpenPortfolio(designer)}
                            className="inline-flex cursor-pointer items-center gap-1.5 font-sans text-[13px] font-medium text-[#1A1816] underline-offset-4 transition-colors hover:text-[#635F5A] hover:underline focus-visible:outline-none focus-visible:underline"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Lihat Portofolio</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onRemoveDesigner(designer.id)}
                            className="inline-flex cursor-pointer items-center gap-1 font-sans text-[13px] text-[#635F5A] transition-colors hover:text-[#1A1816] focus-visible:outline-none focus-visible:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Hapus</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Bottom Primary CTA */}
            <div className="mt-6 flex justify-end border-t border-[#DFDBD4] pt-5">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage('');
                  setView('brief');
                }}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1A1816] px-7 py-3.5 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5] sm:w-auto"
              >
                <span>Ajukan Brief untuk Desainer Terpilih</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Top Action Row: Back to Comparison & Close Button */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setErrorMessage('');
                  setView('compare');
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-3.5 py-1.5 font-sans text-xs font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Perbandingan</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup formulir brief shortlist"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Brief Heading (No eyebrow/badge above title) */}
            <div className="mt-5">
              <h2 className="font-serif text-[26px] leading-[1.18] text-[#1A1816] sm:text-[30px]">
                Ajukan Brief untuk Shortlist Anda
              </h2>
            </div>

            {/* Locked Selected Designers Strip */}
            <div className="mt-4 rounded-2xl border border-[#DFDBD4] bg-[#F2EFEA] p-4">
              <p className="font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]">
                Desainer Pilihan ({designers.length})
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {designers.map((designer, idx) => (
                  <div
                    key={designer.id}
                    className="flex items-center gap-3 rounded-xl border border-[#DFDBD4] bg-[#FFFFFF] px-3 py-2.5"
                  >
                    <DesignerAvatar
                      src={designer.avatar}
                      name={designer.name}
                      sizeClass="h-9 w-9"
                      textSizeClass="text-xs"
                      borderClass="border border-[#DFDBD4]"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-serif text-[15px] leading-snug text-[#1A1816]">
                        {idx + 1}. {designer.name}
                      </p>
                      <p className="truncate font-sans text-[12px] text-[#635F5A]">
                        {designer.studio}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Brief Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-4 rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="shortlist-brief-fullname"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Nama Lengkap <span className="text-[#1A1816]">*</span>
                    </label>
                    <input
                      id="shortlist-brief-fullname"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Hendra Wijaya"
                      className="mt-1.5 w-full rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shortlist-brief-whatsapp"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Nomor WhatsApp <span className="text-[#1A1816]">*</span>
                    </label>
                    <input
                      id="shortlist-brief-whatsapp"
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          whatsapp: e.target.value,
                        }))
                      }
                      placeholder="Contoh: 0812-3456-7890"
                      className="mt-1.5 w-full rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] tabular-nums placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="shortlist-brief-city"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Kota / Lokasi Proyek{' '}
                      <span className="text-[#1A1816]">*</span>
                    </label>
                    <input
                      id="shortlist-brief-city"
                      type="text"
                      required
                      value={formData.city}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          city: e.target.value,
                        }))
                      }
                      placeholder="Contoh: Jakarta Selatan / Bali"
                      className="mt-1.5 w-full rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="shortlist-brief-property-type"
                      className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                    >
                      Tipe Properti
                    </label>
                    <select
                      id="shortlist-brief-property-type"
                      value={formData.propertyType}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          propertyType: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="shortlist-brief-budget"
                    className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                  >
                    Estimasi Total Budget Proyek
                  </label>
                  <input
                    id="shortlist-brief-budget"
                    type="text"
                    value={formData.projectBudget}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        projectBudget: e.target.value,
                      }))
                    }
                    placeholder="Contoh: Rp 500 juta atau Rp 1,2 M"
                    className="mt-1.5 w-full rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="shortlist-brief-notes"
                    className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                  >
                    Catatan Kebutuhan &amp; Gaya Ruang
                  </label>
                  <textarea
                    id="shortlist-brief-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        notes: e.target.value,
                      }))
                    }
                    placeholder="Ceritakan perkiraan luas ruang (m²), referensi gaya desain, atau target jadwal proyek..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-[#DFDBD4] bg-[#FAF8F5] px-3.5 py-2.5 font-sans text-[14px] text-[#1A1816] placeholder:text-[#85807A]/70 focus:border-[#1A1816] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-xl border border-[#1A1816]/20 bg-[#F2EFEA] px-3.5 py-2.5 font-sans text-[13px] font-medium text-[#1A1816]"
                  >
                    {errorMessage}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1A1816] px-6 py-3.5 font-sans text-[14.5px] font-medium text-[#FFFFFF] transition-colors duration-200 hover:bg-[#33302D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                  >
                    <span>Kirim Brief via WhatsApp</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <p className="mt-2.5 text-center font-sans text-[12px] leading-relaxed text-[#635F5A]">
                    Brief shortlist Anda akan otomatis dirangkum ke WhatsApp tim
                    kurator Archterior.
                  </p>
                </div>
              </div>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
}
