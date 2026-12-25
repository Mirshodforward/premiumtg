import type { Lang } from "./translations";
import { PAY_FEES, PREMIUM_PLANS, SITE, som, withFee } from "./site";

const [p3, p6, p12] = PREMIUM_PLANS;
const fee = PAY_FEES.apps;

/** Ko‘rinadigan savol-javob. JSON-LD (app/page.tsx) ham shu matndan olinadi, narxlar lib/site.ts dan. */
export const HOME_FAQ: Record<Lang, { question: string; answer: string }[]> = {
  uz: [
    {
      question: "O‘zbekistonda Telegram Premium qanday olinadi?",
      answer: `@${SITE.botUsername} botini oching, 3, 6 yoki 12 oylik muddatni tanlang va Premium oladigan odamning username’ini yozing. So‘mda to‘laysiz. To‘lov tasdiqlangach, Premium odatda 5 soniyadan 2 daqiqagacha ulanadi.`,
    },
    {
      question: "Telegram Premium qancha turadi?",
      answer: `3 oy ${som(p3.price)}, 6 oy ${som(p6.price)}, 12 oy ${som(p12.price)}. 12 oylikda bir oy ${som(p12.perMonth)}ga tushadi, to‘lov esa butun muddat uchun bir marta qilinadi. Bu narxlar QR yoki karta o‘tkazmasi uchun: Click, Payme, Paynet va Uzum orqali ${fee}% qo‘shiladi.`,
    },
    {
      question: "Click, Payme, Paynet yoki Uzum Bank bilan to‘lasa bo‘ladimi?",
      answer: `Ha. Bu usullarda summaga ${fee}% qo‘shiladi: 3 oy ${som(withFee(p3.price, fee))}, 6 oy ${som(withFee(p6.price, fee))}, 12 oy ${som(withFee(p12.price, fee))}. QR yoki Uzcard va Humo kartadan o‘tkazmada qo‘shimcha haq yo‘q. Ayni paytda ishlayotgan usullarni bot buyurtma vaqtida ko‘rsatadi.`,
    },
    {
      question: "Premium olish uchun Telegram parolini berish kerakmi?",
      answer:
        "Yo‘q. Premium username orqali sovg‘a tarzida ulanadi, akkauntga kirish shart emas. Parolni, Telegram yuborgan kodni yoki QR orqali kirishni hech kimga bermang: so‘ragan odam firibgar.",
    },
    {
      question: "1 oylik Premium bormi?",
      answer:
        "Hozir yo‘q. Telegram username orqali sovg‘ani 3, 6 va 12 oyga beradi, botda ham shu uch muddat bor. Sinab ko‘rmoqchi bo‘lsangiz, eng qisqasi 3 oylik.",
    },
    {
      question: "Pul yechildi, Premium kelmadi. Nima qilaman?",
      answer: `Qayta to‘lamang. Avval botdagi buyurtma holatiga va username to‘g‘ri yozilganiga qarang. Keyin chek, buyurtma raqami va username bilan @${SITE.supportUsername} yordam xizmatiga yozing. Parol yoki kod yubormang.`,
    },
    {
      question: "Boshqa odamga Telegram Premium sovg‘a qilsam bo‘ladimi?",
      answer:
        "Ha. O‘zingizniki o‘rniga do‘stingizning username’ini yozasiz, Premium to‘g‘ridan to‘g‘ri unga boradi. Undan hech narsa talab qilinmaydi. To‘lashdan oldin username va muddatni yana bir bor tekshiring.",
    },
  ],
  ru: [
    {
      question: "Как купить Telegram Premium в Узбекистане?",
      answer: `Откройте бот @${SITE.botUsername}, выберите 3, 6 или 12 месяцев и укажите username того, кто получит Premium. Оплата в сумах. После подтверждения платежа Premium обычно подключается за время от 5 секунд до 2 минут.`,
    },
    {
      question: "Сколько стоит Telegram Premium?",
      answer: `3 месяца ${som(p3.price, "ru")}, 6 месяцев ${som(p6.price, "ru")}, 12 месяцев ${som(p12.price, "ru")}. В годовом варианте месяц выходит в ${som(p12.perMonth, "ru")}, но платите вы один раз за весь срок. Это цены для QR и перевода с карты: через Click, Payme, Paynet и Uzum добавляется ${fee}%.`,
    },
    {
      question: "Можно оплатить через Click, Payme, Paynet или Uzum Bank?",
      answer: `Да. К сумме добавляется ${fee}%: 3 месяца ${som(withFee(p3.price, fee), "ru")}, 6 месяцев ${som(withFee(p6.price, fee), "ru")}, 12 месяцев ${som(withFee(p12.price, fee), "ru")}. По QR и переводом с карты Uzcard или Humo доплаты нет. Какие способы работают сейчас, бот покажет при заказе.`,
    },
    {
      question: "Нужно ли сообщать пароль от Telegram?",
      answer:
        "Нет. Premium приходит как подарок по username, входить в аккаунт не нужно. Никому не давайте пароль, код от Telegram и вход по QR: кто их просит, тот мошенник.",
    },
    {
      question: "Есть ли Premium на 1 месяц?",
      answer:
        "Сейчас нет. Telegram дарит подписку по username на 3, 6 и 12 месяцев, в боте те же три срока. Чтобы попробовать, возьмите самый короткий, на 3 месяца.",
    },
    {
      question: "Деньги списали, а Premium не пришёл. Что делать?",
      answer: `Не платите второй раз. Сначала проверьте статус заказа в боте и правильность username. Затем напишите в поддержку @${SITE.supportUsername}: приложите чек, номер заказа и username. Пароли и коды не отправляйте.`,
    },
    {
      question: "Можно подарить Premium другому человеку?",
      answer:
        "Да. Вместо своего username укажите username друга, и Premium придёт сразу ему. От него ничего не требуется. Перед оплатой ещё раз проверьте username и срок.",
    },
  ],
  en: [
    {
      question: "How do I buy Telegram Premium in Uzbekistan?",
      answer: `Open the @${SITE.botUsername} bot, choose 3, 6 or 12 months and type the username that should get Premium. You pay in so‘m. Once the payment is confirmed, Premium usually starts within 5 seconds to 2 minutes.`,
    },
    {
      question: "How much does Telegram Premium cost?",
      answer: `3 months ${som(p3.price, "en")}, 6 months ${som(p6.price, "en")}, 12 months ${som(p12.price, "en")}. The yearly option works out at ${som(p12.perMonth, "en")} a month, paid once for the whole term. These prices are for QR and card transfers: Click, Payme, Paynet and Uzum add ${fee}%.`,
    },
    {
      question: "Can I pay with Click, Payme, Paynet or Uzum Bank?",
      answer: `Yes. They add ${fee}%: 3 months ${som(withFee(p3.price, fee), "en")}, 6 months ${som(withFee(p6.price, fee), "en")}, 12 months ${som(withFee(p12.price, fee), "en")}. QR and Uzcard or Humo card transfers have no extra fee. The bot shows which methods are working when you order.`,
    },
    {
      question: "Do I need to share my Telegram password?",
      answer:
        "No. Premium arrives as a gift to a username, so nobody has to sign in to your account. Never give anyone your password, a code from Telegram or a QR sign-in: whoever asks is a scammer.",
    },
    {
      question: "Is there a 1-month Premium?",
      answer:
        "Not at the moment. Telegram gifts subscriptions to a username for 3, 6 or 12 months, and the bot offers the same three terms. To try it out, take the shortest one, 3 months.",
    },
    {
      question: "I paid but Premium has not arrived. What now?",
      answer: `Don’t pay again. First check the order status in the bot and that the username is correct. Then write to @${SITE.supportUsername} with the receipt, order number and username. Never send passwords or codes.`,
    },
    {
      question: "Can I gift Premium to someone else?",
      answer:
        "Yes. Enter your friend’s username instead of your own and Premium goes straight to them. They don’t have to do anything. Check the username and the term once more before you pay.",
    },
  ],
};
