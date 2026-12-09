/**
 * Quick games inside a live lesson. The tutor starts one; the whole round (with its right answer) travels to the
 * student's screen as a data message, so the student needs nothing else. Built only from this lesson's words and
 * phrases (plan vocabulary, words added during the lesson, the tutor's English lines and slides).
 * Pure functions: no React, no randomness you cannot pass in (tests use a fixed `rand`).
 */
import type { Locale } from "@/i18n/config";

export type Word = { en: string; tr: string };
export type Rand = () => number;

export type GameKind = "translate" | "reverse" | "timed" | "spell" | "sentence" | "pairs";

export type Round =
  /** Pick one of 4. `timeSec`: no answer in time counts as wrong. */
  | { kind: "translate" | "reverse" | "timed"; prompt: string; options: string[]; right: number; timeSec?: number }
  /** Tap the pieces in the right order (letters of a word, or words of a phrase). `hint` = translation, if any. */
  | { kind: "spell" | "sentence"; hint: string | null; pieces: string[]; answer: string[] }
  /** Match each English word (left) with its translation (right). `solution[i]` = right index for left i. */
  | { kind: "pairs"; left: string[]; right: string[]; solution: number[] };

/** choice → option index (-1 = time ran out); spell/sentence → pieces in the tapped order; pairs → right index per left. */
export type Answer = number | string[] | number[];

export const GAMES: { kind: GameKind; name: Record<Locale, string>; about: Record<Locale, string> }[] = [
  {
    kind: "translate",
    name: { ru: "Выбери перевод", kk: "Аудармасын таңда" },
    about: { ru: "Английское слово → 4 варианта перевода", kk: "Ағылшын сөзі → 4 аударма нұсқасы" },
  },
  {
    kind: "reverse",
    name: { ru: "Обратный перевод", kk: "Кері аударма" },
    about: { ru: "Перевод → выбрать английское слово", kk: "Аударма → ағылшын сөзін таңдау" },
  },
  {
    kind: "timed",
    name: { ru: "Ответь за 10 секунд", kk: "10 секундта жауап бер" },
    about: { ru: "Перевод на время — не успел, значит ошибка", kk: "Уақытқа аударма — үлгермесе, қате" },
  },
  {
    kind: "spell",
    name: { ru: "Собери слово", kk: "Сөзді құрастыр" },
    about: { ru: "Буквы перемешаны — нажимать по порядку", kk: "Әріптер араласқан — ретімен басу" },
  },
  {
    kind: "sentence",
    name: { ru: "Собери вопрос из слов", kk: "Сөздерден сұрақ құрастыр" },
    about: { ru: "Фраза из урока — расставить слова", kk: "Сабақтағы сөйлем — сөздерді ретке келтіру" },
  },
  {
    kind: "pairs",
    name: { ru: "Найди пары", kk: "Жұбын тап" },
    about: { ru: "4 слова и 4 перевода — соединить", kk: "4 сөз және 4 аударма — сәйкестендіру" },
  },
];

export const TIMED_SEC = 10;

const pick = <T>(xs: T[], rand: Rand): T => xs[Math.floor(rand() * xs.length)]!;
function shuffle<T>(xs: T[], rand: Rand): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
/** Shuffled, but never left in the right order (that would be no game). */
function scramble<T>(xs: T[], rand: Rand): T[] {
  for (let n = 0; n < 8; n++) {
    const s = shuffle(xs, rand);
    if (s.some((x, i) => x !== xs[i])) return s;
  }
  return [...xs.slice(1), xs[0]!];
}
const uniqueBy = <T>(xs: T[], key: (x: T) => string) => [...new Map(xs.map((x) => [key(x).toLowerCase(), x])).values()];

