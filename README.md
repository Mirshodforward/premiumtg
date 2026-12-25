# Premiumtg

O‘zbekistonda Telegram Premium uchun landing, yangiliklar va to‘lov qo‘llanmalari. Next.js 16.3.5 App Router, React 19.3, TypeScript. Maqolalar soni o‘sib boradi (`lib/blog/posts`), eski URL’lar saqlanadi.

```bash
npm ci
npm run dev
npm run build
npm run start
npm run typecheck
npm test
```

Node.js 20.9+ kerak. Brauzer testlari production build’dan keyin ishlaydi, 3100-portda serverni avtomatik ochadi. `playwright.config.ts` o‘rnatilgan Google Chrome’dan foydalanadi; boshqa muhitda `npx playwright install chrome` qiling yoki `channel` sozlamasini o‘zgartiring.

## Deploy

Sayt to‘liq statik: `npm run build` natijasi — `out/` papkasi (`next.config.js` da `output: "export"`). Sayt o‘z serverimizda turadi, `out/` ni nginx to‘g‘ridan-to‘g‘ri diskdan beradi (2026-11-26 gacha Vercel’da edi). `main` ga push qilingach server 2 daqiqa ichida o‘zi quradi va yangi versiyani yoqadi; build yoki tekshiruv o‘tmasa saytda oldingi versiya qoladi va Telegram’ga xabar keladi.

`npm run start` — `out/` ni lokal ko‘rsatadi (`scripts/serve-out.mjs`): qoidalar saytdagi nginx bilan bir xil — toza manzillar, oxirgi slash va `.html` uchun 308, topilmagan sahifaga 404. Qo‘lda qayta chiqarish: `ssh root@<server> site-build premiumtg --force`. Server sozlamasi (nginx, HTTPS, build skriptlari) — avtoblogyoz loyihasida, `scripts/sites/`.

## Asosiy fayllar

- `components/Landing.tsx` — bosh sahifa: film va undan keyingi oq bo‘limlar (`components/home/`: `Plans`, `How`, `Limits`, `Pay`, `BuyBar`).
- `components/film/` — bosh ekrandagi film. `useFilm.ts` varaqlashni yulduz yo‘lagi, telefon burilishi va joriy imkoniyatga bog‘laydi; `Screens.tsx` — telefon ichidagi jonli Telegram ekranlari; `Store.tsx` — bot ekranlari.
- `lib/scenes.ts` — sakkiz imkoniyatning tartibi, ranglari va telefon burilishi. Yangi imkoniyat qo‘shilsa: shu ro‘yxat, `lib/home-copy.ts` dagi `scenes` va `Screens.tsx` dagi ekran.
- `lib/tunnel.ts` — yulduz yo‘lagi (WebGL), `lib/phone-canvas.ts` — telefon kadrlari.
- `public/telefon/` — iPhone 18 Pro Max kadrlari, ekrani shaffof: `y<gradus>` old tomoni, `a<gradus>` to‘liq aylanish, `orqa` — sahifa oxiridagi rasm. Kadrlar oldindan chizilgan, sayt yig‘ilganda qayta yasalmaydi.
- `app/globals.css` — ranglar, maket va maqola tipografiyasi; `app/film.css` va `app/phone.css` faqat bosh sahifada. Tailwind ulanmagan.
- Shrift — SN Pro (`next/font/google`); `app/fonts/sn-pro-800-latin.ttf` faqat ulashish rasmlari uchun, OFL litsenziyasi yonida.
- `lib/site.ts` — domen, bot havolalari va **narxlar** (`PRICES`), to‘lov komissiyalari (`PAY_FEES`).
- `lib/home-copy.ts` — bosh sahifa matnlari, uch tilda.
- `lib/home-content.ts` — ko‘rinadigan FAQ va unga mos JSON-LD.
- `lib/og.tsx` — ulashish rasmlari (bosh sahifa va har maqola) shu yerda chiziladi.
- `lib/blog/prices.ts` — maqola matnidagi narx belgilari.
- `lib/blog/posts/g-latest.ts` — 6 yangi maqola, manbalar va sanalar.
- `lib/blog/posts/h-reviewed.ts` — mavjud URL’lardagi tuzatilgan maqolalar.
- `docs/seo-aeo-reja.md` va `docs/kalit-sozlar.csv` — qidiruv iboralari va nashrdan keyingi reja.

## Narxni o‘zgartirish

`lib/site.ts` dagi `PRICES` ro‘yxatini va `PRICES_CHECKED` sanasini yangilang, boshqa joyga tegish shart emas: tarif kartalari, FAQ, JSON-LD, `llms.txt` va belgi qo‘yilgan maqolalar o‘zi yangilanadi. Maqolada narx yozish kerak bo‘lsa, raqam o‘rniga belgi qo‘ying: `{{narx3}}`, `{{narx6}}`, `{{narx12}}`, `{{oy12}}`, `{{foiz12}}` (to‘liq ro‘yxat `lib/blog/prices.ts` da). Noto‘g‘ri belgi yozilsa build to‘xtaydi.

## SEO va AEO

Sahifalar serverda tayyorlanadi; ko‘rinadigan maqola matni boshlang‘ich HTML’da bor. Canonical, sitemap, robots, RSS, maqola Open Graph rasmlari va mazmunga mos JSON-LD mavjud. To‘liq blog matnlari client bundle’ga qo‘shilmaydi. `llms.txt` qo‘shimcha indeks; Google reytingiga kafolat emas.

`GOOGLE_SITE_VERIFICATION` muhit o‘zgaruvchisi bo‘lsa, Search Console meta-verifikatsiyasi chiqariladi. Domen va Search Console hisobida amallar bu repozitoriy tomonidan bajarilmaydi.

## Kontent chegaralari

Narxlar 2026-yil 25-dekabrda botdagi narx bilan solishtirilgan; keyingi o‘zgarishlarni sayt o‘zi bilmaydi, `PRICES` ni qo‘lda yangilash kerak. Saytda to‘lov olinmaydi, tugmalar mavjud Telegram botiga olib boradi. Tarifni saytda tanlash taqqoslash uchun; botda muddatni qayta tanlash kerak, maxsus deep-link protokoli tasdiqlanmagan.

Click, Payme, Paynet va Uzum Bank bo‘yicha qo‘llanmalar joriy buyurtmadagi mavjud usulni tekshirishga yo‘naltiradi. Yangi maqolalar o‘zbekcha va ruscha; ingliz tili tanlansa, tarjima mavjud bo‘lmaganda bu haqda yozuv bilan o‘zbekcha matn ko‘rsatiladi. Hozircha alohida til URL’lari yo‘q.

Eski maqolalarning hammasi qayta fakt-tekshiruvdan o‘tkazilmagan. Tekshirilgan materiallarda manbalar yoki yangilanish sanasi beriladi. [SEO reja](docs/seo-aeo-reja.md) qolgan ishlar va kalit so‘zlar bo‘yicha statistik cheklovlarni tushuntiradi.
