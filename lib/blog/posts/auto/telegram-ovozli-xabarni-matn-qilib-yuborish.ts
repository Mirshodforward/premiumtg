// Avtoblogyoz yasagan maqola (2026-12-08). Niyat: Telegram kanalida «yangi funksiya» haqida eshitgan foydalanuvchi «Telegramda ovozli xabarni matn qilib yuborish» deb qidiradi. U bu funksiya rostmi, qanday ishlashi va Premium talab qilinishini bilmoqchi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/evolution
//   https://core.telegram.org/api/transcribe
//   https://telegram.org/blog/ai-editor-mighty-polls-and-more
import type { BlogPost } from "@/lib/blog/types";
import { PREMIUM_PLANS, formatSom } from "@/lib/site";

const narx = (oy: number) => formatSom(PREMIUM_PLANS.find((p) => p.months === oy)?.price ?? 0);

export const post: BlogPost = {
  slug: "telegram-ovozli-xabarni-matn-qilib-yuborish",
  date: "2026-12-08",
  reviewed: "2026-12-08",
  category: "yangiliklar",
  priority: 0.7,
  title: { uz: "Telegramda ovozli xabarni matn qilib yuborish mumkinmi? Rost va Premium", ru: "Можно ли в Telegram отправить голосовое текстом? Правда и Premium" },
  excerpt: { uz: `Ovozingizni matn qilib jo‘natadigan yangi funksiya rasman tasdiqlanmagan. Rasman Voice-to-Text bor: kelgan ovozli xabarni qabul qiluvchi matnga aylantiradi, Premiumsiz cheklov bilan.`, ru: `Функция, которая отправляет ваш голос собеседнику готовым текстом, официально не подтверждена. Есть Voice-to-Text: получатель сам переводит голосовое в текст, без Premium — с лимитом.` },
  keywords: ["telegramda ovozli xabarni matn qilib yuborish","telegram ovozli xabarni matnga aylantirish","telegram voice to text","telegram transkripsiya premium","ovozli xabar matnga o'girish telegram yangi funksiya","telegram golosovoe v tekst","telegram ovozni matnga aylantirish bepul","расшифровка голосовых сообщений telegram","telegram голосовое в текст","перевод голосового в текст телеграм бесплатно","telegram premium расшифровка голосовых"],
  related: ["telegram-ovozli-xabarni-matnga-aylantirish","telegram-ai-editor-2026","telegram-premium-imkoniyatlari","telegram-premium-funksiyalari-ishlamayapti"],
  sources: [{"url":"https://telegram.org/evolution","title":"The Evolution of Telegram"},{"url":"https://core.telegram.org/api/transcribe","title":"Voice message transcription"},{"url":"https://telegram.org/blog/ai-editor-mighty-polls-and-more","title":"AI Editor, Mighty Polls, Live Photos, Bots Managed by Bots, and More"}],
  content: {
    uz: `## Ovozli xabarni matn qilib yuborish funksiyasi rostmi?

Yo‘q, bu funksiya rasman tasdiqlanmagan. Telegram’ning rasmiy blogida, [The Evolution of Telegram](https://telegram.org/evolution) sahifasida va API hujjatlarida bunday yangi funksiya topilmadi. Ovozingizni sun’iy intellekt matnga aylantirib, suhbatdoshga tayyor matn qilib jo‘natadigan imkoniyat haqida rasmiy ma’lumot yo‘q.

Bu haqda faqat Telegram kanallarida tarqalgan post yozgan. Postga ko‘ra, siz ovoz yozasiz, suhbatdosh esa audioni tinglamay, uning matnini o‘qiydi.

Rasman boshqa funksiya bor. Unda kelgan ovozli xabarni **qabul qiluvchi** o‘zi matnga aylantiradi. Telegram buni Voice-to-Text deb ataydi. Postdagi «yangi funksiya» shu imkoniyat bilan adashtirilgan bo‘lishi mumkin, lekin bu faqat taxmin.

Ikkalasining farqi jadvalda:

| Savol | Kanal postidagi da’vo | Rasmiy Voice-to-Text |
|---|---|---|
| Kim matnga aylantiradi? | Yuboruvchi tomonda avtomatik | Qabul qiluvchi o‘zi tugmani bosadi |
| Nima jo‘natiladi? | Tayyor matn | Oddiy ovozli yoki video xabar |
| Rasmiy manbada bormi? | Topilmadi | Ha, 2022-yildan |
| Premium kerakmi? | Ma’lum emas | Premiumsiz ham bor, lekin cheklov bilan |

## Rasman qanday funksiya bor va u qachon paydo bo‘lgan?

Voice-to-Text yangi funksiya emas. Rasmiy xronologiyaga ko‘ra, u 2022-yildan beri bor va bosqichma-bosqich kengaygan:

| Sana | O‘zgarish | Kimga |
|---|---|---|
| 2022-yil iyun | Ovozli xabarlarga yangi tugma qo‘shildi, uni bosib audioni matnga aylantirsa bo‘ladi | Premium obunachilar |
| 2022-yil oktyabr | Voice-to-Text video xabarlarga (dumaloq videolar) ham qo‘shildi | Premium foydalanuvchilar |
| 2023-yil noyabr | «Voice-to-Text for Everyone»: funksiya hamma uchun ochildi | Barcha foydalanuvchilar, cheklov bilan |
| 2024-yil fevral | Ovozli xabar transkripsiyasi guruhda boost bilan ochiladigan imkoniyatlarga qo‘shildi | Yetarli boost yig‘gan guruh a’zolari |

Bu bosqichlarning hech birida ovozli xabarni yuboruvchi tomonda matnga aylantirib jo‘natish yo‘q. Har safar gap kelgan xabarni o‘qish haqida ketadi.

Funksiyaning ishlashi haqida batafsil: [ovozli xabarlarni matnga aylantirish](/blog/telegram-ovozli-xabarni-matnga-aylantirish).

## Kelgan ovozli xabarni qanday matnga aylantiraman?

Alohida sozlama yoqish shart emas. Funksiya chatning o‘zida ishlaydi:

1. Chatni oching va kerakli ovozli yoki dumaloq video xabarni toping.
2. Shu xabardagi transkripsiya tugmasini bosing.
3. Chiqqan matnni o‘qing, kerak bo‘lsa nusxa oling.
4. Ism, raqam, sana yoki manzil kabi muhim joylarni audio bilan solishtiring.

Avtomatik matn xato bo‘lishi mumkin. Shovqinli joyda yozilgan, tez aytilgan yoki bir nechta tilni aralashtirgan xabarda xato ehtimoli yuqoriroq. Pul summasi yoki uchrashuv vaqti kabi muhim gapni faqat matnga qarab qabul qilmang.

Tugma ko‘rinmasa, avval ilovani yangilang. Shundan keyin ham chiqmasa, maqola oxiridagi «Transkripsiya tugmasi ko‘rinmasa» bo‘limiga qarang.

## Premium kerakmi yoki Premiumsiz ham ishlaydimi?

Premiumsiz ham ishlaydi, lekin cheklov bilan. Telegram’ning [texnik hujjati](https://core.telegram.org/api/transcribe) bo‘yicha uch xil holat bor:

| Foydalanuvchi | Imkoniyat | Cheklov |
|---|---|---|
| Premium obunachi | Ovozli va video xabarlarni matnga aylantiradi (2022-yildan) | Hujjatdagi haftalik va davomiylik cheklovi Premiumsiz foydalanuvchilar uchun yozilgan |
| Premiumsiz foydalanuvchi | Funksiya 2023-yil noyabridan ochiq | Haftasiga nechta xabar va bitta xabar ko‘pi bilan necha soniya bo‘lishini server belgilaydi |
| Boost yig‘gan superguruh a’zosi (Premiumsiz) | Shu guruhdagi istalgan ovozli xabarni matnga aylantiradi | Faqat o‘sha guruh ichida |

Aniq raqam haqida eslatma. Texnik hujjatda Premiumsiz foydalanuvchilar limiti raqam bilan emas, server parametri bilan berilgan. Demak, u o‘zgarishi mumkin. Internetda uchraydigan «haftasiga shuncha» degan raqam eskirgan bo‘lishi ham mumkin. Hozirgi limitni ilovaning o‘zida tekshiring.

Yana bir nozik joy: tugmani qabul qiluvchi bosadi. Shuning uchun cheklov ham o‘sha odamga tegishli. Siz Premium bo‘lsangiz-u, suhbatdoshingiz bo‘lmasa, u sizning ovozli xabaringizni o‘zining Premiumsiz limiti doirasida o‘qiydi.

Ovozli xabarni ko‘p oladigan bo‘lsangiz, Premium bu funksiyadan haftalik sinov cheklovisiz foydalanish uchun mo‘ljallangan. Unga yana nimalar kirishini [Telegram Premium imkoniyatlari](/blog/telegram-premium-imkoniyatlari) maqolasida o‘qing.

Premiumtg orqali Premium’ni so‘mda olsa bo‘ladi:

- 3 oy — ${narx(3)}
- 6 oy — ${narx(6)}
- 12 oy — ${narx(12)}

Buning uchun faqat username kerak, login kodi ham, parol ham so‘ralmaydi. To‘lov Click, Payme, Paynet yoki Uzum Bank orqali qilinadi, obuna 10 soniyada avtomatik faollashadi. Jarayon qadamma-qadam: [username orqali Premium ulash](/blog/username-orqali-premium-ulash). Xariddan oldin narx va to‘lov usullarini [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) botida tekshiring.

## Guruhda boost bo‘lsa Premiumsiz ham transkripsiya ishlaydimi?

Ha. Ovozli xabar transkripsiyasi 2024-yil fevralidan beri guruhda boost bilan ochiladigan imkoniyatlar qatorida turadi.

Texnik hujjat bo‘yicha, superguruh yetarli boost darajasiga yetsa, undagi Premiumsiz a’zolar **istalgan** ovozli xabarni matnga aylantira oladi. Ko‘p ovozli xabar yoziladigan ish yoki o‘qish guruhlarida bu qulay: har bir a’zoga alohida obuna kerak bo‘lmaydi.

Ikki narsani yodda tuting:

- Bu imkoniyat o‘sha guruh ichida ishlaydi. Shaxsiy chatlarga ham tarqalishi manbada yozilmagan.
- Qaysi boost darajasi kerakligini guruh sozlamalarida tekshiring. Bu maqolada aniq raqam tasdiqlanmagan.

Boost qanday ishlashi haqida: [kanal va guruh boost](/blog/telegram-kanal-boost).

## Suhbatdoshni bezovta qilmay fikrni matn qilib yetkazish mumkinmi?

Postdagi asl ehtiyoj tushunarli: suhbatdosh audio tinglamasdan, o‘qib qo‘ya qolsin. Buni tasdiqlangan yo‘llar bilan qilsa bo‘ladi:

- **Suhbatdoshingiz o‘zi matnga aylantiradi.** Ovozli xabar yuborasiz, u Voice-to-Text bilan matnini o‘qiydi. Premiumsiz bo‘lsa, unda haftalik cheklov bor.
- **Matnni o‘zingiz «aytib yozasiz».** Ko‘p telefon klaviaturalarida ovozli kiritish bor. Gapirasiz, klaviatura matn yozadi, siz uni tekshirib, oddiy xabar qilib jo‘natasiz. Bu Telegram’ning emas, qurilmangizning imkoniyati.
- **Matnni AI Editor bilan tuzatasiz.** 2026-yil 31-martdagi [rasmiy e’longa](https://telegram.org/blog/ai-editor-mighty-polls-and-more) ko‘ra, AI Editor matnni ikki bosishda tarjima qiladi, qayta yozadi yoki tuzatadi. Aytib yozilgan matnni yuborishdan oldin shu yerda tartibga solishingiz mumkin. Batafsil: [Telegram AI Editor](/blog/telegram-ai-editor-2026).

AI Editor ham ovozli xabarni matnga aylantirmaydi. U yozib bo‘lingan matn bilan ishlaydi.

Ikkinchi yo‘lning afzalligi bor: suhbatdosh hech qanday limitga bog‘lanmaydi, chunki unga oddiy matn boradi. Kamchiligi — yuborishdan oldin matnni o‘zingiz o‘qib chiqishingiz kerak.

## Kanaldagi «yangi funksiya» xabarini qanday tekshirish mumkin?

> Telegram yangi funksiyalarini [Telegram blogi](https://telegram.org/blog) va [The Evolution of Telegram](https://telegram.org/evolution) sahifasida e’lon qiladi. U yerda yo‘q funksiyani hali rasman e’lon qilinmagan deb hisoblang.

Matn bilan ishlaydigan yangi funksiyalar ham shu sahifalarda chiqqan. Masalan, 2026-yil yanvarida kanallardagi uzun postlarni darhol qisqacha bayon qilish qo‘shildi, 31-martda esa AI Editor e’lon qilindi. Kanalda yozilgan ovozdan matnga yuborish funksiyasi u yerda yo‘q.

Kanal xabarini tekshirganda quyidagilarni yodda tuting:

- Postga qo‘shilgan namunaviy audio yoki skrinshot funksiya borligini isbotlamaydi.
- Kimdir «yangi funksiyani yoqish uchun» mod ilova o‘rnatishni, botga kirishni yoki login kodini berishni taklif qilsa, ishonmang. Rasmiy funksiyalar ilovani rasmiy do‘kondan yangilaganda keladi.
- Kod, parol yoki ikki bosqichli tekshiruv parolini hech kimga bermang.

## Transkripsiya tugmasi ko‘rinmasa yoki ishlamasa nima qilish kerak?

Sababini quyidagi tartibda tekshiring:

- **Ilova versiyasi.** Telegram’ni rasmiy do‘kondan eng so‘nggi versiyaga yangilang.
- **Premiumsiz limit.** Haftalik sinov limiti tugagan bo‘lishi mumkin. Yoki xabar ruxsat etilgan davomiylikdan uzun. Texnik hujjatda ikkala cheklov ham bor.
- **Premium holati.** Obuna aynan shu akkauntda faolligini tekshiring. Bir ilovada bir nechta akkaunt bo‘lsa, boshqasiga o‘tib qolgan bo‘lishingiz mumkin.
- **Guruh boost’i.** Funksiyani guruhda kutgan bo‘lsangiz, guruh kerakli boost darajasiga yetganini tekshiring.
- **Matn sifati.** Tugma ishlab, matn noto‘g‘ri chiqsa, bu odatda audio sifatiga bog‘liq. Bunday holda xabarni tinglab chiqing.

Boshqa Premium funksiyalari bilan ham muammo bo‘lsa: [Premium funksiyalari ishlamayapti](/blog/telegram-premium-funksiyalari-ishlamayapti).

## Ko‘p so‘raladigan savollar

### Ovozli xabarni yuborishdan oldin matnga aylantirib, matn qilib jo‘natsa bo‘ladimi?

Telegram’da bunday funksiya rasman e’lon qilinmagan. O‘rniga telefon klaviaturasidagi ovozli kiritishdan foydalaning: gapirasiz, matnni tekshirasiz va oddiy xabar qilib yuborasiz.

### Ovozli xabarim matn bo‘lib o‘qilishi uchun menda Premium bo‘lishi kerakmi?

Yo‘q. Matnga aylantirish tugmasini xabarni olgan odam bosadi, shuning uchun uning holati muhim. Agar unda Premium bo‘lmasa, Premiumsiz cheklov amal qiladi.

### Suhbatdoshimda Premium bo‘lmasa, ovozli xabarimni matn qilib o‘qiy oladimi?

Ha, 2023-yil noyabridan Voice-to-Text hamma uchun ochiq. Faqat Premiumsiz foydalanuvchida haftalik xabarlar soni va xabar davomiyligi cheklangan.

### Premiumsiz foydalanuvchi haftasiga nechta ovozli xabarni matnga aylantira oladi?

Texnik hujjatda aniq son yo‘q, uni server parametri belgilaydi va u o‘zgarishi mumkin. Hozirgi limitni ilovada sinab ko‘rib bilasiz.

### Dumaloq video xabarlarni ham matnga aylantirsa bo‘ladimi?

Ha. 2022-yil oktyabridan Voice-to-Text video xabarlar uchun ham ishlaydi. Matnga aylantirish ovozli xabardagi kabi qilinadi.

### Transkripsiya o‘zbek tilidagi ovozli xabarlarni tushunadimi?

Rasmiy manbalarda qo‘llab-quvvatlanadigan tillar ro‘yxati berilmagan, shuning uchun aniq javob bera olmaymiz. Qisqa xabarda sinab ko‘ring va ism yoki raqamlarni audio bilan solishtiring.

### AI Editor ovozli xabarni matnga aylantiradimi?

Rasmiy e’londa AI Editor matnni tarjima qiladigan, qayta yozadigan va tuzatadigan vosita deb ta’riflangan. Uning ovozli xabar bilan ishlashi tasdiqlanmagan.

### Guruhda transkripsiya Premiumsiz qanday ochiladi?

Guruh a’zolari boost berib, superguruhni kerakli darajaga chiqarishi kerak. Shundan keyin Premiumsiz a’zolar ham o‘sha guruhdagi ovozli xabarlarni matnga aylantira oladi.`,
    ru: `## Правда ли, что голосовое можно отправить текстом?

Нет, официально такая функция не подтверждена. Её нет ни в официальном блоге Telegram, ни на странице [The Evolution of Telegram](https://telegram.org/evolution), ни в документации API. Официальных данных о том, что искусственный интеллект превращает ваш голос в текст и отправляет собеседнику готовое сообщение, тоже нет.

Об этом написал только пост, который разошёлся по Telegram-каналам. По его словам, вы записываете голосовое, а собеседник не слушает аудио, а сразу читает текст.

Официально существует другая функция: пришедшее голосовое переводит в текст сам **получатель**. Telegram называет её Voice-to-Text. Возможно, «новую функцию» из поста перепутали именно с ней, но это лишь предположение.

Чем они отличаются:

| Вопрос | Что утверждает пост | Официальный Voice-to-Text |
|---|---|---|
| Кто переводит в текст? | Автоматически на стороне отправителя | Получатель сам нажимает кнопку |
| Что отправляется? | Готовый текст | Обычное голосовое или видеосообщение |
| Есть ли в официальных источниках? | Не найдено | Да, с 2022 года |
| Нужен ли Premium? | Неизвестно | Работает и без Premium, но с ограничением |

## Какая функция есть официально и когда она появилась?

Voice-to-Text — не новинка. По официальной хронологии, функция существует с 2022 года и расширялась постепенно:

| Дата | Что изменилось | Для кого |
|---|---|---|
| Июнь 2022 | У голосовых сообщений появилась новая кнопка, которая переводит аудио в текст | Подписчики Premium |
| Октябрь 2022 | Voice-to-Text добавили и для видеосообщений (кружочков) | Пользователи Premium |
| Ноябрь 2023 | «Voice-to-Text for Everyone»: функцию открыли для всех | Все пользователи, с ограничением |
| Февраль 2024 | Расшифровка голосовых вошла в число возможностей, которые группа открывает бустами | Участники группы, набравшей достаточно бустов |

Ни на одном из этих этапов не было перевода голосового в текст на стороне отправителя. Каждый раз речь шла о том, чтобы прочитать уже пришедшее сообщение.

Подробнее о том, как работает функция: [расшифровка голосовых сообщений в текст](/blog/telegram-ovozli-xabarni-matnga-aylantirish).

## Как перевести пришедшее голосовое в текст?

Ничего включать в настройках не нужно. Функция работает прямо в чате:

1. Откройте чат и найдите нужное голосовое или видеосообщение-кружочек.
2. Нажмите на этом сообщении кнопку расшифровки.
3. Прочитайте появившийся текст и при необходимости скопируйте его.
4. Сверьте с аудио важные места: имена, цифры, даты, адреса.

Автоматическая расшифровка может ошибаться. Чаще всего ошибки бывают в сообщениях, записанных в шуме, произнесённых быстро или со смешением нескольких языков. Важное — сумму денег или время встречи — не принимайте только по тексту.

Если кнопки не видно, сначала обновите приложение. Если она так и не появилась, загляните в раздел в конце статьи «Что делать, если кнопки расшифровки не видно».

## Нужен ли Premium или работает и без него?

Работает и без Premium, но с ограничением. Согласно [технической документации](https://core.telegram.org/api/transcribe) Telegram, возможны три ситуации:

| Пользователь | Возможность | Ограничение |
|---|---|---|
| Подписчик Premium | Переводит в текст голосовые и видеосообщения (с 2022 года) | Недельное ограничение и лимит длительности в документации прописаны для пользователей без Premium |
| Пользователь без Premium | Функция доступна с ноября 2023 года | Сколько сообщений в неделю и какой максимальной длины в секундах — определяет сервер |
| Участник супергруппы с бустами (без Premium) | Переводит в текст любое голосовое в этой группе | Только внутри этой группы |

Про конкретные цифры. В технической документации лимит для пользователей без Premium указан не числом, а серверным параметром. Значит, он может меняться. Цифра «столько-то в неделю», которая встречается в интернете, тоже может быть устаревшей. Актуальный лимит проверяйте в самом приложении.

Ещё одна тонкость: кнопку нажимает получатель. Поэтому и ограничение относится к нему. Если Premium есть у вас, а у собеседника нет, он прочитает ваше голосовое в рамках своего лимита без Premium.

Если вам часто присылают голосовые, Premium позволяет пользоваться функцией без недельного пробного ограничения. Что ещё в него входит, читайте в статье [возможности Telegram Premium](/blog/telegram-premium-imkoniyatlari).

Через Premiumtg Premium можно оформить в сумах:

- 3 месяца — ${narx(3)}
- 6 месяцев — ${narx(6)}
- 12 месяцев — ${narx(12)}

Нужен только username: ни код входа, ни пароль не запрашиваются. Оплата — через Click, Payme, Paynet или Uzum Bank, подписка активируется автоматически за 10 секунд. Процесс по шагам: [как подключить Premium по username](/blog/username-orqali-premium-ulash). Перед покупкой уточните цену и способы оплаты в боте [@premiumtg_uzbot](https://t.me/premiumtg_uzbot).

## Работает ли расшифровка без Premium, если у группы есть бусты?

Да. С февраля 2024 года расшифровка голосовых входит в число возможностей, которые группа открывает бустами.

По технической документации, когда супергруппа достигает нужного уровня бустов, её участники без Premium могут переводить в текст **любое** голосовое сообщение. Это удобно для рабочих и учебных групп, где много голосовых: оформлять подписку каждому участнику не нужно.

Помните о двух вещах:

- Возможность работает внутри этой группы. Что она распространяется на личные чаты, в источнике не сказано.
- Какой уровень бустов нужен, проверьте в настройках группы. В этой статье точная цифра не подтверждена.

Как работают бусты: [бусты каналов и групп](/blog/telegram-kanal-boost).

## Можно ли передать мысль текстом, не заставляя собеседника слушать?

Исходная потребность из поста понятна: пусть собеседник не слушает аудио, а просто прочитает. Это можно сделать проверенными способами:

- **Собеседник сам переводит голосовое в текст.** Вы отправляете голосовое, он читает расшифровку через Voice-to-Text. Если у него нет Premium, действует недельное ограничение.
- **Вы сами надиктовываете текст.** Во многих клавиатурах телефонов есть голосовой ввод. Вы говорите, клавиатура набирает текст, вы его проверяете и отправляете обычным сообщением. Это возможность вашего устройства, а не Telegram.
- **Вы правите текст в AI Editor.** Согласно [официальному анонсу](https://telegram.org/blog/ai-editor-mighty-polls-and-more) от 31 марта 2026 года, AI Editor в два нажатия переводит, переписывает или исправляет текст. Надиктованное сообщение можно привести в порядок здесь перед отправкой. Подробнее: [Telegram AI Editor](/blog/telegram-ai-editor-2026).

AI Editor тоже не превращает голосовое в текст. Он работает с уже написанным текстом.

У второго способа есть плюс: собеседник не упирается ни в какие лимиты, ведь ему приходит обычный текст. Минус — перед отправкой текст нужно перечитать самому.

## Как проверить сообщение о «новой функции» из канала?

> Новые функции Telegram объявляет в [блоге Telegram](https://telegram.org/blog) и на странице [The Evolution of Telegram](https://telegram.org/evolution). Если функции там нет, считайте, что официально её ещё не объявили.

Новые функции для работы с текстом тоже появлялись именно там. Например, в январе 2026 года добавили мгновенное краткое изложение длинных постов в каналах, а 31 марта объявили AI Editor. Функции отправки голоса текстом, о которой писали в канале, там нет.

Проверяя сообщение из канала, помните:

- Приложенное к посту аудио или скриншот не доказывают, что функция существует.
- Если кто-то предлагает «для включения новой функции» поставить мод-приложение, зайти в бота или назвать код входа — не верьте. Официальные функции приходят с обновлением приложения из официального магазина.
- Никому не сообщайте код, пароль или пароль двухэтапной проверки.

## Что делать, если кнопки расшифровки не видно или она не работает?

Проверяйте причины в таком порядке:

- **Версия приложения.** Обновите Telegram до последней версии из официального магазина.
- **Лимит без Premium.** Недельный пробный лимит мог закончиться. Или сообщение длиннее допустимого. В технической документации есть оба ограничения.
- **Статус Premium.** Убедитесь, что подписка активна именно на этом аккаунте. Если в приложении несколько аккаунтов, вы могли переключиться на другой.
- **Бусты группы.** Если ждёте функцию в группе, проверьте, набрала ли группа нужный уровень бустов.
- **Качество текста.** Если кнопка работает, но текст выходит неточным, дело обычно в качестве аудио. В таком случае прослушайте сообщение.

Если сбоят и другие функции Premium: [функции Premium не работают](/blog/telegram-premium-funksiyalari-ishlamayapti).

## Часто задаваемые вопросы

### Можно ли перед отправкой превратить голосовое в текст и отправить его текстом?

Официально такая функция в Telegram не объявлена. Вместо неё воспользуйтесь голосовым вводом на клавиатуре телефона: говорите, проверяете текст и отправляете его обычным сообщением.

### Нужен ли мне Premium, чтобы моё голосовое прочитали текстом?

Нет. Кнопку расшифровки нажимает тот, кто получил сообщение, поэтому значение имеет его статус. Если у него нет Premium, действует ограничение для пользователей без подписки.

### Если у собеседника нет Premium, сможет ли он прочитать моё голосовое текстом?

Да, с ноября 2023 года Voice-to-Text доступен всем. Но у пользователя без Premium ограничено число сообщений в неделю и их длительность.

### Сколько голосовых в неделю можно расшифровать без Premium?

Точного числа в технической документации нет: его задаёт серверный параметр, и он может меняться. Актуальный лимит можно узнать, попробовав функцию в приложении.

### Можно ли переводить в текст видеосообщения-кружочки?

Да. С октября 2022 года Voice-to-Text работает и для видеосообщений. Расшифровка делается так же, как у голосовых.

### Понимает ли расшифровка голосовые на узбекском языке?

Официальные источники не приводят список поддерживаемых языков, поэтому точно ответить нельзя. Попробуйте на коротком сообщении и сверьте имена и цифры с аудио.

### Переводит ли AI Editor голосовые сообщения в текст?

В официальном анонсе AI Editor описан как инструмент, который переводит, переписывает и исправляет текст. Что он работает с голосовыми сообщениями, не подтверждено.

### Как открыть расшифровку в группе без Premium?

Участники группы должны дать бусты и поднять супергруппу до нужного уровня. После этого участники без Premium тоже смогут переводить в текст голосовые в этой группе.`,
  },
};
