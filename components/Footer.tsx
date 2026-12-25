"use client";
import Link from "next/link";
import { useLang } from "./LanguageContext";
import { SITE, botCtaUrl } from "@/lib/site";

export default function Footer() {
  const { tr } = useLang();
  const f = tr.footer;
  const contacts = [
    [f.bot, SITE.botUsername, botCtaUrl("footer")],
    [f.support, SITE.supportUsername, SITE.supportUrl],
    [f.channel, SITE.channelUsername, SITE.channelUrl],
  ];
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <div>
          <Link href="/" className="brand">
            <img src="/brand/star-224.webp" alt="" width={36} height={36} />
            premiumtg
          </Link>
          <p className="fine">{f.trademark}</p>
          <p className="fine">© {new Date().getFullYear()} Premiumtg</p>
        </div>
        <nav aria-label={f.sections}>
          <h2>{f.sections}</h2>
          <Link href="/#narxlar">{tr.nav.pricing}</Link>
          <Link href="/blog/telegram-premium-ozbekistonda-tolov-usullari">
            {f.methods}
          </Link>
          <Link href="/blog">{tr.nav.blog}</Link>
          <Link href="/about">{f.about}</Link>
        </nav>
        <div>
          <h2>{f.contact}</h2>
          <dl>
            {contacts.map(([label, username, href]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    @{username}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </footer>
  );
}
