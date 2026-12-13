import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface BackToHomeBarProps {
  sectionLabel: string;
  onBackHome?: () => void;
}

export const BackToHomeBar: React.FC<BackToHomeBarProps> = ({ sectionLabel, onBackHome }) => {
  if (!onBackHome) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 pb-4 hairline-b">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Home</span>
      </button>
      <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
        {sectionLabel}
      </span>
    </div>
  );
};
