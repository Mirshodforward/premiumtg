import type { CSSProperties } from "react";
import { PAY_FEES, PREMIUM_PLANS, som, withFee } from "@/lib/site";
import { fill, type HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";
import { StatusBar } from "./parts";

/** @premiumtg_uzbot do‘konining ikki ekrani: xarid va to‘lov usuli. Narxlar lib/site.ts dan */

export function BuyScreen({
  c,
  lang,
  selected,
}: {
  c: HomeCopy;
  lang: Lang;
  selected: number;
}) {
  const t = c.phone.store;
  return (
    <div className="shop">
      <StatusBar light />
      <b className="shop-top">PremiumTG</b>
      <img
        src="/brand/star.webp"
        alt=""
        width={300}
        height={300}
        loading="lazy"
      />
      <b className="shop-t">Telegram Premium</b>
      <div className="shop-l">
        {t.field}
        <span>{t.self}</span>
      </div>
      <div className="shop-u">
        <i>{c.phone.profile.name[0]}</i>
        <span>
          <b>{c.phone.profile.name}</b>
          <small>@dilnoza</small>
        </span>
        <svg viewBox="0 0 24 24">
          <path d="m5 12.5 4.6 4.6L19 7.5" />
        </svg>
      </div>
      {PREMIUM_PLANS.map((p, i) => (
        <div key={p.id} className={`shop-p${i === selected ? " is-on" : ""}`}>
          <img
            src="/brand/star-224.webp"
            alt=""
            width={26}
            height={26}
            loading="lazy"
          />
          <span>{t.months[i]}</span>
          <b>{som(p.price, lang)}</b>
        </div>
      ))}
      <span className="shop-b">
        {t.buy} — {som(PREMIUM_PLANS[selected].price, lang)}
      </span>
    </div>
  );
}

const METHODS: [name: string, mark: string, color: string, fee: number][] = [
  ["Click", "C", "#0a6cff", PAY_FEES.apps],
  ["Payme", "P", "#11a4b8", PAY_FEES.apps],
  ["Uzum Bank", "U", "#7000ff", PAY_FEES.apps],
  ["Paynet", "P", "#1d9a55", PAY_FEES.apps],
];

export function PayScreen({
  c,
  lang,
  selected,
}: {
  c: HomeCopy;
  lang: Lang;
  selected: number;
}) {
  const t = c.phone.store;
  const { price } = PREMIUM_PLANS[selected];
  return (
    <div className="shop is-pay">
      <StatusBar light />
      <div className="shop-sheet">
        <b className="shop-h">{t.choose}</b>
        <div className="shop-m is-on">
          <i style={{ "--c": "#2467f4" } as CSSProperties}>
            <svg viewBox="0 0 24 24">
              <path d="M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h2.5M20 14v2.5M14 20v-2M18 20h2v-1" />
            </svg>
          </i>
          <span>
            {t.qr}
            <small>{t.qrHint}</small>
          </span>
          <b>{som(price, lang)}</b>
        </div>
        <div className="shop-m">
          <i style={{ "--c": "#1c3f94" } as CSSProperties}>U</i>
          <span>{t.card}</span>
          <b>{som(price, lang)}</b>
        </div>
        {METHODS.map(([name, mark, color, fee]) => (
          <div className="shop-m" key={name}>
            <i style={{ "--c": color } as CSSProperties}>{mark}</i>
            <span>{name}</span>
            <b>
              {som(price, lang)}
              <small>
                {fill(t.tax, { x: som(withFee(price, fee) - price, lang) })}
              </small>
            </b>
          </div>
        ))}
        <span className="shop-b">{t.pay}</span>
      </div>
    </div>
  );
}
