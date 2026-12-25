"use client";
import { useState } from "react";
import Link from "next/link";
import { PREMIUM_PLANS, SITE, botCtaUrl, som } from "@/lib/site";
import { HOME_FAQ } from "@/lib/home-content";
import { HOME_COPY, fill } from "@/lib/home-copy";
import type { BlogSummary } from "@/lib/blog/types";
import { useLang } from "./LanguageContext";
import ArticleRow from "./blog/ArticleRow";
import Film from "./film/Film";
import Plans from "./home/Plans";
import How from "./home/How";
import Limits from "./home/Limits";
import Pay from "./home/Pay";
import BuyBar from "./home/BuyBar";
import { OutIcon } from "./icons";

export default function Landing({ posts }: { posts: BlogSummary[] }) {
  const { lang } = useLang();
  const c = HOME_COPY[lang];
  // Bitta tanlov hamma joyda: telefon ekrani, narxlar, bot ekranlari va to‘lov jadvali
  const [selected, setSelected] = useState(1);
  return (
    <>
      <Film c={c} lang={lang} selected={selected} setSelected={setSelected} />
      <div className="sheet" data-light="">
        <Plans
          c={c.plans}
          lang={lang}
          selected={selected}
          setSelected={setSelected}
        />
        <How c={c} lang={lang} selected={selected} />
        <Limits c={c} />
        <Pay
          c={c.pay}
          months={c.plans.months}
          lang={lang}
          selected={selected}
          setSelected={setSelected}
        />
        <section className="sec" id="blog">
          <div className="wrap two">
            <div>
              <h2>{c.blog.title}</h2>
              <p className="lead">{c.blog.lead}</p>
              <Link className="btn btn-off" href="/blog">
                {c.blog.all}
              </Link>
            </div>
            <div className="rows">
              {posts.map((post) => (
                <ArticleRow key={post.slug} post={post} lang={lang} />
              ))}
            </div>
          </div>
        </section>
        <section className="sec sec-line" id="faq">
          <div className="wrap two">
            <div>
              <h2>{c.faq.title}</h2>
              <p className="lead">{c.faq.lead}</p>
              <a
                className="btn btn-off"
                href={SITE.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {c.faq.support}
                <OutIcon />
              </a>
            </div>
            <div className="faq-list">
              {HOME_FAQ[lang].map((item, i) => (
                <details key={`${lang}-${i}`} name="home-faq" open={i === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </div>
      <section className="close glow">
        <div className="wrap">
          <div>
            <h2>{c.close.title}</h2>
            <p>
              {fill(c.close.text, { x: som(PREMIUM_PLANS[0].price, lang) })}
            </p>
            <a
              className="btn btn-white"
              href={botCtaUrl("cta")}
              target="_blank"
              rel="noopener noreferrer"
              data-buy=""
            >
              {c.buy}
              <OutIcon />
            </a>
          </div>
          <picture>
            <source type="image/avif" srcSet="/telefon/orqa.avif" />
            <img
              src="/telefon/orqa.webp"
              alt=""
              width={900}
              height={1260}
              loading="lazy"
            />
          </picture>
        </div>
      </section>
      <BuyBar c={c} lang={lang} />
    </>
  );
}
