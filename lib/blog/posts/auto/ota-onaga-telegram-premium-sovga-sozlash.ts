// Avtoblogyoz yasagan maqola (2026-12-11). Niyat: Ota-onasiga Telegram Premium sovg‘a qilmoqchi bo‘lgan foydalanuvchi uni qanday yuborishni va ota-onaning telefonida qanday sozlashni «ota-onaga telegram premium sovg‘a qilish» so‘rovi bilan qidiradi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/faq_premium
//   https://telegram.org/blog/verifiable-apps-and-more
//   https://telegram.org/faq
import type { BlogPost } from "@/lib/blog/types";
import { PREMIUM_PLANS, formatSom } from "@/lib/site";

const narx = (oy: number) => formatSom(PREMIUM_PLANS.find((p) => p.months === oy)?.price ?? 0);

export const post: BlogPost = {
  slug: "ota-onaga-telegram-premium-sovga-sozlash",
  date: "2026-12-11",
  reviewed: "2026-12-11",
  category: "amaliy",
  priority: 0.7,
  title: { uz: "Ota-onaga Telegram Premium sovg‘a qilish: qanday yuboriladi va sozlanadi?", ru: "Как подарить Telegram Premium родителям: отправка и настройка" },
  excerpt: { uz: `Ota-onangizga Premium yuborish uchun ularning username’i yetarli: botda paketni tanlab, username’ni kiritasiz va so‘mda to‘laysiz. Keyin telefonida 2FA parol va tarjimani birga sozlang.`, ru: `Чтобы подарить Premium родителям, нужен только их username: выберите пакет в боте, укажите username и оплатите в сумах. Затем вместе настройте на их телефоне пароль 2FA и перевод.` },
  keywords: ["ota-onaga telegram premium sovg‘a qilish","telegram premium sovg‘a qilish","onamga telegram premium","otamga telegram premium sovg‘a","telegram premium username orqali sovg‘a","ota-ona telefonida telegram sozlash","telegram ikki bosqichli parol yoqish","telegram ovozli xabarni matnga o‘girish","подарить telegram premium родителям","как подарить телеграм премиум","телеграм премиум в подарок маме","настроить телеграм для родителей"],
  related: ["telegram-premium-sovga-qilish","telegram-premium-sovga-kodi-faollashtirish","telegram-ovozli-xabarni-matnga-aylantirish","premium-olgandan-keyin-sozlamalar"],
  sources: [{"url":"https://telegram.org/faq_premium","title":"Telegram Premium FAQ"},{"url":"https://telegram.org/blog/verifiable-apps-and-more","title":"Verifiable Builds, New Theme Editor and More"},{"url":"https://telegram.org/faq","title":"Telegram FAQ"}],
  content: {
    uz: `## Ota-onaga Telegram Premium qanday sovg‘a qilinadi?

Buning uchun ota-onangizning Telegram username’ini bilish yetarli. Botda paketni tanlaysiz, oluvchi sifatida ularning username’ini yozasiz va so‘mda to‘laysiz. Ularning telefonini olib, akkauntiga kirish shart emas.

1. Ota-onangizning Telegram profilini oching va @ bilan boshlanadigan username’ini ko‘chirib oling.
2. [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) botini oching.
3. 3, 6 yoki 12 oylik paketni tanlang.
4. Oluvchi sifatida ota-onangizning username’ini kiriting va uni harfma-harf tekshiring.
5. Click, Payme, Paynet yoki Uzum Bank orqali to‘lang.
6. To‘lov chekini saqlab qo‘ying.

Jarayonda login kodi ham, parol ham so‘ralmaydi. To‘lovdan keyin obuna 10 soniyada avtomatik faollashadi. Xorijiy karta kerak emas, to‘lov so‘mda qilinadi. Narx va hozir ishlayotgan to‘lov usullarini xariddan oldin botda tekshiring.

Sovg‘a qilishning umumiy tartibi, jumladan, do‘stga yuborish haqida [Premium’ni sovg‘a qilish](/blog/telegram-premium-sovga-qilish) maqolasida yozilgan.

### Telegram ichidagi yo‘l

O‘zingizda Premium bo‘lsa, ota-onangizning profilini ochib, ularga 3, 6 yoki 12 oylik oldindan to‘langan obuna yuborishingiz mumkin. [Telegram Premium FAQ](https://telegram.org/faq_premium)’ga ko‘ra, oldindan to‘langan obunalar chegirmali narxda sotiladi.

### Ota-ona chet elda yashasa

Bu ham to‘siq emas. Sovg‘a qilingan obunalar global tarif bilan hisoblanadi, shuning uchun ularni istalgan davlatdagi foydalanuvchiga yuborish mumkin ([Telegram Premium FAQ](https://telegram.org/faq_premium)). Toshkentda turib, Moskvada yoki Seulda yashayotgan onangizga ham username orqali yuborasiz.

## Sovg‘adan oldin nimani tekshirish kerak: username va paket

Username — profildagi @ bilan boshlanadigan nom. Telefon raqami username o‘rnini bosmaydi. Ko‘p hollarda ota-onaning profilida username umuman yo‘qligi aynan shu bosqichda ma’lum bo‘ladi. Bunday holda buyurtmadan oldin ularning telefonida username’ni birga yaratib qo‘ying. Boshqa yo‘l bor-yo‘qligini botdan yoki yordam xizmatidan so‘rang.

Ko‘p uchraydigan xato — bir harf yoki pastki chiziq bilan farq qiladigan o‘xshash username’ga yuborib qo‘yish. To‘lashdan oldin profilni ochib, ism va rasm ota-onangizniki ekanini solishtiring.

Paketni ota-onangiz Telegram’dan qanchalik ko‘p foydalanishiga qarab tanlang:

| Paket | Narx | Kimga mos |
|---|---|---|
| 3 oy | ${narx(3)} | Avval sinab ko‘rmoqchi bo‘lsangiz |
| 6 oy | ${narx(6)} | Eng ommabop variant |
| 12 oy | ${narx(12)} | Eng tejamkori: Telegram’dan har kuni foydalanadigan ota-onaga |

Username bilan yuboriladigan paketlar 3 oydan boshlanadi. Aynan 1 oylik obuna kerak bo‘lsa, alohida «akkauntga kirib berish» xizmati bor, uning narxini botda tekshiring. Lekin unda operator akkauntga kiradi, shuning uchun ota-onaga username bilan yuboriladigan paket soddaroq. Paketlarni oyma-oy hisoblab taqqoslash [3, 6 va 12 oylik paketlar](/blog/telegram-premium-3-6-12-oy-qaysi-paket) maqolasida bor.

## Sovg‘a kelganini ota-ona qanday biladi va qayerdan tekshiradi?

Ota-onangizni oldindan ogohlantirib qo‘ying: Premium ularning akkauntida o‘zi yoqiladi, buning uchun hech kimga kod yoki parol aytish kerak emas. Shunda keyinchalik «sizga Premium keldi, kodni ayting» degan xabarga aldanib qolishmaydi.

Sovg‘a kelganini tekshirishning eng oson yo‘li — biror Premium funksiyasini birga sinab ko‘rish, masalan, sizdan kelgan ovozli xabarni matnga o‘girish. Funksiya chiqmasa, uch narsani tekshiring:

- ota-onangiz aynan sovg‘a yuborilgan akkauntda o‘tirganini (telefonda bir nechta akkaunt bo‘lishi mumkin);
- Telegram ilovasi yangilanganini;
- buyurtmada username to‘g‘ri yozilganini.

Sizga yoki ota-onangizga sovg‘a havolasi (kodi) kelgan bo‘lsa, uni faollashtirish tartibi [sovg‘a kodini faollashtirish](/blog/telegram-premium-sovga-kodi-faollashtirish) maqolasida yozilgan.

To‘lov o‘tgan-u, obuna kelmagan bo‘lsa, qayta to‘lamang. Chek, username va to‘lov vaqtini [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport) yordam xizmatiga yuboring.

## Ovozli va video xabarlarni matnga o‘girish ota-onaga qanday yordam beradi?

[Telegram Premium FAQ](https://telegram.org/faq_premium)’dagi funksiyalar ro‘yxatida ovozli xabarni matnga o‘girish bor. Video xabarlar, ya’ni dumaloq videolar uchun ham shunday funksiya ko‘rsatilgan.

Bu ota-onaga turli vaziyatlarda asqatadi:

- shovqinli bozorda yoki transportda uzun ovozli xabarni eshitmasdan o‘qib olishga;
- ovozni baland qo‘yib bo‘lmaydigan joyda — shifoxonada, majlisda yoki masjidda;
- eshitish qiyinlashgan bo‘lsa, aytilgan gapni ko‘z bilan kuzatishga.

Funksiyani birinchi marta o‘zingiz ko‘rsatib bering: sizdan kelgan ovozli xabarni birga matnga o‘giring. Funksiya qaysi tillarni va qanchalik aniq tanishi rasmiy manbada tavsiflanmagan. Shuning uchun o‘zbekcha xabarlarda natija qanday chiqishini o‘zingiz sinab ko‘ring. Batafsil ma’lumot [ovozli xabarni matnga aylantirish](/blog/telegram-ovozli-xabarni-matnga-aylantirish) maqolasida.

## Premium bilan reklama butunlay yo‘qoladimi?

Yo‘q, butunlay emas. Telegram’ning o‘zi ko‘rsatadigan homiylik xabarlari yashiriladi, kanal adminlari o‘zi joylagan reklama esa qoladi. Rasmiy homiylik xabarlari (Sponsored Messages) — minimalistik, foydalanuvchiga moslab ko‘rsatilmaydigan reklamalar ([Telegram Premium FAQ](https://telegram.org/faq_premium)).

| Reklama turi | Premium bilan |
|---|---|
| Telegram’ning rasmiy homiylik xabarlari | Yashiriladi |
| Kanal admini oddiy post qilib joylagan reklama | Ko‘rinaveradi: bu Telegram nazoratidan tashqarida |

Buni ota-onangizga oldindan tushuntiring. Aks holda kanallarda reklama postini ko‘rib, «Premium ishlamayapti» deb o‘ylashlari mumkin. Reklamasi ko‘p kanallardan chiqib ketishga yoki ularni ovozsiz qilib qo‘yishga yordam bering.

## Matnni kattaroq va tushunarliroq qilish uchun nima sozlanadi?

- **Shrift o‘lchami.** Telegram’da xabar matni o‘lchamini boshidanoq o‘zgartirsa bo‘lgan. 2019-yil oxiridagi yangilanishdan beri esa butun ilova bo‘ylab shriftni kattalashtirish mumkin ([Telegram blogi](https://telegram.org/blog/verifiable-apps-and-more)). Bu Premium funksiyasi emas, hammada bor.
- **Qayerdan topiladi.** Menyuning aniq yo‘li rasmiy manbada ko‘rsatilmagan va ilova versiyasiga qarab farq qilishi mumkin. Ota-onangizning telefonida Telegram sozlamalarini birga ko‘rib chiqing va matn o‘lchamini ular qulay o‘qiydigan darajaga qo‘ying.
- **Tarjima.** Premium funksiyalari ro‘yxatida chat va kanallarni real vaqtda tarjima qilish bor ([Telegram Premium FAQ](https://telegram.org/faq_premium)). Ota-onangiz rus yoki ingliz tilidagi yangiliklar kanalini kuzatsa, bu qo‘l keladi.
- **Tarjima tugmasi va boshqa sozlamalar.** Ularning ayrimlari qo‘lda yoqiladi. Qaysilari ekanini [Premium olgandan keyingi sozlamalar](/blog/premium-olgandan-keyin-sozlamalar) maqolasidan ko‘ring.

Keksalar uchun mo‘ljallangan yoki «qulaylik rejimi» deb ataladigan maxsus Telegram rejimi rasmiy manbalarda topilmadi. Shuning uchun bunday rejim borligini va’da qilmaymiz.

## Ota-onaning akkauntini qanday himoya qilish kerak?

Telefon qo‘lingizda bo‘lganida akkaunt xavfsizligini ham sozlab qo‘ying. Buning uchun Premium kerak emas.

1. Ikki bosqichli tekshiruvni yoqing: Settings > Privacy and Security > 2-Step Verification. [Telegram FAQ](https://telegram.org/faq)’ga ko‘ra, shundan keyin akkauntga kirish uchun SMS kod ham, parol ham kerak bo‘ladi.
2. Ota-onangiz eslab qoladigan, lekin begona odam topa olmaydigan parol tanlang. Uni qog‘ozga yozib, xavfsiz joyda saqlashni maslahat bering. Parolni siz ham bilishingiz kerakmi, buni oilada kelishib oling.
3. Faol seanslarni tekshiring: Settings > Devices (yoki Privacy & Security > Active Sessions). Notanish yoki eski qurilmalardagi seanslarni tugating.
4. Telefon yo‘qolsa, o‘sha qurilmadagi seansni xuddi shu bo‘limdan tugatasiz. Ikki bosqichli parol yoqilgan bo‘lsa, telefonni olgan odam parolni bilmagani uchun akkauntga qayta kira olmaydi.

## Ota-onaga firibgarlar haqida nimani tushuntirish kerak?

- **Asosiy qoida:** Telegram hech qachon ikki bosqichli tekshiruv parolini yoki tasdiqlash kodlarini so‘ramaydi ([Telegram FAQ](https://telegram.org/faq)).
- Kimdir hatto iltimos qilib so‘rasa ham, parol, Telegram kodlari va bank hisob raqamlari berilmaydi.
- «Sizga Premium sovg‘a qildik, kodni ayting», «akkauntingiz bloklanadi», «tekin obuna yutdingiz» kabi xabarlar firibgarlarning odatiy usuli. Premium olish uchun kod umuman kerak emas.
- Odatda telefon raqami faqat uni kontakt sifatida saqlagan odamlarga ko‘rinadi. Ota-onangizga bu sozlamani o‘zgartirmaslikni maslahat bering.
- Notanish odam yozsa, o‘sha ekranning o‘zida uni bloklab, shikoyat qilish mumkin. Noqonuniy kontent uchun barcha Telegram ilovalarida «Report» tugmasi bor.
- Kelishib oling: shubhali xabar kelsa, ota-onangiz hech narsa bosmasdan avval sizga qo‘ng‘iroq qiladi.

Guruhga kim qo‘sha olishi va kim qo‘ng‘iroq qila olishiga oid maxfiylik sozlamalari bu maqolada tasdiqlanmagan. Ularni ilovaning o‘zida ko‘rib chiqing. Xaridda aldanib qolmaslik bo‘yicha qo‘shimcha maslahatlar [firibgarlikdan himoya](/blog/telegram-premium-firibgarlikdan-himoya) maqolasida bor.

## Sovg‘a muddati tugasa nima bo‘ladi va qanday uzaytiriladi?

Sovg‘a qilingan obuna tanlangan muddat tugaguncha ishlaydi, keyin Premium funksiyalari to‘xtaydi. Telefoningizga muddat tugashidan bir necha kun oldin eslatma qo‘yib qo‘ying. Vaqti kelganda keyingi paketni yana botda ota-onangizning username’iga yuborasiz — jarayon birinchi martadagidek.

[Telegram Premium FAQ](https://telegram.org/faq_premium)’ga ko‘ra, sovg‘adan keyin oluvchi o‘z mamlakatidagi obunani o‘zi rasmiylashtirishi ham mumkin. Lekin ilova do‘koni orqali to‘lash ota-ona uchun murakkab bo‘lishi mumkin. Shuning uchun uzaytirishni o‘z zimmangizga olganingiz qulayroq.

## Ko‘p so‘raladigan savollar

### Ota-onamning akkauntiga kirmasdan Premium sovg‘a qilsam bo‘ladimi?

Ha. Botda faqat ularning username’ini kiritasiz, login kodi ham, parol ham so‘ralmaydi. Telefonni qo‘lingizga olish faqat sozlamalarni birga yoqish uchun kerak bo‘ladi.

### Ota-onamda username yo‘q bo‘lsa, Premium’ni qanday yuboraman?

Telefon raqami username o‘rnini bosmaydi. Avval ularning telefonida username yaratib qo‘ying. Boshqa yo‘l bor-yo‘qligini @StarsPaymeeSupport’dan so‘rang.

### Ota-onam chet elda yashaydi — ularga O‘zbekistondan Premium yubora olamanmi?

Ha. Telegram sovg‘a obunalarni global tarif bilan hisoblaydi, shuning uchun ularni istalgan davlatdagi akkauntga yuborish mumkin. Siz so‘mda to‘laysiz, ular hech narsa qilmaydi.

### Premium kelgach ota-onam biror tugmani bosishi yoki kod kiritishi kerakmi?

Username orqali yuborilganda obuna ularning akkauntida o‘zi faollashadi. Kimdir kod so‘rasa, bu firibgarlik belgisi: Telegram kodlarni hech qachon so‘ramaydi.

### Ovozli xabarni matnga o‘girish o‘zbek tilida ishlaydimi?

Telegram funksiya qaysi tillarni qo‘llashini rasman tavsiflamagan. O‘zbekcha ovozli xabarni birga matnga o‘girib, natijasini o‘zingiz tekshirib ko‘ring.

### Premium bilan kanallardagi barcha reklama yo‘qoladimi?

Faqat Telegram’ning rasmiy homiylik xabarlari yo‘qoladi. Kanal egasi oddiy post qilib joylagan reklama Premium bilan ham ko‘rinaveradi.

### Shrift kattaligini o‘zgartirish uchun Premium kerakmi?

Yo‘q, matn o‘lchamini Telegram’da har kim o‘zgartira oladi. Aniq menyu yo‘li rasmiy manbada ko‘rsatilmagan, shuning uchun sozlamalarni ota-onangizning telefonida birga qarab chiqing.

### Ota-onamga qaysi paketni olgan ma’qul: 3, 6 yoki 12 oy?

Avval sinab ko‘rmoqchi bo‘lsangiz, 3 oylik paketni oling. Ota-onangiz Telegram’dan har kuni foydalansa, 12 oylik paket eng tejamkori, 6 oylik esa eng ko‘p tanlanadigan o‘rta variant.`,
    ru: `## Как подарить Telegram Premium родителям?

Для этого нужно знать только username родителей в Telegram. В боте вы выбираете пакет, указываете их username как получателя и платите в сумах. Брать их телефон и входить в аккаунт не нужно.

1. Откройте профиль мамы или папы в Telegram и скопируйте username — имя, которое начинается с @.
2. Откройте бот [@premiumtg_uzbot](https://t.me/premiumtg_uzbot).
3. Выберите пакет на 3, 6 или 12 месяцев.
4. Укажите username родителей как получателя и сверьте его по буквам.
5. Оплатите через Click, Payme, Paynet или Uzum Bank.
6. Сохраните чек об оплате.

Ни код входа, ни пароль бот не запрашивает. После оплаты подписка активируется автоматически за 10 секунд. Зарубежная карта не нужна, платёж проходит в сумах. Цену и способы оплаты, которые работают сейчас, проверьте в боте перед покупкой.

Как вообще дарят Premium, в том числе другу, рассказано в статье [как подарить Premium](/blog/telegram-premium-sovga-qilish).

### Способ внутри Telegram

Если у вас самих есть Premium, откройте профиль родителей и отправьте им предоплаченную подписку на 3, 6 или 12 месяцев. Согласно [FAQ Telegram Premium](https://telegram.org/faq_premium), предоплаченные подписки продаются со скидкой.

### Если родители живут за границей

Это не помеха. Подарочные подписки считаются по глобальному тарифу, поэтому их можно отправить пользователю в любой стране ([FAQ Telegram Premium](https://telegram.org/faq_premium)). Из Ташкента вы точно так же, по username, отправите подарок маме в Москву или Сеул.

## Что проверить перед подарком: username и пакет

Username — это имя в профиле, которое начинается с @. Номер телефона его не заменяет. Часто именно на этом шаге оказывается, что у родителей username вообще нет. Тогда до заказа создайте его вместе на их телефоне. Можно ли обойтись без username, спросите в боте или у поддержки.

Частая ошибка — отправить подарок на похожий username, который отличается одной буквой или нижним подчёркиванием. Перед оплатой откройте профиль и убедитесь, что имя и фото принадлежат вашим родителям.

Пакет выбирайте по тому, насколько активно родители пользуются Telegram:

| Пакет | Цена | Кому подойдёт |
|---|---|---|
| 3 месяца | ${narx(3)} | Если хотите сначала попробовать |
| 6 месяцев | ${narx(6)} | Самый популярный вариант |
| 12 месяцев | ${narx(12)} | Самый выгодный: для родителей, которые заходят в Telegram каждый день |

Пакеты, которые отправляют по username, начинаются с 3 месяцев. Если нужна именно подписка на 1 месяц, есть отдельная услуга «вход в аккаунт». Её цену уточните в боте. Но в этом случае оператор заходит в аккаунт, поэтому для родителей проще пакет по username. Помесячное сравнение пакетов есть в статье [пакеты на 3, 6 и 12 месяцев](/blog/telegram-premium-3-6-12-oy-qaysi-paket).

## Как родители узнают о подарке и где это проверить?

Предупредите родителей заранее: Premium включится в их аккаунте сам, и для этого никому не нужно сообщать код или пароль. Тогда они не попадутся на сообщение вроде «вам пришёл Premium, назовите код».

Проще всего проверить подарок так: вместе попробуйте какую-нибудь функцию Premium, например расшифруйте ваше голосовое сообщение в текст. Если функция не появилась, проверьте три вещи:

- родители сидят именно в том аккаунте, на который отправлен подарок (на телефоне может быть несколько аккаунтов);
- приложение Telegram обновлено;
- в заказе username указан правильно.

Если вам или родителям пришла подарочная ссылка (код), порядок активации описан в статье [как активировать подарочный код](/blog/telegram-premium-sovga-kodi-faollashtirish).

Если оплата прошла, а подписка не пришла, не платите повторно. Отправьте чек, username и время оплаты в поддержку [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport).

## Чем родителям поможет расшифровка голосовых и видеосообщений?

В списке функций в [FAQ Telegram Premium](https://telegram.org/faq_premium) есть преобразование голосовых сообщений в текст. Такая же функция указана и для видеосообщений — круглых видео.

Родителям это пригодится в разных ситуациях:

- чтобы прочитать длинное голосовое на шумном базаре или в транспорте, а не слушать его;
- там, где нельзя включить звук погромче: в больнице, на собрании или в мечети;
- если слух стал хуже, чтобы следить за сказанным глазами.

В первый раз покажите функцию сами: расшифруйте вместе ваше голосовое. Какие языки она распознаёт и насколько точно, в официальном источнике не описано. Поэтому сами проверьте, как она справляется с сообщениями на узбекском. Подробнее — в статье [расшифровка голосовых сообщений в текст](/blog/telegram-ovozli-xabarni-matnga-aylantirish).

## Исчезнет ли с Premium вся реклама?

Нет, не вся. Спонсорские сообщения, которые показывает сам Telegram, скрываются, а реклама от админов каналов остаётся. Официальные спонсорские сообщения (Sponsored Messages) — это минималистичная реклама без таргетинга ([FAQ Telegram Premium](https://telegram.org/faq_premium)).

| Тип рекламы | С Premium |
|---|---|
| Официальные спонсорские сообщения Telegram | Скрываются |
| Реклама, которую админ канала опубликовал обычным постом | Остаётся: Telegram её не контролирует |

Объясните это родителям заранее. Иначе они увидят рекламный пост в канале и решат, что «Premium не работает». Помогите им выйти из каналов, где много рекламы, или выключить в них звук.

## Что настроить, чтобы текст был крупнее и понятнее?

- **Размер шрифта.** Размер текста сообщений в Telegram можно было менять с самого начала. А после обновления конца 2019 года шрифт можно увеличить во всём приложении ([блог Telegram](https://telegram.org/blog/verifiable-apps-and-more)). Это не функция Premium, она доступна всем.
- **Где её найти.** Точный путь в меню в официальном источнике не указан и может отличаться в разных версиях приложения. Пройдитесь вместе по настройкам Telegram на телефоне родителей и выставьте такой размер текста, при котором им удобно читать.
- **Перевод.** В списке функций Premium есть перевод чатов и каналов в реальном времени ([FAQ Telegram Premium](https://telegram.org/faq_premium)). Пригодится, если родители читают новостные каналы на русском или английском.
- **Кнопка перевода и другие настройки.** Часть из них включается вручную. Какие именно, смотрите в статье [что настроить после покупки Premium](/blog/premium-olgandan-keyin-sozlamalar).

Специального режима Telegram для пожилых или «режима доступности» в официальных источниках мы не нашли. Поэтому и не обещаем, что он есть.

## Как защитить аккаунт родителей?

Раз телефон уже у вас в руках, заодно настройте безопасность аккаунта. Premium для этого не нужен.

1. Включите двухэтапную проверку: Settings > Privacy and Security > 2-Step Verification. Согласно [FAQ Telegram](https://telegram.org/faq), после этого для входа в аккаунт понадобятся и SMS-код, и пароль.
2. Выберите пароль, который родители запомнят, а посторонний не подберёт. Посоветуйте записать его на бумаге и хранить в надёжном месте. Должны ли знать пароль и вы, решите всей семьёй.
3. Проверьте активные сеансы: Settings > Devices (или Privacy & Security > Active Sessions). Завершите сеансы на незнакомых или старых устройствах.
4. Если телефон потеряется, сеанс на нём завершают в том же разделе. Если пароль двухэтапной проверки включён, тот, у кого оказался телефон, не сможет снова войти в аккаунт: пароля он не знает.

## Что объяснить родителям о мошенниках?

- **Главное правило:** Telegram никогда не просит пароль двухэтапной проверки или коды подтверждения ([FAQ Telegram](https://telegram.org/faq)).
- Пароли, коды Telegram и номера банковских счетов не сообщают никому, даже если просят очень вежливо.
- Сообщения вроде «мы подарили вам Premium, назовите код», «ваш аккаунт заблокируют» или «вы выиграли подписку» — привычный приём мошенников. Для получения Premium никакой код не нужен.
- По умолчанию номер телефона видят только люди из контактов. Посоветуйте родителям не менять эту настройку.
- Если пишет незнакомец, его можно заблокировать и пожаловаться на него прямо на том же экране. Для незаконного контента во всех приложениях Telegram есть кнопка «Report».
- Договоритесь: если пришло подозрительное сообщение, родители ничего не нажимают и сначала звонят вам.

Настройки конфиденциальности, которые определяют, кто может добавлять в группы и звонить, в этой статье не подтверждены. Посмотрите их в самом приложении. Как не попасться на обман при покупке, читайте в статье [защита от мошенников](/blog/telegram-premium-firibgarlikdan-himoya).

## Что будет, когда подарок закончится, и как его продлить?

Подаренная подписка работает до конца выбранного срока, потом функции Premium отключаются. Поставьте себе напоминание за несколько дней до окончания. Когда придёт время, снова отправьте следующий пакет через бот на username родителей — всё так же, как в первый раз.

Согласно [FAQ Telegram Premium](https://telegram.org/faq_premium), после подарка получатель может и сам оформить подписку в своей стране. Но платить через магазин приложений родителям может быть сложно. Поэтому удобнее, если продление возьмёте на себя вы.

## Часто задаваемые вопросы

### Можно ли подарить Premium родителям, не заходя в их аккаунт?

Да. В боте вы указываете только их username, ни код входа, ни пароль не нужны. Телефон родителей понадобится, только чтобы вместе включить настройки.

### У родителей нет username — как отправить им Premium?

Номер телефона username не заменяет. Сначала создайте username на их телефоне. Есть ли другой вариант, спросите в @StarsPaymeeSupport.

### Родители живут за границей — смогу ли я отправить им Premium из Узбекистана?

Да. Telegram считает подарочные подписки по глобальному тарифу, поэтому их можно отправить на аккаунт в любой стране. Вы платите в сумах, а родителям ничего делать не нужно.

### Нужно ли родителям что-то нажимать или вводить код, когда придёт Premium?

При отправке по username подписка сама включается в их аккаунте. Если кто-то просит код, это признак мошенничества: Telegram никогда не запрашивает коды.

### Работает ли расшифровка голосовых на узбекском языке?

Какие языки поддерживает функция, Telegram официально не указал. Расшифруйте вместе голосовое на узбекском и сами посмотрите на результат.

### С Premium пропадёт вся реклама в каналах?

Пропадут только официальные спонсорские сообщения Telegram. Реклама, которую владелец канала публикует обычным постом, будет видна и с Premium.

### Нужен ли Premium, чтобы увеличить шрифт?

Нет, размер текста в Telegram может менять любой. Точный путь в меню официальный источник не указывает, поэтому пройдитесь по настройкам на телефоне родителей вместе.

### Какой пакет лучше взять родителям: на 3, 6 или 12 месяцев?

Чтобы сначала попробовать, подойдёт пакет на 3 месяца. Если родители заходят в Telegram каждый день, выгоднее всего 12 месяцев, а 6 месяцев — средний вариант, который выбирают чаще всего.`,
  },
};
