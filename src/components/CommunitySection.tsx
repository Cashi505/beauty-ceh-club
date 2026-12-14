import { Award, MessageCircle, Sparkles, TrendingUp, type LucideIcon } from 'lucide-react';
import { clubData } from '../data/clubData';
import { MaskReveal } from './motion/MaskReveal';
import { ParallaxFrame } from './motion/ParallaxFrame';

const PILLAR_ICONS: Record<string, LucideIcon> = {
  'pillar-chat': MessageCircle,
  'pillar-feedback': Sparkles,
  'pillar-challenges': Award,
  'pillar-growth': TrendingUp,
};

export function CommunitySection() {
  const { community } = clubData;
  const [imgTopLeft, imgTopRight, imgBottomLeft, imgBottomRight] =
    community.collageImages;

  return (
    <section
      id="community"
      className="border-t border-[var(--border)] bg-[var(--bg-linen)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Левая колонка: редакционный заголовок и 4 ценности с тонкими разделителями */}
          <div className="lg:col-span-6">
            <div className="text-center lg:text-left">
              <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--ink-muted)] uppercase">
                {community.eyebrow}
              </p>
              <MaskReveal className="mt-3">
                <h2 className="font-display text-4xl leading-[1.02] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-5xl lg:text-[54px]">
                  {community.title}
                </h2>
              </MaskReveal>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:mx-0">
                {community.subtitle}
              </p>
            </div>

            <div className="mt-10 border-b border-[var(--border)]">
              {community.pillars.map((pillar) => {
                const IconComponent = PILLAR_ICONS[pillar.id] ?? Sparkles;
                return (
                  <article
                    key={pillar.id}
                    className="border-t border-[var(--border)] py-5 sm:py-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex shrink-0 items-center gap-2.5 text-[var(--accent)]">
                        <span className="font-display text-lg leading-none tracking-[0.04em]">
                          {pillar.number}
                        </span>
                        <IconComponent size={18} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-2xl leading-tight font-normal text-[var(--ink)]">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Правая колонка: асимметричный редакционный фотоколлаж в стиле Arden House */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-4 sm:gap-5">
              {/* Левый столбец коллажа */}
              <div className="col-span-6 flex flex-col gap-4 sm:gap-5">
                {imgTopLeft && (
                  <ParallaxFrame
                    offset={22}
                    scale={1.1}
                    className="aspect-[3/4] w-full border border-[var(--border)] bg-[var(--bg-card)]"
                  >
                    <img
                      src={imgTopLeft.src}
                      alt={imgTopLeft.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </ParallaxFrame>
                )}

                {imgBottomLeft && (
                  <ParallaxFrame
                    offset={34}
                    scale={1.12}
                    className="aspect-[4/3] w-full border border-[var(--border)] bg-[var(--bg-card)]"
                  >
                    <img
                      src={imgBottomLeft.src}
                      alt={imgBottomLeft.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </ParallaxFrame>
                )}
              </div>

              {/* Правый столбец коллажа со смещением по вертикали */}
              <div className="col-span-6 mt-8 flex flex-col gap-4 sm:mt-12 sm:gap-5">
                {imgTopRight && (
                  <ParallaxFrame
                    offset={38}
                    scale={1.12}
                    className="aspect-[4/3] w-full border border-[var(--border)] bg-[var(--bg-card)]"
                  >
                    <img
                      src={imgTopRight.src}
                      alt={imgTopRight.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </ParallaxFrame>
                )}

                {imgBottomRight && (
                  <ParallaxFrame
                    offset={26}
                    scale={1.1}
                    className="aspect-[3/4] w-full border border-[var(--border)] bg-[var(--bg-card)]"
                  >
                    <img
                      src={imgBottomRight.src}
                      alt={imgBottomRight.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                  </ParallaxFrame>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
