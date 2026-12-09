// Avtoblogyoz yasagan maqola (2026-12-09). Niyat: iPhone'dagi Telegram akkauntidan o'zi bilmagan holda kazino reklamasi tarqalayotgan yoki kirish pochtasi almashtirilgan foydalanuvchi «iPhone'larda Telegram ommaviy buzilyapti» degan xabar rostmi, akkauntni qanday qaytarib olaman va himoyalayman deb qidiradi.
// Faktlar tekshirilgan manbalar:
//   https://telegram.org/faq
//   https://core.telegram.org/method/auth.resetAuthorizations
//   https://core.telegram.org/api/auth
//   https://core.telegram.org/api/srp
import type { BlogPost } from "@/lib/blog/types";

export const post: BlogPost = {
  slug: "iphone-telegram-akkaunt-buzilishi-kazino-spam",
  date: "2026-12-09",
  reviewed: "2026-12-09",
  category: "xavfsizlik",
  priority: 0.7,
  title: { uz: "Telegram akkaunt buzildi (iPhone): kazino spam rostmi, qanday qaytariladi?", ru: "Взломали Telegram на iPhone: правда ли про казино-спам и как вернуть аккаунт" },
  excerpt: { uz: `iPhone’larda Telegram ommaviy buzilayotganini rasmiy manbalar tasdiqlamaydi, bu haqda faqat kanal posti yozgan. Akkauntdan spam ketsa, begona seanslarni tugatib, 2FA parolni yoqing.`, ru: `Массовый взлом Telegram на iPhone официальные источники не подтверждают — об этом писал только пост в канале. Если с аккаунта идёт спам, завершите чужие сеансы и включите 2FA.` },
  keywords: ["telegram akkaunt buzildi iphone","telegram akkauntimni buzishdi nima qilish kerak","telegramdan kazino reklama ketyapti","telegram kirish pochtasi o'zgardi","telegram faol seanslarni tugatish","telegram ikki bosqichli parol yoqish","взломали телеграм на айфоне","телеграм рассылает казино","взлом телеграм айфон массовый","сменили почту для входа в телеграм","как вернуть аккаунт телеграм после взлома"],
  related: ["888-raqam-login-kodi-sorovlari-himoya","telegram-shubhali-havola-akkaunt-bloklanishi","username-berish-xavfsizmi","telegram-premium-firibgarlikdan-himoya"],
  sources: [{"url":"https://telegram.org/faq","title":"Telegram FAQ"},{"url":"https://core.telegram.org/method/auth.resetAuthorizations","title":"auth.resetAuthorizations"},{"url":"https://core.telegram.org/api/auth","title":"User Authorization"},{"url":"https://core.telegram.org/api/srp","title":"Two-factor authentication"}],
  content: {
    uz: `Telegram kanallarida «iPhone egalarining akkauntlari uch haftadan beri ommaviy buzilyapti» degan xabar tarqaldi. Telegram’ning rasmiy sahifalarida bunday hodisa haqida bayonot topilmadi. Lekin akkauntingizdan o‘zingiz yubormagan kazino reklamasi ketayotgan bo‘lsa, muammo bor va uni darhol hal qilish kerak. Quyidagi qadamlar rasmiy [Telegram FAQ](https://telegram.org/faq) va Telegram’ning texnik hujjatlariga asoslangan.

## iPhone’larda Telegram ommaviy buzilyapti degan xabar rostmi?

Bir kanal postida uchta da’vo bor: iPhone egalarining akkauntlari uch haftadan beri buzilyapti, begona profillardan Xitoy kazinolari reklamasi tarqatilyapti va kirish pochtasi almashtirilyapti.

Bularning hech birini rasmiy manba tasdiqlamaydi:

- iOS akkauntlari ommaviy buzilgani haqida Telegram’ning rasmiy bayonoti topilmadi.
- «Uch hafta» muddati va kazino reklamasi haqida ham rasmiy ma’lumot yo‘q.
- 2026-yilda Telegram’ning iOS ilovasida xavfsizlik zaifligi topilgani yoki shunga bag‘ishlangan yangilanish chiqqani haqida ham rasmiy xabar topilmadi.

Lekin alohida akkauntning buzilishi real xavf. Telegram FAQ’ga ko‘ra, akkaunt telefon raqamiga bog‘langan: raqam kimda bo‘lsa, akkaunt ham o‘shanda. Kim kirish kodini, ikki bosqichli parol yoqilgan bo‘lsa, parolni ham qo‘lga kiritsa, akkauntingizga kira oladi.

Post buzish usulini aytmaydi, rasmiy manbalar ham buni tushuntirmaydi. Shuning uchun quyidagi choralar faqat iPhone uchun emas: Android va kompyuterda ham xuddi shunday ishlaydi.

> iOS va Telegram’ni yangilab turish foydali odat. Lekin yangilanish akkauntga kirib olgan begona seansni o‘zi yopmaydi, uni o‘zingiz tugatishingiz kerak.

## Akkauntim buzilganini qanday bilaman?

Akkauntingizga kimdir kirganini quyidagi belgilardan bilish mumkin:

- chatlarda siz yubormagan xabarlar bor, masalan, kazino yoki «tez pul topish» reklamasi;
- siz qo‘shilmagan chat va kanallar, notanish kontaktlar paydo bo‘lgan;
- so‘ramagan holda kirish kodi yoki parolni tiklash haqida xabar kelgan;
- kirish pochtasi o‘zgargani haqida xat kelgan;
- tanishlaringiz «sendan g‘alati havola keldi» deyapti.

Eng aniq tekshiruv — faol seanslar ro‘yxati. U **Settings > Devices** (yoki **Privacy and Security > Active Sessions**) bo‘limida turadi. Ro‘yxatda tanimagan qurilma, shahar yoki ilova nomi bo‘lsa, bu seansni begonaniki deb hisoblang.

Kontaktlarda notanish odamlar qanday paydo bo‘lishini Telegram rasman tushuntirmagan. Bu yerda taxmin qilmaymiz: buni seanslarni tekshirish uchun yana bir sabab deb biling.

## Akkauntdan spam ketyapti: hozir nima qilish kerak?

Akkauntga hali telefoningizdan kira olsangiz, quyidagi tartibda ishlang.

1. **Begona seanslarni tugating.** Settings > Devices bo‘limida notanish seansni tanlab, tugating. Telegram’ning [texnik hujjatida](https://core.telegram.org/method/auth.resetAuthorizations) joriy seansdan boshqa barcha seanslarni bir yo‘la tugatish imkoni ham ko‘rsatilgan. Qaysi seans kimniki ekanini aniqlay olmasangiz, shundan foydalaning.
2. **Ikki bosqichli parolni yoqing.** Yo‘li: Settings > Privacy and Security > 2-Step Verification. Shundan keyin kirish uchun SMS kodi ham, parol ham kerak bo‘ladi. Telegram FAQ’ga ko‘ra, parol o‘rnatilgan bo‘lsa, seansi tugatilgan odam parolni bilmagani uchun qayta kira olmaydi.
3. **Tiklash pochtasini ulang.** U parolni unutsangiz kirishni qaytarishga yordam beradi. Pochtaning o‘zini ham kuchli parol bilan himoyalang: pochtaga kirgan odam Telegram’ingizga ham yaqinlashadi.
4. **Kirish pochtasini tekshiring.** Agar u siznikiga o‘xshamasa, keyingi bo‘limdagi tartibni bajaring.
5. **Kontaktlarni ogohlantiring.** «Mendan kelgan havolalarni ochmang» deb qisqa xabar yozing. Siz qo‘shilmagan chat va kanallardan chiqing.
6. **iOS va Telegram ilovasini yangilang.** Bu umumiy ehtiyot chorasi, biror aniq zaiflikka javob emas.

Akkauntdan butunlay chiqarib yuborilgan bo‘lsangiz, raqamingiz bilan qayta kirishga urinib ko‘ring. Buzg‘unchi ikki bosqichli parol qo‘ygan bo‘lsa, kirish uchun SMS kodidan tashqari o‘sha parol ham so‘raladi.

> Yordam berish uchun yozgan «Telegram xodimi» yoki «xavfsizlik xizmati» kod, parol yoki pochta parolini so‘rasa, bu ikkinchi buzish urinishi. Bularni hech kimga bermang.

## Kirish pochtasini almashtirib qo‘yishsa, nima bo‘ladi?

Telegram’da ikki xil pochta bor, ularni adashtirmang.

| Pochta turi | Nima uchun kerak | Manba |
|---|---|---|
| Kirish pochtasi (login email) | Telegram kirish kodini shu pochtaga yuborishi mumkin | [User Authorization](https://core.telegram.org/api/auth) |
| Tiklash pochtasi (recovery email) | Ikki bosqichli parolni unutsangiz, tiklash xati shu manzilga keladi | [Two-factor authentication](https://core.telegram.org/api/srp) |

Texnik hujjatda kirish pochtasini almashtirish akkauntga kirilgandan keyingi amal sifatida tasvirlangan. Shuning uchun pochta siz bilmagan holda almashgan bo‘lsa, akkauntingizda begona seans bo‘lgan bo‘lishi mumkin.

Nima qilish kerak:

- avval begona seanslarni tugating va ikki bosqichli parolni yoqing;
- keyin ilova sozlamalarida kirish pochtasini o‘zingiznikiga qaytaring;
- yangi pochtaga kira olmasangiz, texnik hujjatga ko‘ra kirish pochtasini qayta tiklashni so‘rash mumkin. Bu ilovada qanday ko‘rinishini va shartlarini kirish oynasida tekshiring.

Allaqachon ulangan tiklash pochtasini almashtirish tartibi texnik sahifada yozilmagan. Uni ilovadagi 2-Step Verification bo‘limida tekshiring.

## Parolni tiklash so‘rovi keldi: bekor qilsam yetarlimi?

Yo‘q, bekor qilish faqat birinchi qadam.

Unutilgan ikki bosqichli parolni tiklashning ikki yo‘li bor. Birinchisi — oldin ko‘rsatilgan tiklash pochtasiga xat yuborish. Ikkinchisi — pochtasiz tiklash. Texnik hujjatga ko‘ra, uni faqat akkauntga kirilgan seansdan so‘rash mumkin. Demak, siz so‘ramagan bunday so‘rov kelsa, akkauntingizda begona seans bo‘lishi mumkin.

So‘rovdan keyin server tomonida 7 kunlik muddat boshlanadi. Shu davrda tiklashni bekor qila olasiz. Lekin so‘rovni yuborgan seans ochiq qolsa, xavf ham qoladi. Shuning uchun:

1. Tiklash so‘rovini bekor qiling.
2. Settings > Devices’da begona seanslarni tugating.
3. Ikki bosqichli parolni yangi, boshqa joyda ishlatilmagan parolga almashtiring.
4. Tiklash pochtasi o‘zingizniki ekanini tekshiring.

Postda aytilishicha, so‘rov bekor qilingandan keyin ham tarqatmalar davom etgan. Rasmiy manba buni tushuntirmaydi. So‘rovni bekor qilish begona seansni ham yopishi hech qayerda aytilmagan, shuning uchun 2-qadamni tashlab ketmang.

## Spam sabab akkauntim cheklanib qolishi mumkinmi?

Ha, mumkin. Kimdir sizning nomingizdan reklama tarqatsa, qabul qiluvchilar akkauntingiz ustidan shikoyat qilishi mumkin.

Telegram FAQ’ga ko‘ra:

- shikoyat qilingan akkauntlar faqat o‘z raqamini kontaktga saqlagan odamlarga yoza oladi;
- boshqa foydalanuvchilarning shikoyatlari sabab cheklangan akkaunt muzlatiladi.

Begona seansni qancha tez yopsangiz, shuncha kam spam ketadi va shikoyatlar ham kamroq bo‘ladi. Havola ochishning o‘zi bloklanishga olib keladimi degan savolni [alohida maqolada](/blog/telegram-shubhali-havola-akkaunt-bloklanishi) ko‘rib chiqqanmiz.

## Akkauntni oldindan qanday himoyalash mumkin?

Quyidagi choralar Telegram FAQ’da tasvirlangan. Ularni buzilishdan oldin yoqib qo‘ygan ma’qul.

| Himoya chorasi | Nima beradi | Nimaga e’tibor berish kerak |
|---|---|---|
| Ikki bosqichli parol | Kirish uchun SMS kodidan tashqari parol ham kerak bo‘ladi | Settings > Privacy and Security > 2-Step Verification |
| Tiklash pochtasi | Parolni unutsangiz, kirishni qaytarishga yordam beradi | Pochtaning o‘zi ham kuchli parol bilan himoyalangan bo‘lsin |
| Passkey | SMS kodisiz, qurilma PIN-kodi, barmoq izi yoki yuz skaneri bilan kirish | Ilovangizda bu imkoniyat borligini sozlamalarda tekshiring |
| Seanslarni ko‘rib turish | Begona kirishni vaqtida sezasiz | Settings > Devices ro‘yxatini vaqti-vaqti bilan oching |

Bundan tashqari bir nechta oddiy qoida bor:

- SMS kodi, Telegram’ga kelgan kirish kodi va ikki bosqichli parolni hech kimga aytmang. Do‘st, «operator» yoki «Telegram xodimi» so‘rasa ham.
- Bitta parolni Telegram, pochta va boshqa saytlarda takrorlamang.
- Kirish kodi so‘ralmagan holda kelsa, kimdir kirishga urinayotgan bo‘lishi mumkin. Bunday holatda nima qilish kerakligini [+888 raqam bo‘yicha qo‘llanmada](/blog/888-raqam-login-kodi-sorovlari-himoya) batafsil yozganmiz: qadamlar oddiy raqamlar uchun ham bir xil.

## Premium olish akkaunt xavfsizligiga ta’sir qiladimi?

Akkaunt buzilganda ko‘pchilik pullik xizmatlarga ham shubha bilan qaraydi. Asosiy farq — xizmat sizdan nima so‘rashida.

Premiumtg’da Telegram Premium username bo‘yicha yuboriladi. Akkauntga kirish, login kodi yoki parol so‘ralmaydi, obuna 10 soniyada avtomatik faollashadi. Premium statusni faqat Telegram beradi. Username esa ochiq ma’lumot, uni bilish akkauntga kirishga yetmaydi: bu haqda [username berish xavflimi](/blog/username-berish-xavfsizmi) maqolasida yozganmiz.

Kim «Premium ulab beraman» deb kod yoki parol so‘rasa, u sotuvchi emas, firibgar. Boshqa belgilarini [firibgarlardan himoya qo‘llanmasida](/blog/telegram-premium-firibgarlikdan-himoya) jamlaganmiz.

Premiumtg mustaqil xizmat. Buyurtma [@premiumtg_uzbot](https://t.me/premiumtg_uzbot) orqali so‘mda beriladi, narx va mavjud to‘lov usullari ham shu botda ko‘rinadi. Buyurtma bo‘yicha savollar [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport) orqali hal qilinadi.

## Ko‘p so‘raladigan savollar

### Akkauntimdan kazino reklamasi ketyapti, lekin men hech narsa bosmadim — bu qanday bo‘ladi?

Reklamani akkauntga kirib olgan begona seans yuborayotgan bo‘lishi mumkin. Qanday kirilgani rasman tushuntirilmagan, shuning uchun sababni qidirishdan oldin Settings > Devices’da notanish seanslarni yoping.

### iPhone’ni yangilasam buzilgan akkaunt o‘zi tiklanadimi?

Yo‘q. iOS yoki Telegram yangilanishi ochiq turgan begona seansni yopmaydi, uni qo‘lda tugatish va ikki bosqichli parol qo‘yish kerak. Yangilanish faqat umumiy ehtiyot chorasi.

### Begona seansni tugatdim, u yana kirib olishi mumkinmi?

Ikki bosqichli parol o‘rnatilgan bo‘lsa, Telegram FAQ’ga ko‘ra u parolni bilmagani uchun qayta kira olmaydi. Parol bo‘lmasa, kirish kodini qo‘lga kiritgan odam yana urinishi mumkin.

### Telegram kirish pochtamni boshqasiga almashtirib qo‘yishdi, nima qilaman?

Pochtani almashtirish akkauntga kirilgandan keyin bajariladi, shuning uchun avval begona seanslarni yopib, parol qo‘ying. So‘ng pochtani o‘zingiznikiga qaytaring. Yangi pochtaga kira olmasangiz, kirish pochtasini qayta tiklashni so‘rash imkoni bor.

### Parolni tiklash so‘rovi keldi, lekin men so‘ramaganman — xavflimi?

Ha, e’tibor berish kerak: pochtasiz tiklashni faqat akkauntga kirilgan seansdan so‘rash mumkin. So‘rovni 7 kunlik muddat ichida bekor qiling va shu zahoti begona seanslarni tugating.

### Passkey 2FA parolining o‘rnini bosadimi?

Telegram FAQ passkey’ni SMS kodisiz, PIN, barmoq izi yoki yuz skaneri bilan kirish usuli deb tasvirlaydi. Uning parolni to‘liq almashtirishi aytilmagan, shuning uchun ikki bosqichli parolni ham yoqib qo‘ying.

### Akkauntim muzlatildi — bu buzilgani uchunmi?

Bevosita emas. Telegram FAQ’ga ko‘ra, akkaunt boshqa foydalanuvchilarning shikoyatlari sabab cheklansa, muzlatiladi. Akkauntingizdan spam ketgan bo‘lsa, shikoyatlar aynan shundan kelgan bo‘lishi mumkin.`,
    ru: `По Telegram-каналам разошлось сообщение: «аккаунты владельцев iPhone массово взламывают уже три недели». На официальных страницах Telegram заявлений о таком инциденте нет. Но если с вашего аккаунта уходит реклама казино, которую вы не отправляли, проблема есть, и решать её нужно сразу. Шаги ниже основаны на официальном [Telegram FAQ](https://telegram.org/faq) и технической документации Telegram.

## Правда ли, что Telegram на iPhone взламывают массово?

В посте одного канала три утверждения: аккаунты владельцев iPhone взламывают уже три недели, с чужих профилей рассылают рекламу китайских казино, а почту для входа подменяют.

Ни одно из них официальные источники не подтверждают:

- официального заявления Telegram о массовом взломе аккаунтов на iOS нет;
- о сроке в «три недели» и о рекламе казино официальной информации тоже нет;
- нет и официальных сообщений об уязвимости в iOS-приложении Telegram в 2026 году или об обновлении, которое её закрывает.

При этом взлом отдельного аккаунта — реальный риск. Telegram FAQ напоминает, что аккаунт привязан к номеру телефона: у кого номер, у того и аккаунт. Если кто-то получит код входа, а при включённой двухэтапной проверке ещё и пароль, он сможет войти в ваш аккаунт.

Как именно взламывают аккаунты, в посте не сказано, и официальные источники этого не объясняют. Поэтому меры ниже подходят не только для iPhone: на Android и компьютере они работают точно так же.

> Обновлять iOS и Telegram — полезная привычка. Но обновление само не закроет чужой сеанс, который уже вошёл в аккаунт: его нужно завершить вручную.

## Как понять, что аккаунт взломан?

Признаки того, что в аккаунт вошёл кто-то посторонний:

- в чатах есть сообщения, которые вы не отправляли, например реклама казино или «быстрого заработка»;
- появились чаты и каналы, в которые вы не вступали, или незнакомые контакты;
- пришло сообщение о коде входа или сбросе пароля, хотя вы ничего не запрашивали;
- пришло письмо о смене почты для входа;
- знакомые пишут: «от тебя пришла странная ссылка».

Самая надёжная проверка — список активных сеансов. Он находится в разделе **Settings > Devices** («Настройки > Устройства») или **Privacy and Security > Active Sessions**. Если в списке есть незнакомое устройство, город или название приложения, считайте этот сеанс чужим.

Откуда в контактах берутся незнакомые люди, Telegram официально не объяснял. Гадать не будем: просто считайте это ещё одним поводом проверить сеансы.

## С аккаунта идёт спам: что делать прямо сейчас?

Если вы ещё можете зайти в аккаунт со своего телефона, действуйте в таком порядке.

1. **Завершите чужие сеансы.** В разделе Settings > Devices выберите незнакомый сеанс и завершите его. В [технической документации](https://core.telegram.org/method/auth.resetAuthorizations) Telegram описана и возможность завершить разом все сеансы, кроме текущего. Если не можете понять, какой сеанс чей, воспользуйтесь ею.
2. **Включите двухэтапную проверку.** Путь: Settings > Privacy and Security > 2-Step Verification. После этого для входа понадобится и код из SMS, и пароль. По словам Telegram FAQ, если пароль установлен, человек, чей сеанс вы завершили, не сможет войти снова — он не знает пароля.
3. **Привяжите почту для восстановления.** Она поможет вернуть доступ, если вы забудете пароль. Саму почту тоже защитите надёжным паролем: кто получил доступ к почте, тот на шаг ближе и к вашему Telegram.
4. **Проверьте почту для входа.** Если адрес не ваш, выполните шаги из следующего раздела.
5. **Предупредите контакты.** Достаточно короткого сообщения: «Не открывайте ссылки, которые приходят от меня». Выйдите из чатов и каналов, в которые вы не вступали.
6. **Обновите iOS и Telegram.** Это общая мера предосторожности, а не ответ на какую-то конкретную уязвимость.

Если вас полностью выкинули из аккаунта, попробуйте войти заново по своему номеру. Если взломщик успел установить пароль двухэтапной проверки, кроме кода из SMS потребуется и этот пароль.

> Если вам пишет «сотрудник Telegram» или «служба безопасности» и просит код, пароль или пароль от почты, — это вторая попытка взлома. Никому их не сообщайте.

## Что будет, если подменили почту для входа?

В Telegram есть два разных адреса почты, и их легко перепутать.

| Тип почты | Зачем нужна | Источник |
|---|---|---|
| Почта для входа (login email) | Telegram может отправлять на неё код входа | [User Authorization](https://core.telegram.org/api/auth) |
| Почта для восстановления (recovery email) | Если забудете пароль двухэтапной проверки, письмо для сброса придёт сюда | [Two-factor authentication](https://core.telegram.org/api/srp) |

В технической документации смена почты для входа описана как действие после входа в аккаунт. Значит, если почта сменилась без вашего ведома, в аккаунте, скорее всего, был чужой сеанс.

Что делать:

- сначала завершите чужие сеансы и включите двухэтапную проверку;
- затем в настройках приложения верните свою почту для входа;
- если доступа к новой почте у вас нет, по технической документации можно запросить сброс почты для входа. Как это выглядит в приложении и какие там условия, проверьте на экране входа.

Порядок замены уже привязанной почты для восстановления на технической странице не описан. Проверьте его в разделе 2-Step Verification в приложении.

## Пришёл запрос на сброс пароля: достаточно его отменить?

Нет, отмена — только первый шаг.

Забытый пароль двухэтапной проверки можно восстановить двумя способами. Первый — письмо на указанную ранее почту для восстановления. Второй — сброс без почты. По технической документации его можно запросить только из сеанса, в котором уже выполнен вход. Значит, если пришёл такой запрос, а вы его не отправляли, в аккаунте может быть чужой сеанс.

После запроса на сервере запускается 7-дневный срок. В течение этого времени сброс можно отменить. Но пока сеанс, отправивший запрос, остаётся открытым, остаётся и риск. Поэтому:

1. Отмените запрос на сброс.
2. Завершите чужие сеансы в Settings > Devices.
3. Смените пароль двухэтапной проверки на новый, нигде больше не используемый.
4. Убедитесь, что почта для восстановления — ваша.

В посте говорится, что рассылки продолжались и после отмены запроса. Официальные источники этого не объясняют. Нигде не сказано, что отмена запроса закрывает и чужой сеанс, поэтому не пропускайте шаг 2.

## Могут ли аккаунт ограничить из-за спама?

Да, могут. Если кто-то рассылает рекламу от вашего имени, получатели могут пожаловаться на ваш аккаунт.

По данным Telegram FAQ:

- аккаунты, на которые пожаловались, могут писать только тем, кто сохранил их номер в контактах;
- аккаунт, ограниченный из-за жалоб других пользователей, замораживается.

Чем быстрее вы закроете чужой сеанс, тем меньше спама уйдёт и тем меньше будет жалоб. Может ли блокировка наступить просто из-за открытой ссылки, мы разобрали [в отдельной статье](/blog/telegram-shubhali-havola-akkaunt-bloklanishi).

## Как защитить аккаунт заранее?

Эти меры описаны в Telegram FAQ. Лучше включить их до того, как что-то случится.

| Мера защиты | Что даёт | На что обратить внимание |
|---|---|---|
| Пароль двухэтапной проверки | Для входа кроме кода из SMS нужен ещё и пароль | Settings > Privacy and Security > 2-Step Verification |
| Почта для восстановления | Помогает вернуть доступ, если забудете пароль | Сама почта тоже должна быть защищена надёжным паролем |
| Passkey | Вход без кода из SMS — по PIN-коду устройства, отпечатку пальца или скану лица | Проверьте в настройках, есть ли эта функция в вашем приложении |
| Контроль сеансов | Вы вовремя заметите чужой вход | Время от времени открывайте список Settings > Devices |

И ещё несколько простых правил:

- Никому не сообщайте код из SMS, код входа, пришедший в Telegram, и пароль двухэтапной проверки — даже если просит друг, «оператор» или «сотрудник Telegram».
- Не используйте один и тот же пароль для Telegram, почты и других сайтов.
- Если код входа пришёл без вашего запроса, возможно, кто-то пытается войти в аккаунт. Что делать в такой ситуации, мы подробно описали в [инструкции для номеров +888](/blog/888-raqam-login-kodi-sorovlari-himoya): для обычных номеров шаги те же.

## Влияет ли покупка Premium на безопасность аккаунта?

После взлома многие начинают с подозрением относиться и к платным сервисам. Главное отличие — в том, что сервис у вас просит.

В Premiumtg Telegram Premium отправляется по username. Вход в аккаунт, код входа или пароль не запрашиваются, подписка активируется автоматически за 10 секунд. Статус Premium выдаёт только сам Telegram. А username — открытая информация, и одного его недостаточно, чтобы войти в аккаунт: об этом мы писали в статье [«Опасно ли сообщать username»](/blog/username-berish-xavfsizmi).

Тот, кто обещает «подключить Premium» и просит код или пароль, — не продавец, а мошенник. Другие признаки мы собрали в [руководстве по защите от мошенников](/blog/telegram-premium-firibgarlikdan-himoya).

Premiumtg — независимый сервис. Заказ оформляется в сумах через [@premiumtg_uzbot](https://t.me/premiumtg_uzbot), там же видны цены и доступные способы оплаты. Вопросы по заказу решаются через [@StarsPaymeeSupport](https://t.me/StarsPaymeeSupport).

## Часто задаваемые вопросы

### С моего аккаунта рассылают рекламу казино, хотя я ничего не нажимал, — как так?

Рекламу может отправлять чужой сеанс, который вошёл в ваш аккаунт. Как именно был выполнен вход, официально не объясняется, поэтому прежде чем искать причину, закройте незнакомые сеансы в Settings > Devices.

### Если обновить iPhone, взломанный аккаунт восстановится сам?

Нет. Обновление iOS или Telegram не закрывает открытый чужой сеанс — его нужно завершить вручную и установить пароль двухэтапной проверки. Обновление — лишь общая мера предосторожности.

### Я завершил чужой сеанс — может ли взломщик войти снова?

Если установлен пароль двухэтапной проверки, по данным Telegram FAQ он не сможет войти повторно, потому что не знает пароля. Без пароля тот, кто получил код входа, может попробовать снова.

### Мне подменили почту для входа в Telegram — что делать?

Почту для входа меняют уже после входа в аккаунт, поэтому сначала закройте чужие сеансы и установите пароль, а потом верните свой адрес. Если доступа к новой почте нет, можно запросить сброс почты для входа.

### Пришёл запрос на сброс пароля, который я не отправлял, — это опасно?

Да, на это стоит обратить внимание: сброс без почты можно запросить только из сеанса, где выполнен вход. Отмените запрос в течение 7-дневного срока и сразу завершите чужие сеансы.

### Заменяет ли passkey пароль двухэтапной проверки?

Telegram FAQ описывает passkey как способ входа без кода из SMS — по PIN-коду, отпечатку пальца или скану лица. О том, что он полностью заменяет пароль, не сказано, поэтому включите и двухэтапную проверку.

### Мой аккаунт заморозили — это из-за взлома?

Не напрямую. По данным Telegram FAQ, аккаунт замораживается, если его ограничили из-за жалоб других пользователей. Если с вашего аккаунта шёл спам, жалобы могли прийти именно из-за него.`,
  },
};
