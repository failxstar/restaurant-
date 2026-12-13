import React from 'react';
import { Camera } from 'lucide-react';
import type { InstagramMediaSlot } from '../config/instagramPosts';

interface EditorialArtworkProps {
  motif: InstagramMediaSlot['motif'];
  title: string;
  imageSrc?: string;
  alt?: string;
  badgeText?: string;
  className?: string;
  compact?: boolean;
}

/**
 * Renders either the client's verified/uploaded photograph or a bespoke
 * dark-studio architectural motif explicitly marked as an awaiting photo slot.
 */
export const EditorialArtwork: React.FC<EditorialArtworkProps> = ({
  motif,
  title,
  imageSrc,
  alt,
  badgeText = 'Awaiting Client / IG Photo',
  className = '',
  compact = false,
}) => {
  if (imageSrc) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[var(--bg-charcoal)] ${className}`}>
        <img
          src={imageSrc}
          alt={alt || title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[var(--artwork-bg)] select-none ${className}`}
      aria-label={alt || `${title} placeholder slot`}
    >
      {/* Subtle warm radial glow */}
      <div
        className="absolute inset-0 opacity-85"
        style={{
          background:
            motif === 'tandoor' || motif === 'grill'
              ? 'radial-gradient(circle at 50% 42%, color-mix(in srgb, var(--accent-ember) 22%, transparent), var(--artwork-bg) 72%)'
              : motif === 'falooda'
                ? 'radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent-gold) 20%, transparent), var(--artwork-bg) 72%)'
                : 'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--accent-gold) 18%, transparent), var(--artwork-bg) 72%)',
        }}
      />

      {/* Fine editorial grid lines */}
      <svg
        className="absolute inset-0 w-full h-full text-[var(--artwork-grid)]"
        viewBox="0 0 400 400"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="200" cy="185" r="126" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 5" />
        <circle cx="200" cy="185" r="92" stroke="var(--accent-gold)" strokeOpacity="0.45" strokeWidth="1" />

        {motif === 'tandoor' && (
          <g stroke="var(--accent-ember)" strokeOpacity="0.8" strokeWidth="1.2">
            <path d="M148 232 C148 165, 252 165, 252 232" />
            <path d="M168 188 Q200 112 232 188" stroke="var(--accent-gold)" />
            <path d="M200 105 C192 128, 210 140, 200 162" stroke="var(--accent-ember)" />
            <line x1="136" y1="240" x2="264" y2="240" stroke="currentColor" />
          </g>
        )}

        {(motif === 'biryani' || motif === 'mandi') && (
          <g stroke="var(--accent-gold)" strokeOpacity="0.8" strokeWidth="1.2">
            <ellipse cx="200" cy="196" rx="82" ry="26" />
            <path d="M126 196 C126 244, 274 244, 274 196" />
            <path d="M158 172 C175 152, 225 152, 242 172" stroke="var(--accent-ember)" />
            <path d="M185 138 Q192 124 185 112 M205 134 Q212 118 205 104 M222 140 Q228 126 222 116" stroke="var(--ink-cream)" strokeOpacity="0.45" />
          </g>
        )}

        {(motif === 'platter' || motif === 'grill') && (
          <g stroke="var(--accent-gold)" strokeOpacity="0.8" strokeWidth="1.2">
            <rect x="114" y="148" width="172" height="76" rx="38" />
            <circle cx="160" cy="186" r="18" stroke="var(--accent-ember)" />
            <circle cx="200" cy="186" r="22" />
            <circle cx="240" cy="186" r="18" stroke="var(--accent-ember)" />
            <line x1="130" y1="242" x2="270" y2="242" stroke="currentColor" />
          </g>
        )}

        {(motif === 'ambience' || motif === 'interior') && (
          <g stroke="var(--accent-gold)" strokeOpacity="0.78" strokeWidth="1.2">
            <path d="M132 250 L132 150 A68 68 0 0 1 268 150 L268 250" />
            <line x1="106" y1="250" x2="294" y2="250" stroke="currentColor" />
            <circle cx="200" cy="146" r="16" stroke="var(--accent-ember)" />
            <line x1="200" y1="82" x2="200" y2="130" stroke="currentColor" />
          </g>
        )}

        {motif === 'falooda' && (
          <g stroke="var(--accent-gold)" strokeOpacity="0.8" strokeWidth="1.2">
            <path d="M170 116 L230 116 L216 218 L184 218 Z" />
            <line x1="200" y1="218" x2="200" y2="250" />
            <ellipse cx="200" cy="252" rx="32" ry="6" />
            <circle cx="200" cy="112" r="16" stroke="var(--accent-ember)" />
            <line x1="212" y1="82" x2="196" y2="165" stroke="var(--ink-cream)" strokeOpacity="0.5" />
          </g>
        )}
      </svg>

      {!compact && (
        <div
          className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2"
          style={{
            background:
              'linear-gradient(to top, var(--bg-obsidian) 0%, color-mix(in srgb, var(--bg-obsidian) 45%, transparent) 60%, transparent 100%)',
          }}
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)] font-medium">
              <Camera className="w-3 h-3" />
              {badgeText}
            </span>
            <p className="font-editorial text-lg text-[var(--ink-cream)] leading-tight mt-0.5">{title}</p>
          </div>
        </div>
      )}
    </div>
  );
};
