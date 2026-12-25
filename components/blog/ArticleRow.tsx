import Link from "next/link";
import { formatDate } from "@/lib/date";
import { t, type Lang } from "@/lib/translations";
import { type BlogSummary, getCategory, tx } from "@/lib/blog/types";
import { CategoryIcon } from "../icons";

/** Telegram’dagi chatlar ro‘yxatiga o‘xshash qator. Belgining rangi maqola bo‘limidan */
export default function ArticleRow({
  post,
  lang,
  as: Title = "h3",
}: {
  post: BlogSummary;
  lang: Lang;
  as?: "h2" | "h3";
}) {
  return (
    <article className="article-card" data-cat={post.category}>
      <span className="row-ava">
        <CategoryIcon id={post.category} />
        <span className="sr-only">
          {tx(getCategory(post.category).label, lang)}
        </span>
      </span>
      <Title>
        <Link href={`/blog/${post.slug}`}>{tx(post.title, lang)}</Link>
      </Title>
      <p>{tx(post.excerpt, lang)}</p>
      <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
      <span className="row-min">
        {post.readMin} {t[lang].blog.min}
      </span>
    </article>
  );
}
