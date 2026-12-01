// Avtoblogyoz yasagan maqola (2026-12-01). Niyat: O‘zbekistondagi Telegram foydalanuvchisi «oxirgi faollikni yashirish», «o‘qilgan vaqtni yashirish», «notanishlar yozmasin» deb qidirib, qaysi maxfiylik sozlamalari hammaga ochiq, qaysilari Premium bilan ishlashini va ularni menyuning qayerida yoqishni bilmoqchi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/faq
//   https://telegram.org/blog/new-saved-messages-and-9-more
//   https://core.telegram.org/api/privacy
//   https://telegram.org/faq_premium
//   https://telegram.org/blog/star-messages-gateway-2-0-and-more
//   https://telegram.org/tour/stories
import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "telegram-premium-maxfiylik-sozlamalari-oxirgi-faollik",
  date: "2026-12-01",
  reviewed: "2026-12-01",
  category: "imkoniyatlar",
  priority: 0.7,
  title: { uz: "Telegram’da oxirgi faollik va o‘qilgan vaqtni yashirish: Premium kerakmi?", ru: "Как скрыть последний визит и время прочтения в Telegram: нужен ли Premium?" },
  excerpt: { uz: `Oxirgi faollik va o‘qilgan vaqtni har kim Settings → Privacy and Security’da yashira oladi. Notanishlarni cheklash, pullik xabarlar va Stories’ni yashirin ko‘rish esa faqat Premium bilan.`, ru: `Время последнего визита и прочтения может скрыть любой пользователь в Settings → Privacy and Security. Ограничение незнакомцев, платные сообщения и тайный просмотр Stories доступны только с Premium.` },
  keywords: ["telegram maxfiylik sozlamalari premium","telegramda oxirgi faollikni yashirish","telegram o'qilgan vaqtni yashirish","telegram notanishlar yozmasin","telegram pullik xabarlar stars","telegram ovozli xabarni cheklash","telegram stories yashirin ko'rish","как скрыть время последнего посещения в телеграм","скрыть время прочтения телеграм премиум","запретить писать незнакомым в телеграм","платные сообщения телеграм звезды","настройки конфиденциальности telegram premium"],
  related: ["telegram-premium-imkoniyatlari","telegram-stories-premium","telegram-sovga-qabul-qilishni-ochirish-sozlama","username-berish-xavfsizmi"],
  sources: [{"url":"https://telegram.org/faq","title":"Telegram FAQ"},{"url":"https://telegram.org/blog/new-saved-messages-and-9-more","title":"Saved Messages 2.0, One-Time Voice Messages and 8 More Features"},{"url":"https://core.telegram.org/api/privacy","title":"Privacy settings (core)"},{"url":"https://telegram.org/faq_premium","title":"Telegram Premium FAQ"},{"url":"https://telegram.org/blog/star-messages-gateway-2-0-and-more","title":"Star Messages, Pinned Gifts, Verification Platform 2.0, and More"},{"url":"https://telegram.org/tour/stories","title":"Telegram Stories"}],
  content: {
    uz: `## Qaysi maxfiylik sozlamalari hammaga ochiq, qaysilari faqat Premium bilan ishlaydi?

Oxirgi faollikni va shaxsiy chatdagi o‘qilgan vaqtni har bir foydalanuvchi yashira oladi. Telefon raqamingiz esa odatda faqat sizni kontaktga saqlaganlarga ko‘rinadi. Quyidagi sozlamalar faqat Premium bilan ishlaydi:

- yangi chatlarni cheklash;
- pullik xabarlar;
- sizga ovozli va video xabarni kim yuborishini tanlash;
- Stories’ni yashirin ko‘rish.

Premium’ning yana bir farqi bor: o‘z vaqtingizni yashirib turib ham, vaqtini sizga ochiq qoldirganlarnikini ko‘ra olasiz.

| Sozlama | Premiumsiz | Premium bilan | Qayerda |
|---|---|---|---|
| Oxirgi faollik | Yashirasiz, lekin siz ham boshqalarnikini ko‘rmaysiz | Yashirasiz va ochiq qoldirganlarnikini ko‘rasiz | Settings → Privacy and Security |
| O‘qilgan vaqt (shaxsiy chat) | Yashirasiz, qoida o‘zaro ishlaydi | Oxirgi faollikdagidek | Tugmaning aniq joyi rasman ko‘rsatilmagan |
| Yangi chatlarni cheklash | Mavjud emas | Yoqish mumkin | Privacy and Security ichida, aniq band tasdiqlanmagan |
| Pullik xabarlar | Mavjud emas | Yoqish mumkin | Settings → Privacy and Security → Messages |
| Ovozli va video xabarlar | Rasmiy FAQ’da faqat Premium uchun tilga olingan | Kim yuborishini tanlaysiz | Settings → Privacy and Security |
| Stories’ni yashirin ko‘rish | Mavjud emas | Stealth Mode | Ochilgan story oynasida |
| Telefon raqami | Odatda faqat kontaktlarga ko‘rinadi | Rasmiy manbada farq ko‘rsatilmagan | Privacy and Security ichida tekshiring |

Bu qo‘llanma faqat maxfiylik sozlamalari haqida. Premium’ning boshqa imkoniyatlari [to‘liq ro‘yxatda](/blog/telegram-premium-imkoniyatlari) jamlangan.

> Qoidalar Telegram’ning rasmiy sahifalaridan olingan. Ilovaning hozirgi versiyasi va interfeys tiliga qarab band nomlari biroz farq qilishi mumkin.

## Oxirgi faollikni (last seen) qanday yashiraman?

[Telegram FAQ’ga](https://telegram.org/faq) ko‘ra, oxirgi faollikni kim ko‘rishini Privacy and Security sozlamalarida tanlaysiz.

1. Telegram’da Settings (Sozlamalar) bo‘limini oching.
2. Privacy and Security bo‘limiga kiring.
3. Oxirgi faollik va onlayn holatga oid bandni tanlang. Interfeys tiliga qarab u inglizcha yoki tarjima qilingan nom bilan chiqadi.
4. Vaqtingizni kim ko‘rishini belgilang. Kerak bo‘lsa, alohida odamlar uchun istisno qo‘shing.

Yashirganingizdan keyin nima o‘zgaradi:

- **Onlayn holatingiz ham yashiriladi.** Sizni «online» deb faqat oxirgi faolligingiz ochiq bo‘lgan odamlar ko‘radi.
- **Qoida o‘zaro ishlaydi.** Odatda kimdandir vaqtingizni yashirsangiz, uning oxirgi faolligini siz ham ko‘rmaysiz.
- **Premium bu cheklovni olib tashlaydi.** [Telegram blogiga](https://telegram.org/blog/new-saved-messages-and-9-more) ko‘ra, Premium foydalanuvchi o‘z vaqtini yashirib turib, uni ochiq qoldirganlarning vaqtini ko‘ra oladi.
- **Premium yopilgan vaqtni ochmaydi.** Kimdir vaqtini yashirgan bo‘lsa, u hamma uchun yopiq qoladi, Premium foydalanuvchilar uchun ham.

Misol. Sizda Premium bor va vaqtingizni hammadan yashirgansiz. Hamkasbingiz vaqtini sizga ochiq qoldirgan, shuning uchun siz uni ko‘rasiz. Qo‘shningiz esa vaqtini yashirgan. Sizda Premium bo‘lsa ham, uning vaqti sizga ko‘rinmaydi.

## Shaxsiy chatda o‘qilgan vaqtni yashirish mumkinmi?

Ha. O‘qilgan vaqt — suhbatdoshingiz xabaringizni qachon o‘qigani. Rasmiy blogga ko‘ra, shaxsiy chatlarda u 7 kun ko‘rinadi, keyin o‘chiriladi. FAQ’da yozilishicha, bu muddat maxfiylikni himoya qilish uchun qo‘yilgan.

O‘qilgan vaqt oxirgi faollik bilan bog‘langan: kimdandir oxirgi faollikni yashirsangiz, o‘qilgan vaqtingiz ham undan yashiriladi. Ya’ni avvalgi bo‘limdagi qadamlar o‘qilgan vaqtga ham ta’sir qiladi.

Premium bilan farq oxirgi faollikdagidek:

- **Premiumsiz:** o‘qilgan vaqtingizni yashirsangiz, odatda o‘sha odamnikini ham ko‘rmaysiz.
- **Premium bilan:** o‘zingiznikini yashirib turib, ochiq qoldirganlarnikini ko‘rasiz.
- **Ikkala holatda ham:** o‘qilgan vaqtini yashirgan odamning vaqti Premium foydalanuvchiga ham ko‘rinmaydi.

[Texnik hujjatda](https://core.telegram.org/api/privacy) o‘qilgan vaqtni yashirish umumiy maxfiylik sozlamalari ichida alohida maydon sifatida ko‘rsatilgan. Ilovadagi tugmaning aniq nomi va joyi esa rasmiy manbalarda yozilmagan. Uni Privacy and Security ichida, oxirgi faollik sozlamasining ichidan qidiring.

Bu qoidalar shaxsiy chatlarga tegishli. Guruh va kanallardagi o‘qilganlik bu maqolada tekshirilmagan.

## Notanishlar menga yozmasligi uchun nimani yoqish kerak?

Buning uchun yangi chatlarni cheklash sozlamasi bor. [Texnik hujjatga](https://core.telegram.org/api/privacy) ko‘ra, uni faqat Premium foydalanuvchi yoqa oladi.

Yoqilgandan keyin nima bo‘ladi:

- Kontaktingiz bo‘lmagan va Premium’i yo‘q odamlar sizga yangi chat boshlay olmaydi.
- Kontaktlaringiz va Premium foydalanuvchilar yozishda davom etadi.
- Ruxsati yo‘q odam yozmoqchi bo‘lsa, unga xato qaytadi (texnik hujjatda u PRIVACY_PREMIUM_REQUIRED deb ataladi). Xabar sizga yetib kelmaydi.

Sozlama Privacy and Security bo‘limida joylashgan, lekin bandning aniq nomi rasmiy manbada tasdiqlanmagan. Topa olmasangiz, xabarlarga oid bandlarni birma-bir ochib ko‘ring.

Premium’i yo‘q bo‘lsangiz, bu sozlama sizda chiqmaydi. Bunday holatda oxirgi faollik va telefon raqamini yopib, notanishlarga kamroq ma’lumot ko‘rsatasiz. Lekin bu ularning yozishiga to‘sqinlik qilmaydi.

Notanishlar sizni ko‘pincha username orqali topadi. Username ochiq ma’lumot va u orqali akkauntga kirib bo‘lmaydi. Batafsil: [username berish xavflimi](/blog/username-berish-xavfsizmi).

## Pullik xabarlar qanday ishlaydi va Premium shartmi?

Ha, shaxsiy akkauntda xabar uchun Stars olish uchun Premium kerak. Buni [Telegram FAQ](https://telegram.org/faq) ham, [Telegram blogi](https://telegram.org/blog/star-messages-gateway-2-0-and-more) ham yozadi.

1. Premium aynan shu akkauntda faol ekanini tekshiring.
2. Settings → Privacy and Security → Messages bo‘limini oching.
3. Xabarlar uchun Stars olishni yoqing.
4. Bir xabar uchun qancha Stars olishni belgilang.
5. Kerak bo‘lsa, istisno qo‘shing: tanlangan odamlar yoki ma’lum guruhlar a’zolari sizga to‘lovsiz yoza oladi.

Yoqilgandan keyin sizga yozmoqchi bo‘lgan har kim belgilangan miqdorda Stars to‘laydi. Yozgan odam tanishingiz bo‘lib chiqsa, Stars’ni bir bosishda qaytarasiz.

Guruhda ham shunday imkoniyat bor: guruh egasi ruxsatlar (Permissions) bo‘limida «Charge Stars for Messages»ni yoqadi.

Narxning eng kam va eng ko‘p chegarasi bu maqolada tasdiqlanmagan. Amaldagi shartlarni sozlash oynasining o‘zida ko‘ring.

## Ovozli va video xabarlarni kim yubora olishini qanday cheklayman?

[Telegram FAQ’ga](https://telegram.org/faq) ko‘ra, Premium foydalanuvchi sizga ovozli va video xabarlarni kim yubora olishini Settings → Privacy and Security’da tanlaydi.

Kimga foydali:

- notanishlardan uzun ovozli xabarlar keladiganlarga;
- ish akkauntida murojaatlarni faqat matnda qabul qilmoqchi bo‘lganlarga;
- video xabarlarni faqat yaqinlaridan olishni istaganlarga.

Qaysi variantlarni tanlash mumkinligi rasmiy iqtibosda keltirilmagan, ularni ilovaning o‘zida ko‘ring.

Bu cheklovni transkripsiya bilan adashtirmang. Transkripsiya ovozli xabarni bloklamaydi, faqat uni matn ko‘rinishida o‘qishga imkon beradi.

## Stories’ni sezdirmasdan ko‘rish mumkinmi?

Ha, buning uchun Stealth Mode bor. [Telegram Stories sahifasiga](https://telegram.org/tour/stories) ko‘ra, u faqat Premium obunachilarga ochiq. Rejim so‘nggi 5 daqiqada ochgan story’laringizdagi ko‘rishlaringizni o‘chiradi va keyingi 25 daqiqa davomida nimani ko‘rganingizni yashiradi. Yoqish uchun istalgan story’ni, hatto o‘zingiznikini ham ochasiz.

Shuni yodda tuting: story’ga reaksiya bildirsangiz yoki javob yozsangiz, ko‘rganlar ro‘yxatida baribir chiqasiz. Rejimni qayta yoqishdan oldin qancha kutish kerakligi rasmiy manbada ko‘rsatilmagan. Stories bo‘yicha Premium’ning boshqa afzalliklari haqida: [Stories’da Premium nima beradi](/blog/telegram-stories-premium).

## Telefon raqami, profil va sovg‘alarda nimani tekshirish kerak?

Bu bandlar Premium bilan bog‘liq emas, lekin maxfiylikni sozlayotganda ularni ham tekshirib chiqing.

- **Telefon raqami.** FAQ’ga ko‘ra, raqamingiz odatda faqat sizni kontaktga qo‘shgan odamlarga ko‘rinadi. Raqamingizni oldindan bilib, kontaktlariga saqlab qo‘ygan odam esa uni baribir ko‘radi. Sozlama birovning telefonidagi kontaktni o‘chira olmaydi.
- **Profil rasmi.** Bu sozlamaning yo‘li va variantlari rasmiy iqtiboslarda keltirilmagan. Privacy and Security ro‘yxatini ochib, o‘zingiz tekshiring.
- **Sovg‘alar.** Sovg‘a qabul qilish sozlamalari alohida maqolada: [sovg‘a qabul qilishni o‘chirish](/blog/telegram-sovga-qabul-qilishni-ochirish-sozlama).
- **Premium nishoni.** [Premium FAQ’ga](https://telegram.org/faq_premium) ko‘ra, nishon barcha Premium obunachilarning ismi yonida ko‘rinadi. Uni yashirish sozlamasi rasmiy manbada tilga olinmagan.

## iOS va Android’da menyu farq qiladimi?

Rasmiy manbalarda iOS va Android’ning maxfiylik sozlamalari o‘rtasida farq ko‘rsatilmagan. Rasmiy yo‘riqnomalarda ikkala platforma uchun ham bitta yo‘l yozilgan: Settings → Privacy and Security. Interfeys boshqa tilda bo‘lsa, bo‘lim va bandlar tarjima qilingan nom bilan chiqadi. Bandni nomidan topa olmasangiz, vaqtincha ilova tilini inglizchaga o‘zgartirib, shu maqoladagi nomlar bilan solishtiring.

Premium’ga oid band umuman ko‘rinmasa, obuna aynan shu akkauntda faolligini va ilova yangilanganini tekshiring. Boshqa sabablar va yechimlar: [Premium funksiyalari ishlamayapti](/blog/telegram-premium-funksiyalari-ishlamayapti).

## Qaysi sozlamalardan boshlash kerak?

Ko‘pchilikka quyidagi tartib yetadi:

1. **Oxirgi faollikni faqat kontaktlarga ochiq qoldiring.** Shunda notanishlar sizni «online» holatda ham ko‘rmaydi, o‘qilgan vaqtingiz ham ulardan yopiladi.
2. **Telefon raqamingizni kim ko‘rishini tekshiring.** Raqamingizni allaqachon saqlagan odam uni baribir ko‘rishini unutmang.
3. **Notanishlar ko‘p yozsa, yangi chatlarni cheklang.** Sizga faqat kontaktlar va Premium foydalanuvchilar yoza oladi.
4. **Spam to‘xtamasa, pullik xabarlarni yoqing.** Yaqinlaringizni istisnolarga qo‘shishni unutmang (yuqoridagi pullik xabarlar bo‘limiga qarang).
5. **Ovozli va video xabarlarni kerakli doiraga cheklang.** Ish akkauntida ayniqsa foydali.

3–5-bandlar uchun Premium kerak. Uni [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) orqali username bilan so‘mda olish mumkin. Qanday ishlashi haqida: [username orqali Premium ulash](/blog/username-orqali-premium-ulash). Narx va to‘lov usullarini xariddan oldin botda tekshiring.

## Ko‘p so‘raladigan savollar

### Oxirgi faollikni yashirsam, Premium egalari uni baribir ko‘radimi?

Ko‘rmaydi. Telegram blogiga ko‘ra, yashirilgan vaqt barcha foydalanuvchilardan, jumladan Premium obunachilardan ham yopiq qoladi.

### Premium bilan vaqtini yashirgan odamning oxirgi faolligini ko‘rsa bo‘ladimi?

Yo‘q. Premium sizga faqat bitta qulaylik beradi: o‘z vaqtingiz yopiq bo‘lsa ham, vaqtini sizga ochiq qoldirganlarnikini ko‘rasiz. Birov yopgan ma’lumotni Premium ochmaydi.

### Shaxsiy chatda o‘qilgan vaqt qancha saqlanadi?

Telegram ma’lumotiga ko‘ra, 7 kun. Shundan keyin bu ma’lumot o‘chiriladi.

### Premiumsiz notanishlarning yozishini cheklasa bo‘ladimi?

Yangi chatlarni cheklash sozlamasini Telegram hujjatiga ko‘ra faqat Premium foydalanuvchi yoqadi. Premiumsiz akkauntda oxirgi faollik va raqamni yopib, notanishlarga kamroq ma’lumot ko‘rsatasiz, lekin bu yozishni to‘xtatmaydi.

### Pullik xabar yoqilgan bo‘lsa, do‘stlarim ham Stars to‘laydimi?

Ularni istisnolarga qo‘shmasangiz, ha. Istisno uchun alohida odamlarni yoki ma’lum guruhlar a’zolarini tanlash mumkin. Adashib to‘lagan tanishingizga Stars’ni bir bosishda qaytarasiz.

### Stealth Mode yoqilgan bo‘lsa, story’ga reaksiya qo‘ysam ko‘rinamanmi?

Ha. Story’ga reaksiya bildirsangiz yoki javob yozsangiz, ko‘rganlar ro‘yxatida chiqasiz.

### Telefon raqamimni yashirsam ham, kimdir uni ko‘ra oladimi?

Ha, agar u raqamingizni oldindan bilib, kontaktlariga saqlab qo‘ygan bo‘lsa. Bu sozlama raqamni faqat uni bilmaydiganlardan yopadi.

### Sozlamalar iPhone va Android’da har xil joydami?

Rasmiy manbalarda farq ko‘rsatilmagan, ikkalasida ham Settings → Privacy and Security’dan boshlaysiz. Band nomlari interfeys tiliga qarab o‘zgarishi mumkin.`,
    ru: `## Какие настройки приватности доступны всем, а какие только с Premium?

Время последнего визита и время прочтения в личных чатах может скрыть любой пользователь. Номер телефона по умолчанию видят только те, кто сохранил вас в контактах. Только с Premium работают такие настройки:

- ограничение новых чатов;
- платные сообщения;
- выбор, кто может присылать вам голосовые и видеосообщения;
- тайный просмотр Stories.

Есть ещё одно отличие. С Premium вы скрываете своё время, но продолжаете видеть время тех, кто оставил его для вас открытым.

| Настройка | Без Premium | С Premium | Где искать |
|---|---|---|---|
| Последний визит | Можно скрыть, но вы тоже не увидите чужое время | Скрываете своё и видите время тех, кто его открыл | Settings → Privacy and Security |
| Время прочтения (личный чат) | Можно скрыть, правило работает взаимно | Как с последним визитом | Точное место переключателя официально не указано |
| Ограничение новых чатов | Недоступно | Можно включить | В Privacy and Security, точный пункт не подтверждён |
| Платные сообщения | Недоступно | Можно включить | Settings → Privacy and Security → Messages |
| Голосовые и видеосообщения | В официальном FAQ упоминается только для Premium | Выбираете, кто может их присылать | Settings → Privacy and Security |
| Тайный просмотр Stories | Недоступно | Stealth Mode | В окне открытой истории |
| Номер телефона | По умолчанию виден только контактам | В официальных источниках разница не указана | Проверьте в Privacy and Security |

Здесь речь только о настройках приватности. Остальные возможности Premium собраны в [полном списке](/blog/telegram-premium-imkoniyatlari).

> Правила взяты с официальных страниц Telegram. В зависимости от версии приложения и языка интерфейса названия пунктов могут немного отличаться.

## Как скрыть время последнего визита (last seen)?

Согласно [Telegram FAQ](https://telegram.org/faq), кто видит время вашего последнего визита, выбирается в настройках Privacy and Security.

1. Откройте в Telegram раздел Settings («Настройки»).
2. Перейдите в Privacy and Security.
3. Выберите пункт о последнем визите и статусе «в сети». В зависимости от языка интерфейса он называется по-английски или переведён.
4. Укажите, кто может видеть ваше время. При необходимости добавьте исключения для отдельных людей.

Что изменится после этого:

- **Статус «в сети» тоже скроется.** Видеть вас «онлайн» будут только те, кому открыт ваш последний визит.
- **Правило работает взаимно.** Если вы скрыли своё время от человека, то по умолчанию и сами не видите его последний визит.
- **Premium снимает это ограничение.** Как сказано в [блоге Telegram](https://telegram.org/blog/new-saved-messages-and-9-more), пользователь Premium может скрыть своё время и при этом видеть время тех, кто его не скрывает.
- **Чужое скрытое время Premium не открывает.** Если человек скрыл своё время, оно закрыто для всех, в том числе для подписчиков Premium.

Пример. У вас Premium, и вы скрыли своё время от всех. Коллега оставил своё время открытым для вас, поэтому вы его видите. Сосед своё время скрыл, и его визиты вам не видны, даже несмотря на Premium.

## Можно ли скрыть время прочтения в личном чате?

Да. Время прочтения показывает, когда собеседник прочитал ваше сообщение. По данным официального блога, в личных чатах оно видно 7 дней, после чего удаляется. В FAQ сказано, что такой срок нужен для защиты приватности.

Время прочтения связано с последним визитом: если вы скрыли от человека последний визит, ваше время прочтения тоже от него скрыто. То есть шаги из предыдущего раздела влияют и на время прочтения.

С Premium разница та же, что и с последним визитом:

- **Без Premium:** если вы скрыли своё время прочтения, то по умолчанию не видите и время собеседника.
- **С Premium:** скрываете своё и видите время тех, кто его не скрывает.
- **В обоих случаях:** если человек скрыл своё время прочтения, его не увидит даже пользователь Premium.

В [технической документации](https://core.telegram.org/api/privacy) скрытие времени прочтения описано как отдельное поле в общих настройках приватности. Точное название и расположение переключателя в приложении официальные источники не приводят. Ищите его в Privacy and Security, внутри настройки последнего визита.

Эти правила касаются личных чатов. Как работают отметки о прочтении в группах и каналах, мы здесь не проверяли.

## Что включить, чтобы мне не писали незнакомцы?

Для этого есть настройка ограничения новых чатов. Согласно [технической документации](https://core.telegram.org/api/privacy), включить её может только пользователь Premium.

Что происходит после включения:

- Люди, которых нет в ваших контактах и у которых нет Premium, не могут начать с вами новый чат.
- Ваши контакты и пользователи Premium по-прежнему могут писать.
- Тот, у кого нет права писать, получит ошибку (в документации она называется PRIVACY_PREMIUM_REQUIRED). Сообщение до вас не дойдёт.

Настройка находится в разделе Privacy and Security, но точное название пункта официально не подтверждено. Если не можете её найти, по очереди откройте пункты, связанные с сообщениями.

Без Premium этой настройки у вас не будет. В таком случае закройте последний визит и номер телефона: незнакомцы увидят о вас меньше. Но писать вам это им не помешает.

Чаще всего незнакомцы находят человека по username. Username — открытая информация, и по нему нельзя войти в аккаунт. Подробнее: [опасно ли сообщать username](/blog/username-berish-xavfsizmi).

## Как работают платные сообщения и обязателен ли Premium?

Да, чтобы получать Stars за сообщения в личном аккаунте, нужен Premium. Об этом пишут и [Telegram FAQ](https://telegram.org/faq), и [блог Telegram](https://telegram.org/blog/star-messages-gateway-2-0-and-more).

1. Убедитесь, что Premium активен именно на этом аккаунте.
2. Откройте Settings → Privacy and Security → Messages.
3. Включите оплату сообщений в Stars.
4. Задайте, сколько Stars нужно заплатить за одно сообщение.
5. При необходимости добавьте исключения: выбранные люди или участники определённых групп смогут писать вам без оплаты.

После включения каждый, кто захочет вам написать, заплатит указанное количество Stars. Если написал знакомый, Stars можно вернуть одним нажатием.

Такая возможность есть и в группах: владелец включает «Charge Stars for Messages» в разделе разрешений (Permissions).

Минимальная и максимальная цена в этой статье не подтверждены. Актуальные условия смотрите прямо в окне настройки.

## Как ограничить, кто присылает мне голосовые и видеосообщения?

Согласно [Telegram FAQ](https://telegram.org/faq), пользователь Premium выбирает, кто может присылать ему голосовые и видеосообщения, в Settings → Privacy and Security.

Кому это пригодится:

- тем, кому приходят длинные голосовые от незнакомцев;
- тем, кто в рабочем аккаунте хочет принимать обращения только текстом;
- тем, кто хочет получать видеосообщения только от близких.

Какие варианты доступны, в официальной цитате не указано — посмотрите их в самом приложении.

Не путайте это ограничение с расшифровкой. Расшифровка не блокирует голосовые, а лишь позволяет прочитать их как текст.

## Можно ли смотреть Stories незаметно?

Да, для этого есть Stealth Mode. Как указано на [странице Telegram Stories](https://telegram.org/tour/stories), он доступен только подписчикам Premium. Режим удаляет ваши просмотры историй, открытых за последние 5 минут, и скрывает, что вы смотрите, в течение следующих 25 минут. Чтобы его включить, откройте любую историю, даже свою.

Учтите: если вы поставите реакцию или ответите на историю, то всё равно появитесь в списке просмотревших. Сколько ждать перед повторным включением режима, в официальных источниках не сказано. О других преимуществах Premium для историй: [что Premium даёт в Stories](/blog/telegram-stories-premium).

## Что проверить в настройках номера, профиля и подарков?

Эти пункты с Premium не связаны, но их стоит проверить, пока настраиваете приватность.

- **Номер телефона.** По данным FAQ, ваш номер по умолчанию виден только тем, кого вы добавили в контакты. Если человек уже знает ваш номер и сохранил его у себя, он увидит его в любом случае. Настройка не может удалить контакт из чужого телефона.
- **Фото профиля.** Путь к этой настройке и её варианты в официальных цитатах не приводятся. Откройте список Privacy and Security и проверьте сами.
- **Подарки.** Настройкам получения подарков посвящена отдельная статья: [как отключить получение подарков](/blog/telegram-sovga-qabul-qilishni-ochirish-sozlama).
- **Значок Premium.** Согласно [Premium FAQ](https://telegram.org/faq_premium), значок виден рядом с именем у всех подписчиков Premium. Настройка, позволяющая его скрыть, в официальных источниках не упоминается.

## Отличается ли меню на iOS и Android?

В официальных источниках различий в настройках приватности между iOS и Android не указано. В официальных инструкциях для обеих платформ дан один путь: Settings → Privacy and Security. Если интерфейс на другом языке, раздел и пункты будут называться в переводе. Если не находите пункт по названию, временно переключите язык приложения на английский и сверьтесь с названиями из этой статьи.

Если пункта, связанного с Premium, нет вовсе, проверьте, что подписка активна именно на этом аккаунте и приложение обновлено. Другие причины и решения: [функции Premium не работают](/blog/telegram-premium-funksiyalari-ishlamayapti).

## С каких настроек начать?

Большинству хватит такого порядка:

1. **Откройте последний визит только для контактов.** Тогда незнакомцы не увидят вас «в сети», и время прочтения тоже будет от них скрыто.
2. **Проверьте, кто видит ваш номер телефона.** Помните: тот, кто уже сохранил ваш номер, увидит его в любом случае.
3. **Если незнакомцы пишут часто, ограничьте новые чаты.** Писать вам смогут только контакты и пользователи Premium.
4. **Если спам не прекращается, включите платные сообщения.** Не забудьте добавить близких в исключения (см. раздел о платных сообщениях выше).
5. **Ограничьте голосовые и видеосообщения нужным кругом.** Особенно полезно для рабочего аккаунта.

Для пунктов 3–5 нужен Premium. Его можно оформить в сумах по username через [@premiumtg_uzbot](https://t.me/premiumtg_uzbot). Как это работает: [подключение Premium по username](/blog/username-orqali-premium-ulash). Цены и способы оплаты проверьте в боте перед покупкой.

## Часто задаваемые вопросы

### Если я скрою последний визит, пользователи Premium всё равно его увидят?

Нет. По данным блога Telegram, скрытое время закрыто для всех пользователей, включая подписчиков Premium.

### Можно ли с Premium увидеть последний визит человека, который его скрыл?

Нет. Premium даёт только одно удобство: ваше время закрыто, но вы видите время тех, кто открыл его для вас. Информацию, которую кто-то скрыл, Premium не раскрывает.

### Сколько хранится время прочтения в личном чате?

По данным Telegram, 7 дней. После этого эта информация удаляется.

### Можно ли без Premium запретить незнакомцам писать мне?

Согласно документации Telegram, ограничение новых чатов включает только пользователь Premium. Без Premium можно закрыть последний визит и номер, чтобы незнакомцы видели о вас меньше, но писать им это не помешает.

### Если включены платные сообщения, друзья тоже будут платить Stars?

Да, если не добавить их в исключения. В исключения можно внести отдельных людей или участников определённых групп. Знакомому, который заплатил по ошибке, Stars возвращаются одним нажатием.

### Если включён Stealth Mode и я поставлю реакцию на историю, меня увидят?

Да. Если вы поставите реакцию или ответите на историю, то появитесь в списке просмотревших.

### Если я скрою номер телефона, его кто-нибудь сможет увидеть?

Да, если человек уже знал ваш номер и сохранил его в контактах. Настройка скрывает номер только от тех, кто его не знает.

### Настройки на iPhone и Android находятся в разных местах?

В официальных источниках различий не указано: на обеих платформах начинайте с Settings → Privacy and Security. Названия пунктов могут меняться в зависимости от языка интерфейса.`,
  },
};
