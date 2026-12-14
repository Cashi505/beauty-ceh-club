import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { clubData } from '../data/clubData';
import { scrollToTarget } from '../lib/useLenis';
import { trackEvent } from '../lib/analytics';
import { SheenButton } from './motion/SheenButton';

export interface NavbarProps {
  onJoinClick: () => void;
}

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'О клубе', href: '#directions' },
  { label: 'Афиша', href: '#poster' },
  { label: 'Библиотека', href: '#library' },
  { label: 'Отзывы', href: '#reviews' },
];

export function Navbar({ onJoinClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    trackEvent('nav_link_click', { target: href });
    scrollToTarget(href);
  };

  const handleLogoClick = () => {
    setMobileOpen(false);
    scrollToTarget('top');
  };

  const handleJoin = () => {
    setMobileOpen(false);
    trackEvent('navbar_join_click');
    onJoinClick();
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        isScrolled || mobileOpen
          ? 'border-b border-[var(--border)] bg-milk/90 py-3.5 backdrop-blur-md md:py-4'
          : 'border-b border-transparent bg-transparent py-5 md:py-6'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={handleLogoClick}
          className="group inline-flex cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          aria-label="Вернуться в начало страницы BEAUTY ЦЕХ CLUB"
        >
          <span className="font-display text-lg font-medium tracking-[0.14em] text-ink uppercase transition-colors group-hover:text-accent sm:text-xl">
            {clubData.brand.title}
          </span>
        </button>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-8 md:flex lg:gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 font-body text-xs font-medium tracking-[0.12em] text-ink/80 uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SheenButton
              variant="primary"
              size="sm"
              onClick={handleJoin}
              className="px-6"
            >
              {clubData.brand.ctaPrimary}
            </SheenButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-card/80 text-ink transition-colors hover:border-ink/30 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[var(--border)] bg-milk/95 backdrop-blur-md md:hidden"
          >
            <nav
              aria-label="Мобильное меню"
              className="mx-auto flex max-w-[1440px] flex-col gap-1 px-5 py-6 sm:px-8"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(item.href);
                  }}
                  className="border-b border-[var(--border)] py-3.5 font-display text-2xl font-normal tracking-[0.04em] text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-5">
                <SheenButton
                  variant="primary"
                  size="md"
                  onClick={handleJoin}
                  className="w-full"
                >
                  {clubData.brand.ctaPrimary}
                </SheenButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
