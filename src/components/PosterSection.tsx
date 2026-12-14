import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Calendar, Sparkles, X } from 'lucide-react';
import { clubData, type PosterEvent } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { MaskReveal } from './motion/MaskReveal';
import { SheenButton } from './motion/SheenButton';

export interface PosterSectionProps {
  onJoinClick: (tariffId?: string) => void;
}

export function PosterSection({ onJoinClick }: PosterSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<PosterEvent | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleCardClick = (eventItem: PosterEvent) => {
    trackEvent('poster_card_click', { event_id: eventItem.id });
    setSelectedEvent((prev) => (prev?.id === eventItem.id ? null : eventItem));
  };

  const handleJoin = (source: string) => {
    trackEvent('poster_join_click', { source });
    onJoinClick();
  };

  return (
    <section
      id="poster"
      className="relative border-y border-[var(--border)] bg-linen py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Sticky Editorial Column */}
          <div className="text-center lg:col-span-4 lg:text-left xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <MaskReveal distance={14} duration={0.6}>
                <p className="mb-3 font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                  03 // {clubData.posterSection.eyebrow}
                </p>
              </MaskReveal>

              <MaskReveal delay={0.08} distance={26} duration={0.8}>
                <h2 className="font-display text-[clamp(2.2rem,3.6vw,3.35rem)] leading-[0.95] font-light tracking-[-0.015em] text-ink uppercase">
                  {clubData.posterSection.title}
                </h2>
              </MaskReveal>

              <MaskReveal delay={0.14} distance={18} duration={0.7}>
                <p className="mt-4 font-body text-sm font-medium text-ink">
                  Афиша: {clubData.posterSection.monthLabel}
                </p>
                <p className="mx-auto mt-2 max-w-md font-body text-sm leading-relaxed text-ink-muted lg:mx-0">
                  {clubData.posterSection.subtitle}
                </p>
              </MaskReveal>

              <MaskReveal delay={0.2} distance={16} duration={0.7} className="mt-7 flex justify-center lg:block">
                <SheenButton
                  variant="primary"
                  size="md"
                  onClick={() => handleJoin('poster_sidebar')}
                  className="w-full sm:w-auto lg:w-full"
                >
                  Забронировать место в клубе
                </SheenButton>
              </MaskReveal>
            </div>
          </div>

          {/* Right Column: 4 Editorial Event Cards + Inline Detail Drawer */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {clubData.posterEvents.map((eventItem) => {
                const isSelected = selectedEvent?.id === eventItem.id;

                return (
                  <button
                    key={eventItem.id}
                    type="button"
                    onClick={() => handleCardClick(eventItem)}
                    aria-expanded={isSelected}
                    className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-card text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? 'border-accent shadow-[0_16px_38px_rgba(125,25,53,0.12)]'
                        : 'border-[var(--border)] hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_14px_34px_rgba(22,20,19,0.07)]'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-linen">
                      <img
                        src={eventItem.image}
                        alt={eventItem.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161413]/35 via-transparent to-transparent"
                      />

                      <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-sm border border-[var(--border)] bg-card/94 px-2.5 py-1 font-body text-[11px] font-medium tracking-[0.06em] text-ink backdrop-blur-sm">
                        <Calendar className="h-3 w-3 text-accent" />
                        {eventItem.date}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <p className="font-body text-[10px] font-medium tracking-[0.16em] text-accent uppercase">
                          {eventItem.format}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl leading-[1.08] font-normal text-ink transition-colors group-hover:text-accent">
                          {eventItem.title}
                        </h3>
                        <p className="mt-2.5 font-body text-xs leading-relaxed text-ink-muted sm:text-[13px]">
                          {eventItem.description}
                        </p>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                        <span className="font-body text-xs font-medium text-ink/85">
                          {eventItem.speaker}
                        </span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] text-ink transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-card">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Inline Expanded Event Detail Panel */}
            <AnimatePresence>
              {selectedEvent && (
                <motion.div
                  key={selectedEvent.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 14 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8 }
                  }
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-5 rounded-xl border border-accent/25 bg-card p-5 shadow-[0_14px_36px_rgba(22,20,19,0.06)] sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 font-body text-[11px] font-medium text-accent">
                          <Sparkles className="h-3 w-3" />
                          {selectedEvent.date}
                        </span>
                        <span className="font-body text-[11px] font-medium tracking-[0.14em] text-ink-muted uppercase">
                          {selectedEvent.format}
                        </span>
                        <span className="font-body text-xs text-ink-muted">
                          Спикер: {selectedEvent.speaker}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-normal text-ink sm:text-3xl">
                        {selectedEvent.title}
                      </h3>
                      <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                        {selectedEvent.description} Запись эфира в HD и список использованных продуктов остаются в библиотеке клуба сразу после трансляции.
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center">
                      <SheenButton
                        variant="dark"
                        size="sm"
                        onClick={() => handleJoin(`poster_detail_${selectedEvent.id}`)}
                      >
                        Попасть на эфир
                      </SheenButton>
                      <button
                        type="button"
                        onClick={() => setSelectedEvent(null)}
                        aria-label="Закрыть подробности события"
                        className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-ink-muted transition-colors hover:border-ink/30 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
