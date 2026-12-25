import { useEffect, useRef, type RefObject } from "react";
import { OUTER_BANDS, SCENES } from "@/lib/scenes";
import { bandPicker, createTunnel, type Rgb } from "@/lib/tunnel";
import { createPhone, frontFrames, turnFrames } from "@/lib/phone-canvas";

type Refs = {
  film: RefObject<HTMLElement | null>;
  stage: RefObject<HTMLDivElement | null>;
  light: RefObject<HTMLCanvasElement | null>;
  phone: RefObject<HTMLDivElement | null>;
  body: RefObject<HTMLCanvasElement | null>;
};

const LAST = SCENES.length - 1;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => x * x * (3 - 2 * x);
const pick = bandPicker(
  SCENES.flatMap((s) => s.bands),
  OUTER_BANDS,
);

/** Sahna o‘rtasida sekin, sahnalar orasida tezroq: matnni o‘qiyotganda manzara deyarli qimirlamaydi */
function ease(p: number): number {
  const i = Math.floor(p);
  const l = p - i;
  return i + l * 0.22 + l * l * l * (l * (l * 6 - 15) + 10) * 0.78;
}

/** Ikki sahna orasidagi rang */
function between(p: number, band: number): Rgb {
  const i = Math.floor(p);
  const a = pick(i * 3 + band);
  const b = pick(Math.min(i + 1, LAST) * 3 + band);
  return a.map((v, k) => v + (b[k] - v) * (p - i)) as Rgb;
}

/**
 * Filmni varaqlashga bog‘laydi: yulduz yo‘lagi, telefonning burilishi va joriy sahna.
 * Hamma chizish shu yerda, React faqat sahna almashganda qayta chiziladi.
 */
