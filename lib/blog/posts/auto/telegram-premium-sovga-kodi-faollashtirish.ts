// Avtoblogyoz yasagan maqola (2026-12-01). Niyat: Give-away’da yutgan yoki kimdandir Premium havolasini olgan foydalanuvchi «Telegram Premium sovg‘a kodi qanday faollashtiriladi» deb qidiradi. U havolani ochish, kodning muddatini bilish va soxta «Premium sovg‘a qilindi» xabarini haqiqiysidan ajratishni istaydi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/blog/giveaways
//   https://core.telegram.org/api/giveaways
//   https://telegram.org/faq_premium
//   https://core.telegram.org/api/links
//   https://core.telegram.org/constructor/payments.checkedGiftCode
import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "telegram-premium-sovga-kodi-faollashtirish",
  date: "2026-12-01",
  reviewed: "2026-12-01",
  category: "xavfsizlik",
  priority: 0.7,
  title: { uz: "Premium sovg‘a kodi qanday faollashtiriladi? Havola, muddat va soxta xabar", ru: "Как активировать подарочный код Telegram Premium: ссылка, срок и фейки" },
  excerpt: { uz: `Sovg‘a kodini faollashtirish uchun t.me/giftcode/… havolasini Telegram ichida oching, kod ma’lumotini tekshirib, faollashtirishni tasdiqlang. Rasmiy jarayonda telefon raqami, login kodi yoki parol kerak emas.`, ru: `Чтобы активировать подарочный код, откройте ссылку t.me/giftcode/… внутри Telegram, проверьте данные кода и подтвердите активацию. Номер телефона, код входа и пароль не нужны.` },
  keywords: ["telegram premium sovg'a kodi","premium sovg'a kodini faollashtirish","t.me giftcode havola","telegram give-away premium yutdim","premium sovg'a havolasi ochilmayapti","soxta premium sovg'a xabari","telegram premium gift code","подарочный код telegram premium","как активировать подарочный код telegram premium","розыгрыш telegram premium ссылка","t.me/giftcode как активировать","фейковый подарок telegram premium"],
  related: ["premium-konkurs-goliblari-xodimlarga-kop-sovga","telegram-premium-sovga-qilish","telegram-premium-qachon-faollashadi","telegram-premium-firibgarlikdan-himoya"],
  sources: [{"url":"https://telegram.org/blog/giveaways","title":"Giveaways in Channels and Free Premium"},{"url":"https://core.telegram.org/api/giveaways","title":"Giveaways and gifts"},{"url":"https://telegram.org/faq_premium","title":"Telegram Premium FAQ"},{"url":"https://core.telegram.org/api/links","title":"Deep links"},{"url":"https://core.telegram.org/constructor/payments.checkedGiftCode","title":"payments.checkedGiftCode"}],
  content: {
    uz: `## Premium sovg‘a kodi nima va u sizga qayerdan keladi?

Sovg‘a kodi ichida Telegram Premium obunasi bo‘lgan maxsus havola. Uni Telegram ilovasida ochasiz va obunani o‘z akkauntingizga ulaysiz. Telegram blogida aytilishicha, har bir kod Telegram Premium obunasini o‘z ichiga oladi ([give-away e’loni](https://telegram.org/blog/giveaways)).

Bunday kod odatda ikki yo‘l bilan keladi.

### Kanal give-away’i

Kanal egasi obunachilari orasida give-away o‘tkazadi. G‘oliblarni kanal belgilagan qoidalar bo‘yicha Telegram o‘zi tasodifiy tanlaydi va sovg‘alarni ham o‘zi tarqatadi. Obunalar uchun tashkilotchi oldindan to‘laydi, shuning uchun g‘olibdan to‘lov so‘ralmaydi.

G‘oliblar sovg‘a kodi bor havolani oladi. Blogda yozilishicha, bu havola g‘olib yutganini ommaviy tasdiqlash uchun ham xizmat qiladi.

### Kanal yoki guruh nomidan kelgan sovg‘a

[Premium FAQ’ga](https://telegram.org/faq_premium) ko‘ra, kanal adminlari do‘stlari va kontaktlariga Premium sovg‘a qila oladi. [Texnik hujjatda](https://core.telegram.org/api/giveaways) aytilishicha, bunday holda tanlangan foydalanuvchilarga Telegram’ning xizmat foydalanuvchisidan avtomatik xizmat xabari keladi. Bu xabarda give-away belgisi bo‘lmaydi.

Give-away qanday tashkil qilinishi [alohida maqolada](/blog/premium-konkurs-goliblari-xodimlarga-kop-sovga) yozilgan. Bu yerda faqat sovg‘ani olgan odam nima qilishini ko‘ramiz.

## Sovg‘a kodi username orqali ulangan Premium’dan nimasi bilan farq qiladi?

Ikkala holatda ham Premium statusini Telegram beradi. Farqi sizdan talab qilinadigan ishda.

| Mezon | Give-away yoki kanal sovg‘asi kodi | Premiumtg orqali username bilan |
|---|---|---|
| Qanday keladi | Xizmat xabari yoki do‘st yuborgan t.me/giftcode/… havola | Obuna username’ingizga to‘g‘ridan-to‘g‘ri ulanadi |
| Sizdan nima kerak | Havolani ochib, faollashtirishni o‘zingiz tasdiqlaysiz | Faqat username, havola ochish shart emas |
| Boshqa odamga berish | Hujjatga ko‘ra kodni qayta sovg‘a qilish mumkin | Buyurtmada qabul qiluvchining username’i yoziladi |
| Kim to‘laydi | Tashkilotchi oldindan to‘lagan | Buyurtmachi, so‘mda |
| Kodni ishlatish muddati | Rasmiy manbada aniq ko‘rsatilmagan | Kod yo‘q, obuna avtomatik faollashadi |

FAQ’da aytilishicha, sovg‘a obunalari global tarifda ishlaydi. Shu sababli ularni istalgan mamlakatga yuborish va istalgan mamlakatdan olish mumkin.

**Premiumtg orqali olsangiz:** biz Premium’ni kod yoki havola bilan emas, username orqali to‘g‘ridan-to‘g‘ri ulaymiz. Akkauntga kirish, login kodi yoki parol so‘ralmaydi, obuna 10 soniyada avtomatik faollashadi. To‘lov so‘mda qilinadi: Click, Payme, Paynet yoki Uzum Bank. Narx va mavjud to‘lov usullarini xariddan oldin botda tekshiring. Do‘stga yuborish tartibi [Premium’ni do‘stga sovg‘a qilish](/blog/telegram-premium-sovga-qilish) maqolasida, yetkazish muddati esa [Premium qachon faollashadi](/blog/telegram-premium-qachon-faollashadi) maqolasida yozilgan. Buyurtma uchun bot: [@premiumtg_uzbot](https://t.me/premiumtg_uzbot).

## Haqiqiy Premium sovg‘a havolasi qanday ko‘rinadi?

Telegram’ning [havolalar hujjatida](https://core.telegram.org/api/links) Premium sovg‘a kodi uchun alohida format ko‘rsatilgan:

- Ochiq ko‘rinishi: **t.me/giftcode/…**. Oxirida har bir kodga xos belgilar ketma-ketligi (slug) turadi.
- Ilova ichidagi ko‘rinishi: **tg://giftcode?slug=…**. Bu o‘sha havolaning ilova uchun varianti.
- G‘olibga kod Telegram’ning xizmat xabari sifatida keladi. Havola shu xabardagi slug’dan yasaladi.
- Kanal yoki guruh nomidan qilingan sovg‘ani Telegram’ning xizmat foydalanuvchisi avtomatik yuboradi. Bunda notanish odam shaxsiy xabarda yozib, havola tashlab ketmaydi.
- Do‘stingiz o‘z kodini sizga qayta sovg‘a qilsa, havola oddiy xabarda kelishi mumkin. Bunda ham domen t.me, yo‘l esa /giftcode/ bo‘lishi kerak.
- Boshqa domen, qisqartirilgan havola yoki «bot orqali faollashtiring» degan yo‘l bu formatga mos kelmaydi.

## Sovg‘a kodini qanday faollashtirasiz: qadamlar

Hujjatga ko‘ra, ilova kod bilan ikki ish qiladi: avval kod ma’lumotini tekshiradi, keyin kodni qo‘llaydi. Foydalanuvchi uchun bu quyidagicha bo‘ladi:

1. Telegram ilovasini yangilang va Premium kerak bo‘lgan akkauntga kiring.
2. Xizmat xabaridagi yoki do‘stingiz yuborgan t.me/giftcode/… havolani Telegram ichida bosing.
3. Ilova kodni tekshirib, oyna ochadi. Undagi yozuvlarni diqqat bilan o‘qing.
4. Sovg‘ani kim bergani ko‘rsatilgan bo‘lsa, u siz kutgan kanal, guruh yoki do‘st ekanini solishtiring.
5. Oynadagi faollashtirish tugmasini bosing, shunda ilova kodni qo‘llaydi. Tugmaning aniq nomi rasmiy hujjatda yozilmagan, ekrandagi yozuvga qarang.
6. Sozlamalarda Premium holati paydo bo‘lganini tekshiring.

[Hujjatda](https://core.telegram.org/api/giveaways) aytilishicha, obunani olish uchun havoladagi slug’ning o‘zi kifoya. Bu jarayonda telefon raqami, login kodi yoki parol kiritiladigan bosqich ko‘rsatilmagan.

## Kod ma’lumotida nimalar saqlanadi?

Tekshirilgan kodda quyidagi ma’lumotlar bo‘ladi ([payments.checkedGiftCode](https://core.telegram.org/constructor/payments.checkedGiftCode)):

- kodni kim yaratgani (odatda sovg‘ani bergan kanal yoki guruh);
- sovg‘a kimga mo‘ljallangani;
- kod yaratilgan sana;
- sovg‘a qilingan obuna muddati;
- kod qachon ishlatilgani (agar ishlatilgan bo‘lsa);
- kod give-away orqali yaratilganmi yoki yo‘qmi.

Ilova bu ma’lumotlardan qaysilarini qanday matn bilan ko‘rsatishi rasmiy hujjatda tasvirlanmagan.

Havolani istalgan foydalanuvchi tekshira oladi. Tekshiruvda sovg‘ani bergan kanal yoki guruh va sovg‘ani dastlab olgan foydalanuvchi ko‘rinadi. Shu sababli hujjatda g‘olib yutganini isbotlash uchun havolasini yuborishi kifoya deyilgan.

## Kod bir martalikmi, muddati bormi, Premium’im bo‘lsa-chi?

Rasmiy manbalarda aniq javobi borlari:

- Premium’i bor odam ham give-away’da qatnashib yuta oladi va sovg‘ani do‘stiga berishi mumkin ([blog](https://telegram.org/blog/giveaways)).
- Kodni o‘zingiz ishlatishingiz yoki boshqa odamga qayta sovg‘a qilishingiz mumkin.

Biz tekshirgan rasmiy manbalarda quyidagilar aniq ko‘rsatilmagan:

- kod bir martalikmi;
- kodni ishlatishning oxirgi muddati bormi;
- ishlatilmagan kod nima bo‘ladi va u adminga qaytadimi;
- Premium faol bo‘lsa, kod muddati unga qo‘shiladimi;
- kodni faqat u mo‘ljallangan foydalanuvchi faollashtira oladimi yoki havolasi bor har kim.

> Kod ma’lumotida u kimga mo‘ljallangani va qachon ishlatilgani saqlanadi. Shuning uchun havolani ommaviy chatga tashlamang: uni o‘zingiz ishlating yoki ishonchli odamga bering. Bu rasmiy qoida emas, ehtiyot uchun tavsiya.

Muddati noma’lum ekan, kodni kechiktirmasdan ochgan ma’qul. Premium’ingiz allaqachon faol bo‘lsa, muddat qo‘shilishi tasdiqlanmagan. Bunday holda kodni Premium’i yo‘q do‘stingizga berishingiz mumkin.

## «Sizga Premium sovg‘a qilindi» degan soxta xabarni qanday tanish mumkin?

Bu bo‘limda faqat soxta sovg‘a xabarlari ko‘rib chiqiladi. Premium sotib olishda firibgarlardan himoyalanish qoidalari [alohida maqolada](/blog/telegram-premium-firibgarlikdan-himoya) yozilgan.

### Haqiqiy sovg‘a belgilari

- Give-away yoki kanal sovg‘asi Telegram’ning xizmat xabari sifatida keladi. Notanish akkaunt yozgan oddiy «tabriklaymiz» xabari bunga kirmaydi.
- Havola t.me/giftcode/… formatida bo‘ladi va Telegram ichida ochiladi.
- Faollashtirish uchun kod slug’i yetarli. Rasmiy hujjatlarda telefon raqami, login kodi yoki ikki bosqichli parol so‘raladigan bosqich yo‘q.

### Soxta xabar belgilari

- Havola boshqa domen yoki saytga olib boradi.
- «Faollashtirish uchun botga kirib /start bosing» deyiladi.
- Telefon raqami, SMS yoki login kodi, ikki bosqichli parol, karta ma’lumoti yoki «komissiya» so‘raladi.
- «Sovg‘a bir soatda yo‘qoladi» deb shoshiltiriladi.

Aynan shu holat bo‘yicha Telegram’ning rasmiy ogohlantirish matnini iqtibos bilan tasdiqlay olmadik. Lekin rasmiy faollashtirish jarayonida bunday ma’lumotlar talab qilinmaydi. Ularni so‘ragan xabar sovg‘a emas.

Kod yoki parolni berib qo‘ygan bo‘lsangiz, darhol ikki bosqichli parolni almashtiring va faol seanslar ro‘yxatidagi notanish qurilmalarni chiqarib yuboring.

## Havola ochilmasa yoki kod yaroqsiz desa, nimani tekshirish kerak?

Havolani qayta-qayta bosishdan oldin quyidagilarni tartib bilan tekshiring:

1. Havola to‘liq ko‘chirilganmi: domen t.me bo‘lishi va oxiridagi slug kesilmagan bo‘lishi kerak.
2. Havolani brauzerda emas, Telegram ichida oching. Ilova eski bo‘lsa, yangilang.
3. To‘g‘ri akkauntdamisiz: ilovada bir nechta akkaunt bo‘lsa, havola boshqasida ochilgan bo‘lishi mumkin.
4. Kod allaqachon ishlatilmaganmi: kod ma’lumotida ishlatilgan sana saqlanadi.
5. Sovg‘ani kim bergan: o‘sha kanal adminiga yoki havolani yuborgan do‘stingizga yozing.

Xato xabarlarining aniq ma’nosini rasmiy manbalarda tekshirmadik, shuning uchun ularni taxmin bilan talqin qilmaymiz. Kod bo‘yicha savolni sovg‘ani bergan kanal admini yoki do‘stingiz hal qiladi.

Premium yoqilgan bo‘lsa-yu, funksiyalari ishlamasa, [bu maqoladagi tekshiruvlarni](/blog/telegram-premium-funksiyalari-ishlamayapti) bajaring. Premiumtg’da username orqali qilingan buyurtma bo‘yicha savolingiz bo‘lsa, [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport) ga yozing.

## Ko‘p so‘raladigan savollar

### Give-away’da yutgan Premium havolasini do‘stimga bersam bo‘ladimi?

Ha, Telegram’ning texnik hujjatiga ko‘ra kodni boshqa odamga qayta sovg‘a qilish mumkin. Lekin havola tekshirilganda sovg‘ani dastlab olgan foydalanuvchi sifatida sizning akkauntingiz ko‘rinadi.

### Premium sovg‘a kodini qachongacha ishlatish kerak?

Kodni ishlatishning oxirgi muddati biz tekshirgan rasmiy manbalarda ko‘rsatilmagan. Xavf qilmaslik uchun havolani olgan zahotingiz oching.

### Menda Premium bor, yutgan kodimni faollashtirsam muddat qo‘shiladimi?

Rasmiy manbalarda bu aniq yozilmagan. Telegram blogida Premium’i bor odam ham yuta olishi va sovg‘ani do‘stiga berishi mumkinligi aytilgan.

### Give-away g‘olibi ekanimni boshqalarga qanday isbotlayman?

Sovg‘a havolangizni ko‘rsating. Uni har kim tekshira oladi, tekshiruvda esa sovg‘ani bergan kanal va dastlabki qabul qiluvchi ko‘rinadi.

### Give-away’da yutgan Premium uchun pul to‘lash kerakmi?

Yo‘q, obunalar uchun tashkilotchi oldindan to‘laydi. Sovg‘ani faollashtirish uchun «komissiya» so‘rashsa, bu firibgarlik belgisi.

### Premiumtg sovg‘a kodi yoki havola beradimi?

Yo‘q, Premiumtg Premium’ni kod bilan emas, username orqali to‘g‘ridan-to‘g‘ri ulaydi, ya’ni havola ochishingiz shart emas. Buyurtma @premiumtg_uzbot’da, to‘lov so‘mda.

### Sovg‘ani faollashtirish uchun telefon raqami yoki SMS-kod so‘rashsa nima qilaman?

Hech narsa bermang: rasmiy faollashtirish uchun havoladagi kodning o‘zi yetarli. Agar ma’lumot berib qo‘ygan bo‘lsangiz, ikki bosqichli parolni almashtiring va notanish seanslarni yoping.`,
    ru: `## Что такое подарочный код Premium и откуда он приходит?

Подарочный код — это специальная ссылка, внутри которой лежит подписка Telegram Premium. Вы открываете её в приложении Telegram и подключаете подписку к своему аккаунту. В блоге Telegram сказано, что каждый код включает подписку на Telegram Premium ([анонс розыгрышей](https://telegram.org/blog/giveaways)).

Обычно такой код приходит одним из двух способов.

### Розыгрыш в канале

Владелец канала запускает розыгрыш среди подписчиков. Победителей Telegram выбирает сам — случайно, по правилам, которые задал канал, — и сам же рассылает призы. За подписки организатор платит заранее, поэтому с победителя деньги не берут.

Победители получают ссылку с подарочным кодом. Как пишет блог, эта ссылка служит ещё и публичным подтверждением того, что человек действительно выиграл.

### Подарок от имени канала или группы

По [FAQ о Premium](https://telegram.org/faq_premium), админы канала могут дарить Premium друзьям и контактам. В [технической документации](https://core.telegram.org/api/giveaways) уточняется: в этом случае выбранным пользователям автоматически приходит служебное сообщение от сервисного аккаунта Telegram. Отметки о розыгрыше в таком сообщении нет.

Как устроить розыгрыш, описано в [отдельной статье](/blog/premium-konkurs-goliblari-xodimlarga-kop-sovga). Здесь — только о том, что делать тому, кто подарок получил.

## Чем подарочный код отличается от Premium, подключённого по username?

В обоих случаях статус Premium выдаёт Telegram. Разница в том, что требуется от вас.

| Критерий | Код из розыгрыша или подарка канала | Через Premiumtg по username |
|---|---|---|
| Как приходит | Служебное сообщение или ссылка t.me/giftcode/… от друга | Подписка подключается напрямую к вашему username |
| Что нужно от вас | Открыть ссылку и самому подтвердить активацию | Только username, открывать ссылку не нужно |
| Передать другому | По документации код можно передарить | В заказе указывается username получателя |
| Кто платит | Организатор, заранее | Заказчик, в сумах |
| Срок использования кода | В официальных источниках точно не указан | Кода нет, подписка активируется автоматически |

В FAQ сказано, что подарочные подписки работают по глобальному тарифу. Поэтому их можно отправлять в любую страну и получать из любой страны.

**Если покупаете через Premiumtg:** мы подключаем Premium не кодом и не ссылкой, а напрямую по username. Вход в аккаунт, код входа и пароль не запрашиваются, подписка активируется автоматически за 10 секунд. Оплата — в сумах: Click, Payme, Paynet или Uzum Bank. Цену и доступные способы оплаты проверьте в боте перед покупкой. Как отправить Premium другу, рассказано в статье [о подарке Premium](/blog/telegram-premium-sovga-qilish), а о сроках доставки — в материале [когда активируется Premium](/blog/telegram-premium-qachon-faollashadi). Бот для заказа: [@premiumtg_uzbot](https://t.me/premiumtg_uzbot).

## Как выглядит настоящая подарочная ссылка Premium?

В [документации Telegram по ссылкам](https://core.telegram.org/api/links) для подарочного кода Premium указан отдельный формат:

- Открытый вид: **t.me/giftcode/…**. В конце стоит уникальная для каждого кода последовательность символов (slug).
- Вид внутри приложения: **tg://giftcode?slug=…**. Это та же ссылка, только в варианте для приложения.
- Победителю код приходит служебным сообщением Telegram. Ссылка собирается из slug в этом сообщении.
- Подарок от имени канала или группы автоматически присылает сервисный аккаунт Telegram. Незнакомец не пишет вам в личку и не бросает ссылку.
- Если друг передарил вам свой код, ссылка может прийти обычным сообщением. Но и тогда домен должен быть t.me, а путь — /giftcode/.
- Другой домен, сокращённая ссылка или путь вида «активируйте через бота» этому формату не соответствуют.

## Как активировать подарочный код: пошагово

По документации приложение делает с кодом два действия: сначала проверяет данные кода, затем применяет его. Для пользователя это выглядит так:

1. Обновите Telegram и войдите в аккаунт, которому нужен Premium.
2. Нажмите ссылку t.me/giftcode/… из служебного сообщения или от друга — внутри Telegram.
3. Приложение проверит код и откроет окно. Внимательно прочитайте, что в нём написано.
4. Если указано, кто сделал подарок, сверьте: это тот канал, группа или друг, от которого вы его ждали.
5. Нажмите кнопку активации в окне — приложение применит код. Точное название кнопки в официальной документации не приводится, ориентируйтесь на надпись на экране.
6. Проверьте в настройках, что появился статус Premium.

В [документации](https://core.telegram.org/api/giveaways) сказано, что для получения подписки достаточно самого slug из ссылки. Шага с вводом номера телефона, кода входа или пароля в этом процессе нет.

## Какие данные хранятся в коде?

У проверенного кода есть такие сведения ([payments.checkedGiftCode](https://core.telegram.org/constructor/payments.checkedGiftCode)):

- кто создал код (обычно канал или группа, сделавшие подарок);
- кому предназначен подарок;
- дата создания кода;
- срок подаренной подписки;
- когда код был использован (если был);
- создан ли код через розыгрыш.

Какие из этих данных приложение показывает и какими словами, в официальной документации не описано.

Проверить ссылку может любой пользователь. При проверке видно канал или группу, которые сделали подарок, и пользователя, получившего его изначально. Поэтому в документации и сказано: чтобы доказать выигрыш, победителю достаточно отправить свою ссылку.

## Код одноразовый, есть ли у него срок и что, если Premium уже есть?

Что в официальных источниках сказано однозначно:

- Даже если у вас уже есть Premium, вы можете участвовать в розыгрыше, выиграть и отдать приз другу ([блог](https://telegram.org/blog/giveaways)).
- Код можно использовать самому или передарить другому человеку.

Что в проверенных нами официальных источниках точно не указано:

- одноразовый ли код;
- есть ли крайний срок активации;
- что происходит с неиспользованным кодом и возвращается ли он админу;
- добавится ли срок кода к уже активному Premium;
- может ли активировать код только тот, кому он предназначен, или любой, у кого есть ссылка.

> В данных кода хранится, кому он предназначен и когда был использован. Поэтому не выкладывайте ссылку в общий чат: используйте её сами или отдайте человеку, которому доверяете. Это не официальное правило, а совет из осторожности.

Раз срок неизвестен, лучше открыть код не откладывая. Если Premium у вас уже активен, продление срока не подтверждено. В таком случае код можно отдать другу без Premium.

## Как распознать фейковое сообщение «Вам подарили Premium»?

Здесь речь только о поддельных сообщениях о подарке. Как защититься от мошенников при покупке Premium, описано в [отдельной статье](/blog/telegram-premium-firibgarlikdan-himoya).

### Признаки настоящего подарка

- Подарок из розыгрыша или от канала приходит служебным сообщением Telegram. Обычное «поздравляем!» от незнакомого аккаунта к этому не относится.
- Ссылка имеет формат t.me/giftcode/… и открывается внутри Telegram.
- Для активации достаточно slug кода. В официальной документации нет шага, где запрашивают номер телефона, код входа или облачный пароль.

### Признаки фейка

- Ссылка ведёт на другой домен или сайт.
- Пишут: «Для активации зайдите в бота и нажмите /start».
- Просят номер телефона, SMS или код входа, облачный пароль, данные карты или «комиссию».
- Торопят: «Подарок исчезнет через час».

Официальное предупреждение Telegram именно на этот случай мы не смогли подтвердить цитатой. Но в официальном процессе активации такие данные не требуются. Сообщение, которое их просит, — не подарок.

Если вы уже отдали код или пароль, сразу смените облачный пароль и завершите незнакомые сеансы в списке активных устройств.

## Ссылка не открывается или код недействителен: что проверить?

Прежде чем снова и снова нажимать на ссылку, проверьте по порядку:

1. Скопирована ли ссылка целиком: домен должен быть t.me, а slug в конце — не обрезан.
2. Открывайте ссылку не в браузере, а в Telegram. Если приложение старое, обновите его.
3. Тот ли аккаунт: если в приложении их несколько, ссылка могла открыться в другом.
4. Не использован ли код раньше: в его данных хранится дата использования.
5. Кто сделал подарок: напишите админу этого канала или другу, который прислал ссылку.

Точный смысл сообщений об ошибках мы по официальным источникам не проверяли, поэтому не будем трактовать их наугад. Вопрос по коду решает админ канала, сделавшего подарок, или ваш друг.

Если Premium включился, но функции не работают, пройдите [проверки из этой статьи](/blog/telegram-premium-funksiyalari-ishlamayapti). Если вопрос по заказу через username в Premiumtg, пишите в [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport).

## Часто задаваемые вопросы

### Можно ли отдать другу ссылку на Premium, выигранный в розыгрыше?

Да, по технической документации Telegram код можно передарить. Но при проверке ссылки изначальным получателем подарка будет значиться ваш аккаунт.

### До какого числа нужно активировать подарочный код Premium?

В проверенных нами официальных источниках крайний срок не указан. Чтобы не рисковать, откройте ссылку сразу после получения.

### У меня уже есть Premium — если активирую выигранный код, срок продлится?

Официальные источники прямо об этом не говорят. В блоге Telegram сказано лишь, что владелец Premium тоже может выиграть и передать приз другу.

### Как доказать, что я выиграл розыгрыш?

Покажите свою подарочную ссылку. Проверить её может кто угодно, и при проверке видны канал-даритель и первый получатель.

### Нужно ли платить за Premium, выигранный в розыгрыше?

Нет, организатор оплачивает подписки заранее. Если за активацию просят «комиссию», это признак мошенничества.

### Premiumtg выдаёт подарочный код или ссылку?

Нет, Premiumtg подключает Premium не кодом, а напрямую по username, так что открывать ссылку не придётся. Заказ — в @premiumtg_uzbot, оплата в сумах.

### Что делать, если для активации подарка просят номер телефона или SMS-код?

Ничего не сообщайте: для официальной активации хватает самого кода из ссылки. Если данные уже переданы, смените облачный пароль и закройте незнакомые сеансы.`,
  },
};
