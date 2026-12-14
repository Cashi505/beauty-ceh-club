import { Award, Lock, MessageCircle, Sparkles, TrendingUp, type LucideIcon } from 'lucide-react';
import { clubData } from '../data/clubData';
import { ResponsiveImage } from './ResponsiveImage';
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
  const [imgPrimary, imgSecondary] = community.collageImages;
  const optionalTelegramImage = community.telegramPreviewImage?.trim();
  const optionalTeachingImage = community.teachingImage?.trim();

  return (
    <section
      id="community"
      className="border-t border-[var(--border)] bg-[var(--bg-linen)] py-12 sm:py-18 lg:py-26"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-start gap-9 lg:grid-cols-12 lg:gap-12">
          {/* Левая колонка: заголовок и 4 опоры комьюнити */}
          <div className="min-w-0 lg:col-span-6">
            <div className="text-center lg:text-left">
              <p className="font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                06 // {community.eyebrow}
              </p>
              <MaskReveal className="mt-2.5">
                <h2 className="font-display text-[clamp(1.55rem,5.1vw,2.65rem)] leading-[1.04] font-normal tracking-[-0.015em] text-[var(--ink)] lg:text-[clamp(2.05rem,3.3vw,2.95rem)]">
                  {community.title}
                </h2>
              </MaskReveal>
              <p className="mx-auto mt-3.5 max-w-xl font-body text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:mx-0">
                {community.subtitle}
              </p>
            </div>

            <div className="mt-7 border-b border-[var(--border)] sm:mt-8">
              {community.pillars.map((pillar) => {
                const IconComponent = PILLAR_ICONS[pillar.id] ?? Sparkles;
                return (
                  <article
                    key={pillar.id}
                    className="border-t border-[var(--border)] py-4 sm:py-5"
                  >
                    <div className="flex items-start gap-3.5">
                      <div className="mt-0.5 flex shrink-0 items-center gap-2 text-[var(--accent)]">
                        <span className="font-display text-lg leading-none tracking-[0.04em]">
                          {pillar.number}
                        </span>
                        <IconComponent size={17} strokeWidth={1.5} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl leading-tight font-normal text-[var(--ink)] sm:text-2xl">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 font-body text-sm leading-relaxed text-[var(--ink-muted)]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Правая колонка: процесс обучения + ритм закрытого клуба (и слоты под скрины Telegram от Анны) */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              {imgPrimary && (
                <ParallaxFrame
                  offset={18}
                  scale={1.08}
                  className="col-span-7 aspect-[4/5] rounded-xl border border-[var(--border)] bg-[var(--bg-card)]"
                >
                  <ResponsiveImage
                    src={optionalTeachingImage || imgPrimary.src}
                    alt={
                      optionalTeachingImage
                        ? community.teachingImageAlt ?? imgPrimary.alt
                        : imgPrimary.alt
                    }
                    sizes="(max-width: 1023px) 54vw, 26vw"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </ParallaxFrame>
              )}

              {imgSecondary && (
                <ParallaxFrame
                  offset={24}
                  scale={1.08}
                  className="col-span-5 mt-5 aspect-[3/4] rounded-xl border border-[var(--border)] bg-[var(--bg-card)] sm:mt-8"
                >
                  <ResponsiveImage
                    src={optionalTelegramImage || imgSecondary.src}
                    alt={
                      optionalTelegramImage
                        ? community.telegramPreviewAlt ?? imgSecondary.alt
                        : imgSecondary.alt
                    }
                    sizes="(max-width: 1023px) 38vw, 19vw"
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </ParallaxFrame>
              )}
            </div>

            {/* Карточка устройства закрытого клуба */}
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                <div className="flex items-center gap-2">
                  <Lock className="h-4 w-4 shrink-0 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
                  <h3 className="font-display text-xl leading-none font-normal text-[var(--ink)] sm:text-2xl">
                    {community.insideCardTitle}
                  </h3>
                </div>
                <span className="rounded-sm bg-linen px-2.5 py-1 font-body text-[10px] font-medium tracking-[0.1em] whitespace-nowrap text-ink-muted uppercase">
                  Закрытый доступ
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {community.insideRituals.map((ritual) => (
                  <div key={ritual.id} className="border-l-2 border-accent/40 pl-3">
                    <p className="font-body text-xs font-semibold tracking-[0.04em] text-ink uppercase">
                      {ritual.period}
                    </p>
                    <p className="mt-1 font-body text-[13px] leading-snug text-ink-muted">
                      {ritual.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
