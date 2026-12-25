"use client";
import { useEffect, useState } from "react";
import { PAY_FEES, PREMIUM_PLANS, botCtaUrl, som, withFee } from "@/lib/site";
import { addMonths, longDate } from "@/lib/date";
import { fill, type HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";
import { OutIcon } from "../icons";

export default function Plans({
  c,
  lang,
  selected,
  setSelected,
}: {
  c: HomeCopy["plans"];
  lang: Lang;
  selected: number;
  setSelected: (index: number) => void;
}) {
  const [viaApp, setViaApp] = useState(false);
  // Sana faqat brauzerda ma’lum: statik sahifa boshqa kuni yig‘ilgan bo‘ladi
  const [until, setUntil] = useState("");
  const plan = PREMIUM_PLANS[selected];
  useEffect(() => {
    setUntil(longDate(addMonths(new Date(), plan.months), lang));
  }, [plan.months, lang]);
  const [before, after] = c.until.split("{date}");
  const total = withFee(plan.price, viaApp ? PAY_FEES.apps : 0);
  return (
    <section className="sec" id="narxlar">
      <div className="wrap plans">
        <div>
          <h2>{c.title}</h2>
          <p className="lead">{c.lead}</p>
          <fieldset className="plan-list">
            <legend className="sr-only">{c.title}</legend>
            {PREMIUM_PLANS.map((p, i) => (
              <label className="price-card" key={p.id}>
                <input
                  type="radio"
                  name="premium-plan"
                  value={p.id}
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                />
                <span className="plan-name">
                  {c.months[i]}
                  {p.saving > 0 && <em>{fill(c.saving, { p: p.saving })}</em>}
                </span>
                <span className="plan-price">
                  {som(p.price, lang)}
                  <small>
                    {fill(c.perMonth, { x: som(p.perMonth, lang) })}
                  </small>
                </span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="checkout-bar glow">
          <img
            src="/brand/star.webp"
            alt=""
            width={300}
            height={300}
            loading="lazy"
          />
          <h3>{c.summary[selected]}</h3>
          <p className="total" aria-live="polite">
            {som(total, lang)}
          </p>
          <p className="until">
            {until && (
              <>
                {before}
                <span className="nb">{until}</span>
                {after}
              </>
            )}
          </p>
          <fieldset className="pay-pick">
            <legend>{c.method}</legend>
            {[c.transfer, c.apps].map((label, i) => (
              <label key={label}>
                <input
                  type="radio"
                  name="pay-method"
                  checked={viaApp === (i === 1)}
                  onChange={() => setViaApp(i === 1)}
                />
                <span>
                  {label}
                  <small>{i ? `+${PAY_FEES.apps}%` : c.noFee}</small>
                </span>
              </label>
            ))}
          </fieldset>
          <a
            className="btn btn-white"
            href={botCtaUrl("mid")}
            target="_blank"
            rel="noopener noreferrer"
            data-buy=""
          >
            {c.checkout}
            <OutIcon />
          </a>
          <p className="fine">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
