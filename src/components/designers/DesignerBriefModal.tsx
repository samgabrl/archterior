'use client';

import { useState } from 'react';
import DesignerCompareModal from '@/components/designers/DesignerCompareModal';
import { STYLE_LABEL_BY_DESIGNER_ID } from '@/components/pages/PortfolioPage';
import { DESIGNERS, type Designer } from '@/data/designers';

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
  const [removedDesignerId, setRemovedDesignerId] = useState<string | null>(
    null
  );
  const [prevDesignerId, setPrevDesignerId] = useState<string | null>(
    designer?.id ?? null
  );

  const currentDesignerId = designer?.id ?? null;
  if (currentDesignerId !== prevDesignerId) {
    setPrevDesignerId(currentDesignerId);
    setRemovedDesignerId(null);
  }

  const activeDesigners =
    designer && removedDesignerId !== designer.id ? [designer] : [];

  return (
    <DesignerCompareModal
      isOpen={Boolean(designer)}
      designers={activeDesigners}
      totalDesignerCount={DESIGNERS.length}
      styleLabelByDesignerId={STYLE_LABEL_BY_DESIGNER_ID}
      initialView="brief"
      briefBackLabel="Kembali ke Profil"
      onBriefBack={designer ? () => onBackToProfile(designer) : undefined}
      onClose={onClose}
      onRemoveDesigner={(id) => setRemovedDesignerId(id)}
      onResetSelections={NOOP}
      onOpenPortfolio={onBackToProfile}
    />
  );
}
