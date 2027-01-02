// Avtoblogyoz yasagan maqola (2027-01-02). Niyat: Premiumi allaqachon faol bo‘lgan odam «yana sovg‘a qilsam muddat qo‘shiladimi yoki yo‘qoladimi» deb qidiradi.
// Faktlar tekshirilgan manbalar:
//   https://core.telegram.org/api/premium
//   https://telegram.org/faq_premium/
//   https://telegram.org/tos/de
import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "faol-premiumga-yana-sovga-qilish",
  date: "2027-01-02",
  reviewed: "2027-01-02",
  category: "amaliy",
  priority: 0.7,
  title: { uz: "Premiumi bor odamga yana Premium sovg‘a qilish: muddat qo‘shiladimi?", ru: "Подарить Telegram Premium тому, у кого он уже есть: прибавится ли срок?" },
  excerpt: { uz: `Sovg‘a yuborish mumkin, lekin faol obuna ustiga muddat qo‘shilishi oldindan aniq aytilmagan. To‘lovdan oldin paket, username va muddat hisobini aniqlashtiring.`, ru: `Подарить Premium можно, но прибавится ли срок к активной подписке — заранее нигде не сказано. Перед оплатой уточните пакет, username и порядок расчёта срока.` },
  keywords: ["premiumi bor odamga premium sovg‘a qilish","aktiv premiumga sovg‘a","premium ustiga premium olish","telegram premium sovg‘a muddat qo‘shiladimi","faol obunaga premium sovg‘a qilish","telegram premium sovg‘a 3 6 12 oy","подарить премиум если уже есть подписка","суммируется ли Telegram Premium","можно ли добавить месяцы тг премиум","подарить телеграм премиум другу с активной подпиской","telegram premium sovg‘a boost","premiumtg sovg‘a qilish"],
  related: ["telegram-premium-sovga-qilish","telegram-premium-uzaytirish","telegram-premium-3-6-12-oy-qaysi-paket","premium-konkurs-goliblari-xodimlarga-kop-sovga"],
  sources: [{"url":"https://core.telegram.org/api/premium","title":"Telegram Premium (core.telegram.org API hujjati)"},{"url":"https://telegram.org/faq_premium/","title":"Telegram Premium FAQ"},{"url":"https://telegram.org/tos/de","title":"Nutzungsbedingungen"}],
  content: {
    uz: `Telegram rasmiy hujjatlari sovg‘a qilishni suhbatdoshda Premium obuna bo‘lmagan holat uchun tavsiflaydi; faol obuna ustiga sovg‘a qilinsa muddat qanday hisoblanishi bo‘yicha aniq band yo‘q. Lekin savolning ikkinchi yarmi muhimroq: yangi muddat eskisiga qo‘shiladimi yoki alohida davr sifatida boshlanadimi, buni oldindan aniq aytib bo‘lmaydi. Shuning uchun to‘lovdan oldin paket, username va muddat hisobini aniqlashtirib olish foydali.

## Premiumi bor odamga yana Premium sovg‘a qilsa bo‘ladimi?

Telegram rasmiy API hujjatida sovg‘a qilish aynan shunday tasvirlanadi: shaxsiy chatdagi suhbatdoshda Premium obuna bo‘lmasa, unga takrorlanmaydigan Premium obuna sovg‘a qilish mumkin ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). Ya’ni rasmiy matn «Premium’i yo‘q foydalanuvchi» holatini ko‘zda tutadi.

Bu sovg‘a umuman mumkin emas degani emas. Amaliy savol boshqacha: oluvchida allaqachon faol obuna bo‘lsa, yangi muddat qanday hisoblanadi? Aynan shu nuqtada hujjatlarda alohida band yo‘q, shuning uchun javobni to‘lovdan oldin aniqlash kerak.

Tartib oddiy: paketni tanlaysiz, oluvchining username’ini tekshirasiz, @premiumtg_uzbotda buyurtma ochasiz va to‘lovni hali tasdiqlamasdan yordamdan muddat hisobini so‘raysiz. Do‘stga sovg‘a qilishning umumiy mexanizmi [Premiumni do‘stga sovg‘a qilish](/blog/telegram-premium-sovga-qilish) maqolasida batafsil yozilgan.

## Telegram sovg‘a mexanizmini rasman qanday tavsiflaydi?

Rasmiy hujjatlardagi asosiy bandlar:

- Sovg‘a — takrorlanmaydigan obuna; muddati tugagach o‘zi yangilanmaydi ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)).
- Telegram FAQ’ga ko‘ra sovg‘a foydalanuvchi profilidagi «Gift Premium» tugmasi orqali 3, 6 yoki 12 oylik oldindan to‘langan obuna sifatida yuboriladi, bunday paketlar chegirmali tarifda beriladi ([telegram.org/faq_premium](https://telegram.org/faq_premium/)).
- To‘lov muvaffaqiyatli bo‘lgach oluvchiga sovg‘a narxi va muddati haqida xizmat xabari avtomatik keladi.
- Sovg‘a qilingan obunalar xalqaro tarif bo‘yicha sotiladi, ya’ni istalgan mamlakatga yuborilishi mumkin.
- Bir vaqtda bir nechta do‘stga sovg‘a qilish uchun alohida to‘lov oqimi ishlatiladi.

Bu bandlar sovg‘aning qanday ishlashini tushuntiradi, lekin hech birida faol obuna ustiga qanday qo‘shilishi aytilmagan.

## Faol obuna ustiga sovg‘a: muddat qo‘shiladimi?

Bu savolga qat’iy «ha» yoki «yo‘q» deb javob beradigan rasmiy band yo‘q. Hujjatlarda faqat bilvosita ishora bor: Telegram foydalanish shartlariga ko‘ra, to‘lov usuli almashtirilganda yangi obuna davri to‘lov sanasidan emas, avvalgi yangilanish sanasidan hisoblanadi ([telegram.org/tos](https://telegram.org/tos)). Bu qoida avtomatik yangilanadigan obuna haqida yozilgan, sovg‘a esa takrorlanmaydigan obuna — shuning uchun uni sovg‘aga to‘g‘ridan-to‘g‘ri ko‘chirib bo‘lmaydi.

Amalda ikki natija bo‘lishi mumkin: muddatlar qo‘shiladi yoki sovg‘a alohida davr sifatida boshlanadi. Qaysi biri ishlashini oldindan va’da qiladigan manba yo‘q.

Ishonchli yo‘l — kutish yoki aniqlashtirish:

- Oluvchining joriy obunasi tugashini kutib, keyin sovg‘a yuborish. Bekor qilingan obunada ham Premium funksiyalar joriy hisob-kitob davri oxirigacha saqlanadi, ya’ni bu yo‘l oluvchini bir kunga ham quruq qoldirmaydi.
- Yoki to‘lovdan oldin @StarsPaymeeSupport’ga yozib, oluvchida faol obuna borligini aytib, muddat qanday hisoblanishini aniqlashtirish.

## Shartli misol: oluvchida yana 2 oy qolgan bo‘lsa qanday yo‘l tutish kerak?

Faraz qilaylik, do‘stingizning obunasi taxminan ikki oydan keyin tugaydi, siz esa unga 3 oylik sovg‘a yubormoqchisiz.

1. Oluvchidan obuna holatini va tugash sanasini aytishni so‘rang.
2. @premiumtg_uzbotda paketni tanlang, lekin to‘lovni hali tasdiqlamang: oluvchining username’ini kiriting va yakuniy summani solishtiring.
3. Buyurtmani tasdiqlashdan oldin @StarsPaymeeSupport’ga yozib, oluvchida faol obuna borligini aytib, sovg‘a qanday hisoblanishini aniqlang.
4. Javobga qarab qaror qiling: sovg‘ani hoziroq yuborish yoki obuna tugashini kutib, keyin yangi paket olish.
5. Kutishni tanlasangiz, tugash sanasini telefon kalendariga eslatma qilib qo‘ying — muddat yaqinlashganda yangisini rejalashtirish oson bo‘ladi.
6. Sovg‘a yuborilgach, oluvchidan xizmat xabari kelganini so‘rab tasdiqlang.

## Sovg‘a oluvchi tomonda qanday ko‘rinadi?

To‘lov muvaffaqiyatli bo‘lgach oluvchiga sovg‘a narxi va muddati haqida xizmat xabari avtomatik keladi — shu xabar sovg‘a yetib kelganini tasdiqlaydi. Sovg‘a oluvchining akkauntiga ulanadi, ya’ni u Premium imkoniyatlaridan o‘zi foydalanadigan qurilmalarda birdek foydalanadi. Oluvchi qo‘shimcha boost slotini ham oladi: bu uning sevimli kanaliga beriladigan ovoz hisoblanadi.

## Sovg‘a qabul qilishni taqiqlash mumkinmi?

Ha. Foydalanuvchi ayrim sovg‘a turlarini qabul qilishni global maxfiylik sozlamalarida taqiqlashi mumkin ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). Taqiq qo‘yilgan bo‘lsa, sovg‘a yetib bormaydi yoki qabul qilinmaydi; pul yechilgandan keyin aniqlansa, jarayon cho‘ziladi.

Shu sababli sovg‘adan oldin oluvchidan sozlamalarni tekshirishni so‘rash foydali. Oluvchi xizmat xabarini ko‘rmasa, avval o‘z sozlamalarini ko‘rib chiqsin; qabul qilishni qayta yoqish tartibi [sovg‘a qabul qilishni o‘chirish va qayta yoqish](/blog/telegram-sovga-qabul-qilishni-ochirish-sozlama) maqolasida bor.

## Sovg‘a qancha muddatga beriladi va Premiumtg’da qancha turadi?

Quyidagi narxlar Premiumtg’dan so‘mda olinganda qo‘llanadi. Telegram FAQ sovg‘ani 3, 6 yoki 12 oylik oldindan to‘langan obuna sifatida tavsiflaydi.

| Paket | Muddat | Narx | Oyiga |
|---|---|---|---|
| 3 oylik | 3 oy | 159 900 so‘m | 53 300 so‘m |
| 6 oylik | 6 oy | 216 000 so‘m | 36 000 so‘m |
| 12 oylik | 12 oy | 388 000 so‘m | ≈32 333 so‘m |

1 oylik sovg‘a paketi yo‘q: Telegram username orqali sovg‘ani faqat 3, 6 va 12 oyga beradi. Sovg‘a qilingan obuna takrorlanmaydigan hisoblanadi, ya’ni muddat tugashi bilan o‘zi yangilanmaydi. Premiumtg’da ham to‘lov butun muddat uchun bir marta amalga oshiriladi, kartadan oyma-oy pul yechilmaydi. Avtomatik yangilanish bilan farqni [Premium avtomatik yangilanadimi](/blog/telegram-premium-uzaytirish) maqolasi tushuntiradi, paketlarni tanlashda esa [3, 6 va 12 oylik qiyos](/blog/telegram-premium-3-6-12-oy-qaysi-paket) foydali.

Yakuniy summani bot to‘lovdan oldin ko‘rsatadi. Agar boshqa joyda boshqa raqam ko‘rsangiz, to‘lov oynasidagi summani asos qilib oling.

## Sovg‘a boost va qo‘shimcha imtiyozlar beradimi?

Ha, sovg‘a boost bilan bog‘liq, lekin manbalarda raqamlar turlicha:

- Boshqa foydalanuvchiga Premium sovg‘a qilish jo‘natuvchiga boost slotlarini, oluvchiga esa bitta boost slotini yaratadi ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). Aniq slot soni hujjatda konfiguratsiya qiymatiga bog‘langan.
- Telegram FAQ bo‘yicha kanal adminlari do‘stlariga sovg‘a qilib, har bir sovg‘a uchun 3 boost oladi.
- Foydalanish shartlarida sotib olingan obuna 4 boost, sovg‘a qilingan obuna oluvchiga 1, sovg‘a qiluvchiga 3 boost berishi yozilgan.

Uch manba bir-birini to‘liq takrorlamaydi, shuning uchun aniq sonni kanal statistikasida tekshirish kerak — qiymat kanal turiga va vaqtga qarab farq qilishi mumkin. Amaliy foyda shu: sovg‘a oluvchining sevimli kanali yoki o‘z kanali boost yig‘ishiga hissa qo‘shadi. Konkurs g‘oliblari va xodimlarga ko‘plab sovg‘a yuborish tartibi [shu qo‘llanmada](/blog/premium-konkurs-goliblari-xodimlarga-kop-sovga) yoritilgan.

## To‘lov, chek va qaytarish: nimani yodda tutish kerak?

- Xaridlar uchun to‘lovlar, qoida bo‘yicha, qaytarilmaydi ([telegram.org/tos](https://telegram.org/tos)). Shu sababli paket va username to‘lovdan oldin tekshiriladi.
- Premiumtg’da to‘lov so’mda: Uzcard yoki Humo kartadan o‘tkazma va QR orqali qo‘shimcha haqsiz; Click, Payme, Paynet va Uzum Bank orqali qo‘shimcha foiz bilan. Ayni paytda ishlayotgan usullarni bot buyurtma vaqtida ko‘rsatadi.
- Buyurtma uchun username yetarli: Premium sovg‘a tarzida ulanadi, akkauntga kirilmaydi va login kodi yoki parol so‘ralmaydi.
- To‘lov tasdiqlangach Premium odatda 5 soniyadan 2 daqiqagacha ulanadi.
- Pul yechilib Premium kelmasa, qayta to‘lanmaydi: avval botdagi buyurtma holati va username tekshiriladi, keyin chek va buyurtma raqami bilan @StarsPaymeeSupport’ga yoziladi.
- Faol obunali oluvchi uchun buyurtma qanday ochilishi oldindan aytilmaydi — bunday holatda to‘lovdan oldin yordamdan so‘rang.

## Sovg‘a yetib kelmasa yoki xato bo‘lsa nima qilish kerak?

1. Oluvchidan xizmat xabari kelgani va profil holatini tekshirishni so‘rang.
2. Uning maxfiylik sozlamalarida sovg‘a turiga taqiq yo‘qligini aniqlang.
3. Buyurtma raqami, to‘lov cheki va oluvchining username’ini tayyorlab, @StarsPaymeeSupport’ga yozing.
4. Qayta to‘lamang: avval mavjud buyurtma holati aniqlanadi, keyin keyingi qadam aytiladi.
5. Akkauntga kirish uchun kod yoki parol so‘ragan har qanday yozishma — firibgarlik belgisi; bunday so‘rovni bajarmang.

Sovg‘ani oluvchining tugash sanasiga qarab rejalashtirsangiz, keyingi uzaytirish ham osonlashadi: muddat yaqinlashganda qaysi paketni olishni oluvchining o‘zi hal qiladi.

## Ko‘p so‘raladigan savollar

### Premiumi bor odamga yana Premium sovg‘a qilsam, muddat ustiga qo‘shiladimi?

Telegram hujjatlari sovg‘ani Premium’i yo‘q foydalanuvchi misolida tavsiflaydi, faol obuna ustiga qo‘shish tartibi alohida yozilmagan. Shu sababli to‘lovdan oldin @StarsPaymeeSupport’dan muddat hisobini so‘rang — natijani oldindan aniq aytib bo‘lmaydi.

### Sovg‘a qilingan Premium avtomatik yangilanadimi?

Yo‘q. Sovg‘a takrorlanmaydigan obuna: muddat tugashi bilan to‘lov o‘zi yechilmaydi va yangi davr boshlanmaydi. Premiumtg’da ham to‘lov butun muddat uchun bir marta qilinadi.

### Oluvchi sovg‘ani qabul qilmasa, pul qaytariladimi?

Telegram shartlariga ko‘ra xaridlar uchun to‘lovlar, qoida bo‘yicha, qaytarilmaydi. Shuning uchun sovg‘adan oldin oluvchida sovg‘a qabul qilishga taqiq yo‘qligini tekshirib oling.

### 1 oylik Premium sovg‘a qilish mumkinmi?

Yo‘q. Sovg‘a paketlari 3, 6 va 12 oylik — Telegram FAQ’da ham sovg‘a aynan shu uch muddatda ko‘rsatilgan.

### Sovg‘a qilganim uchun kanalim boost oladimi?

Ha. Telegram FAQ kanal adminlariga har bir sovg‘a uchun 3 boost yozadi, shartlarda esa sovg‘a qiluvchiga 3 boost berilishi ko‘rsatilgan. Manbalar raqamlarda bir xil emas — aniq slot sonini kanal statistikasida tekshiring.

### Oluvchida faol obuna borligini qanday aniqlayman?

Eng ishonchli yo‘l — oluvchining o‘zidan so‘rash: u akkauntidagi obuna holatini va tugash sanasini aytib beradi. Tashqi belgilarga qarab xulosa qilish xatoga olib kelishi mumkin.

### Sovg‘a uchun qanday ma’lumot kerak — username yetarlimi?

Ha, username yetarli. Premium sovg‘a tarzida ulanadi, akkauntga kirilmaydi va login kodi yoki parol so‘ralmaydi — bunday narsa so‘ralsa, bu firibgarlik belgisi.

### Sovg‘a yetib kelmasa, qayerga murojaat qilaman?

@StarsPaymeeSupport’ga buyurtma raqami, to‘lov cheki va oluvchining username’i bilan yozing. Qayta to‘lamang: avval mavjud buyurtma holati tekshiriladi.`,
    ru: `Официальные документы Telegram описывают подарок для случая, когда у собеседника Premium нет; отдельного пункта о том, как считается срок при подарке поверх активной подписки, не существует. Но важнее вторая половина вопроса: прибавится ли новый срок к старому или начнётся отдельный период — заранее сказать нельзя. Поэтому до оплаты стоит уточнить пакет, username и порядок расчёта срока.

## Можно ли подарить Premium тому, у кого он уже есть?

В официальной документации API Telegram подарок описан именно так: если у собеседника в личном чате нет подписки Premium, ему можно подарить неповторяющуюся подписку Premium ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). То есть официальный текст подразумевает пользователя без Premium.

Это не значит, что подарок невозможен в принципе. Практический вопрос другой: если у получателя уже есть активная подписка, как будет считаться новый срок? Именно в этом месте в документации отдельного пункта нет, поэтому ответ нужно выяснить до оплаты.

Порядок простой: выбираете пакет, проверяете username получателя, создаёте заказ в @premiumtg_uzbot и, ещё не подтверждая оплату, спрашиваете у поддержки, как будет считаться срок. Общий механизм подарка другу подробно описан в статье [как подарить Premium другу](/blog/telegram-premium-sovga-qilish).

## Как Telegram официально описывает механизм подарка?

Основные пункты из официальных документов:

- Подарок — неповторяющаяся подписка; по истечении срока она сама не продлевается ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)).
- По FAQ Telegram подарок отправляется через кнопку «Gift Premium» в профиле пользователя как предоплаченная подписка на 3, 6 или 12 месяцев, и такие пакеты идут по скидочному тарифу ([telegram.org/faq_premium](https://telegram.org/faq_premium/)).
- После успешной оплаты получателю автоматически приходит служебное сообщение с ценой и сроком подарка.
- Подаренные подписки продаются по глобальному тарифу, то есть их можно отправить в любую страну.
- Чтобы подарить Premium сразу нескольким друзьям, используется отдельный платёжный сценарий.

Эти пункты объясняют, как работает подарок, но ни в одном из них не сказано, как он складывается с уже активной подпиской.

## Подарок поверх активной подписки: прибавится ли срок?

Строгого «да» или «нет» на этот вопрос в официальных документах нет. Есть только косвенная отсылка: по условиям использования Telegram при смене способа оплаты новый период подписки считается не от даты платежа, а от прежней даты продления ([telegram.org/tos](https://telegram.org/tos)). Но это правило написано про автоматически продлеваемую подписку, а подарок — подписка неповторяющаяся. Переносить его на подарок напрямую нельзя.

На практике возможны два исхода: сроки сложатся либо подарок начнётся как отдельный период. Какой именно вариант сработает, ни один официальный источник заранее не обещает.

Надёжный путь — подождать или уточнить:

- Дождаться окончания текущей подписки получателя и только потом отправить подарок. При отменённой подписке функции Premium всё равно сохраняются до конца текущего расчётного периода, так что получатель не останется без них ни дня.
- Либо до оплаты написать в @StarsPaymeeSupport, сообщить, что у получателя есть активная подписка, и уточнить, как будет считаться срок.

## Условный пример: у получателя осталось ещё 2 месяца — как поступить?

Предположим, подписка вашего друга заканчивается примерно через два месяца, а вы хотите отправить ему подарок на 3 месяца.

1. Попросите получателя назвать состояние подписки и дату окончания.
2. В @premiumtg_uzbot выберите пакет, но оплату пока не подтверждайте: введите username получателя и сверьте итоговую сумму.
3. До подтверждения заказа напишите в @StarsPaymeeSupport, укажите, что у получателя есть активная подписка, и выясните, как будет считаться подарок.
4. По ответу примите решение: отправлять подарок сейчас или дождаться окончания подписки и взять новый пакет.
5. Если выбрали ожидание, поставьте напоминание в календаре телефона — когда срок будет близко, запланировать новый пакет станет проще.
6. После отправки подарка попросите получателя подтвердить, что служебное сообщение пришло.

## Как подарок выглядит на стороне получателя?

После успешной оплаты получателю автоматически приходит служебное сообщение с ценой и сроком подарка — именно оно подтверждает, что подарок дошёл. Подарок привязывается к аккаунту получателя, то есть он пользуется возможностями Premium на всех своих устройствах одинаково. Дополнительно получатель приобретает слот boost — это голос, который он может отдать любимому каналу.

## Можно ли запретить приём подарков?

Да. Пользователь может запретить приём отдельных типов подарков в глобальных настройках приватности ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). Если запрет установлен, подарок не дойдёт или не будет принят; а если это выяснится уже после списания денег, процесс затянется.

Поэтому перед подарком стоит попросить получателя проверить настройки. Если получатель не видит служебного сообщения, пусть сначала посмотрит свои настройки; порядок повторного включения приёма описан в статье [как отключить и снова включить приём подарков](/blog/telegram-sovga-qabul-qilishni-ochirish-sozlama).

## На какой срок дарится Premium и сколько это стоит в Premiumtg?

Приведённые цены действуют при покупке в Premiumtg с оплатой в сумах. В FAQ Telegram подарок описан как предоплаченная подписка на 3, 6 или 12 месяцев.

| Пакет | Срок | Цена | В месяц |
|---|---|---|---|
| 3 месяца | 3 месяца | 159 900 сум | 53 300 сум |
| 6 месяцев | 6 месяцев | 216 000 сум | 36 000 сум |
| 12 месяцев | 12 месяцев | 388 000 сум | ≈32 333 сум |

Пакета на 1 месяц нет: через username Telegram дарит подписку только на 3, 6 и 12 месяцев. Подаренная подписка считается неповторяющейся, то есть по окончании срока она сама не продлевается. В Premiumtg оплата тоже разовая за весь срок, деньги с карты помесячно не списываются. Разницу с автоматическим продлением объясняет статья [продлевается ли Premium автоматически](/blog/telegram-premium-uzaytirish), а при выборе пакета пригодится [сравнение вариантов на 3, 6 и 12 месяцев](/blog/telegram-premium-3-6-12-oy-qaysi-paket).

Итоговую сумму бот показывает до оплаты. Если где-то вы видите другую цифру, ориентируйтесь на сумму в окне оплаты.

## Даёт ли подарок boost и дополнительные привилегии?

Да, подарок связан с boost, но в источниках цифры различаются:

- Подарок Premium другому пользователю создаёт слоты boost отправителю и один слот boost получателю ([core.telegram.org/api/premium](https://core.telegram.org/api/premium)). Точное число слотов в документе привязано к значению конфигурации.
- По FAQ Telegram администраторы каналов дарят Premium друзьям и получают по 3 boost за каждый подарок.
- В условиях использования указано, что купленная подписка даёт 4 boost, а подаренная — 1 boost получателю и 3 boost дарителю.

Три источника не повторяют друг друга полностью, поэтому точное число стоит проверить в статистике канала — значение может зависеть от типа канала и от времени. Практическая польза такая: подарок помогает любимому каналу получателя или его собственному каналу набрать boost. Порядок массовой отправки подарков победителям конкурсов и сотрудникам разобран в [этом руководстве](/blog/premium-konkurs-goliblari-xodimlarga-kop-sovga).

## Оплата, чек и возврат: что важно помнить

- Платежи за покупки, по общему правилу, не возвращаются ([telegram.org/tos](https://telegram.org/tos)). Поэтому пакет и username проверяются до оплаты.
- В Premiumtg оплата в сумах: перевод с карты Uzcard или Humo и QR — без дополнительной наценки; через Click, Payme, Paynet и Uzum Bank — с дополнительным процентом. Актуальные способы бот показывает в момент оформления заказа.
- Для заказа достаточно username: Premium подключается в виде подарка, в аккаунт никто не заходит, логин-код и пароль не запрашиваются.
- После подтверждения оплаты Premium обычно подключается от 5 секунд до 2 минут.
- Если деньги списались, а Premium не пришёл, повторно платить не нужно: сначала проверяются статус заказа в боте и username, затем пишете в @StarsPaymeeSupport с чеком и номером заказа.
- Как откроется заказ для получателя с активной подпиской, заранее не обещается — в такой ситуации спросите поддержку до оплаты.

## Подарок не пришёл или что-то пошло не так: что делать

1. Попросите получателя проверить, пришло ли служебное сообщение, и посмотреть состояние профиля.
2. Выясните, нет ли в его настройках приватности запрета на этот тип подарков.
3. Подготовьте номер заказа, чек об оплате и username получателя и напишите в @StarsPaymeeSupport.
4. Не платите повторно: сначала уточняется состояние текущего заказа, потом называется следующий шаг.
5. Любая переписка, в которой у вас просят код или пароль для входа в аккаунт, — признак мошенничества; такие просьбы не выполняйте.

Если планировать подарок с учётом даты окончания подписки получателя, проще будет и следующее продление: когда срок подойдёт, получатель сам решит, какой пакет взять.

## Часто задаваемые вопросы

### Я подарю Premium человеку, у которого подписка уже есть, — срок сложится?

Документы Telegram описывают подарок на примере пользователя без Premium, отдельного порядка для активной подписки там нет. Поэтому до оплаты уточните расчёт срока в @StarsPaymeeSupport — заранее предсказать результат нельзя.

### Подаренная подписка продлевается автоматически?

Нет. Подарок — неповторяющаяся подписка: по окончании срока платёж сам не списывается и новый период не начинается. В Premiumtg оплата тоже разовая за весь срок.

### Если получатель не примет подарок, деньги вернут?

По условиям Telegram платежи за покупки, по общему правилу, не возвращаются. Поэтому до подарка проверьте, что у получателя нет запрета на приём таких подарков.

### Можно ли подарить Premium на 1 месяц?

Нет. Пакеты подарка — 3, 6 и 12 месяцев, и в FAQ Telegram подарок указан именно в этих трёх вариантах.

### За подарок мой канал получит boost?

Да. В FAQ Telegram администраторам каналов начисляют по 3 boost за каждый подарок, а в условиях использования за дарителем закреплено 3 boost. Источники в цифрах расходятся — точное число слотов проверьте в статистике канала.

### Как узнать, есть ли у получателя активная подписка?

Надёжнее всего спросить самого получателя: он назовёт состояние подписки и дату окончания. Судить по внешним признакам рискованно — легко ошибиться.

### Что нужно для подарка — достаточно username?

Да, username достаточно. Premium подключается в виде подарка, в аккаунт никто не заходит, логин-код и пароль не запрашиваются — если их просят, это признак мошенничества.

### Куда обращаться, если подарок не дошёл?

Напишите в @StarsPaymeeSupport, указав номер заказа, чек об оплате и username получателя. Повторно не платите: сначала проверят состояние текущего заказа.`,
  },
};
