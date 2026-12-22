import type { ChecklistItem, Lesson } from "@/lib/lessons";

/**
 * Rule-based answer checking for the lesson board.
 * This stands in for the AI teacher until the real model is connected: it only accepts answers that follow
 * the lesson phrase, and explains the typical mistakes of Russian and Kazakh speakers.
 */

export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

/** "I am [name]" → I am <dashed box "name"> */
export const slotHtml = (c: string) => esc(c).replace(/\[([^\]]+)\]/g, (_, k) => `<span class="slot">${k}</span>`);
export const sayChunk = (c: string) => c.replace(/\[[^\]]+\]/g, "…");

const SAMPLE: Record<string, string> = { name: "Asel", country: "Kazakhstan", age: "25", profession: "teacher", city: "Almaty" };

/** The lesson phrase with example data filled in — offered as a hint chip. */
export function fillSample(c: string) {
  return c.replace(/\[([^\]]+)\]/g, (_, raw: string) => {
    const k = raw.toLowerCase();
    if (k === "place") return /in a \[/i.test(c) ? "bank" : "Halyk Bank";
    return SAMPLE[k] ?? "Almaty";
  });
}

/** Lower-case, drop punctuation, expand contractions (I'm = I am, what's = what is …). */
export function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\bi'm\b/g, "i am")
    .replace(/\b(what|it|he|she|that|where|who|how)'s\b/g, "$1 is")
    .replace(/\b(you|we|they)'re\b/g, "$1 are")
    .replace(/\bdon't\b/g, "do not")
    .replace(/\b(is|are)n't\b/g, "$1 not")
    .replace(/[.,!?;:"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function chunkRe(c: string) {
  let i = 0;
  const t = norm(c.replace(/\[[^\]]+\]/g, () => ` zzslot${i++} `));
  const src = t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/zzslot\d+/g, "(.+?)");
  return new RegExp(`^${src}$`);
}

/** A typical wrong version of the sample — the second hint chip, so students can see a correction. */
export function makeWrong(s: string): string | null {
  const q = /^(am|is|are) (\w+)/i; // Are you from…? → You are from…?
  if (q.test(s)) return s.replace(q, (_, b: string, w: string) => `${cap(w)} ${b.toLowerCase()}`);
  for (const r of [/\bdo (?=you\b)/i, /\b(am|is|are) /i, /\ba /i, /\b(in|at) /i]) {
    if (r.test(s)) return s.replace(r, "");
  }
  return null;
}

const words = (c: string) => norm(c.replace(/\[[^\]]+\]/g, " ")).split(" ").filter(Boolean);

/** Warning shown on the practice frame before the student answers. */
export function trapHint(c: string, en = false) {
  const w = words(c);
  if (en) {
    if (w.includes("do") && ["what", "where", "how"].includes(w[0])) return "The question needs <b>do</b>.";
    if (w.some((x) => ["am", "is", "are"].includes(x))) return "Don't leave out <b>am / is / are</b>.";
    if (w.includes("a")) return "Don't forget the article <b>a</b>.";
    if (w.includes("in") || w.includes("at")) return "Watch the preposition: <b>in / at</b>.";
    return "Watch the word order.";
  }
  if (w.includes("do") && ["what", "where", "how"].includes(w[0])) return "В вопросе нужен <b>do</b> — в русском его нет.";
  if (w.some((x) => ["am", "is", "are"].includes(x))) return "Не пропускайте <b>am / is / are</b> — в русском и казахском их нет.";
  if (w.includes("what") && w.includes("name")) return "Имя спрашивают с <b>What</b>, а не Who.";
  if (w.includes("a")) return "Не забудьте артикль <b>a</b>.";
  if (w.includes("in") || w.includes("at")) return "Нужен предлог <b>in / at</b> — в казахском это окончание.";
  return "Следите за порядком слов.";
}

/** The same checks for the levels taught in English only. */
function diagnoseEn(answer: string, c: string): { text: string; say: string } {
  const aw = norm(answer).split(" ");
  const tw = words(c);
  const has = (w: string) => aw.includes(w);
  const cnt = (arr: string[], w: string) => arr.filter((x) => x === w).length;
  const be = tw.find((w) => ["am", "is", "are"].includes(w));
  if (be && !has("am") && !has("is") && !has("are")) return { text: `The verb <b>${be}</b> is missing.`, say: `Almost! Don't leave out ${be}. Try again.` };
  if (cnt(tw, "do") > cnt(aw, "do") + cnt(aw, "does")) return { text: "This phrase needs <b>do</b>.", say: "Almost! You need do here." };
  if (tw.includes("a") && !has("a") && !has("an")) return { text: "The article <b>a</b> is missing.", say: "Almost! Don't forget the article a." };
  const prep = ["in", "at", "from"].find((p) => tw.includes(p) && !has(p));
  if (prep) return { text: `The preposition <b>${prep}</b> is missing.`, say: `Almost! You need the preposition ${prep}.` };
  if (tw.every(has)) return { text: "The words are right, but the order is different. Compare with the model.", say: "The words are right. Change the order." };
  return { text: "Compare with the model and try again.", say: "Follow the model. One more time?" };
}

function diagnose(answer: string, c: string): { text: string; say: string } {
  const aw = norm(answer).split(" ");
  const tw = words(c);
  const has = (w: string) => aw.includes(w);
  const cnt = (arr: string[], w: string) => arr.filter((x) => x === w).length;
  const be = tw.find((w) => ["am", "is", "are"].includes(w));
  if (be && !has("am") && !has("is") && !has("are"))
    return {
      text: `Пропал глагол <b>${be}</b>. В русском «я Асель», «я из Казахстана» — без глагола, а в английском ${be} обязателен.`,
      say: `Почти! Не пропускайте ${be}. Попробуйте ещё раз.`,
    };
  if (cnt(tw, "do") > cnt(aw, "do") + cnt(aw, "does"))
    return {
      text: "В вопросе нужен вспомогательный <b>do</b>: What do you do? Where do you live? В русском такого слова нет.",
      say: "Почти! В вопросе нужен do.",
    };
  if (tw.includes("what") && has("who") && !has("what"))
    return { text: "Для имени и вещей спрашивают <b>What</b>, не Who. «Атың кім?» — калька.", say: "Близко! Здесь нужно What, а не Who." };
  if (tw.includes("a") && !has("a") && !has("an"))
    return { text: "Перед профессией и местом нужен артикль <b>a</b>: I am a teacher.", say: "Почти! Не забудьте артикль a." };
  const prep = ["in", "at", "from"].find((p) => tw.includes(p) && !has(p));
  if (prep)
    return {
      text: `Нужен предлог <b>${prep}</b>. В казахском это окончание (-те, -да, -дан), в английском — отдельное слово.`,
      say: `Почти! Нужен предлог ${prep}.`,
    };
  if (tw.every(has)) return { text: "Слова верные, но порядок другой. Сравните с образцом.", say: "Слова правильные — поменяйте порядок." };
  return { text: "Сравните с образцом и попробуйте ещё раз.", say: "Давайте по образцу. Ещё раз?" };
}

const PRAISE = ["Отлично!", "Верно!", "Супер, именно так!", "Прекрасно!"];
const PRAISE_EN = ["Excellent!", "Correct!", "Great, that's right!", "Well done!"];

export type CheckResult =
  | { ok: true; say: string; name?: string }
  | { ok: false; html: string; say: string };

export function check(answer: string, item: ChecklistItem, en = false): CheckResult {
  const c = item.chunk_en;
  const m = norm(answer).match(chunkRe(c));
  if (m) {
    const name = /\[name\]/i.test(c) && m[1] ? cap(m[1].split(" ")[0]) : undefined;
    return { ok: true, say: (en ? PRAISE_EN : PRAISE)[Math.floor(Math.random() * PRAISE.length)], name };
  }
  const d = (en ? diagnoseEn : diagnose)(answer, c);
  return { ok: false, html: `<s>${esc(answer)}</s> → ${slotHtml(c)}<span class="small">${d.text}</span>`, say: d.say };
}

/** Up to 3 phrases to practise — the ones where RU/KZ speakers usually make mistakes come first. */
export function pickPractice(lesson: Lesson): ChecklistItem[] {
  const multi = lesson.checklist.filter((c) => c.chunk_en.trim().split(/\s+/).length >= 2);
  const traps = multi.filter((c) => c.l1_interference);
  return (traps.length >= 3 ? traps : [...traps, ...multi.filter((c) => !c.l1_interference)]).slice(0, 3);
}
