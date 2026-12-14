import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { clubData, type TariffPlan } from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import { SheenButton } from './motion/SheenButton';

export interface JoinClubModalProps {
  isOpen: boolean;
  initialTariffId: string;
  onClose: () => void;
}

const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

function normalizeTariffId(id: string): TariffPlan['id'] {
  return id === '1m' ? '1m' : '3m';
}

export function JoinClubModal({
  isOpen,
  initialTariffId,
  onClose,
}: JoinClubModalProps) {
  const { tariffs, telegram } = clubData;
  const prefersReducedMotion = useReducedMotion();

  const [selectedTariffId, setSelectedTariffId] = useState<TariffPlan['id']>(
    normalizeTariffId(initialTariffId),
  );
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const selectedTariff =
    tariffs.find((item) => item.id === selectedTariffId) ?? tariffs[1] ?? tariffs[0];

  useEffect(() => {
    if (!isOpen) return;
    setSelectedTariffId(normalizeTariffId(initialTariffId));
    setErrors({});
    setIsSubmitted(false);
  }, [isOpen, initialTariffId]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  const handleTariffSwitch = (tariffId: TariffPlan['id']) => {
    setSelectedTariffId(tariffId);
    setIsSubmitted(false);
    trackEvent('modal_tariff_switch', { tariffId });
  };

  const validateForm = (): boolean => {
    const nextErrors: { name?: string; contact?: string } = {};
    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Введите имя (минимум 2 символа)';
    }

    const looksLikeTelegramOrPhone =
      trimmedContact.length >= 5 &&
      (/^@[A-Za-z0-9_]{4,}$/.test(trimmedContact) ||
        /\d{7,}/.test(trimmedContact.replace(/\D/g, '')) ||
        /t\.me\/[A-Za-z0-9_]{4,}/.test(trimmedContact) ||
        /^[A-Za-z0-9_.+-]{5,}$/.test(trimmedContact));

    if (!looksLikeTelegramOrPhone) {
      nextErrors.contact =
        'Укажите Telegram (@username) или номер телефона для связи';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    trackEvent('checkout_request_submit', {
      tariffId: selectedTariff.id,
      price: selectedTariff.price,
    });
    setIsSubmitted(true);
  };

  const hasExternalPaymentUrl = selectedTariff.paymentUrl.trim().length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="join-club-modal-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#161413]/72 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="join-modal-title"
            data-lenis-prevent
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 20, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: 0.3, ease: MODAL_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-card p-6 text-ink sm:p-8"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Закрыть окно вступления в клуб"
              className="absolute top-4 right-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-milk text-ink transition-colors hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>

            <p className="font-body text-[11px] font-medium tracking-[0.2em] text-accent uppercase">
              Доступ в BEAUTY ЦЕХ CLUB
            </p>
            <h2
              id="join-modal-title"
              className="mt-2 pr-10 font-display text-3xl leading-[1.05] font-normal text-ink sm:text-4xl"
            >
              Выберите формат участия
            </h2>

            {/* Переключатель тарифов */}
            <div
              role="group"
              aria-label="Выбор тарифа"
              className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {tariffs.map((plan) => {
                const isSelected = plan.id === selectedTariff.id;

                return (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleTariffSwitch(plan.id)}
                    className={`flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? 'border-ink bg-[#161413] text-[#FCFBF9]'
                        : 'border-[var(--border)] bg-milk/70 text-ink hover:border-ink/35'
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-body text-xs font-medium tracking-[0.12em] uppercase">
                        {plan.name}
                      </span>
                      {plan.savingsBadge && (
                        <span className="rounded-full bg-champagne px-2.5 py-0.5 font-body text-[10px] font-semibold text-[#161413]">
                          {plan.savingsBadge}
                        </span>
                      )}
                    </div>
                    <span className="mt-2 font-display text-3xl leading-none font-light">
                      {plan.price}
                    </span>
                    <span
                      className={`mt-1.5 font-body text-xs ${
                        isSelected ? 'text-[#DFC7B2]' : 'text-ink-muted'
                      }`}
                    >
                      {plan.perMonth
                        ? `${plan.perMonth} · ${plan.periodLabel}`
                        : plan.periodLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-5">
              {/* Вариант 1: Оплата картой / СБП */}
              <div className="rounded-xl border border-[var(--border)] bg-milk/55 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <CreditCard
                      className="h-4 w-4 text-accent"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="font-body text-sm font-semibold text-ink">
                      Оплатить картой или по СБП
                    </h3>
                  </div>
                  <span className="font-body text-xs font-medium text-ink-muted">
                    {selectedTariff.price}
                  </span>
                </div>

                {hasExternalPaymentUrl ? (
                  <div className="mt-4">
                    <p className="mb-4 font-body text-xs leading-relaxed text-ink-muted">
                      После оплаты доступ к закрытому каналу и библиотеке
                      откроется автоматически.
                    </p>
                    <SheenButton
                      href={selectedTariff.paymentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                      onClick={() =>
                        trackEvent('external_card_payment_click', {
                          tariffId: selectedTariff.id,
                        })
                      }
                      className="w-full"
                    >
                      <span>Перейти к оплате картой / СБП</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </SheenButton>
                  </div>
                ) : isSubmitted ? (
                  <div className="mt-4 rounded-xl border border-[var(--border)] bg-card p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-2xl font-normal text-ink">
                          Заявка принята
                        </p>
                        <p className="mt-1.5 font-body text-xs leading-relaxed text-ink-muted sm:text-sm">
                          {name.trim()}, мы сохранили запрос на тариф «
                          {selectedTariff.name}» ({selectedTariff.price}) для
                          контакта {contact.trim()}. Чтобы получить доступ
                          прямо сейчас, откройте бота или напишите Анне.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                      <a
                        href={telegram.botUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('telegram_bot_click', {
                            source: 'modal_confirmation',
                            tariffId: selectedTariff.id,
                          })
                        }
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 font-body text-xs font-medium tracking-[0.06em] text-card uppercase transition-colors hover:bg-accent-hover"
                      >
                        <span>Открыть {telegram.botHandle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <a
                        href={telegram.personalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('telegram_personal_click', {
                            source: 'modal_confirmation',
                            tariffId: selectedTariff.id,
                          })
                        }
                        className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-milk px-5 py-2.5 font-body text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink/40"
                      >
                        <span>Написать {telegram.personalHandle}</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-3.5">
                    <p className="font-body text-xs leading-relaxed text-ink-muted">
                      Оставьте имя и контакт, чтобы получить ссылку на оплату
                      картой РФ или по СБП на тариф «{selectedTariff.name}».
                    </p>

                    <div>
                      <label
                        htmlFor="join-name"
                        className="mb-1.5 block font-body text-xs font-medium text-ink"
                      >
                        Ваше имя
                      </label>
                      <input
                        id="join-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => {
                          setName(event.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="Например, Екатерина"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'join-name-error' : undefined}
                        className="w-full rounded-xl border border-[var(--border)] bg-card px-4 py-3 font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                      />
                      {errors.name && (
                        <p
                          id="join-name-error"
                          className="mt-1.5 font-body text-xs text-accent"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="join-contact"
                        className="mb-1.5 block font-body text-xs font-medium text-ink"
                      >
                        Ваш Telegram (@username) или телефон
                      </label>
                      <input
                        id="join-contact"
                        name="contact"
                        type="text"
                        value={contact}
                        onChange={(event) => {
                          setContact(event.target.value);
                          if (errors.contact) {
                            setErrors((prev) => ({
                              ...prev,
                              contact: undefined,
                            }));
                          }
                        }}
                        placeholder="@username или +7 999 000-00-00"
                        aria-invalid={Boolean(errors.contact)}
                        aria-describedby={
                          errors.contact ? 'join-contact-error' : undefined
                        }
                        className="w-full rounded-xl border border-[var(--border)] bg-card px-4 py-3 font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                      />
                      {errors.contact && (
                        <p
                          id="join-contact-error"
                          className="mt-1.5 font-body text-xs text-accent"
                        >
                          {errors.contact}
                        </p>
                      )}
                    </div>

                    <SheenButton
                      type="submit"
                      variant="primary"
                      size="md"
                      className="w-full"
                    >
                      Получить ссылку на оплату
                    </SheenButton>
                  </form>
                )}
              </div>

              {/* Вариант 2: Оплатить через Telegram-бота */}
              <div className="rounded-xl border border-[var(--border)] bg-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Send
                        className="h-4 w-4 text-accent"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <h3 className="font-body text-sm font-semibold text-ink">
                        Оплатить через Telegram-бота
                      </h3>
                    </div>
                    <p className="mt-1.5 font-body text-xs leading-relaxed text-ink-muted">
                      Мгновенное оформление подписки и автоматическая выдача
                      доступа в {telegram.botHandle}.
                    </p>
                  </div>
                </div>

                <a
                  href={telegram.botUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('telegram_bot_click', {
                      source: 'join_modal',
                      tariffId: selectedTariff.id,
                    })
                  }
                  className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-ink/25 bg-milk px-6 py-3 font-body text-xs font-medium tracking-[0.06em] text-ink uppercase transition-colors hover:border-ink hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span>Перейти в {telegram.botHandle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-center gap-2 text-center font-body text-[11px] text-ink-muted">
              <ShieldCheck
                className="h-3.5 w-3.5 shrink-0 text-accent"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span>Подписку можно отменить в любой момент внутри бота</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
