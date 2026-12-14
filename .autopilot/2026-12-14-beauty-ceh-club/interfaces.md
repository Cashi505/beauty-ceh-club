# Границы и правила проекта

## Границы, решённые в спецификации

1. **Конфиг клуба (`src/data/clubData.ts`):**
   - Владеет всеми текстами, 6 направлениями, 4 событиями афиши, 5 уроками библиотеки, 3 метриками Анны, отзывами, 2 тарифами, 5 пунктами FAQ, ссылками Telegram и слотами аналитики.
   - Экспортирует типизированный объект `clubData: ClubData` и типы `TariffPlan`, `PosterEvent`, `ClubLesson`, `ReviewItem`, `FaqItem`.
2. **Аналитика (`src/lib/analytics.ts`):**
   - Экспортирует `initAnalytics(config)` и `trackEvent(name, params)` для безопасной работы Яндекс Метрики и GA4, когда ID заполнены в `clubData.ts` (иначе no-op).
3. **Плавный скролл (`src/lib/useLenis.ts`):**
   - Инициализирует Lenis на `requestAnimationFrame`, уважает `prefers-reduced-motion: reduce`, и предоставляет `scrollToSection(id)` + автоматическую паузу при открытых модалках (`isModalOpen`).
4. **Модалка вступления (`src/components/JoinClubModal.tsx`):**
   - Принимает `isOpen`, `initialTariffId`, `onClose`.
   - Позволяет переключать тариф (`1 месяц` / `3 месяца`) и выбрать способ оплаты (Карта/СБП через `paymentUrl` или форму заявки, либо переход в `@beautyvorobey_bot`).
5. **Дизайн-токены и правила копирайтинга:**
   - В UI и текстах **запрещены** длинные тире (`—`, U+2014) и слово «пожалуйста».
   - На всех портретных фото выставлять `object-top` или `object-[50%_18%]`, чтобы не обрезать лица.
   - Все интерактивные элементы доступны с клавиатуры, контраст текста поверх фото защищён затемняющим градиентом.

## Команды проекта
- Установка: `npm install`
- Запуск: `npm run dev`
- Полная проверка: `npx tsc --noEmit && npm run build`

## Реализованные границы (из тасков)
- **T01:** CSS-токены (`--bg-milk`, `--bg-linen`, `--bg-card`, `--ink`, `--ink-muted`, `--border`, `--accent`, `--accent-hover`, `--champagne`), Tailwind v4 `@theme` (`font-display`, `font-body`, `color-milk/linen/card/ink/ink-muted/accent/accent-hover/champagne`), `.sk-sheen`, `.no-scrollbar`, ассеты `/images/*.jpg` (включая `transform-before.jpg` и `transform-after.jpg`).
- **T02:** `src/data/clubData.ts` (`ClubData`, `DirectionItem`, `PosterEvent`, `ClubLesson`, `BeforeAfterTechnique`, `FounderMetric`, `ReviewItem`, `TariffPlan`, `FaqItem`, `clubData`); `src/lib/analytics.ts` (`initAnalytics(config)`, `trackEvent(eventName, params?)`); `src/lib/useLenis.ts` (`useLenis(isModalOpen)`, `scrollToTarget(target, offset?)`); `src/components/motion/` (`MaskReveal`, `ParallaxFrame`, `SheenButton`).
- **T03:** `Navbar({ onJoinClick })`, `HeroSection({ onJoinClick })`, `DirectionsSection({ onDirectionSelect? })`, `PosterSection({ onJoinClick })`.
- **T04:** `BeforeAfterSlider(props?)`, `getTechniqueTargetPosition(techniqueId)`, `LibrarySection({ onJoinClick })`, `CommunitySection()`, `FounderSection()`.
- **T05:** `ReviewsSection({ onJoinClick? })`, `PricingFaqSection({ onJoinClick })`, `JoinClubModal({ isOpen, initialTariffId, onClose })`, `MobileStickyCta({ onJoinClick, isModalOpen? })`, `Footer({ onJoinClick? })`, `App()`.






