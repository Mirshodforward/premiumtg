import { notFound } from "next/navigation";
import { getAllSlugs, getBlogPost, getCategory } from "@/lib/blog";
import { OG_SIZE, shareImage } from "@/lib/og";

// Statik eksport: fayl build vaqtida yaratiladi
export const dynamic = "force-static";

// Har maqolaning OG rasmi build vaqtida yaratiladi
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export const alt = "Premiumtg — Telegram Premium qo‘llanmasi";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  return shareImage({
    title: post.title.uz,
    label: getCategory(post.category).label.uz,
    tone: post.category,
  });
}
