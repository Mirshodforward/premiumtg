"use client";
import { useEffect, useRef, useState } from "react";
import { PREMIUM_PLANS, botCtaUrl, som } from "@/lib/site";
import { fill, type HomeCopy } from "@/lib/home-copy";
import type { Lang } from "@/lib/translations";
import { OutIcon } from "../icons";

/** Telefonda pastda suzib turadigan tugma. Sahifadagi xarid tugmasi ko‘rinib turganda yashirinadi */
export default function BuyBar({ c, lang }: { c: HomeCopy; lang: Lang }) {
  const [show, setShow] = useState(false);
  const [film, setFilm] = useState(false);
  const paper = useRef(false);
  const seen = useRef(new Set<Element>());
  useEffect(() => {
    const visible = seen.current;
    const hero = document.querySelector(".hero");
    // Bosh ekran matni film davomida joyida qoladi, faqat ko‘rinmaydi (inert)
    const update = () => {
      setShow(![...visible].some((el) => !el.closest("[inert]")));
      setFilm(!!hero?.hasAttribute("inert") && !paper.current);
    };
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      update();
    });
    for (const el of document.querySelectorAll("[data-buy], .foot"))
      observer.observe(el);
    const sheet = new IntersectionObserver(([e]) => {
      paper.current = e.isIntersecting || e.boundingClientRect.top < 0;
      update();
    });
    const paperEl = document.querySelector(".sheet");
    if (paperEl) sheet.observe(paperEl);
    const scene = new MutationObserver(update);
    if (hero) scene.observe(hero, { attributeFilter: ["inert"] });
    return () => {
      observer.disconnect();
      sheet.disconnect();
      scene.disconnect();
    };
  }, []);
  return (
    <a
      className="buybar"
      data-show={show || undefined}
      data-film={film || undefined}
      inert={!show}
      href={botCtaUrl("hero")}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>
        {c.buy}
        <small>{fill(c.from, { x: som(PREMIUM_PLANS[0].price, lang) })}</small>
      </span>
      <OutIcon />
    </a>
  );
}
