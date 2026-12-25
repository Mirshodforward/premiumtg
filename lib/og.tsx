import { ImageResponse } from "next/og";
import { join } from "node:path";
import { readFile } from "node:fs/promises";
import type { CategoryId } from "./blog/types";

// Ulashish rasmlari build vaqtida shu yerda chiziladi (1200×630): yulduz yo‘lagi va sarlavha
export const OG_SIZE = { width: 1200, height: 630 };

const file = (path: string) => readFile(join(process.cwd(), path));
const uri = (type: string, data: Buffer | string) =>
  `data:${type};base64,${Buffer.from(data).toString("base64")}`;

const head = await file("app/fonts/sn-pro-800-latin.ttf");
const star = uri("image/png", await file("public/brand/star-512.png"));

const STAR =
  "M10.65 1.93A1.49 1.49 0 0 1 13.35 1.93L15.67 6.79A1.41 1.41 0 0 0 16.76 7.59L22.11 8.29A1.49 1.49 0 0 1 22.94 10.86L19.03 14.57A1.41 1.41 0 0 0 18.62 15.85L19.59 21.16A1.49 1.49 0 0 1 17.42 22.74L12.67 20.17A1.41 1.41 0 0 0 11.33 20.17L6.58 22.74A1.49 1.49 0 0 1 4.41 21.16L5.38 15.85A1.41 1.41 0 0 0 4.97 14.57L1.06 10.86A1.49 1.49 0 0 1 1.89 8.29L7.24 7.59A1.41 1.41 0 0 0 8.33 6.79Z";

/** Halqa ranglari: ichkaridan tashqariga. Bo‘limlarniki app/globals.css dagi bilan bir xil */
const TONES: Record<CategoryId | "bosh", string[]> = {
  bosh: ["#ff7ac2", "#c25cff", "#7a5cff", "#3b7dff", "#0f8fe0", "#0a4aa8"],
  yangiliklar: [
    "#ffb14d",
    "#ff8a2b",
    "#f4622a",
    "#d83c3c",
    "#a02650",
    "#5d1650",
  ],
  xarid: ["#45c1ff", "#3f9cff", "#3f74ff", "#4b4fe0", "#372fb4", "#221c78"],
  xavfsizlik: [
    "#7bdc6a",
    "#46bf50",
    "#2fae6b",
    "#14857d",
    "#0d6172",
    "#0a3f5c",
  ],
  imkoniyatlar: [
    "#d36bff",
    "#a94bd4",
    "#8a58ff",
    "#5a55ee",
    "#3a3bc4",
    "#23247f",
  ],
  stars: ["#ffcf52", "#ffb02e", "#f58a2c", "#cf4a3c", "#98304c", "#561c50"],
  amaliy: ["#58ddc4", "#3baba6", "#2b9fb8", "#2f6fd0", "#2a4fae", "#1d2f76"],
  asoslar: ["#ff7c9b", "#dc3a63", "#d23f83", "#9a43c4", "#6a35b4", "#34227c"],
};

/** Ichma-ich yulduzlar: har birining cheti yorug‘, ichiga qarab qorayadi */
function tunnel(tones: string[]) {
  const steps = [0.58, 0.82, 1.14, 1.58, 2.2, 3.05];
  const rings = steps
    .map((s, i) => ({ s: s * 25, tone: tones[i], i }))
    .reverse();
  return uri(
    "image/svg+xml",
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs>${tones
      .map(
        (tone, i) =>
          `<radialGradient id="g${i}" cx="12" cy="12.7" r="12" gradientUnits="userSpaceOnUse"><stop offset=".42" stop-color="#07050c"/><stop offset="1" stop-color="${tone}"/></radialGradient>`,
      )
      .join("")}</defs><rect width="1200" height="630" fill="#07050c"/>${rings
      .map(
        ({ s, i }) =>
          `<path fill="url(#g${i})" transform="translate(905 322) scale(${s}) translate(-12 -12.7)" d="${STAR}"/>`,
      )
      .join("")}</svg>`,
  );
}

/** Sarlavha uzunligiga qarab harf o‘lchami */
function titleSize(title: string): number {
  if (title.length <= 26) return 116;
  if (title.length <= 48) return 78;
  if (title.length <= 72) return 66;
  return 57;
}

export function shareImage({
  title,
  label,
  tone,
}: {
  title: string;
  label: string;
  tone: CategoryId | "bosh";
}) {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        position: "relative",
        width: "100%",
        height: "100%",
        backgroundColor: "#07050c",
        fontFamily: "SN Pro",
        color: "#ffffff",
      }}
    >
      <img
        src={tunnel(TONES[tone])}
        width={1200}
        height={630}
        style={{ position: "absolute", left: 0, top: 0 }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 900,
          height: 630,
          backgroundImage:
            "linear-gradient(90deg, rgba(7,5,12,0.9) 40%, rgba(7,5,12,0))",
        }}
      />
      <img
        src={star}
        width={300}
        height={300}
        style={{ position: "absolute", left: 755, top: 168 }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 64,
          top: 54,
          fontSize: 34,
          letterSpacing: "-0.03em",
        }}
      >
        premiumtg.uz
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 64,
          top: 120,
          width: 690,
          height: 390,
          alignItems: "center",
          fontSize: titleSize(title),
          lineHeight: 1.02,
          letterSpacing: "-0.045em",
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: 64,
          bottom: 52,
          fontSize: 32,
          letterSpacing: "-0.02em",
          color: "#ddd6ee",
        }}
      >
        {label}
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [{ name: "SN Pro", data: head, weight: 800, style: "normal" }],
    },
  );
}
