import type { ClubTopic, Line } from "@/lib/club";

/**
 * Demo «brain» of the speaking club: finds typical mistakes of Russian and Kazakh speakers
 * and builds Асель's next reply from the topic. Rule-based until the AI model is connected —
 * then `reply()` is replaced by a call to the backend, the screen stays the same.
 */

export type Strictness = "soft" | "balanced" | "strict";
export type Mode = "discuss" | "debate";
export type Why = { ru: string; kk: string };
export type Fix = { wrong: string; right: string; why: Why };
export type Check = { fixed: string; fixes: Fix[] };

type Rule = { re: RegExp; to: (m: string, ...g: string[]) => string; why: Why; style?: boolean };

const be = (s: string) => (/^i$/i.test(s) ? "am" : /^(you|we|they)$/i.test(s) ? "are" : "is");
const article = (w: string) => (/^[aeiou]/i.test(w) ? "an" : "a");
const third: Record<string, string> = { have: "has", do: "does", go: "goes", study: "studies" };


const RULES: Rule[] = [
  {
    re: /\b(I|you|we|they|he|she)\s+(busy|tired|happy|ready|from|sure|hungry|fine|late|afraid|right|wrong|married|interested|sad|sick|free|at home|at work)\b/gi,
    to: (_, s, w) => `${s} ${be(s)} ${w}`,
    why: {
      ru: "В русском «я занят» говорят без связки, а в английском нужен глагол am / is / are.",
      kk: "Қазақшада «бос емеспін» деп байланыс сөзсіз айтамыз, ал ағылшынша am / is / are етістігі керек.",
    },
  },
  {
    re: /\b(I am|I'm|we are|they are|you are|he is|she is)\s+(agree|disagree)\b/gi,
    to: (_, s, v) => `${s.split(/\s|'/)[0]} ${/^(he|she)/i.test(s) ? `${v}s` : v}`,
    why: {
      ru: "agree — это глагол («соглашаться»), am / is / are перед ним не нужны: I agree.",
      kk: "agree — етістік («келісу»), оның алдында am / is / are керек емес: I agree.",
    },
  },
  {
    re: /\bvery (like|love|want|enjoy)\b/gi,
    to: (_, v) => `really ${v}`,
    why: {
      ru: "«Очень нравится» — really like: very с глаголами не используют.",
      kk: "«Өте ұнайды» — really like: very етістікпен қолданылмайды.",
    },
  },
  {
    re: /(?<!\b(?:does|did|will|can|should|must|would|could|to|doesn't|didn't|can't|won't)\s)\b(he|she|my (?:mother|father|brother|sister|friend|husband|wife|son|daughter|boss))\s+((?:really|often|usually|always|never|also|sometimes)\s+)?(work|live|like|go|want|think|have|do|play|study|know|need)\b/gi,
    to: (_, s, adv, v) => `${s} ${adv ?? ""}${third[v.toLowerCase()] ?? `${v}s`}`,
    why: {
      ru: "После he / she / it к глаголу добавляется -s: she works, he has.",
      kk: "he / she / it-тен кейін етістікке -s жалғанады: she works, he has.",
    },
  },
  {
    re: /\b(I am|I'm|he is|she is|he's|she's)\s+(teacher|doctor|student|manager|engineer|accountant|lawyer|programmer|designer|driver|nurse|economist|seller)\b/gi,
    to: (_, s, w) => `${s} ${article(w)} ${w}`,
    why: {
      ru: "Перед профессией нужен a / an: I am a teacher, I am an engineer.",
      kk: "Мамандықтың алдында a / an керек: I am a teacher, I am an engineer.",
    },
  },
  {
    re: /(?<!\b(?:a|an|the|my|our|your|his|her|their|this|that)\s)\b(in|at|for)\s+(bank|office|company|hospital|shop|factory|cafe|café|restaurant)\b/gi,
    to: (_, p, w) => `${p} ${article(w)} ${w}`,
    why: {
      ru: "Перед местом в единственном числе нужен артикль: in a bank, in an office. В русском и казахском артиклей нет.",
      kk: "Жекеше түрдегі орынның алдында артикль керек: in a bank, in an office. Қазақ және орыс тілінде артикль жоқ.",
    },
  },
  {
    re: /\bmore (better|worse|bigger|smaller|easier|cheaper|faster|older|younger)\b/gi,
    to: (_, w) => w,
    why: { ru: "better — уже сравнительная степень, more не нужно.", kk: "better — салыстырмалы шырай, more керек емес." },
  },
  {
    re: /\bdiscuss about\b/gi,
    to: () => "discuss",
    why: { ru: "discuss без about: discuss the topic («обсуждать тему»).", kk: "discuss-тан кейін about қойылмайды: discuss the topic." },
  },
  {
    re: /\bexplain me\b/gi,
    to: () => "explain to me",
    why: { ru: "Правильно explain to me — с to.", kk: "Дұрысы explain to me — to арқылы." },
  },
  {
    re: /\b(depends?|depending) of\b/gi,
    to: (_, w) => `${w} on`,
    why: { ru: "depend on, а не of (по-русски «зависит от», но предлог другой).", kk: "depend on деп айтылады, of емес." },
  },
  {
    re: /\bpeople is\b/gi,
    to: () => "people are",
    why: { ru: "people — множественное число: people are.", kk: "people — көпше түр: people are." },
  },
  {
    re: /\bwho is your (job|profession|name)\b/gi,
    to: (_, w) => `what is your ${w}`,
    why: { ru: "О работе и имени спрашивают What, а не Who.", kk: "Жұмыс пен атты What арқылы сұрайды, Who емес." },
  },
  {
    re: /\bmany (money|time|information|work|water|advice)\b/gi,
    to: (_, w) => `much ${w}`,
    why: {
      ru: "money, time, information — неисчисляемые: much, а не many.",
      kk: "money, time, information — саналмайтын: many емес, much.",
    },
  },
  {
    re: /\b(I am|I'm|we are|they are|you are|he is|she is)\s+interesting in\b/gi,
    to: (_, s) => `${s} interested in`,
    why: {
      ru: "interested — «мне интересно», а interesting — «я интересный».",
      kk: "interested — «маған қызық», ал interesting — «мен қызықпын».",
    },
  },
  {
    re: /\bmake (homework|sport|sports|exercises)\b/gi,
    to: (_, w) => `do ${w}`,
    why: { ru: "Домашнее задание и спорт — с глаголом do: do homework, do sport.", kk: "Үй тапсырмасы мен спорт do етістігімен: do homework, do sport." },
  },
  {
    re: /(^|[.!?]\s*)(what|where|why|how|when)\s+(you|they|we)\s+(think|like|do|want|live|work|go)\b/gi,
    to: (_, pre, q, s, v) => `${pre}${q} do ${s} ${v}`,
    why: { ru: "В вопросе нужен do: What do you think?", kk: "Сұрақта do керек: What do you think?" },
  },
  {
    re: /\bI have (\d+) years\b/gi,
    to: (_, n) => `I am ${n} years old`,
    why: { ru: "Возраст говорят через am: I am 30 years old.", kk: "Жас am арқылы айтылады: I am 30 years old." },
  },
  {
    re: /(^|\s)i(?=\s|'|$|[.,!?])/g,
    to: (_, pre) => `${pre}I`,
    why: { ru: "I («я») всегда пишется с большой буквы.", kk: "I («мен») әрқашан бас әріппен жазылады." },
    style: true,
  },
];

/** Find mistakes and build the corrected sentence. Soft: only the first mistake, no style notes. */
export function checkText(text: string, strict: Strictness): Check {
  let fixed = text;
  const fixes: Fix[] = [];
  for (const r of RULES) {
    if (r.style && strict !== "strict") continue;
    fixed = fixed.replace(r.re, (m, ...g) => {
      const right = r.to(m, ...(g.slice(0, -2) as string[]));
      if (right !== m) fixes.push({ wrong: m.trim(), right: right.trim(), why: r.why });
      return right;
    });
  }
  if (strict === "soft" && fixes.length > 1) {
    // Keep only the first fix — re-apply it alone so the sentence matches the card.
    const one = fixes[0];
    return { fixed: text.replace(one.wrong, one.right), fixes: [one] };
  }
  return { fixed, fixes };
}

/* ---------------- Асель's replies ---------------- */

export type EngineState = {
  qi: number;
  ai: number;
  follow: number;
  args: number;
  turns: number;
  closed: boolean;
  /** The question on the table when it is not `topic.questions[qi]` (a follow-up). */
  asked?: Line;
  /** «I don't understand» in a row. */
  lost?: number;
  /** The partner has already given their opinion. */
  told?: boolean;
};
export const initialState: EngineState = { qi: 0, ai: 0, follow: 0, args: 0, turns: 0, closed: false };

const L = (en: string, ru: string, kk: string): Line => ({ en, ru, kk });

const REACT = {
  reason: [
    L("Nice — you gave a reason!", "Отлично — вы объяснили почему!", "Керемет — себебін айттыңыз!"),
    L("Good, I like your “because”.", "Хорошо, мне нравится ваше «because».", "Жақсы, «because» сөзіңіз ұнады."),
  ],
  example: [L("Great example!", "Отличный пример!", "Тамаша мысал!")],
  long: [
    L("Wow, that's a full answer!", "Ого, это полный ответ!", "Мына толық жауап екен!"),
    L("You speak really well about this.", "Вы очень хорошо об этом говорите.", "Бұл туралы өте жақсы айтасыз."),
  ],
  plain: [
    L("I see.", "Понятно.", "Түсінікті."),
    L("Interesting!", "Интересно!", "Қызық екен!"),
    L("Thanks for sharing.", "Спасибо, что рассказали.", "Бөліскеніңізге рахмет."),
    L("Okay, got it.", "Хорошо, ясно.", "Жақсы, түсіндім."),
  ],
  debate: [
    L("Good point!", "Хороший аргумент!", "Жақсы дәлел!"),
    L("Hmm, I see your point, but listen:", "Хм, понимаю вас, но послушайте:", "Хм, ойыңызды түсінемін, бірақ тыңдаңыз:"),
    L("That's true, but on the other hand:", "Это правда, но с другой стороны:", "Бұл рас, бірақ екінші жағынан:"),
  ],
};

const FOLLOW = [
  L("Why do you think so?", "Почему вы так думаете?", "Неге олай ойлайсыз?"),
  L("Can you give an example from your life?", "Можете привести пример из своей жизни?", "Өміріңізден мысал келтіре аласыз ба?"),
  L("How do people in Kazakhstan feel about this?", "Как к этому относятся в Казахстане?", "Қазақстанда бұған қалай қарайды?"),
  L("What would you change?", "Что бы вы изменили?", "Сіз не өзгертер едіңіз?"),
];

const pick = <T,>(a: T[], n: number) => a[n % a.length];
const words = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
const isCyrillic = (s: string) => {
  const letters = s.match(/\p{L}/gu) ?? [];
  const cyr = s.match(/[Ѐ-ӿ]/g) ?? [];
  return letters.length > 0 && cyr.length / letters.length > 0.4;
};

/* What did the student say: an answer, «I don't understand», a question, or another topic? Speech has no question marks. */

const LOST =
  /\b(?:(?:do not|don'?t|did not|didn'?t|can not|cannot|can'?t) (?:really |quite )?(?:understand|get|follow|catch)(?: (?:you|it|this|that|a word|anything|(?:the|your|this|that) question|what you.*))?(?: (?:sorry|please|at all|again))*|what (?:do|did) you (?:mean|say)(?: by.*)?|what are you talking about|what(?:'s| is| was) (?:the|your) question|(?:can|could|would) you (?:please )?(?:repeat|say|explain|rephrase|help).*|(?:repeat|explain|say)(?: (?:it|that|this|the question|your question))?(?: (?:again|please|once more))*|say (?:it|that) again|i(?:'m| am) (?:lost|confused)|no idea what you.*|what was that)[\s.?!]*$|^(?:sorry|pardon|excuse me|what|huh|again|come again|one more time)(?: (?:what|sorry|again|please))*[\s.?!]*$|не понима|не понял|непонятно|повтори|что (?:вы|ты) имее|түсінбе|түсініксіз|қайтала/i;
const WORD = /\bwhat (?:does|is|do)(?: the word| you mean by)? ["“]?([a-z][a-z' -]*?)["”]?(?: mean)?[\s.?!]*$/i;
const ASK_ME = /\b(?:(?:what|how) about you(?:rself)?|and you|(?:what(?:'s| is)) your (?:opinion|answer|favou?rite.*)|(?:what|how|why) do you (?:think|feel|prefer|like).*|(?:do|are|would) you (?:agree|like|prefer|think).*|your opinion)[\s.?!]*$/i;
const QUESTION = /^(?:(?:and|so|but|ok|okay|well|yes|no|sorry|excuse me),? )*(?:(?:what|why|how|where|when|who|which)(?:'s| is| are| was| were| do| does| did| can| should| would| will| old| much| many| long)\b|(?:do|does|did|are|is|was|were|can|could|would|will|have|has) (?:you|he|she|it|we|they|there|i|the|your|this|that)\b)/i;
const OTHER = /\b(?:(?:talk|speak|chat) about|discuss|change (?:the |this |our )?(?:topic|subject|theme) to|(?:another|different|new) (?:topic|subject|theme)|change (?:the |this |our )?(?:topic|subject|theme))\b\s*(.*)$/i;
const WANTS = /\b(?:let'?s|let us|want|like to|can we|could we|may we|shall we|prefer to|better|rather|instead|change)\b/i;
/** Clearly another subject for these topics (the wide ones, like weekends or city life, accept almost anything). */
const FAR = /\b(?:sports?|football|soccer|basketball|volleyball|tennis|hockey|boxing|gym|workout|movies?|films?|cinema|cars?|weather|music|songs?|video games?|politics)\b/i;
const NARROW: Record<string, RegExp> = {
  food: /\b(?:food|dish|cook|eat|ate|meal|meat|drink|taste|tasty|restaurant|cafe|breakfast|lunch|dinner|snack|hungry|recipe|tea|coffee|beshbarmak|plov|soup|bread|cheese|fruit|vegetables?)/i,
  "remote-office": /\b(?:work|job|office|home|boss|colleague|team|company|remote|meeting|project)/i,
  "three-languages": /\b(?:language|english|kazakh|russian|speak|learn|school|word|child|kid)/i,
  "ai-work": /\b(?:ai|artificial|robot|work|job|computer|machine|technology|program|chat)/i,
};

const SMALL = new Set("about with that this them they what your have like more topic please some very other another different something else".split(" "));
const stems = (s: string) => (s.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !SMALL.has(w)).map((w) => w.slice(0, 5));

/** The student wants to talk about something else. `null` = no; `""` = yes, but the subject is not a known word. */
function otherTopic(topic: ClubTopic, text: string): string | null {
  const m = OTHER.exec(text);
  if (m && WANTS.test(text)) {
    const about = m[1].replace(/[.?!]+$/, "").replace(/\b(please|now|today|instead|with you)\b/gi, "").trim();
    const own = new Set(stems([topic.id, topic.title.en, ...topic.questions.map((q) => q.en), ...topic.words.map((w) => w.en)].join(" ")));
    if (/^(it|this|that|them)?$/i.test(about)) return /topic|subject|theme/i.test(m[0]) ? "" : null;
    return stems(about).some((w) => own.has(w)) || NARROW[topic.id]?.test(about) ? null : (FAR.exec(about)?.[0].toLowerCase() ?? "");
  }
  const far = NARROW[topic.id] && !NARROW[topic.id].test(text) && words(text) <= 12 ? FAR.exec(text) : null;
  return far ? far[0].toLowerCase() : null;
}

/** Who greets: Асель by default, or another AI character in the speaking club. */
export type Greeter = { en: string; ru: string; kk: string; from: string; teacher: boolean };

export function opening(topic: ClubTopic, mode: Mode, side: 0 | 1, who?: Greeter): Line[] {
  const hi =
    !who || who.teacher
      ? L(
          `Hi! I'm Assel, an AI teacher. Today's topic: “${topic.title.en}”.`,
          `Привет! Я Асель, ИИ-учитель. Тема сегодня: «${topic.title.ru}».`,
          `Сәлем! Мен Әсель, ЖИ-мұғаліммін. Бүгінгі тақырып: «${topic.title.kk}».`,
        )
      : L(
          `Hi! I'm ${who.en} from ${who.from} — an AI conversation partner. Today's topic: “${topic.title.en}”.`,
          `Привет! Я ${who.ru}, ИИ-собеседник. Тема сегодня: «${topic.title.ru}».`,
          `Сәлем! Мен ${who.kk}, ЖИ-әңгімелесушімін. Бүгінгі тақырып: «${topic.title.kk}».`,
        );
  if (mode === "debate" && topic.sides) {
    const me = topic.sides[side].label;
    const her = topic.sides[1 - side].label;
    return [
      hi,
      L(
        `You say: “${me.en}”. I'll defend the other side: “${her.en}”. Give me your first argument!`,
        `Вы за «${me.ru}». Я буду защищать другую сторону: «${her.ru}». Ваш первый аргумент!`,
        `Сіз «${me.kk}» жағындасыз. Мен қарсы жақты қорғаймын: «${her.kk}». Алғашқы дәлеліңізді айтыңыз!`,
      ),
    ];
  }
  return [hi, topic.questions[0]];
}

/** A new partner joins mid-conversation and picks up the current question. */
export function handover(topic: ClubTopic, mode: Mode, side: 0 | 1, s: EngineState, who: Greeter): Line[] {
  const hi = who.teacher
    ? L("Hi, it's Assel again! Let's go on.", "Привет, это снова Асель! Продолжим.", "Сәлем, бұл тағы Әсель! Жалғастырайық.")
    : L(
        `Hi! I'm ${who.en} from ${who.from}, an AI conversation partner. Let's go on!`,
        `Привет! Я ${who.ru}, ИИ-собеседник. Продолжим!`,
        `Сәлем! Мен ${who.kk}, ЖИ-әңгімелесушімін. Жалғастырайық!`,
      );
  if (mode === "debate" && topic.sides) {
    return [hi, L("Give me your next argument!", "Ваш следующий аргумент!", "Келесі дәлеліңізді айтыңыз!")];
  }
  return [hi, topic.questions[Math.min(s.qi, topic.questions.length - 1)]];
}

export type Reply = { lines: Line[]; state: EngineState; strongArg: boolean; showTr?: boolean };

/** Асель's answer to the student's message. */
export function reply(topic: ClubTopic, mode: Mode, side: 0 | 1, s: EngineState, text: string, contactsHidden: boolean): Reply {
  const n = words(text);
  const q = topic.questions[Math.min(s.qi, topic.questions.length - 1)];
  const debate = mode === "debate" && !!topic.sides;
  const out: Line[] = [];

  if (contactsHidden) {
    out.push(L(
      "Please don't share phone numbers or links here — let's keep it safe.",
      "Пожалуйста, не пишите здесь телефоны и ссылки — это для вашей безопасности.",
      "Мұнда телефон мен сілтеме жазбаңыз — бұл сіздің қауіпсіздігіңіз үшін.",
    ));
  }

  /** Say the question on the table again: nothing moves forward. */
  const arg = debate && s.ai > 0 ? topic.sides![1 - side].args[s.ai - 1] : null;
  const current: Line = s.asked ?? (debate ? (arg ?? L("What is your first argument?", "Какой ваш первый аргумент?", "Алғашқы дәлеліңіз қандай?")) : q);
  const starter = debate ? "I think … because …" : s.asked ? "I think …" : q.starter;
  const stay = (lines: Line[], extra: Partial<EngineState> = {}, showTr = false): Reply => ({
    lines: [...out, ...lines],
    state: { ...s, lost: 0, ...extra },
    strongArg: false,
    showTr,
  });

  // «What does … mean?»: a word of this topic, or of the question itself.
  const asked = WORD.exec(text)?.[1].trim().toLowerCase();
  const word = asked && topic.words.find((w) => w.en.toLowerCase().replace(/^to /, "") === asked.replace(/^(?:a|an|the|to) /, ""));
  if (word)
    return stay(
      [L(`Good question! See the word “${word.en}” in the translation.`, `Хороший вопрос! «${word.en}» — ${word.ru}.`, `Жақсы сұрақ! «${word.en}» — ${word.kk}.`), L("Now, back to my question:", "А теперь снова мой вопрос:", "Енді сұрағыма оралайық:"), current],
      {},
      true,
    );

  if (LOST.test(text) || (asked && / mean[\s.?!]*$/i.test(text))) {
    const lost = (s.lost ?? 0) + 1;
    const again = arg
      ? L("I'll say my argument again:", "Повторю свой аргумент:", "Дәлелімді қайталайын:")
      : L("Here is my question again:", "Вот мой вопрос ещё раз:", "Сұрағымды қайталайын:");
    return stay(
      [
        lost === 1
          ? L("Oh, sorry! Let me help you.", "Ой, простите! Давайте помогу.", "Ой, кешіріңіз! Көмектесейін.")
          : L("No problem, let's take it slowly.", "Ничего страшного, давайте не спеша.", "Ештеңе етпейді, асықпайық."),
        ...(/talking about/i.test(text)
          ? [L(`We're talking about this: “${topic.title.en}”.`, `Мы говорим на тему «${topic.title.ru}».`, `Біз «${topic.title.kk}» тақырыбында сөйлесіп отырмыз.`)]
          : []),
        again,
        current,
        L(`You can start like this: ${starter}`, `Можно начать так: ${starter}`, `Былай бастауға болады: ${starter}`),
      ],
      { lost },
      true, // the translation opens by itself
    );
  }

  const other = otherTopic(topic, text);
  if (other !== null)
    return stay([
      other
        ? L(`Oh, I see you're interested in ${other}!`, "О, вижу, вам это интересно!", "О, бұл сізге қызық екен!")
        : L("Sure, there are many good topics!", "Конечно, хороших тем много!", "Әрине, жақсы тақырып көп!"),
      L(
        `But here we're talking about “${topic.title.en}”. If you want something else, I'd recommend changing the topic in the club.`,
        `Но здесь мы говорим на тему «${topic.title.ru}». Если хотите о другом, советую сменить тему в клубе.`,
        `Бірақ мұнда «${topic.title.kk}» тақырыбында сөйлесеміз. Басқа нәрсе туралы айтқыңыз келсе, клубта тақырыпты ауыстыруға кеңес беремін.`,
      ),
      L("So, back to us:", "Итак, вернёмся к нашей теме:", "Ал енді өз тақырыбымызға оралайық:"),
      current,
    ]);

  if (isCyrillic(text)) {
    out.push(L("Let's try that in English! You can start like this:", "Давайте попробуем по-английски! Можно начать так:", "Ағылшынша айтып көрейік! Былай бастауға болады:"));
    out.push({ en: debate ? "I think … because …" : q.starter, ru: "", kk: "" });
    return { lines: out, state: s, strongArg: false, showTr: true };
  }

  const forOpinion = ASK_ME.test(text);
  if (!forOpinion && (QUESTION.test(text) || /\?\s*$/.test(text)))
    return stay([
      L("Good question! I'm not sure how to answer that one, sorry.", "Хороший вопрос! Простите, не знаю, как на него ответить.", "Жақсы сұрақ! Кешіріңіз, бұған қалай жауап берерімді білмеймін."),
      L("Let's go on with our topic:", "Давайте продолжим нашу тему:", "Тақырыбымызды жалғастырайық:"),
      current,
    ]);

  if (n < 3 && !forOpinion) {
    out.push(L("Can you say a bit more? Try a full sentence, for example:", "Можете сказать чуть больше? Попробуйте полным предложением, например:", "Сәл толығырақ айта аласыз ба? Толық сөйлеммен айтып көріңіз, мысалы:"));
    out.push({ en: debate ? "I think … because …" : q.starter, ru: "", kk: "" });
    return { lines: out, state: s, strongArg: false };
  }

  const next: EngineState = { ...s, turns: s.turns + 1, lost: 0, asked: undefined };
  if (forOpinion) {
    out.push(s.told ? L("You already know what I think!", "Моё мнение вы уже слышали!", "Менің ойымды енді білесіз!") : topic.opinion);
    next.told = true;
    // «And you?» alone is not an answer: the question stays.
    if (words(text.replace(ASK_ME, "")) < 3 && !debate) {
      out.push(L("And you?", "А вы?", "Ал сіз ше?"), current);
      return { lines: out, state: { ...next, turns: s.turns, asked: s.asked }, strongArg: false };
    }
  }

  if (debate) {
    const strong = n >= 8 && /\b(because|for example|example|also|on the other hand|but|first|second|so)\b/i.test(text);
    if (n >= 6) next.args = s.args + 1;
    const her = topic.sides![1 - side];
    if (s.closed) {
      out.push(L("The debate is over — press “Finish” to see your report.", "Дебаты закончены — нажмите «Завершить», чтобы увидеть разбор.", "Дебат аяқталды — талдауды көру үшін «Аяқтау» батырмасын басыңыз."));
    } else if (s.ai < her.args.length) {
      out.push(pick(REACT.debate, s.ai));
      out.push(her.args[s.ai]);
      out.push(L("What do you say to that?", "Что вы на это скажете?", "Бұған не дейсіз?"));
      next.ai = s.ai + 1;
    } else {
      out.push(L(
        `I'm out of arguments! You made ${next.args} — well done. Press “Finish” to see your report.`,
        `У меня закончились аргументы! У вас их ${next.args} — отлично. Нажмите «Завершить», чтобы увидеть разбор.`,
        `Менің дәлелім таусылды! Сізде ${next.args} дәлел — жарайсыз. Талдауды көру үшін «Аяқтау» батырмасын басыңыз.`,
      ));
      next.closed = true;
    }
    return { lines: out, state: next, strongArg: strong };
  }

  // Discussion
  const react = /\bbecause\b/i.test(text)
    ? pick(REACT.reason, s.turns)
    : /\bfor example\b/i.test(text)
      ? pick(REACT.example, s.turns)
      : n >= 15
        ? pick(REACT.long, s.turns)
        : pick(REACT.plain, s.turns);
  if (!forOpinion) out.push(react);

  if (s.qi + 1 < topic.questions.length) {
    out.push(topic.questions[s.qi + 1]);
    next.qi = s.qi + 1;
  } else if (s.follow < FOLLOW.length) {
    out.push(FOLLOW[s.follow]);
    next.asked = FOLLOW[s.follow];
    next.follow = s.follow + 1;
    next.qi = topic.questions.length; // all topic questions asked
  } else if (!s.closed) {
    out.push(L(
      "Great talk! Press “Finish” to see your report — or keep talking.",
      "Отличный разговор! Нажмите «Завершить», чтобы увидеть разбор, — или продолжайте.",
      "Керемет әңгіме болды! Талдауды көру үшін «Аяқтау» басыңыз — немесе жалғастырыңыз.",
    ));
    next.closed = true;
  } else {
    next.asked = pick(FOLLOW, s.turns);
    out.push(next.asked);
  }
  return { lines: out, state: next, strongArg: false };
}

/** «Помоги ответить»: 2–3 ways to start the next message. */
export function suggestions(topic: ClubTopic, mode: Mode, side: 0 | 1, s: EngineState): string[] {
  if (mode === "debate" && topic.sides) {
    const mine = topic.sides[side].args.map((a) => a.en);
    return [mine[s.ai % mine.length], mine[(s.ai + 1) % mine.length], "I disagree, because …"];
  }
  const q = topic.questions[Math.min(s.qi, topic.questions.length - 1)];
  return [q.starter, "In my opinion, … because …", "What about you?"];
}
