import type { LessonPracticeContent } from "./types";
import { IN_00_01 } from "./in-00-01";

/** Lessons that have written practice. The rest still open the old board. */
export const LESSON_PRACTICE: Record<string, LessonPracticeContent> = { [IN_00_01.lessonId]: IN_00_01 };
