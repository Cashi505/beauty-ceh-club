import { useState } from 'react';
import { clubData, type DirectionItem } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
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
      className="relative bg-milk py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col items-center justify-between gap-5 border-b border-[var(--border)] pb-8 text-center lg:mb-12 lg:flex-row lg:items-end lg:text-left">
          <div className="max-w-2xl">
            <MaskReveal distance={16} duration={0.65}>
              <p className="mb-3 font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                02 // {clubData.directionsSection.eyebrow}
              </p>
            </MaskReveal>

            <MaskReveal delay={0.08} distance={26} duration={0.8}>
              <h2 className="font-display text-[clamp(2.15rem,4vw,3.75rem)] leading-[0.98] font-light tracking-[-0.015em] text-ink">
                {clubData.directionsSection.title}
              </h2>
            </MaskReveal>
          </div>

          <MaskReveal delay={0.14} distance={18} duration={0.75} className="max-w-md">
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
                  offset={18}
                  scale={1.08}
                >
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </ParallaxFrame>

                {/* Scrim ensuring high contrast for white editorial typography */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                    isActive
                      ? 'bg-gradient-to-t from-[#161413]/95 via-[#161413]/68 to-[#161413]/35'
                      : 'bg-gradient-to-t from-[#161413]/88 via-[#161413]/25 to-[#161413]/30 group-hover:from-[#161413]/95 group-hover:via-[#161413]/72'
                  }`}
                />

                {/* Top Clean Editorial Index & Category (without dated glossy bubbles) */}
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
                  <span className="font-body text-[10px] font-medium tracking-[0.2em] text-[#FCFBF9]/90">
                    {orderNumber}
                  </span>
                  <span className="font-body text-[10px] font-medium tracking-[0.18em] text-[#DFC7B2] uppercase">
                    {item.tag}
                  </span>
                </div>

                {/* Bottom Title + Readable 14px Hover/Tap Description */}
                <div className="absolute inset-x-3 bottom-3.5 z-10 sm:inset-x-4 sm:bottom-4">
                  <h3 className="font-display text-2xl leading-tight font-normal text-[#FCFBF9] sm:text-[26px]">
                    {item.title}
                  </h3>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-2.5 font-body text-[13px] leading-[1.45] font-normal text-[#FCFBF9]/95 sm:text-[14px]">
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
