"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "./LanguageContext";
import { LANGS, type Lang } from "@/lib/translations";
import { botCtaUrl } from "@/lib/site";
import { OutIcon } from "./icons";

export default function Header() {
  const { lang, setLang, tr } = useLang();
  const [open, setOpen] = useState(false);
  // Har sahifa qorong‘i qism bilan boshlanadi, oq qism tepaga yetganda sarlavha ham oqaradi
  const [solid, setSolid] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const nav = [
    { href: "/#imkoniyatlar", label: tr.nav.features },
    { href: "/#narxlar", label: tr.nav.pricing },
    { href: "/#tolov", label: tr.nav.payment },
    { href: "/blog", label: tr.nav.blog },
    { href: "/#faq", label: tr.nav.faq },
  ];
  useEffect(() => {
    if (!open) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  useEffect(() => {
    const check = () => {
      const paper = document.querySelector("[data-light]");
      setSolid(!!paper && paper.getBoundingClientRect().top < 44);
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [pathname]);
  const links = nav.map((n) => (
    <Link
      key={n.href}
      href={n.href}
      aria-current={
        n.href === "/blog" && pathname.startsWith("/blog") ? "page" : undefined
      }
      onClick={() => setOpen(false)}
    >
      {n.label}
    </Link>
  ));
  return (
    <header
      className="top"
      data-solid={solid || undefined}
      data-open={open || undefined}
    >
      <div className="wrap top-in">
        <Link
          href="/"
          className="brand"
          onClick={() => setOpen(false)}
          aria-label="Premiumtg, bosh sahifa"
        >
          <img src="/brand/star-224.webp" alt="" width={36} height={36} />
          premiumtg
        </Link>
        <nav className="top-nav" aria-label="Asosiy navigatsiya">
          {links}
        </nav>
        <label className="lang">
          <span className="sr-only">Til / Language</span>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as Lang)}
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.code.toUpperCase()}
              </option>
            ))}
          </select>
        </label>
        <a
          className="btn top-buy"
          href={botCtaUrl("header")}
          target="_blank"
          rel="noopener noreferrer"
        >
          {tr.nav.buy}
        </a>
        <button
          ref={menuButton}
          type="button"
          className="burger"
          aria-label="Menyu"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobil navigatsiya"
        >
          {links}
          <a
            className="btn btn-prem"
            href={botCtaUrl("menu")}
            target="_blank"
            rel="noopener noreferrer"
          >
            {tr.nav.buy}
            <OutIcon />
          </a>
        </nav>
      )}
    </header>
  );
}
