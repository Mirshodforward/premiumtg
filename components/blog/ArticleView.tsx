"use client";
import { useMemo } from "react";
import Link from "next/link";
import { formatDate } from "@/lib/date";
import {
  type BlogPost,
  type BlogSummary,
  tx,
  getCategory,
  readingMinutes,
} from "@/lib/blog/types";
import { renderMarkdown } from "@/lib/markdown";
import { fill } from "@/lib/home-copy";
import { PREMIUM_PLANS, botCtaUrl, som } from "@/lib/site";
import { useLang } from "../LanguageContext";
import ArticleRow from "./ArticleRow";
import { OutIcon } from "../icons";

export default function ArticleView({
  post,
  related,
}: {
  post: BlogPost;
  related: BlogSummary[];
}) {
  const { lang, tr } = useLang();
  const a = tr.article;
  const contentLang = lang === "en" && !post.content.en ? "uz" : lang;
  const rendered = useMemo(
    () => renderMarkdown(tx(post.content, contentLang)),
    [post, contentLang],
  );
  const date = (value: string) => (
    <time dateTime={value}>{formatDate(value, lang)}</time>
  );
  const [p3, p6, p12] = PREMIUM_PLANS.map((p) => som(p.price, lang));
  const toc = (
    <nav>
      {rendered.toc.map((item) => (
        <a href={`#${item.id}`} key={item.id} lang={contentLang}>
          {item.text}
        </a>
      ))}
    </nav>
  );
  return (
    <>
      <article>
        <header className="page-head glow" data-cat={post.category}>
          <div className="wrap art-head">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">{a.home}</Link>
              <Link href="/blog">{tr.nav.blog}</Link>
              <span>{tx(getCategory(post.category).label, lang)}</span>
            </nav>
            <h1 lang={contentLang}>{tx(post.title, contentLang)}</h1>
            <div className="answer">
              <strong>{a.quick}</strong>
              <p lang={contentLang}>{tx(post.excerpt, contentLang)}</p>
            </div>
            <div className="byline">
              <Link href="/about">{a.author}</Link>
              {date(post.date)}
              <span>
                {readingMinutes(tx(post.content, contentLang))} {a.read}
              </span>
              {post.updated && (
                <span>
                  {a.updated}: {date(post.updated)}
                </span>
              )}
              {post.eventDate && (
                <span>
                  {a.event}: {date(post.eventDate)}
                </span>
              )}
            </div>
            {contentLang !== lang && (
              <p className="article-language-note">
                This article is available in Uzbek and Russian. The Uzbek
                version is shown below.
              </p>
            )}
          </div>
        </header>
        <div className="paper" data-light="">
          <div className="wrap art">
            <div className="art-body">
              {rendered.toc.length > 2 && (
                <details className="toc-mob">
                  <summary>{a.toc}</summary>
                  {toc}
                </details>
              )}
              <div
                className="prose-dl"
                lang={contentLang}
                dangerouslySetInnerHTML={{ __html: rendered.html }}
              />
              {post.sources?.length ? (
                <section className="article-sources">
                  <h2>{a.sources}</h2>
                  <ul>
                    {post.sources.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="fine">
                    {a.reviewed}:{" "}
                    {date(post.reviewed ?? post.updated ?? post.date)},{" "}
                    <Link href="/about">{a.author}</Link>. {a.disclaimer}
                  </p>
                </section>
              ) : null}
              <section className="art-cta glow">
                <h2>{a.ctaTitle}</h2>
                <p>{fill(a.ctaText, { a: p3, b: p6, c: p12 })}</p>
                <div className="keys">
                  <a
                    className="btn btn-white"
                    href={botCtaUrl("blog")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {a.ctaButton}
                    <OutIcon />
                  </a>
                  <Link className="btn btn-glass" href="/#narxlar">
                    {a.ctaPrices}
                  </Link>
                </div>
              </section>
            </div>
            {rendered.toc.length > 0 && (
              <div className="article-toc">
                <h2>{a.toc}</h2>
                {toc}
              </div>
            )}
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="sec sec-off related">
          <div className="wrap">
            <h2>{a.related}</h2>
            <div className="rows">
              {related.map((p) => (
                <ArticleRow key={p.slug} post={p} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
