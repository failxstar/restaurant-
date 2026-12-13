import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { StaticHeroFallback } from './HeroFallback';
import { restaurantConfig } from '../config/restaurantConfig';
import { HERO_PHOTO_SLIDES, instagramConfig } from '../config/instagramPosts';
import type { PageView } from '../types/navigation';

const HeroCanvas3D = lazy(() =>
  import('./HeroCanvas3D').then((mod) => ({ default: mod.HeroCanvas3D }))
);

interface HeroSectionProps {
  customHeroImage?: string | null;
  onNavigate: (page: PageView) => void;
}

const WORDMARK_TEXT = restaurantConfig.provisionalName.toUpperCase();

function seededRand(i: number): number {
  const x = Math.sin(i * 91.7 + 13.3) * 43758.5453;
  return x - Math.floor(x);
}

export const HeroSection: React.FC<HeroSectionProps> = ({ customHeroImage, onNavigate }) => {
  const pinRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const markRef = useRef<HTMLHeadingElement | null>(null);
  const lineRef = useRef<HTMLSpanElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLAnchorElement | null>(null);
  const [pinEnabled, setPinEnabled] = useState(true);
  const [wordmarkSize, setWordmarkSize] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    if (customHeroImage || HERO_PHOTO_SLIDES.length < 2) return;
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_PHOTO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [customHeroImage]);

  // Responsive mid-stage clearance: 1-line wordmark on md+, 2-line stacked wordmark on phones
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const chars = Array.from(WORDMARK_TEXT);
  const fallMeta = useRef(
    chars.map((_, i) => ({
      delay: seededRand(i) * 0.45,
      tip: (seededRand(i + 40) - 0.5) * 44,
    }))
  );

  useEffect(() => {
    const pin = pinRef.current;
    const hero = heroRef.current;
    const mark = markRef.current;
    const line = lineRef.current;
    if (!pin || !hero || !mark || !line) return;

    const calmMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wideMq = window.matchMedia('(min-width: 861px)');
    let dropDistances: number[] = [];
    let ticking = false;

    const getLetters = () => Array.from(line.querySelectorAll<HTMLSpanElement>('.wm-ch'));

    const fit = () => {
      const letters = getLetters();
      letters.forEach((l) => {
        l.style.transform = '';
        l.style.filter = '';
      });
      line.style.left = '';
      mark.style.fontSize = '100px';

      const cap = hero.offsetHeight * 0.3;
      const lineWidth = line.getBoundingClientRect().width || 1;
      let size = Math.min((100 * mark.clientWidth) / lineWidth, cap);
      mark.style.fontSize = `${size}px`;

      if (wideMq.matches && letters.length > 0) {
        const ctx = document.createElement('canvas').getContext('2d');
        if (ctx) {
          const measureInk = () => {
            ctx.font = getComputedStyle(mark).font;
            const first = letters[0];
            const last = letters[letters.length - 1];
            const a = first.getBoundingClientRect();
            const b = last.getBoundingClientRect();
            const firstMetric = ctx.measureText((first.textContent || '').toUpperCase());
            const lastMetric = ctx.measureText((last.textContent || '').toUpperCase());
            return {
              l: a.left - (firstMetric.actualBoundingBoxLeft || 0),
              r: b.left + (lastMetric.actualBoundingBoxRight || b.width),
            };
          };
          const box0 = mark.getBoundingClientRect();
          const e0 = measureInk();
          const span0 = Math.max(1, e0.r - e0.l);
          size = Math.min((size * box0.width) / span0, cap);
          mark.style.fontSize = `${size}px`;

          const box = mark.getBoundingClientRect();
          const e = measureInk();
          line.style.left = `${(box.left + box.right) / 2 - (e.l + e.r) / 2}px`;
        }
      }

      setWordmarkSize(size);
    };

    const measure = () => {
      const floor = hero.getBoundingClientRect().bottom;
      dropDistances = getLetters().map((l) => {
        const r = l.getBoundingClientRect();
        return floor - r.top + r.height * 0.25 + 24;
      });
    };

    const update = () => {
      ticking = false;
      const cue = cueRef.current;
      if (cue) {
        cue.style.opacity = String(Math.max(0, 1 - window.scrollY / 160));
        cue.style.pointerEvents = window.scrollY > 80 ? 'none' : '';
      }

      if (calmMq.matches) return;
      if (dropDistances.length === 0) measure();

      const travel = (window.innerHeight || 800) * 0.85;
      const p = Math.min(Math.max(-pin.getBoundingClientRect().top / travel, 0), 1);

      getLetters().forEach((l, i) => {
        const meta = fallMeta.current[i] || { delay: 0, tip: 0 };
        const k = Math.min(Math.max((p - meta.delay) / 0.55, 0), 1);
        const g = k * k;
        const drop = dropDistances[i] ?? 260;
        l.style.transform = k
          ? `translateY(${drop * g}px) rotate(${meta.tip * (1 - (1 - k) * (1 - k))}deg)`
          : '';
        l.style.filter = k ? `blur(${(2.5 * k).toFixed(2)}px)` : '';
      });

      if (bgRef.current) {
        bgRef.current.style.filter = p
          ? `blur(${((wideMq.matches ? 6 : 4) * p).toFixed(2)}px)`
          : '';
      }
    };

    const setup = () => {
      const reduced = calmMq.matches;
      setPinEnabled(!reduced);
      fit();
      if (!reduced) {
        measure();
        update();
      } else if (bgRef.current) {
        bgRef.current.style.filter = '';
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', setup);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(setup);
    setup();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', setup);
    };
  }, []);

  return (
    <div
      ref={pinRef}
      style={{ height: pinEnabled ? 'calc(max(100svh, 580px) + 92vh)' : 'auto' }}
      className="relative bg-[var(--bg-obsidian)]"
    >
      <header
        ref={heroRef}
        id="top"
        style={{ '--wm': wordmarkSize ? `${wordmarkSize}px` : '13vw' } as React.CSSProperties}
        className={`${pinEnabled ? 'sticky top-0' : 'relative'} h-[100svh] min-h-[580px] overflow-hidden bg-[var(--bg-obsidian)] text-[var(--ink-cream)]`}
      >
        {/* Full-bleed atmospheric photo crossfade using Umami Nation's real photographs */}
        <div ref={bgRef} className="absolute inset-0 z-0 will-change-[filter]">
          {customHeroImage ? (
            <img
              src={customHeroImage}
              alt="Umami Nation culinary presentation"
              className="w-full h-full object-cover scale-[1.04]"
            />
          ) : (
            HERO_PHOTO_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.label}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1400ms] ease-out ${
                  idx === slideIdx ? 'opacity-100 scale-[1.04]' : 'opacity-0 scale-[1.08]'
                }`}
              />
            ))
          )}
          <div
            className="absolute inset-0"
            style={{
              background: 'var(--hero-veil)',
            }}
          />
        </div>

        {/* Seamless full-bleed Three.js ambient spice & ember depth field (no boxed UI) */}
        <Suspense fallback={<StaticHeroFallback />}>
          <HeroCanvas3D />
        </Suspense>

        {/* Mid-stage asymmetric editorial grid matching reference `.hero-mid` */}
        <div
          className="absolute z-10 left-[var(--gutter)] right-[var(--gutter)] grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-[13px]"
          style={{
            bottom: isMobile
              ? 'calc(10svh + 1.9 * var(--wm, 18vw) + 22px)'
              : 'calc(11vh + 1.05 * var(--wm, 13vw) + 28px)',
          }}
        >
          <p className="hidden md:block md:col-span-3 text-[var(--ink-muted)] leading-snug">
            {restaurantConfig.location.street}
            <br />
            {restaurantConfig.location.city}, {restaurantConfig.location.state}
          </p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-6 space-y-4"
          >
            <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              {restaurantConfig.tagline}
            </p>
            <p className="font-editorial text-[clamp(1.45rem,2.4vw,2.2rem)] leading-[1.18] text-[var(--ink-cream)] max-w-[34ch]">
              {restaurantConfig.supportingCopy}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href="#/menu"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('menu');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-gold-hover)] transition-colors shadow-[0_10px_30px_color-mix(in_srgb,var(--accent-gold)_30%,transparent)]"
              >
                <span>View Menu</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </motion.a>
              <motion.a
                whileTap={{ scale: 0.96 }}
                href="#/reserve"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('reserve');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--line-strong)] bg-[var(--bg-glass-chip)]/60 backdrop-blur-sm text-[var(--ink-cream)] text-xs font-medium hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors"
              >
                <span>Reserve a Table</span>
              </motion.a>
            </div>

            {/* Interactive dish slide switcher (especially engaging on phones) */}
            {!customHeroImage && (
              <div className="pt-2 space-y-2 max-w-sm">
                <div className="flex items-center gap-1.5">
                  {HERO_PHOTO_SLIDES.map((s, idx) => (
                    <button
                      key={s.src}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Show ${s.label}`}
                      className="relative h-1 flex-1 rounded-full bg-[var(--ink-cream)]/20 overflow-hidden cursor-pointer"
                    >
                      {idx === slideIdx && (
                        <motion.span
                          key={`bar-${slideIdx}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 5.2, ease: 'linear' }}
                          style={{ transformOrigin: '0% 50%' }}
                          className="absolute inset-0 bg-[var(--accent-gold)]"
                        />
                      )}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={HERO_PHOTO_SLIDES[slideIdx].label}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="text-[11px] uppercase tracking-[0.12em] text-[var(--accent-gold)]"
                  >
                    {HERO_PHOTO_SLIDES[slideIdx].label}
                  </motion.p>
                </AnimatePresence>
              </div>
            )}
          </motion.div>

          <div className="hidden md:flex md:col-span-3 justify-end">
            <a
              href={instagramConfig.officialProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--ink-cream)]/85 hover:text-[var(--accent-gold)] transition-colors"
            >
              <span>@umami_nation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Monumental fitted wordmark whose letters scatter & sink on scroll */}
        <h1
          ref={markRef}
          aria-label={restaurantConfig.provisionalName}
          className="font-editorial uppercase whitespace-nowrap text-center absolute z-10 left-[var(--gutter)] right-[var(--gutter)] bottom-[11vh] leading-[0.82] tracking-[-0.02em] select-none pointer-events-none"
        >
          <span ref={lineRef} className="relative inline-block" aria-hidden="true">
            {chars.map((ch, i) =>
              ch === ' ' ? (
                <React.Fragment key={`sp-${i}`}>
                  {' '}
                  <br className="md:hidden" />
                </React.Fragment>
              ) : (
                <span key={`ch-${i}`} className="wm-ch inline-block will-change-transform">
                  {ch}
                </span>
              )
            )}
          </span>
        </h1>

        <a
          ref={cueRef}
          href="#story"
          aria-label="Scroll down"
          className="absolute z-10 left-1/2 -translate-x-1/2 bottom-6 flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-cream)]/85 hover:text-[var(--accent-gold)] transition-colors"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </a>
      </header>
    </div>
  );
};