/** English phrases good for "build the question": 3–8 words, letters and simple punctuation only. Questions first. */
export function phrasesFrom(lines: string[]): string[] {
  const ok = lines
    .map((l) => l.trim().replace(/\s+/g, " "))
    .filter((l) => /^[A-Za-z][A-Za-z ,'’?!.-]*$/.test(l))
    // One sentence only ("Now you ask me. Use the slide." is two).
    .filter((l) => !/[.?!]\s/.test(l))
    .filter((l) => {
      const n = l.split(" ").length;
      return n >= 3 && n <= 8;
    });
  const unique = [...new Set(ok)];
  return [...unique.filter((l) => l.endsWith("?")), ...unique.filter((l) => !l.endsWith("?"))];
}

/** Can this game be played with what the lesson has? (Shown as a hint next to the game.) */
export function canPlay(kind: GameKind, words: Word[], phrases: string[]): boolean {
  const w = uniqueBy(words, (x) => x.en);
  if (kind === "sentence") return phrases.length > 0;
  if (kind === "spell") return w.some((x) => /^[A-Za-z]{3,12}$/.test(x.en));
  if (kind === "pairs") return w.length >= 3;
  return w.length >= 2;
}

/** One round of a game, or null if the lesson has too little material for it. `avoid` = prompts used recently. */
export function makeRound(kind: GameKind, words: Word[], phrases: string[], rand: Rand = Math.random, avoid: string[] = []): Round | null {
  if (!canPlay(kind, words, phrases)) return null;
  const w = uniqueBy(words, (x) => x.en);
  const fresh = <T>(xs: T[], key: (x: T) => string) => {
    const seen = new Set(avoid.flatMap((a) => a.toLowerCase().split("|")));
    const left = xs.filter((x) => !seen.has(key(x).toLowerCase()));
    return left.length ? left : xs;
  };

  switch (kind) {
    case "translate":
    case "timed":
    case "reverse": {
      const reverse = kind === "reverse";
      const target = pick(fresh(w, (x) => x.en), rand);
      const wrong = shuffle(
        w.filter((x) => x.en !== target.en && x.tr !== target.tr),
        rand,
      ).slice(0, 3);
      const options = shuffle([target, ...wrong], rand).map((x) => (reverse ? x.en : x.tr));
      return {
        kind,
        prompt: reverse ? target.tr : target.en,
        options,
        right: options.indexOf(reverse ? target.en : target.tr),
        ...(kind === "timed" ? { timeSec: TIMED_SEC } : {}),
      };
    }
    case "spell": {
      const target = pick(fresh(w.filter((x) => /^[A-Za-z]{3,12}$/.test(x.en)), (x) => x.en), rand);
      const answer = target.en.toLowerCase().split("");
      return { kind, hint: target.tr, pieces: scramble(answer, rand), answer };
    }
    case "sentence": {
      // A question if the lesson has one (the game is "build the question").
      const questions = phrases.filter((x) => x.endsWith("?"));
      const phrase = pick(fresh(questions.length ? questions : phrases, (x) => x), rand);
      const answer = phrase.split(" ");
      return { kind, hint: null, pieces: scramble(answer, rand), answer };
    }
    case "pairs": {
      const four = shuffle(fresh(w, (x) => x.en), rand).slice(0, 4);
      const all = four.length < Math.min(4, w.length) ? shuffle(w, rand).slice(0, 4) : four;
      const right = shuffle(all.map((x) => x.tr), rand);
      return { kind, left: all.map((x) => x.en), right, solution: all.map((x) => right.indexOf(x.tr)) };
    }
  }
}

/** What a round asks about, as the English word or phrase (to avoid repeating it in the next rounds, whatever the game). */
export const roundKey = (r: Round) =>
  r.kind === "pairs" ? r.left.join("|") : isChoice(r) ? (r.kind === "reverse" ? r.options[r.right]! : r.prompt) : r.answer.join(r.kind === "spell" ? "" : " ");

export type ChoiceRound = Extract<Round, { options: string[] }>;
export const isChoice = (r: Round): r is ChoiceRound => "options" in r;

export function isCorrect(r: Round, a: Answer): boolean {
  if (r.kind === "pairs") return Array.isArray(a) && a.length === r.solution.length && r.solution.every((s, i) => a[i] === s);
  if (isChoice(r)) return a === r.right;
  return Array.isArray(a) && a.join(" ") === r.answer.join(" ");
}

/** The right answer as text (shown after a wrong one). */
export function rightText(r: Round): string {
  if (r.kind === "pairs") return r.left.map((l, i) => `${l} — ${r.right[r.solution[i]!]}`).join(", ");
  if (isChoice(r)) return r.options[r.right]!;
  return r.answer.join(r.kind === "spell" ? "" : " ");
}
