// Avtoblogyoz yasagan maqola (2027-01-02). Niyat: iPhone foydalanuvchisi App Store kartani qabul qilmayotganda Telegram Premiumni qanday sotib olishni qidiradi.
// Faktlar tekshirilgan manbalar:
//   (faqat brend faktlari)
import type { BlogPost } from "@/lib/blog/types";
import { PREMIUM_PLANS, formatSom } from "@/lib/site";

const narx = (oy: number) => formatSom(PREMIUM_PLANS.find((p) => p.months === oy)?.price ?? 0);

export const post: BlogPost = {
  slug: "iphone-app-store-karta-telegram-premium",
  date: "2027-01-02",
  reviewed: "2027-01-02",
  category: "xarid",
  priority: 0.7,
  title: { uz: "iPhone’da App Store karta qabul qilmasa: Telegram Premium qanday olinadi?", ru: "App Store не принимает карту на iPhone: как купить Telegram Premium?" },
  excerpt: { uz: `App Store kartani rad etsa, ilova ichidagi to‘lov to‘xtaydi, ammo akkauntga Premium olish yo‘li yopilmaydi. iPhone’da Premiumni @premiumtg_uzbot orqali username’ga so‘mda olasiz — xalqaro karta kerak emas.`, ru: `Если App Store отклоняет карту, оплата внутри приложения не проходит, но Premium можно оформить на аккаунт. На iPhone сделайте это через @premiumtg_uzbot по username в сумах — международная карта не нужна.` },
  keywords: ["iphone telegram premium olish","ayfonda premium sotib olish","app store karta qabul qilmayapti telegram","app store karta qabul qilmayapti","telegram premium iphone narxi","app store'siz telegram premium","купить Telegram Premium на айфоне","оплата телеграм премиум без App Store","айфон не принимает карту для тг премиум","app store не принимает карту","telegram premium uzcard humo iphone","premiumtg uz iphone"],
  related: ["app-store-google-play-premium-qimmat","telegram-premium-iphone-android-narxi","telegram-premium-tolov-xatolari","telegram-premium-uzcard-humo"],
  sources: [],
  content: {
    uz: `App Store kartani rad etsa, iPhone ichidagi to‘lov to‘xtaydi, ammo akkauntga Premium olish yo‘li yopilmaydi. Bunda xalqaro karta shart emas: paket @premiumtg_uzbot orqali o‘z username’ingizga so‘mda olinadi, obuna esa odatda 5 soniyadan 2 daqiqagacha faollashadi.

## Nega App Store kartani qabul qilmaydi?

App Store’dagi xarid Apple tomonidan tekshiriladi, shuning uchun rad etish sababi ko‘pincha Telegram’ga emas, karta va Apple ID holatiga bog‘liq bo‘ladi. Amalda uch holat ko‘p uchraydi:

- karta xalqaro to‘lovlar uchun ochilmagan yoki muddati tugagan;
- Apple ID mintaqasi bilan kartaning chiqarilgan mamlakati mos kelmaydi;
- akkauntda tugallanmagan to‘lov yoki eski obuna qolgan.

Karta rad etilishi Telegram obunasidan voz kechish degani emas. Username orqali olingan Premium ilova do‘koniga umuman bog‘lanmaydi, shuning uchun iPhone’da ham bemalol ishlaydi.

## App Store kartani rad etganda nimani tekshirish kerak?

Tekshiruvni quyidagicha bajaring:

- **Faol obunalar.** App Store’dagi obunalar ro‘yxatini tekshiring; Telegram Premium bo‘lsa, u ham ko‘rinadi.
- **Xaridlar tarixi.** Tugallanmagan to‘lov yangi urinishga xalaqit berishi mumkin.
- **Bank ilovasi.** Kartadan summa ushlangan bo‘lsa, u shu yerda ko‘rinadi; qaytarish tartibini bankdan aniqlashtiring.
- **Karta turi va amal muddati.** Karta xalqaro to‘lovlarga ochilganini bankdan so‘rab tekshirsa bo‘ladi.
- **Apple ID mintaqasi.** Hisob mintaqasi karta chiqarilgan mamlakatga mos kelishini tekshiring.

Bu qadamlar faqat ilova ichidagi xaridga tegishli. Quyidagi yo‘l App Store’ni chetlab o‘tadi — karta holati tuzalishini kutish shart emas.

## Faol obuna yoki tugallanmagan to‘lov yangi xaridga qanday ta’sir qiladi?

Tugallanmagan to‘lov karta rad etilganda yuzaga kelishi mumkin. Shu vaqt ichida App Store’dagi yangi urinish ham rad etilishi mumkin. To‘lov qanday yakunlanganini App Store xabarnomasidan ko‘rasiz.

Faol obuna ham hisobga olinadi. Akkauntda Premium allaqachon ishlab turgan bo‘lsa, yangi paketni olishdan oldin holatni aniqlashtirib oling: ortiqcha to‘lovdan saqlanish uchun botdagi buyurtma oynasida akkaunt holatini tekshiring yoki yordamga yozing.

Ikkita chiqish yo‘li bor:

- eski obuna tugashini kutib, keyin yangisini olish;
- obunani ilova ichida emas, username orqali olish — bu usul App Store’dagi to‘lov holatiga bog‘lanmagan.

Ikkinchi yo‘lda ham aniqlik foydali: qaysi akkauntga obuna ketayotganini oldindan biling. [Premium to‘lovidagi xatolar](/blog/telegram-premium-tolov-xatolari) qo‘llanmasida chek va buyurtma holatini solishtirish tartibi batafsil yozilgan.

## App Store’siz iPhone’da Telegram Premium olish: qadamlar

1. **Botni oching.** Telegram’da @premiumtg_uzbot manziliga o‘ting.
2. **Paketni tanlang.** 3, 6 yoki 12 oy. 1 oylik paket yo‘q: username orqali sovg‘a faqat shu uch muddatga beriladi.
3. **To‘lov usulini tanlang.** QR yoki Uzcard/Humo kartadan o‘tkazmada qo‘shimcha haq yo‘q; Click, Payme, Paynet va Uzum Bankda +12% qo‘shiladi. Ayni paytda ishlayotgan usullarni bot buyurtma vaqtida ko‘rsatadi.
4. **Username’ni kiriting.** O‘z @username’ingizni yozing — obuna ayni shu akkauntga ulanadi. Boshqa odamga olsangiz, uning username’i kiritiladi va undan hech narsa talab qilinmaydi.
5. **To‘lovni yakunlang.** Summani bot to‘lovdan oldin ko‘rsatadi; to‘lov so‘mda bo‘ladi, xorijiy karta kerak emas.
6. **Holatni tekshiring.** To‘lov tasdiqlangach Premium odatda 5 soniyadan 2 daqiqagacha faollashadi.

Narxlar bo‘yicha mo‘ljal: 3 oy — ${narx(3)}, 6 oy — ${narx(6)}, 12 oy — ${narx(12)}. Karta bilan to‘lashni rejalashtirsangiz, [Uzcard va Humo qo‘llanmasi](/blog/telegram-premium-uzcard-humo) qadamlarini oldindan ko‘ring; paketlarni taqqoslash uchun [3, 6 va 12 oylik paketlar haqidagi maqola](/blog/telegram-premium-3-6-12-oy-qaysi-paket) foydali.

## App Store va Premiumtg orqali to‘lash: farqi nimada?

| Mezon | App Store (iPhone ichida) | Premiumtg (username orqali) |
|---|---|---|
| To‘lov vositasi | Apple ID’ga bog‘langan Visa yoki Mastercard | Uzcard, Humo, QR o‘tkazma, Click, Payme, Paynet, Uzum Bank |
| Valyuta | ilova ichida ko‘rsatilgan valyuta | so‘m |
| Karta talabi | xalqaro karta | mahalliy karta yoki o‘tkazma |
| Narx | ilova ichida ko‘rinadigan tarif | 3 oy — ${narx(3)} (oyiga 53 300 so‘m), 6 oy — ${narx(6)} (oyiga 36 000 so‘m), 12 oy — ${narx(12)} (oyiga ≈32 333 so‘m) |
| Qo‘shimcha haq | ilova ichidagi tarifga kirgan | Uzcard/Humo o‘tkazmasida qo‘shimcha haq yo‘q; Click, Payme, Paynet va Uzum Bankda +12% |
| Faollashish | Apple ID tasdiqlashini kutish | odatda 5 soniya – 2 daqiqa |
| Uzaytirish | karta orqali avtomatik yangilanish | avtomatik yechish yo‘q: har paket alohida to‘lov |

Amaliy farq ikki qatorda ko‘rinadi: valyuta va karta talabi. iPhone’da App Store kartani qabul qilmasa, muammo aynan shu yerda. Ilova ichidagi xaridning boshqa noqulayliklari [App Store va Google Play haqidagi maqolada](/blog/app-store-google-play-premium-qimmat) yozilgan.

## Premiumtg orqali olingan obuna iPhone’da qanday ko‘rinadi?

Premium akkauntga bog‘lanadi, telefonga emas. Bitta username orqali olingan obuna iPhone’da, iPad’da, Telegram Desktop’da va Telegram Web’da birdek ishlaydi — qurilma uchun alohida to‘lov yo‘q.

App Store karta rad etgan bo‘lsa ham, bot orqali olingan Premium iPhone’dagi ayni akkauntda ko‘rinadi. Qo‘shimcha sozlash kerak emas: obuna faollashgach cheklovlar kengayadi.

Premium bilan ba’zi qo‘shimcha imkoniyatlar ochiladi; ularni qayerdan yoqish Telegram versiyasiga qarab farq qilishi mumkin. [Premium olgandan keyingi sozlamalar](/blog/premium-olgandan-keyin-sozlamalar) ro‘yxatida shu qadamlar bor.

Boshqa odamga ham shu yo‘l bilan olib berish mumkin: buyurtmada uning username’i yoziladi, undan kod yoki parol talab qilinmaydi.

## To‘lov qildim, lekin iPhone’da Premium ko‘rinmayapti — nima qilish kerak?

1. Telegram sozlamalarida Premium bo‘limini ochib, obuna holatini ko‘ring.
2. Ilovani butunlay yopib, qayta ishga tushiring.
3. Bir necha daqiqadan keyin ham o‘zgarish bo‘lmasa, qayta to‘lov qilmang: botdagi buyurtma holatini va kiritilgan username’ni solishtiring.
4. Chek, buyurtma raqami va username bilan @StarsPaymeeSupport’ga yozing.

To‘lov o‘tgan bo‘lsa-yu obuna kelmasa, avval buyurtma holati va username tekshiriladi, keyin yordam javob beradi — ikkinchi to‘lov talab qilinmaydi. Premiumtg — mustaqil sotuvchi.

## Qanday xatolardan qochish kerak?

- **Username’ni xato yozish.** Obuna boshqa akkauntga tushadi. Yuborishdan oldin harflar terilishini solishtiring.
- **App Store’dagi kartani cheksiz qayta urinish.** Bank tomonida vaqtinchalik cheklov paydo bo‘lishi mumkin, ilova ichidagi to‘lov esa baribir o‘tmasligi mumkin.
- **Kod so‘raydigan takliflar.** Login kodi, parol yoki SMS-kodni hech kimga bermang: sovg‘a mexanizmida ular talab qilinmaydi.
- **1 oylik paketni izlash.** Premiumtg’da 1 oylik paket yo‘q; sovg‘a 3, 6 va 12 oyga yuboriladi.
- **Ikki marta to‘lash.** Obuna kelmasa, avval buyurtma holatini tekshiring, keyin yordamga yozing.

## Ko‘p so‘raladigan savollar

### App Store kartani qabul qilmasa, boshqa kartani sinab ko‘rish kerakmi?

Sinab ko‘rish mumkin, lekin bu har doim yordam bermaydi: sabab ko‘pincha karta turi, mintaqa sozlamalari yoki akkauntdagi tugallanmagan to‘lovda bo‘ladi. Telegram obunasini kartani almashtirmasdan, username orqali so‘mda olish mumkin.

### iPhone’dan App Store’siz Telegram Premium olsa bo‘ladimi?

Ha. Obuna sovg‘a sifatida username’ga ulanadi, shuning uchun App Store va Apple ID’dagi karta ishtirok etmaydi. To‘lov botda so‘mda amalga oshiriladi.

### App Store’da eski faol obunam qolgan bo‘lsa, yangisini olsam bo‘ladimi?

Avval mavjud obuna holatini aniqlashtiring: ortiqcha to‘lovdan saqlanish uchun botdagi buyurtma oynasida tekshiring yoki yordamdan so‘rang. Eski obuna tugashini kutish ham mumkin.

### Username orqali olingan Premium qaysi qurilmalarda ishlaydi?

Obuna akkauntga bog‘lanadi, shuning uchun iPhone, iPad, Telegram Desktop va Web’da bir xil ishlaydi. Har qurilma uchun alohida to‘lov yo‘q.

### To‘lov qildim, chek bor — Premium hali kelmadi. Nima qilish kerak?

Qayta to‘lov qilmang. Botdagi buyurtma holatini va username to‘g‘riligini tekshiring, so‘ng chek, buyurtma raqami va username bilan @StarsPaymeeSupport’ga yozing.

### iPhone’da Premium funksiyalari ishlamasa nima qilish kerak?

Avval obuna ayni akkauntda faol ekanini va ilova yangilanganini tekshirib, ilovani qayta ishga tushiring. O‘zgarish bo‘lmasa, buyurtma raqami bilan yordamga murojaat qiling.

### iPhone uchun 1 oylik Premium paket bormi?

Yo‘q. Username orqali sovg‘a faqat 3, 6 va 12 oyga beriladi, shuning uchun eng qisqa muddat — 3 oy (${narx(3)}).

### App Store’dagi karta ma’lumotini almashtirsam, Premium o‘zi qayta urinadimi?

Tugallanmagan to‘lov ba’zan avtomatik qayta uriniladi, lekin bunga tayanib bo‘lmaydi. Premium kerak bo‘lsa, kutmasdan username orqali olish mumkin.`,
    ru: `Если App Store отклоняет карту, оплата внутри iPhone останавливается, но путь к Premium на аккаунт не закрывается. Международная карта не нужна: пакет оформляется через @premiumtg_uzbot на ваш username в сумах, подписка обычно активируется за 5 секунд – 2 минуты.

## Почему App Store не принимает карту?

App Store проверяет покупку через Apple, поэтому отказ часто связан не с Telegram, а с картой и состоянием Apple ID. На практике чаще всего встречаются три случая:

- карта не открыта для международных платежей или истёк её срок;
- регион Apple ID не совпадает со страной выпуска карты;
- на аккаунте остался незавершённый платёж или старая подписка.

Отказ карты не означает, что от подписки Telegram нужно отказаться. Premium, оформленный по username, вообще не зависит от магазина приложений, поэтому работает и на iPhone.

## Что проверить, если App Store отклонил карту?

Проверку выполняйте так:

- **Активные подписки.** Откройте список подписок в App Store; если Telegram Premium там есть, он тоже будет виден.
- **История покупок.** Незавершённый платёж может мешать новой попытке.
- **Приложение банка.** Если сумма с карты списалась, она будет видна здесь; порядок возврата уточняйте в банке.
- **Тип карты и срок действия.** Уточните в банке, открыта ли карта для международных платежей.
- **Регион Apple ID.** Проверьте, что регион аккаунта совпадает со страной выпуска карты.

Эти шаги касаются только покупки внутри приложения. Способ ниже обходит App Store — ждать, пока карта заработает, не обязательно.

## Как активная подписка или незавершённый платёж влияют на новую покупку?

Незавершённый платёж может появиться, когда карта отклонена. В это время новая попытка в App Store тоже может не пройти. Как завершился платёж, видно в уведомлении App Store.

Активную подписку тоже нужно учитывать. Если Premium на аккаунте уже работает, перед покупкой нового пакета уточните состояние: проверьте аккаунт в окне заказа в боте или напишите в поддержку, чтобы не переплатить.

Есть два выхода:

- дождаться окончания старой подписки и только потом оформить новую;
- оформить подписку не внутри приложения, а по username — этот способ не зависит от состояния платежа в App Store.

Во втором случае тоже полезна точность: заранее знайте, на какой аккаунт уйдёт подписка. В руководстве [Ошибки при оплате Premium](/blog/telegram-premium-tolov-xatolari) подробно описан порядок сверки чека и статуса заказа.

## Как купить Telegram Premium на iPhone без App Store: пошагово

1. **Откройте бота.** Перейдите в Telegram по адресу @premiumtg_uzbot.
2. **Выберите пакет.** 3, 6 или 12 месяцев. Пакета на 1 месяц нет: подарок по username доступен только на эти три срока.
3. **Выберите способ оплаты.** QR-код или перевод с карты Uzcard/Humo — без дополнительной платы; Click, Payme, Paynet и Uzum Bank — +12%. Актуальные доступные способы бот покажет при оформлении заказа.
4. **Введите username.** Укажите свой @username — подписка подключится именно к этому аккаунту. Если оформляете другому человеку, вводится его username, и у него ничего не запрашивают.
5. **Завершите оплату.** Сумму бот покажет до оплаты; платёж проходит в сумах, иностранная карта не нужна.
6. **Проверьте статус.** После подтверждения оплаты Premium обычно активируется за 5 секунд – 2 минуты.

Ориентир по ценам: 3 месяца — ${narx(3)}, 6 месяцев — ${narx(6)}, 12 месяцев — ${narx(12)}. Если планируете оплату картой, заранее посмотрите шаги в [руководстве по Uzcard и Humo](/blog/telegram-premium-uzcard-humo); для сравнения пакетов пригодится [статья о пакетах на 3, 6 и 12 месяцев](/blog/telegram-premium-3-6-12-oy-qaysi-paket).

## Чем отличаются оплата через App Store и Premiumtg?

| Критерий | App Store (внутри iPhone) | Premiumtg (по username) |
|---|---|---|
| Платёжное средство | Visa или Mastercard, привязанная к Apple ID | Uzcard, Humo, QR-перевод, Click, Payme, Paynet, Uzum Bank |
| Валюта | валюта, указанная в приложении | сум |
| Требование к карте | международная карта | местная карта или перевод |
| Цена | тариф, видимый в приложении | 3 месяца — ${narx(3)} (53 300 сум в месяц), 6 месяцев — ${narx(6)} (36 000 сум в месяц), 12 месяцев — ${narx(12)} (≈32 333 сум в месяц) |
| Дополнительная плата | уже включена в тариф приложения | при переводе на Uzcard/Humo дополнительной платы нет; Click, Payme, Paynet и Uzum Bank — +12% |
| Активация | ожидание подтверждения Apple ID | обычно 5 секунд – 2 минуты |
| Продление | автоматическое обновление через карту | автоматического списания нет: каждый пакет оплачивается отдельно |

Практическая разница видна в двух строках: валюта и требование к карте. Если на iPhone App Store не принимает карту, проблема именно здесь. О других неудобствах покупки внутри приложения написано в [статье об App Store и Google Play](/blog/app-store-google-play-premium-qimmat).

## Как выглядит подписка, оформленная через Premiumtg, на iPhone?

Premium привязан к аккаунту, а не к телефону. Одна подписка, оформленная по username, одинаково работает на iPhone, iPad, Telegram Desktop и Telegram Web — отдельной платы за устройство нет.

Даже если App Store отклонил карту, Premium, оформленный через бота, появится на том же аккаунте на iPhone. Дополнительно ничего настраивать не нужно: после активации подписки ограничения расширяются.

С Premium открываются некоторые дополнительные возможности; где их включить, может зависеть от версии Telegram. Эти шаги перечислены в статье [Настройки после покупки Premium](/blog/premium-olgandan-keyin-sozlamalar).

Так же можно оформить Premium другому человеку: в заказе указывается его username, код или пароль у него не запрашивают.

## Оплату я сделал, но Premium на iPhone не появился — что делать?

1. В настройках Telegram откройте раздел Premium и проверьте состояние подписки.
2. Полностью закройте приложение и запустите заново.
3. Если через несколько минут ничего не изменилось, не платите повторно: сверьте статус заказа в боте и введённый username.
4. Напишите @StarsPaymeeSupport, указав чек, номер заказа и username.

Если платёж прошёл, а подписка не пришла, сначала проверяются статус заказа и username, затем поддержка отвечает — второй платёж не требуется. Premiumtg — независимый продавец.

## Каких ошибок стоит избегать?

- **Ошибка в username.** Подписка уйдёт на другой аккаунт. Перед отправкой сверьте написание букв.
- **Бесконечные повторные попытки карты в App Store.** На стороне банка может появиться временное ограничение, а платёж внутри приложения всё равно может не пройти.
- **Предложения, где просят код.** Никому не сообщайте код входа, пароль или SMS-код: в механизме подарка они не нужны.
- **Поиск пакета на 1 месяц.** В Premiumtg пакета на 1 месяц нет; подарок отправляется на 3, 6 и 12 месяцев.
- **Двойная оплата.** Если подписка не пришла, сначала проверьте статус заказа, затем напишите в поддержку.

## Часто задаваемые вопросы

### Если App Store не принимает карту, стоит попробовать другую карту?

Попробовать можно, но это помогает не всегда: причина часто в типе карты, региональных настройках или незавершённом платеже на аккаунте. Подписку Telegram можно оформить по username в сумах, не меняя карту.

### Можно ли оформить Telegram Premium на iPhone без App Store?

Да. Подписка подключается к username как подарок, поэтому карта в App Store и Apple ID не участвует. Оплата проходит в боте в сумах.

### Если в App Store осталась старая активная подписка, можно ли оформить новую?

Сначала уточните состояние текущей подписки: проверьте в окне заказа в боте или спросите в поддержке, чтобы не переплатить. Можно также дождаться окончания старой подписки.

### На каких устройствах работает Premium, оформленный по username?

Подписка привязана к аккаунту, поэтому одинаково работает на iPhone, iPad, Telegram Desktop и Web. Отдельной платы за каждое устройство нет.

### Оплатил, чек есть — Premium ещё не пришёл. Что делать?

Не платите повторно. Проверьте статус заказа в боте и правильность username, затем напишите @StarsPaymeeSupport, указав чек, номер заказа и username.

### Что делать, если на iPhone не работают функции Premium?

Сначала проверьте, что подписка активна именно на этом аккаунте и приложение обновлено, затем перезапустите его. Если ничего не изменилось, обратитесь в поддержку с номером заказа.

### Есть ли пакет Premium на 1 месяц для iPhone?

Нет. Подарок по username доступен только на 3, 6 и 12 месяцев, поэтому минимальный срок — 3 месяца (${narx(3)}).

### Если изменить данные карты в App Store, Premium повторит попытку автоматически?

Незавершённый платёж иногда повторяется автоматически, но рассчитывать на это нельзя. Если Premium нужен, можно оформить его по username, не дожидаясь.`,
  },
};
