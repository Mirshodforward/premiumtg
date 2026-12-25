"use client";
import { useRef, useState, type CSSProperties } from "react";
import { PREMIUM_PLANS, botCtaUrl, som } from "@/lib/site";
import { fill, type HomeCopy } from "@/lib/home-copy";
import { SCENES } from "@/lib/scenes";
import type { Lang } from "@/lib/translations";
import { OutIcon } from "../icons";
import Phone from "./Phone";
import Screens, { IntroScreen } from "./Screens";
import { Glyph } from "./parts";
import { useFilm } from "./useFilm";

/**
 * Bosh ekran va sakkiz imkoniyat bitta uzluksiz kadrda: telefon o‘rtada turadi, ortidan yulduz
 * halqalari uchib o‘tadi, ekranida esa har imkoniyat jonli ko‘rsatiladi.
 */
export default function Film({
  c,
  lang,
  selected,
  setSelected,
}: {
  c: HomeCopy;
  lang: Lang;
  selected: number;
  setSelected: (index: number) => void;
}) {
  const [scene, setScene] = useState(0);
  const film = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const light = useRef<HTMLCanvasElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLCanvasElement>(null);
  useFilm({ film, stage, light, phone, body }, setScene, lang);
  return (
    <section
      className="film"
      ref={film}
      style={{ "--n": SCENES.length - 1 } as CSSProperties}
    >
      <div className="stage" ref={stage} data-scene={scene}>
        <canvas className="nur" ref={light} aria-hidden="true" />
        <div className="hero" inert={scene > 0}>
          <h1>
            <span>{c.h1[0]}</span> <span>{c.h1[1]}</span>
          </h1>
          <div className="hero-l">
            <p>{c.lead}</p>
            <div className="hero-go">
              <a
                className="btn btn-prem"
                href={botCtaUrl("hero")}
                target="_blank"
                rel="noopener noreferrer"
                data-buy=""
              >
                <span>
                  {c.buy}
                  {/* Telefonda narxlar ro‘yxati o‘rniga */}
                  <small>
                    {fill(c.from, { x: som(PREMIUM_PLANS[0].price, lang) })}
                  </small>
                </span>
                <OutIcon />
              </a>
              <a className="btn btn-glass" href="#imkoniyatlar">
                {c.look}
              </a>
            </div>
          </div>
          <fieldset className="hero-r">
            <legend className="sr-only">{c.plans.title}</legend>
            {PREMIUM_PLANS.map((p, i) => (
              <label key={p.id}>
                <input
                  type="radio"
                  name="hero-plan"
                  value={p.months}
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                />
                <span>
                  {c.plans.months[i]}
                  <small>
                    {fill(c.plans.perMonth, { x: som(p.perMonth, lang) })}
                  </small>
                </span>
                <b>{som(p.price, lang)}</b>
              </label>
            ))}
          </fieldset>
        </div>
        {c.scenes.map((s, i) => (
          <article
            key={i}
            className="scene"
            data-at={i + 1 < scene ? "prev" : i + 1 > scene ? "next" : "now"}
          >
            <h2>{s.title}</h2>
            <p>{s.text}</p>
            <dl>
              <div>
                <dt>{c.free}</dt>
                <dd>{s.free}</dd>
              </div>
              <div>
                <dt>{c.premium}</dt>
                <dd>{s.premium}</dd>
              </div>
            </dl>
          </article>
        ))}
        <nav className="caps" aria-label={c.scenesTitle} inert={scene === 0}>
          {c.scenes.map((s, i) => (
            <a
              key={i}
              href={`#${SCENES[i + 1].id}`}
              aria-current={scene === i + 1 ? "true" : undefined}
            >
              <Glyph scene={i + 1} />
              {s.name}
            </a>
          ))}
        </nav>
        <Phone yaw={SCENES[0].yaw} lazy={false} ref={phone} body={body}>
          <Screens
            c={c}
            lang={lang}
            scene={scene}
            intro={
              <IntroScreen
                c={c}
                lang={lang}
                selected={selected}
                onSelect={setSelected}
              />
            }
          />
        </Phone>
        <div className="segs" aria-hidden="true">
          {c.scenes.map((s, i) => (
            <i key={s.name} data-on={scene > i || undefined} />
          ))}
        </div>
      </div>
      <span
        className="mark"
        id="imkoniyatlar"
        style={{ "--i": 1 } as CSSProperties}
      />
      {SCENES.slice(1).map((s, i) => (
        <span
          key={s.id}
          className="mark"
          id={s.id}
          style={{ "--i": i + 1 } as CSSProperties}
        />
      ))}
    </section>
  );
}
