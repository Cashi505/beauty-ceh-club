window.STATE =
{
  "version": 2,
  "slug": "beauty-ceh-club",
  "dir": "2026-12-14-beauty-ceh-club--wip",
  "title": "BEAUTY ЦЕХ CLUB",
  "mode": "semi",
  "depth": "normal",
  "tier": "T2",
  "briefFile": "2026-12-14-brief.md",
  "memoryFile": "AGENTS.md",
  "memoryOwner": "autopilot",
  "skillDir": "C:/Users/Professional/.gemini/config/skills/autopilot",
  "baseCommit": null,
  "startedAt": "2026-12-14T19:40:57+05:00",
  "updatedAt": "2026-12-14T19:43:32+05:00",
  "finishedAt": null,
  "stages": [
    {
      "id": "preflight",
      "status": "done",
      "startedAt": "2026-12-14T19:40:57+05:00",
      "finishedAt": "2026-12-14T19:41:09+05:00"
    },
    {
      "id": "manifest",
      "status": "done",
      "startedAt": "2026-12-14T19:41:09+05:00",
      "finishedAt": "2026-12-14T19:41:57+05:00"
    },
    {
      "id": "briefing",
      "status": "skipped",
      "startedAt": "2026-12-14T19:41:56+05:00",
      "finishedAt": "2026-12-14T19:41:56+05:00",
      "note": "пользователь уже ответил на все 5 вопросов"
    },
    {
      "id": "spec",
      "status": "done",
      "startedAt": "2026-12-14T19:41:57+05:00",
      "finishedAt": "2026-12-14T19:43:12+05:00"
    },
    {
      "id": "plan",
      "status": "done",
      "startedAt": "2026-12-14T19:43:12+05:00",
      "finishedAt": "2026-12-14T19:43:31+05:00"
    },
    {
      "id": "build",
      "status": "active",
      "startedAt": "2026-12-14T19:43:31+05:00"
    },
    {
      "id": "review",
      "status": "pending"
    },
    {
      "id": "final",
      "status": "pending"
    }
  ],
  "requirements": {
    "total": 14,
    "done": 0,
    "inTicket": 14,
    "inSpec": 0,
    "placeholder": 0,
    "deferred": 0,
    "dropped": 0
  },
  "tickets": [
    {
      "id": "01",
      "title": "Инициализация проекта, дизайн-токены и фото-ассеты",
      "requirements": [
        "R01",
        "R13",
        "R14"
      ],
      "blockedBy": [],
      "wave": 1,
      "zone": [
        "package.json",
        "index.html",
        "vercel.json",
        "src/index.css",
        "public/images/"
      ],
      "review": "да — фундамент",
      "model": "сильная",
      "status": "in-progress",
      "retries": 0,
      "repairs": 0,
      "startedAt": "2026-12-14T19:43:32+05:00"
    },
    {
      "id": "02",
      "title": "Единый конфиг клуба, аналитика, Lenis и анимационные примитивы",
      "requirements": [
        "R01",
        "R02",
        "R13"
      ],
      "blockedBy": [
        "01"
      ],
      "wave": 2,
      "zone": [
        "src/data/",
        "src/lib/",
        "src/components/motion/"
      ],
      "review": "нет",
      "model": "обычная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    },
    {
      "id": "03",
      "title": "Шапка, первый экран с 2.5D-параллаксом, направления и афиша декабря",
      "requirements": [
        "R03",
        "R04",
        "R05",
        "R12"
      ],
      "blockedBy": [
        "02"
      ],
      "wave": 3,
      "zone": [
        "src/components/Navbar.tsx",
        "src/components/HeroSection.tsx",
        "src/components/DirectionsSection.tsx",
        "src/components/PosterSection.tsx"
      ],
      "review": "нет",
      "model": "сильная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    },
    {
      "id": "04",
      "title": "Библиотека уроков, интерактивное «До / После», сообщество и основатель",
      "requirements": [
        "R06",
        "R07",
        "R08"
      ],
      "blockedBy": [
        "02"
      ],
      "wave": 3,
      "zone": [
        "src/components/LibrarySection.tsx",
        "src/components/BeforeAfterSlider.tsx",
        "src/components/CommunitySection.tsx",
        "src/components/FounderSection.tsx"
      ],
      "review": "нет",
      "model": "сильная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    },
    {
      "id": "05",
      "title": "Отзывы, тарифы, FAQ, модалка оплаты, мобильный CTA и сборка App",
      "requirements": [
        "R09",
        "R10",
        "R11",
        "R12",
        "R13",
        "R14"
      ],
      "blockedBy": [
        "03",
        "04"
      ],
      "wave": 4,
      "zone": [
        "src/components/ReviewsSection.tsx",
        "src/components/PricingFaqSection.tsx",
        "src/components/JoinClubModal.tsx",
        "src/components/MobileStickyCta.tsx",
        "src/components/Footer.tsx",
        "src/App.tsx"
      ],
      "review": "да — оплата и финальная сборка",
      "model": "сильная",
      "status": "pending",
      "retries": 0,
      "repairs": 0
    }
  ],
  "tests": null,
  "debt": {
    "placeholders": [],
    "assumptions": [],
    "emptyEnv": []
  },
  "additions": [],
  "coverage": {
    "found": 1,
    "fixed": 0,
    "deferred": 1,
    "items": [
      "R11 - прямые ссылки оплаты картой уточняются у Анны, сделан рабочий fallback"
    ]
  },
  "concerns": [],
  "blind": null,
  "beats": [
    "2026-12-14T19:40:57+05:00",
    "2026-12-14T19:41:09+05:00",
    "2026-12-14T19:41:52+05:00",
    "2026-12-14T19:41:56+05:00",
    "2026-12-14T19:41:57+05:00",
    "2026-12-14T19:43:08+05:00",
    "2026-12-14T19:43:12+05:00",
    "2026-12-14T19:43:13+05:00",
    "2026-12-14T19:43:14+05:00",
    "2026-12-14T19:43:28+05:00",
    "2026-12-14T19:43:31+05:00",
    "2026-12-14T19:43:32+05:00"
  ],
  "rev": 14,
  "waiting": null,
  "waits": [],
  "log": [
    {
      "t": "2026-12-14T19:40:57+05:00",
      "k": "init"
    },
    {
      "t": "2026-12-14T19:41:09+05:00",
      "k": "stage",
      "id": "manifest",
      "act": "start"
    },
    {
      "t": "2026-12-14T19:41:56+05:00",
      "k": "stage",
      "id": "briefing",
      "act": "skip",
      "note": "пользователь уже ответил на все 5 вопросов"
    },
    {
      "t": "2026-12-14T19:41:57+05:00",
      "k": "gate",
      "g": "G1",
      "ok": false,
      "open": 14,
      "total": 14
    },
    {
      "t": "2026-12-14T19:41:57+05:00",
      "k": "stage",
      "id": "spec",
      "act": "start"
    },
    {
      "t": "2026-12-14T19:43:08+05:00",
      "k": "gate",
      "g": "G2",
      "ok": true,
      "found": 1,
      "fixed": 0,
      "deferred": 1
    },
    {
      "t": "2026-12-14T19:43:08+05:00",
      "k": "gate",
      "g": "G1",
      "ok": true,
      "open": 0,
      "total": 14
    },
    {
      "t": "2026-12-14T19:43:12+05:00",
      "k": "stage",
      "id": "plan",
      "act": "start"
    },
    {
      "t": "2026-12-14T19:43:12+05:00",
      "k": "tier",
      "v": "T2"
    },
    {
      "t": "2026-12-14T19:43:13+05:00",
      "k": "tickets",
      "n": 5
    },
    {
      "t": "2026-12-14T19:43:14+05:00",
      "k": "gate",
      "g": "G3",
      "ok": true,
      "problems": 0
    },
    {
      "t": "2026-12-14T19:43:31+05:00",
      "k": "stage",
      "id": "build",
      "act": "start"
    },
    {
      "t": "2026-12-14T19:43:32+05:00",
      "k": "ticket",
      "ids": [
        "01"
      ],
      "act": "start"
    }
  ],
  "reqList": [
    {
      "id": "R01",
      "text": "«Сайт должен быть очень стильным, премиальным, с премиальными шрифтами» («как сайт за 10 000$»)",
      "status": "in-ticket"
    },
    {
      "id": "R02",
      "text": "«Должна быть анимация при прокрутки, используй дизайнерские скиллы, используй скиллы paralax»",
      "status": "in-ticket"
    },
    {
      "id": "R03",
      "text": "«01. Первый экран BEAUTY ЦЕХ CLUB Закрытый клуб визажистов и мастеров по причёскам. Обучайся. Вдохновляйся. Расти. Крупная эстетичная фотография... Кнопка: ВСТУПИТЬ В КЛУБ»",
      "status": "in-ticket"
    },
    {
      "id": "R04",
      "text": "«02. Что внутри клуба Всё для твоего профессионального роста» карточки: «Макияж Причёски Фото и свет Продвижение Нейросети Разборы работ»",
      "status": "in-ticket"
    },
    {
      "id": "R05",
      "text": "«03. Афиша месяца ЧТО ТЕБЯ ЖДЁТ В ДЕКАБРЕ Красивые обложки предстоящих уроков и мероприятий с датами, темами и фотографиями»",
      "status": "in-ticket"
    },
    {
      "id": "R06",
      "text": "«04. Библиотека уроков ЗАГЛЯНИ ВНУТРЬ КЛУБА Горизонтальная карусель уже записанных уроков» + демонстрация качества (включая «До/После» из фото Анны)",
      "status": "in-ticket"
    },
    {
      "id": "R07",
      "text": "«05. Сообщество БОЛЬШЕ, ЧЕМ ПРОСТО ОБУЧЕНИЕ Профессиональное окружение, общение, обратная связь, конкурсы, вдохновение... коллаж»",
      "status": "in-ticket"
    },
    {
      "id": "R08",
      "text": "«06. Основатель клуба АННА ВОРОБЕЙ Визажист, преподаватель и основатель BEAUTY ЦЕХ CLUB. Крупная стильная фотография и несколько сильных профессиональных достижений в цифрах» (10+, 1 000+, 50+)",
      "status": "in-ticket"
    },
    {
      "id": "R09",
      "text": "«07. Отзывы О КЛУБЕ ГОВОРЯТ ЕГО УЧАСТНИЦЫ Горизонтальная карусель с реальными сообщениями, видеоотзывами, результатами участниц и фотографиями их работ»",
      "status": "in-ticket"
    },
    {
      "id": "R10",
      "text": "«08. Стоимость участия СТАНЬ ЧАСТЬЮ BEAUTY ЦЕХ CLUB» тарифы 1 месяц (1 419 ₽) и 3 месяца (2 900 ₽, 967 ₽ в месяц, Экономия 1 357 ₽) + «компактный раскрывающийся блок с частыми вопросами»",
      "status": "in-ticket"
    },
    {
      "id": "R11",
      "text": "«Чтобы можно было им прислать сайт изучить оплатить» + «не все через телегу платят» + бот @beautyvorobey_bot (модальное окно выбора: карта/СБП или Telegram-бот)",
      "status": "in-ticket"
    },
    {
      "id": "R12",
      "text": "«Закреплённая кнопка «Вступить в клуб» в мобильной версии» и полноценная адаптивность под десктоп, ноутбук и мобильные экраны",
      "status": "in-ticket"
    },
    {
      "id": "R13",
      "text": "«Сделай (React + Vite + Tailwind + плавный скролл и анимации)», единый конфиг для ежемесячного обновления афиши/цен, слоты аналитики (Яндекс Метрика / GA) и OG-метатеги",
      "status": "in-ticket"
    },
    {
      "id": "R14",
      "text": "«мы потом зальем сайт на vercel для показа» - готовая конфигурация для деплоя на Vercel и использование всех 14 реальных фотографий Анны",
      "status": "in-ticket"
    }
  ],
  "gates": {
    "G1": {
      "ok": true,
      "at": "2026-12-14T19:43:08+05:00",
      "open": 0,
      "total": 14
    },
    "G2": {
      "ok": true,
      "at": "2026-12-14T19:43:08+05:00",
      "found": 1,
      "fixed": 0,
      "deferred": 1
    },
    "G3": {
      "ok": true,
      "at": "2026-12-14T19:43:14+05:00",
      "problems": 0
    }
  },
  "result": null
}