export function useFilm(
  refs: Refs,
  onScene: (scene: number) => void,
  lang: string,
) {
  const remeasure = useRef<() => void>(() => {});
  const { film, stage, light, phone, body } = refs;

  useEffect(() => {
    const filmEl = film.current!;
    const stageEl = stage.current!;
    const phoneEl = phone.current!;
    const lightEl = light.current!;
    const screen = phoneEl.querySelector<HTMLElement>(".scr")!;
    const cover = phoneEl.querySelector<HTMLImageElement>("img.fr")!;
    const marks = filmEl.querySelectorAll<HTMLElement>(".mark");
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const mouse = matchMedia("(hover: hover) and (pointer: fine)");
    const wide = matchMedia("(min-width: 900px)");

    const tunnel = createTunnel(lightEl, pick);
    const phoneBody = createPhone(
      body.current!,
      cover.currentSrc.endsWith(".webp") ? "webp" : "avif",
    );

    let target = 0;
    let shown = 0;
    let lit = 0;
    let tilt = 0;
    let tiltTo = 0;
    let scene = 0;
    let raf = 0;
    let last = 0;
    let alive = true;
    /** Aylanish kadrlari yuklangan; bosh ekran va birinchi sahna orasida qarorni o‘zgartirmaymiz */
    let turnReady = false;
    let turning = false;
    let geo = { step: 1, lift: 0, x: 0, y: 0, r: 1 };

    const place = () => {
      const top = filmEl.getBoundingClientRect().top;
      target = clamp(-top / geo.step, 0, LAST);
      return top + filmEl.offsetHeight > 0;
    };

    const paint = () => {
      const p = ease(shown);
      const enter = smooth(clamp(p));
      if (p <= 0.02 || p >= 0.98) turning = turnReady && !calm.matches;
      const i = Math.min(Math.floor(p), LAST - 1);
      const from = SCENES[i].yaw;
      let to = SCENES[i + 1].yaw;
      // Birinchi sahnaga o‘tishda telefon to‘liq aylanib, orqasini ham ko‘rsatadi
      if (i === 0 && turning) to -= 360;
      const yaw = from + (to - from) * smooth(p - i) + tilt * 4;
      const drawn =
        phoneBody?.draw(yaw, between(p, 1), between(p, 2), 0.62 * lit) ?? yaw;
      screen.style.setProperty("--yaw", `${drawn.toFixed(2)}deg`);
      const shift = -geo.lift * enter;
      phoneEl.style.transform = shift
        ? `translate3d(0,${shift.toFixed(1)}px,0)`
        : "";
      tunnel?.draw({ p, x: geo.x, y: geo.y + shift, r: geo.r, lit });
      const now = Math.round(p);
      if (now !== scene) {
        scene = now;
        onScene(now);
      }
    };

    const tick = (now: number) => {
      // Telefon band bo‘lsa, birinchi kadrning vaqti wake() paytidan oldin bo‘lishi mumkin
      const dt = clamp(now - last, 0, 64);
      last = now;
      const goal = calm.matches ? Math.round(target) : target;
      shown = calm.matches
        ? goal
        : shown + (goal - shown) * (1 - Math.exp(-dt / 105));
      if (Math.abs(goal - shown) < 0.0005) shown = goal;
      tilt += (tiltTo - tilt) * (1 - Math.exp(-dt / 180));
      if (Math.abs(tiltTo - tilt) < 0.002) tilt = tiltTo;
      lit = calm.matches ? 1 : Math.min(1, lit + dt / 1500);
      paint();
      raf =
        shown !== goal || tilt !== tiltTo || lit < 1
          ? requestAnimationFrame(tick)
          : 0;
    };
    const wake = () => {
      if (raf || !alive) return;
      last = performance.now() - 16;
      raf = requestAnimationFrame(tick);
    };

    const measure = () => {
      const w = stageEl.clientWidth;
      const h = stageEl.clientHeight;
      const below = getComputedStyle(phoneEl)
        .getPropertyValue("--text-gap")
        .trim();
      let lift = 0;
      if (below) {
        // Tor ekranda telefon matn ostida turadi: sahna matni qisqaroq, telefon tepaga ko‘tariladi
        const texts = [...stageEl.querySelectorAll<HTMLElement>(".scene")];
        const bottom = Math.max(
          ...texts.map((t) => t.offsetTop + t.offsetHeight),
        );
        lift = phoneEl.offsetTop - bottom - parseFloat(below);
      }
      geo = {
        step: marks[0].offsetTop,
        lift,
        x: phoneEl.offsetLeft + phoneEl.offsetWidth / 2,
        y: phoneEl.offsetTop + phoneEl.offsetHeight * (below ? 0.4 : 0.5),
        r: phoneEl.offsetWidth * 0.85,
      };
      tunnel?.resize(w, h, devicePixelRatio);
      place();
      wake();
    };
    remeasure.current = measure;

    const onScroll = () => {
      if (place()) wake();
    };
    const onPointer = (e: PointerEvent) => {
      if (!mouse.matches || calm.matches) return;
      tiltTo = (e.clientX / innerWidth) * 2 - 1;
      if (shown === LAST && place() && target === LAST) return;
      wake();
    };
    // WebGL yo‘q yoki o‘chib qolsa, harakatsiz nur rasmi ko‘rinadi
    const still = () => {
      stageEl.removeAttribute("data-lit");
      stageEl.classList.add("glow");
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stageEl);
    addEventListener("scroll", onScroll, { passive: true });
    stageEl.addEventListener("pointermove", onPointer, { passive: true });
    lightEl.addEventListener("webglcontextlost", still);
    measure();
    shown = target;
    if (tunnel) stageEl.setAttribute("data-lit", "");
    else still();

    // Kadrlar: avval ko‘rinib turgani, qolgani sahifa to‘liq ochilgach
    const start = async () => {
      if (!phoneBody) return;
      await phoneBody.load([SCENES[0].yaw]);
      if (!alive) return;
      paint();
      phoneEl.setAttribute("data-live", "");
      if (document.readyState !== "complete")
        await new Promise((done) =>
          addEventListener("load", done, { once: true }),
        );
      await new Promise((done) => setTimeout(done, 200));
      const net = (
        navigator as {
          connection?: { saveData?: boolean; effectiveType?: string };
        }
      ).connection;
      const slow = net?.saveData || /2g|3g/.test(net?.effectiveType ?? "");
      if (!alive) return;
      await phoneBody.load(frontFrames(wide.matches ? 1 : 2));
      if (!alive) return;
      wake();
      if (slow || cover.currentSrc.endsWith(".webp")) return;
      await phoneBody.load(turnFrames(wide.matches ? 1 : 2));
      turnReady = alive;
    };
    void start();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      removeEventListener("scroll", onScroll);
      stageEl.removeEventListener("pointermove", onPointer);
      lightEl.removeEventListener("webglcontextlost", still);
    };
  }, [film, stage, light, phone, body, onScene]);

  // Tilda matn uzunligi boshqacha: telefonning joyi qayta o‘lchanadi
  useEffect(() => remeasure.current(), [lang]);
}
