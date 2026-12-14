import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { clubData, type DirectionItem } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { ResponsiveImage } from './ResponsiveImage';
import { MaskReveal } from './motion/MaskReveal';
import { ParallaxFrame } from './motion/ParallaxFrame';

export interface DirectionsSectionProps {
  onDirectionSelect?: (direction: DirectionItem) => void;
}

export function DirectionsSection({ onDirectionSelect }: DirectionsSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleCardToggle = (item: DirectionItem) => {
    setActiveId((prev) => (prev === item.id ? null : item.id));
    trackEvent('direction_card_click', { direction_id: item.id });
    onDirectionSelect?.(item);
  };

  return (
    <section
      id="directions"
      className="relative bg-milk py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
        <div className="mb-8 flex flex-col items-center justify-between gap-4 border-b border-[var(--border)] pb-6 text-center lg:mb-10 lg:flex-row lg:items-end lg:pb-8 lg:text-left">
          <div className="max-w-2xl">
            <MaskReveal distance={14} duration={0.6}>
              <p className="mb-2.5 font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                02 // {clubData.directionsSection.eyebrow}
              </p>
            </MaskReveal>

            <MaskReveal delay={0.06} distance={22} duration={0.75}>
              <h2 className="font-display text-[clamp(1.95rem,4vw,3.5rem)] leading-[0.98] font-light tracking-[-0.015em] text-ink">
                {clubData.directionsSection.title}
              </h2>
            </MaskReveal>
          </div>

          <MaskReveal delay={0.12} distance={16} duration={0.7} className="max-w-md">
            <p className="font-body text-sm leading-relaxed text-ink-muted sm:text-base">
              {clubData.directionsSection.subtitle}
            </p>
          </MaskReveal>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6">
          {clubData.directions.map((item, index) => {
            const isActive = activeId === item.id;
            const orderNumber = String(index + 1).padStart(2, '0');

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleCardToggle(item)}
                aria-expanded={isActive}
                className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-linen text-left transition-colors duration-300 hover:border-ink/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:aspect-[2/3] xl:min-h-[390px]"
              >
                <ParallaxFrame
                  className="h-full w-full"
                  offset={16}
                  scale={1.07}
                >
                  <ResponsiveImage
                    src={item.image}
                    alt={item.imageAlt}
                    sizes="(max-width: 767px) 46vw, (max-width: 1279px) 31vw, 16vw"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </ParallaxFrame>

                {/* Защитный градиент для контрастности подписей */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-400 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#161413]/95 via-[#161413]/72 to-[#161413]/38'
                      : 'bg-gradient-to-t from-[#161413]/90 via-[#161413]/30 to-[#161413]/32 group-hover:from-[#161413]/95 group-hover:via-[#161413]/72'
                  }`}
                />

                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-3.5 sm:top-3.5">
                  <span className="font-body text-[11px] font-medium tracking-[0.18em] text-[#FCFBF9]/95">
                    {orderNumber}
                  </span>
                  <span className="font-body text-[10px] font-medium tracking-[0.14em] text-[#DFC7B2] uppercase sm:text-[11px]">
                    {item.tag}
                  </span>
                </div>

                <div className="absolute inset-x-3 bottom-3 z-10 sm:inset-x-3.5 sm:bottom-3.5">
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="font-display text-[21px] leading-[1.08] font-normal text-[#FCFBF9] sm:text-2xl">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#161413]/45 text-[#FCFBF9] xl:hidden"
                    >
                      {isActive ? (
                        <Minus className="h-3 w-3" />
                      ) : (
                        <Plus className="h-3 w-3" />
                      )}
                    </span>
                  </div>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-2 font-body text-[13px] leading-[1.42] font-normal text-[#FCFBF9]/95 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
