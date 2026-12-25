import type { CSSProperties } from "react";
import type { HomeCopy } from "@/lib/home-copy";
import { SCENES } from "@/lib/scenes";

/** Qo‘shimcha imkoniyatlarning rangi: filmdagi yulduz halqalari tartibida */
const TONES = SCENES.slice(1).flatMap((s) => [s.bands[0], s.bands[2]]);

export default function Limits({ c }: { c: HomeCopy }) {
  const t = c.limits;
  return (
    <section className="sec" id="raqamlar">
      <div className="wrap limits">
        <div>
          <h2>{t.title}</h2>
          <p className="lead">{t.lead}</p>
          <table className="diff">
            <thead>
              <tr>
                <th scope="col">{t.head[0]}</th>
                <th scope="col">{t.head[1]}</th>
                <th scope="col">{t.head[2]}</th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([label, free, premium]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{free}</td>
                  <td>{premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="fine">
            <a
              href="https://core.telegram.org/api/config"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.source}
            </a>
          </p>
        </div>
        <div>
          <h3>{t.moreTitle}</h3>
          <ul className="more">
            {t.more.map(([title, text], i) => (
              <li
                key={title}
                style={
                  { "--c": TONES[Math.round((i * 15) / 9)] } as CSSProperties
                }
              >
                <b>{title}</b>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
