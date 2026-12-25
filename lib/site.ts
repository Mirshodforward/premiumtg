// Markaziy konfiguratsiya: narxlar, to‘lov usullari, aloqa va sayt ma’lumotlari shu yerda boshqariladi.
import type { Lang } from "./translations";

export const SITE = {
  name: "Premiumtg",
  domain: "https://premiumtg.uz",
  tagline: "Telegram Premium — ko‘proq imkoniyat",
  description:
    "O‘zbekistonda Telegram Premium sotib olish: 3, 6, 12 oylik narxlar, username orqali ulash va Click, Payme, Paynet, Uzum Bank to‘lov qo‘llanmalari.",
  supportUsername: "StarsPaymeeSupport",
  supportUrl: "https://t.me/StarsPaymeeSupport",
  botUsername: "premiumtg_uzbot",
  botUrl: "https://t.me/premiumtg_uzbot",
  channelUsername: "StarsPaymee",
  channelUrl: "https://t.me/StarsPaymee",
  ofertaUrl: "https://premiumtg.uz/oferta",
  ogImage: "/opengraph-image",
} as const;

/**
 * Bosiladigan «Botni ochish» havolasi — manba belgisi bilan (2026-11-07). Bot `site_premiumtg_<joy>` ni
 * mijozning BIRINCHI manbasi sifatida yozadi → admin panelda Google/sayt orqali kelganlar ko‘rinadi.
 * schema.org `sameAs` va llms.txt uchun toza `SITE.botUrl` qoladi (rasmiy profil havolasi belgisiz bo‘lsin).
 */
export function botCtaUrl(place: string): string {
  return `${SITE.botUrl}?start=site_premiumtg_${place}`;
}

/** Narx va to‘lov foizlari @premiumtg_uzbot do‘koni bilan oxirgi marta solishtirilgan kun */
export const PRICES_CHECKED = "2026-12-25";

export type Plan = {
  id: string;
  duration: string;
  months: number;
  /** Qo‘shimcha haqsiz narx (QR yoki karta o‘tkazmasi), so‘m */
  price: number;
  perMonth: number;
  /** 3 oylik narxda shuncha oy olishga nisbatan foyda, % */
  saving: number;
};

// Narx o‘zgarsa faqat shu ro‘yxatni tahrirlang: oylik hisob, foyda, jadval va FAQ o‘zi hisoblanadi.
const PRICES: [months: number, price: number][] = [
  [3, 159900],
  [6, 216000],
  [12, 388000],
];

const baseMonth = PRICES[0][1] / PRICES[0][0];

export const PREMIUM_PLANS: Plan[] = PRICES.map(([months, price]) => ({
  id: `premium-${months}`,
  duration: `${months} oy`,
  months,
  price,
  perMonth: Math.round(price / months),
  saving: Math.round((1 - price / (baseMonth * months)) * 100),
}));

// Akkauntga kirib berish xizmati — alohida xizmat, saytda ko‘rsatilmaydi.
export const LOGIN_PLANS = [
  { id: "login-1", duration: "1 oy", months: 1, price: 50000 },
  { id: "login-12", duration: "1 yil", months: 12, price: 300000 },
];

/** Botdagi to‘lov usullari va ularning qo‘shimcha haqi (%) */
export const PAY_FEES = { transfer: 0, sbp: 3, apps: 12 } as const;

/** Do‘kon qo‘shimcha haqni 100 so‘mgacha yaxlitlaydi */
export function withFee(price: number, fee: number): number {
  return fee ? Math.round((price * (100 + fee)) / 10000) * 100 : price;
}

/** 388000 → «388 000» (uzilmaydigan bo‘shliq bilan, uch tilda bir xil) */
export function num(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}

const CURRENCY: Record<Lang, string> = { uz: "so‘m", ru: "сум", en: "so‘m" };

export function som(value: number, lang: Lang = "uz"): string {
  return `${num(value)}\u00a0${CURRENCY[lang]}`;
}

/** Avtoblogyoz yozgan maqolalar shu nom bilan chaqiradi (lib/blog/posts/auto/*.ts) */
export const formatSom = (value: number) => som(value);

export const SITE_UPDATED = "2026-12-25";
