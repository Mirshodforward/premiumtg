import { FRONT, TURN } from "./scenes";
import type { Rgb } from "./tunnel";

const circle = (deg: number) => ((deg % 360) + 360) % 360;

/** Burilish (gradus) → kadr manzili */
export function frameUrl(yaw: number, ext: "avif" | "webp"): string {
  const deg = circle(yaw);
  const front = deg > 180 ? deg - 360 : deg;
  return Math.abs(front) <= FRONT.to
    ? `/telefon/y${front}.${ext}`
    : `/telefon/a${deg}.${ext}`;
}

/** Old tomoni kadrlari, `step` marta siyraklashtirib (telefonda kamroq yuklanadi) */
export function frontFrames(every: number): number[] {
  const out: number[] = [];
  for (let y = FRONT.from; y <= FRONT.to; y += FRONT.step)
    if ((y / FRONT.step) % every === 0) out.push(y);
  // Eng kerakligi birinchi: sahnalar −12°…12° orasida turadi
  return out.sort((a, b) => Math.abs(a) - Math.abs(b));
}

export function turnFrames(every: number): number[] {
  const out: number[] = [];
  for (let y: number = TURN.from; y <= TURN.to; y += TURN.step * every)
    out.push(y);
  return out;
}

const css = ([r, g, b]: Rgb, light: number) =>
  `rgb(${[r, g, b].map((v) => Math.round((v + (1 - v) * light) * 255)).join(" ")})`;

/** Telefon korpusini kadrlardan chizadi va sahna nurining rangini metallga tushiradi */
export function createPhone(canvas: HTMLCanvasElement, ext: "avif" | "webp") {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const { width: W, height: H } = canvas;
  const mix = document.createElement("canvas");
  mix.width = W;
  mix.height = H;
  const mx = mix.getContext("2d")!;
  const frames = new Map<number, HTMLImageElement>();
  let angles: number[] = [];

  return {
    async load(yaws: number[]) {
      for (let i = 0; i < yaws.length; i += 5) {
        await Promise.all(
          yaws.slice(i, i + 5).map(async (yaw) => {
            const deg = circle(yaw);
            if (frames.has(deg)) return;
            const image = new Image();
            image.src = frameUrl(yaw, ext);
            try {
              await image.decode();
              frames.set(deg, image);
            } catch {
              /* Kadr kelmasa, yonidagisi ishlatiladi. */
            }
          }),
        );
        angles = [...frames.keys()].sort((a, b) => a - b);
      }
    },
    /** So‘ralgan burilishga eng yaqin holatni chizadi va haqiqiy chizilgan burilishni qaytaradi */
    draw(yaw: number, left: Rgb, right: Rgb, tint: number): number {
      if (!angles.length) return yaw;
      const deg = circle(yaw);
      let hi = angles.findIndex((a) => a > deg);
      if (hi < 0) hi = 0;
      const a = angles[(hi - 1 + angles.length) % angles.length];
      const b = angles[hi];
      const gap = circle(b - a) || 360;
      const w = circle(deg - a) / gap;
      const close = gap <= 4;
      let drawn = yaw;
      mx.globalCompositeOperation = "source-over";
      mx.globalAlpha = 1;
      mx.clearRect(0, 0, W, H);
      if (close) {
        mx.globalAlpha = 1 - w;
        mx.drawImage(frames.get(a)!, 0, 0, W, H);
        mx.globalCompositeOperation = "lighter";
        mx.globalAlpha = w;
        mx.drawImage(frames.get(b)!, 0, 0, W, H);
      } else {
        const nearest = w < 0.5 ? a : b;
        mx.drawImage(frames.get(nearest)!, 0, 0, W, H);
        const turn = circle(nearest - deg);
        drawn = yaw + (turn > 180 ? turn - 360 : turn);
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      if (tint > 0) {
        const paint = ctx.createLinearGradient(0, 0, W, 0);
        paint.addColorStop(0, css(left, 1 - tint));
        paint.addColorStop(1, css(right, 1 - tint));
        ctx.fillStyle = paint;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "multiply";
        ctx.drawImage(mix, 0, 0);
        ctx.globalCompositeOperation = "destination-in";
      }
      ctx.drawImage(mix, 0, 0);
      return drawn;
    },
  };
}
