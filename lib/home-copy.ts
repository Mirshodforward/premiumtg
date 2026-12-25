import type { Lang } from "./translations";

/** Bosh sahifa matnlari. Narx, foiz va sanalar bu yerda yozilmaydi: ular lib/site.ts dan hisoblanadi. */
export type HomeCopy = {
  /** Sarlavha telefonning ikki yonida turadi: chapda birinchisi, o‘ngda ikkinchisi */
  h1: [string, string];
  lead: string;
  buy: string;
  /** Pastdagi suzuvchi tugma: eng arzon narx */
  from: string;
  look: string;
  free: string;
  premium: string;
  scenesTitle: string;
  /** Sakkiz imkoniyat, lib/scenes.ts dagi tartibda (bosh sahnadan keyin) */
  scenes: {
    name: string;
    title: string;
    text: string;
    free: string;
    premium: string;
  }[];
  phone: PhoneCopy;
  plans: {
    title: string;
    lead: string;
    /** 3, 6 va 12 oy uchun: rus tilida shakli har xil */
    months: [string, string, string];
    perMonth: string;
    saving: string;
    summary: [string, string, string];
    method: string;
    transfer: string;
    apps: string;
    noFee: string;
    until: string;
    checkout: string;
    note: string;
  };
  how: {
    title: string;
    lead: string;
    steps: [title: string, text: string][];
    warning: string;
  };
  limits: {
    title: string;
    lead: string;
    head: [string, string, string];
    rows: [label: string, free: string, premium: string][];
    source: string;
    moreTitle: string;
    more: [title: string, text: string][];
  };
  pay: {
    title: string;
    lead: string;
    term: string;
    head: [string, string];
    transferRows: string[];
    sbp: string;
    apps: string;
    tajik: string;
    none: string;
    checked: string;
    guides: string;
    allGuides: string;
  };
  blog: { title: string; lead: string; all: string };
  faq: { title: string; lead: string; support: string };
  close: { title: string; text: string };
};

/** Telefon ekranidagi yozuvlar. Odamlar, guruhlar va reklama o‘ylab topilgan */
export type PhoneCopy = {
  message: string;
  today: string;
  /** Kanal pastidagi tugma */
  mute: string;
  intro: { text: string; buy: string };
  voice: {
    who: string;
    state: string;
    before: [string, string];
    missed: string;
    out: string;
    text: string;
    reply: string;
    thanks: string;
  };
  ads: {
    who: string;
    state: string;
    post: string;
    label: string;
    title: string;
    text: string;
    button: string;
    /** Reklama yo‘qolgach, o‘rnida qoladigan belgi */
    gone: string;
    next: string;
  };
  file: {
    who: string;
    state: string;
    before: [name: string, text: string];
    ask: [name: string, text: string];
    out: string;
    thanks: [name: string, text: string];
    name: string;
    size: string;
    cap: string;
    free: string;
    premium: string;
  };
  translate: {
    who: string;
    state: string;
    offer: string;
    done: string;
    posts: [original: string, translated: string][];
  };
  profile: {
    name: string;
    state: string;
    actions: [string, string, string, string];
    userLabel: string;
    bioLabel: string;
    bio: string;
    tabs: [string, string, string];
  };
  react: {
    who: string;
    state: string;
    ask: [name: string, text: string];
    from: string;
    text: string;
    reply: string;
    party: string;
  };
  stealth: {
    who: string;
    state: string;
    title: string;
    text: string;
    rows: [string, string][];
    button: string;
    done: string;
  };
  limits: { title: string };
  store: {
    field: string;
    self: string;
    months: [string, string, string];
    buy: string;
    choose: string;
    qr: string;
    qrHint: string;
    card: string;
    tax: string;
    pay: string;
  };
};

