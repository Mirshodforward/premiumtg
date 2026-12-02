// Avtoblogyoz yasagan maqola (2026-12-02). Niyat: Rossiya, Qozog‘iston, Koreya yoki Yevropada ishlayotgan yoki o‘qiyotgan o‘zbekistonlik chet el raqamli akkauntiga Premium olish yo‘lini «Rossiyada telegram premium qanday olinadi», «chet el raqami bilan premium», «Koreyada premium» kabi so‘zlar bilan qidiradi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/faq_premium
//   https://telegram.org/blog/custom-emoji
//   https://telegram.org/blog/posts-in-stories-and-more
//   https://core.telegram.org/api/premium
//   https://fragment.com/premium
import type { BlogPost } from "@/lib/blog/types";
import { PREMIUM_PLANS, formatSom } from "@/lib/site";

const narx = (oy: number) => formatSom(PREMIUM_PLANS.find((p) => p.months === oy)?.price ?? 0);

export const post: BlogPost = {
  slug: "chet-elda-telegram-premium-olish",
  date: "2026-12-02",
  reviewed: "2026-12-02",
  category: "amaliy",
  priority: 0.7,
  title: { uz: "Chet elda Telegram Premium qanday olinadi: Rossiya, Koreya va Yevropada", ru: "Как купить Telegram Premium за границей: Россия, Корея и Европа" },
  excerpt: { uz: `Ha, chet el raqamli akkauntga ham Premium olsa bo‘ladi: obuna raqamga emas, akkauntga bog‘lanadi. Sovg‘a qilingan obuna global tarif bilan istalgan mamlakatga boradi, buning uchun username yetarli.`, ru: `Да, Premium можно оформить и на аккаунт с иностранным номером: подписка привязана к аккаунту, а не к номеру. Подарок по глобальному тарифу доходит в любую страну, нужен лишь username.` },
  keywords: ["chet elda telegram premium olish","rossiyada telegram premium qanday olinadi","chet el raqami bilan telegram premium","koreyada telegram premium","qozog‘istonda telegram premium","yevropada telegram premium sotib olish","telegram premium sovg‘a chet elga","как купить telegram premium в россии","telegram premium за границей","telegram premium подарить в другую страну","telegram premium в корее","telegram premium иностранный номер"],
  related: ["username-orqali-premium-ulash","app-store-google-play-premium-qimmat","telegram-premium-iphone-android-narxi","telegram-premium-kompyuterda-ishlaydimi"],
  sources: [{"url":"https://telegram.org/faq_premium","title":"Telegram Premium FAQ"},{"url":"https://telegram.org/blog/custom-emoji","title":"Telegram Emoji Platform, Gifting Telegram Premium, and More"},{"url":"https://telegram.org/blog/posts-in-stories-and-more","title":"Channel Appearance, Posts in Stories and More"},{"url":"https://core.telegram.org/api/premium","title":"Telegram Premium (API)"},{"url":"https://fragment.com/premium","title":"Fragment – Premium"}],
  content: {
    uz: `## Chet el raqamli akkauntga Premium ulasa bo‘ladimi?

Ha. [Telegram Premium FAQ](https://telegram.org/faq_premium)ga ko‘ra, obuna telefon raqamingizga emas, Telegram akkauntingizga bog‘lanadi. Akkauntingiz Rossiya, Qozog‘iston, Koreya yoki biror Yevropa davlati raqamiga ochilgan bo‘lsa ham, bu Premium uchun to‘siq emas.

FAQ’da sovg‘a qilingan obunalar haqida ham alohida gap bor: ular global tarif bilan hisoblanadi. Shu sabab ularni istalgan mamlakatdagi foydalanuvchiga yuborish va istalgan mamlakatdan olish mumkin. Ya’ni Seulda o‘qiyotgan talabaga Toshkentdagi akasi, Moskvada ishlayotgan yigitga esa Samarqanddagi onasi Premium sovg‘a qila oladi.

Bitta istisno bor: har bir akkauntga alohida obuna kerak. Ko‘pchilik xorijga borgach ikkinchi akkaunt ochadi: biri O‘zbekiston raqamida, biri mahalliy raqamda. Premium faqat qaysi akkauntga ulangan bo‘lsa, o‘shanda ishlaydi, ikkinchisiga o‘tmaydi. Shuning uchun username yuborishdan oldin obuna aynan qaysi akkauntga kerakligini aniqlab oling.

Obuna akkauntga bog‘langani uchun u telefon, kompyuter va planshetda birdek ishlaydi. Bu haqda alohida yozganmiz: [Premium bir nechta qurilmada ishlaydimi](/blog/telegram-premium-kompyuterda-ishlaydimi).

## Xorijda Premium olishning qanday yo‘llari bor?

Rasmiy FAQ obuna bo‘lishning uchta yo‘lini ko‘rsatadi: App Store, Google Play (Telegram Settings > Telegram Premium) va @PremiumBot. Bundan tashqari sovg‘a yo‘li ham bor: Premium’ni sizga do‘stingiz bot orqali yoki sozlamalardagi Gift Premium bo‘limidan yuborishi mumkin ([Telegram blogi](https://telegram.org/blog/custom-emoji)).

| Yo‘l | Kim to‘laydi | Valyutani nima belgilaydi | Keyingi to‘lovlar | Nima kerak |
|---|---|---|---|---|
| App Store yoki Google Play | Siz, do‘kon akkauntingiz orqali | Apple yoki Google akkauntingiz | Bor, obuna bekor qilinmaguncha | Do‘konda ishlaydigan to‘lov vositasi |
| @PremiumBot | Siz | Birinchi to‘lovda raqamingizning mamlakat kodi, keyin to‘lov vositangiz mamlakati | Bor, obuna bekor qilinmaguncha | Telegram’ning to‘lov provayderlari qabul qiladigan to‘lov vositasi |
| Username orqali sovg‘a | Siz yoki boshqa odam | Global tarif | Yo‘q, oldindan to‘langan 3, 6 yoki 12 oy | Oluvchining username’i |
| Fragment | Siz yoki do‘stingiz | Bu maqolada tekshirilmagan | Bu maqolada tekshirilmagan | Kriptohamyon |

[Fragment](https://fragment.com/premium) kriptohamyon orqali o‘zingizga yoki do‘stlaringizga Premium olishni taklif qiladi. Bu yo‘lning muddatlari va to‘lov tafsilotlari bu maqolada tasdiqlanmagan, shuning uchun uni faqat tilga olamiz.

Do‘kon narxi nega ko‘pincha yuqoriroq chiqishini alohida tushuntirganmiz: [App Store va Google Play orqali Premium nega qimmat](/blog/app-store-google-play-premium-qimmat).

## Rossiya, Qozog‘iston, Koreya yoki Yevropada narx va to‘lov nimaga bog‘liq?

Telegram narxni iloji boricha bir xil saqlashga harakat qiladi. Lekin FAQ’da ochiq yozilgan: do‘kon yoki uchinchi tomon yig‘imlari, mahalliy soliqlar va boshqa to‘lovlar sabab narx farq qilishi mumkin.

Hisob qaysi valyutada chiqishini uchta qoida belgilaydi:

- **Do‘kon orqali.** Valyutani Apple yoki Google akkauntingiz belgilaydi, siz yashayotgan shahar emas. Toshkentda ochilgan do‘kon akkaunti bilan Seulda to‘lasangiz ham, valyuta akkauntga qarab tanlanadi.
- **@PremiumBot orqali.** Birinchi to‘lov valyutasi Telegram akkauntidagi raqamning mamlakat kodiga qarab belgilanadi. Keyingi to‘lovlarda esa to‘lov vositangiz qaysi mamlakatniki ekaniga qaraladi. Masalan, Rossiya raqamli akkauntda birinchi to‘lov valyutasi shu raqamning mamlakat kodiga qarab tanlanadi.
- **Sovg‘a orqali.** Global tarif amal qiladi, obuna oluvchining mamlakatiga bog‘lanmaydi.

Mamlakatlar bo‘yicha narxlarni keltirmaymiz: ular do‘kon, soliq va yig‘imlarga qarab o‘zgaradi. Joriy narxni ilova ichidagi to‘lov oynasida ko‘rasiz. iPhone va Android o‘rtasidagi farq haqida: [iPhone va Android’da Premium narxi farq qiladimi](/blog/telegram-premium-iphone-android-narxi).

## Ba’zi mamlakatlarda Premium umuman sotib olinmaydimi?

Bo‘lishi mumkin. FAQ ikki sababni aytadi:

- mahalliy qonun va qoidalar Premium’dan foydalanishga to‘sqinlik qilishi mumkin;
- Telegram ishlaydigan to‘lov provayderlari mamlakatingizni qo‘llab-quvvatlamasligi mumkin.

Telegram to‘lov usullarini to‘lov provayderlari va ilova do‘konlari bilan hamkorlikda taklif qiladi. Shuning uchun ilovada ko‘rinadigan to‘lov imkoniyatlari mamlakatga qarab farq qilishi mumkin. [API hujjatida](https://core.telegram.org/api/premium) premium_purchase_blocked degan belgi ham bor: u yoqilgan bo‘lsa, foydalanuvchi Premium sotib ololmaydi.

> Cheklangan mamlakatlar ro‘yxati rasmiy manbada ko‘rsatilmagan. Rossiya, Qozog‘iston, Koreya yoki Yevropa davlatlari bo‘yicha alohida cheklov ham, alohida ruxsat ham rasman e’lon qilinmagan.

Sovg‘ani global tarif bilan istalgan mamlakatga yuborish mumkin. Lekin bu har qanday mahalliy cheklovni chetlab o‘tadi degani emas, buni va’da qilmaymiz.

## Username orqali sovg‘a: O‘zbekistondagi yaqiningiz qanday to‘laydi?

Premiumtg orqali olganda xorijiy karta kerak emas: to‘lov so‘mda, Click, Payme, Paynet yoki Uzum Bank orqali qilinadi. Bu to‘lov ilovalari siz turgan mamlakatdan ishlashi bu maqolada tasdiqlanmagan. Eng sodda yo‘l — to‘lovni O‘zbekistondagi yaqiningiz qiladi, unga faqat username’ingiz kerak.

1. Telegram sozlamalarida username’ingizni tekshiring. Username bo‘lmasa, avval uni o‘rnating.
2. Username’ni yaqiningizga qo‘lda termay, nusxalab yuboring. Ikkita akkauntingiz bo‘lsa, Premium kerak bo‘lgan akkauntning username’ini yuboring.
3. Yaqiningiz [@premiumtg_uzbot](https://t.me/premiumtg_uzbot)ni ochadi va paket tanlaydi: 3 oy — ${narx(3)}, 6 oy — ${narx(6)}, 12 oy — ${narx(12)}.
4. Qabul qiluvchi sifatida sizning username’ingizni kiritadi.
5. Botdagi mavjud to‘lov usuli bilan to‘laydi va chekni saqlab qo‘yadi.
6. To‘lovdan keyin obuna 10 soniyada avtomatik faollashadi.

Bu jarayonda login kodi, parol yoki akkauntga kirish so‘ralmaydi. Narx va mavjud to‘lov usullarini xariddan oldin botda tekshiring. [Telegram blogiga](https://telegram.org/blog/custom-emoji) ko‘ra, sovg‘a qilingan obuna chatda maxsus xabar bo‘lib keladi.

Qadamlar batafsil: [username orqali Premium ulash](/blog/username-orqali-premium-ulash). Har bir to‘lov tizimi bo‘yicha tafsilot: [O‘zbekistonda Premium uchun to‘lov usullari](/blog/telegram-premium-ozbekistonda-tolov-usullari).

## Premium allaqachon bor bo‘lsa yoki bir nechta odamga kerak bo‘lsa-chi?

- **Oluvchida Premium allaqachon bor.** [Telegram blogiga](https://telegram.org/blog/posts-in-stories-and-more) ko‘ra, u sovg‘ani keyinroq faollashtirish uchun saqlab qo‘yishi yoki do‘stiga yuborishi mumkin.
- **Bir nechta odamga kerak.** Sozlamalardagi Gift Premium bo‘limida bir bosishda 10 tagacha foydalanuvchini tanlab, Premium sovg‘a qilish mumkin. Bu bir yotoqxonada yashaydigan talabalar yoki bir brigadadagi ishchilar uchun qulay.
- **Stars bilan to‘lash.** [API hujjatiga](https://core.telegram.org/api/premium) ko‘ra, Premium obunasini Telegram Stars bilan to‘lab ham sovg‘a qilish mumkin.
- **Sovg‘a narxi.** Telegram sovg‘a variantlarini asosiy narxga nisbatan chegirma bilan taklif qiladi. Lekin qaysi yo‘l siz uchun arzonroq chiqishi do‘kon va mintaqaga bog‘liq, shuning uchun umumiy taqqoslash bermaymiz.

## Xorijda Premium olayotganda firibgarlardan qanday ehtiyot bo‘lish kerak?

Quyidagi maslahatlar rasmiy Telegram iqtibosiga emas, amaliy tajribaga tayanadi:

- **Sovg‘a uchun faqat username kerak.** Login kodi, SMS, ikki bosqichli parol yoki akkauntga kirishni so‘ragan sotuvchidan darhol voz keching. Kodingizni olgan odam akkauntingizni egallab olishi mumkin.
- **«Soxta Premium» degan narsa yo‘q.** Premium statusini faqat Telegram beradi. Xavf mahsulotda emas, sotuvchida: u pulni olib, obunani yubormasligi mumkin.
- **Juda arzon takliflarga ehtiyot bo‘ling.** Xorijdagi vatandoshlar guruhlarida «bizda arzonroq» degan e’lonlar uchraydi. Narx bozordagidan keskin past bo‘lsa, sababini o‘ylab ko‘ring: [nega ba’zi joylarda Premium juda arzon](/blog/telegram-premium-juda-arzon-nega).
- **Notanish odamning shaxsiy kartasiga pul o‘tkazmang.** To‘lov bot ichida, to‘lov tizimi orqali o‘tsin.
- **Chekni saqlang.** Obuna kelmasa, [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport)ga username’ingizni va to‘lov vaqtini yozing.

## Do‘kon obunasida avtomatik yangilanishni qanday o‘chirasiz?

FAQ’ga ko‘ra, obuna qaysi provayder orqali olingan bo‘lsa, o‘sha orqali bekor qilinadi. Telegram ilovasini telefondan o‘chirib tashlash obunani bekor qilmaydi.

Do‘konlardagi aniq menyu nomlari rasmiy manbada ko‘rsatilmagan, shuning uchun qadamlarni umumiy tarzda beramiz:

1. Obunani qayerdan olganingizni eslang: App Store, Google Play yoki @PremiumBot.
2. Do‘kon orqali olgan bo‘lsangiz, Apple yoki Google akkauntingizdagi obunalar ro‘yxatini oching.
3. Ro‘yxatdan Telegram Premium’ni topib, bekor qilishni tanlang va ekrandagi ko‘rsatmaga qarab tasdiqlang.
4. @PremiumBot orqali olgan bo‘lsangiz, bekor qilish ham shu bot orqali qilinadi.

Bekor qilinganda Premium uchun keyingi barcha to‘lovlar ham bekor bo‘ladi. Obuna joriy to‘lov davri oxirigacha ishlaydi. Undan keyin barcha bepul funksiyalar obunadan oldingidek qoladi.

Do‘kon obunasini o‘chirgach, sovg‘a yo‘liga o‘tish mumkin. Sovg‘a qilingan obuna oldindan to‘langan bo‘ladi, ya’ni u kartangizdan o‘z-o‘zidan pul yechib yangilanmaydi. Muddat tugaganda yangi paketni xuddi shu tartibda olasiz.

## Ko‘p so‘raladigan savollar

### Rossiya raqamli Telegram akkauntimga O‘zbekistondan Premium sovg‘a qilsa bo‘ladimi?

Ha. Telegram FAQ’ga ko‘ra, sovg‘a qilingan obuna global tarif bilan hisoblanadi va istalgan mamlakatdagi foydalanuvchiga yuboriladi. Yuboruvchiga sizning username’ingiz yetadi.

### Koreyada yashayman, Premium’ni so‘mda to‘lab olsam bo‘ladimi?

Ha, Premiumtg botida to‘lov so‘mda qilinadi va xorijiy karta kerak emas. Agar to‘lov ilovasi siz turgan joydan ishlamasa, O‘zbekistondagi yaqiningiz username’ingizni kiritib to‘lashi mumkin.

### Xorijga ko‘chib, raqamni almashtirsam Premium yo‘qoladimi?

Obuna raqamga emas, akkauntga bog‘langan. Mavjud akkauntda raqamni almashtirsangiz, akkaunt o‘zgarmaydi. Yangi raqamga yangi akkaunt ochsangiz, unga alohida obuna kerak bo‘ladi.

### Ikkita akkauntim bor: O‘zbekiston va chet el raqamli. Bitta Premium ikkalasida ishlaydimi?

Yo‘q. Telegram qoidasiga ko‘ra har bir akkauntga o‘z obunasi kerak. Premium qaysi username’ga yuborilgan bo‘lsa, faqat o‘sha akkauntda ishlaydi.

### Nega Telegram ilovasida Premium tugmasi menga ishlamayapti?

FAQ ikki sababni aytadi: mahalliy qonunlar Premium’ga to‘sqinlik qilishi yoki Telegram ishlaydigan to‘lov provayderlari mamlakatingizni qo‘llab-quvvatlamasligi mumkin. Cheklangan mamlakatlar ro‘yxati rasman e’lon qilinmagan.

### Do‘kondan olingan obuna bor, sovg‘a kelsa nima bo‘ladi?

Telegram blogiga ko‘ra, Premium’i bor foydalanuvchi sovg‘ani keyinroq faollashtirish uchun saqlab qo‘yishi yoki do‘stiga yuborishi mumkin. Sovg‘a do‘kon obunasini o‘z-o‘zidan bekor qilishi rasmiy manbada ko‘rsatilmagan. Keyingi to‘lovlarni to‘xtatish uchun obunani olgan joyingiz orqali bekor qiling.

### Xorijdan Click yoki Payme bilan to‘lay olamanmi?

Bu ilovalar xorijdan ishlashini tasdiqlay olmaymiz, buni o‘zingiz yoki botda tekshiring. Sodda yo‘l: to‘lovni O‘zbekistondagi yaqiningiz qiladi, buning uchun unga username’ingiz yetadi.`,
    ru: `## Можно ли подключить Premium к аккаунту с иностранным номером?

Да. Согласно [FAQ по Telegram Premium](https://telegram.org/faq_premium), подписка привязана не к номеру телефона, а к аккаунту Telegram. Аккаунт может быть зарегистрирован на номер из России, Казахстана, Кореи или одной из стран Европы — для Premium это не препятствие.

О подарочных подписках в FAQ сказано отдельно: они считаются по глобальному тарифу. Поэтому их можно отправлять пользователям в любой стране и получать из любой страны. Например, студенту в Сеуле может подарить Premium брат из Ташкента, а парню, который работает в Москве, — мама из Самарканда.

Но есть исключение: каждому аккаунту нужна своя подписка. После переезда многие заводят второй аккаунт: один остаётся на узбекском номере, другой регистрируют на местный. Premium работает только на том аккаунте, к которому подключён, и на второй не переходит. Поэтому до того как отправлять username, решите, на каком аккаунте нужна подписка.

Раз подписка привязана к аккаунту, она одинаково работает на телефоне, компьютере и планшете. Об этом мы писали отдельно: [работает ли Premium на нескольких устройствах](/blog/telegram-premium-kompyuterda-ishlaydimi).

## Какими способами можно оформить Premium за границей?

Официальный FAQ называет три способа оформить подписку: App Store, Google Play (Telegram Settings > Telegram Premium) и @PremiumBot. Есть и четвёртый — подарок: друг может отправить вам Premium через бота или из раздела Gift Premium в настройках ([блог Telegram](https://telegram.org/blog/custom-emoji)).

| Способ | Кто платит | От чего зависит валюта | Последующие списания | Что нужно |
|---|---|---|---|---|
| App Store или Google Play | Вы, через аккаунт магазина | От вашего аккаунта Apple или Google | Есть, пока подписка не отменена | Платёжное средство, которое принимает магазин |
| @PremiumBot | Вы | Первый платёж — от кода страны вашего номера, следующие — от страны платёжного средства | Есть, пока подписка не отменена | Платёжное средство, которое принимают платёжные провайдеры Telegram |
| Подарок по username | Вы или другой человек | Глобальный тариф | Нет, это предоплата за 3, 6 или 12 месяцев | Username получателя |
| Fragment | Вы или ваш друг | В этой статье не проверялось | В этой статье не проверялось | Криптокошелёк |

[Fragment](https://fragment.com/premium) предлагает оформить Premium для себя или для друзей через криптокошелёк. Сроки и детали оплаты в этом случае в статье не подтверждены, поэтому мы только упоминаем этот способ.

Почему цена в магазинах приложений часто выходит выше, разобрали отдельно: [почему Premium через App Store и Google Play дороже](/blog/app-store-google-play-premium-qimmat).

## От чего зависят цена и оплата в России, Казахстане, Корее или Европе?

Telegram старается держать цену максимально одинаковой. Но в FAQ прямо сказано: она может отличаться из-за сборов магазина или третьих сторон, местных налогов и других платежей.

В какой валюте выставят счёт, определяют три правила:

- **Через магазин.** Валюта зависит от вашего аккаунта Apple или Google, а не от города, где вы живёте. Если аккаунт магазина заводили в Ташкенте, то и в Сеуле валюта будет выбрана по аккаунту.
- **Через @PremiumBot.** Валюта первого платежа зависит от кода страны номера, привязанного к аккаунту Telegram. Для следующих платежей учитывается, из какой страны ваше платёжное средство. Например, на аккаунте с российским номером валюта первого платежа будет выбрана по коду страны этого номера.
- **Подарок.** Действует глобальный тариф, подписка не зависит от страны получателя.

Цены по странам мы не приводим: они меняются в зависимости от магазина, налогов и сборов. Актуальную цену вы увидите в окне оплаты в приложении. О разнице между iPhone и Android: [отличается ли цена Premium на iPhone и Android](/blog/telegram-premium-iphone-android-narxi).

## Бывает ли, что в некоторых странах Premium купить нельзя?

Бывает. FAQ называет две причины:

- местные законы и правила могут мешать доступу к Premium;
- платёжные провайдеры, с которыми работает Telegram, могут не поддерживать вашу страну.

Способы оплаты Telegram предоставляет вместе с платёжными провайдерами и магазинами приложений. Поэтому набор вариантов в приложении может отличаться от страны к стране. В [документации API](https://core.telegram.org/api/premium) есть и флаг premium_purchase_blocked: если он включён, пользователь не может купить Premium.

> Список стран с ограничениями в официальных источниках не приводится. Ни отдельных ограничений, ни отдельных разрешений для России, Казахстана, Кореи или стран Европы официально не объявлялось.

Подарок по глобальному тарифу можно отправить в любую страну. Но это не значит, что он обходит любые местные ограничения, — такого мы не обещаем.

## Подарок по username: как оплатить из Узбекистана?

При покупке через Premiumtg иностранная карта не нужна: оплата идёт в сумах через Click, Payme, Paynet или Uzum Bank. Работают ли эти платёжные приложения в стране, где вы сейчас находитесь, в статье не подтверждено. Самый простой вариант — оплачивает близкий человек в Узбекистане, ему нужен только ваш username.

1. Проверьте свой username в настройках Telegram. Если его нет, сначала задайте.
2. Не набирайте username вручную, а скопируйте и отправьте близкому. Если аккаунтов два, отправьте username того, на котором нужен Premium.
3. Близкий открывает [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) и выбирает тариф: 3 месяца — ${narx(3)}, 6 месяцев — ${narx(6)}, 12 месяцев — ${narx(12)}.
4. В качестве получателя указывает ваш username.
5. Оплачивает доступным в боте способом и сохраняет чек.
6. После оплаты подписка активируется автоматически за 10 секунд.

Код входа, пароль или доступ к аккаунту при этом не запрашиваются. Цену и доступные способы оплаты проверьте в боте перед покупкой. Как пишет [блог Telegram](https://telegram.org/blog/custom-emoji), подаренная подписка приходит в чат специальным сообщением.

Пошаговая инструкция: [как подключить Premium по username](/blog/username-orqali-premium-ulash). Подробно о каждой платёжной системе: [способы оплаты Premium в Узбекистане](/blog/telegram-premium-ozbekistonda-tolov-usullari).

## Что если Premium уже есть или он нужен нескольким людям?

- **У получателя уже есть Premium.** По данным [блога Telegram](https://telegram.org/blog/posts-in-stories-and-more), он может сохранить подарок и активировать его позже или переслать другу.
- **Premium нужен нескольким людям.** В разделе Gift Premium в настройках можно выбрать до 10 пользователей и подарить им Premium в одно касание. Это удобно для студентов из одного общежития или работников одной бригады.
- **Оплата звёздами.** Согласно [документации API](https://core.telegram.org/api/premium), подарочную подписку на Premium можно оплатить и Telegram Stars.
- **Цена подарка.** Telegram предлагает подарочные варианты со скидкой относительно базовой цены. Но какой способ окажется дешевле лично для вас, зависит от магазина и региона, поэтому общего сравнения мы не даём.

## Как не попасться мошенникам, покупая Premium за границей?

Советы ниже основаны на практике, а не на официальных цитатах Telegram:

- **Для подарка нужен только username.** Если продавец просит код входа, SMS, облачный пароль или доступ к аккаунту, сразу откажитесь. Тот, кто получит ваш код, может увести аккаунт.
- **«Поддельного Premium» не бывает.** Статус Premium выдаёт только Telegram. Риск не в самой подписке, а в продавце: он может взять деньги и ничего не отправить.
- **Осторожно со слишком дешёвыми предложениями.** В чатах соотечественников за границей встречаются объявления «у нас дешевле». Если цена заметно ниже рыночной, задумайтесь почему: [почему Premium где-то продают слишком дёшево](/blog/telegram-premium-juda-arzon-nega).
- **Не переводите деньги на личную карту незнакомца.** Оплата должна проходить внутри бота, через платёжную систему.
- **Сохраняйте чек.** Если подписка не пришла, напишите в [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport) свой username и время оплаты.

## Как отключить автопродление подписки из магазина?

По FAQ, отменять подписку нужно у того провайдера, через которого она оформлена. Удаление Telegram с телефона подписку не отменяет.

Точных названий пунктов меню в магазинах официальный источник не приводит, поэтому шаги даём в общем виде:

1. Вспомните, где оформляли подписку: App Store, Google Play или @PremiumBot.
2. Если через магазин — откройте список подписок в своём аккаунте Apple или Google.
3. Найдите в списке Telegram Premium, выберите отмену и подтвердите, следуя подсказкам на экране.
4. Если подписку оформляли через @PremiumBot, отменяется она тоже через этого бота.

После отмены все будущие платежи за Premium тоже отменяются. Подписка работает до конца текущего оплаченного периода. После этого все бесплатные функции остаются такими же, как до подписки.

Отключив подписку в магазине, можно перейти на подарки. Подаренная подписка оплачена заранее, поэтому сама не продлевается и деньги с карты не списывает. Когда срок закончится, новый тариф оформляется так же.

## Часто задаваемые вопросы

### Можно ли из Узбекистана подарить Premium на мой аккаунт с российским номером?

Да. По FAQ Telegram, подаренная подписка считается по глобальному тарифу и отправляется пользователю в любой стране. Дарителю достаточно знать ваш username.

### Я живу в Корее. Можно ли оплатить Premium в сумах?

Да, в боте Premiumtg оплата идёт в сумах, иностранная карта не нужна. Если платёжное приложение не работает там, где вы находитесь, оплатить может близкий человек в Узбекистане, указав ваш username.

### Пропадёт ли Premium, если я перееду за границу и сменю номер?

Подписка привязана к аккаунту, а не к номеру. Если сменить номер в том же аккаунте, аккаунт останется прежним. Если же зарегистрировать новый аккаунт на новый номер, для него понадобится отдельная подписка.

### У меня два аккаунта — с узбекским и иностранным номером. Один Premium будет работать на обоих?

Нет. По правилам Telegram каждому аккаунту нужна своя подписка. Premium работает только на аккаунте того username, на который его отправили.

### Почему у меня в приложении Telegram не получается купить Premium?

FAQ называет две возможные причины: местные законы мешают доступу к Premium или платёжные провайдеры Telegram не поддерживают вашу страну. Официального списка стран с ограничениями нет.

### У меня подписка из магазина. Что будет, если придёт подарок?

По данным блога Telegram, пользователь с Premium может сохранить подарок, чтобы активировать позже, или переслать его другу. Что подарок сам отменяет подписку из магазина, официальные источники не говорят, поэтому, чтобы прекратить списания, отмените подписку там, где её оформляли.

### Можно ли оплатить через Click или Payme из-за границы?

Подтвердить, что эти приложения работают за рубежом, мы не можем: проверьте сами или уточните в боте. Проще всего попросить оплатить близкого в Узбекистане — ему хватит вашего username.`,
  },
};
