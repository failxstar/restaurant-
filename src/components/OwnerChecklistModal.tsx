import React from 'react';
import { CheckCircle2, CircleDashed, X } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';

interface OwnerChecklistModalProps {
  open: boolean;
  onClose: () => void;
}

export const OwnerChecklistModal: React.FC<OwnerChecklistModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pre-Launch Owner Verification Checklist"
      onClick={onClose}
    >
      <div
        className="max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8 text-[var(--ink-cream)] space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Client Presentation Governance
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl mt-1">
              Pre-Launch Owner Verification
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checklist"
            className="w-9 h-9 rounded-full border border-[var(--line-hairline)] flex items-center justify-center text-[var(--ink-cream)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
          In line with presentation accuracy standards, no unverified phone numbers, menu prices,
          opening hours, stock food images, or third-party reviews are published as official facts.
          Confirm the items below with the Umami Nation owner before going live:
        </p>

        <ul className="space-y-3">
          {restaurantConfig.verificationChecklist.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] p-4 flex items-start gap-3"
            >
              {item.verified ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <CircleDashed className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
              )}
              <div>
                <p className="text-sm font-medium text-[var(--ink-cream)]">{item.label}</p>
                <p className="text-xs text-[var(--ink-muted)] mt-0.5">{item.currentStatus}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="rounded-xl border border-[var(--accent-gold)]/25 bg-[var(--bg-ember-card)] p-4 text-xs text-[var(--ink-muted)] space-y-1.5">
          <p className="text-[var(--ink-cream)] font-medium">Instagram & Original Asset Workflow</p>
          <p>
            • Keep client originals in <code className="text-[var(--accent-gold)]">public/media/originals/</code> and
            responsive WebP/AVIF web builds in <code className="text-[var(--accent-gold)]">public/media/optimized/</code>.
          </p>
          <p>
            • Connect public posts via official Meta Instagram embeds or an authorized server-side
            Instagram Graph API proxy (never expose tokens in client JavaScript).
          </p>
        </div>
      </div>
    </div>
  );
};
