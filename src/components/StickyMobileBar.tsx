import React from 'react';
import { Calendar, Home, Utensils } from 'lucide-react';
import type { PageView } from '../types/navigation';

interface StickyMobileBarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ activePage, onNavigate }) => {
  return (
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-30 pointer-events-none">
      <div className="pointer-events-auto max-w-md mx-auto rounded-full bg-[var(--bg-nav-scroll)] backdrop-blur-md border border-[var(--accent-gold)]/35 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)] grid grid-cols-3 gap-1.5">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium border transition-colors ${
            activePage === 'home'
              ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)] border-transparent'
              : 'bg-[var(--bg-obsidian)] text-[var(--ink-cream)] border-[var(--line-hairline)]'
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          <span>Home</span>
        </a>
        <a
          href="#/menu"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('menu');
          }}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium border transition-colors ${
            activePage === 'menu'
              ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)] border-transparent'
              : 'bg-[var(--bg-obsidian)] text-[var(--ink-cream)] border-[var(--line-hairline)]'
          }`}
        >
          <Utensils className="w-3.5 h-3.5" />
          <span>Menu</span>
        </a>
        <a
          href="#/reserve"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('reserve');
          }}
          className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-semibold transition-colors ${
            activePage === 'reserve'
              ? 'bg-[var(--accent-gold)] text-[var(--accent-ink)]'
              : 'bg-[var(--bg-obsidian)] text-[var(--ink-cream)] border border-[var(--line-hairline)]'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Reserve</span>
        </a>
      </div>
    </div>
  );
};
