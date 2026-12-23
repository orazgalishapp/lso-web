/** Checks every written practice: `npx tsx scripts/check-practice.ts` (the same check runs in e2e/practice-content.spec.ts). */
import { readFileSync } from "node:fs";
import { LESSON_PRACTICE } from "../src/content/practice/index";
import { falseAlarms, problems } from "../src/content/practice/problems";

const all = Object.values(LESSON_PRACTICE);
/** Every line of the story has its translation. */
const lines = all.filter((p) => p.story).flatMap((p) => {
  const n = JSON.parse(readFileSync(`src/content/lessons/${p.lessonId}.json`, "utf8")).lso_story.episode_en.length;
  return n === p.story!.length ? [] : [`${p.lessonId}: ${p.story!.length} translations for ${n} story lines`];
});
const found = [...lines, ...all.flatMap(problems), ...falseAlarms(all)];
console.log(found.join("\n") || "no problems", `\n${all.length} lessons`);
process.exit(found.length ? 1 : 0);
