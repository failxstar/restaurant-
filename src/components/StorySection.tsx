import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import { BackToHomeBar } from './BackToHomeBar';
import { CurvedHorizon } from './CurvedHorizon';
import { EditorialArtwork } from './EditorialArtwork';

interface StorySectionProps {
  ambienceImage?: string;
  grillImage?: string;
  biryaniImage?: string;
  standalone?: boolean;
  onBackHome?: () => void;
}

const EXPERIENCE_PILLARS = [
  {
    icon: Flame,
    title: 'Craft Over Fire & Spice',
    copy: 'From slow-steamed biryanis and clay-oven tandoori cuts to live charcoal barbecue, every dish is composed around bold aroma and balanced heat.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Built For Shared Tables',
    copy: 'Generous platters, warm breads, and cold faloodas designed for families, friends, and unhurried evening conversations in Karaikudi.',
  },
  {
    icon: Sparkles,
    title: 'Warm Hospitality',
    copy: 'Attentive service and an inviting dining room on 120 Feet Road — presented here in a refined digital identity ready for official brand details.',
  },
];

type QuoteSegment =
  | { type: 'words'; text: string }
  | { type: 'pill'; motif: 'tandoor' | 'biryani' | 'ambience'; image?: string; label: string };

export const StorySection: React.FC<StorySectionProps> = ({
  ambienceImage,
  grillImage,
  biryaniImage,
  standalone = false,
  onBackHome,
}) => {
  const leadRef = useRef<HTMLParagraphElement | null>(null);

  const segments: QuoteSegment[] = [
    { type: 'words', text: '“A contemporary dining room built around ' },
    {
      type: 'pill',
      motif: 'tandoor',
      image: grillImage || '/media/optimized/tandoori-chicken-platter-sm.webp',
      label: 'Tandoor Fire',
    },
    { type: 'words', text: ' bold smoky flavours, generous ' },
    {
      type: 'pill',
      motif: 'biryani',
      image: biryaniImage || '/media/optimized/grand-biryani-parotta-spread-sm.webp',
      label: 'Signature Biryani',
    },
    { type: 'words', text: ' shared platters, and ' },
    {
      type: 'pill',
      motif: 'ambience',
      image: ambienceImage || '/media/optimized/interior-street-booth-dusk-sm.webp',
      label: 'Warm Hospitality',
    },
    { type: 'words', text: ' memorable evenings in Karaikudi.”' },
  ];

  useEffect(() => {
    const lead = leadRef.current;
    if (!lead) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(lead.querySelectorAll<HTMLElement>('.ink-w, .ink-pill'));
    if (calm || standalone) {
      items.forEach((el) => {
        if (el.classList.contains('ink-pill')) {
          el.style.clipPath = 'none';
          const child = el.firstElementChild as HTMLElement | null;
          if (child) child.style.transform = 'scale(1)';
        } else {
          el.style.opacity = '1';
        }
      });
      return;
    }

    const N = items.length;
    const SOFT = 3;
    let ticking = false;

    const update = () => {
      ticking = false;
      const r = lead.getBoundingClientRect();
      const H = window.innerHeight || 800;
      const p = Math.min(Math.max((H * 0.85 - r.top) / (H * 0.3 + r.height), 0), 1);

      items.forEach((el, i) => {
        const t = Math.min(Math.max((p * (N + SOFT) - i) / SOFT, 0), 1);
        if (el.classList.contains('ink-pill')) {
          const open = 50 * (1 - t);
          el.style.clipPath = `inset(0 ${open}% 0 ${open}% round 999px)`;
          const child = el.firstElementChild as HTMLElement | null;
          if (child) child.style.transform = `scale(${1.4 - 0.4 * t})`;
        } else {
          el.style.opacity = String(0.14 + 0.86 * t);
        }
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, [standalone]);

  return (
    <section
      id="story"
      className={`relative z-[4] bg-[var(--bg-charcoal)] text-[var(--ink-cream)] px-[var(--gutter)] ${
        standalone ? 'min-h-screen pt-28 pb-28' : 'py-24 sm:py-32'
      }`}
    >
      {!standalone && <CurvedHorizon fillClassName="text-[var(--bg-charcoal)]" />}

      <div className="max-w-[1440px] mx-auto">
        {standalone && <BackToHomeBar sectionLabel="Our Story" onBackHome={onBackHome} />}

        <div className="text-center max-w-6xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)] mb-8">
            [ 120 Feet Road · Karaikudi ]
          </p>

          <blockquote className="m-0">
            <p
              ref={leadRef}
              className="font-editorial text-[clamp(2.35rem,5.4vw,5.4rem)] leading-[1.04] tracking-[-0.015em] text-balance"
            >
              {segments.map((seg, sIdx) => {
                if (seg.type === 'pill') {
                  return (
                    <span
                      key={`pill-${sIdx}`}
                      className="ink-pill inline-block align-[-0.08em] w-[2.1em] h-[0.82em] mx-[0.06em] rounded-full overflow-hidden border border-[var(--accent-gold)]/35 bg-[var(--bg-ember-card)]"
                    >
                      <span className="block w-full h-full transition-transform duration-500">
                        <EditorialArtwork
                          motif={seg.motif}
                          title={seg.label}
                          imageSrc={seg.image}
                          compact
                        />
                      </span>
                    </span>
                  );
                }

                return seg.text.split(/(\s+)/).map((part, pIdx) =>
                  /^\s+$/.test(part) || !part ? (
                    <React.Fragment key={`ws-${sIdx}-${pIdx}`}>{part}</React.Fragment>
                  ) : (
                    <span key={`w-${sIdx}-${pIdx}`} className="ink-w inline-block">
                      {part}
                    </span>
                  )
                );
              })}
            </p>
            <p className="mt-8 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
              Provisional Brand Narrative · Pending Owner Confirmation
            </p>
          </blockquote>
        </div>

        <div className="mt-20 pt-12 hairline-t grid grid-cols-1 md:grid-cols-3 gap-8">
          {EXPERIENCE_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3"
              >
                <div className="w-10 h-10 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--bg-ember-card)] flex items-center justify-center text-[var(--accent-gold)]">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-editorial text-2xl text-[var(--ink-cream)]">{pillar.title}</h3>
                <p className="text-sm text-[var(--ink-muted)] leading-relaxed max-w-[42ch]">{pillar.copy}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
