/**
 * Bosh sahifadagi «film» sahnalari. Har bir sahna telefon ortida uchta yulduz halqasi bo‘lib yonadi,
 * ranglari Telegram Premium ro‘yxatidagi belgilardan. Matnlar lib/home-copy.ts da, xuddi shu tartibda.
 */
export type SceneId =
  | "bosh"
  | "ovoz"
  | "reklama"
  | "fayl"
  | "tarjima"
  | "profil"
  | "reaksiya"
  | "yashirin"
  | "chegara";

export type Scene = {
  id: SceneId;
  /** Yulduz halqalari, tashqaridan ichkariga */
  bands: [string, string, string];
  /** Telefonning burilishi, gradus */
  yaw: number;
};

export const SCENES: Scene[] = [
  { id: "bosh", bands: ["#1fb0ff", "#5a66ff", "#b257ff"], yaw: -20 },
  { id: "ovoz", bands: ["#ff8a2b", "#f4622a", "#e8443a"], yaw: 12 },
  { id: "reklama", bands: ["#e63e4e", "#dc3a63", "#d23f83"], yaw: -12 },
  { id: "fayl", bands: ["#c944a0", "#b848bb", "#a94bd4"], yaw: 12 },
  { id: "tarjima", bands: ["#9c4ff0", "#8a58ff", "#7762ff"], yaw: -12 },
  { id: "profil", bands: ["#6a6cff", "#6072ff", "#577cff"], yaw: 12 },
  { id: "reaksiya", bands: ["#4f86ff", "#4492ff", "#3f9cee"], yaw: -12 },
  { id: "yashirin", bands: ["#3aa3dc", "#3aa8c4", "#3baba6"], yaw: 12 },
  { id: "chegara", bands: ["#3db08c", "#3eb46e", "#46bf50"], yaw: -12 },
];

/** Birinchi sahnadan oldingi halqalar: ekran chetidagi to‘q ko‘k */
export const OUTER_BANDS = ["#071c5c", "#0a3a9a", "#0f7ad6"];

/**
 * Telefon kadrlari (public/telefon, 90×178 mm quti, ekran joyi ochiq):
 * y<burilish> — old tomoni −26°…26°, har 2° da; a<burilish> — orqasidan to‘liq aylanishi, har 6° da.
 */
export const FRONT = { from: -26, to: 26, step: 2 } as const;
export const TURN = { from: 32, to: 328, step: 6 } as const;
