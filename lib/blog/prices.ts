import { PREMIUM_PLANS, num } from "@/lib/site";
import type { LocaleText } from "./types";

const [p3, p6, p12] = PREMIUM_PLANS;
const floor = (value: number, step: number) => Math.floor(value / step) * step;

/**
 * Maqola matnidagi narx belgilari: «{{narx12}} so‘m» → «388 000 so‘m».
 * Hammasi lib/site.ts dagi narxlardan hisoblanadi, shuning uchun narx o‘zgarsa maqolalar ham yangilanadi.
 */
const VALUES: Record<string, string | number> = {
  narx3: num(p3.price),
  narx6: num(p6.price),
  narx12: num(p12.price),
  oy3: num(p3.perMonth),
  oy6: num(p6.perMonth),
  oy12: num(p12.perMonth),
  // Yaxlitlangan oylik narx: «53 000 dan 32 000 ga»
  oyMing3: num(floor(p3.perMonth, 1000)),
  oyMing12: num(floor(p12.perMonth, 1000)),
  // Bir yilga aylantirilgan narx va 12 oylik bilan farqi
  yil3: num(p3.price * 4),
  yil6: num(p6.price * 2),
  farq: num(p3.price * 4 - p12.price),
  farqMin: num(floor(p3.price * 4 - p12.price, 10000)),
  // Har oyda 3 oylikka nisbatan tejaladigan pul va foiz
  tejash6: num(p3.perMonth - p6.perMonth),
  tejash12: num(p3.perMonth - p12.perMonth),
  foiz6: p6.saving,
  foiz12: p12.saving,
  kun12: num(Math.round(p12.price / 365)),
};

const swap = (text: string) =>
  text.replace(/\{\{(\w+)\}\}/g, (token, key: string) => {
    if (!(key in VALUES)) throw new Error(`Noma’lum narx belgisi: ${token}`);
    return String(VALUES[key]);
  });

export function withPrices(text: LocaleText): LocaleText {
  return {
    uz: swap(text.uz),
    ru: swap(text.ru),
    ...(text.en ? { en: swap(text.en) } : {}),
  };
}
