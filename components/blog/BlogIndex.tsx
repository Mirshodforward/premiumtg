"use client";
import { useMemo, useState } from "react";
import { CATEGORIES, tx, type BlogSummary } from "@/lib/blog/types";
import { useLang } from "../LanguageContext";
import ArticleRow from "./ArticleRow";
import { SearchIcon } from "../icons";

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[‘’ʻʼ'`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export default function BlogIndex({
  posts: allPosts,
}: {
  posts: BlogSummary[];
}) {
  const { lang, tr } = useLang();
  const b = tr.blog;
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const posts = useMemo(
    () =>
      allPosts.filter(
        (p) =>
          (category === "all" || p.category === category) &&
          normalize(
            [tx(p.title, lang), tx(p.excerpt, lang), ...p.keywords].join(" "),
          ).includes(normalize(query)),
      ),
    [allPosts, category, query, lang],
  );
  const tabs = [
    { id: "all", label: b.all, count: allPosts.length },
    ...CATEGORIES.map((c) => ({
      id: c.id as string,
      label: tx(c.label, lang),
      count: allPosts.filter((p) => p.category === c.id).length,
    })),
  ].filter((tab) => tab.count > 0);
  return (
    <>
      <section className="page-head glow">
        <div className="wrap blog-head">
          <div>
            <h1>{b.title}</h1>
            <p className="lead">{b.lead}</p>
          </div>
          <label className="search">
            <SearchIcon />
            <span className="sr-only">{b.search}</span>
            <input
              type="search"
              placeholder={b.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      </section>
      <div
        className="tabs paper"
        data-light=""
        role="group"
        aria-label={b.title}
      >
        <div className="wrap">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={category === tab.id}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
              <span aria-hidden="true">{tab.count}</span>
            </button>
          ))}
        </div>
      </div>
      <section className="wrap blog-list">
        <p className="found" role="status">
          {posts.length} {b.count}
        </p>
        {posts.length ? (
          <div className="rows rows-2">
            {posts.map((post) => (
              <ArticleRow post={post} lang={lang} as="h2" key={post.slug} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>{b.empty}</p>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              {b.reset}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
