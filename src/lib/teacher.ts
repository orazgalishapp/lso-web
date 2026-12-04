import type { Locale } from "@/i18n/config";

/**
 * The AI teacher shown on the lesson board: Асель (Әсель in Kazakh, Assel in English).
 * Images live in public/teachers/assel/ (figure.png = background removed, head to chest; face.jpg = round avatar).
 */
const NAME: Record<Locale, string> = { ru: "Асель", kk: "Әсель" };

export const TEACHER_FACE = "/teachers/assel/face.jpg";

export const getTeacher = (lang: Locale) => ({
  name: NAME[lang],
  figure: "/teachers/assel/figure.png",
  face: TEACHER_FACE,
});
