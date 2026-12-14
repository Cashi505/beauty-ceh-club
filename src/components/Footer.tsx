import { ArrowUpRight } from 'lucide-react';
import { clubData } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { scrollToTarget } from '../lib/useLenis';
import { MaskReveal } from './motion/MaskReveal';
import { SheenButton } from './motion/SheenButton';

export interface FooterProps {
  onJoinClick?: () => void;
}

const FOOTER_NAV_LINKS = [
  { label: 'Направления', target: '#directions' },
  { label: 'Афиша', target: '#poster' },
  { label: 'Библиотека', target: '#library' },
  { label: 'Отзывы', target: '#reviews' },
  { label: 'Тарифы', target: '#pricing' },
];

export function Footer({ onJoinClick }: FooterProps) {
  const { footer, telegram } = clubData;

  const handleNavClick = (target: string) => {
    trackEvent('footer_nav_click', { target });
    scrollToTarget(target);
  };

  const handleClosingCta = () => {
    trackEvent('footer_join_click');
    if (onJoinClick) {
      onJoinClick();
      return;
    }
    scrollToTarget('#pricing');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#161413] pt-18 pb-10 text-[#FCFBF9] sm:pt-24 sm:pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Финальный редакционный призыв */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/12 pb-14 text-center lg:grid-cols-12 lg:pb-18 lg:text-left">
          <div className="lg:col-span-8">
            <MaskReveal distance={14} duration={0.6}>
              <p className="mb-3 font-body text-[11px] font-medium tracking-[0.22em] text-[#DFC7B2] uppercase">
                {footer.closingEyebrow}
              </p>
            </MaskReveal>

            <MaskReveal delay={0.08} distance={26} duration={0.8}>
              <h2 className="font-display text-[clamp(2.2rem,4.4vw,4rem)] leading-[0.96] font-light tracking-[-0.015em] text-[#FCFBF9] uppercase">
                {footer.closingTitle}
              </h2>
            </MaskReveal>

            <MaskReveal delay={0.14} distance={18} duration={0.7}>
              <p className="mx-auto mt-4 max-w-xl font-body text-sm leading-relaxed text-[#FCFBF9]/72 sm:text-base lg:mx-0">
                {footer.closingSubtitle}
              </p>
            </MaskReveal>
          </div>

          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <SheenButton
              variant="primary"
              size="lg"
              onClick={handleClosingCta}
              className="w-full sm:w-auto"
            >
              {footer.closingCta}
            </SheenButton>
          </div>
        </div>

        {/* Навигация и контакты Telegram */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => scrollToTarget('top')}
              className="cursor-pointer text-left font-display text-2xl tracking-[0.04em] text-[#FCFBF9] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC7B2]"
            >
              BEAUTY ЦЕХ CLUB
            </button>
            <p className="mt-3 max-w-xs font-body text-xs leading-relaxed text-[#FCFBF9]/60">
              {footer.legalNote}
            </p>
          </div>

          <div className="lg:col-span-4">
            <p className="font-body text-[11px] font-medium tracking-[0.18em] text-[#DFC7B2] uppercase">
              Разделы
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {FOOTER_NAV_LINKS.map((item) => (
                <li key={item.target}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.target)}
                    className="cursor-pointer font-body text-sm text-[#FCFBF9]/78 transition-colors hover:text-[#DFC7B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFC7B2]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-body text-[11px] font-medium tracking-[0.18em] text-[#DFC7B2] uppercase">
              Telegram клуба
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={telegram.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('telegram_channel_click', { source: 'footer' })
                  }
                  className="inline-flex items-center gap-2 font-body text-sm text-[#FCFBF9]/84 transition-colors hover:text-[#DFC7B2]"
                >
                  <span>Канал: {telegram.channelHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={telegram.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('telegram_bot_click', { source: 'footer' })
                  }
                  className="inline-flex items-center gap-2 font-body text-sm text-[#FCFBF9]/84 transition-colors hover:text-[#DFC7B2]"
                >
                  <span>Бот вступления: {telegram.botHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={telegram.personalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('telegram_personal_click', { source: 'footer' })
                  }
                  className="inline-flex items-center gap-2 font-body text-sm text-[#FCFBF9]/84 transition-colors hover:text-[#DFC7B2]"
                >
                  <span>Лично Анне: {telegram.personalHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Монументальный вотермарк + копирайт (помещается полностью на 390px и 1440px) */}
        <div className="border-t border-white/10 pt-8">
          <div
            aria-hidden="true"
            className="pointer-events-none select-none overflow-hidden text-center"
          >
            <p className="font-display text-[clamp(1.6rem,7.8vw,7.8rem)] leading-[0.88] font-light tracking-[0.04em] text-[#FCFBF9]/[0.07] uppercase whitespace-nowrap">
              BEAUTY ЦЕХ CLUB
            </p>
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-3 font-body text-[11px] text-[#FCFBF9]/50 sm:flex-row sm:items-center">
            <p>© 2026 BEAUTY ЦЕХ CLUB</p>
            <p>Закрытый клуб визажистов и мастеров по причёскам</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
