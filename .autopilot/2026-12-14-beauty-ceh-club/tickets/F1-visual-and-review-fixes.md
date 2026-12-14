# F1 — Исправление визуальных багов, параллакса и замечаний код-ревью

**Требования:** R01, R02, R03, R05, R06, R09, R10, R11, R12, R13
**Зависит от:** —
**Зона:** `src/components/motion/MaskReveal.tsx`, `src/components/HeroSection.tsx`, `src/components/DirectionsSection.tsx`, `src/components/PosterSection.tsx`, `src/components/LibrarySection.tsx`, `src/components/CommunitySection.tsx`, `src/components/ReviewsSection.tsx`, `src/components/PricingFaqSection.tsx`, `src/components/MobileStickyCta.tsx`, `src/data/clubData.ts`, `src/App.tsx`
**Волна:** 5
**Ревью:** да — ремонт ветки
**Модель:** сильная

## Что должно заработать

Исправлены все визуальные дефекты со скриншотов и замечания код-ревью: заголовки `MaskReveal` гарантированно видны во всех секциях; цены тарифов (`1 419 ₽`, `2 900 ₽`) не переносят знак `₽`; `HeroSection` корректно разделяет scroll-, entrance- и pointer-параллакс; все модалки ставят Lenis на паузу и возвращают фокус; `MobileStickyCta` не перекрывает подвал; описания в афише не обрезаются многоточием; поля `clubData.ts` полностью подключены к рендеру.

## Из брифа, дословно

> «Сайт должен быть очень стильным, премиальным, с премиальными шрифтами»
> «Должна быть анимация при прокрутки, используй дизайнерские скиллы, используй скиллы paralax»
> «Закреплённая кнопка «Вступить в клуб» в мобильной версии»

## Разделы спецификации

Истории 1, 2, 3, 5, 6, 9, 10, 11, 12, 13.

## Критерии приёмки

- [ ] Все заголовки в секциях `Directions`, `Poster`, `Library`, `BeforeAfter`, `Community`, `Founder`, `Reviews`, `Pricing` видны на скриншотах после прокрутки
- [ ] Цены `1 419 ₽` и `2 900 ₽` отображаются в одну строку без переноса `₽`
- [ ] Описания карточек афиши декабря не обрезаются `...`, а `// СЕЗОН 2026` на мобильном не переносится
- [ ] В `HeroSection` слои scroll-, entrance- и pointer-параллакса разнесены по вложенным `motion.div` без `translateY`
- [ ] Модалки урока и видеоотзыва ставят Lenis на паузу, имеют `data-lenis-prevent`, лочат скролл и возвращают фокус
- [ ] `MobileStickyCta` скрыта на `#pricing` и ниже до самого `<footer>`, а поля `clubData.ts` используются без хардкода
- [ ] `npx tsc --noEmit && npm run build` проходит без ошибок
