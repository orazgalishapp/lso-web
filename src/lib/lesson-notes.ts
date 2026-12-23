/**
 * «Конспект урока»: what the tutor marks during a real lesson (words, mistakes, slides, stages, game rounds),
 * each saved with its moment, so the lesson page can show them and jump the recording to them.
 */
import type { Locale } from "@/i18n/config";
import type { Schemas } from "@/lib/api/client";

export type LessonNote = Schemas["LessonNote"];
export type LessonNoteInput = Schemas["LessonNoteInput"];
export type LessonsTogether = Schemas["LessonsTogether"];

/** The tutor room's mistake buttons, in their order, as the API's topic codes. */
export const MISTAKE_TAGS = ["to_be", "articles", "tenses", "word_order", "prepositions", "pronunciation", "other"] as const;

const TAG_NAMES: Record<string, Record<Locale, string>> = {
  to_be: { ru: "am / is / are", kk: "am / is / are" },
  articles: { ru: "Артикли", kk: "Артикльдер" },
  tenses: { ru: "Времена", kk: "Шақтар" },
  word_order: { ru: "Порядок слов", kk: "Сөз тәртібі" },
  prepositions: { ru: "Предлоги", kk: "Предлогтар" },
  pronunciation: { ru: "Произношение", kk: "Айтылуы" },
  negation: { ru: "Отрицание", kk: "Болымсыздық" },
  verb_form: { ru: "Форма глагола", kk: "Етістік формасы" },
  vocabulary: { ru: "Выбор слова", kk: "Сөз таңдау" },
  present_simple: { ru: "Настоящее время: что бывает обычно", kk: "Осы шақ: әдетте не болады" },
  present_continuous: { ru: "Настоящее время: что происходит сейчас", kk: "Осы шақ: қазір не болып жатыр" },
  present_perfect: { ru: "have + третья форма", kk: "have + үшінші форма" },
  past_simple: { ru: "Прошедшее время", kk: "Өткен шақ" },
  questions: { ru: "Вопросы", kk: "Сұрақтар" },
  pronouns: { ru: "Местоимения", kk: "Есімдіктер" },
  nouns: { ru: "Единственное и множественное число", kk: "Жекеше және көпше түр" },
  quantity: { ru: "Сколько: much, many, some, any", kk: "Қанша: much, many, some, any" },
  modals: { ru: "can, could, will, should", kk: "can, could, will, should" },
  comparison: { ru: "Сравнение", kk: "Салыстыру" },
  conditionals: { ru: "Условия: if", kk: "Шарт: if" },
  passive: { ru: "Страдательный залог", kk: "Ырықсыз етіс" },
  reported_speech: { ru: "Пересказ чужих слов", kk: "Біреудің сөзін жеткізу" },
  other: { ru: "Другое", kk: "Басқа" },
};
export const tagName = (tag: string, lang: Locale) => TAG_NAMES[tag]?.[lang] ?? tag.replace(/_/g, " ");

/** Seconds from the start of a recording part to a note, or null if the note is outside that part. A little early, so the moment is heard. */
export function offsetIn(rec: { startedAt: string; durationSec: number | null }, at: string, leadSec = 3): number | null {
  const s = (new Date(at).getTime() - new Date(rec.startedAt).getTime()) / 1000;
  if (s < 0 || (rec.durationSec !== null && s > rec.durationSec)) return null;
  return Math.max(0, Math.floor(s - leadSec));
}

/** Reads an English word aloud with the browser's own voice (nothing is sent anywhere). */
export function sayAloud(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
