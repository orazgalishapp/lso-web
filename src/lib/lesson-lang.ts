import type { Locale } from "@/i18n/config";
import type { L1, Msg } from "@/content/practice/types";

/**
 * Intermediate and higher are taught in English only, without Russian or Kazakh (decision 2026-12-22): lesson screens,
 * tasks, explanations and Асель's chat. The site around the lesson stays in the student's language.
 * The API has the same list in `lso-api/src/modules/course/levels.ts`.
 */
const ENGLISH_ONLY = ["intermediate", "upper-intermediate", "advanced", "english-for-work"];

export type LessonLang = Locale | "en";

export const lessonLang = (course: string, lang: Locale): LessonLang => (ENGLISH_ONLY.includes(course) ? "en" : lang);

/** Practice text in the lesson's language. A plain string is a text of an English-only lesson. */
export const tx = (x: L1 | Msg, lang: LessonLang): string => (typeof x === "string" ? x : lang === "en" ? ("en" in x ? x.en : x.ru) : x[lang]);
