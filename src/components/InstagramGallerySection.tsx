import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Maximize2,
  ShieldAlert,
  Upload,
  X,
} from 'lucide-react';
import {
  INSTAGRAM_GALLERY_SLOTS,
  instagramConfig,
  type InstagramMediaSlot,
} from '../config/instagramPosts';
import { BackToHomeBar } from './BackToHomeBar';
import { EditorialArtwork } from './EditorialArtwork';
import { EditorialHeading } from './EditorialHeading';
import { InstagramIcon } from './InstagramIcon';

interface InstagramGallerySectionProps {
  slotImages: Record<string, string | undefined>;
  onUploadSlotImage: (slotId: string, objectUrl: string) => void;
  onSetAsHeroImage: (objectUrl: string) => void;
  standalone?: boolean;
  onBackHome?: () => void;
}

const SUBJECT_FILTERS: ('All' | InstagramMediaSlot['subjectCategory'])[] = [
  'All',
  'Signature Dishes',
  'Biryani & Mandi',
  'Tandoori & Grill',
  'Ambience & Interior',
  'Desserts & Shakes',
];

// Parallax drift coordinates matching reference `#space.drift` (desktop + mobile 2-column layout)
const DRIFT_SPOTS: {
  y: number;
  x: number;
  w: number;
  speed: number;
  mx: number;
  mw: number;
}[] = [
  { y: 52, x: 7, w: 22, speed: 0.14, mx: 4, mw: 44 },
  { y: 74, x: 68, w: 21, speed: -0.06, mx: 52, mw: 44 },
  { y: 106, x: 37, w: 20, speed: 0.16, mx: 6, mw: 44 },
  { y: 134, x: 75, w: 19, speed: 0.08, mx: 51, mw: 44 },
  { y: 164, x: 10, w: 21, speed: -0.05, mx: 4, mw: 44 },
  { y: 194, x: 56, w: 21, speed: 0.14, mx: 52, mw: 44 },
  { y: 224, x: 20, w: 22, speed: 0.06, mx: 5, mw: 44 },
  { y: 254, x: 67, w: 21, speed: -0.04, mx: 51, mw: 44 },
  { y: 284, x: 9, w: 19, speed: 0.12, mx: 4, mw: 44 },
  { y: 314, x: 48, w: 20, speed: -0.06, mx: 52, mw: 44 },
  { y: 344, x: 74, w: 20, speed: 0.1, mx: 6, mw: 44 },
  { y: 374, x: 22, w: 20, speed: 0.05, mx: 51, mw: 44 },
];

