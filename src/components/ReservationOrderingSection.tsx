import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { buildWhatsAppUrl, restaurantConfig } from '../config/restaurantConfig';
import { BackToHomeBar } from './BackToHomeBar';
import { CurvedHorizon } from './CurvedHorizon';
import { EditorialHeading } from './EditorialHeading';

interface ReservationOrderingSectionProps {
  standalone?: boolean;
  onBackHome?: () => void;
}

interface ReservationFormState {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  occasion: string;
  notes: string;
}

const OCCASIONS = [
  'Casual Dining',
  'Family Dinner',
  'Birthday Celebration',
  'Anniversary',
  'Group / Friends Gathering',
  'Other',
];

export const ReservationOrderingSection: React.FC<ReservationOrderingSectionProps> = ({
  standalone = false,
  onBackHome,
}) => {
  const [form, setForm] = useState<ReservationFormState>({
    name: '',
    phone: '',
    date: '',
    time: '19:30',
    guests: '4',
    occasion: 'Family Dinner',
    notes: '',
  });
  const [submittedSummary, setSubmittedSummary] = useState<ReservationFormState | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date || !form.time) {
      setError('Please enter your name, phone number, preferred date, and time.');
      return;
    }
    setError(null);
    setSubmittedSummary({ ...form });
  };

  const whatsappMessage = submittedSummary
    ? [
        `Hello ${restaurantConfig.provisionalName} (${restaurantConfig.location.street}, ${restaurantConfig.location.city}),`,
        `I would like to request a table reservation enquiry:`,
        `• Name: ${submittedSummary.name}`,
        `• Phone: ${submittedSummary.phone}`,
        `• Date: ${submittedSummary.date}`,
        `• Time: ${submittedSummary.time}`,
        `• Guests: ${submittedSummary.guests}`,
        `• Occasion: ${submittedSummary.occasion}`,
        submittedSummary.notes ? `• Additional Request: ${submittedSummary.notes}` : '',
        `(Sent from website demo — awaiting restaurant confirmation)`,
      ]
        .filter(Boolean)
        .join('\n')
    : `Hello ${restaurantConfig.provisionalName}, I have a menu / dining enquiry.`;

  return (
    <section
      id="reserve"
      className={`relative z-[4] bg-[var(--bg-charcoal)] text-[var(--ink-cream)] px-[var(--gutter)] ${
        standalone ? 'min-h-screen pt-28 pb-28' : 'py-24 sm:py-32'
      }`}
    >
      {!standalone && <CurvedHorizon fillClassName="text-[var(--bg-charcoal)]" />}
      <div className="max-w-[1440px] mx-auto">
        {standalone && <BackToHomeBar sectionLabel="Reservations & Ordering" onBackHome={onBackHome} />}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left: Table Reservation Enquiry Demo */}
        <div className="lg:col-span-7">
          <EditorialHeading
            eyebrow="Table Reservations · Interactive Enquiry Demo"
            title="Request a Table"
            immediate={standalone}
            className="font-editorial text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.96] tracking-[-0.02em]"
          />
          <p className="mt-3 text-sm text-[var(--ink-muted)] max-w-[54ch] leading-relaxed">
            Submit your preferred dining details below to preview the enquiry summary and WhatsApp
            handoff. Please note that this demo does not show live table availability and every
            reservation requires confirmation by the restaurant.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] p-6 sm:p-8 space-y-5"
            noValidate
          >
            {error && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-xl border border-[var(--accent-ember)]/50 bg-[var(--accent-ember)]/10 px-4 py-3 text-xs text-[var(--ink-cream)]"
              >
                <AlertCircle className="w-4 h-4 text-[var(--accent-ember)] shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs text-[var(--ink-muted)]">Customer Name *</span>
                <input
                  id="res-name"
                  name="customerName"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[var(--ink-muted)]">Phone Number *</span>
                <input
                  id="res-phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Date *
                </span>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Time *
                </span>
                <input
                  id="res-time"
                  name="time"
                  type="time"
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs text-[var(--ink-muted)] inline-flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[var(--accent-gold)]" /> Guests
                </span>
                <select
                  id="res-guests"
                  name="guests"
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] focus:outline-none focus:border-[var(--accent-gold)]"
                >
                  {['1', '2', '3', '4', '5', '6', '8', '10+'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs text-[var(--ink-muted)]">Special Occasion</span>
              <select
                id="res-occasion"
                name="occasion"
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] focus:outline-none focus:border-[var(--accent-gold)]"
              >
                {OCCASIONS.map((occ) => (
                  <option key={occ} value={occ}>
                    {occ}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-[var(--ink-muted)]">Additional Request</span>
              <textarea
                id="res-notes"
                name="notes"
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Seating preference, high chair, spice notes, or celebration setup request..."
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-charcoal)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent-gold)]"
              />
            </label>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                className="px-7 py-3.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-sm font-medium hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer"
              >
                Preview Reservation Enquiry
              </button>
              <span className="text-xs text-[var(--ink-dim)]">
                Requires confirmation by the restaurant · No automatic booking
              </span>
            </div>
          </form>

          {/* Enquiry Summary & WhatsApp handoff */}
          {submittedSummary && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 rounded-2xl border border-[var(--accent-gold)]/45 bg-[var(--bg-ember-card)] p-6 space-y-4"
              aria-live="polite"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[var(--accent-gold)]" />
                  <h3 className="font-editorial text-2xl text-[var(--ink-cream)]">
                    Reservation Enquiry Summary
                  </h3>
                </div>
                <span className="text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded-full bg-[var(--accent-ember)]/20 text-[var(--accent-ember)] border border-[var(--accent-ember)]/40">
                  Awaiting Confirmation
                </span>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs pt-2">
                <div>
                  <dt className="text-[var(--ink-muted)]">Guest</dt>
                  <dd className="text-[var(--ink-cream)] font-medium mt-0.5">{submittedSummary.name}</dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-muted)]">Phone</dt>
                  <dd className="text-[var(--ink-cream)] font-medium mt-0.5">{submittedSummary.phone}</dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-muted)]">Date & Time</dt>
                  <dd className="text-[var(--ink-cream)] font-medium mt-0.5">
                    {submittedSummary.date} · {submittedSummary.time}
                  </dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-muted)]">Party Size</dt>
                  <dd className="text-[var(--ink-cream)] font-medium mt-0.5">{submittedSummary.guests}</dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-muted)]">Occasion</dt>
                  <dd className="text-[var(--ink-cream)] font-medium mt-0.5">{submittedSummary.occasion}</dd>
                </div>
              </dl>

              {submittedSummary.notes && (
                <p className="text-xs text-[var(--ink-muted)] border-t border-[var(--line-hairline)] pt-3">
                  Note: “{submittedSummary.notes}”
                </p>
              )}

              <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                This summary does not guarantee table availability. Send your enquiry via WhatsApp
                so the Umami Nation team can confirm your seating directly.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-[#0b0a09] text-xs font-semibold hover:brightness-105 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Enquiry on WhatsApp</span>
                </a>
                {!restaurantConfig.contact.whatsappVerified && (
                  <span className="text-[11px] text-[var(--ink-muted)]">
                    Opens WhatsApp compose draft until owner’s official number is connected.
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Online Ordering Channels (Honest & Configurable) */}
        <div id="order" className="lg:col-span-5 space-y-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)] mb-3">
              Online Ordering · Verification-Gated
            </p>
            <h2 className="font-editorial text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.02em]">
              Ordering Channels
            </h2>
            <p className="mt-3 text-sm text-[var(--ink-muted)] leading-relaxed">
              No unverified delivery URLs or checkout gateways are active in this demo. Each
              channel activates once verified by the owner.
            </p>
          </div>

          <div className="space-y-3.5">
            {restaurantConfig.orderingChannels.map((channel, idx) => (
              <motion.div
                key={channel.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] p-5 flex flex-col gap-2.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag className="w-4 h-4 text-[var(--accent-gold)]" />
                    <h3 className="font-editorial text-2xl text-[var(--ink-cream)]">{channel.name}</h3>
                  </div>
                  <span
                    className={`text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full border ${
                      channel.verified
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-[var(--line-hairline)] bg-[var(--bg-charcoal)] text-[var(--ink-muted)]'
                    }`}
                  >
                    {channel.statusLabel}
                  </span>
                </div>

                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">{channel.description}</p>

                {channel.id === 'whatsapp' ? (
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${restaurantConfig.provisionalName}, I would like to enquire about takeaway / ordering.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)] hover:underline underline-offset-4 w-fit"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Test WhatsApp Enquiry Draft</span>
                  </a>
                ) : channel.verified && channel.url ? (
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)] hover:underline underline-offset-4 w-fit"
                  >
                    <span>Open {channel.name}</span>
                  </a>
                ) : (
                  <span className="text-[11px] text-[var(--ink-dim)]">
                    Link withheld until owner verifies official listing
                  </span>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
