import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Home, Utensils } from 'lucide-react';
import type { PageView } from '../types/navigation';

interface StickyMobileBarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
}

const DOCK_ITEMS: { page: PageView; label: string; Icon: typeof Home }[] = [
  { page: 'home', label: 'Home', Icon: Home },
  { page: 'menu', label: 'Menu', Icon: Utensils },
  { page: 'reserve', label: 'Reserve', Icon: Calendar },
];

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ activePage, onNavigate }) => {
  return (
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-30 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto max-w-md mx-auto rounded-full bg-[var(--bg-nav-scroll)] backdrop-blur-md border border-[var(--accent-gold)]/40 p-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.5)] grid grid-cols-3 gap-1"
      >
        {DOCK_ITEMS.map(({ page, label, Icon }) => {
          const active = activePage === page;
          return (
            <motion.a
              key={page}
              href={page === 'home' ? '#/' : `#/${page}`}
              whileTap={{ scale: 0.94 }}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(page);
              }}
              className={`relative inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-medium transition-colors ${
                active ? 'text-[var(--accent-ink)]' : 'text-[var(--ink-cream)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="mobile-dock-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--accent-gold)]"
                />
              )}
              <Icon className={`relative z-10 w-3.5 h-3.5 ${active ? '' : 'text-[var(--accent-gold)]'}`} />
              <span className="relative z-10">{label}</span>
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
};
