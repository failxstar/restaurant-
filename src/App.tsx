import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CurvedCurtainLoader } from './components/CurvedCurtainLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { MenuSection } from './components/MenuSection';
import { InstagramGallerySection } from './components/InstagramGallerySection';
import { ReservationOrderingSection } from './components/ReservationOrderingSection';
import { VisitFooterSection } from './components/VisitFooterSection';
import { OwnerChecklistModal } from './components/OwnerChecklistModal';
import { StickyMobileBar } from './components/StickyMobileBar';
import { INITIAL_MENU_DISHES, type MenuCategory } from './data/menuData';
import type { ThemeMode } from './components/ThemeToggle';
import type { PageView } from './types/navigation';

const VALID_PAGES: PageView[] = [
  'home',
  'story',
  'signatures',
  'menu',
  'gallery',
  'reserve',
  'visit',
];

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem('umami-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage access errors
  }
  return 'dark';
}

function parsePageFromHash(): PageView {
  if (typeof window === 'undefined') return 'home';
  const cleaned = window.location.hash.replace(/^#\/?/, '').toLowerCase() as PageView;
  return VALID_PAGES.includes(cleaned) ? cleaned : 'home';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activePage, setActivePage] = useState<PageView>(parsePageFromHash);
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [slotImages, setSlotImages] = useState<Record<string, string | undefined>>({});
  const [customHeroImage, setCustomHeroImage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'light' ? '#f6efe4' : '#0b0a09');
    }
    try {
      window.localStorage.setItem('umami-theme', theme);
    } catch {
      // ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parsePageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [activePage]);

  const navigateTo = (page: PageView) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setActivePage(page);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUploadSlotImage = (slotId: string, objectUrl: string) => {
    setSlotImages((prev) => ({ ...prev, [slotId]: objectUrl }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg-obsidian)] text-[var(--ink-cream)]">
        <CurvedCurtainLoader />
        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenChecklist={() => setChecklistOpen(true)}
          activePage={activePage}
          onNavigate={navigateTo}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {activePage === 'home' && (
              <>
                <main>
                  <HeroSection customHeroImage={customHeroImage} onNavigate={navigateTo} />

                  <StorySection
                    ambienceImage={slotImages['ig-ambience']}
                    grillImage={slotImages['ig-tandoori']}
                    biryaniImage={slotImages['ig-biryani']}
                  />

                  <SignatureDishesSection
                    dishes={INITIAL_MENU_DISHES}
                    slotImages={slotImages}
                    onSelectDishForMenu={(cat) => {
                      setSelectedCategory(cat);
                      navigateTo('menu');
                    }}
                  />

                  <MenuSection
                    dishes={INITIAL_MENU_DISHES}
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    slotImages={slotImages}
                    onOpenFullMenu={() => navigateTo('menu')}
                  />

                  <InstagramGallerySection
                    slotImages={slotImages}
                    onUploadSlotImage={handleUploadSlotImage}
                    onSetAsHeroImage={(url) => setCustomHeroImage(url)}
                  />

                  <ReservationOrderingSection />
                </main>

                <VisitFooterSection onOpenChecklist={() => setChecklistOpen(true)} />
              </>
            )}

            {activePage === 'story' && (
              <main>
                <StorySection
                  ambienceImage={slotImages['ig-ambience']}
                  grillImage={slotImages['ig-tandoori']}
                  biryaniImage={slotImages['ig-biryani']}
                  standalone
                  onBackHome={() => navigateTo('home')}
                />
              </main>
            )}

            {activePage === 'signatures' && (
              <main>
                <SignatureDishesSection
                  dishes={INITIAL_MENU_DISHES}
                  slotImages={slotImages}
                  standalone
                  onBackHome={() => navigateTo('home')}
                  onSelectDishForMenu={(cat) => {
                    setSelectedCategory(cat);
                    navigateTo('menu');
                  }}
                />
              </main>
            )}

            {activePage === 'menu' && (
              <main>
                <MenuSection
                  dishes={INITIAL_MENU_DISHES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  slotImages={slotImages}
                  standalone
                  onBackHome={() => navigateTo('home')}
                />
              </main>
            )}

            {activePage === 'gallery' && (
              <main>
                <InstagramGallerySection
                  slotImages={slotImages}
                  onUploadSlotImage={handleUploadSlotImage}
                  onSetAsHeroImage={(url) => setCustomHeroImage(url)}
                  standalone
                  onBackHome={() => navigateTo('home')}
                />
              </main>
            )}

            {activePage === 'reserve' && (
              <main>
                <ReservationOrderingSection
                  standalone
                  onBackHome={() => navigateTo('home')}
                />
              </main>
            )}

            {activePage === 'visit' && (
              <VisitFooterSection
                onOpenChecklist={() => setChecklistOpen(true)}
                standalone
                onBackHome={() => navigateTo('home')}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <StickyMobileBar activePage={activePage} onNavigate={navigateTo} />

        <OwnerChecklistModal open={checklistOpen} onClose={() => setChecklistOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
