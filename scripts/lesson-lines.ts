/**
 * Every ready-made Russian line Асель reads in the lessons in five steps, for recording them in advance:
 *   npx tsx scripts/lesson-lines.ts > ../lso-api/data/lesson-lines-ru.json
 * The lines must be exactly what lesson-steps.tsx sends (see `spoken` there). Run again after changing lessons.
 */
import { readFileSync } from "node:fs";
import { LESSON_PRACTICE } from "../src/content/practice/index";

const ui = readFileSync("src/components/lesson-steps/lesson-steps.tsx", "utf8");
const lines = new Set<string>(["storyAsk", "phrasesAsk", "done"].map((k) => ui.match(new RegExp(`${k}: "([^"]*[А-Яа-я][^"]*)"`))![1]!));
type Said = string | { ru: string };
const ru = (x: Said) => (typeof x === "string" ? x : x.ru);
for (const p of Object.values(LESSON_PRACTICE)) {
  // Intermediate and above are in English only.
  if (!/^(EL|PI)-/.test(p.lessonId)) continue;
  lines.add(ru(p.goal as Said));
  for (const task of Object.values(p.steps).flat() as { kind: string; question?: string; ask: Said }[])
    lines.add(task.kind === "talk" ? `${task.question} ${ru(task.ask)}` : ru(task.ask));
}
console.log(JSON.stringify([...lines].filter((l) => /\p{Script=Cyrillic}/u.test(l)), null, 0).replaceAll('","', '",\n"'));
