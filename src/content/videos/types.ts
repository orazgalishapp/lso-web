/**
 * Short code-made lesson videos (pilot 2026-12-18, vault «06 ИИ-учитель/Видео к урокам»).
 * A video is scenes; a scene reveals one step at a time, in time with the narration.
 * English text is written here exactly and drawn by code (never by an image model), so it is always spelled right.
 * `{word}` in English text is highlighted (the part to notice).
 */
export type L1 = { ru: string; kk: string };

export type Character = "Dana" | "Sam" | "Timur" | "Saule" | "Assel";

export type Step =
  /** title: the lesson title and what you will learn. */
  | { kind: "title"; en: string; l1: L1 }
  /** rule: one line of the grammar picture ("He live{s} in Astana"), with an optional note. */
  | { kind: "rule"; en: string; l1?: L1; say?: string }
  /** phrase: a key phrase of the lesson. */
  | { kind: "phrase"; en: string; l1: L1 }
  /** line: a story character says a line. */
  | { kind: "line"; who: Character; en: string; l1: L1 }
  /** time: a point on a day timeline. */
  | { kind: "time"; at: string; en: string; l1: L1 }
  /** ask / answer: «your turn» — the prompt waits, then the answer appears. */
  | { kind: "ask"; l1: L1; say?: string }
  | { kind: "answer"; en: string };

export type Scene = { heading: L1; steps: Step[] };

export type LessonVideo = {
  lessonId: string;
  title: string;
  scenes: Scene[];
};
