'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/language-context';
import { Language } from '@/lib/translations';
import { useTheme } from 'next-themes';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import ThemeCustomizer from '@/components/ThemeCustomizer';

const primaryNavItems = ['home', 'about', 'projects', 'publications', 'services', 'booking', 'contact'] as const;
const secondaryNavItems = ['skills', 'experience', 'talks', 'teaching', 'grants', 'timeline', 'achievements', 'gallery', 'knowledge'] as const;
const allNavItems = [...primaryNavItems, ...secondaryNavItems] as const;

const langLabels: Record<Language, string> = { ar: 'AR', en: 'EN', fr: 'FR' };

type NavItem = (typeof allNavItems)[number];

export default function Navbar() {
  const { language, setLanguage, t, dir } = useLanguage();
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMoreOpen(false);
        setIsMobileMoreOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setIsOpen(false);
    setIsMoreOpen(false);
    setIsMobileMoreOpen(false);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    closeMenus();
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const switchLang = () => {
    const langs: Language[] = ['ar', 'en', 'fr'];
    const next = langs[(langs.indexOf(language) + 1) % langs.length];
    setLanguage(next);
  };

  const sectionIds: Record<NavItem, string> = {
    home: 'hero',
    about: 'about',
    skills: 'skills',
    experience: 'experience',
    projects: 'projects',
    publications: 'publications',
    talks: 'talks',
    teaching: 'teaching',
    grants: 'grants',
    timeline: 'timeline',
    services: 'services',
    achievements: 'achievements',
    gallery: 'gallery',
    knowledge: 'knowledge',
    booking: 'booking',
    contact: 'contact',
  };

  const pageRoutes: Partial<Record<NavItem, string>> = {
    publications: '/publications',
  };

  const handleLogoClick = () => {
    closeMenus();
    if (pathname === '/') {
      scrollToSection('hero');
    } else {
      router.push('/#hero');
    }
  };

  const handleNavClick = (item: NavItem) => {
    if (pageRoutes[item]) {
      router.push(pageRoutes[item]!);
      closeMenus();
      return;
    }

    if (pathname === '/') {
      scrollToSection(sectionIds[item]);
      return;
    }

    const sectionId = sectionIds[item];
    router.push(`/#${sectionId}`);
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 250);
    closeMenus();
  };

  const renderNavButton = (item: NavItem, mobile = false) => (
    <button
      key={item}
      onClick={() => handleNavClick(item)}
      className={mobile
        ? 'w-full text-left rtl:text-right px-4 py-3 rounded-lg text-sm font-medium dark:text-gray-300 text-gray-600 dark:hover:text-cyan-400 hover:text-cyan-600 dark:hover:bg-slate-800/40 hover:bg-gray-50 transition-colors min-h-[44px]'
        : 'px-3 py-2 rounded-lg text-sm font-medium dark:text-gray-300 text-gray-600 dark:hover:text-cyan-400 hover:text-cyan-600 transition-colors min-h-[44px]'}
      role={mobile ? undefined : 'menuitem'}
    >
      {t.nav[item]}
    </button>
  );

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'dark:bg-[#0a0e27]/90 bg-white/90 backdrop-blur-xl shadow-lg dark:shadow-cyan-500/5'
          : 'dark:bg-transparent bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button
            onClick={handleLogoClick}
            className="flex items-center gap-2 min-h-[44px]"
            aria-label={language === 'ar' ? 'العودة إلى الصفحة الرئيسية' : language === 'fr' ? "Retour à l'accueil" : 'Return to homepage'}
          >
            <span className="text-2xl">🌾</span>
            <span className="font-bold text-lg dark:text-white text-gray-900">
              {language === 'ar' ? 'عبد القادر عطيه' : 'Abdelkader Atia'}
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {primaryNavItems.map((item) => renderNavButton(item))}
            <div ref={moreMenuRef} className="relative">
              <button
                onClick={() => setIsMoreOpen((open) => !open)}
                className="px-3 py-2 rounded-lg text-sm font-medium dark:text-gray-300 text-gray-600 dark:hover:text-cyan-400 hover:text-cyan-600 transition-colors min-h-[44px] flex items-center gap-1"
                aria-haspopup="menu"
                aria-expanded={isMoreOpen}
              >
                {t.nav.more}
                <ChevronDown size={15} className={`transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-52 rounded-xl border dark:border-white/10 border-gray-200 dark:bg-[#0f1636]/95 bg-white/95 backdrop-blur-xl p-2 shadow-xl"
                    role="menu"
                  >
                    {secondaryNavItems.map((item) => renderNavButton(item))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={switchLang}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold dark:bg-slate-800/60 bg-gray-100 dark:text-cyan-400 text-cyan-600 dark:hover:bg-slate-700/60 hover:bg-gray-200 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Switch language"
            >
              {langLabels[language]}
            </button>

            {mounted && (
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg dark:bg-slate-800/60 bg-gray-100 dark:text-yellow-400 text-yellow-600 dark:hover:bg-slate-700/60 hover:bg-gray-200 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Toggle theme"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}

            <div className="relative">
              <ThemeCustomizer />
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg dark:bg-slate-800/60 bg-gray-100 dark:text-white text-gray-900 dark:hover:bg-slate-700/60 hover:bg-gray-200 transition-all min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden dark:bg-[#0a0e27]/95 bg-white/95 backdrop-blur-xl border-t dark:border-white/10 border-gray-200"
          >
            <div className="px-4 py-4 space-y-1">
              {primaryNavItems.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: dir === 'rtl' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {renderNavButton(item, true)}
                </motion.div>
              ))}
              <button
                onClick={() => setIsMobileMoreOpen((open) => !open)}
                className="w-full flex items-center justify-between text-left rtl:text-right px-4 py-3 rounded-lg text-sm font-semibold dark:text-cyan-400 text-cyan-600 dark:hover:bg-slate-800/40 hover:bg-gray-50 transition-colors min-h-[44px]"
                aria-expanded={isMobileMoreOpen}
                aria-controls="mobile-secondary-nav"
              >
                <span>{t.nav.more}</span>
                <ChevronDown size={16} className={`transition-transform ${isMobileMoreOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence initial={false}>
                {isMobileMoreOpen && (
                  <motion.div
                    id="mobile-secondary-nav"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-1 overflow-hidden pl-2 rtl:pl-0 rtl:pr-2"
                  >
                    {secondaryNavItems.map((item, i) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, x: dir === 'rtl' ? 12 : -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.03 }}
                      >
                        {renderNavButton(item, true)}
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
