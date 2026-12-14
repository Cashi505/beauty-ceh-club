import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { clubData } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { MaskReveal } from './motion/MaskReveal';
import { ParallaxFrame } from './motion/ParallaxFrame';

export function FounderSection() {
  const { founder, telegram } = clubData;
  const visualRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ['start end', 'end start'],
  });

  const detailDriftY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="founder"
      className="border-t border-[var(--border)] bg-[var(--bg-milk)] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Левая визуальная колонка: студийный портрет и перекрывающий кадр с кистью в 2.5D параллаксе */}
          <div ref={visualRef} className="lg:col-span-6">
            <div className="relative mx-auto max-w-[540px] pb-12 sm:pb-16 lg:mx-0">
              <ParallaxFrame
                offset={26}
                scale={1.1}
                className="aspect-[4/5] w-[86%] border border-[var(--border)] bg-[var(--bg-linen)] sm:w-[84%]"
              >
                <img
                  src={founder.studioImage}
                  alt={founder.studioImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </ParallaxFrame>

              <motion.div
                style={{
                  y: prefersReducedMotion ? 0 : detailDriftY,
                  willChange: prefersReducedMotion ? 'auto' : 'transform',
                }}
                className="absolute right-0 bottom-0 z-10 w-[50%] border-[6px] border-[var(--bg-milk)] bg-[var(--bg-card)] shadow-[0_20px_48px_rgba(22,20,19,0.14)] sm:w-[46%] sm:border-[8px]"
              >
                <div className="aspect-[4/5] w-full overflow-hidden bg-[var(--bg-linen)]">
                  <img
                    src={founder.detailImage}
                    alt={founder.detailImageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Правая текстовая колонка: имя, роль, история, метрики и ссылка на Telegram */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--ink-muted)] uppercase">
              {founder.eyebrow}
            </p>

            <MaskReveal className="mt-3">
              <h2 className="font-display text-4xl leading-[0.98] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-5xl lg:text-[60px]">
                {founder.name}
              </h2>
            </MaskReveal>

            <p className="mt-3 text-sm font-medium tracking-[0.04em] text-[var(--accent)] sm:text-base">
              {founder.role}
            </p>

            <div className="mt-6 space-y-4 text-left text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {founder.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <blockquote className="mt-7 border-l border-[var(--accent)]/45 pl-5 text-left font-display text-xl leading-snug italic text-[var(--ink)] sm:text-2xl">
              «{founder.quote}»
            </blockquote>

            {/* 3 монументальные метрики Анны Воробей */}
            <div className="mt-9 grid grid-cols-1 border-t border-b border-[var(--border)] sm:grid-cols-3">
              {founder.metrics.map((metric, idx) => (
                <div
                  key={metric.id}
                  className={`py-5 ${
                    idx > 0
                      ? 'border-t border-[var(--border)] sm:border-t-0 sm:border-l sm:pl-6'
                      : ''
                  } sm:pr-4`}
                >
                  <p className="font-display text-4xl leading-none font-normal tracking-[-0.02em] text-[var(--ink)] sm:text-[44px]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs tracking-[0.06em] text-[var(--ink-muted)] uppercase">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-center gap-4 lg:justify-start">
              <a
                href={telegram.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('founder_telegram_channel_click', {
                    channel: telegram.channelHandle,
                  })
                }
                className="group inline-flex items-center gap-2 border-b border-[var(--ink)]/30 pb-1 text-xs font-medium tracking-[0.14em] text-[var(--ink)] uppercase transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <span>Telegram-канал {telegram.channelHandle}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
