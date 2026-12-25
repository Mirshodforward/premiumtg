import type { CSSProperties, ReactNode } from "react";
import { SCENES } from "@/lib/scenes";
import { StarIcon } from "../icons";

/** Telefon ekranining umumiy bo‘laklari: iOS holat qatori, Telegram sarlavhasi, xabar pufagi */

/** Kanaldagi surat va story uchun chizilgan tong manzarasi */
export const Dawn = () => (
  <img
    className="dawn"
    src="/brand/tong.svg"
    alt=""
    width={372}
    height={640}
    loading="lazy"
  />
);

export function StatusBar({ light = false }: { light?: boolean }) {
  return (
    <div className={`sb${light ? " is-light" : ""}`}>
      <span>9:41</span>
      <svg viewBox="0 0 78 13" fill="currentColor">
        <rect y="8" width="3.2" height="4.4" rx="1" />
        <rect x="5.2" y="5.6" width="3.2" height="6.8" rx="1" />
        <rect x="10.4" y="3" width="3.2" height="9.4" rx="1" />
        <rect x="15.6" y=".4" width="3.2" height="12" rx="1" />
        <path d="M33.6 2.6c2.5 0 4.8 1 6.5 2.6.13.12.33.12.45 0l1.2-1.25a.33.33 0 0 0 0-.47 11.8 11.8 0 0 0-16.3 0 .33.33 0 0 0 0 .47l1.2 1.25c.12.12.32.12.45 0a9.4 9.4 0 0 1 6.5-2.6Zm0 4.1c1.36 0 2.68.5 3.7 1.42.13.13.34.13.47 0l1.2-1.25a.34.34 0 0 0 0-.48 7.7 7.7 0 0 0-10.72 0 .34.34 0 0 0 0 .48l1.2 1.25c.13.13.33.13.47 0a5.5 5.5 0 0 1 3.68-1.42Zm2.36 3.03a.34.34 0 0 1-.01.49l-2.1 2.1a.33.33 0 0 1-.48 0l-2.1-2.1a.34.34 0 0 1 0-.49 3.6 3.6 0 0 1 4.69 0Z" />
        <rect
          x="49.5"
          y=".5"
          width="24"
          height="12"
          rx="3.8"
          fill="none"
          stroke="currentColor"
          strokeOpacity=".4"
        />
        <rect x="51" y="2" width="21" height="9" rx="2.5" />
        <path
          d="M75 4.6v4c.8-.34 1.33-1.13 1.33-2s-.53-1.66-1.33-2Z"
          fillOpacity=".5"
        />
      </svg>
    </div>
  );
}

/** Imkoniyat belgilari: 24×24, oq chiziq */
const GLYPHS = [
  "M4 10v4M8 6.5v11M12 9v6M16 4.5v15M20 9.5v5",
  "M5 10.2v3.6a1 1 0 0 0 1 1h2.4l7.1 4V5.2l-7.1 4H6a1 1 0 0 0-1 1ZM3.5 3.5l17 17",
  "M13.5 3H7.2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9.6a2 2 0 0 0 2-2V8.3ZM12 17.5v-6.3M9.2 13.8 12 11l2.8 2.8",
  "M3.5 6h9M8 3.8V6M11 6c-.7 3.4-3.2 6.2-6.6 7.6M5.8 9.2c1 2 2.7 3.5 4.8 4.4M12.3 20.2l4.2-10.4 4.2 10.4M13.8 16.9h5.4",
  "",
  "M12 20S4.3 15.3 4.3 9.7A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.7 2.5C19.7 15.3 12 20 12 20Z",
  "M4 4l16 16M9.6 6.3A9.5 9.5 0 0 1 12 6c5.6 0 9 6 9 6a16 16 0 0 1-2.7 3.4M6 8.2A15.6 15.6 0 0 0 3 12s3.4 6 9 6a9.3 9.3 0 0 0 3.7-.8",
  "m6 12.5 6-6 6 6M6 18.5l6-6 6 6",
];

/** Telegram’dagi Premium ro‘yxati kabi rangli belgi. `scene`: 1…8 */
export function Glyph({ scene }: { scene: number }) {
  const [a, , b] = SCENES[scene].bands;
  const d = GLYPHS[scene - 1];
  return (
    <span
      className="glyph"
      style={{ "--a": a, "--b": b } as CSSProperties}
      aria-hidden="true"
    >
      {d ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={d} />
        </svg>
      ) : (
        <StarIcon />
      )}
    </span>
  );
}

/** Chat yoki kanal sarlavhasi: orqaga tugmasi, nom kapsulasi, avatar */
export function ChatHead({
  title,
  state,
  tone,
}: {
  title: string;
  state: string;
  tone: string;
}) {
  return (
    <div className="ch">
      <span className="ch-back">
        <svg viewBox="0 0 12 20">
          <path d="m10 2-8 8 8 8" />
        </svg>
      </span>
      <span className="ch-name">
        <b>{title}</b>
        <small>{state}</small>
      </span>
      <span className="ch-ava" style={{ background: tone }}>
        {title[0]}
      </span>
    </div>
  );
}

export function Compose({ text }: { text: string }) {
  return (
    <div className="cmp">
      <span className="cmp-b">
        <svg viewBox="0 0 24 24">
          <path d="m19.5 11.5-7.4 7.4a4.6 4.6 0 0 1-6.5-6.5l7.7-7.7a3.1 3.1 0 0 1 4.4 4.4l-7.7 7.7a1.5 1.5 0 0 1-2.2-2.2l7-7" />
        </svg>
      </span>
      <span className="cmp-f">{text}</span>
      <span className="cmp-b">
        <svg viewBox="0 0 24 24">
          <path d="M12 3.5a2.8 2.8 0 0 1 2.8 2.8v5a2.8 2.8 0 0 1-5.6 0v-5A2.8 2.8 0 0 1 12 3.5ZM5.8 11.3a6.2 6.2 0 0 0 12.4 0M12 17.5v3" />
        </svg>
      </span>
    </div>
  );
}

/** Kanalda yozib bo‘lmaydi: pastda ovozni o‘chirish tugmasi turadi */
export function MuteBar({ text }: { text: string }) {
  return (
    <div className="cmp is-over">
      <span className="cmp-f">{text}</span>
    </div>
  );
}

/** Xabar vaqti; `sent` bo‘lsa ikki belgicha ham chiqadi */
export function At({ time, sent = false }: { time: string; sent?: boolean }) {
  return (
    <span className="at">
      {time}
      {sent && (
        <svg viewBox="0 0 18 11">
          <path d="m1.2 6 3.6 3.6L12 1.8M7.6 8.4l1.2 1.2L16.4 1.8" />
        </svg>
      )}
    </span>
  );
}

export function Bubble({
  out = false,
  className = "",
  children,
}: {
  out?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`bb${out ? " is-out" : ""}${className && ` ${className}`}`}>
      {children}
    </div>
  );
}
