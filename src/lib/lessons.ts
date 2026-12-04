import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * AI-teacher lessons. Each lesson is one JSON file in src/content/lessons/
 * (adapted from fluidoai, Apache-2.0 — keep LICENSE and NOTICE next to them).
 * To add a lesson, drop a new file of the same shape into that folder.
 */

export type ChecklistItem = {
  chunk_en: string;
  semantic_note?: string;
  l1_interference?: { ru?: string; kk?: string };
};

export type Lesson = {
  lesson_id: string;
  lso_module: string;
  lso_lesson: string;
  level: string;
  lesson_number: number;
  title_en: string;
  objective_ru: string;
  objective_kk: string | null;
  checklist: ChecklistItem[];
  lso_examples_kz?: string[];
  preview_next_ru?: string | null;
  preview_next_kk?: string | null;
  metadata?: { duration_min?: number; audited_by_human?: boolean };
};

/** The few fields the course list and home page need. */
export type LessonSummary = Pick<
  Lesson,
  "lso_lesson" | "lso_module" | "level" | "lesson_number" | "title_en" | "objective_ru"
> & { duration_min: number };

const LESSON_DIR = path.join(process.cwd(), "src", "content", "lessons");

export async function getLessons(): Promise<Lesson[]> {
  "use cache";
  const files = (await readdir(LESSON_DIR)).filter((f) => f.endsWith(".json"));
  const lessons = await Promise.all(
    files.map(async (f) => JSON.parse(await readFile(path.join(LESSON_DIR, f), "utf8")) as Lesson),
  );
  return lessons.sort((a, b) => a.lso_lesson.localeCompare(b.lso_lesson));
}

export async function getLesson(id: string): Promise<Lesson | undefined> {
  return (await getLessons()).find((l) => l.lso_lesson === id);
}

export function summarize(l: Lesson): LessonSummary {
  return {
    lso_lesson: l.lso_lesson,
    lso_module: l.lso_module,
    level: l.level,
    lesson_number: l.lesson_number,
    title_en: l.title_en,
    objective_ru: l.objective_ru,
    duration_min: l.metadata?.duration_min ?? 10,
  };
}

/** First sentence of the Russian goal — short enough for cards and the board. */
export const firstSentence = (s: string | null | undefined) => (s ?? "").split(/(?<=[.!?])\s/)[0];
