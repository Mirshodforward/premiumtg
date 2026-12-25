"use client";
import Link from "next/link";
import { useLang } from "./LanguageContext";

export default function NotFoundView() {
  const { tr } = useLang();
  const n = tr.notFound;
  return (
    <section className="lost glow">
      <div className="wrap">
        <h1>{n.title}</h1>
        <p>{n.text}</p>
        <div className="keys">
          <Link className="btn btn-white" href="/">
            {n.home}
          </Link>
          <Link className="btn btn-glass" href="/#narxlar">
            {tr.nav.pricing}
          </Link>
          <Link className="btn btn-glass" href="/blog">
            {n.blog}
          </Link>
        </div>
      </div>
    </section>
  );
}
