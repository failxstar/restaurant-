import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import {
  MENU_CATEGORIES,
  type DietaryStatus,
  type MenuCategory,
  type MenuDish,
} from '../data/menuData';
import { PRINTED_MENU_PAGES } from '../config/instagramPosts';
import { buildWhatsAppUrl, restaurantConfig } from '../config/restaurantConfig';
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

const DietaryMark: React.FC<{ dietary: DietaryStatus; confirmed: boolean }> = ({
  dietary,
  confirmed,
}) => {
  if (!confirmed) {
    return (
      <span
        title="Dietary status pending owner confirmation"
        className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.08em] text-[var(--ink-muted)] border border-[var(--line-hairline)] px-1.5 py-0.5 rounded"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--ink-muted)]" />
        Confirming
      </span>
    );
  }

  const isVeg = dietary === 'veg';
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[4px] border shrink-0 ${
        isVeg ? 'border-emerald-500' : 'border-rose-500'
      }`}
    >
      {isVeg ? (
        <span className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <span
          className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-rose-500"
        />
      )}
    </span>
  );
};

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
  const [detailDish, setDetailDish] = useState<MenuDish | null>(null);
  const [collapsedCats, setCollapsedCats] = useState<Record<string, boolean>>({});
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
    const matched = dishes.filter((dish) => {
      if (selectedCategory !== 'All' && dish.category !== selectedCategory) return false;
      if (featuredOnly && !dish.isFeatured) return false;
      if (!q) return true;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    });

    // On the Home page scrolling section, show only top trending / featured highlights (max 8)
    // so the page stays crisp; the full menu page (#/menu) always shows all items.
    if (!standalone && !q) {
      const trending = matched.filter((d) => d.isFeatured);
      return (trending.length > 0 ? trending : matched).slice(0, 8);
    }
    return matched;
  }, [dishes, selectedCategory, featuredOnly, searchQuery, standalone]);

  const groupedByCategory = useMemo(() => {
    const groups: { category: MenuCategory; items: MenuDish[] }[] = [];
    MENU_CATEGORIES.forEach((cat) => {
      const items = filteredDishes.filter((d) => d.category === cat);
      if (items.length > 0) groups.push({ category: cat, items });
    });
    return groups;
  }, [filteredDishes]);

  const categories: (MenuCategory | 'All')[] = ['All', ...MENU_CATEGORIES];

  // Home ledger: dismiss popped card on Escape, click outside, or scroll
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
    const lastScrollY = window.scrollY;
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

  // Multi-card velocity-trailing hover ripple across Home ledger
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

  const toggleCategoryCollapse = (cat: string) => {
    setCollapsedCats((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  /**
   * Swiggy / Zomato style horizontal dish row (left info, right square food photo)
   */
  const renderSwiggyStyleDishCard = (dish: MenuDish, idx: number) => {
    const dishImage = resolveDishImage(dish);
    const motif = MOTIF_BY_CATEGORY[dish.category];

    return (
      <motion.article
        key={dish.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileTap={{ scale: 0.985 }}
        transition={{
          duration: 0.28,
          delay: Math.min(idx * 0.03, 0.22),
          ease: [0.22, 1, 0.36, 1],
        }}
        onClick={() => setDetailDish(dish)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setDetailDish(dish);
          }
        }}
        className="group rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] p-4 flex items-start justify-between gap-4 cursor-pointer hover:border-[var(--accent-gold)]/55 transition-colors"
      >
        {/* Left: Veg/Non-Veg + Bestseller + Title + Price + Description */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <DietaryMark dietary={dish.dietary} confirmed={dish.dietaryConfirmed} />
            {dish.isFeatured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-ember)]">
                ★ Bestseller
              </span>
            )}
            <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--ink-dim)]">
              {dish.category}
            </span>
          </div>

          <h4 className="font-editorial text-[1.4rem] sm:text-2xl text-[var(--ink-cream)] leading-snug group-hover:text-[var(--accent-gold)] transition-colors">
            {dish.name}
          </h4>

          <p className="text-sm font-semibold text-[var(--accent-gold)] tabular-nums">
            {dish.priceLabel || (dish.price !== null ? `₹${dish.price}` : 'Price confirmed by owner')}
          </p>

          <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] leading-relaxed line-clamp-2 pt-0.5">
            {dish.description}
          </p>
        </div>

        {/* Right: Swiggy/Zomato square dish photo + View pill */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 shrink-0 rounded-2xl overflow-hidden border border-[var(--line-hairline)] bg-[var(--bg-ember-card)]">
          <EditorialArtwork
            motif={motif}
            title={dish.name}
            imageSrc={dishImage}
            badgeText={dishImage ? 'Dish Photo' : 'Photo Slot'}
            compact
          />
          <span className="absolute -bottom-0 inset-x-2 mb-1.5 py-1 rounded-lg bg-[var(--bg-glass-chip)] backdrop-blur-md border border-[var(--accent-gold)]/45 text-center text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent-gold)] shadow-md">
            {dishImage ? 'View' : 'Details'}
          </span>
        </div>
      </motion.article>
    );
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      className={`relative bg-[var(--bg-charcoal)] text-[var(--ink-cream)] px-[var(--gutter)] ${
        standalone ? 'min-h-screen pt-24 sm:pt-28 pb-28' : 'py-24 sm:py-32 hairline-t overflow-x-clip'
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
        {standalone && <BackToHomeBar sectionLabel="Full Digital Menu" onBackHome={onBackHome} />}

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <EditorialHeading
            eyebrow={
              standalone
                ? 'Full Digital Menu · All Categories'
                : 'Trending Highlights · Kitchen Selection'
            }
            title={standalone ? 'Explore the Kitchen' : 'Most Trending Plates'}
            immediate={standalone}
            className="font-editorial text-[clamp(2.5rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]"
          />

          <div className="flex flex-col items-start lg:items-end gap-3">
            <p className="text-sm text-[var(--ink-muted)] max-w-[46ch] lg:text-right leading-relaxed">
              {standalone
                ? 'Tap any dish to view full details, photograph, and WhatsApp enquiry.'
                : 'Showing our most popular dishes here — open the full menu page to explore all items & prices.'}
            </p>
            {!standalone && onOpenFullMenu && (
              <button
                type="button"
                onClick={onOpenFullMenu}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-gold-hover)] transition-colors cursor-pointer"
              >
                <span>View Full Menu ({dishes.length} Items)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Search + Filter Controls (sticky on standalone mobile for Swiggy/Zomato feel) */}
        <div
          className={
            standalone
              ? 'sticky top-[64px] z-20 -mx-[var(--gutter)] px-[var(--gutter)] pt-2 pb-3 bg-[var(--bg-charcoal)]/95 backdrop-blur-md border-b border-[var(--line-hairline)] mb-6'
              : 'mb-6'
          }
        >
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 mb-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[var(--ink-muted)] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="menu-search"
                name="menuSearch"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Tandoori, Biryani, Falooda, Shakes..."
                aria-label="Search menu dishes"
                className="w-full pl-11 pr-10 py-2.5 sm:py-3 rounded-full bg-[var(--bg-obsidian)] border border-[var(--line-hairline)] text-sm text-[var(--ink-cream)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent-gold)]"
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

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMenuPagesOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs border border-[var(--line-hairline)] bg-[var(--bg-obsidian)] text-[var(--ink-cream)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                <span>Printed Menu</span>
              </button>
              <button
                type="button"
                onClick={() => setFeaturedOnly((v) => !v)}
                aria-pressed={featuredOnly}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                  featuredOnly
                    ? 'bg-[var(--accent-ember)] text-white border-[var(--accent-ember)]'
                    : 'bg-[var(--bg-obsidian)] text-[var(--ink-muted)] border-[var(--line-hairline)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--ink-cream)]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Bestsellers</span>
              </button>
              <span className="text-xs text-[var(--ink-muted)] tabular-nums ml-auto md:ml-0">
                {filteredDishes.length} {filteredDishes.length === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          {/* Horizontal gliding pill category tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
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
                  className={`relative shrink-0 px-4 py-2 rounded-full text-xs font-medium border border-[var(--line-hairline)] transition-colors cursor-pointer ${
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
        </div>

        {/* Content: Empty state OR Swiggy/Zomato Horizontal Cards (standalone) OR Editorial Ledger (Home) */}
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
          /* Swiggy / Zomato style category-grouped horizontal dish cards */
          <div className="space-y-8">
            {selectedCategory === 'All' ? (
              groupedByCategory.map((group) => {
                const isCollapsed = !!collapsedCats[group.category];
                return (
                  <div key={group.category} className="space-y-3">
                    <button
                      type="button"
                      onClick={() => toggleCategoryCollapse(group.category)}
                      aria-expanded={!isCollapsed}
                      className="w-full flex items-center justify-between gap-4 py-2.5 px-1 hairline-b text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <h3 className="font-editorial text-2xl sm:text-3xl text-[var(--ink-cream)] group-hover:text-[var(--accent-gold)] transition-colors">
                          {group.category}
                        </h3>
                        <span className="text-xs text-[var(--ink-muted)] tabular-nums">
                          ({group.items.length})
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[var(--ink-muted)] transition-transform duration-300 ${
                          isCollapsed ? '-rotate-90' : 'rotate-0'
                        }`}
                      />
                    </button>

                    {!isCollapsed && (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
                        {group.items.map((dish, idx) => renderSwiggyStyleDishCard(dish, idx))}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
                {filteredDishes.map((dish, idx) => renderSwiggyStyleDishCard(dish, idx))}
              </div>
            )}
          </div>
        ) : (
          /* Home Page Editorial Hairline Menu Ledger */
          <div ref={listRef} className="border-t border-[var(--line-strong)]">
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

            {onOpenFullMenu && (
              <div className="pt-8 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                  Showing {filteredDishes.length} trending items · {dishes.length} total on full menu
                </p>
                <button
                  type="button"
                  onClick={onOpenFullMenu}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--line-strong)] text-xs font-medium text-[var(--ink-cream)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors cursor-pointer"
                >
                  <span>See Full Menu ({dishes.length} Dishes)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Swiggy/Zomato Style Bottom Dish Detail Sheet */}
      <AnimatePresence>
        {detailDish && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--bg-overlay)] backdrop-blur-md flex items-end md:items-center justify-center p-0 md:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={detailDish.name}
            onClick={() => setDetailDish(null)}
          >
            <motion.div
              initial={{ y: 60, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full md:max-w-lg rounded-t-3xl md:rounded-2xl border border-[var(--line-hairline)] bg-[var(--bg-charcoal)] overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-[var(--bg-obsidian)]">
                <EditorialArtwork
                  motif={MOTIF_BY_CATEGORY[detailDish.category]}
                  title={detailDish.name}
                  imageSrc={resolveDishImage(detailDish)}
                  badgeText={detailDish.category}
                />
                <button
                  type="button"
                  onClick={() => setDetailDish(null)}
                  aria-label="Close dish details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[var(--bg-glass-chip)] border border-[var(--line-hairline)] text-[var(--ink-cream)] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <DietaryMark dietary={detailDish.dietary} confirmed={detailDish.dietaryConfirmed} />
                    <span className="text-xs uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                      {detailDish.category}
                    </span>
                  </div>
                  <span className="text-base font-semibold text-[var(--accent-gold)] tabular-nums">
                    {detailDish.priceLabel ||
                      (detailDish.price !== null ? `₹${detailDish.price}` : 'Price confirmed by owner')}
                  </span>
                </div>

                <h3 className="font-editorial text-3xl text-[var(--ink-cream)] leading-tight">
                  {detailDish.name}
                </h3>

                <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
                  {detailDish.description}
                </p>

                {detailDish.prepNotes && (
                  <p className="text-xs text-[var(--ink-dim)]">{detailDish.prepNotes}</p>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${restaurantConfig.provisionalName}, I would like to enquire about "${detailDish.name}" (${detailDish.category}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#25D366] text-[#0b0a09] text-xs font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  {detailDish.instagramPostUrl && (
                    <a
                      href={detailDish.instagramPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-[var(--line-hairline)] text-xs text-[var(--ink-cream)] hover:border-[var(--accent-gold)]"
                    >
                      <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                      <span>@umami_nation Post</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
