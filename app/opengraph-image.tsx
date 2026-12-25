import { OG_SIZE, shareImage } from "@/lib/og";

// Statik eksport: fayl build vaqtida yaratiladi
export const dynamic = "force-static";

export const alt = "Premiumtg — Telegram Premium sotib olish";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return shareImage({
    title: "Telegram Premium so‘mda",
    label: "3, 6, 12 oy",
    tone: "bosh",
  });
}
