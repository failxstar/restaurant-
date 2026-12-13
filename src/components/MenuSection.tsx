import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Search, Sparkles, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  type MenuCategory,
  type MenuDish,
} from '../data/menuData';
import { PRINTED_MENU_PAGES } from '../config/instagramPosts';
import { BackToHomeBar } from './BackToHomeBar';
import { EditorialArtwork } from './EditorialArtwork';
import { EditorialHeading } from './EditorialHeading';

interface MenuSectionProps {
  dishes: MenuDish[];
  selectedCategory: MenuCategory | 'All';
  onSelectCategory: (cat: MenuCategory | 'All') => void;
  slotImages: Record<string, string | undefined>;
  standalone?: boolean;
  onBackHome?: () => void;
  onOpenFullMenu?: () => void;
}

const MOTIF_BY_CATEGORY: Record<
  MenuCategory,
  'tandoor' | 'biryani' | 'platter' | 'mandi' | 'ambience' | 'interior' | 'falooda' | 'grill'
> = {
  Tandoori: 'tandoor',
  Barbecue: 'grill',
  Mandi: 'mandi',
  Biryani: 'biryani',
  Platters: 'platter',
  Chinese: 'platter',
  Breads: 'tandoor',
  Falooda: 'falooda',
  Shakes: 'falooda',
  Desserts: 'falooda',
};

/**
 * Dual-mode digital menu:
 * - On the Home page (`standalone = false`): compact hairline-ruled editorial ledger
 *   with cursor-trailing ripple preview cards & click-to-pop dish card.
 * - On the dedicated Menu page (`standalone = true`): rich full-page visual food cards
 *   showing every dish's photograph, dietary badge, category, description, and price.
 */
