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

const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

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

  // Независимые процентные скорости для 4 глубинных слоёв (без обрезки головы и без зазоров)
  const backdropY = useTransform(scrollYProgress, [0, 1], ['-3%', '8%']);
  const sandwichedTypeY = useTransform(scrollYProgress, [0, 1], ['2%', '-12%']);
  const subjectY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);
  const nearAccentY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%']);
  const floatingCardY = useTransform(scrollYProgress, [0, 1], [20, -80]);
  const tickerScrollX = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });

  const frameRotateY = useTransform(smoothPointerX, [-1, 1], [-5, 5]);
  const frameRotateX = useTransform(smoothPointerY, [-1, 1], [4, -4]);
  const sheenX = useTransform(smoothPointerX, [-1, 1], ['-18%', '18%']);
  const sheenY = useTransform(smoothPointerY, [-1, 1], ['-12%', '12%']);

  const backdropPointerX = useTransform(smoothPointerX, [-1, 1], [-14, 14]);
  const backdropPointerY = useTransform(smoothPointerY, [-1, 1], [-10, 10]);
  const sandwichedPointerX = useTransform(smoothPointerX, [-1, 1], [18, -18]);
  const sandwichedPointerY = useTransform(smoothPointerY, [-1, 1], [12, -12]);
  const subjectPointerX = useTransform(smoothPointerX, [-1, 1], [-16, 16]);
  const subjectPointerY = useTransform(smoothPointerY, [-1, 1], [-8, 8]);
  const nearPointerX = useTransform(smoothPointerX, [-1, 1], [20, -20]);
  const nearPointerY = useTransform(smoothPointerY, [-1, 1], [12, -12]);
  const floatPointerX = useTransform(smoothPointerX, [-1, 1], [26, -26]);
  const floatPointerY = useTransform(smoothPointerY, [-1, 1], [18, -18]);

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
      className="relative flex flex-col justify-between bg-milk pt-18 lg:min-h-[calc(100svh-1px)] lg:pt-18"
    >
      {/* Основная журнальная сетка первого экрана */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 items-center px-4 pt-4 pb-6 sm:px-8 sm:pt-6 sm:pb-8 lg:px-10 lg:py-4 xl:px-12">
        <div className="mx-auto grid w-full max-w-[1180px] grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Левая колонка: заголовок, подзаголовок, кнопки CTA и лёгкая журнальная полоса цифр снизу */}
          <div className="order-1 text-center lg:col-span-7 lg:text-left xl:col-span-6">
            <div className="overflow-hidden py-1 -my-1">
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
                className="font-display text-[clamp(2.55rem,5.5vw,5.6rem)] leading-[0.92] font-light tracking-[-0.02em] text-ink uppercase"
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
              transition={{ duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE }}
              className="mx-auto mt-4 max-w-[52ch] font-body text-sm leading-relaxed text-ink-muted sm:mt-4.5 sm:text-base lg:mx-0 lg:text-[17px]"
            >
              {clubData.brand.subtitle}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EDITORIAL_EASE }}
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
                className="group inline-flex min-h-[44px] items-center justify-center gap-1.5 py-1 font-body text-xs font-medium tracking-[0.12em] whitespace-nowrap text-ink uppercase transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:text-[13px]"
              >
                <span>{clubData.brand.ctaSecondary}</span>
                <ArrowDownRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Редакционная линейка преимуществ и цены под кнопками */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EDITORIAL_EASE }}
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
                  <p className="font-display text-[19px] leading-tight font-normal tabular-nums whitespace-nowrap text-ink sm:text-[18px] xl:text-[20px]">
                    {item.value}
                  </p>
                  <p className="mt-1 font-body text-[10px] leading-snug tracking-[0.04em] whitespace-nowrap text-ink-muted uppercase sm:text-[10.5px]">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Правая колонка: 4-слойная 2.5D-сцена с 3D-наклоном и типографикой за силуэтом */}
          <div className="relative order-2 flex justify-center lg:col-span-5 lg:justify-end xl:col-span-6">
            <div className="relative w-full max-w-[360px] [perspective:1100px] sm:max-w-[420px] lg:max-w-[430px] xl:max-w-[490px]">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, scale: 1.03 }
                }
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                style={{
                  rotateY: enablePointerParallax ? frameRotateY : 0,
                  rotateX: enablePointerParallax ? frameRotateX : 0,
                  transformStyle: 'preserve-3d',
                  willChange: enablePointerParallax ? 'transform' : 'auto',
                }}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-linen shadow-[var(--shadow-editorial-lg)]"
              >
                {/* Слой 1 (z-scene): студийный фон со шторами */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{
                    y: prefersReducedMotion ? 0 : backdropY,
                    x: enablePointerParallax ? backdropPointerX : 0,
                    scale: prefersReducedMotion ? 1 : 1.22,
                    willChange: prefersReducedMotion ? 'auto' : 'transform',
                  }}
                >
                  <motion.div
                    className="h-full w-full"
                    style={{
                      y: enablePointerParallax ? backdropPointerY : 0,
                    }}
                  >
                    <img
                      src="/images/parallax/hero-backdrop.png"
                      alt=""
                      aria-hidden="true"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top select-none"
                    />
                  </motion.div>
                </motion.div>

                {/* Слой 2 (Z-Sandwiched): две полосы типографики по краям и за силуэтом модели */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between px-3 py-[6%] text-center select-none"
                  style={{
                    y: prefersReducedMotion ? 0 : sandwichedTypeY,
                    x: enablePointerParallax ? sandwichedPointerX : 0,
                    willChange: prefersReducedMotion ? 'auto' : 'transform',
                  }}
                >
                  <motion.div
                    style={{
                      y: enablePointerParallax ? sandwichedPointerY : 0,
                    }}
                    className="w-full"
                  >
                    <p className="font-display text-[clamp(2.5rem,5.8vw,4.6rem)] leading-[0.9] font-light tracking-[0.22em] text-[#FCFBF9]/80 uppercase">
                      BEAUTY
                    </p>
                  </motion.div>

                  <motion.div
                    style={{
                      y: enablePointerParallax ? sandwichedPointerY : 0,
                    }}
                    className="mb-[22%] flex w-full items-center justify-between px-1 font-display text-[clamp(1.65rem,3.6vw,2.85rem)] leading-none font-light tracking-[0.26em] text-[#DFC7B2]/85 uppercase"
                  >
                    <span>ЦЕХ</span>
                    <span className="italic">CLUB</span>
                  </motion.div>
                </motion.div>

                {/* Слой 3 (z-mid): вырезанный портрет модели с прозрачным альфа-каналом */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-20"
                  style={{
                    y: prefersReducedMotion ? 0 : subjectY,
                    x: enablePointerParallax ? subjectPointerX : 0,
                    scale: prefersReducedMotion ? 1 : 1.1,
                    transformOrigin: '50% 15%',
                    willChange: prefersReducedMotion ? 'auto' : 'transform',
                  }}
                >
                  <motion.div
                    className="h-full w-full"
                    style={{
                      y: enablePointerParallax ? subjectPointerY : 0,
                    }}
                  >
                    <img
                      src="/images/parallax/hero-subject.png"
                      alt={clubData.brand.heroImageAlt}
                      fetchPriority="high"
                      className="h-full w-full object-cover object-top select-none"
                    />
                  </motion.div>
                </motion.div>

                {/* Слой 4 (z-near): мягкий акцент переднего плана в правом нижнем углу */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30"
                  style={{
                    y: prefersReducedMotion ? 0 : nearAccentY,
                    x: enablePointerParallax ? nearPointerX : 0,
                    scale: prefersReducedMotion ? 1 : 1.16,
                    willChange: prefersReducedMotion ? 'auto' : 'transform',
                  }}
                >
                  <motion.div
                    className="h-full w-full"
                    style={{
                      y: enablePointerParallax ? nearPointerY : 0,
                    }}
                  >
                    <img
                      src="/images/parallax/hero-foreground-accent.png"
                      alt=""
                      className="h-full w-full object-cover object-bottom select-none"
                    />
                  </motion.div>
                </motion.div>

                {/* Динамический световой блик при движении курсора */}
                {enablePointerParallax && (
                  <motion.div
                    aria-hidden="true"
                    style={{ x: sheenX, y: sheenY }}
                    className="pointer-events-none absolute -inset-12 z-30 bg-[radial-gradient(circle_at_50%_40%,rgba(252,251,249,0.14),transparent_58%)]"
                  />
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-t from-[#161413]/22 via-transparent to-transparent"
                />
              </motion.div>

              {/* Вторая карточка с xl (1280px+), без наезда на текст и цифры */}
              <motion.div
                style={{ y: prefersReducedMotion ? 0 : floatingCardY }}
                className="pointer-events-none absolute z-40 hidden xl:block xl:bottom-2 xl:-left-6 xl:w-[140px] 2xl:bottom-3 2xl:-left-10 2xl:w-[154px]"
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
                    className="overflow-hidden rounded-lg border border-[var(--border)] bg-card p-1.5 shadow-[var(--shadow-editorial)]"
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

      {/* Бегущая строка направлений с ускорением при прокрутке */}
      <div className="relative z-10 w-full border-y border-[var(--border)] bg-linen/60 py-2.5 sm:py-3">
        <div className="overflow-hidden whitespace-nowrap">
          <motion.div
            style={{
              x: prefersReducedMotion ? 0 : tickerScrollX,
              willChange: prefersReducedMotion ? 'auto' : 'transform',
            }}
          >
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
