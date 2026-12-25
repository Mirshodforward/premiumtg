import type { SVGProps } from "react";
import type { CategoryId } from "@/lib/blog/types";

type P = SVGProps<SVGSVGElement>;

/** Chiziqli ikonkalar: 24×24, naqshdagi rasmlar bilan bir xil yumaloq chiziq */
function Line({ d, ...p }: P & { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      <path d={d} />
    </svg>
  );
}

/** Telegram tugmasidagi kabi: havola boshqa ilovada ochiladi */
export const OutIcon = (p: P) => (
  <Line className="out" d="M5 19 19 5M8 5h11v11" {...p} strokeWidth="3" />
);
export const CheckIcon = (p: P) => <Line d="m4 12.5 5 5L20 6.5" {...p} />;
export const CrossIcon = (p: P) => <Line d="M6 6l12 12M18 6 6 18" {...p} />;
export const SearchIcon = (p: P) => (
  <Line d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4.5 4.5" {...p} />
);
export const FileIcon = (p: P) => (
  <Line
    d="M13.5 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8.5ZM13 3v6h6"
    {...p}
  />
);
export const PlayIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M8 5.3v13.4a1 1 0 0 0 1.5.86l11-6.7a1 1 0 0 0 0-1.72l-11-6.7A1 1 0 0 0 8 5.3Z" />
  </svg>
);

const STAR =
  "M10.65 1.93A1.49 1.49 0 0 1 13.35 1.93L15.67 6.79A1.41 1.41 0 0 0 16.76 7.59L22.11 8.29A1.49 1.49 0 0 1 22.94 10.86L19.03 14.57A1.41 1.41 0 0 0 18.62 15.85L19.59 21.16A1.49 1.49 0 0 1 17.42 22.74L12.67 20.17A1.41 1.41 0 0 0 11.33 20.17L6.58 22.74A1.49 1.49 0 0 1 4.41 21.16L5.38 15.85A1.41 1.41 0 0 0 4.97 14.57L1.06 10.86A1.49 1.49 0 0 1 1.89 8.29L7.24 7.59A1.41 1.41 0 0 0 8.33 6.79Z";

/** Logodagi yulduzning tekis shakli */
export const StarIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d={STAR} />
  </svg>
);

const CATEGORY_LINES: Record<Exclude<CategoryId, "asoslar">, string> = {
  yangiliklar:
    "M4 10v4a1 1 0 0 0 1 1h3l8 4.5v-15L8 9H5a1 1 0 0 0-1 1Zm15.5-1.5a5 5 0 0 1 0 7M8.5 15l1 5h2",
  xarid:
    "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm-1 4.5h18M7 14.5h4",
  xavfsizlik:
    "M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1Zm6 3.5v2.5",
  imkoniyatlar: "M4 7h9M19 7h1M4 17h1M11 17h9M16 4.5v5M8 14.5v5",
  stars:
    "M4 12v8h16v-8M3 8h18v4H3Zm9 0v12M12 8S10.5 3.5 8 3.5 5.5 8 12 8Zm0 0s1.5-4.5 4-4.5S18.5 8 12 8Z",
  amaliy:
    "M9 6h11M9 12h11M9 18h11M4 6l.8.8L6.5 5M4 12l.8.8L6.5 11M4 18l.8.8L6.5 17",
};

/** Maqola bo‘limining belgisi (chat ro‘yxatidagi avatar o‘rnida) */
export function CategoryIcon({ id, ...p }: P & { id: CategoryId }) {
  if (id === "asoslar") return <StarIcon {...p} />;
  return <Line d={CATEGORY_LINES[id]} {...p} />;
}
