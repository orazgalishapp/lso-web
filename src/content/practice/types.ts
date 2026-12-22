/**
 * Written practice for a course lesson (2026-12-21): five steps — understand the story, choose by meaning, build the
 * sentence, fix a typical mistake, talk about yourself. A lesson that has this file is taught with it instead of the
 * old «retype the phrase» board. Elementary and Pre-Intermediate: every text in ru and kk. Intermediate and higher:
 * plain English strings, no Russian or Kazakh (see src/lib/lesson-lang.ts). Everything is plain data (no functions): the server page passes it to the browser.
 */
export type L1 = string | { ru: string; kk: string };
/** A message shared by all levels (the answer checks): always in three languages. */
export type Msg = { ru: string; kk: string; en: string };

/** `wrong` options always explain what the student would really be saying. */
export type Option = { text: L1; ok?: true; why: L1 };

export type ChoiceTask = {
  kind: "choice";
  ask: L1;
  /** The sentence with a gap: "It wasn't as ___ as I'd expected." */
  gap?: string;
  options: Option[];
};
export type BuildTask = {
  kind: "build";
  ask: L1;
  /** Word tiles in the order they are shown (mixed by hand). */
  tiles: string[];
  answer: string;
  /** Other correct orders. */
  also?: string[];
  hint: L1;
  tag: string;
};
export type FixTask = {
  kind: "fix";
  ask: L1;
  wrong: string;
  /** Every correct version we know; the first is shown as the answer. */
  accept: string[];
  /** Regex (on the normalised answer): the mistake is still there. */
  still: string;
  hint: L1;
  why: L1;
  tag: string;
};
/** A lesson-specific mistake to look for in free answers: regex → corrected text ($1 works). */
export type TalkRule = { find: string; fix: string; why: L1; tag: string };
export type TalkTask = {
  kind: "talk";
  question: string;
  ask: L1;
  minWords: number;
  /** Regex of the lesson phrase we hope to hear; without it the student gets one nudge. */
  target?: string;
  nudge?: L1;
  rules?: TalkRule[];
  model: string;
};
export type Task = ChoiceTask | BuildTask | FixTask | TalkTask;

export type LessonPracticeContent = {
  lessonId: string;
  goal: L1;
  /** One translation per line of the lesson's `lso_story.episode_en`; left out at the English-only levels. */
  story?: L1[];
  /** `l1`: the translation, or at the English-only levels the meaning in simple English. */
  phrases: { en: string; l1: L1 }[];
  /** Exactly five, in this order. */
  steps: { understand: ChoiceTask[]; choose: ChoiceTask[]; build: BuildTask[]; fix: FixTask[]; talk: TalkTask[] };
};
