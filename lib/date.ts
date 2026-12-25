import type { Lang } from "./translations";

// Explicit month names keep SSR and browsers with different ICU locale data identical.
const MONTHS: Record<Lang, string[]> = {
  uz: [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avgust",
    "sentabr",
    "oktabr",
    "noyabr",
    "dekabr",
  ],
  ru: [
    "января",
    "февраля",
    "марта",
    "апреля",
    "мая",
    "июня",
    "июля",
    "августа",
    "сентября",
    "октября",
    "ноября",
    "декабря",
  ],
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
};
export function formatDate(date: string, lang: Lang): string {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  const name = MONTHS[lang][month - 1];
  return lang === "en" ? `${name} ${day}, ${year}` : `${day} ${name}, ${year}`;
}

/** Gap ichidagi to‘liq sana: «2026-yil 25-dekabr», «25 декабря 2026 года», «December 25, 2026» */
export function longDate(date: string, lang: Lang): string {
  const [year, month, day] = date.slice(0, 10).split("-").map(Number);
  const name = MONTHS[lang][month - 1];
  if (lang === "uz") return `${year}-yil ${day}-${name}`;
  if (lang === "ru") return `${day} ${name} ${year} года`;
  return `${name} ${day}, ${year}`;
}

/** Bugundan `months` oy keyingi kun (YYYY-MM-DD). 31-avgust + 6 oy → 28-fevral */
export function addMonths(from: Date, months: number): string {
  const first = new Date(from.getFullYear(), from.getMonth() + months, 1);
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const day = Math.min(from.getDate(), last);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${first.getFullYear()}-${two(first.getMonth() + 1)}-${two(day)}`;
}
