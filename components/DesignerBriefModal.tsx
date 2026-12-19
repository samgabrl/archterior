'use client';

import DesignerCompareModal from '@/components/DesignerCompareModal';
import { STYLE_LABEL_BY_DESIGNER_ID } from '@/components/PortfolioPage';
import { DESIGNERS, type Designer } from '@/src/data/designers';

interface DesignerBriefModalProps {
  designer: Designer | null;
  onClose: () => void;
  onBackToProfile: (designer: Designer) => void;
}

const NOOP = () => {};

/**
 * Single-designer brief modal reusing the latest full Brief submission form
 * from DesignerCompareModal so both single-designer and compare flows stay unified.
 */
export default function DesignerBriefModal({
  designer,
  onClose,
  onBackToProfile,
}: DesignerBriefModalProps) {
  return (
    <DesignerCompareModal
      isOpen={Boolean(designer)}
      designers={designer ? [designer] : []}
      totalDesignerCount={DESIGNERS.length}
      styleLabelByDesignerId={STYLE_LABEL_BY_DESIGNER_ID}
      initialView="brief"
      briefBackLabel="Kembali ke Profil"
      onBriefBack={designer ? () => onBackToProfile(designer) : undefined}
      onClose={onClose}
      onRemoveDesigner={NOOP}
      onResetSelections={NOOP}
      onOpenPortfolio={onBackToProfile}
    />
  );
}
