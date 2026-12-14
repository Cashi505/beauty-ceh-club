import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Plus, Sparkles } from 'lucide-react';
import { clubData } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { MaskReveal } from './motion/MaskReveal';
import { SheenButton } from './motion/SheenButton';

export interface PricingFaqSectionProps {
  onJoinClick: (tariffId: string) => void;
}

const ACCORDION_EASE = [0.22, 1, 0.36, 1] as const;

export function PricingFaqSection({ onJoinClick }: PricingFaqSectionProps) {
  const { tariffsSection, tariffs, faqSection, faq, telegram } = clubData;
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    faq[0]?.id ?? null,
  );
  const prefersReducedMotion = useReducedMotion();

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => {
      const next = prev === id ? null : id;
      trackEvent('faq_toggle', { faq_id: id, open: next === id });
      return next;
    });
  };

  const handleSelectTariff = (tariffId: string) => {
    trackEvent('pricing_tariff_click', { tariffId });
    onJoinClick(tariffId);
  };

  return (
    <section
      id="pricing"
      className="relative border-t border-[var(--border)] bg-linen py-18 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Левая колонка: редакционный заголовок и условия участия */}
          <div className="text-center lg:col-span-3 lg:text-left">
            <MaskReveal distance={14} duration={0.6}>
              <p className="mb-3 font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
                08 // {tariffsSection.eyebrow}
              </p>
            </MaskReveal>

            <MaskReveal delay={0.08} distance={26} duration={0.8}>
              <h2 className="font-display text-[clamp(2.2rem,3.4vw,3.25rem)] leading-[0.96] font-light tracking-[-0.015em] text-ink uppercase">
                {tariffsSection.title}
              </h2>
            </MaskReveal>

            <MaskReveal delay={0.14} distance={18} duration={0.7}>
              <p className="mx-auto mt-5 max-w-md font-body text-sm leading-relaxed text-ink lg:mx-0">
                {tariffsSection.subtitle}
              </p>
              <p className="mx-auto mt-3 max-w-md font-body text-xs leading-relaxed text-ink-muted lg:mx-0">
                {tariffsSection.note}
              </p>
            </MaskReveal>
          </div>

          {/* Центральная колонка: 2 скульптурных тарифа */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {tariffs.map((tariff) => {
              const isFeatured = Boolean(tariff.featured);

              if (isFeatured) {
                return (
                  <article
                    key={tariff.id}
                    className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#7D1935]/45 bg-[#161413] p-6 text-[#FCFBF9] sm:p-7"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 -right-16 h-48 w-48 rounded-full bg-[#7D1935]/28 blur-3xl"
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-body text-[11px] font-medium tracking-[0.16em] text-[#DFC7B2] uppercase">
                          {tariff.badge}
                        </span>
                        {tariff.savingsBadge && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-champagne px-3 py-1 font-body text-[11px] font-semibold text-[#161413]">
                            <Sparkles
                              className="h-3 w-3 text-accent"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            {tariff.savingsBadge}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-3xl font-normal tracking-tight text-[#FCFBF9]">
                        {tariff.name}
                      </h3>

                      <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b border-white/15 pb-5">
                        <span className="font-display text-[2.35rem] leading-none font-light whitespace-nowrap text-[#FCFBF9] sm:text-[2.55rem] xl:text-[2.75rem]">
                          {tariff.price}
                        </span>
                        <span className="font-body text-xs text-[#DFC7B2]">
                          {tariff.periodLabel}
                        </span>
                      </div>

                      {tariff.perMonth && (
                        <p className="mt-3 font-body text-xs font-medium tracking-[0.06em] text-[#DFC7B2] uppercase">
                          {tariff.perMonth}
                        </p>
                      )}

                      <p className="mt-3 font-body text-xs leading-relaxed text-[#FCFBF9]/78 sm:text-sm">
                        {tariff.description}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {tariff.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-[#FCFBF9]/90 sm:text-[13px]"
                          >
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DFC7B2]"
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="relative z-10 mt-7 pt-2">
                      <SheenButton
                        variant="primary"
                        size="md"
                        onClick={() => handleSelectTariff(tariff.id)}
                        className="w-full"
                      >
                        {tariff.ctaLabel}
                      </SheenButton>
                    </div>
                  </article>
                );
              }

              return (
                <article
                  key={tariff.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-card p-6 text-ink sm:p-7"
                >
                  <div>
                    <span className="font-body text-[11px] font-medium tracking-[0.16em] text-ink-muted uppercase">
                      {tariff.badge}
                    </span>

                    <h3 className="mt-4 font-display text-3xl font-normal tracking-tight text-ink">
                      {tariff.name}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b border-[var(--border)] pb-5">
                      <span className="font-display text-[2.35rem] leading-none font-light whitespace-nowrap text-ink sm:text-[2.55rem] xl:text-[2.75rem]">
                        {tariff.price}
                      </span>
                      <span className="font-body text-xs text-ink-muted">
                        {tariff.periodLabel}
                      </span>
                    </div>

                    <p className="mt-4 font-body text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {tariff.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {tariff.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 font-body text-xs leading-relaxed text-ink sm:text-[13px]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectTariff(tariff.id)}
                      className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-ink px-7 py-3 font-body text-xs font-medium tracking-[0.06em] text-card uppercase transition-colors duration-300 hover:bg-[#2A2624] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:text-sm"
                    >
                      {tariff.ctaLabel}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Правая колонка: доступный аккордеон FAQ */}
          <div className="lg:col-span-4">
            <div className="mb-5 text-center lg:text-left">
              <p className="font-body text-[11px] font-medium tracking-[0.2em] text-ink-muted uppercase">
                {faqSection.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight font-normal text-ink sm:text-3xl">
                {faqSection.title}
              </h3>
            </div>

            <div className="border-y border-[var(--border)] divide-y divide-[var(--border)]">
              {faq.map((item) => {
                const isOpen = openFaqId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id}>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggleFaq(item.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span className="font-body text-sm font-medium leading-snug text-ink sm:text-[15px]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-card text-ink transition-transform duration-300 ${
                          isOpen ? 'rotate-45 border-ink/30' : 'rotate-0'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={triggerId}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 0, opacity: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { height: 'auto', opacity: 1 }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.28, ease: ACCORDION_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 font-body text-xs leading-relaxed text-ink-muted sm:text-sm">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-center font-body text-xs leading-relaxed text-ink-muted lg:text-left">
              {faqSection.subtitle.includes(telegram.personalHandle) ? (
                <>
                  {faqSection.subtitle.split(telegram.personalHandle)[0]}
                  <a
                    href={telegram.personalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-accent"
                  >
                    {telegram.personalHandle}
                  </a>
                  {faqSection.subtitle.split(telegram.personalHandle)[1]}
                </>
              ) : (
                <>
                  {faqSection.subtitle}{' '}
                  <a
                    href={telegram.personalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink underline decoration-[var(--border)] underline-offset-4 transition-colors hover:text-accent"
                  >
                    {telegram.personalHandle}
                  </a>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