export const InstagramGallerySection: React.FC<InstagramGallerySectionProps> = ({
  slotImages,
  onUploadSlotImage,
  onSetAsHeroImage,
  standalone = false,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<'All' | InstagramMediaSlot['subjectCategory']>('All');
  const [lightboxSlot, setLightboxSlot] = useState<InstagramMediaSlot | null>(null);
  const [driftActive, setDriftActive] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadTargetSlotId, setUploadTargetSlotId] = useState<string | null>(null);
  const driftSectionRef = useRef<HTMLDivElement | null>(null);
  const driftItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const visibleSlots = useMemo(() => {
    if (filter === 'All') return INSTAGRAM_GALLERY_SLOTS;
    return INSTAGRAM_GALLERY_SLOTS.filter((s) => s.subjectCategory === filter);
  }, [filter]);

  // Official Meta Instagram Embeds script loader
  useEffect(() => {
    if (instagramConfig.officialEmbedUrls.length === 0) return;
    const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://www.instagram.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    } else {
      const igWindow = window as unknown as { instgrm?: { Embeds?: { process?: () => void } } };
      igWindow.instgrm?.Embeds?.process?.();
    }
  }, []);

  // Enable pinned center drift stage on BOTH desktop and phone when viewing "All" on Home page
  useEffect(() => {
    const phoneMq = window.matchMedia('(max-width: 767px)');
    const calmMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const check = () => {
      setIsMobile(phoneMq.matches);
      setDriftActive(!standalone && filter === 'All' && !calmMq.matches);
    };
    check();
    phoneMq.addEventListener('change', check);
    calmMq.addEventListener('change', check);
    return () => {
      phoneMq.removeEventListener('change', check);
      calmMq.removeEventListener('change', check);
    };
  }, [filter, standalone]);

  // Touch / non-hover screens: morph gallery frames into pill shape as they pass center
  useEffect(() => {
    if (!window.matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>('#gallery .editorial-pill-frame'));
    if (cards.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.target.classList.toggle('in-view', entry.isIntersecting));
      },
      { rootMargin: '-40% 0px -40% 0px' }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, [filter, driftActive, standalone]);

  // Parallax scroll loop for drift items (desktop + gentler 0.42x speed on phones)
  useEffect(() => {
    if (!driftActive) return;
    const section = driftSectionRef.current;
    if (!section) return;

    const phoneMq = window.matchMedia('(max-width: 767px)');
    let ticking = false;
    const update = () => {
      ticking = false;
      const r = section.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const travelled = -r.top;
      const k = phoneMq.matches ? 0.42 : 1;
      driftItemRefs.current.forEach((el, i) => {
        if (!el) return;
        const speed = DRIFT_SPOTS[i]?.speed ?? 0.08;
        el.style.transform = `translateY(${-travelled * speed * k}px)`;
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
  }, [driftActive]);

  const handleTriggerUpload = (slotId: string) => {
    setUploadTargetSlotId(slotId);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !uploadTargetSlotId) return;
    const url = URL.createObjectURL(file);
    onUploadSlotImage(uploadTargetSlotId, url);
    e.target.value = '';
  };

  const renderSlotCard = (slot: InstagramMediaSlot) => {
    const activeImg = slotImages[slot.id] || slot.optimizedSmSrc || slot.optimizedImageSrc;
    const aspectClass =
      slot.aspect === 'portrait'
        ? 'aspect-[4/5]'
        : slot.aspect === 'landscape'
          ? 'aspect-[4/3]'
          : 'aspect-square';
    const rx = slot.aspect === 'landscape' ? '37.5%' : '50%';
    const ry = slot.aspect === 'portrait' ? '40%' : '50%';

    return (
      <article className="group rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)]/95 backdrop-blur-sm p-3 transition-colors hover:border-[var(--accent-gold)]/45 shadow-[0_18px_48px_rgba(0,0,0,0.45)]">
        <div
          onClick={() => setLightboxSlot(slot)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setLightboxSlot(slot);
            }
          }}
          aria-label={`Open lightbox for ${slot.title}`}
          style={{ '--rx': rx, '--ry': ry } as React.CSSProperties}
          className={`relative w-full ${aspectClass} editorial-pill-frame cursor-pointer bg-[var(--bg-ember-card)]`}
        >
          <EditorialArtwork
            motif={slot.motif}
            title={slot.title}
            imageSrc={activeImg}
            alt={slot.altText}
            badgeText={activeImg ? 'Client / @umami_nation' : '@umami_nation Post Slot'}
          />

          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--bg-glass-chip)] text-[var(--ink-cream)] border border-[var(--line-hairline)]">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        <div className="pt-2.5 sm:pt-3.5 px-1 pb-1 flex flex-col gap-1.5 sm:gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)] truncate">
              {slot.subjectCategory}
            </span>
            <button
              type="button"
              onClick={() => handleTriggerUpload(slot.id)}
              className="hidden sm:inline-flex items-center gap-1 text-[11px] text-[var(--ink-muted)] hover:text-[var(--ink-cream)] cursor-pointer shrink-0"
            >
              <Upload className="w-3 h-3" />
              <span>Preview Photo</span>
            </button>
          </div>

          <h3 className="font-editorial text-lg sm:text-2xl text-[var(--ink-cream)] leading-tight">{slot.title}</h3>
          <p className="hidden sm:block text-xs text-[var(--ink-muted)] leading-relaxed">{slot.caption}</p>

          {slot.instagramPostUrl && (
            <a
              href={slot.instagramPostUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-[var(--accent-gold)] hover:underline underline-offset-4 mt-1"
            >
              <span>View original Instagram post</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </article>
    );
  };

  return (
    <section
      id="gallery"
      className={`relative bg-[var(--bg-obsidian)] text-[var(--ink-cream)] ${
        standalone ? 'min-h-screen' : 'hairline-t'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
        aria-label="Upload client photograph for local presentation preview"
      />

      {/* Top controls & authenticity notice */}
      <div
        className={`max-w-[1440px] mx-auto px-[var(--gutter)] relative z-20 ${
          standalone ? 'pt-28' : 'pt-20 sm:pt-24'
        }`}
      >
        {standalone && <BackToHomeBar sectionLabel="Instagram & Experience" onBackHome={onBackHome} />}
        <div className="mb-6 rounded-2xl border border-[var(--accent-gold)]/25 bg-[var(--bg-charcoal)] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-[var(--accent-gold)] shrink-0 mt-0.5" />
            <div className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
              <strong className="text-[var(--ink-cream)] font-medium">Original Umami Nation Gallery:</strong>{' '}
              Displaying client-supplied restaurant photography alongside{' '}
              <a
                href={instagramConfig.officialProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-gold)] underline underline-offset-4"
              >
                @umami_nation
              </a>
              . Originals are preserved separately from optimized WebP builds; click any frame for
              lightbox inspection or to test additional photos.
            </div>
          </div>

          <a
            href={instagramConfig.officialProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink-cream)] text-[var(--bg-obsidian)] text-xs font-medium hover:bg-[var(--accent-gold)] transition-colors"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Follow @umami_nation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Subject filter tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 hairline-b">
          {SUBJECT_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)] border-[var(--accent-gold)] font-medium'
                    : 'border-[var(--line-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-cream)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Official Meta Instagram Embeds (when owner supplies public post URLs) */}
        {instagramConfig.officialEmbedUrls.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {instagramConfig.officialEmbedUrls.map((postUrl) => (
              <div
                key={postUrl}
                className="rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] p-3 overflow-hidden min-h-[380px] flex items-center justify-center"
              >
                <blockquote
                  className="instagram-media w-full"
                  data-instgrm-captioned
                  data-instgrm-permalink={postUrl}
                  data-instgrm-version="14"
                  style={{ margin: 0, width: '100%', minWidth: '100%' }}
                >
                  <a href={postUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-[var(--accent-gold)]">
                    View @umami_nation post on Instagram
                  </a>
                </blockquote>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Pinned Center Drift Stage (desktop & phone, matching reference `#space.drift`) */}
      {driftActive ? (
        <div
          ref={driftSectionRef}
          className="relative"
          style={{ height: isMobile ? '490vh' : '445vh', overflow: 'clip' }}
        >
          <div className="sticky top-0 z-[1] h-[100svh] grid place-items-center text-center px-[var(--gutter)] pointer-events-none">
            <div className="max-w-4xl">
              <EditorialHeading
                eyebrow="Restaurant Experience & @umami_nation"
                title="From Our Kitchen & Table"
                className="font-editorial text-[clamp(2.8rem,8.5vw,8.5rem)] leading-[0.95] tracking-[-0.02em]"
              />
              <p className="mt-5 text-xs sm:text-sm text-[var(--ink-muted)] max-w-[40ch] mx-auto leading-relaxed">
                Tandoori fire, shared biryanis, late-evening platters, and warm family hospitality
                on 120 Feet Road, Karaikudi.
              </p>
            </div>
          </div>

          <div className="absolute inset-0 z-[2] pointer-events-none">
            {visibleSlots.map((slot, idx) => {
              const spot = DRIFT_SPOTS[idx % DRIFT_SPOTS.length];
              return (
                <div
                  key={slot.id}
                  ref={(el) => {
                    driftItemRefs.current[idx] = el;
                  }}
                  style={{
                    left: `${isMobile ? spot.mx : spot.x}vw`,
                    top: `${isMobile ? spot.y * 1.12 : spot.y}vh`,
                    width: `${isMobile ? spot.mw : spot.w}vw`,
                  }}
                  className="absolute pointer-events-auto will-change-transform"
                >
                  {renderSlotCard(slot)}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="max-w-[1440px] mx-auto py-16 sm:py-20 px-[var(--gutter)]">
          <div className="mb-12">
            <EditorialHeading
              eyebrow="Restaurant Experience & @umami_nation"
              title="From Our Kitchen & Table"
              immediate={standalone}
              className="font-editorial text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]"
            />
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleSlots.map((slot) => (
              <div key={slot.id} className="break-inside-avoid">
                {renderSlotCard(slot)}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxSlot && (
        <div
          className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSlot.title}
          onClick={() => setLightboxSlot(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxSlot(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[var(--bg-glass-chip)] border border-[var(--line-hairline)] text-[var(--ink-cream)] flex items-center justify-center hover:border-[var(--accent-gold)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 aspect-square md:aspect-auto md:min-h-[420px] bg-[var(--bg-obsidian)]">
                <EditorialArtwork
                  motif={lightboxSlot.motif}
                  title={lightboxSlot.title}
                  imageSrc={slotImages[lightboxSlot.id] || lightboxSlot.optimizedImageSrc}
                  alt={lightboxSlot.altText}
                  badgeText={
                    slotImages[lightboxSlot.id] || lightboxSlot.optimizedImageSrc
                      ? 'Client Photograph Preview'
                      : 'Awaiting @umami_nation Post'
                  }
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    {lightboxSlot.subjectCategory}
                  </span>
                  <h3 className="font-editorial text-3xl text-[var(--ink-cream)] leading-tight">
                    {lightboxSlot.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{lightboxSlot.caption}</p>
                </div>

                <div className="space-y-2.5 pt-4 border-t border-[var(--line-hairline)]">
                  <button
                    type="button"
                    onClick={() => handleTriggerUpload(lightboxSlot.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Load Client Photo Into This Slot</span>
                  </button>

                  {slotImages[lightboxSlot.id] && (
                    <button
                      type="button"
                      onClick={() => {
                        const img = slotImages[lightboxSlot.id];
                        if (img) onSetAsHeroImage(img);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[var(--line-strong)] text-[var(--ink-cream)] text-xs hover:border-[var(--accent-gold)] cursor-pointer"
                    >
                      Use This Photo in Hero Preview
                    </button>
                  )}

                  <a
                    href={lightboxSlot.instagramPostUrl || instagramConfig.officialProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[var(--line-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-cream)] text-xs"
                  >
                    <InstagramIcon className="w-3.5 h-3.5" />
                    <span>
                      {lightboxSlot.instagramPostUrl
                        ? 'Open Post on Instagram'
                        : 'Open @umami_nation on Instagram'}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
