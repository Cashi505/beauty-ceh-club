import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { clubData } from '../data/clubData';
import { scrollToTarget } from '../lib/useLenis';
import { trackEvent } from '../lib/analytics';
import { SheenButton } from './motion/SheenButton';

export interface HeroSectionProps {
  onJoinClick: () => void;
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onJoinClick }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const media = window.matchMedia('(pointer: fine)');
    const update = () => setHasFinePointer(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // 2.5D multi-plane scroll transforms
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['0%', '-2.5%']);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const mainPortraitY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], [12, -56]);

  // Subtle pointer parallax (desktop fine pointer only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const mainPointerX = useTransform(smoothPointerX, [-1, 1], [-6, 6]);
  const mainPointerY = useTransform(smoothPointerY, [-1, 1], [-4, 4]);
  const floatPointerX = useTransform(smoothPointerX, [-1, 1], [14, -14]);
  const floatPointerY = useTransform(smoothPointerY, [-1, 1], [10, -10]);

  const enablePointerParallax = hasFinePointer && !prefersReducedMotion;

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!enablePointerParallax || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    if (!enablePointerParallax) return;
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleJoin = () => {
    trackEvent('hero_join_click');
    onJoinClick();
  };

  const handlePosterScroll = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    trackEvent('hero_poster_anchor_click');
    scrollToTarget('#poster');
  };

  const tickerSequence = clubData.brand.tickerItems.join('  ·  ');

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-milk pt-20 md:pt-22"
    >
      {/* Monumental ghosted watermark above the grid — visible & never behind the portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-18 z-0 overflow-hidden px-4 text-center select-none sm:top-18 lg:top-20"
      >
        <motion.div
          style={{
            x: prefersReducedMotion ? 0 : watermarkX,
            y: prefersReducedMotion ? 0 : watermarkY,
          }}
          className="mx-auto max-w-[1440px] text-center font-display text-[11vw] leading-[0.9] font-light tracking-[0.04em] whitespace-nowrap text-ink/[0.085] uppercase sm:text-[8.5vw] sm:tracking-[0.14em] lg:text-[6.8vw] lg:tracking-[0.26em]"
        >
          {clubData.brand.watermark}
        </motion.div>
      </div>

      {/* Main Editorial Cover Grid */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-5 pt-14 pb-4 sm:px-8 sm:pt-16 lg:px-12 lg:pt-14 lg:pb-5">
        <div className="grid w-full grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Masthead Typography & Actions */}
          <div className="order-1 text-center lg:col-span-6 lg:text-left xl:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
              className="mb-4 flex flex-wrap items-center justify-center gap-3 md:mb-5 lg:justify-start"
            >
              <span className="font-body text-[11px] font-medium tracking-[0.2em] whitespace-nowrap text-ink-muted uppercase">
                // СЕЗОН 2026
              </span>
              <span className="h-px w-8 bg-ink/20" aria-hidden="true" />
              <span className="font-body text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                {clubData.brand.eyebrow}
              </span>
            </motion.div>

            <div className="overflow-hidden py-1 -my-1">
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(2.55rem,5.6vw,5.75rem)] leading-[0.9] font-light tracking-[-0.02em] text-ink uppercase"
              >
                BEAUTY ЦЕХ
                <span className="block font-normal italic tracking-[0.01em] text-accent">
                  CLUB
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.14, ease: EDITORIAL_EASE }}
              className="mx-auto mt-4 max-w-lg font-body text-sm leading-relaxed text-ink-muted sm:text-base md:mt-5 lg:mx-0 lg:text-[17px]"
            >
              {clubData.brand.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-5 md:mt-7 lg:justify-start lg:gap-7"
            >
              <SheenButton
                variant="primary"
                size="lg"
                onClick={handleJoin}
                className="w-full sm:w-auto"
              >
                {clubData.brand.ctaPrimary}
              </SheenButton>

              <a
                href="#poster"
                onClick={handlePosterScroll}
                className="group inline-flex items-center justify-center gap-1.5 font-body text-xs font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-sm"
              >
                <span>{clubData.brand.ctaSecondary}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Editorial Quick Facts Strip — anchors the left column cleanly */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE }}
              className="mx-auto mt-8 hidden max-w-lg grid-cols-3 gap-4 border-t border-[var(--border)] pt-5 lg:mx-0 lg:grid"
            >
              <div>
                <p className="font-display text-2xl leading-none font-normal text-ink">
                  4 эфира
                </p>
                <p className="mt-1.5 font-body text-[11px] tracking-[0.06em] text-ink-muted uppercase">
                  каждый месяц
                </p>
              </div>
              <div className="border-l border-[var(--border)] pl-4">
                <p className="font-display text-2xl leading-none font-normal text-ink">
                  50+ уроков
                </p>
                <p className="mt-1.5 font-body text-[11px] tracking-[0.06em] text-ink-muted uppercase">
                  в базе клуба
                </p>
              </div>
              <div className="border-l border-[var(--border)] pl-4">
                <p className="font-display text-2xl leading-none font-normal text-ink">
                  от 967 ₽
                </p>
                <p className="mt-1.5 font-body text-[11px] tracking-[0.06em] text-ink-muted uppercase">
                  в месяц
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right/Center Visual Stage: Multi-Plane 2.5D Composition */}
          <div className="relative order-2 flex justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[480px] xl:max-w-[510px]">
              {/* Primary Tall Editorial Portrait (Scroll -> Pointer -> Entrance layers) */}
              <motion.div style={{ y: prefersReducedMotion ? 0 : mainPortraitY }}>
                <motion.div
                  style={{
                    x: enablePointerParallax ? mainPointerX : 0,
                    y: enablePointerParallax ? mainPointerY : 0,
                  }}
                >
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? false
                        : { opacity: 0, scale: 1.04 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
                    className="relative h-[44vh] min-h-[320px] max-h-[620px] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-linen sm:h-[48vh] lg:h-[clamp(440px,66vh,620px)]"
                  >
                    <img
                      src={clubData.brand.heroImage}
                      alt={clubData.brand.heroImageAlt}
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161413]/20 via-transparent to-transparent"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Floating Overlapping Accent Card (Desktop only — tucked cleanly off bottom-left edge, never covering the face) */}
              <motion.div
                style={{ y: prefersReducedMotion ? 0 : floatingCardY }}
                className="hidden lg:block absolute z-20 lg:-left-24 lg:-bottom-3 lg:w-[168px] xl:-left-28 xl:w-[178px]"
              >
                <motion.div
                  style={{
                    x: enablePointerParallax ? floatPointerX : 0,
                    y: enablePointerParallax ? floatPointerY : 0,
                  }}
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.85, delay: 0.25, ease: EDITORIAL_EASE }}
                    className="overflow-hidden rounded-lg border border-[var(--border)] bg-card p-1.5 shadow-[0_20px_45px_rgba(22,20,19,0.12)]"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-linen">
                      <img
                        src={clubData.brand.heroFloatingImage}
                        alt={clubData.brand.heroFloatingImageAlt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-1.5 px-1 pb-0.5 font-body text-[11px] leading-tight tracking-[0.04em] text-ink-muted">
                      {clubData.brand.heroFloatingCaption}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Clean non-overlapping editorial note below portrait on Mobile/Tablet */}
              <p className="mt-3 text-center font-body text-xs tracking-[0.06em] text-ink-muted lg:hidden">
                {clubData.brand.heroFloatingCaption}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Lookbook Ticker Strip */}
      <div className="relative z-10 w-full border-y border-[var(--border)] bg-linen/60 py-2.5 sm:py-3">
        <div className="overflow-hidden whitespace-nowrap">
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ['0%', '-50%'] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    repeat: Infinity,
                    repeatType: 'loop',
                    duration: 28,
                    ease: 'linear',
                  }
            }
            className="inline-flex w-max items-center"
          >
            <span className="pr-8 font-body text-[11px] font-medium tracking-[0.22em] text-ink/75 uppercase sm:text-xs">
              {tickerSequence}  ·  {tickerSequence}
            </span>
            <span
              aria-hidden="true"
              className="pr-8 font-body text-[11px] font-medium tracking-[0.22em] text-ink/75 uppercase sm:text-xs"
            >
              {tickerSequence}  ·  {tickerSequence}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
