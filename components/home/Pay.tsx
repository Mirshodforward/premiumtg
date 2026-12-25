"use client";
import Link from "next/link";
import {
  PAY_FEES,
  PREMIUM_PLANS,
  PRICES_CHECKED,
  num,
  withFee,
} from "@/lib/site";
import { longDate } from "@/lib/date";
import { fill, type HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";

const GUIDES = [
  ["Click", "telegram-premium-click-orqali"],
  ["Payme", "telegram-premium-payme-orqali"],
  ["Paynet", "telegram-premium-paynet"],
  ["Uzum Bank", "telegram-premium-uzum-bank-orqali"],
];

export default function Pay({
  c,
  months,
  lang,
  selected,
  setSelected,
}: {
  c: HomeCopy["pay"];
  months: [string, string, string];
  lang: Lang;
  selected: number;
  setSelected: (index: number) => void;
}) {
  const rows: [label: string, fee: number][] = [
    ...c.transferRows.map((label): [string, number] => [
      label,
      PAY_FEES.transfer,
    ]),
    [c.sbp, PAY_FEES.sbp],
    [c.apps, PAY_FEES.apps],
    [c.tajik, PAY_FEES.apps],
  ];
  return (
    <section className="sec sec-off" id="tolov">
      <div className="wrap">
        <div className="sec-head">
          <h2>{c.title}</h2>
          <p className="lead">{c.lead}</p>
        </div>
        <fieldset className="seg">
          <legend className="sr-only">{c.term}</legend>
          {months.map((label, i) => (
            <label key={label}>
              <input
                type="radio"
                name="pay-term"
                checked={selected === i}
                onChange={() => setSelected(i)}
              />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <table className="pay-table" data-term={selected}>
          <thead>
            <tr>
              <th scope="col">{c.head[0]}</th>
              <th scope="col" className="pay-fee">
                {c.head[1]}
              </th>
              {months.map((label, i) => (
                <th scope="col" key={label} data-col={i}>
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fee]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                <td className="pay-fee">{fee ? `+${fee}%` : c.none}</td>
                {PREMIUM_PLANS.map((p, i) => (
                  <td key={p.id} data-col={i}>
                    {num(withFee(p.price, fee))}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="fine">
          {fill(c.checked, { date: longDate(PRICES_CHECKED, lang) })}
        </p>
        <nav className="guides" aria-label={c.guides}>
          <span>{c.guides}</span>
          {GUIDES.map(([label, slug]) => (
            <Link key={slug} href={`/blog/${slug}`}>
              {label}
            </Link>
          ))}
          <Link href="/blog/telegram-premium-ozbekistonda-tolov-usullari">
            {c.allGuides}
          </Link>
        </nav>
      </div>
    </section>
  );
}
