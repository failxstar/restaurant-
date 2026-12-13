import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { InstagramIcon } from './InstagramIcon';
import { BackToHomeBar } from './BackToHomeBar';
import { EditorialHeading } from './EditorialHeading';
import { buildWhatsAppUrl, restaurantConfig } from '../config/restaurantConfig';
import { instagramConfig } from '../config/instagramPosts';

interface VisitFooterSectionProps {
  onOpenChecklist: () => void;
  standalone?: boolean;
  onBackHome?: () => void;
}

export const VisitFooterSection: React.FC<VisitFooterSectionProps> = ({
  onOpenChecklist,
  standalone = false,
  onBackHome,
}) => {
  const { verifiedReviews, location, contact, provisionalName } = restaurantConfig;
  const markRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const fitMark = () => {
      const box = markRef.current;
      const span = textRef.current;
      if (!box || !span) return;
      box.style.fontSize = '100px';
      const w = box.clientWidth;
      const sw = span.offsetWidth || 1;
      box.style.fontSize = `${(100 * w) / sw}px`;
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(fitMark);
    window.addEventListener('resize', fitMark);
    fitMark();
    return () => window.removeEventListener('resize', fitMark);
  }, []);

  return (
    <>
      {/* Conditional Customer Reviews Section: only displayed if genuine, owner-verified reviews exist */}
      {verifiedReviews.length > 0 && (
        <section
          id="reviews"
          className="bg-[var(--bg-obsidian)] text-[var(--ink-cream)] py-20 px-[var(--gutter)] hairline-t"
        >
          <div className="max-w-[1440px] mx-auto">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)] mb-3">
              Verified Guest Voices
            </p>
            <h2 className="font-editorial text-4xl sm:text-6xl mb-10">Words from Our Tables</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {verifiedReviews.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] p-6 space-y-4"
                >
                  <p className="text-sm text-[var(--ink-cream)] leading-relaxed">“{rev.quote}”</p>
                  <footer className="text-xs text-[var(--ink-muted)]">
                    {rev.author}
                    {rev.source ? ` · ${rev.source}` : ''}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      <footer
        id="visit"
        className={`relative bg-[var(--bg-obsidian)] text-[var(--ink-cream)] pb-24 lg:pb-10 px-[var(--gutter)] overflow-clip ${
          standalone ? 'min-h-screen pt-28' : 'pt-20 sm:pt-28 hairline-t'
        }`}
      >
        <div className="max-w-[1440px] mx-auto">
          {standalone && <BackToHomeBar sectionLabel="Contact & Location" onBackHome={onBackHome} />}
          {/* Top Visit Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 hairline-b">
            <div className="lg:col-span-5 space-y-4">
              <EditorialHeading
                eyebrow="Contact & Location · Karaikudi"
                title="Visit Us on 120 Feet Road"
                immediate={standalone}
                className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.02em]"
              />
              <p className="text-sm text-[var(--ink-muted)] max-w-[40ch] leading-relaxed">
                Address, phone, WhatsApp, and opening hours shown in this demo should be verified
                with the Umami Nation owner prior to public launch.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `Hello ${provisionalName}, I would like directions / dining information.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--line-strong)] text-[var(--ink-cream)] text-xs font-medium hover:border-[var(--accent-gold)] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-2">
              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Address
                </p>
                <p className="font-editorial text-2xl leading-snug text-[var(--ink-cream)]">
                  {location.street}
                  <br />
                  {location.city}, {location.state}
                  <br />
                  {location.country}
                </p>
                <span className="inline-block text-[11px] text-[var(--ink-dim)]">
                  Exact landmark pending owner confirmation
                </span>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Phone & WhatsApp
                </p>
                {contact.phoneHref ? (
                  <a
                    href={contact.phoneHref}
                    className="block font-editorial text-2xl text-[var(--ink-cream)] hover:text-[var(--accent-gold)]"
                  >
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <p className="font-editorial text-2xl text-[var(--ink-cream)]">{contact.phoneDisplay}</p>
                )}
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  Unverified numbers are intentionally omitted until supplied by the owner.
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Hours & Social
                </p>
                <p className="font-editorial text-2xl text-[var(--ink-cream)]">{contact.openingHours}</p>
                <a
                  href={instagramConfig.officialProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)] hover:underline underline-offset-4 pt-1"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{contact.instagramHandle || 'Instagram Profile Link'}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Monumental Auto-Fitted Editorial Wordmark */}
          <div className="pt-12 pb-6">
            <div
              ref={markRef}
              aria-hidden="true"
              className="font-editorial leading-[0.86] tracking-[-0.03em] uppercase text-[var(--ink-cream)] select-none whitespace-nowrap"
            >
              <span ref={textRef} className="inline-block">
                {provisionalName}
              </span>
            </div>
          </div>

          {/* Footer Bottom Meta */}
          <div className="pt-6 hairline-t flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--ink-muted)]">
            <p>
              {provisionalName} · Client Presentation Demo (Not a live ordering or POS system)
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenChecklist}
                className="inline-flex items-center gap-1.5 text-[var(--accent-gold)] hover:underline underline-offset-4 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>View Pre-Launch Owner Verification Checklist</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
