'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { PROPERTY_TYPES, type Designer } from '@/src/data/designers';

interface DesignerBriefModalProps {
  designer: Designer | null;
  onClose: () => void;
  onBackToProfile: (designer: Designer) => void;
}

interface DesignerBriefFormState {
  fullName: string;
  whatsapp: string;
  city: string;
  propertyType: string;
  projectBudget: string;
  notes: string;
}

const ARCHTERIOR_WHATSAPP_NUMBER = '6285713647127';

function buildDesignerBriefWhatsAppUrl(
  designer: Designer,
  data: DesignerBriefFormState
): string {
  const messageLines = [
    'Halo Tim Archterior, saya ingin mengajukan brief proyek untuk desainer pilihan berikut:',
    `- Desainer Pilihan: ${designer.name} (${designer.studio})`,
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

export default function DesignerBriefModal({
  designer,
  onClose,
  onBackToProfile,
}: DesignerBriefModalProps) {
  return (
    <AnimatePresence>
      {designer && (
        <DesignerBriefContent
          key={designer.id}
          designer={designer}
          onClose={onClose}
          onBackToProfile={onBackToProfile}
        />
      )}
    </AnimatePresence>
  );
}

function DesignerBriefContent({
  designer,
  onClose,
  onBackToProfile,
}: {
  designer: Designer;
  onClose: () => void;
  onBackToProfile: (designer: Designer) => void;
}) {
  const [formData, setFormData] = useState<DesignerBriefFormState>({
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
    const whatsappUrl = buildDesignerBriefWhatsAppUrl(designer, formData);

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

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Ajukan Brief dengan ${designer.name}`}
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
        className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[24px] border border-[#DFDBD4] bg-[#FAF8F5] p-6 text-[#1A1816] shadow-2xl sm:p-7"
      >
        {/* Top Action Row: Back to Profile & Close Button */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onBackToProfile(designer)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DFDBD4] bg-[#FFFFFF] px-3.5 py-1.5 font-sans text-xs font-medium text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Kembali</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pengajuan brief"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#DFDBD4] bg-[#FFFFFF] text-[#1A1816] transition-colors duration-200 hover:border-[#1A1816] hover:bg-[#1A1816] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1816]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Heading & Studio Summary */}
        <div className="mt-5">
          <h2 className="font-serif text-[26px] leading-[1.18] text-[#1A1816] sm:text-[30px]">
            Ajukan Brief dengan {designer.name}
          </h2>
          <p className="mt-1.5 font-sans text-[14px] leading-relaxed text-[#635F5A]">
            {designer.studio} · Estimasi proyek{' '}
            <span className="font-medium text-[#1A1816] tabular-nums">
              {designer.projectBudget}
            </span>
          </p>
        </div>

        {/* Brief Submission Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-5 rounded-2xl border border-[#DFDBD4] bg-[#FFFFFF] p-5 sm:p-6"
        >
          <div className="space-y-4">
            {/* Row 1: Nama Lengkap + Nomor WhatsApp */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="designer-brief-fullname"
                  className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                >
                  Nama Lengkap <span className="text-[#1A1816]">*</span>
                </label>
                <input
                  id="designer-brief-fullname"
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
                  htmlFor="designer-brief-whatsapp"
                  className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                >
                  Nomor WhatsApp <span className="text-[#1A1816]">*</span>
                </label>
                <input
                  id="designer-brief-whatsapp"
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

            {/* Row 2: Kota / Lokasi Proyek + Tipe Properti */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="designer-brief-city"
                  className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                >
                  Kota / Lokasi Proyek <span className="text-[#1A1816]">*</span>
                </label>
                <input
                  id="designer-brief-city"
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
                  htmlFor="designer-brief-property-type"
                  className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
                >
                  Tipe Properti
                </label>
                <select
                  id="designer-brief-property-type"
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

            {/* Row 3: Estimasi Total Budget Proyek */}
            <div>
              <label
                htmlFor="designer-brief-budget"
                className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
              >
                Estimasi Total Budget Proyek
              </label>
              <input
                id="designer-brief-budget"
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

            {/* Row 4: Catatan Kebutuhan & Gaya Ruang */}
            <div>
              <label
                htmlFor="designer-brief-notes"
                className="block font-sans text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#635F5A]"
              >
                Catatan Kebutuhan &amp; Gaya Ruang
              </label>
              <textarea
                id="designer-brief-notes"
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
                Brief akan otomatis dirangkum ke WhatsApp tim kurator Archterior.
              </p>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