export const MenuSection: React.FC<MenuSectionProps> = ({
  dishes,
  selectedCategory,
  onSelectCategory,
  slotImages,
  standalone = false,
  onBackHome,
  onOpenFullMenu,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [menuPagesOpen, setMenuPagesOpen] = useState(false);
  const [poppedDish, setPoppedDish] = useState<{
    dish: MenuDish;
    left: number;
    top: number;
  } | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const rippleWrapRef = useRef<HTMLDivElement | null>(null);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) return false;
      if (featuredOnly && !dish.isFeatured) return false;
      if (!q) return true;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    });
  }, [dishes, selectedCategory, featuredOnly, searchQuery]);

  const categories: (MenuCategory | 'All')[] = ['All', ...MENU_CATEGORIES];

  // Dismiss popped card on Escape, outside click, or mobile scroll past row
  useEffect(() => {
    if (standalone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPoppedDish(null);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-menu-row]')) {
        setPoppedDish(null);
      }
    };
    let lastScrollY = window.scrollY;
    const onScroll = () => {
      if (poppedDish && Math.abs(window.scrollY - lastScrollY) > 140) {
        setPoppedDish(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('scroll', onScroll);
    };
  }, [standalone, poppedDish]);

  // Reference multi-card velocity-trailing hover ripple across the Home menu ledger
  useEffect(() => {
    if (standalone) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wrap = rippleWrapRef.current;
    const list = listRef.current;
    if (!fine || calm || !wrap || !list) return;

    const cards = Array.from(wrap.querySelectorAll<HTMLElement>('.ripple-card'));
    if (cards.length === 0) return;

    const THRESHOLD = 48;
    const ease = 'cubic-bezier(.25,.46,.45,.94)';
    const easeDrift = 'cubic-bezier(.16,1,.3,1)';
    const mouse = { x: 0, y: 0 };
    const last = { x: 0, y: 0 };
    const cache = { x: 0, y: 0 };
    let hovered = false;
    let idx = -1;
    let z = 1;
    let activeCount = 0;
    let lastCard: HTMLElement | null = null;
    let held: HTMLElement | null = null;
    let lastMoveAt = 0;
    const REST = 140;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      lastMoveAt = performance.now();
    };
    const onEnter = (e: MouseEvent) => {
      hovered = true;
      mouse.x = cache.x = last.x = e.clientX;
      mouse.y = cache.y = last.y = e.clientY;
    };
    const onLeave = () => {
      hovered = false;
      release();
      lastCard = null;
    };

    const hold = (card: HTMLElement) => {
      const r = wrap.getBoundingClientRect();
      const cs = getComputedStyle(card);
      const nowState = { transform: cs.transform === 'none' ? 'none' : cs.transform, opacity: cs.opacity };
      card.getAnimations().forEach((a) => a.cancel());
      const rest = `translate(${mouse.x - r.left - card.offsetWidth / 2}px, ${mouse.y - r.top - card.offsetHeight / 2}px) scale(1)`;
      card.style.zIndex = String(++z);
      card.animate([nowState, { transform: rest, opacity: '1' }], {
        duration: 420,
        easing: easeDrift,
        fill: 'forwards',
      });
      held = card;
    };

    const release = () => {
      if (!held) return;
      const card = held;
      const cs = getComputedStyle(card);
      const nowState = { transform: cs.transform, opacity: cs.opacity };
      card.getAnimations().forEach((a) => a.cancel());
      card.animate(
        [
          nowState,
          { transform: `${nowState.transform === 'none' ? '' : nowState.transform} scale(.96)`, opacity: '0' },
        ],
        { duration: 420, easing: 'ease-out', fill: 'forwards' }
      );
      held = null;
    };

    const show = () => {
      release();
      const r = wrap.getBoundingClientRect();
      idx = (idx + 1) % cards.length;
      const card = cards[idx];
      const img = card.firstElementChild as HTMLElement | null;
      card.getAnimations().forEach((a) => a.cancel());
      img?.getAnimations().forEach((a) => a.cancel());

      const w = card.offsetWidth;
      const h = card.offsetHeight;
      const from = `translate(${cache.x - r.left - w / 2}px, ${cache.y - r.top - h / 2}px)`;
      const to = `translate(${mouse.x - r.left - w / 2}px, ${mouse.y - r.top - h / 2}px)`;
      let dx = mouse.x - cache.x;
      let dy = mouse.y - cache.y;
      const d = Math.hypot(dx, dy) || 1;
      dx = (dx / d) * (d / 100) * 110;
      dy = (dy / d) * (d / 100) * 110;
      const drift = `translate(${mouse.x - r.left - w / 2 + dx}px, ${mouse.y - r.top - h / 2 + dy}px)`;

      card.style.zIndex = String(++z);
      activeCount++;
      const a = card.animate(
        [
          { transform: `${from} scale(0)`, easing: ease },
          { transform: `${to} scale(1)`, offset: 0.25, easing: easeDrift },
          { transform: `${drift} scale(1)`, offset: 1 },
        ],
        { duration: 1500, fill: 'forwards' }
      );
      card.animate(
        [{ opacity: 1 }, { opacity: 1, offset: 0.25 }, { opacity: 0, offset: 0.55 }, { opacity: 0 }],
        { duration: 1500, fill: 'forwards' }
      );
      img?.animate([{ transform: 'scale(1.6)' }, { transform: 'scale(1)' }], {
        duration: 420,
        easing: ease,
        fill: 'forwards',
      });
      a.onfinish = a.oncancel = () => {
        if (--activeCount === 0 && !held) z = 1;
      };
      lastCard = card;
    };

    let prev = performance.now();
    const loop = (now: number) => {
      const dt = now - prev;
      prev = now;
      if (hovered && poppedDish) {
        last.x = cache.x = mouse.x;
        last.y = cache.y = mouse.y;
        lastCard = null;
      } else if (hovered) {
        if (Math.hypot(mouse.x - last.x, mouse.y - last.y) > THRESHOLD) {
          show();
          last.x = mouse.x;
          last.y = mouse.y;
        }
        const k = 1 - Math.pow(0.9, Math.min(dt, 100) / 16.67);
        cache.x += (mouse.x - cache.x) * k;
        cache.y += (mouse.y - cache.y) * k;
        if (lastCard && !held && now - lastMoveAt > REST) hold(lastCard);
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    list.addEventListener('mouseenter', onEnter);
    list.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      list.removeEventListener('mouseenter', onEnter);
      list.removeEventListener('mouseleave', onLeave);
    };
  }, [standalone, poppedDish, filteredDishes.length]);

  const handleRowClick = (dish: MenuDish, e: React.MouseEvent<HTMLDivElement>) => {
    if (standalone) return;
    e.stopPropagation();
    if (poppedDish?.dish.id === dish.id) {
      setPoppedDish(null);
      return;
    }
    const sec = sectionRef.current;
    if (!sec) return;
    const s = sec.getBoundingClientRect();
    const cardW = window.innerWidth < 860 ? 168 : 220;
    const cardH = window.innerWidth < 860 ? 210 : 276;
    const left = Math.max(12, Math.min(e.clientX - s.left - cardW / 2, s.width - cardW - 12));
    const top = Math.max(16, e.clientY - s.top - cardH / 2);
    setPoppedDish({ dish, left, top });
  };

  const resolveDishImage = (dish: MenuDish) =>
    (dish.mediaSlotId ? slotImages[dish.mediaSlotId] : undefined) || dish.imageSm || dish.image;

  const rippleCards = useMemo(
    () => [
      { src: '/media/optimized/tandoori-chicken-platter-sm.webp', label: 'Tandoori Chicken' },
      { src: '/media/optimized/grand-biryani-parotta-spread-sm.webp', label: 'Biryani & Parotta' },
      { src: '/media/optimized/indo-chinese-chilli-chicken-sm.webp', label: 'Chilli Chicken' },
      { src: '/media/optimized/sizzling-brownie-platter-sm.webp', label: 'Sizzling Brownie' },
      { src: '/media/optimized/falooda-ice-cream-glass-sm.webp', label: 'Loaded Falooda' },
      { src: '/media/optimized/mint-cooler-mason-jar-sm.webp', label: 'Mint Cooler' },
    ],
    []
  );

  return (
    <section
      ref={sectionRef}
      id="menu"
      className={`relative bg-[var(--bg-charcoal)] text-[var(--ink-cream)] px-[var(--gutter)] overflow-x-clip ${
        standalone ? 'min-h-screen pt-28 pb-28' : 'py-24 sm:py-32 hairline-t'
      }`}
    >
      {/* Multi-card velocity-trailing ripple layer (Home ledger desktop hover) */}
      {!standalone && (
        <div ref={rippleWrapRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 overflow-hidden">
          {rippleCards.map((card, i) => (
            <div
              key={`${card.label}-${i}`}
              className="ripple-card absolute top-0 left-0 w-48 h-60 rounded-md overflow-hidden opacity-0 border border-[var(--accent-gold)]/40 bg-[var(--bg-obsidian)] shadow-[0_24px_60px_rgba(0,0,0,0.75)] will-change-[transform,opacity]"
            >
              <img src={card.src} alt="" className="w-full h-full object-cover block" />
            </div>
          ))}
        </div>
      )}

      {/* Click-to-pop dish card with springy bounce (Home ledger mode) */}
      {!standalone && poppedDish && (
        <motion.div
          key={poppedDish.dish.id}
          initial={{ opacity: 0, y: 14, scale: 0.72, rotate: -3 }}
          animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute z-30 w-[168px] sm:w-[220px] h-[210px] sm:h-[276px] rounded-md overflow-hidden border border-[var(--accent-gold)]/55 bg-[var(--bg-obsidian)] shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
          style={{ left: poppedDish.left, top: poppedDish.top }}
        >
          <EditorialArtwork
            motif={MOTIF_BY_CATEGORY[poppedDish.dish.category]}
            title={poppedDish.dish.name}
            imageSrc={resolveDishImage(poppedDish.dish)}
            badgeText={poppedDish.dish.category}
          />
        </motion.div>
      )}

      <div className="max-w-[1440px] mx-auto relative z-10">
        {standalone && <BackToHomeBar sectionLabel="Full Visual Menu" onBackHome={onBackHome} />}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <EditorialHeading
            eyebrow="Interactive Digital Menu · Provisional Categories"
            title="Explore the Kitchen"
            className="font-editorial text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]"
          />

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm text-[var(--ink-muted)] max-w-[46ch] lg:text-right leading-relaxed">
              {standalone
                ? 'Browse every category with dish photography and supplied printed menu pricing.'
                : 'Hover or tap any row to preview the dish card, or open the full photo menu.'}
            </p>
            {!standalone && onOpenFullMenu && (
              <button
                type="button"
                onClick={onOpenFullMenu}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer"
              >
                <span>Open Full Photo Menu</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Tandoori, Biryani, Mandi, Falooda..."
              aria-label="Search menu dishes"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[var(--bg-obsidian)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent-gold)]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--ink-muted)] hover:text-[var(--ink-cream)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuPagesOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] text-[var(--ink-cream)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              <span>View Printed Menu Pages</span>
            </button>
            <button
              type="button"
              onClick={() => setFeaturedOnly((v) => !v)}
              aria-pressed={featuredOnly}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs border transition-colors cursor-pointer ${
                featuredOnly
                  ? 'bg-[var(--accent-ember)] text-[var(--ink-cream)] border-[var(--accent-ember)]'
                  : 'bg-[var(--bg-obsidian)] text-[var(--ink-muted)] border-[var(--line-hairline)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--ink-cream)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Only</span>
            </button>
            <span className="text-xs text-[var(--ink-muted)] tabular-nums">
              {filteredDishes.length} {filteredDishes.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        {/* Gliding pill category tabs */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4 mb-8"
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(cat)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs font-medium border border-[var(--line-hairline)] transition-colors cursor-pointer ${
                  active ? 'text-[var(--accent-ink)] border-transparent' : 'text-[var(--ink-muted)] hover:text-[var(--ink-cream)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={standalone ? 'menu-category-pill-standalone' : 'menu-category-pill'}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent-gold)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Content: Empty state OR Photo Cards (standalone) OR Editorial Ledger (Home) */}
        {filteredDishes.length === 0 ? (
          <div className="rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] p-12 text-center">
            <p className="font-editorial text-3xl text-[var(--ink-cream)]">No matching dishes found</p>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try clearing your search or switching back to all provisional categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setFeaturedOnly(false);
                onSelectCategory('All');
              }}
              className="mt-6 px-5 py-2.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium cursor-pointer"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : standalone ? (
          /* Dedicated Full-Page Menu View: Visual Photo Cards */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredDishes.map((dish, idx) => {
              const dishImage = resolveDishImage(dish);
              const motif = MOTIF_BY_CATEGORY[dish.category];

              return (
                <motion.article
                  key={dish.id}
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.28),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] overflow-hidden flex flex-col hover:border-[var(--accent-gold)]/55 transition-colors shadow-[0_12px_32px_rgba(0,0,0,0.2)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <EditorialArtwork
                      motif={motif}
                      title={dish.name}
                      imageSrc={dishImage}
                      badgeText={dishImage ? 'Umami Nation Photo' : 'Awaiting Dish Photo'}
                      compact
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[var(--bg-glass-chip)] backdrop-blur-sm border border-[var(--line-hairline)] text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                        {dish.category}
                      </span>
                      {dish.isFeatured && (
                        <span className="px-2.5 py-1 rounded-full bg-[var(--accent-ember)] text-[10px] uppercase tracking-[0.12em] text-white">
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="absolute top-3 right-3">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-glass-chip)] backdrop-blur-sm border border-[var(--line-hairline)] text-[10px] text-[var(--ink-cream)]">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            !dish.dietaryConfirmed
                              ? 'bg-[var(--ink-muted)]'
                              : dish.dietary === 'veg'
                                ? 'bg-emerald-500'
                                : 'bg-rose-500'
                          }`}
                        />
                        {dish.dietaryConfirmed
                          ? dish.dietary === 'veg'
                            ? 'Veg'
                            : 'Non-Veg'
                          : 'Confirming'}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-editorial text-2xl sm:text-[1.75rem] text-[var(--ink-cream)] leading-tight">
                        {dish.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                        {dish.description}
                      </p>
                      {dish.prepNotes && (
                        <p className="mt-2 text-xs text-[var(--ink-dim)]">{dish.prepNotes}</p>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[var(--line-hairline)] flex items-center justify-between gap-3 text-xs">
                      <span className="text-[var(--accent-gold)] font-semibold tabular-nums">
                        {dish.priceLabel || (dish.price !== null ? `₹${dish.price}` : 'Price confirmed by owner')}
                      </span>
                      <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--ink-dim)]">
                        {dish.availability === 'provisional' ? 'Provisional Item' : dish.availability}
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Home Page Editorial Hairline Menu Ledger */
          <div
            ref={listRef}
            className="border-t border-[var(--line-strong)]"
          >
            <div className="hidden md:grid grid-cols-[2.4fr_1.2fr_2.8fr_1fr_1.2fr] gap-6 py-3 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-muted)] hairline-b">
              <span>Dish</span>
              <span>Category</span>
              <span>Description</span>
              <span>Dietary</span>
              <span className="text-right">Price</span>
            </div>

            {filteredDishes.map((dish, idx) => {
              const thumbImg = resolveDishImage(dish);
              return (
                <motion.div
                  key={dish.id}
                  data-menu-row
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.03, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={(e) => handleRowClick(dish, e)}
                  className="grid grid-cols-1 md:grid-cols-[2.4fr_1.2fr_2.8fr_1fr_1.2fr] gap-2.5 md:gap-6 py-4 sm:py-5 hairline-b items-center md:items-baseline cursor-pointer hover:bg-[var(--bg-hover-row)] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {thumbImg && (
                      <span className="md:hidden w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[var(--line-hairline)] bg-[var(--bg-obsidian)]">
                        <img
                          src={thumbImg}
                          alt={dish.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </span>
                    )}
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="font-editorial text-2xl sm:text-[1.75rem] text-[var(--ink-cream)] leading-tight">
                        {dish.name}
                      </span>
                      {dish.isFeatured && (
                        <span className="text-[10px] uppercase tracking-[0.12em] text-[var(--accent-ember)]">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="text-xs uppercase tracking-[0.1em] text-[var(--accent-gold)]">
                    {dish.category}
                  </span>

                  <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{dish.description}</p>

                  <span className="text-xs text-[var(--ink-muted)]">
                    {dish.dietaryConfirmed
                      ? dish.dietary === 'veg'
                        ? 'Veg'
                        : 'Non-Veg'
                      : 'Confirming'}
                  </span>

                  <span className="md:text-right text-xs text-[var(--accent-gold)] tabular-nums font-medium">
                    {dish.priceLabel || (dish.price !== null ? `₹${dish.price}` : 'Owner confirmed')}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Supplied Printed Menu Pages Modal */}
      {menuPagesOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Supplied Umami Nation Printed Menu Pages"
          onClick={() => setMenuPagesOpen(false)}
        >
          <div
            className="max-w-5xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  Client-Supplied Reference
                </p>
                <h3 className="font-editorial text-3xl text-[var(--ink-cream)] mt-1">
                  Printed Menu Pages
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMenuPagesOpen(false)}
                aria-label="Close printed menu modal"
                className="w-9 h-9 rounded-full border border-[var(--line-hairline)] flex items-center justify-center text-[var(--ink-cream)] hover:border-[var(--accent-gold)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRINTED_MENU_PAGES.map((page) => (
                <figure
                  key={page.id}
                  className="rounded-xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] overflow-hidden"
                >
                  <img src={page.src} alt={page.title} className="w-full h-auto block" />
                  <figcaption className="p-3 text-xs text-[var(--ink-muted)]">
                    {page.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
