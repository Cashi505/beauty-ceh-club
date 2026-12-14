import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock, Play, Sparkles, X } from 'lucide-react';
import {
  clubData,
  type BeforeAfterTechnique,
  type ClubLesson,
} from '../data/clubData';
import { trackEvent } from '../lib/analytics';
import {
  BeforeAfterSlider,
  getTechniqueTargetPosition,
} from './BeforeAfterSlider';
import { MaskReveal } from './motion/MaskReveal';
import { SheenButton } from './motion/SheenButton';

export interface LibrarySectionProps {
  onJoinClick: () => void;
  onModalOpenChange?: (isOpen: boolean) => void;
}

const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

export function LibrarySection({
  onJoinClick,
  onModalOpenChange,
}: LibrarySectionProps) {
  const { lessonsSection, lessons, beforeAfter } = clubData;
  const prefersReducedMotion = useReducedMotion();

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState<ClubLesson | null>(null);

  const [activeTechniqueId, setActiveTechniqueId] = useState<string>(
    beforeAfter.techniques[0]?.id ?? '',
  );
  const [sliderPosition, setSliderPosition] = useState<number>(38);

  const activeTechnique =
    beforeAfter.techniques.find((item) => item.id === activeTechniqueId) ??
    beforeAfter.techniques[0];

  const syncCarouselArrows = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    syncCarouselArrows();
    window.addEventListener('resize', syncCarouselArrows);
    return () => window.removeEventListener('resize', syncCarouselArrows);
  }, []);

  useEffect(() => {
    onModalOpenChange?.(Boolean(selectedLesson));
  }, [selectedLesson, onModalOpenChange]);

  useEffect(() => {
    return () => {
      onModalOpenChange?.(false);
    };
  }, [onModalOpenChange]);

  useEffect(() => {
    if (!selectedLesson) return;

    skipRestoreFocusRef.current = false;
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
        setSelectedLesson(null);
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
      if (!skipRestoreFocusRef.current) {
        previousFocusRef.current?.focus();
      }
    };
  }, [selectedLesson]);

  const scrollShelf = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const cardStep = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? cardStep : -cardStep,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleOpenLesson = (lesson: ClubLesson) => {
    setSelectedLesson(lesson);
    trackEvent('library_lesson_preview', { lesson_id: lesson.id });
  };

  const handleJoinFromLesson = () => {
    const lessonId = selectedLesson?.id;
    skipRestoreFocusRef.current = true;
    setSelectedLesson(null);
    trackEvent('library_lesson_join_click', { lesson_id: lessonId });
    onJoinClick();
  };

  const handleTechniqueChipClick = (technique: BeforeAfterTechnique) => {
    setActiveTechniqueId(technique.id);
    setSliderPosition(getTechniqueTargetPosition(technique.id));
    trackEvent('before_after_technique_select', { technique: technique.id });
  };

  return (
    <section
      id="library"
      className="border-t border-[var(--border)] bg-[var(--bg-milk)] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Верхняя часть: редакционный заголовок и кнопки навигации карусели */}
        <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--ink-muted)] uppercase">
              {lessonsSection.eyebrow}
            </p>
            <MaskReveal className="mt-3">
              <h2 className="font-display text-4xl leading-[1.02] font-normal tracking-[-0.015em] text-[var(--ink)] sm:text-5xl lg:text-[56px]">
                {lessonsSection.title}
              </h2>
            </MaskReveal>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg md:mx-0">
              {lessonsSection.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 md:justify-end">
            <button
              type="button"
              onClick={() => scrollShelf('prev')}
              disabled={!canScrollPrev}
              aria-label="Предыдущий урок"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ink)]/20 bg-transparent text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--ink)]/[0.04] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => scrollShelf('next')}
              disabled={!canScrollNext}
              aria-label="Следующий урок"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--ink)]/20 bg-transparent text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--ink)]/[0.04] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        {/* Горизонтальная редакционная карусель уроков */}
        <div
          ref={carouselRef}
          onScroll={syncCarouselArrows}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 sm:mt-12 sm:gap-6"
        >
          {lessons.map((lesson, index) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => handleOpenLesson(lesson)}
              className="group relative w-[82vw] max-w-[380px] shrink-0 snap-start overflow-hidden border border-[var(--border)] bg-[var(--bg-card)] text-left transition-colors duration-300 hover:border-[var(--ink)]/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:w-[340px] lg:w-[370px]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-linen)]">
                <img
                  src={lesson.image}
                  alt={lesson.imageAlt}
                  loading={index < 2 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                {/* Защитный тёмный градиент для контраста текста и бейджей */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#161413]/85 via-[#161413]/20 to-[#161413]/15"
                />

                {/* Верхняя строка: категория и длительность (чистый журнальный стиль) */}
                <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                  <span className="rounded-sm bg-[#161413]/55 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[var(--bg-card)] uppercase backdrop-blur-md">
                    {lesson.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#161413]/60 px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] text-[var(--bg-card)] backdrop-blur-md">
                    <Clock className="h-3 w-3 text-[var(--champagne)]" strokeWidth={1.75} />
                    {lesson.duration}
                  </span>
                </div>

                {/* Нижняя строка: заголовок урока и кнопка Play */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] tracking-[0.18em] text-[var(--champagne)] uppercase">
                      Урок 0{index + 1}
                    </p>
                    <h3 className="mt-1 font-display text-2xl leading-[1.12] font-normal text-[var(--bg-card)]">
                      {lesson.title}
                    </h3>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--champagne)]/75 bg-[#161413]/55 text-[var(--bg-card)] backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)]"
                  >
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3.5">
                <span className="text-xs text-[var(--ink-muted)]">
                  {lesson.techniques.length} ключевые техники в разборе
                </span>
                <span className="text-xs font-medium tracking-[0.08em] text-[var(--ink)] uppercase transition-colors group-hover:text-[var(--accent)]">
                  Смотреть превью
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Разделитель к нижней половине секции */}
        <div className="my-16 border-t border-[var(--border)] sm:my-24" />

        {/* Нижняя часть: журнальный разворот «До / После» (на мобильном кнопки сразу под фото) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="text-center lg:col-span-5 lg:text-left">
            <p className="text-[11px] font-medium tracking-[0.22em] text-[var(--ink-muted)] uppercase">
              {beforeAfter.eyebrow}
            </p>
            <MaskReveal className="mt-3">
              <h3 className="font-display text-3xl leading-[1.06] font-normal tracking-[-0.01em] text-[var(--ink)] sm:text-4xl lg:text-[44px]">
                {beforeAfter.title}
              </h3>
            </MaskReveal>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base lg:mx-0">
              {beforeAfter.subtitle}
            </p>

            {/* Десктоп: интерактивные кнопки техник в левой колонке */}
            <div className="mt-7 hidden flex-wrap gap-2 lg:flex">
              {beforeAfter.techniques.map((technique) => {
                const isSelected = technique.id === activeTechnique?.id;
                return (
                  <button
                    key={technique.id}
                    type="button"
                    onClick={() => handleTechniqueChipClick(technique)}
                    aria-pressed={isSelected}
                    className={`rounded-sm border px-4 py-2.5 text-xs font-medium tracking-[0.04em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-card)]'
                        : 'border-[var(--ink)]/20 bg-[var(--bg-card)] text-[var(--ink)] hover:border-[var(--ink)]/45'
                    }`}
                  >
                    {technique.label}
                  </button>
                );
              })}
            </div>

            {activeTechnique && (
              <div className="mt-6 hidden border-t border-[var(--border)] pt-5 lg:block">
                <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
                  Акцент урока
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                  {activeTechnique.detail}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider
              activeTechniqueId={activeTechniqueId}
              onTechniqueSelect={handleTechniqueChipClick}
              position={sliderPosition}
              onPositionChange={setSliderPosition}
              showTechniqueChips={false}
              className="mx-auto max-w-[580px] lg:ml-auto lg:mr-0"
            />

            {/* Мобильная версия: кнопки техник вплотную под фотографией, чтобы сразу видеть точку на лице */}
            <div className="mx-auto mt-4 max-w-[580px] lg:hidden">
              <div className="flex flex-wrap justify-center gap-2">
                {beforeAfter.techniques.map((technique) => {
                  const isSelected = technique.id === activeTechnique?.id;
                  return (
                    <button
                      key={technique.id}
                      type="button"
                      onClick={() => handleTechniqueChipClick(technique)}
                      aria-pressed={isSelected}
                      className={`rounded-sm border px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                        isSelected
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-card)]'
                          : 'border-[var(--ink)]/20 bg-[var(--bg-card)] text-[var(--ink)] hover:border-[var(--ink)]/45'
                      }`}
                    >
                      {technique.label}
                    </button>
                  );
                })}
              </div>

              {activeTechnique && (
                <div className="mt-4 border-t border-[var(--border)] pt-3.5 text-center">
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--accent)] uppercase">
                    Акцент урока
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink)]">
                    {activeTechnique.detail}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Модальное превью урока */}
      <AnimatePresence>
        {selectedLesson && (
          <motion.div
            key="lesson-preview-backdrop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedLesson(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#161413]/70 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="lesson-modal-title"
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
              transition={{ duration: 0.32, ease: MODAL_EASE }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[var(--border)] bg-[var(--bg-card)] shadow-[0_24px_60px_rgba(22,20,19,0.32)]"
            >
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setSelectedLesson(null)}
                aria-label="Закрыть превью урока"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-[#161413]/55 text-[var(--bg-card)] backdrop-blur-md transition-colors hover:bg-[#161413]/80 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-linen)]">
                {selectedLesson.videoUrl ? (
                  <video
                    src={selectedLesson.videoUrl}
                    poster={selectedLesson.image}
                    controls
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <img
                      src={selectedLesson.image}
                      alt={selectedLesson.imageAlt}
                      className="h-full w-full object-cover object-[50%_18%]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#161413]/82 via-[#161413]/20 to-transparent"
                    />
                    <div className="absolute inset-x-6 bottom-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="rounded-sm bg-[#161413]/60 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-[var(--bg-card)] uppercase backdrop-blur-md">
                          {selectedLesson.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#161413]/60 px-2.5 py-1 text-xs font-medium text-[var(--bg-card)] backdrop-blur-md">
                          <Clock className="h-3.5 w-3.5 text-[var(--champagne)]" strokeWidth={1.75} />
                          {selectedLesson.duration}
                        </span>
                      </div>
                      <span className="rounded-sm border border-white/20 bg-[#161413]/65 px-3 py-1 text-[11px] text-[#DFC7B2] backdrop-blur-md">
                        Полный видеоурок доступен внутри клуба
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="lesson-modal-title"
                  className="font-display text-3xl leading-[1.1] font-normal text-[var(--ink)] sm:text-4xl"
                >
                  {selectedLesson.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {selectedLesson.description}
                </p>

                <div className="mt-6 border-t border-[var(--border)] pt-5">
                  <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase">
                    <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                    Что разберём в уроке
                  </p>
                  <ul className="mt-3 divide-y divide-[var(--border)]">
                    {selectedLesson.techniques.map((technique, idx) => (
                      <li
                        key={technique}
                        className="flex items-baseline gap-4 py-3 text-sm text-[var(--ink)] sm:text-base"
                      >
                        <span className="font-display text-lg text-[var(--accent)]">
                          0{idx + 1}
                        </span>
                        <span>{technique}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <SheenButton
                    variant="primary"
                    size="md"
                    onClick={handleJoinFromLesson}
                    className="w-full sm:w-auto"
                  >
                    Открыть доступ в клубе
                  </SheenButton>
                  <button
                    type="button"
                    onClick={() => setSelectedLesson(null)}
                    className="text-xs font-medium tracking-[0.12em] text-[var(--ink-muted)] uppercase transition-colors hover:text-[var(--ink)] cursor-pointer py-2"
                  >
                    Вернуться к библиотеке
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
