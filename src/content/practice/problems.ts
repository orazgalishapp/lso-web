import { checkBuild, checkFix, checkTalk, norm } from "../../components/lesson-steps/check";
import type { L1, LessonPracticeContent } from "./types";

/** What is wrong with a written practice, by running the real answer checks on it. Empty = fine. */
export function problems(p: LessonPracticeContent): string[] {
  const out: string[] = [];
  const bad = (what: string, where: string) => out.push(`${p.lessonId}: ${what} — ${where}`);
  const { understand, choose, build, fix, talk } = p.steps;
  const sizes = [understand, choose, build, fix, talk].map((x) => x.length).join();
  if (sizes !== "3,4,3,3,3" && p.lessonId !== "IN-00-01") bad(`tasks per step ${sizes}`, "expected 3,4,3,3,3");
  if (p.phrases.length < 4 || p.phrases.length > 6) bad("4–6 phrases expected", String(p.phrases.length));
  const cyr = /[а-яёәғқңөұүһі]/i;
  if (/^(IN|UP|AD|EW)-/.test(p.lessonId)) {
    // «Әже» (grandma) is what the characters call her.
    if (cyr.test(JSON.stringify(p).replace(/Әже/g, ""))) bad("Russian or Kazakh text", "");
  } else {
    // Elementary and Pre-Intermediate: explanations in both languages. English is fine for story questions, quotes and patterns.
    const must: L1[] = [p.goal, ...(p.story ?? [""]), ...p.phrases.map((x) => x.l1), ...[...choose, ...build, ...fix].map((t) => t.ask), ...choose.flatMap((t) => t.options.map((o) => o.why)), ...build.map((t) => t.hint), ...fix.flatMap((t) => [t.hint, t.why]), ...talk.flatMap((t) => [...(t.nudge ? [t.nudge] : []), ...(t.rules ?? []).map((r) => r.why)])];
    for (const x of must) if (typeof x === "string") bad("needs ru || kk", x);
    const walk = (x: unknown): void => {
      if (typeof x === "string") {
        if (cyr.test(x.replace(/Әже|Қалайсыз/g, ""))) bad("Cyrillic outside ru || kk", x);
      } else if (x && typeof x === "object") {
        const o = x as Record<string, unknown>;
        if ("ru" in o) {
          if (!o.kk || o.ru === o.kk || String(o.ru + "" + o.kk).includes("||")) bad("ru || kk", String(o.ru));
          if (/[әғқңөұүһі]/i.test(String(o.ru).replace(/Әже|Қалайсыз/g, ""))) bad("Kazakh letters in Russian", String(o.ru));
          if (/[а-яё]{4}/i.test(String(o.kk)) && /(^|[^а-яёәғқңөұүһі])(это|для|как|вы|что|нужно|нужна|нужен|слово|после)([^а-яёәғқңөұүһі]|$)/i.test(String(o.kk))) bad("Russian in Kazakh", String(o.kk));
        } else Object.values(o).forEach(walk);
      }
    };
    walk(p);
  }

  for (const t of [...understand, ...choose]) {
    if (t.options.filter((o) => o.ok).length !== 1) bad("needs exactly one right option", String(t.ask));
    if (t.options.length < 2 || new Set(t.options.map((o) => o.text)).size !== t.options.length) bad("options", String(t.ask));
  }
  for (const t of choose) if (t.gap?.split("___").length !== 2) bad("needs one ___", String(t.ask));
  for (const t of build) {
    const raw = (s: string) => s.toLowerCase().replace(/[.,!?;:]/g, "").split(/\s+/);
    const have = t.tiles.flatMap(raw);
    for (const a of [t.answer, ...(t.also ?? [])]) {
      if (checkBuild(t, a).kind !== "ok") bad("answer not accepted", a);
      // Every other order must be possible with these tiles.
      const left = [...have];
      if (raw(a).some((w) => left.splice(left.indexOf(w), left.includes(w) ? 1 : 0).length === 0)) bad("tiles can't make", a);
    }
    if (t.tiles.length < 4) bad("too few tiles", t.answer);
    if (checkBuild(t, t.tiles.join(" ")).kind === "ok") bad("tiles are already in order", t.answer);
  }
  for (const t of fix) {
    for (const a of t.accept) {
      if (checkFix(t, a).kind !== "ok") bad("accepted answer not accepted", a);
      if (new RegExp(t.still).test(norm(a))) bad("`still` matches a right answer", a);
    }
    if (!new RegExp(t.still).test(norm(t.wrong))) bad("`still` misses the mistake", t.wrong);
    if (checkFix(t, t.wrong).kind !== "mistake") bad("the wrong sentence is not a mistake", t.wrong);
  }
  for (const t of talk) {
    const r = checkTalk(t, t.model, false);
    if (r.kind !== "ok") bad(`model answer gives «${r.kind}»${"why" in r ? ` (${JSON.stringify(r.why)})` : ""}`, t.model);
    if (t.target && !t.nudge) bad("target without a nudge", t.question);
  }
  return out;
}

/** Every correct sentence we have (phrases, right answers, model answers) against every lesson's mistake rules. */
export function falseAlarms(all: LessonPracticeContent[]): string[] {
  const good = all.flatMap((p) => [
    ...p.phrases.map((x) => x.en),
    ...p.steps.choose.map((t) => {
      const right = String(t.options.find((o) => o.ok)!.text);
      return t.gap!.replace(right.startsWith("'") ? / ?___/ : "___", right);
    }),
    ...p.steps.build.map((t) => t.answer),
    ...p.steps.fix.flatMap((t) => t.accept),
    ...p.steps.talk.map((t) => t.model),
  ]);
  return all.flatMap((p) =>
    p.steps.talk.flatMap((t) =>
      (t.rules ?? []).flatMap((r) => good.filter((g) => new RegExp(r.find, "i").test(g)).map((g) => `${p.lessonId}: rule ${r.find} hits «${g}»`)),
    ),
  );
}
