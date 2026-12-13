import React, { useEffect, useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { ThemeToggle, type ThemeMode } from './ThemeToggle';
import type { PageView } from '../types/navigation';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenChecklist: () => void;
  activePage: PageView;
  onNavigate: (page: PageView) => void;
}

const NAV_ITEMS: { page: PageView; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'story', label: 'Story' },
  { page: 'signatures', label: 'Signatures' },
  { page: 'menu', label: 'Menu' },
  { page: 'gallery', label: 'Instagram' },
  { page: 'reserve', label: 'Reserve' },
  { page: 'visit', label: 'Visit' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenChecklist,
  activePage,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (page: PageView, e?: React.MouseEvent) => {
    e?.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  const solidHeader = scrolled || activePage !== 'home';

  return (
    <>
      <header
        style={{
          backgroundColor: solidHeader ? 'var(--bg-nav-scroll)' : 'transparent',
          borderBottomColor: solidHeader ? 'var(--line-hairline)' : 'transparent',
        }}
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          solidHeader ? 'backdrop-blur-md border-b py-3.5' : 'py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-[var(--gutter)] flex items-center justify-between gap-4 sm:gap-6">
          <a
            href="#/"
            onClick={(e) => handleNavClick('home', e)}
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-gold)] rounded-full"
          >
            <span className="w-10 h-10 rounded-full border border-[var(--accent-gold)]/70 overflow-hidden bg-[#232829] flex items-center justify-center shrink-0 group-hover:border-[var(--accent-gold)] transition-colors">
              <img
                src={restaurantConfig.logoUrl}
                alt={`${restaurantConfig.provisionalName} emblem`}
                className="w-full h-full object-cover scale-125"
              />
            </span>
            <div className="leading-none">
              <span className="font-editorial text-xl tracking-tight text-[var(--ink-cream)] block">
                {restaurantConfig.provisionalName}
              </span>
              <span className="text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                {restaurantConfig.brandSubline}
              </span>
            </div>
          </a>

          <nav
            className="hidden lg:flex items-center gap-6 text-[13px] text-[var(--ink-cream)]/85"
            aria-label="Primary"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.page === 'home' ? '#/' : `#/${item.page}`}
                  onClick={(e) => handleNavClick(item.page, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`transition-colors py-1 ${
                    isActive
                      ? 'text-[var(--accent-gold)] underline underline-offset-8 decoration-1'
                      : 'hover:text-[var(--accent-gold)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} compact={false} />

            <button
              type="button"
              onClick={onOpenChecklist}
              className="hidden xl:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.12em] px-3 py-2 rounded-full border border-[var(--line-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-cream)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
              Owner Checklist
            </button>

            <a
              href="#/reserve"
              onClick={(e) => handleNavClick('reserve', e)}
              className="hidden md:inline-flex items-center px-5 py-2.5 rounded-full bg-[var(--accent-gold)] text-[var(--accent-ink)] text-xs font-medium hover:bg-[var(--accent-gold-hover)] transition-colors"
            >
              Reserve a Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--line-hairline)] text-xs text-[var(--ink-cream)] cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--bg-obsidian)] text-[var(--ink-cream)] flex flex-col justify-between px-[var(--gutter)] py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <span className="font-editorial text-2xl">{restaurantConfig.provisionalName}</span>
            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[var(--line-hairline)] text-xs cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          <nav className="flex flex-col gap-2.5 my-auto" aria-label="Mobile">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.page === 'home' ? '#/' : `#/${item.page}`}
                  onClick={(e) => handleNavClick(item.page, e)}
                  className={`font-editorial text-4xl sm:text-5xl leading-[1.06] transition-colors ${
                    isActive ? 'text-[var(--accent-gold)]' : 'hover:text-[var(--accent-gold)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-[var(--line-hairline)] flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-[var(--ink-muted)]">{restaurantConfig.location.fullAddress}</p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenChecklist();
              }}
              className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-gold)] underline underline-offset-4 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Owner Verification Spec
            </button>
          </div>
        </div>
      )}
    </>
  );
};
