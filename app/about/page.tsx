import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PRICES_CHECKED, SITE, botCtaUrl } from "@/lib/site";
import { longDate } from "@/lib/date";
export const metadata: Metadata = {
  title: "Premiumtg haqida — tahririyat va manbalar",
  description:
    "Premiumtg mustaqil xizmati, maqola manbalari, tekshiruv tartibi va aloqa ma’lumotlari.",
  alternates: { canonical: `${SITE.domain}/about` },
};
export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="about" lang="uz">
        <div className="page-head glow">
          <div className="wrap">
            <h1>Premiumtg haqida</h1>
            <p className="lead">
              Kim ekanimiz, maqolalarni qanday tekshirishimiz va xato topsangiz
              qayerga yozish.
            </p>
          </div>
        </div>
        <div className="paper" data-light="">
          <div className="wrap art">
            <div className="prose-dl">
              <p>
                Premiumtg — O‘zbekistonda Telegram Premium xaridi bo‘yicha
                ma’lumot beradigan va buyurtmani Telegram botiga yo‘naltiradigan
                mustaqil xizmat. Telegram bilan rasmiy hamkorlik da’vo
                qilinmaydi.
              </p>
              <h2>Maqolalarni qanday tayyorlaymiz?</h2>
              <p>
                Yangiliklarda Telegram’ning rasmiy blogiga, to‘lovga oid
                tushuntirishlarda tegishli xizmatning rasmiy yo‘riqnoma va
                tariflariga havola beramiz. Yangi sharhlarda voqea sanasi bilan
                maqolaning nashr sanasi ajratiladi. Amaliy misollar tahririyat
                tavsiyasi sifatida beriladi.
              </p>
              <p>
                Tekshirilgan maqolalarda manbalar va tekshiruv sanasi ko‘rinadi.
                Eski materiallarda manba yoki tekshiruv sanasi bo‘lmasa, ularni
                yangidan tekshirilgan deb hisoblamang. Maqolani tuzatganda
                yangilanish sanasini o‘zgartiramiz.
              </p>
              <h2>Narx va to‘lov haqida</h2>
              <p>
                Saytdagi narx va to‘lov foizlari oxirgi marta{" "}
                {longDate(PRICES_CHECKED, "uz")} kuni botdagi do‘kon bilan
                solishtirilgan. Ular keyin o‘zgargan bo‘lishi mumkin, shuning
                uchun yakuniy summa, to‘lov usuli, yetkazish va qaytarish
                shartlarini to‘lovdan oldin botda tekshiring. To‘lov xizmatining
                rasmiy hujjati uning Premiumtg bilan ulanganini anglatmaydi.
              </p>
              <h2>Aloqa va tuzatishlar</h2>
              <p>
                Xato yoki eskirgan ma’lumot topsangiz, maqola havolasi va
                tuzatish sababini{" "}
                <a
                  href={SITE.supportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{SITE.supportUsername}
                </a>{" "}
                manziliga yuboring. Buyurtma uchun{" "}
                <a
                  href={botCtaUrl("about")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{SITE.botUsername}
                </a>{" "}
                botidan foydalaning.
              </p>
              <ul>
                <li>
                  <Link href="/blog">Barcha maqolalar</Link>
                </li>
                <li>
                  <Link href="/blog/telegram-premium-ozbekistonda-tolov-usullari">
                    O‘zbekistonda to‘lov qo‘llanmasi
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
