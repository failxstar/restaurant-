import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Info } from 'lucide-react';
import type { MenuDish } from '../data/menuData';
import { BackToHomeBar } from './BackToHomeBar';
import { EditorialArtwork } from './EditorialArtwork';
import { EditorialHeading } from './EditorialHeading';

interface SignatureDishesSectionProps {
  dishes: MenuDish[];
  slotImages: Record<string, string | undefined>;
  onSelectDishForMenu?: (category: MenuDish['category']) => void;
  standalone?: boolean;
  onBackHome?: () => void;
}

/**
 * Scroll-stack signature showcase matching the reference `#kitchen` deck-of-cards transition:
 * one sticky frame holds still while each next signature plate wipes up from below,
 * scaling down and subtly dimming covered plates underneath.
 */
export const SignatureDishesSection: React.FC<SignatureDishesSectionProps> = ({
  dishes,
  slotImages,
  onSelectDishForMenu,
  standalone = false,
  onBackHome,
}) => {
  const signatureDishes = useMemo(
    () =>
      dishes
        .filter((d) => d.isSignatureLead)
        .sort((a, b) => (a.signatureOrder ?? 99) - (b.signatureOrder ?? 99)),
    [dishes]
  );

  const stackRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const stack = stackRef.current;
    const frame = frameRef.current;
    if (!stack || !frame || signatureDishes.length < 2) return;

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const phoneMq = window.matchMedia('(max-width: 767px)');
    const cards = Array.from(frame.querySelectorAll<HTMLElement>('.ss-card'));
    if (calm) {
      cards.forEach((c) => {
        c.style.transform = '';
        c.style.filter = '';
      });
      return;
    }

    const clamp = (t: number) => Math.min(Math.max(t, 0), 1);
    const ease = (t: number) => t * t * (3 - 2 - 2 * t + 2) * 0 + t * t * (3 - 2 * t);
    let ticking = false;

    const size = () => {
      const split = stack.parentElement;
      const copy = copyRef.current;
      if (!split || !copy || phoneMq.matches) {
        stack.style.removeProperty('--frame');
        return;
      }
      const topPx = parseFloat(getComputedStyle(frame).top) || 96;
      const room = window.innerHeight - topPx - 28;
      const h = Math.min(Math.max(copy.offsetHeight, 460), room);
      stack.style.setProperty('--frame', `${Math.round(h)}px`);
    };

    const update = () => {
      ticking = false;
      const step = (window.innerHeight || 800) * (phoneMq.matches ? 0.46 : 0.62);
      const frameTop = parseFloat(getComputedStyle(frame).top) || 88;
      const scrolled = frameTop - stack.getBoundingClientRect().top;
      const progress = cards.map((_, i) =>
        i === 0 ? 1 : clamp((scrolled - (i - 1) * step) / step)
      );

      let current = 0;
      cards.forEach((c, i) => {
        if (progress[i] > 0.45) current = i;
        const covered = progress.slice(i + 1).reduce((a, b) => a + b, 0);
        const y = i === 0 ? 0 : (1 - ease(progress[i])) * 100;
        c.style.transform = `translateY(${y}%) scale(${1 - 0.05 * covered})`;
        c.style.filter = covered ? `brightness(${1 - 0.14 * Math.min(covered, 2)})` : '';
      });

      setActiveIndex(current);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', () => {
      size();
      update();
    });
    size();
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [signatureDishes.length]);

  const scrollToCard = (idx: number) => {
    const stack = stackRef.current;
    const frame = frameRef.current;
    if (!stack || !frame) return;
    const phoneMq = window.matchMedia('(max-width: 767px)');
    const step = (window.innerHeight || 800) * (phoneMq.matches ? 0.46 : 0.62);
    const frameTop = parseFloat(getComputedStyle(frame).top) || 88;
    const stackPageTop = window.scrollY + stack.getBoundingClientRect().top;
    const targetScroll = stackPageTop - frameTop + idx * step + 12;
    window.scrollTo({ top: Math.max(0, targetScroll), behavior: 'smooth' });
  };

  if (signatureDishes.length === 0) return null;

  return (
    <section
      id="signatures"
      className={`relative bg-[var(--bg-obsidian)] text-[var(--ink-cream)] px-[var(--gutter)] ${
        standalone ? 'min-h-screen pt-28 pb-28' : 'py-24 sm:py-32 hairline-t'
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        {standalone && <BackToHomeBar sectionLabel="Signature Plates" onBackHome={onBackHome} />}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left (second on mobile so title + list appear first, matching reference): Scroll-stacked deck */}
          <div
            ref={stackRef}
            className="order-2 md:order-1 md:col-span-5"
            style={
              {
                '--frame': 'min(54svh, 580px)',
                '--step': '48svh',
                height: `calc(var(--frame) + ${signatureDishes.length - 1} * var(--step))`,
              } as React.CSSProperties
            }
          >
            <div
              ref={frameRef}
              className="sticky top-22 md:top-24 overflow-hidden rounded-xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)]"
              style={{ height: 'var(--frame)' }}
            >
              {signatureDishes.map((dish, i) => {
                const dishImage =
                  dish.image || (dish.mediaSlotId ? slotImages[dish.mediaSlotId] : undefined);
                const motif =
                  dish.id === 'tandoori-chicken'
                    ? 'tandoor'
                    : dish.id === 'malabar-chicken-biryani'
                      ? 'biryani'
                      : dish.id === 'zumbalaka-platter'
                        ? 'platter'
                        : dish.id === 'arabian-mandi'
                          ? 'mandi'
                          : 'grill';

                return (
                  <figure
                    key={dish.id}
                    style={{ zIndex: i + 1 }}
                    className="ss-card absolute inset-0 m-0 bg-[var(--bg-charcoal)] will-change-[transform,filter]"
                  >
                    <EditorialArtwork
                      motif={motif}
                      title={dish.name}
                      imageSrc={dishImage}
                      badgeText={dishImage ? 'Client / Instagram Photo' : 'Awaiting @umami_nation Photo'}
                    />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-[var(--bg-glass-chip)] backdrop-blur-sm border border-[var(--line-hairline)] text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                        {dish.category}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[var(--bg-glass-chip)] backdrop-blur-sm border border-[var(--line-hairline)] text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                        {dish.priceLabel || (dish.price !== null ? `₹${dish.price}` : 'Price on confirmation')}
                      </span>
                    </div>
                  </figure>
                );
              })}
            </div>
          </div>

          {/* Right (first on mobile): Sticky editorial heading & hairline dish ledger */}
          <div ref={copyRef} className="order-1 md:order-2 md:col-span-7 md:sticky md:top-24 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <EditorialHeading
                eyebrow="Curated Research Leads · Configurable Section"
                title="Signature Plates"
                immediate={standalone}
                className="font-editorial text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]"
              />
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-gold)]/25 bg-[var(--bg-charcoal)] px-4 py-3 text-xs text-[var(--ink-muted)]">
              <Info className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
              <span>
                Scroll through the stacked cards or inspect each plate below. These research leads
                remain configurable pending owner confirmation of the live menu.
              </span>
            </div>

            {/* Mobile Quick-Jump Dish Pills */}
            <div className="flex md:hidden items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {signatureDishes.map((dish, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={`jump-${dish.id}`}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    className={`shrink-0 px-3.5 py-2 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)] border-transparent'
                        : 'bg-[var(--bg-charcoal)] text-[var(--ink-muted)] border-[var(--line-hairline)]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')} · {dish.name}
                  </button>
                );
              })}
            </div>

            <ul className="hairline-t">
              {signatureDishes.map((dish, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.li
                    key={dish.id}
                    initial={standalone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => scrollToCard(idx)}
                    className={`hairline-b py-5 px-3 transition-colors cursor-pointer ${
                      isActive ? 'bg-[var(--bg-ember-card)]' : 'hover:bg-[var(--bg-hover-row)]'
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 sm:gap-6 items-baseline">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-mono text-[var(--accent-gold)] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-editorial text-2xl sm:text-3xl text-[var(--ink-cream)]">
                          {dish.name}
                        </span>
                      </div>
                      <span className="text-xs text-[var(--ink-muted)]">
                        {dish.signatureSubtitle || dish.category}
                      </span>
                    </div>

                    <p className="mt-2 sm:pl-8 text-sm text-[var(--ink-muted)] leading-relaxed max-w-[56ch]">
                      {dish.description}
                    </p>

                    <div className="mt-3 sm:pl-8 flex items-center justify-between text-xs">
                      <span className="text-[var(--accent-ember)] text-[11px] uppercase tracking-[0.12em]">
                        Provisional Signature Lead
                      </span>
                      {onSelectDishForMenu && (
                        <a
                          href="#/menu"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            onSelectDishForMenu(dish.category);
                          }}
                          className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline underline-offset-4"
                        >
                          <span>View in {dish.category}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
