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
import { ResponsiveImage } from './ResponsiveImage';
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

  const mainPortraitY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], [8, -42]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const mainPointerX = useTransform(smoothPointerX, [-1, 1], [-5, 5]);
  const mainPointerY = useTransform(smoothPointerY, [-1, 1], [-4, 4]);
  const floatPointerX = useTransform(smoothPointerX, [-1, 1], [10, -10]);
  const floatPointerY = useTransform(smoothPointerY, [-1, 1], [8, -8]);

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
      className="relative flex flex-col justify-between bg-milk pt-18 lg:min-h-[calc(100svh-1px)] lg:pt-20"
    >
      {/* Основная журнальная сетка первого экрана */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-8 lg:px-10 lg:py-6 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Левая колонка: заголовок, подзаголовок, кнопки CTA и лёгкая журнальная полоса цифр снизу */}
          <div className="order-1 text-center lg:col-span-7 lg:text-left xl:col-span-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
              className="mb-3 flex flex-wrap items-center justify-center gap-2.5 sm:mb-4 sm:gap-3 lg:justify-start"
            >
              <span className="font-body text-[11px] font-medium tracking-[0.18em] whitespace-nowrap text-ink-muted uppercase">
                // СЕЗОН 2026
              </span>
              <span className="h-px w-6 bg-ink/25 sm:w-8" aria-hidden="true" />
              <span className="font-body text-[11px] tracking-[0.12em] text-ink-muted uppercase">
                {clubData.brand.eyebrow}
              </span>
            </motion.div>

            <div className="overflow-hidden py-1 -my-1">
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(2.45rem,5.4vw,5.6rem)] leading-[0.92] font-light tracking-[-0.02em] text-ink uppercase"
              >
                BEAUTY ЦЕХ
                <span className="block font-normal italic tracking-[0.01em] text-accent">
                  CLUB
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
              className="mx-auto mt-3.5 max-w-lg font-body text-sm leading-relaxed text-ink-muted sm:mt-4 sm:text-base lg:mx-0 lg:text-[17px]"
            >
              {clubData.brand.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: EDITORIAL_EASE }}
              className="mt-5 flex flex-col items-center gap-3.5 sm:mt-6 sm:flex-row sm:justify-center sm:gap-5 lg:justify-start lg:gap-7"
            >
              <SheenButton
                variant="primary"
                size="lg"
                onClick={handleJoin}
                className="w-full whitespace-nowrap sm:w-auto"
              >
                {clubData.brand.ctaPrimary}
              </SheenButton>

              <a
                href="#poster"
                onClick={handlePosterScroll}
                className="group inline-flex items-center justify-center gap-1.5 py-1 font-body text-xs font-medium tracking-[0.12em] whitespace-nowrap text-ink uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-[13px]"
              >
                <span>{clubData.brand.ctaSecondary}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Редакционная линейка преимуществ и цены под кнопками — как на эталоне */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.26, ease: EDITORIAL_EASE }}
              className="mx-auto mt-6 grid max-w-lg grid-cols-2 gap-y-4 border-t border-[var(--border)] pt-4 text-center sm:mt-7 sm:flex sm:max-w-[540px] sm:items-start sm:justify-between sm:gap-4 sm:pt-5 sm:text-left lg:mx-0"
            >
              {clubData.brand.heroHighlights.map((item, idx) => (
                <div
                  key={item.id}
                  className={`px-2.5 ${
                    idx % 2 === 1 ? 'border-l border-[var(--border)]' : ''
                  } sm:px-0 ${
                    idx > 0
                      ? 'sm:border-l sm:border-[var(--border)] sm:pl-4'
                      : ''
                  }`}
                >
                  <p className="font-display text-[19px] leading-tight font-normal whitespace-nowrap text-ink sm:text-[18px] xl:text-[20px]">
                    {item.value}
                  </p>
                  <p className="mt-1 font-body text-[10px] leading-snug tracking-[0.04em] whitespace-nowrap text-ink-muted uppercase sm:text-[10.5px]">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Правая колонка: главный портрет в естественной портретной пропорции 3:4 без обрезания */}
          <div className="relative order-2 flex justify-center lg:col-span-5 lg:justify-end xl:col-span-6">
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[430px] xl:max-w-[490px]">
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
                        : { opacity: 0, scale: 1.03 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                    className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-linen"
                  >
                    <ResponsiveImage
                      src={clubData.brand.heroImage}
                      alt={clubData.brand.heroImageAlt}
                      priority
                      sizes="(max-width: 639px) 92vw, (max-width: 1023px) 420px, 490px"
                      className="h-full w-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161413]/20 via-transparent to-transparent"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Вторая карточка с xl (1280px+), без наезда на текст и цифры */}
              <motion.div
                style={{ y: prefersReducedMotion ? 0 : floatingCardY }}
                className="pointer-events-none absolute z-20 hidden xl:block xl:-bottom-4 xl:-left-6 xl:w-[144px] 2xl:-left-10 2xl:w-[158px]"
              >
                <motion.div
                  style={{
                    x: enablePointerParallax ? floatPointerX : 0,
                    y: enablePointerParallax ? floatPointerY : 0,
                  }}
                >
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: EDITORIAL_EASE }}
                    className="overflow-hidden rounded-lg border border-[var(--border)] bg-card p-1.5 shadow-[0_20px_45px_rgba(22,20,19,0.12)]"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-linen">
                      <ResponsiveImage
                        src={clubData.brand.heroFloatingImage}
                        alt={clubData.brand.heroFloatingImageAlt}
                        priority
                        sizes="170px"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <p className="mt-1.5 px-1 pb-0.5 font-body text-[11px] leading-tight tracking-[0.03em] text-ink-muted">
                      {clubData.brand.heroFloatingCaption}
                    </p>
                  </motion.div>
                </motion.div>
              </motion.div>

              <p className="mt-2.5 text-center font-body text-xs tracking-[0.04em] text-ink-muted lg:text-right xl:hidden">
                {clubData.brand.heroFloatingCaption}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Бегущая строка направлений */}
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
            <span className="pr-8 font-body text-[11px] font-medium tracking-[0.2em] text-ink/80 uppercase sm:text-xs">
              {tickerSequence}  ·  {tickerSequence}
            </span>
            <span
              aria-hidden="true"
              className="pr-8 font-body text-[11px] font-medium tracking-[0.2em] text-ink/80 uppercase sm:text-xs"
            >
              {tickerSequence}  ·  {tickerSequence}
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
