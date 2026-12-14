# 01 — Инициализация проекта, дизайн-токены и фото-ассеты

**Требования:** R01, R13, R14
**Зависит от:** —
**Зона:** `package.json`, `index.html`, `vercel.json`, `src/index.css`, `public/images/`
**Волна:** 1
**Ревью:** да — фундамент
**Модель:** сильная

## Что должно заработать

Каркас проекта на React + Vite + TypeScript + Tailwind CSS + Framer Motion + Lenis + Lucide React, шрифты Cormorant Garamond и Manrope, цветовые токены палитры (`#F7F4EF`, `#EDE8E0`, `#161413`, `#7D1935`), OG-метатеги, конфиг для Vercel и все 14 реальных фотографий Анны в `public/images/` (включая разрезанный кадр «До / После» на `transform-before.jpg` и `transform-after.jpg`).

## Из брифа, дословно

> «Сделай (React + Vite + Tailwind + плавный скролл и анимации)»
> «мы потом зальем сайт на vercel для показа»
> «Тут она скинула много фото, я их приложил»

## Разделы спецификации

Истории 1, 13, 14; Решения по реализации.

## Критерии приёмки

- [ ] `npm install` и `npx tsc --noEmit && npm run build` проходят без ошибок
- [ ] Подключены Google Fonts `Cormorant Garamond` и `Manrope` с кириллицей, заданы CSS-токены
- [ ] Настроены `vercel.json` и Open Graph метатеги в `index.html`
- [ ] Все 14 реальных фото перенесены в `public/images/`, а `media_1797256424662_1980e5cf.jpg` ровно разрезано пополам на `transform-before.jpg` и `transform-after.jpg`
