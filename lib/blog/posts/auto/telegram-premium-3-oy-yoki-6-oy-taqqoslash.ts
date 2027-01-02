// Avtoblogyoz yasagan maqola (2027-01-02). Niyat: Telegram Premium sotib olishni rejalashtirgan o‘zbek foydalanuvchisi 3 oylik va 6 oylik paket o‘rtasidagi farqni, 6 oylik uchun qancha qo‘shimcha to‘lashini va bu qo‘shimcha o‘zini oqlaydimi, deb qidiradi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/faq_premium/
//   https://core.telegram.org/bots/api/methods/giftpremiumsubscription.md
import type { BlogPost } from "@/lib/blog/types";
import { PREMIUM_PLANS, formatSom } from "@/lib/site";

const narx = (oy: number) => formatSom(PREMIUM_PLANS.find((p) => p.months === oy)?.price ?? 0);

export const post: BlogPost = {
  slug: "telegram-premium-3-oy-yoki-6-oy-taqqoslash",
  date: "2027-01-02",
  reviewed: "2027-01-02",
  category: "amaliy",
  priority: 0.7,
  title: { uz: "Telegram Premium 3 oy yoki 6 oy: qancha qo‘shimcha to‘lasiz?", ru: "Telegram Premium: 3 месяца или 6 месяцев — сколько доплатите?" },
  excerpt: { uz: `6 oylik paket 3 oylikdan 56 100 so‘m qimmat: ${narx(6)} va ${narx(3)}. Buning evaziga muddat ikki barobar uzayadi, oyiga to‘lov esa ≈17 300 so‘mga arzon — 6 oylikda oyiga 36 000, 3 oylikda 53 300 so‘m.`, ru: `6-месячный пакет дороже 3-месячного на 56 100 сум: ${narx(6)} и ${narx(3)}. Зато срок вдвое больше, а в месяц — 36 000 сум против 53 300 сум, экономия около 17 300 сум.` },
  keywords: ["telegram premium 3 oy yoki 6 oy","6 oylik premiumga qancha qo'shiladi","telegram premium yarim yil foydasi","telegram premium 3 oylik narxi","telegram premium 6 oylik narxi","premium paket tanlash","Telegram Premium на 3 или 6 месяцев","сколько доплатить за полгода премиума","сравнить тарифы тг премиум","telegram premium narxlari 2026","oylik to'lov premium","telegram premium uzaytirish narxi"],
  related: ["telegram-premium-3-6-12-oy-qaysi-paket","telegram-premium-narxi-2026","telegram-premium-arzon-sotib-olish","telegram-premium-uzaytirish"],
  sources: [{"url":"https://telegram.org/faq_premium/","title":"Telegram Premium FAQ"},{"url":"https://core.telegram.org/bots/api/methods/giftpremiumsubscription.md","title":"giftPremiumSubscription (Telegram Bot API)"}],
  content: {
    uz: `Joriy narxlarda 6 oylik paket 3 oylikdan 56 100 so‘m qimmat: ${narx(6)} va ${narx(3)}. Buning evaziga muddat ikki barobar uzayadi, oyiga to‘lov esa ≈17 300 so‘mga arzon — 6 oylikda oyiga 36 000, 3 oylikda 53 300 so‘m. Qaysi biri foydali, foydalanish rejasiga bog‘liq.

## 3 oylik va 6 oylik Premium o‘rtasidagi farq nimada?

Imtiyozlar to‘plami muddatga bog‘lanmaydi: 3 oylik ham, 6 oylik ham to‘liq Premium beradi. Bunga reklamasiz lenta, 4 GB gacha fayl yuborish, tezkor yuklash, ovozli va video xabarlarni matnga aylantirish, ikki barobar oshgan limitlar, premium stiker va emojilar, emoji-status, chat va kanallarni real vaqtda tarjima qilish kiradi. Bu ro‘yxat [Telegram’ning rasmiy FAQ sahifasida](https://telegram.org/faq_premium/) keltirilgan va obuna muddatiga qarab o‘zgarmaydi.

Demak, tanlov faqat ikki narsaga ta’sir qiladi: obuna qancha vaqt amal qiladi va buning uchun qancha to‘lanadi. Funksiyalar soni yoki sifati bo‘yicha 6 oylik paket 3 oylikdan hech narsasi bilan ustun emas.

Premium akkauntga bog‘lanadi, qurilmaga emas: bitta obuna bilan telefonda, kompyuterda, planshetda va Telegram Web’da birdek foydalanasiz. Alohida qurilma uchun alohida to‘lov yo‘q.

Muddatlar to‘plami ham cheklangan: Telegram sovg‘a obunasini faqat 3, 6 yoki 12 oyga yuboradi, boshqa variant yo‘q. Shu sababli bir oylik paket ham uchramaydi.

## 6 oylik uchun qancha qo‘shimcha to‘lanadi?

| Paket | To‘liq narx | Oyiga tushadigan summa | 3 oylikka nisbatan oyiga tejov |
|---|---|---|---|
| 3 oy | ${narx(3)} | 53 300 so‘m | — |
| 6 oy | ${narx(6)} | 36 000 so‘m | 17 300 so‘m |
| 12 oy | ${narx(12)} | ≈32 333 so‘m | 20 967 so‘m |

6 oylik paket uchun qo‘shimcha to‘lov — 56 100 so‘m. Bu shunchaki ikki paket narxi orasidagi farq: ${narx(6)} − ${narx(3)}.

Muhim nuqta: bu summa «yo‘qolgan» pul emas, u ikki barobar uzun muddatga to‘lanadi. Savol boshqa joyda — shu yarim yil davomida Premiumdan haqiqatan foydalanasizmi?

Yakuniy summani bot to‘lovdan oldin ko‘rsatadi, shuning uchun paketni tanlaganingizda aniq raqamni ekranda ko‘rasiz. Narxlar o‘zgarsa, farq ham o‘zgaradi: [2026-yil narxlari haqidagi maqolada](/blog/telegram-premium-narxi-2026) joriy raqamlarni yonma-yon qo‘yish mumkin.

## Qo‘shimcha 56 100 so‘m o‘zini oqlaydimi?

Oyiga hisoblanganda 6 oylik aniq arzon: 3 oylikda ≈53 300 so‘m, 6 oylikda 36 000 so‘m. Ya’ni har oy uchun ≈17 300 so‘m kam to‘lanadi.

Shartli misol: Telegramdan yarim yil foydalanishni rejalashtirdingiz va ikki marta 3 oylik paket oldingiz. Jami ${narx(3)} × 2 = 319 800 so‘m chiqadi. Bitta 6 oylik paket esa ${narx(6)} — 103 800 so‘m arzon. Aniq yarim yillik rejada 6 oylik paket foydaliroq.

Teskari holat ham bor. Agar uch oylikdan keyin Premium kerak bo‘lmasa, oldindan to‘langan qo‘shimcha muddat ishlatilmay qolishi mumkin. Uch oyda qiziqishingiz so‘nishi ehtimoli yuqori bo‘lsa, 3 oylikdan boshlash xavfsizroq.

Rasmiy tarifda ham xuddi shu mantiq bor. Bot API hujjatida sovg‘a obunasi uchun 3 oy — 1 000 Stars, 6 oy — 1 500 Stars, 12 oy — 2 500 Stars belgilangan; oyiga hisoblanganda bu ≈333, 250 va ≈208 Stars. [Telegram FAQ’sida](https://telegram.org/faq_premium/) esa oldindan to‘langan obunalar chegirmali narxda sotilishi, yillik obunalarda chegirma sezilarli ekani yozilgan.

Qisqa muddat uchun xarajatni yanada tushirish kerak bo‘lsa, [arzon sotib olish yo‘llari](/blog/telegram-premium-arzon-sotib-olish) haqidagi maqolada qo‘shimcha imkoniyatlar ko‘rsatilgan.

## 3 oylik paket kimga to‘g‘ri keladi?

- Premiumni endi sinab ko‘rayotganlarga: uch oyda qaysi funksiyalar haqiqatan kerakligi amalda ko‘rinadi.
- Foydalanish mavsumiy bo‘lganlarga: masalan, faqat o‘qish davrida yoki qisqa loyiha davomida faol bo‘lsangiz.
- Muddatni qisqa ushlab turishni xohlaganlarga: uch oydan keyin to‘lovni takrorlamaslik imkoni bor.
- Bir oylik variant qidirayotganlarga: 1 oylik paket yo‘q, shuning uchun eng qisqa muddat — 3 oy.

Bu yerda bir tafsilot muhim: muddat tugashi akkauntni bloklamaydi. Telegram FAQ’siga ko‘ra, joriy to‘lov davri tugagach Premium imtiyozlari amal qilishdan to‘xtaydi, xolos.

## 6 oylik paket kimga foydali?

- Telegramni har kuni ishlatadiganlarga: ko‘p kanal o‘qiydigan, yirik fayl yuboradigan va ovozli xabarlarni matnga aylantirib oladigan foydalanuvchiga.
- Ikki marta 3 oylik olish o‘rniga bir marta to‘lashni xohlaganlarga: jami 103 800 so‘m tejaladi.
- Uzaytirishni kuzatib yurishni istamaganlarga: yarim yilda bir marta to‘lov qilinadi, oradagi muddat «bo‘sh» qolmaydi.
- Oylik xarajatni rejalashtiradiganlarga: oyiga ≈36 000 so‘m 3 oylikdagi ≈53 300 so‘mdan sezilarli past.

Agar Telegram ish quroli bo‘lsa, undan uzoqroq muddatni tanlash mantiqan to‘g‘ri: 12 oylik paket oyiga ≈32 333 so‘mga tushadi. Uch paketning to‘liq taqqoslanishi [3, 6 va 12 oylik paketlar haqidagi maqolada](/blog/telegram-premium-3-6-12-oy-qaysi-paket) bor.

## To‘lov usuli summani qanday o‘zgartiradi?

| To‘lov usuli | 3 oy | 6 oy | Farq |
|---|---|---|---|
| QR yoki Uzcard/Humo kartadan o‘tkazma | ${narx(3)} | ${narx(6)} | 56 100 so‘m |
| СБП (Rossiya banklari), +3% | 164 700 so‘m | 222 500 so‘m | 57 800 so‘m |
| Click, Payme, Paynet, Uzum Bank, +12% | 179 100 so‘m | 241 900 so‘m | 62 800 so‘m |

Karta orqali o‘tkazmada qo‘shimcha haq yo‘q, shuning uchun farq eng kichik bo‘ladi. Komissiyali usulda ikkala paket ham qimmatlashadi va farq ham oshadi: Click yoki Payme orqali 6 oylik uchun 62 800 so‘m ko‘proq to‘lanadi. Alif, DC va Eskhata (Tojikiston) kartalari ham +12% guruhiga kiradi.

Ayni paytda ishlayotgan usullarni bot buyurtma vaqtida ko‘rsatadi. To‘lov so‘mda amalga oshiriladi — xorijiy karta kerak emas.

## Buyurtma qanday beriladi?

1. [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) ga o‘ting va paketni tanlang: 3, 6 yoki 12 oy.
2. Qabul qiluvchining username’ini kiriting — o‘zingizniki yoki sovg‘a oluvchiniki.
3. Mavjud to‘lov usulini tanlab, yakuniy summani tekshirib to‘lang.
4. To‘lov tasdiqlangach buyurtma holatini kuzatib turing.

Buyurtmada username yetarli: akkauntga kirilmaydi, login kodi yoki parol so‘ralmaydi. To‘lov tasdiqlangach Premium odatda 5 soniyadan 2 daqiqagacha ulanadi. Pul yechilib, obuna kelmasa, avval buyurtma holati va username tekshiriladi, keyin chek bilan [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport) ga yoziladi.

## Muddat tugasa yoki uzaytirish kerak bo‘lsa nima qilinadi?

To‘lov butun muddat uchun bir marta qilinadi: bot avtomatik uzaytirmaydi va kartadan oyma-oy pul yechmaydi. Bu kutilmagan xarajat bo‘lmasligini bildiradi, lekin uzaytirishni o‘zingiz kuzatishingiz kerak.

Uzaytirish uchun botda yangi paket olinadi. Muddatlarning qanday qo‘shilishini botda tekshiring — avtomatik yangilanishni kutmaslik kerak. Bu mavzu [Premium’ni uzaytirish haqidagi maqolada](/blog/telegram-premium-uzaytirish) batafsil yoritilgan.

## Boshqa odamga sovg‘a qilinsa tanlov o‘zgaradimi?

Yo‘q, mantiq bir xil: sovg‘a obunasi ham 3, 6 yoki 12 oy muddatda yuboriladi. Oluvchining username’i yetarli, undan hech narsa talab qilinmaydi.

Ikki nuqta farq qiladi. Birinchisi, sovg‘a qilingan obunalar global tarifdan foydalanadi, shuning uchun istalgan mamlakatdagi akkauntga yuboriladi. Ikkinchisi, rasmiy Stars tarifida 6 oylik sovg‘a 3 oylikdan 500 Stars qimmat — 1 500 va 1 000 Stars.

Sovg‘a jarayoni, muddatni tanlash va oluvchiga boradigan tabrik xabari haqida [sovg‘a qilish bo‘yicha qo‘llanma](/blog/telegram-premium-sovga-qilish)da yozilgan.

## Ko‘p so‘raladigan savollar

### 6 oylik Premium 3 oylikdan qancha qimmat?

Joriy narxlarda farq 56 100 so‘m: 3 oy uchun ${narx(3)}, 6 oy uchun ${narx(6)}. Bu summani bot paket tanlanayotganda va to‘lovdan oldin ko‘rsatadi.

### 3 oylik va 6 oylik Premium imkoniyatlari bir xilmi?

Ha, imtiyozlar to‘plami muddatga bog‘lanmaydi. Reklamasiz lenta, 4 GB fayl, transkripsiya va boshqa funksiyalar ikkala paketda ham to‘liq ishlaydi — farq faqat muddat va narxda.

### 1 oylik Premium paketi bormi?

Yo‘q. Eng qisqa tanlov 3 oy, chunki sovg‘a obunasi shu muddatdan boshlanadi — bir oylik paket yuborilmaydi.

### 6 oylik paketni bo‘lib to‘lash mumkinmi?

To‘lov butun muddat uchun bir marta qilinadi, bot kartadan oyma-oy pul yechmaydi. Bo‘lib to‘lash kerak bo‘lsa, ikki marta 3 oylik olish mumkin, lekin bu qimmatroqqa tushadi.

### Click yoki Payme bilan to‘lasam farq qancha oshadi?

Click, Payme, Paynet va Uzum Bank usulida narxga +12% qo‘shiladi: 3 oy — 179 100 so‘m, 6 oy — 241 900 so‘m. Ya’ni farq 62 800 so‘mga chiqadi.

### Premium muddati tugagach nima bo‘ladi?

Telegram FAQ’siga ko‘ra, joriy to‘lov davri tugagach Premium imtiyozlari amal qilishdan to‘xtaydi. Akkaunt ishlashda davom etadi, muddatni botda yangi paket bilan uzaytirish mumkin.

### 3 oylik olib, keyin 6 oylikka o‘tsa bo‘ladimi?

Muddatlarning qanday qo‘shilishini botda tekshiring. Faqat esda tuting: ikki marta 3 oylik olish jami 319 800 so‘mga tushadi, bu bitta 6 oylikdan 103 800 so‘m qimmat.

### Premium qaysi qurilmalarda ishlaydi?

Bitta obuna akkaunt doirasidagi barcha qurilmalarni qamrab oladi: telefon, kompyuter, planshet va veb-versiya bir vaqtda foydalanadi. Har bir qurilma uchun alohida to‘lov talab qilinmaydi.`,
    ru: `В текущих ценах 6-месячный пакет дороже 3-месячного на 56 100 сум: ${narx(6)} и ${narx(3)}. Зато срок увеличивается вдвое, а месячный платёж дешевле примерно на 17 300 сум — 36 000 сум в месяц за 6 месяцев против 53 300 сум за 3 месяца. Что выгоднее, зависит от вашего плана использования.

## Чем отличается 3-месячный Premium от 6-месячного?

Набор привилегий не зависит от срока: и 3, и 6 месяцев дают полный Premium. В него входят лента без рекламы, отправка файлов до 4 ГБ, ускоренная загрузка, перевод голосовых и видеосообщений в текст, удвоенные лимиты, премиум-стикеры и эмодзи, эмодзи-статус, перевод чатов и каналов в реальном времени. Этот список приведён в [официальном FAQ Telegram](https://telegram.org/faq_premium/) и не меняется в зависимости от срока подписки.

Значит, выбор влияет только на две вещи: как долго действует подписка и сколько за неё платить. По количеству или качеству функций 6-месячный пакет ничем не превосходит 3-месячный.

Premium привязан к аккаунту, а не к устройству: одна подписка работает на телефоне, компьютере, планшете и в Telegram Web. Отдельной платы за устройство нет.

Набор сроков тоже ограничен: Telegram отправляет подарочную подписку только на 3, 6 или 12 месяцев, другого варианта нет. Поэтому и месячного пакета не бывает.

## Сколько доплачивают за 6 месяцев?

| Пакет | Полная цена | Сумма в месяц | Экономия в месяц против 3 месяцев |
|---|---|---|---|
| 3 месяца | ${narx(3)} | 53 300 сум | — |
| 6 месяцев | ${narx(6)} | 36 000 сум | 17 300 сум |
| 12 месяцев | ${narx(12)} | ≈32 333 сум | 20 967 сум |

Доплата за 6-месячный пакет — 56 100 сум. Это просто разница между ценами двух пакетов: ${narx(6)} − ${narx(3)}.

Важный момент: эти деньги не «теряются», они оплачивают вдвое более длинный срок. Вопрос в другом — будете ли вы реально пользоваться Premium все эти полгода?

Итоговую сумму бот показывает до оплаты, поэтому при выборе пакета вы увидите точное число на экране. Если цены изменятся, разница тоже изменится: в [статье о ценах 2026 года](/blog/telegram-premium-narxi-2026) можно сравнить текущие цифры рядом.

## Окупается ли доплата в 56 100 сум?

В пересчёте на месяц 6-месячный пакет явно дешевле: около 53 300 сум за 3 месяца и 36 000 сум за 6 месяцев. То есть каждый месяц вы платите примерно на 17 300 сум меньше.

Условный пример: вы планируете пользоваться Telegram полгода и дважды берёте 3-месячный пакет. Итого ${narx(3)} × 2 = 319 800 сум. Один 6-месячный пакет — ${narx(6)}, это на 103 800 сум дешевле. При чётком полугодовом плане 6-месячный пакет выгоднее.

Бывает и обратная ситуация. Если через три месяца Premium больше не нужен, заранее оплаченный дополнительный срок может остаться неиспользованным. Если вероятность, что интерес угаснет за три месяца, высока, безопаснее начать с 3 месяцев.

В официальном тарифе та же логика. В документации Bot API подарочная подписка стоит 1 000 Stars за 3 месяца, 1 500 Stars за 6 месяцев и 2 500 Stars за 12 месяцев; в пересчёте на месяц это примерно 333, 250 и 208 Stars. В [FAQ Telegram](https://telegram.org/faq_premium/) сказано, что предоплаченные подписки продаются со скидкой, а годовые — со значительной скидкой.

Если нужно ещё снизить расходы на короткий срок, дополнительные варианты собраны в статье [о недорогих способах покупки](/blog/telegram-premium-arzon-sotib-olish).

## Кому подходит 3-месячный пакет?

- Тем, кто только пробует Premium: за три месяца на практике видно, какие функции действительно нужны.
- Тем, у кого использование сезонное: например, если вы активны только в период учёбы или короткого проекта.
- Тем, кто хочет держать срок коротким: через три месяца можно не повторять платёж.
- Тем, кто ищет месячный вариант: 1-месячного пакета нет, поэтому самый короткий срок — 3 месяца.

Здесь важна одна деталь: окончание срока не блокирует аккаунт. Согласно FAQ Telegram, после окончания текущего оплаченного периода привилегии Premium просто перестают действовать.

## Кому выгоден 6-месячный пакет?

- Тем, кто пользуется Telegram каждый день: читает много каналов, отправляет крупные файлы и переводит голосовые сообщения в текст.
- Тем, кто хочет заплатить один раз вместо двух платежей по 3 месяца: в сумме экономия 103 800 сум.
- Тем, кто не хочет следить за продлением: платёж раз в полгода, и в промежутке срок не «пустует».
- Тем, кто планирует месячные расходы: примерно 36 000 сум в месяц заметно ниже 53 300 сум при 3-месячном пакете.

Если Telegram — рабочий инструмент, выбирать более длительный срок логично: 12-месячный пакет обходится примерно в 32 333 сум в месяц. Полное сравнение трёх пакетов есть в [статье о пакетах на 3, 6 и 12 месяцев](/blog/telegram-premium-3-6-12-oy-qaysi-paket).

## Как способ оплаты меняет сумму?

| Способ оплаты | 3 месяца | 6 месяцев | Разница |
|---|---|---|---|
| QR или перевод с карты Uzcard/Humo | ${narx(3)} | ${narx(6)} | 56 100 сум |
| СБП (российские банки), +3% | 164 700 сум | 222 500 сум | 57 800 сум |
| Click, Payme, Paynet, Uzum Bank, +12% | 179 100 сум | 241 900 сум | 62 800 сум |

При переводе с карты дополнительной платы нет, поэтому разница минимальна. При способе с комиссией оба пакета дорожают, и разница тоже растёт: через Click или Payme за 6 месяцев придётся заплатить на 62 800 сум больше. Карты Alif, DC и Eskhata (Таджикистан) тоже входят в группу +12%.

Актуальные способы бот показывает при оформлении заказа. Оплата проходит в сумах — иностранная карта не нужна.

## Как оформить заказ?

1. Перейдите в [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) и выберите пакет: 3, 6 или 12 месяцев.
2. Укажите username получателя — свой или того, кому дарите.
3. Выберите доступный способ оплаты, сверьте итоговую сумму и оплатите.
4. После подтверждения оплаты следите за статусом заказа.

В заказе достаточно username: в аккаунт не входят, код входа или пароль не запрашивают. После подтверждения оплаты Premium обычно подключается от 5 секунд до 2 минут. Если деньги списались, а подписка не пришла, сначала проверьте статус заказа и username, затем напишите с чеком в [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport).

## Что делать, когда срок заканчивается или нужно продлить?

Оплата проходит один раз за весь срок: бот не продлевает автоматически и не списывает деньги с карты ежемесячно. Это значит, что неожиданных расходов не будет, но за продлением нужно следить самому.

Для продления в боте берут новый пакет. Как именно суммируются сроки, проверьте в боте — не стоит рассчитывать на автоматическое обновление. Эта тема подробно разобрана в [статье о продлении Premium](/blog/telegram-premium-uzaytirish).

## Меняется ли выбор, если даришь другому человеку?

Нет, логика та же: подарочная подписка тоже отправляется на 3, 6 или 12 месяцев. Достаточно username получателя, от него ничего не требуется.

Отличаются два момента. Во-первых, подарочные подписки используют глобальный тариф, поэтому их можно отправить на аккаунт в любой стране. Во-вторых, в официальном тарифе Stars 6-месячная подарочная подписка дороже 3-месячной на 500 Stars — 1 500 и 1 000 Stars.

О процессе дарения, выборе срока и поздравительном сообщении получателю написано в [руководстве по подарочной подписке](/blog/telegram-premium-sovga-qilish).

## Часто задаваемые вопросы

### На сколько 6-месячный Premium дороже 3-месячного?

При текущих ценах разница — 56 100 сум: ${narx(3)} за 3 месяца и ${narx(6)} за 6 месяцев. Эту сумму бот показывает при выборе пакета и до оплаты.

### Одинаковы ли возможности 3-месячного и 6-месячного Premium?

Да, набор привилегий не зависит от срока. Лента без рекламы, файлы до 4 ГБ, транскрипция и другие функции полностью работают в обоих пакетах — разница только в сроке и цене.

### Есть ли 1-месячный пакет Premium?

Нет. Минимальный вариант — 3 месяца, потому что подарочная подписка начинается с этого срока; 1-месячный пакет не отправляется.

### Можно ли оплатить 6-месячный пакет частями?

Оплата проходит один раз за весь срок, бот не списывает деньги с карты ежемесячно. Если нужно разделить платежи, можно дважды взять 3-месячный пакет, но это обойдётся дороже.

### Насколько вырастет разница, если платить через Click или Payme?

В способах Click, Payme, Paynet и Uzum Bank к цене добавляется +12%: 3 месяца — 179 100 сум, 6 месяцев — 241 900 сум. Разница вырастает до 62 800 сум.

### Что произойдёт, когда срок Premium закончится?

Согласно FAQ Telegram, после окончания текущего оплаченного периода привилегии Premium перестают действовать. Аккаунт продолжает работать, срок можно продлить новым пакетом в боте.

### Можно ли сначала взять 3 месяца, а потом перейти на 6?

Как именно суммируются сроки, проверьте в боте. Но помните: два раза по 3 месяца в сумме стоят 319 800 сум, это на 103 800 сум дороже одного 6-месячного пакета.

### На каких устройствах работает Premium?

Одна подписка охватывает все устройства внутри аккаунта: телефон, компьютер, планшет и веб-версию. Отдельная плата за каждое устройство не требуется.`,
  },
};
