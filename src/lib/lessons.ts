import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

/**
 * The platform course (UiLearn's own lessons) for the self-study lesson screen. Each lesson is one JSON file in
 * src/content/lessons/, written by `lso-api/scripts/import-course.ts` from the methodology vault — the same lessons
 * the API serves as the tutors' library. The file format comes from fluidoai (Apache-2.0 — keep LICENSE and NOTICE).
 */

export type ChecklistItem = {
  chunk_en: string;
  semantic_note?: string;
  l1_interference?: { ru?: string; kk?: string };
};

export type Lesson = {
  lesson_id: string;
  /** The level this lesson belongs to: `elementary`, `pre-intermediate` … */
  lso_course: string;
  lso_module: string;
  lso_module_title?: { ru: string; kk: string };
  lso_lesson: string;
  level: string;
  lesson_number: number;
  title_en: string;
  /** At the English-only levels (src/lib/lesson-lang.ts) the ru and kk texts are both the English one. */
  objective_ru: string;
  objective_kk: string | null;
  checklist: ChecklistItem[];
  lso_story?: { episode_en: string[]; context_ru?: string };
  lso_examples_kz?: string[];
  preview_next_ru?: string | null;
  preview_next_kk?: string | null;
  metadata?: { duration_min?: number; audited_by_human?: boolean };
};

/** The few fields the course list and home page need. */
export type LessonSummary = Pick<
  Lesson,
  "lso_lesson" | "lso_course" | "lso_module" | "lso_module_title" | "level" | "lesson_number" | "title_en" | "objective_ru" | "objective_kk"
> & { duration_min: number };

const LESSON_DIR = path.join(process.cwd(), "src", "content", "lessons");

export async function getLessons(): Promise<Lesson[]> {
  "use cache";
  const files = (await readdir(LESSON_DIR)).filter((f) => f.endsWith(".json"));
  const lessons = await Promise.all(
    files.map(async (f) => JSON.parse(await readFile(path.join(LESSON_DIR, f), "utf8")) as Lesson),
  );
  return lessons.sort((a, b) => a.lesson_number - b.lesson_number);
}

export async function getLesson(id: string): Promise<Lesson | undefined> {
  return (await getLessons()).find((l) => l.lso_lesson === id);
}

export function summarize(l: Lesson): LessonSummary {
  return {
    lso_lesson: l.lso_lesson,
    lso_course: l.lso_course,
    lso_module: l.lso_module,
    lso_module_title: l.lso_module_title,
    level: l.level,
    lesson_number: l.lesson_number,
    title_en: l.title_en,
    objective_ru: l.objective_ru,
    objective_kk: l.objective_kk,
    duration_min: l.metadata?.duration_min ?? 10,
  };
}

/** First sentence of the Russian goal — short enough for cards and the board. */
export const firstSentence = (s: string | null | undefined) => (s ?? "").split(/(?<=[.!?])\s/)[0];
