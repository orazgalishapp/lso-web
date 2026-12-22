import type { BuildTask, ChoiceTask, FixTask, LessonPracticeContent, TalkRule, TalkTask } from "./types";

/**
 * A short way to write practice for the English-only levels. The result is the same plain data as a hand-written file.
 * In every string "text :: explanation" the part after " :: " is what the student reads about that text.
 */
const split = (s: string): [string, string] => {
  const i = s.indexOf(" :: ");
  if (i < 0) throw new Error(`No " :: " in: ${s}`);
  return [s.slice(0, i), s.slice(i + 4)];
};

/** Mixed, but the same on every visit (and on the server and in the browser). */
function mix<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0;
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    const j = Math.floor((h / 2 ** 32) * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

/** A question with options. The first option is the right one; they are shown mixed. */
export const q = (ask: string, right: string, ...wrong: string[]): ChoiceTask => ({
  kind: "choice",
  ask,
  options: mix([right, ...wrong].map((s, i) => ({ text: split(s)[0], why: split(s)[1], ...(i === 0 && { ok: true as const }) })), ask + right),
});

/** The same with a gapped sentence ("___"). */
export const gap = (ask: string, sentence: string, right: string, ...wrong: string[]): ChoiceTask => ({ ...q(ask, right, ...wrong), gap: sentence });

/** "We|hired|a kayak." → tiles. `extra`: words that don't belong; `keep`: the first tile keeps its capital (a name). */
export function build(ask: string, answer: string, hint: string, o: { extra?: string[]; also?: string[]; keep?: boolean; tag?: string } = {}): BuildTask {
  const tiles = answer.split("|").map((w) => w.replace(/[.,!?]+$/, ""));
  if (!o.keep && !/^I\b/.test(tiles[0]!)) tiles[0] = tiles[0]!.charAt(0).toLowerCase() + tiles[0]!.slice(1);
  let mixed = mix([...tiles, ...(o.extra ?? [])], answer);
  if (mixed.join() === tiles.join()) mixed = mixed.reverse();
  return { kind: "build", ask, tiles: mixed, answer: answer.replaceAll("|", " "), also: o.also, hint, tag: o.tag ?? "word_order" };
}

/** `still` and `target` are matched against the normalised answer (see `norm` in lesson-steps/check.ts). */
export const fix = (wrong: string, accept: string[], still: RegExp, hint: string, why: string, tag: string, ask = "Correct the sentence."): FixTask => ({
  kind: "fix",
  ask,
  wrong,
  accept,
  still: still.source,
  hint,
  why,
  tag,
});

export const talk = (question: string, ask: string, model: string, minWords: number, target?: RegExp, nudge?: string, rules?: TalkRule[]): TalkTask => ({
  kind: "talk",
  question,
  ask,
  model,
  minWords,
  target: target?.source,
  nudge,
  rules,
});
/** A lesson-specific mistake in a free answer: found on the text as written, `$1` works in `fix`. */
export const rule = (find: RegExp, fixed: string, why: string, tag: string): TalkRule => ({ find: find.source, fix: fixed, why, tag });

export const lesson = (lessonId: string, goal: string, phrases: string[], steps: LessonPracticeContent["steps"]): LessonPracticeContent => ({
  lessonId,
  goal,
  phrases: phrases.map((p) => ({ en: split(p)[0], l1: split(p)[1] })),
  steps,
});

/** «as soon as he will come» → «as soon as he comes». `after` = the words that take the present, e.g. "when|until". */
export const noWill = (after: string, why: string) => {
  const will = "(?: will|'ll)";
  return [
    rule(new RegExp(`\\b(?:${after}) (?:I|we|you|they|he|she|it|everyone)${will} be\\b`, "i"), "…", why, "tenses"),
    rule(new RegExp(`\\b(${after}) (he|she|it|everyone)${will} (?!not\\b)(\\w+)`, "i"), "$1 $2 {$3:s}", why, "tenses"),
    rule(new RegExp(`\\b(${after}) (I|we|you|they)${will} (?!not\\b)(\\w+)`, "i"), "$1 $2 $3", why, "tenses"),
  ];
};
