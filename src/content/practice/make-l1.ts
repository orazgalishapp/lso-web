import * as en from "./make";
import type { ChoiceTask, L1, LessonPracticeContent, TalkRule } from "./types";

/**
 * The short way to write practice for Elementary and Pre-Intermediate: like make.ts, but explanations are written as
 * "русский || қазақша". A text without " || " is English and is shown to everybody (quotes from the story, patterns).
 */
export const l1 = (s: string): L1 => {
  const i = s.indexOf(" || ");
  return i < 0 ? s : { ru: s.slice(0, i), kk: s.slice(i + 4) };
};
const both = (s: string, ru: string, kk: string) => {
  const x = l1(s);
  return typeof x === "string" ? `${x} ${ru} || ${x} ${kk}` : `${x.ru} ${ru} || ${x.kk} ${kk}`;
};
const choice = (t: ChoiceTask): ChoiceTask => ({ ...t, ask: l1(t.ask as string), options: t.options.map((o) => ({ ...o, why: l1(o.why as string) })) });

/** The question about the story and its options are in simple English, the explanations in ru and kk (or a quote). */
export const q = (ask: string, right: string, ...wrong: string[]) => choice(en.q(ask, right, ...wrong));
export const gap = (ask: string, sentence: string, right: string, ...wrong: string[]) => choice(en.gap(ask, sentence, right, ...wrong));

export const build = (ask: string, answer: string, hint: string, o: Parameters<typeof en.build>[3] = {}) => {
  const t = en.build(ask, answer, hint, o);
  return { ...t, ask: l1(o.extra ? both(ask, "Одно слово лишнее!", "Бір сөз артық!") : ask), hint: l1(hint) };
};

export const fix = (wrong: string, accept: string[], still: RegExp, hint: string, why: string, tag: string, ask = "Исправьте предложение. || Сөйлемді түзетіңіз.") => {
  const t = en.fix(wrong, accept, still, hint, why, tag, ask);
  return { ...t, ask: l1(ask), hint: l1(hint), why: l1(why) };
};

/** `pattern`: the English phrase to use. It is shown under the question and again as the nudge. */
export const talk = (question: string, pattern: string, model: string, minWords: number, target?: RegExp, rules?: TalkRule[]) => ({
  ...en.talk(question, pattern, model, minWords, target, target && pattern, rules),
  ask: { ru: `Подсказка: ${pattern}`, kk: `Көмек: ${pattern}` },
  ...(target && { nudge: { ru: `Хорошо! А теперь скажите это с фразой урока: ${pattern}`, kk: `Жақсы! Енді осыны сабақ фразасымен айтыңыз: ${pattern}` } }),
});

export const rule = (find: RegExp, fixed: string, why: string, tag: string): TalkRule => ({ ...en.rule(find, fixed, why, tag), why: l1(why) });
export const noWill = (after: string, why: string): TalkRule[] => en.noWill(after, why).map((r) => ({ ...r, why: l1(why) }));

/** `story`: one translation per line of the lesson's episode, without the speaker's name. */
export const lesson = (lessonId: string, goal: string, story: string[], phrases: string[], steps: LessonPracticeContent["steps"]): LessonPracticeContent => {
  const p = en.lesson(lessonId, goal, phrases, steps);
  return { ...p, goal: l1(goal), story: story.map(l1), phrases: p.phrases.map((x) => ({ ...x, l1: l1(x.l1 as string) })) };
};
