import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { clubData } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { SheenButton } from './motion/SheenButton';

export interface MobileStickyCtaProps {
  onJoinClick: () => void;
  isModalOpen?: boolean;
}

export function MobileStickyCta({
  onJoinClick,
  isModalOpen = false,
}: MobileStickyCtaProps) {
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [isPricingOrFooterReached, setIsPricingOrFooterReached] =
    useState(false);
  const [hasDomModal, setHasDomModal] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > 520;
      const pricingEl = document.getElementById('pricing');
      const reachedPricing = pricingEl
        ? pricingEl.getBoundingClientRect().top <= window.innerHeight * 0.85
        : false;

      setHasScrolledPastHero(scrolledPastHero);
      setIsPricingOrFooterReached(reachedPricing);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  useEffect(() => {
    const checkModalPresence = () => {
      setHasDomModal(Boolean(document.querySelector('[aria-modal="true"]')));
    };

    checkModalPresence();
    const observer = new MutationObserver(checkModalPresence);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => observer.disconnect();
  }, []);

  const isVisible =
    hasScrolledPastHero &&
    !isPricingOrFooterReached &&
    !isModalOpen &&
    !hasDomModal;

  const handleClick = () => {
    trackEvent('mobile_sticky_cta_click');
    onJoinClick();
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="mobile-sticky-cta"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-milk/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
        >
          <div className="mx-auto flex max-w-md items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-display text-lg leading-tight font-normal text-ink">
                {clubData.brand.title}
              </p>
              <p className="font-body text-[11px] text-ink-muted">
                от 967 ₽ в месяц · доступ сразу
              </p>
            </div>
            <SheenButton
              variant="primary"
              size="sm"
              onClick={handleClick}
              className="shrink-0"
            >
              {clubData.brand.ctaPrimary}
            </SheenButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
