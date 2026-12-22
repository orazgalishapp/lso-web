/** Checks every written practice: `npx tsx scripts/check-practice.ts` (the same check runs in e2e/practice-content.spec.ts). */
import { LESSON_PRACTICE } from "../src/content/practice/index";
import { falseAlarms, problems } from "../src/content/practice/problems";

const all = Object.values(LESSON_PRACTICE);
const found = [...all.flatMap(problems), ...falseAlarms(all)];
console.log(found.join("\n") || "no problems", `\n${all.length} lessons`);
process.exit(found.length ? 1 : 0);