export const HOME_COPY: Record<Lang, HomeCopy> = {
  uz: {
    h1: ["Telegram", "Premium so‘mda"],
    lead: "O‘zingizga yoki do‘stingizga 3, 6 yoki 12 oyga oling. Botga faqat username yozasiz: parol, SMS-kod va xorijiy karta kerak emas.",
    buy: "Premium olish",
    from: "{x}dan",
    look: "Nimalar ochiladi",
    free: "Oddiy",
    premium: "Premium",
    scenesTitle: "Premium imkoniyatlari",
    scenes: [
      {
        name: "Ovozdan matnga",
        title: "Ovozli xabarni o‘qing",
        text: "Majlisda yoki avtobusda tinglash shart emas: bir bosishda ovozli xabar matnga aylanadi. Video xabarlarda ham ishlaydi. Nutq qancha aniq bo‘lsa, matn shuncha toza chiqadi.",
        free: "haftalik cheklov",
        premium: "cheklovsiz",
      },
      {
        name: "Reklamasiz kanallar",
        title: "Kanallarda reklama yo‘q",
        text: "Telegram’ning o‘zi katta kanallarga qo‘yadigan reklama xabarlari ko‘rinmaydi. Kanal egasi yozgan reklama postlari esa qoladi.",
        free: "ko‘rinadi",
        premium: "ko‘rinmaydi",
      },
      {
        name: "4 GB fayl",
        title: "4 GB gacha fayl yuboring",
        text: "To‘y videosi yoki loyiha arxivini bo‘laklarga bo‘lish shart emas: bitta fayl 4 GB gacha bo‘ladi. Yuklab olishda ham Telegram tezlikni cheklamaydi.",
        free: "2 GB",
        premium: "4 GB",
      },
      {
        name: "Jonli tarjima",
        title: "Butun chat o‘zbekcha",
        text: "Chet tilidagi kanal yoki guruhni ochasiz, yangi xabarlar ham kelishi bilan tarjima bo‘ladi. Obunasiz har bir xabarni alohida tarjima qilish kerak.",
        free: "bittalab",
        premium: "butun chat",
      },
      {
        name: "Profil va status",
        title: "Ismingiz yonida yulduz",
        text: "Premium belgisi yoki o‘zingiz tanlagan emoji-status, profil rangi va harakatlanuvchi avatar. Buni hamma ko‘radi.",
        free: "oddiy profil",
        premium: "rang, belgi, status",
      },
      {
        name: "Reaksiya va emoji",
        title: "Uchta reaksiya, istalgan emoji",
        text: "Bitta xabarga uchtagacha reaksiya qo‘yasiz, harakatlanuvchi emojilar ham ochiladi. Shaxsiy chatda xabarni effekt bilan yuborsa bo‘ladi.",
        free: "1 ta reaksiya",
        premium: "3 tagacha",
      },
      {
        name: "Yashirin ko‘rish",
        title: "Story’ni bildirmay ko‘ring",
        text: "Yashirin rejim oxirgi 5 va keyingi 25 daqiqadagi ko‘rishlaringizni tomoshabinlar ro‘yxatidan olib tashlaydi. O‘zingiznikini yashirsangiz ham, boshqalarning oxirgi faolligi ko‘rinadi.",
        free: "ko‘rinasiz",
        premium: "ko‘rinmaysiz",
      },
      {
        name: "Katta chegaralar",
        title: "Deyarli hamma chegara ikki baravar",
        text: "Kanal, papka, qadalgan chat, havola va bio uchun ko‘proq joy. To‘liq jadval pastda.",
        free: "500 ta kanal",
        premium: "1\u00a0000 ta kanal",
      },
    ],
    phone: {
      message: "Xabar",
      today: "Bugun",
      mute: "Ovozni o‘chirish",
      intro: {
        text: "Kattaroq fayl, jonli tarjima, reklamasiz kanallar. Hammasi bitta obunada.",
        buy: "{x}ga olish",
      },
      voice: {
        who: "Oyim",
        state: "onlayn",
        before: ["Kechqurun kelasanmi?", "Ha, yettida"],
        missed: "Javobsiz qo‘ng‘iroq",
        out: "Majlisdaman, eshitolmayman",
        text: "Ishdan qaytishda yarim kilo go‘sht bilan ikkita non olib kel. Mehmon kutyapmiz, yettidan kechikma.",
        reply: "Xo‘p, oyi!",
        thanks: "Barakalla! Yo‘lda ehtiyot bo‘l",
      },
      ads: {
        who: "Kun surati",
        state: "48\u00a0211 obunachi",
        post: "Tongda Chimyon tog‘lari. Suratni obunachimiz Jasur yubordi.",
        label: "Reklama",
        title: "Arzon krossovkalar",
        text: "Faqat bugun 70% chegirma! Shoshiling, oxirgi juftlar qoldi!",
        button: "Havolani ochish",
        gone: "Reklama yashirildi",
        next: "Xuddi shu joy kechqurun. Qaysi biri yoqdi?",
      },
      file: {
        who: "To‘y guruhi",
        state: "214 a’zo",
        before: ["Nodir", "Kecha zo‘r bo‘ldi, hammaga rahmat!"],
        ask: ["Akmal", "Videoni siqmasdan tashla"],
        out: "Mana, to‘liq video. Siqilmagan!",
        thanks: ["Nigora", "Yuklab oldim, juda tiniq!"],
        name: "To‘y videosi.mp4",
        size: "3,4 GB",
        cap: "Bitta fayl chegarasi",
        free: "Oddiy 2 GB",
        premium: "Premium 4 GB",
      },
      translate: {
        who: "Quiet Design",
        state: "12\u00a0480 obunachi",
        offer: "O‘zbekchaga tarjima qilish",
        done: "Asl matnni ko‘rsatish",
        posts: [
          [
            "Good design is quiet. It helps you finish the task and gets out of the way.",
            "Yaxshi dizayn jim turadi: ishingizni bitirishga yordam beradi va xalaqit bermaydi.",
          ],
          [
            "Today’s tip: remove one thing before you publish.",
            "Bugungi maslahat: chiqarishdan oldin bitta narsani olib tashlang.",
          ],
          [
            "Tomorrow at 19:00 we review your portfolios live.",
            "Ertaga soat 19:00 da portfoliolaringizni jonli efirda ko‘rib chiqamiz.",
          ],
        ],
      },
      profile: {
        name: "Dilnoza",
        state: "onlayn",
        actions: ["Xabar", "Qo‘ng‘iroq", "Video", "Sovg‘a"],
        userLabel: "Username",
        bioLabel: "O‘zi haqida",
        bio: "Fotograf. To‘y, oila va shahar suratlari. Buyurtma uchun shaxsiy xabar yozing.",
        tabs: ["Storylar", "Sovg‘alar", "Media"],
      },
      react: {
        who: "Sinfdoshlar",
        state: "28 a’zo",
        ask: ["Malika", "Natijalar chiqdi, ko‘rdinglarmi?"],
        from: "Jasur",
        text: "Imtihondan o‘tdim! 92 ball",
        reply: "Tabriklaymiz!",
        party: "Kechqurun hammaga somsa!",
      },
      stealth: {
        who: "Kamola",
        state: "2 soat oldin",
        title: "Yashirin rejim",
        text: "Story egasi sizni tomoshabinlar ro‘yxatida ko‘rmaydi.",
        rows: [
          ["Oxirgi 5 daqiqa", "Ko‘rib bo‘lgan story’laringiz yashiriladi"],
          ["Keyingi 25 daqiqa", "Endi ko‘radiganlaringiz ham yashirin"],
        ],
        button: "Yashirin rejimni yoqish",
        done: "Yoqildi, 24:59 qoldi",
      },
      limits: { title: "Chegaralar" },
      store: {
        field: "Username kiriting:",
        self: "O‘zim",
        months: ["3 oy", "6 oy", "1 yil"],
        buy: "Premium olish",
        choose: "To‘lov usulini tanlang",
        qr: "QR code bilan to‘lash",
        qrHint: "Istalgan bank ilovasi bilan skanerlang",
        card: "Uzcard / Humo",
        tax: "soliq {x}",
        pay: "To‘lov qilish",
      },
    },
    plans: {
      title: "Necha oyga olasiz?",
      lead: "Butun muddat uchun bir marta to‘laysiz. Obuna o‘zi uzaymaydi va kartangizdan har oy pul yechilmaydi.",
      months: ["3 oy", "6 oy", "12 oy"],
      perMonth: "oyiga {x}",
      saving: "{p}% arzon",
      summary: ["3 oylik Premium", "6 oylik Premium", "12 oylik Premium"],
      method: "Qanday to‘laysiz?",
      transfer: "QR yoki karta o‘tkazmasi",
      apps: "Click, Payme, Paynet, Uzum",
      noFee: "qo‘shimcha haq yo‘q",
      until: "Bugun ulansa, {date}gacha ishlaydi",
      checkout: "Botda davom etish",
      note: "Muddat va to‘lov usulini botda yana bir marta tanlaysiz. Yakuniy summani bot to‘lovdan oldin ko‘rsatadi.",
    },
    how: {
      title: "Botga faqat username yozasiz",
      lead: "Premium sovg‘a tarzida ulanadi, shuning uchun akkauntingizga hech kim kirmaydi.",
      steps: [
        [
          "Username va muddat",
          "Premium kimga borishini yozasiz va 3, 6 yoki 12 oyni tanlaysiz.",
        ],
        [
          "To‘lov",
          "Karta, QR yoki ilova orqali so‘mda to‘laysiz. Summani bot oldindan ko‘rsatadi.",
        ],
        [
          "Yulduz yonadi",
          "To‘lov tasdiqlangach, Premium odatda 5 soniyadan 2 daqiqagacha ulanadi.",
        ],
      ],
      warning:
        "Kimdir Premium uchun parol yoki Telegram kodini so‘rasa, bu firibgar. Biz ularni hech qachon so‘ramaymiz.",
    },
    limits: {
      title: "Raqamlarda farqi",
      lead: "Telegram’ning rasmiy chegaralari: obunasiz qancha va Premium bilan qancha.",
      head: ["Imkoniyat", "Oddiy", "Premium"],
      rows: [
        ["Bitta fayl hajmi", "2 GB", "4 GB"],
        ["Kanal va guruhlar", "500", "1\u00a0000"],
        ["Chat papkalari", "10", "30"],
        ["Qadab qo‘yilgan chatlar", "5", "10"],
        ["Ommaviy t.me havolalar", "10", "20"],
        ["Profildagi bio, belgi", "70", "140"],
        ["Rasm va video izohi, belgi", "1\u00a0024", "4\u00a0096"],
        ["Bitta xabarga reaksiya", "1", "3"],
        ["Haftasiga joylanadigan story", "3", "700"],
        ["Saqlangan GIF", "200", "400"],
      ],
      source: "Raqamlar Telegram’ning rasmiy sahifalaridan olindi",
      moreTitle: "Yana nimalar qo‘shiladi",
      more: [
        [
          "Boy matn muharriri",
          "Xabarga jadval, sarlavha va ro‘yxat qo‘shiladi, 32\u00a0768 belgigacha",
        ],
        ["AI yordamchi", "Matnni tuzatishga kuniga 50 baravar ko‘p urinish"],
        [
          "Maxsus stikerlar",
          "Kattalashadigan effektli stikerlar, har oy yangisi",
        ],
        [
          "Ikki tomonga chat foni",
          "Tanlagan foningiz suhbatdoshingizda ham turadi",
        ],
        ["Saqlanganlarga teg", "Saqlangan xabarlarni emoji-teg bilan topasiz"],
        ["Vazifalar ro‘yxati", "Chatning o‘zida birga belgilab boriladi"],
        ["Kim yoza olishi", "Notanish odamlar xabarini cheklaysiz"],
        ["Telegram Business", "Ish vaqti, tezkor javob va avtomatik salom"],
        ["Tartibli chatlar", "Notanish yangi chatlar o‘zi arxivga o‘tadi"],
        ["Story muddati", "6, 12, 24 yoki 48 soat, o‘zingiz tanlaysiz"],
      ],
    },
    pay: {
      title: "To‘lov usullari va yakuniy summa",
      lead: "Summa to‘lov usuliga bog‘liq: QR va karta o‘tkazmasida qo‘shimcha haq yo‘q, ilovalarda bor.",
      term: "Muddat",
      head: ["To‘lov usuli", "Qo‘shimcha haq"],
      transferRows: ["QR", "Uzcard, Humo o‘tkazmasi"],
      sbp: "СБП, Rossiya banklari",
      apps: "Click, Payme, Paynet, Uzum",
      tajik: "Alif, DC, Eskhata (Tojikiston)",
      none: "yo‘q",
      checked:
        "Usullar va foizlar {date} kuni botdagi ro‘yxat bilan solishtirildi. O‘zgargan bo‘lsa, bot ko‘rsatgan summa to‘g‘ri.",
      guides: "Qo‘llanmalar",
      allGuides: "Barcha usullar haqida",
    },
    blog: {
      title: "Blog",
      lead: "Telegram yangiliklari, to‘lov qo‘llanmalari va Premium haqidagi savollarga javoblar.",
      all: "Barcha maqolalar",
    },
    faq: {
      title: "Savol-javob",
      lead: "Javob topilmasa, yozing: yordam xizmati Telegram’da.",
      support: "Yordamga yozish",
    },
    close: {
      title: "Yulduzingizni yoqing",
      text: "3 oylik Premium {x}dan. Davomi Telegram’da.",
    },
  },
  ru: {
    h1: ["Telegram", "Premium в сумах"],
    lead: "Себе или другу на 3, 6 или 12 месяцев. В боте нужен только username: ни пароля, ни кода из SMS, ни зарубежной карты.",
    buy: "Купить Premium",
    from: "от {x}",
    look: "Что откроется",
    free: "Обычный",
    premium: "Premium",
    scenesTitle: "Возможности Premium",
    scenes: [
      {
        name: "Голос в текст",
        title: "Читайте голосовые сообщения",
        text: "На совещании или в автобусе слушать не обязательно: одно нажатие превращает голосовое в текст. Работает и с видеосообщениями. Чем чётче речь, тем чище текст.",
        free: "лимит на неделю",
        premium: "без лимита",
      },
      {
        name: "Каналы без рекламы",
        title: "В каналах нет рекламы",
        text: "Исчезают рекламные сообщения, которые Telegram сам показывает в больших каналах. Рекламные посты самого владельца канала остаются.",
        free: "видна",
        premium: "не видна",
      },
      {
        name: "Файлы 4 ГБ",
        title: "Отправляйте файлы до 4 ГБ",
        text: "Свадебное видео или архив проекта не нужно делить на части: один файл может весить до 4 ГБ. Скорость скачивания Telegram тоже не ограничивает.",
        free: "2 ГБ",
        premium: "4 ГБ",
      },
      {
        name: "Живой перевод",
        title: "Весь чат на русском",
        text: "Открываете зарубежный канал или группу, и новые сообщения переводятся сразу. Без подписки каждое сообщение переводится отдельно.",
        free: "по одному",
        premium: "весь чат",
      },
      {
        name: "Профиль и статус",
        title: "Звезда рядом с именем",
        text: "Значок Premium или эмодзи-статус на ваш выбор, цвет профиля и анимированный аватар. Это видят все.",
        free: "обычный профиль",
        premium: "цвет, значок, статус",
      },
      {
        name: "Реакции и эмодзи",
        title: "Три реакции, любые эмодзи",
        text: "До трёх реакций на одно сообщение и анимированные эмодзи на любой случай. В личном чате сообщение можно отправить с эффектом.",
        free: "1 реакция",
        premium: "до 3 реакций",
      },
      {
        name: "Незаметный просмотр",
        title: "Смотрите истории незаметно",
        text: "Режим убирает из списка зрителей ваши просмотры за последние 5 минут и следующие 25. А время последнего входа других видно, даже если своё вы скрыли.",
        free: "вас видно",
        premium: "вас не видно",
      },
      {
        name: "Большие лимиты",
        title: "Почти все лимиты вдвое больше",
        text: "Больше каналов, папок, закреплённых чатов, ссылок и места для рассказа о себе. Полная таблица ниже.",
        free: "500 каналов",
        premium: "1\u00a0000 каналов",
      },
    ],
    phone: {
      message: "Сообщение",
      today: "Сегодня",
      mute: "Убрать звук",
      intro: {
        text: "Большие файлы, живой перевод и каналы без рекламы",
        buy: "Купить за {x}",
      },
      voice: {
        who: "Мама",
        state: "в сети",
        before: ["Вечером придёшь?", "Да, к семи"],
        missed: "Пропущенный звонок",
        out: "Я на совещании, не могу слушать",
        text: "По дороге с работы возьми полкило мяса и две лепёшки. Ждём гостей, будь к семи.",
        reply: "Хорошо, мам!",
        thanks: "Спасибо! Осторожнее в дороге",
      },
      ads: {
        who: "Фото дня",
        state: "48\u00a0211 подписчиков",
        post: "Чимганские горы на рассвете. Фото прислал наш подписчик Жасур.",
        label: "Реклама",
        title: "Дешёвые кроссовки",
        text: "Только сегодня скидка 70%! Спешите, остались последние пары!",
        button: "Открыть ссылку",
        gone: "Реклама скрыта",
        next: "Там же вечером. Какое фото лучше?",
      },
      file: {
        who: "Свадебная группа",
        state: "214 участников",
        before: ["Нодир", "Вчера было здорово, всем спасибо!"],
        ask: ["Акмаль", "Скинь видео без сжатия"],
        out: "Вот полное видео. Без сжатия!",
        thanks: ["Нигора", "Скачала, очень чётко!"],
        name: "Видео со свадьбы.mp4",
        size: "3,4 ГБ",
        cap: "Лимит на один файл",
        free: "Обычный 2 ГБ",
        premium: "Premium 4 ГБ",
      },
      translate: {
        who: "Quiet Design",
        state: "12\u00a0480 подписчиков",
        offer: "Перевести на русский",
        done: "Показать оригинал",
        posts: [
          [
            "Good design is quiet. It helps you finish the task and gets out of the way.",
            "Хороший дизайн не шумит: помогает закончить дело и не мешает.",
          ],
          [
            "Today’s tip: remove one thing before you publish.",
            "Совет дня: перед публикацией уберите что-нибудь одно.",
          ],
          [
            "Tomorrow at 19:00 we review your portfolios live.",
            "Завтра в 19:00 разбираем ваши портфолио в прямом эфире.",
          ],
        ],
      },
      profile: {
        name: "Дилноза",
        state: "в сети",
        actions: ["Чат", "Звонок", "Видео", "Подарок"],
        userLabel: "Имя пользователя",
        bioLabel: "О себе",
        bio: "Фотограф. Свадьбы, семья и город. Для съёмки пишите в личные сообщения.",
        tabs: ["Истории", "Подарки", "Медиа"],
      },
      react: {
        who: "Одноклассники",
        state: "28 участников",
        ask: ["Малика", "Результаты вышли, видели?"],
        from: "Жасур",
        text: "Сдал экзамен! 92 балла",
        reply: "Поздравляем!",
        party: "Вечером всем самса!",
      },
      stealth: {
        who: "Камола",
        state: "2 часа назад",
        title: "Незаметный просмотр",
        text: "Автор истории не увидит вас в списке зрителей.",
        rows: [
          ["Последние 5 минут", "Уже просмотренные истории скроются"],
          ["Следующие 25 минут", "Новые просмотры тоже не будут видны"],
        ],
        button: "Включить режим",
        done: "Включено, осталось 24:59",
      },
      limits: { title: "Лимиты" },
      store: {
        field: "Введите имя пользователя:",
        self: "Себе",
        months: ["3 мес.", "6 мес.", "1 год"],
        buy: "Купить Premium",
        choose: "Выберите способ оплаты",
        qr: "Оплата по QR-коду",
        qrHint: "Отсканируйте в любом банковском приложении",
        card: "Uzcard / Humo",
        tax: "налог {x}",
        pay: "Оплатить",
      },
    },
    plans: {
      title: "На сколько месяцев?",
      lead: "Платите один раз за весь срок. Подписка сама не продлевается, и с карты ничего не списывают каждый месяц.",
      months: ["3 месяца", "6 месяцев", "12 месяцев"],
      perMonth: "{x} в\u00a0месяц",
      saving: "выгода {p}%",
      summary: [
        "Premium на 3 месяца",
        "Premium на 6 месяцев",
        "Premium на 12 месяцев",
      ],
      method: "Как будете платить?",
      transfer: "QR или перевод с карты",
      apps: "Click, Payme, Paynet, Uzum",
      noFee: "без доплаты",
      until: "Если подключить сегодня, работает до {date}",
      checkout: "Продолжить в боте",
      note: "Срок и способ оплаты вы ещё раз выберете в боте. Итоговую сумму он покажет до оплаты.",
    },
    how: {
      title: "Боту нужен только username",
      lead: "Premium приходит как подарок, поэтому в ваш аккаунт никто не входит.",
      steps: [
        [
          "Username и срок",
          "Пишете, кому отправить Premium, и выбираете 3, 6 или 12 месяцев.",
        ],
        [
          "Оплата",
          "Платите в сумах картой, по QR или через приложение. Сумму бот показывает заранее.",
        ],
        [
          "Звезда загорается",
          "После подтверждения оплаты Premium обычно приходит быстро: от 5 секунд до 2 минут.",
        ],
      ],
      warning:
        "Если за Premium просят пароль или код из Telegram, это мошенник. Мы их никогда не спрашиваем.",
    },
    limits: {
      title: "Разница в цифрах",
      lead: "Официальные лимиты Telegram: сколько доступно без подписки и сколько с Premium.",
      head: ["Возможность", "Обычный", "Premium"],
      rows: [
        ["Размер одного файла", "2 ГБ", "4 ГБ"],
        ["Каналы и группы", "500", "1\u00a0000"],
        ["Папки с чатами", "10", "30"],
        ["Закреплённые чаты", "5", "10"],
        ["Публичные ссылки t.me", "10", "20"],
        ["Раздел «О себе», знаков", "70", "140"],
        ["Подпись к фото и видео, знаков", "1\u00a0024", "4\u00a0096"],
        ["Реакций на сообщение", "1", "3"],
        ["Историй в неделю", "3", "700"],
        ["Сохранённые GIF", "200", "400"],
      ],
      source: "Цифры взяты с официальных страниц Telegram",
      moreTitle: "Что ещё добавится",
      more: [
        [
          "Редактор текста",
          "Таблицы, заголовки и списки в сообщении, до 32\u00a0768 знаков",
        ],
        ["AI-помощник", "В 50 раз больше попыток править текст за день"],
        [
          "Особые стикеры",
          "Увеличенные стикеры с эффектами, новые каждый месяц",
        ],
        ["Общий фон чата", "Ваш фон увидит и собеседник"],
        [
          "Теги в «Избранном»",
          "Сохранённые сообщения находятся по эмодзи-тегу",
        ],
        ["Списки задач", "Отмечайте дела вместе прямо в чате"],
        ["Кто может писать", "Ограничьте сообщения от незнакомых"],
        ["Telegram Business", "Часы работы, быстрые ответы и автоприветствие"],
        ["Порядок в чатах", "Новые чаты с незнакомыми сами уходят в архив"],
        ["Срок истории", "6, 12, 24 или 48 часов на ваш выбор"],
      ],
    },
    pay: {
      title: "Способы оплаты и итоговая сумма",
      lead: "Сумма зависит от способа: по QR и переводом с карты доплаты нет, в приложениях есть.",
      term: "Срок",
      head: ["Способ оплаты", "Доплата"],
      transferRows: ["QR", "Перевод с Uzcard, Humo"],
      sbp: "СБП, банки России",
      apps: "Click, Payme, Paynet, Uzum",
      tajik: "Alif, DC, Eskhata (Таджикистан)",
      none: "нет",
      checked:
        "Способы и проценты сверены со списком в боте {date}. Если что-то изменилось, верна сумма из бота.",
      guides: "Инструкции",
      allGuides: "Обо всех способах",
    },
    blog: {
      title: "Блог",
      lead: "Новости Telegram, инструкции по оплате и ответы на вопросы о Premium.",
      all: "Все статьи",
    },
    faq: {
      title: "Вопросы и ответы",
      lead: "Не нашли ответ? Напишите: поддержка отвечает в Telegram.",
      support: "Написать в поддержку",
    },
    close: {
      title: "Зажгите свою звезду",
      text: "Premium на 3 месяца от {x}. Продолжим в Telegram.",
    },
  },
  en: {
    h1: ["Telegram", "Premium in so‘m"],
    lead: "For you or a friend, for 3, 6 or 12 months. The bot only asks for a username: no password, no SMS code, no foreign card.",
    buy: "Get Premium",
    from: "from {x}",
    look: "See what opens up",
    free: "Regular",
    premium: "Premium",
    scenesTitle: "What Premium gives you",
    scenes: [
      {
        name: "Voice to text",
        title: "Read your voice messages",
        text: "In a meeting or on a bus you don’t have to listen: one tap turns a voice message into text. It works for video messages too. The clearer the speech, the cleaner the text.",
        free: "weekly limit",
        premium: "no limit",
      },
      {
        name: "Channels without ads",
        title: "No ads in channels",
        text: "The sponsored messages Telegram itself shows in large channels disappear. Promotional posts by the channel’s owner stay.",
        free: "shown",
        premium: "hidden",
      },
      {
        name: "4 GB files",
        title: "Send files up to 4 GB",
        text: "No need to split a wedding video or a project archive: one file can be up to 4 GB. Telegram doesn’t slow down your downloads either.",
        free: "2 GB",
        premium: "4 GB",
      },
      {
        name: "Live translation",
        title: "The whole chat in English",
        text: "Open a channel or group in another language and new messages are translated as they arrive. Without the subscription you translate them one by one.",
        free: "one by one",
        premium: "the whole chat",
      },
      {
        name: "Profile and status",
        title: "A star next to your name",
        text: "The Premium badge or an emoji status you choose, a profile colour and an animated photo. Everyone can see them.",
        free: "plain profile",
        premium: "colour, badge, status",
      },
      {
        name: "Reactions and emoji",
        title: "Three reactions, any emoji",
        text: "Up to three reactions on one message and animated emoji for every occasion. In private chats you can send a message with an effect.",
        free: "1 reaction",
        premium: "up to 3",
      },
      {
        name: "Stealth viewing",
        title: "Watch stories unnoticed",
        text: "Stealth mode removes your views from the past 5 minutes and the next 25 from the viewer list. You also see when others were last online, even if you hide yours.",
        free: "you are listed",
        premium: "you are not",
      },
      {
        name: "Higher limits",
        title: "Almost every limit doubled",
        text: "More channels, folders, pinned chats, links and room for your bio. The full table is below.",
        free: "500 channels",
        premium: "1\u00a0000 channels",
      },
    ],
    phone: {
      message: "Message",
      today: "Today",
      mute: "Mute",
      intro: {
        text: "Bigger files, live translation, channels without ads. All in one subscription.",
        buy: "Get it for {x}",
      },
      voice: {
        who: "Mum",
        state: "online",
        before: ["Coming tonight?", "Yes, at seven"],
        missed: "Missed call",
        out: "I’m in a meeting, can’t listen",
        text: "On your way home pick up half a kilo of meat and two loaves of bread. Guests are coming, be back by seven.",
        reply: "Will do, Mum!",
        thanks: "Thank you! Drive safely",
      },
      ads: {
        who: "Photo of the day",
        state: "48\u00a0211 subscribers",
        post: "The Chimgan mountains at dawn. Sent in by our subscriber Jasur.",
        label: "Ad",
        title: "Cheap sneakers",
        text: "70% off, today only! Hurry, just a few pairs left!",
        button: "Open link",
        gone: "Ad hidden",
        next: "The same spot at dusk. Which one is better?",
      },
      file: {
        who: "Wedding group",
        state: "214 members",
        before: ["Nodir", "Yesterday was great, thank you all!"],
        ask: ["Akmal", "Send the video uncompressed"],
        out: "Here’s the full video. Not compressed!",
        thanks: ["Nigora", "Got it, crystal clear!"],
        name: "Wedding video.mp4",
        size: "3.4 GB",
        cap: "Limit for one file",
        free: "Regular 2 GB",
        premium: "Premium 4 GB",
      },
      translate: {
        who: "Sokin dizayn",
        state: "12\u00a0480 subscribers",
        offer: "Translate to English",
        done: "Show original",
        posts: [
          [
            "Yaxshi dizayn jim turadi: ishingizni bitirishga yordam beradi va xalaqit bermaydi.",
            "Good design is quiet. It helps you finish the task and gets out of the way.",
          ],
          [
            "Bugungi maslahat: chiqarishdan oldin bitta narsani olib tashlang.",
            "Today’s tip: remove one thing before you publish.",
          ],
          [
            "Ertaga soat 19:00 da portfoliolaringizni jonli efirda ko‘rib chiqamiz.",
            "Tomorrow at 19:00 we review your portfolios live.",
          ],
        ],
      },
      profile: {
        name: "Dilnoza",
        state: "online",
        actions: ["Message", "Call", "Video", "Gift"],
        userLabel: "Username",
        bioLabel: "Bio",
        bio: "Photographer. Weddings, families and the city. Message me to book a shoot.",
        tabs: ["Stories", "Gifts", "Media"],
      },
      react: {
        who: "Classmates",
        state: "28 members",
        ask: ["Malika", "Results are out, have you seen them?"],
        from: "Jasur",
        text: "I passed the exam! 92 points",
        reply: "Congratulations!",
        party: "Somsa for everyone tonight!",
      },
      stealth: {
        who: "Kamola",
        state: "2 hours ago",
        title: "Stealth mode",
        text: "The author won’t see you in the viewer list.",
        rows: [
          ["Past 5 minutes", "Hides stories you have already seen"],
          ["Next 25 minutes", "Hides the ones you are about to watch"],
        ],
        button: "Turn on stealth mode",
        done: "On, 24:59 left",
      },
      limits: { title: "Limits" },
      store: {
        field: "Enter recipient username:",
        self: "Me",
        months: ["3 months", "6 months", "1 year"],
        buy: "Buy Premium",
        choose: "Choose payment method",
        qr: "Pay by QR code",
        qrHint: "Scan with any banking app",
        card: "Uzcard / Humo",
        tax: "tax {x}",
        pay: "Pay",
      },
    },
    plans: {
      title: "How many months?",
      lead: "You pay once for the whole term. It never renews by itself, so nothing is charged to your card each month.",
      months: ["3 months", "6 months", "12 months"],
      perMonth: "{x} a\u00a0month",
      saving: "{p}% cheaper",
      summary: [
        "3 months of Premium",
        "6 months of Premium",
        "12 months of Premium",
      ],
      method: "How will you pay?",
      transfer: "QR or card transfer",
      apps: "Click, Payme, Paynet, Uzum",
      noFee: "no extra fee",
      until: "If it starts today, it runs until {date}",
      checkout: "Continue in the bot",
      note: "You choose the term and payment method again in the bot. It shows the final amount before you pay.",
    },
    how: {
      title: "The bot only needs a username",
      lead: "Premium arrives as a gift, so nobody signs in to your account.",
      steps: [
        [
          "Username and term",
          "Type who should get Premium and pick 3, 6 or 12 months.",
        ],
        [
          "Payment",
          "Pay in so‘m by card, QR or app. The bot shows the amount first.",
        ],
        [
          "The star lights up",
          "Once the payment is confirmed, Premium usually starts within 5 seconds to 2 minutes.",
        ],
      ],
      warning:
        "If anyone asks for your password or a Telegram code in exchange for Premium, it is a scam. We never ask for them.",
    },
    limits: {
      title: "The difference in numbers",
      lead: "Telegram’s official limits: what you get without a subscription and with Premium.",
      head: ["Feature", "Regular", "Premium"],
      rows: [
        ["Size of one file", "2 GB", "4 GB"],
        ["Channels and groups", "500", "1\u00a0000"],
        ["Chat folders", "10", "30"],
        ["Pinned chats", "5", "10"],
        ["Public t.me links", "10", "20"],
        ["Profile bio, characters", "70", "140"],
        ["Media caption, characters", "1\u00a0024", "4\u00a0096"],
        ["Reactions on one message", "1", "3"],
        ["Stories per week", "3", "700"],
        ["Saved GIFs", "200", "400"],
      ],
      source: "Figures come from Telegram’s official pages",
      moreTitle: "What else you get",
      more: [
        [
          "Rich text editor",
          "Tables, headings and lists in a message, up to 32\u00a0768 characters",
        ],
        ["AI assistant", "50 times more text edits a day"],
        ["Special stickers", "Enlarged stickers with effects, new every month"],
        ["Shared chat background", "The other person sees your wallpaper too"],
        ["Tags for saved messages", "Find what you saved by its emoji tag"],
        ["Checklists", "Tick off tasks together inside the chat"],
        ["Who can write to you", "Limit messages from strangers"],
        ["Telegram Business", "Opening hours, quick replies and greetings"],
        ["Tidy chats", "New chats from strangers go to the archive"],
        ["Story duration", "6, 12, 24 or 48 hours, you decide"],
      ],
    },
    pay: {
      title: "Payment methods and final amount",
      lead: "The total depends on the method: QR and card transfers have no extra fee, payment apps do.",
      term: "Term",
      head: ["Payment method", "Extra fee"],
      transferRows: ["QR", "Uzcard, Humo transfer"],
      sbp: "SBP, Russian banks",
      apps: "Click, Payme, Paynet, Uzum",
      tajik: "Alif, DC, Eskhata (Tajikistan)",
      none: "none",
      checked:
        "Methods and fees were compared with the bot on {date}. If anything has changed, the amount in the bot is correct.",
      guides: "Guides",
      allGuides: "All payment methods",
    },
    blog: {
      title: "Blog",
      lead: "Telegram news, payment guides and answers to questions about Premium.",
      all: "All articles",
    },
    faq: {
      title: "Questions and answers",
      lead: "Can’t find an answer? Write to us: support is on Telegram.",
      support: "Contact support",
    },
    close: {
      title: "Light up your star",
      text: "3 months of Premium from {x}. The rest happens in Telegram.",
    },
  },
};

/** «{n} oy» + { n: 3 } → «3 oy» */
export function fill(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_m, key: string) =>
    String(values[key] ?? ""),
  );
}
