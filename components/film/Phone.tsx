import type { CSSProperties, ReactNode, Ref } from "react";
import { frameUrl } from "@/lib/phone-canvas";

/**
 * iPhone 18 Pro Max: korpus — oldindan chizilgan kadr, ekran — jonli HTML (372×808).
 * Balandligi `--ph` bilan beriladi, ekran kadrga perspektiva bilan aynan tushadi.
 */
export default function Phone({
  yaw,
  children,
  className = "",
  lazy = true,
  ref,
  body,
}: {
  yaw: number;
  children: ReactNode;
  className?: string;
  lazy?: boolean;
  ref?: Ref<HTMLDivElement>;
  /** Berilsa, korpus shu canvasda jonli chiziladi (components/film/useFilm.ts) */
  body?: Ref<HTMLCanvasElement>;
}) {
  return (
    <div
      ref={ref}
      className={`phone${className && ` ${className}`}`}
      aria-hidden="true"
    >
      <div className="scr" style={{ "--yaw": `${yaw}deg` } as CSSProperties}>
        {children}
      </div>
      <picture>
        <source type="image/avif" srcSet={frameUrl(yaw, "avif")} />
        <img
          className="fr"
          src={frameUrl(yaw, "webp")}
          alt=""
          width={720}
          height={1424}
          loading={lazy ? "lazy" : "eager"}
          decoding="async"
        />
      </picture>
      {body && <canvas ref={body} className="fr" width={720} height={1424} />}
    </div>
  );
}
