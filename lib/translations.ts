export type Lang = "uz" | "ru" | "en";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "O‘zbekcha" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

/** Hamma sahifada takrorlanadigan matnlar. Bosh sahifaniki lib/home-copy.ts da. */
export const t = {
  uz: {
    nav: {
      pricing: "Narxlar",
      features: "Imkoniyatlar",
      payment: "To‘lov",
      blog: "Blog",
      faq: "Savol-javob",
      buy: "Premium olish",
    },
    footer: {
      sections: "Sahifalar",
      methods: "To‘lov usullari",
      about: "Tahririyat va manbalar",
      contact: "Aloqa",
      bot: "Bot",
      support: "Yordam",
      channel: "Kanal",
      trademark:
        "Premiumtg mustaqil sotuvchi. Telegram va Telegram Premium nomlari Telegram FZ-\u2060LLC’ga tegishli.",
    },
    blog: {
      title: "Telegram Premium blogi",
      lead: "Yangilanishlar, O‘zbekistonda to‘lov va amaliy qo‘llanmalar. Tekshirilgan maqolalarda manbalarga havola bor.",
      all: "Barchasi",
      search: "Maqolalardan qidirish",
      count: "ta maqola",
      empty: "Maqola topilmadi. Boshqa so‘z bilan qidirib ko‘ring.",
      reset: "Filtrlarni tozalash",
      min: "daq",
    },
    article: {
      home: "Bosh sahifa",
      quick: "Qisqa javob",
      toc: "Maqola bo‘limlari",
      updated: "Yangilandi",
      read: "daqiqa o‘qish",
      event: "Yangilik sanasi",
      sources: "Manbalar va tekshiruv",
      reviewed: "Tekshirildi",
      author: "Premiumtg tahririyati",
      disclaimer:
        "Funksiya va to‘lov shartlari o‘zgarishi mumkin. To‘lov xizmatining hujjati uning Premiumtg bilan ulanganini tasdiqlamaydi.",
      ctaTitle: "Telegram Premium olish",
      ctaText:
        "3 oy {a}, 6 oy {b}, 12 oy {c}. Botga faqat username yozasiz, parol va kod kerak emas.",
      ctaButton: "Botda davom etish",
      ctaPrices: "Narxlarni ko‘rish",
      related: "Yana o‘qing",
    },
    notFound: {
      title: "Bunday sahifa yo‘q",
      text: "Havola eskirgan yoki noto‘g‘ri yozilgan bo‘lishi mumkin. Kerakli narsa shu yerlarda bo‘lishi mumkin:",
      home: "Bosh sahifa",
      blog: "Barcha maqolalar",
    },
  },
  ru: {
    nav: {
      pricing: "Цены",
      features: "Возможности",
      payment: "Оплата",
      blog: "Блог",
      faq: "Вопросы",
      buy: "Купить Premium",
    },
    footer: {
      sections: "Страницы",
      methods: "Способы оплаты",
      about: "Редакция и источники",
      contact: "Связь",
      bot: "Бот",
      support: "Поддержка",
      channel: "Канал",
      trademark:
        "Premiumtg — независимый продавец. Названия Telegram и Telegram Premium принадлежат Telegram FZ-\u2060LLC.",
    },
    blog: {
      title: "Блог о Telegram Premium",
      lead: "Обновления, оплата в Узбекистане и практические инструкции. В проверенных статьях есть ссылки на источники.",
      all: "Все",
      search: "Поиск по статьям",
      count: "статей",
      empty: "Ничего не найдено. Попробуйте другое слово.",
      reset: "Сбросить фильтры",
      min: "мин",
    },
    article: {
      home: "Главная",
      quick: "Краткий ответ",
      toc: "В этой статье",
      updated: "Обновлено",
      read: "мин чтения",
      event: "Дата новости",
      sources: "Источники и проверка",
      reviewed: "Проверено",
      author: "Редакция Premiumtg",
      disclaimer:
        "Условия функций и платежей могут измениться. Документация платёжного сервиса не подтверждает его подключение к Premiumtg.",
      ctaTitle: "Купить Telegram Premium",
      ctaText:
        "3 месяца {a}, 6 месяцев {b}, 12 месяцев {c}. Боту нужен только username, без пароля и кодов.",
      ctaButton: "Продолжить в боте",
      ctaPrices: "Посмотреть цены",
      related: "Читайте также",
    },
    notFound: {
      title: "Такой страницы нет",
      text: "Ссылка могла устареть или в адресе опечатка. Возможно, вы искали это:",
      home: "Главная",
      blog: "Все статьи",
    },
  },
  en: {
    nav: {
      pricing: "Prices",
      features: "Features",
      payment: "Payment",
      blog: "Blog",
      faq: "Questions",
      buy: "Get Premium",
    },
    footer: {
      sections: "Pages",
      methods: "Payment methods",
      about: "Editorial policy and sources",
      contact: "Contact",
      bot: "Bot",
      support: "Support",
      channel: "Channel",
      trademark:
        "Premiumtg is an independent seller. Telegram and Telegram Premium are names of Telegram FZ-\u2060LLC.",
    },
    blog: {
      title: "Telegram Premium blog",
      lead: "Updates, payments in Uzbekistan and practical guides. Reviewed articles link to their sources.",
      all: "All",
      search: "Search articles",
      count: "articles",
      empty: "No articles found. Try another word.",
      reset: "Reset filters",
      min: "min",
    },
    article: {
      home: "Home",
      quick: "Quick answer",
      toc: "In this article",
      updated: "Updated",
      read: "min read",
      event: "Event date",
      sources: "Sources and review",
      reviewed: "Reviewed",
      author: "Premiumtg editorial team",
      disclaimer:
        "Feature and payment terms may change. A payment provider’s documentation does not confirm that it is connected to Premiumtg.",
      ctaTitle: "Get Telegram Premium",
      ctaText:
        "3 months {a}, 6 months {b}, 12 months {c}. The bot only needs a username, no password or codes.",
      ctaButton: "Continue in the bot",
      ctaPrices: "See prices",
      related: "Read next",
    },
    notFound: {
      title: "This page doesn’t exist",
      text: "The link may be out of date or mistyped. You may be looking for one of these:",
      home: "Home",
      blog: "All articles",
    },
  },
} as const;
