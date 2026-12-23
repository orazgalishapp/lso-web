import type { BuildTask, FixTask, L1, Msg, TalkTask } from "../../content/practice/types";

/**
 * Checks answers by rules, without AI. It never calls an answer wrong unless it knows the mistake: when it is not sure,
 * the student sees a model answer to compare with.
 */
export type Verdict =
  | { kind: "ok"; why?: L1 }
  /** A known mistake: `right` is the student's sentence corrected (or the expected answer). */
  | { kind: "mistake"; right?: string; why: L1 | Msg; tag: string }
  /** Not finished yet (too short, not English, far from the task). Not a mistake. */
  | { kind: "retry"; why: L1 | Msg }
  /** Can't judge: show the model answer and go on. */
  | { kind: "compare"; why: Msg };

export function norm(s: string) {
  return s
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/\b(?:can't|cannot)\b/g, "can not")
    .replace(/\bwon't\b/g, "will not")
    .replace(/n't\b/g, " not")
    .replace(/\b(did|was|were|do|does|is|are|have|has|had|could|would)nt\b/g, "$1 not")
    .replace(/\bi'm\b/g, "i am")
    // «it's» = it is, but not in «it's been»
    .replace(/\b(it|that|there|what|who|where|he|she)'s\b(?! (?:been|got|had|just|already|never|always)\b)/g, "$1 is")
    .replace(/'(re)\b/g, " are")
    .replace(/'(ve)\b/g, " have")
    .replace(/'(ll)\b/g, " will")
    // «I'd expected» = I had expected
    .replace(/\b(i|you|he|she|we|they)'d\b/g, "$1 had")
    .replace(/[.,!?;:"«»()—–-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function checkBuild(task: BuildTask, built: string): Verdict {
  const ok = [task.answer, ...(task.also ?? [])].some((a) => norm(a) === norm(built));
  return ok ? { kind: "ok" } : { kind: "mistake", right: task.answer, why: task.hint, tag: task.tag };
}

export function checkFix(task: FixTask, answer: string): Verdict {
  const full = norm(answer);
  const a = full.replace(/^(to be honest|well|no|honestly) /, "");
  if (task.accept.some((x) => norm(x) === a || norm(x) === full)) return { kind: "ok", why: task.why };
  if (a === norm(task.wrong) || new RegExp(task.still).test(a)) return { kind: "mistake", right: task.accept[0], why: task.hint, tag: task.tag };
  // The mistake is gone and most words are the expected ones: probably fine, but we can't be sure.
  const words = new Set(a.split(" "));
  const close = task.accept.some((x) => {
    const w = norm(x).split(" ");
    return w.filter((y) => words.has(y)).length / Math.max(w.length, words.size) >= 0.7;
  });
  return close ? { kind: "compare", why: UNSURE } : { kind: "retry", why: task.hint };
}

const UNSURE: Msg = {
  ru: "Не уверена, что смогу проверить этот вариант. Сравните с образцом.",
  kk: "Бұл нұсқаны тексере алатыныма сенімді емеспін. Үлгімен салыстырыңыз.",
  en: "I'm not sure I can check this version. Compare it with the model answer.",
};

/** base → [past, -ing]. Only verbs people use about free time and work; anything else is left alone. */
const VERBS: Record<string, [string, string]> = {
  be: ["was", "being"], buy: ["bought", "buying"], camp: ["camped", "camping"], climb: ["climbed", "climbing"], come: ["came", "coming"],
  cook: ["cooked", "cooking"], dance: ["danced", "dancing"], do: ["did", "doing"], drink: ["drank", "drinking"], drive: ["drove", "driving"],
  eat: ["ate", "eating"], fish: ["fished", "fishing"], fly: ["flew", "flying"], get: ["got", "getting"], go: ["went", "going"],
  have: ["had", "having"], help: ["helped", "helping"], hike: ["hiked", "hiking"], hire: ["hired", "hiring"], learn: ["learned", "learning"],
  listen: ["listened", "listening"], make: ["made", "making"], meet: ["met", "meeting"], play: ["played", "playing"], relax: ["relaxed", "relaxing"],
  rent: ["rented", "renting"], ride: ["rode", "riding"], run: ["ran", "running"], see: ["saw", "seeing"], sleep: ["slept", "sleeping"],
  spend: ["spent", "spending"], stay: ["stayed", "staying"], study: ["studied", "studying"], swim: ["swam", "swimming"], take: ["took", "taking"],
  travel: ["travelled", "travelling"], visit: ["visited", "visiting"], walk: ["walked", "walking"], watch: ["watched", "watching"], work: ["worked", "working"],
};
const PAST = Object.fromEntries(Object.entries(VERBS).map(([b, [p]]) => [p, b]));
const pasts = Object.keys(PAST).join("|");
const NOUNISH = new Set(["work", "travel", "dance", "fish", "drink", "camp", "help", "walk", "play", "visit", "being"]);

type Found = { right: string; why: Msg; tag: string };

const PARTICIPLE: Record<string, string> = {
  go: "gone", went: "gone", come: "come", came: "come", do: "done", did: "done", see: "seen", saw: "seen", take: "taken", took: "taken", write: "written", wrote: "written",
  eat: "eaten", ate: "eaten", cut: "cut", buy: "bought", tell: "told", meet: "met", learn: "learned", study: "studied", get: "got",
  give: "given", gave: "given", make: "made", made: "made", show: "shown", know: "known", knew: "known", begin: "begun", began: "begun", choose: "chosen", chose: "chosen",
  break: "broken", broke: "broken", lose: "lost", send: "sent", find: "found",
};
const FORMS: Record<string, (w: string) => string> = {
  ing: (w) => (/^(get|swim|run|sit|stop|cut|put|plan|shop|win|hit|let|quit|drop|chat|forget|begin|admit|travel)$/.test(w) ? w + w.at(-1) : /ie$/.test(w) ? w.slice(0, -2) + "y" : /[^e]e$/.test(w) && w !== "be" ? w.slice(0, -1) : w) + "ing",
  pp: (w) => PARTICIPLE[w] ?? (/(ed|ought|old|one)$/.test(w) ? w : /e$/.test(w) ? w + "d" : w + "ed"),
  s: (w) => (w === "have" ? "has" : /(s|sh|ch|x|o)$/.test(w) ? w + "es" : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + "ies" : w + "s"),
};
/** Applies a lesson's rule. «{$1:ing}» in `fix` makes a form of the word: ing, pp (gone, seen) or s. */
export function applyRule(s: string, re: RegExp, fix: string) {
  const right = s.replace(re, fix).replace(/\{(\w+):(ing|pp|s)\}/g, (_, w: string, f: string) => FORMS[f]!(w.toLowerCase()));
  return /^[A-Z]/.test(s) ? right.replace(/(^|[a-z]{3}[.!?] )([a-z])/g, (_, a: string, b: string) => a + b.toUpperCase()) : right;
}
const sub = (s: string, re: RegExp, to: (...m: string[]) => string): string | null => (re.test(s) ? s.replace(re, (...m) => to(...(m as string[]))) : null);

/** Mistakes that are wrong in any lesson. */
function commonMistake(s: string): Found | null {
  let r = sub(s, new RegExp(`\\b(did(?:n['’]?t| not)) (${pasts})\\b`, "i"), (_, d, v) => `${d} ${PAST[v.toLowerCase()]}`);
  if (r) return { right: r, tag: "tenses", why: { ru: "После didn't глагол в начальной форме: прошедшее время уже есть в did.", kk: "didn't сөзінен кейін етістік бастапқы түрде: өткен шақ did сөзінде тұр.", en: "After didn't, use the base form of the verb: did already shows the past." } };
  r = sub(s, /\b((?:did|do|does|was|were|have|had|could)(?:n['’]?t| not)\b(?: (?!and\b|but\b|because\b|so\b|or\b)[a-z']+){0,4}? )(nothing|nobody|nowhere)\b/i, (_, head, n) => head + { nothing: "anything", nobody: "anybody", nowhere: "anywhere" }[n.toLowerCase()]);
  if (r) return { right: r, tag: "negation", why: { ru: "В английском только одно отрицание: didn't … anything.", kk: "Ағылшын тілінде тек бір болымсыздық: didn't … anything.", en: "English uses only one negative: didn't … anything." } };
  r = sub(s, /\b(took|take) ((?:a|an|the|some|two|three)? ?[a-z]+) (?:in|on|for) rent\b/i, (_, v, thing) => `${/took/i.test(v) ? "hired" : "hire"} ${thing}`);
  if (r) return { right: r, tag: "vocabulary", why: { ru: "Взять напрокат = hire или rent.", kk: "Жалға алу = hire немесе rent.", en: "When you pay to use something for a short time, you hire or rent it." } };
  r = sub(s, /\bhighlight((?: of [a-z]+(?: [a-z]+)?)?) (was|is) (?:to )?([a-z]+)\b(?! of)/i, (m, of, be, v) => {
    const low = v.toLowerCase();
    const base = VERBS[low] ? low : PAST[low];
    if (!base || base === "be" || (NOUNISH.has(base) && low === base && !/ to /i.test(m))) return m;
    return `highlight${of} ${be} ${VERBS[base][1]}`;
  });
  // «was to swim» is correct English, so only the bare or past form counts as a mistake.
  if (r && r !== s && !/\bhighlight[^.!?]*? (was|is) to /i.test(s)) return { right: r, tag: "verb_form", why: { ru: "После was нужна форма -ing.", kk: "was сөзінен кейін -ing формасы керек.", en: "After was, use the -ing form here." } };
  r = sub(s, /\b(we|they) was\b/i, (_, w) => `${w} were`);
  if (r) return { right: r, tag: "to_be", why: { ru: "С we и they — were, а не was.", kk: "we, they сөздерімен — was емес, were.", en: "Use were, not was, with we and they." } };
  r = sub(s, /(?<!\b(?:and|if|wish|supposing|though) )\bi were\b/i, () => "I was");
  if (r) return { right: r, tag: "to_be", why: { ru: "С I — was, а не were.", kk: "I сөзімен — were емес, was.", en: "Use was, not were, with I." } };
  r = sub(s, /\bmore (better|worse|hotter|cheaper|bigger|easier)\b/i, (_, w) => w);
  if (r) return { right: r, tag: "word_order", why: { ru: "Слово уже в сравнительной форме, more лишнее.", kk: "Сөз салыстырмалы түрде тұр, more артық.", en: "The word is already comparative, so you don't need more." } };
  return null;
}

/** Everyday words: an answer in English has several of them, «asdf qwer» has none. */
const COMMON = new Set(
  "i we you he she it they me my our his her their us a an the and but because so or not no yes to in on at of for with from by about over was were is are am be been do did does have had has go went get got there this that some any all very really much many as than when then also just honest highlight summer can could will would should like likes live lives work works what where when who how please thank thanks hello hi nice love now here these those always usually often sometimes never".split(" "),
);

export function checkTalk(task: TalkTask, answer: string, nudged: boolean): Verdict {
  if (/[а-яёәғқңөұүһі]/i.test(answer)) return { kind: "retry", why: { ru: "Напишите по-английски. Простыми словами — уже хорошо.", kk: "Ағылшынша жазыңыз. Қарапайым сөздермен де жарайды.", en: "Please write in English. Simple words are fine." } };
  const s = answer.replace(/[’‘`´]/g, "'").replace(/\s+/g, " ").trim();
  const n = norm(s);
  const words = n.split(" ").filter(Boolean);
  if (norm(task.question) === n) return { kind: "retry", why: { ru: "Это мой вопрос. А что ответите вы?", kk: "Бұл менің сұрағым. Ал сіз не дейсіз?", en: "That's my question. What's your answer?" } };
  if (new Set(words).size < task.minWords) return { kind: "retry", why: { ru: "Расскажите чуть подробнее: где, с кем, когда?", kk: "Сәл толығырақ айтыңыз: қайда, кіммен, қашан?", en: "Tell me a little more. One more detail is enough." } };
  if (words.filter((w) => COMMON.has(w)).length < Math.max(2, Math.floor(words.length * 0.2)))
    return { kind: "retry", why: { ru: "Не получается понять предложение. Напишите полным предложением, например с I или We.", kk: "Сөйлемді түсіну қиын. Толық сөйлем жазыңыз, мысалы I немесе We сөзімен.", en: "I can't understand this sentence. Write a full sentence, for example with I or We." } };
  for (const r of task.rules ?? []) {
    const re = new RegExp(r.find, "i");
    if (!re.test(s)) continue;
    // «…» in the correction: we know the rule but can't write the sentence for the student.
    if (r.fix.includes("…")) return { kind: "retry", why: r.why };
    return { kind: "mistake", right: applyRule(s, re, r.fix), why: r.why, tag: r.tag };
  }
  // Every known mistake is corrected at once; the explanation is about the first one.
  const first = commonMistake(s);
  if (first) {
    let right = first.right;
    for (let i = 0; i < 5; i++) {
      const more = commonMistake(right);
      if (!more || more.right === right) break;
      right = more.right;
    }
    return { kind: "mistake", right, why: first.why, tag: first.tag };
  }
  if (task.target && !new RegExp(task.target, "i").test(n)) {
    if (!nudged && task.nudge) return { kind: "retry", why: task.nudge };
    return { kind: "compare", why: UNSURE };
  }
  return { kind: "ok" };
}
