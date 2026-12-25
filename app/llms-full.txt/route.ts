import { BLOG_POSTS, CATEGORIES, getPostsByCategory } from "@/lib/blog";
import { SITE, SITE_UPDATED, PREMIUM_PLANS, PAY_FEES, som } from "@/lib/site";

export const dynamic = "force-static";

/**
 * /llms-full.txt — barcha maqolalarning TO'LIQ matni bitta faylda,
 * o'zbek va rus tilida.
 *
 * Nima uchun kerak: AI javob tizimlari ko'pincha bitta so'rovda bir nechta
 * sahifani ocholmaydi. Bu fayl butun bilim bazasini bir marta o'qish
 * imkonini beradi — natijada model narx, muddat va shartlarni
 * taxmin qilmasdan, aniq matndan oladi.
 */
export function GET() {
  const out: string[] = [];

  out.push(`# ${SITE.name} — to'liq bilim bazasi`);
  out.push("");
  out.push(`Manba: ${SITE.domain}`);
  out.push(`Yangilangan: ${SITE_UPDATED}`);
  out.push(`Maqolalar soni: ${BLOG_POSTS.length} (har biri uz + ru)`);
  out.push("");
  out.push("---");
  out.push("");

  out.push("## XIZMAT HAQIDA");
  out.push("");
  out.push(
    `${SITE.name} — O'zbekistonda Telegram Premium obunasini milliy valyutada sotib olish xizmati. Xarid uchun faqat Telegram username kerak: akkauntga kirish, parol yoki SMS-kod so'ralmaydi. Yakuniy narx, mavjud to‘lov usullari va yetkazish shartlari botda tekshiriladi.`,
  );
  out.push("");
  out.push("Narxlar:");
  for (const p of PREMIUM_PLANS) {
    out.push(`- ${p.duration}: ${som(p.price)} — oyiga ≈${som(p.perMonth)}`);
  }
  out.push("");
  out.push(
    `Bu narxlar QR yoki karta o‘tkazmasi uchun. Click, Payme, Paynet va Uzum orqali to‘lovda ${PAY_FEES.apps}% qo‘shiladi. Mavjud usullarni bot buyurtma paytida ko‘rsatadi.`,
  );
  out.push(`Qo'llab-quvvatlash: https://t.me/${SITE.supportUsername}`);
  out.push("");
  out.push("---");
  out.push("");

  for (const category of CATEGORIES) {
    const posts = getPostsByCategory(category.id);
    if (!posts.length) continue;

    out.push(`# BO'LIM: ${category.label.uz.toUpperCase()}`);
    out.push("");
    out.push(category.description.uz);
    out.push("");

    for (const post of posts) {
      out.push(`## ${post.title.uz}`);
      out.push("");
      out.push(`URL: ${SITE.domain}/blog/${post.slug}`);
      out.push(
        `Sana: ${post.date}${post.updated ? ` (yangilangan: ${post.updated})` : ""}`,
      );
      out.push(`Kalit so'zlar: ${post.keywords.join(", ")}`);
      out.push("");
      out.push(`QISQA JAVOB: ${post.excerpt.uz}`);
      out.push("");
      out.push(post.content.uz);
      for (const source of post.sources ?? [])
        out.push(`Manba: [${source.title}](${source.url})`);
      out.push("");
      out.push(`### [RU] ${post.title.ru}`);
      out.push("");
      out.push(`КРАТКИЙ ОТВЕТ: ${post.excerpt.ru}`);
      out.push("");
      out.push(post.content.ru);
      out.push("");
      out.push("---");
      out.push("");
    }
  }

  return new Response(out.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
