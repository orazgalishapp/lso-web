"use client";

import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpIcon, CheckIcon, ChevronDownIcon, LoaderCircleIcon, PlusIcon, SparklesIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, asPlanLevel, type LessonPlan, type LessonPlanContent, type LessonPlanInput, type PlanLevel, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { emptyPlanContent, samplePlanContent, STAGE_MIN } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { AiConsentDeclined, useAiConsent } from "@/components/app/ai-consent";
import { cn } from "@/lib/utils";

/** Same limits as the API (lessonPlanContentSchema); checked here so the tutor sees the problem before saving. */
const LIMIT = { title: 120, goal: 300, line: 300, student: 300, slides: 20, slideTitle: 120, slideLines: 8, slideLine: 200, say: 10, keys: 10, words: 60, en: 60, tr: 80, checklist: 10, check: 200, homework: 10 };
const LEVELS: PlanLevel[] = ["A1", "A2", "B1", "B2", "C1"];

const T = {
  ru: {
    back: "Мои планы",
    main: "Основное",
    contents: "Содержание",
    navImages: "Картинки",
    navWrapup: "Итог и домашка",
    openAll: "Развернуть всё",
    closeAll: "Свернуть всё",
    newTitle: "Новый план урока",
    title: "Название урока",
    titlePh: "Например: Small talk at work",
    level: "Уровень",
    noLevel: "Любой",
    goal: "Цель урока",
    goalPh: "Что ученик сможет сделать после урока",
    stagesTitle: "Этапы урока",
    stagesHint: "Пять этапов по шаблону школы. Пишите по строке на пункт.",
    stages: ["Разогрев", "Объяснение", "Практика", "Разговор", "Итог"],
    min: "мин",
    say: "Что я говорю",
    sayPh: "How was your weekend?\nWhat did you do on Saturday?",
    student: "Что делает ученик",
    studentPh: "Отвечает короткими фразами",
    keys: "Ключи и исправления",
    keysPh: "I busy → I am busy",
    slidesTitle: "Слайды",
    slidesHint: "Их видит ученик, когда вы нажимаете «Показать слайд».",
    slideTitle: "Заголовок слайда",
    slideLines: "Строки слайда — по одной на строку",
    addSlide: "Добавить слайд",
    wordsTitle: "Слова урока",
    wordsHint: "Добавляете их ученику во время урока; из них же строится мини-игра.",
    word: "Слово",
    tr: "Перевод",
    addWord: "Добавить слово",
    checklist: "Чек-лист: что ученик должен суметь",
    homework: "Домашнее задание",
    save: "Сохранить",
    saving: "Сохраняем…",
    saved: "Сохранено",
    inPlans: "Сохранено в «Мои планы». Измените что-нибудь — и кнопка станет активной.",
    unsaved: "Есть несохранённые изменения",
    leave: "Есть несохранённые изменения. Уйти без сохранения?",
    up: "Выше",
    down: "Ниже",
    remove: "Удалить",
    errTitle: "Напишите название урока.",
    errSlideTitle: "У слайда {n} нет заголовка.",
    errWord: "В строке {n} словаря нужны и слово, и перевод.",
    errTooMany: "Слишком много пунктов в «{what}» (не больше {max}).",
    errTooLong: "Слишком длинная строка в «{what}» (не больше {max} символов).",
    loading: "Загружаем план…",
    aiDraft: "Черновик собрал ИИ — проверьте его перед уроком.",
    duration: "Длительность",
    grammarTitle: "Грамматика",
    grammarHint: "Короткое объяснение для ученика на двух языках.",
    grammarName: "Тема",
    explainRu: "Объяснение по-русски",
    explainKk: "Объяснение по-казахски",
    examples: "Примеры — по одному на строку",
    addGrammar: "Добавить грамматику",
    exercisesTitle: "Упражнения",
    exercisesHint: "Ученик получает их без ответов. Ответы видите только вы.",
    answer: "ответ",
    imagesTitle: "Идеи картинок для слайдов",
    imagesHint: "Подсказки только для вас: какую картинку поставить на слайд.",
    slideN: "Слайд {n}",
    example: "Пример",
    inVideo: "Найти в видео",
    aiGoal: "Предложить цель",
    aiStage: "Заполнить этап",
    aiSlides: "Сделать слайды",
    aiWords: "Подобрать слова",
    aiGrammar: "Объяснить грамматику",
    aiExercise: "Сделать упражнение",
    aiWrapup: "Заполнить чек-лист и ДЗ",
    aiWish: "Пожелание для ИИ",
    aiWishPh: "Необязательно. Например: про кафе, больше разговора",
    aiHelp: "Пишите план сами — кнопки «ИИ» в каждом разделе допишут его по названию и тому, что уже написано.",
    aiNeedTitle: "Сначала напишите название урока (от 3 букв) — ИИ опирается на него.",
    aiReplace: "Заменить то, что уже написано, вариантом ИИ?",
    aiDone: "ИИ дописал — проверьте и сохраните.",
    noExercises: "Упражнений пока нет.",
  },
  kk: {
    back: "Менің жоспарларым",
    main: "Негізгі",
    contents: "Мазмұны",
    navImages: "Суреттер",
    navWrapup: "Қорытынды мен үй жұмысы",
    openAll: "Бәрін ашу",
    closeAll: "Бәрін жабу",
    newTitle: "Жаңа сабақ жоспары",
    title: "Сабақтың атауы",
    titlePh: "Мысалы: Small talk at work",
    level: "Деңгей",
    noLevel: "Кез келген",
    goal: "Сабақтың мақсаты",
    goalPh: "Сабақтан кейін оқушы не істей алады",
    stagesTitle: "Сабақ кезеңдері",
    stagesHint: "Мектеп үлгісі бойынша бес кезең. Әр тармақты жаңа жолдан жазыңыз.",
    stages: ["Қыздыру", "Түсіндіру", "Практика", "Әңгіме", "Қорытынды"],
    min: "мин",
    say: "Мен не айтамын",
    sayPh: "How was your weekend?\nWhat did you do on Saturday?",
    student: "Оқушы не істейді",
    studentPh: "Қысқа сөйлемдермен жауап береді",
    keys: "Кілттер мен түзетулер",
    keysPh: "I busy → I am busy",
    slidesTitle: "Слайдтар",
    slidesHint: "«Слайдты көрсету» батырмасын басқанда оқушы көреді.",
    slideTitle: "Слайд тақырыбы",
    slideLines: "Слайд жолдары — әрқайсысы жаңа жолдан",
    addSlide: "Слайд қосу",
    wordsTitle: "Сабақ сөздері",
    wordsHint: "Сабақ кезінде оқушыға қосасыз; шағын ойын да солардан құралады.",
    word: "Сөз",
    tr: "Аудармасы",
    addWord: "Сөз қосу",
    checklist: "Чек-лист: оқушы не істей алуы керек",
    homework: "Үй тапсырмасы",
    save: "Сақтау",
    saving: "Сақталуда…",
    saved: "Сақталды",
    inPlans: "«Менің жоспарларым» бөліміне сақталды. Бір нәрсені өзгертсеңіз, батырма белсенді болады.",
    unsaved: "Сақталмаған өзгерістер бар",
    leave: "Сақталмаған өзгерістер бар. Сақтамай шығасыз ба?",
    up: "Жоғары",
    down: "Төмен",
    remove: "Өшіру",
    errTitle: "Сабақтың атауын жазыңыз.",
    errSlideTitle: "{n}-слайдтың тақырыбы жоқ.",
    errWord: "Сөздіктің {n}-жолында сөз де, аударма да керек.",
    errTooMany: "«{what}» ішінде тармақ тым көп ({max}-дан аспауы керек).",
    errTooLong: "«{what}» ішінде жол тым ұзын ({max} таңбадан аспауы керек).",
    loading: "Жоспар жүктелуде…",
    aiDraft: "Жобаны ЖИ құрастырды — сабаққа дейін тексеріңіз.",
    duration: "Ұзақтығы",
    grammarTitle: "Грамматика",
    grammarHint: "Оқушыға екі тілде қысқа түсіндірме.",
    grammarName: "Тақырып",
    explainRu: "Орысша түсіндірме",
    explainKk: "Қазақша түсіндірме",
    examples: "Мысалдар — әрқайсысы жаңа жолдан",
    addGrammar: "Грамматика қосу",
    exercisesTitle: "Жаттығулар",
    exercisesHint: "Оқушы оларды жауапсыз алады. Жауаптарды тек сіз көресіз.",
    answer: "жауабы",
    imagesTitle: "Слайдтарға сурет идеялары",
    imagesHint: "Тек өзіңізге арналған кеңес: слайдқа қандай сурет қою керек.",
    slideN: "{n}-слайд",
    example: "Мысал",
    inVideo: "Видеодан табу",
    aiGoal: "Мақсат ұсыну",
    aiStage: "Кезеңді толтыру",
    aiSlides: "Слайд жасау",
    aiWords: "Сөз таңдау",
    aiGrammar: "Грамматиканы түсіндіру",
    aiExercise: "Жаттығу жасау",
    aiWrapup: "Чек-лист пен ҮТ толтыру",
    aiWish: "ЖИ-ге тілек",
    aiWishPh: "Міндетті емес. Мысалы: кафе туралы, көбірек әңгіме",
    aiHelp: "Жоспарды өзіңіз жазыңыз — әр бөлімдегі «ЖИ» батырмалары атауға және жазылғанға қарап толтырады.",
    aiNeedTitle: "Алдымен сабақтың атауын жазыңыз (3 әріптен) — ЖИ соған сүйенеді.",
    aiReplace: "Жазылғанды ЖИ нұсқасымен ауыстырасыз ба?",
    aiDone: "ЖИ толтырды — тексеріп, сақтаңыз.",
    noExercises: "Әзірге жаттығу жоқ.",
  },
};
type Texts = (typeof T)["ru"];

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** What the form edits: list fields are raw text (one item per line) so typing Enter works naturally. */
type Form = {
  title: string;
  level: PlanLevel | null;
  goal: string;
  stages: { say: string; student: string; keys: string }[];
  slides: { title: string; lines: string }[];
  vocab: Word[];
  checklist: string;
  homework: string;
  durationMin: number | null;
  grammar: { title: string; ru: string; kk: string; examples: string } | null;
  /** AI-made parts the form shows but does not edit; sent back unchanged. */
  exercises: NonNullable<LessonPlanContent["exercises"]>;
  images: NonNullable<LessonPlanContent["images"]>;
};
type Word = NonNullable<LessonPlanContent["vocab"]>[number];

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

function toForm(title: string, level: PlanLevel | null, c: LessonPlanContent): Form {
  return {
    title,
    level,
    goal: c.goal ?? "",
    stages: c.stages.map((s) => ({ say: (s.say ?? []).join("\n"), student: s.student ?? "", keys: (s.keys ?? []).join("\n") })),
    slides: (c.slides ?? []).map((s) => ({ title: s.title, lines: (s.lines ?? []).join("\n") })),
    vocab: (c.vocab ?? []).map((v) => ({ ...v })),
    checklist: (c.checklist ?? []).join("\n"),
    homework: (c.homework ?? []).join("\n"),
    durationMin: c.durationMin ?? null,
    grammar: c.grammar ? { title: c.grammar.title, ru: c.grammar.explain?.ru ?? "", kk: c.grammar.explain?.kk ?? "", examples: (c.grammar.examples ?? []).join("\n") } : null,
    exercises: c.exercises ?? [],
    images: c.images ?? [],
  };
}

/** Form → API body, or the first problem in the tutor's language. */
function fromForm(f: Form, t: Texts): { body: LessonPlanInput } | { error: string } {
  const tooMany = (what: string, list: unknown[], max: number) => (list.length > max ? fill(t.errTooMany, { what, max }) : null);
  const tooLong = (what: string, list: string[], max: number) => (list.some((l) => l.length > max) ? fill(t.errTooLong, { what, max }) : null);

  const title = f.title.trim();
  if (!title) return { error: t.errTitle };
  const stages = f.stages.map((s) => ({ say: lines(s.say), student: s.student.trim(), keys: lines(s.keys) }));
  const slides = f.slides
    .map((s) => ({ title: s.title.trim(), lines: lines(s.lines) }))
    .filter((s) => s.title || s.lines.length);
  const missing = slides.findIndex((s) => !s.title);
  if (missing >= 0) return { error: fill(t.errSlideTitle, { n: missing + 1 }) };
  // Keep the AI extras of each word (kk, ru, example, «find in video» link) when the word itself is unchanged.
  const vocab = f.vocab.map((v) => ({ ...v, en: v.en.trim(), tr: v.tr.trim() })).filter((v) => v.en || v.tr);
  const half = vocab.findIndex((v) => !v.en || !v.tr);
  if (half >= 0) return { error: fill(t.errWord, { n: half + 1 }) };
  const checklist = lines(f.checklist);
  const homework = lines(f.homework);

  const problem =
    stages.map((s, i) => tooMany(`${t.stages[i]}: ${t.say}`, s.say, LIMIT.say) ?? tooLong(`${t.stages[i]}: ${t.say}`, s.say, LIMIT.line) ?? tooMany(`${t.stages[i]}: ${t.keys}`, s.keys, LIMIT.keys) ?? tooLong(`${t.stages[i]}: ${t.keys}`, s.keys, LIMIT.line)).find(Boolean) ??
    tooMany(t.slidesTitle, slides, LIMIT.slides) ??
    slides.map((s) => tooMany(s.title, s.lines, LIMIT.slideLines) ?? tooLong(s.title, s.lines, LIMIT.slideLine)).find(Boolean) ??
    tooMany(t.wordsTitle, vocab, LIMIT.words) ??
    tooMany(t.checklist, checklist, LIMIT.checklist) ??
    tooLong(t.checklist, checklist, LIMIT.check) ??
    tooMany(t.homework, homework, LIMIT.homework) ??
    tooLong(t.homework, homework, LIMIT.line);
  if (problem) return { error: problem };

  const g = f.grammar && f.grammar.title.trim()
    ? {
        title: f.grammar.title.trim(),
        explain: { ...(f.grammar.ru.trim() ? { ru: f.grammar.ru.trim() } : {}), ...(f.grammar.kk.trim() ? { kk: f.grammar.kk.trim() } : {}) },
        examples: lines(f.grammar.examples),
      }
    : null;
  return {
    body: {
      title,
      level: f.level,
      content: { goal: f.goal.trim(), stages, slides, vocab, checklist, homework, grammar: g, exercises: f.exercises, images: f.images, durationMin: f.durationMin },
    },
  };
}

const field =
  "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none transition placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40";

type Assist = Schemas["LessonPlanAssist"];
type AssistPart = Assist["part"];
const youglish = (en: string) => `https://youglish.com/pronounce/${encodeURIComponent(en.trim())}/english`;

type SectionId = "main" | "stages" | "slides" | "words" | "grammar" | "exercises" | "images" | "wrapup";

/** One block of the plan: folds to its title and a short summary; the list on the left opens and jumps to it. */
function Section({
  id,
  title,
  hint,
  action,
  open,
  filled,
  count,
  onToggle,
  children,
}: {
  id: SectionId;
  title: string;
  hint?: string;
  action?: React.ReactNode;
  open: boolean;
  filled: boolean;
  count?: string;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <section id={`plan-${id}`} className="scroll-mt-20 rounded-3xl bg-background shadow-soft">
      <div className="flex flex-wrap items-center gap-2 p-5 sm:px-6">
        <button type="button" aria-expanded={open} onClick={onToggle} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          <StatusDot filled={filled} />
          <h2 className="text-lg font-semibold">{title}</h2>
          {count && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground tabular-nums">{count}</span>}
          <ChevronDownIcon className={cn("ml-auto size-5 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
        </button>
        {open && action}
      </div>
      {open && (
        <div className="px-5 pb-5 sm:px-6 sm:pb-6">
          {hint && <p className="-mt-2 text-sm text-muted-foreground">{hint}</p>}
          <div className="mt-4 grid gap-4">{children}</div>
        </div>
      )}
    </section>
  );
}

function StatusDot({ filled }: { filled: boolean }) {
  return filled ? (
    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-success text-white">
      <CheckIcon className="size-3.5" />
    </span>
  ) : (
    <span className="size-5 shrink-0 rounded-full border-2 border-border" />
  );
}

function Label({ text, children }: { text: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-medium">{text}</span>
      {children}
    </label>
  );
}

/** Rows grow with the text, so a 6-line list does not hide behind a scrollbar. */
const rowsFor = (s: string, min = 2) => Math.max(min, s.split("\n").length + 1);

/** Reads `?id=` / `?from=sample` and opens the editor (kept mounted after the first save, so "Сохранено" stays). */
export function PlanEditorRoute({ lang }: { lang: Locale }) {
  const q = useSearchParams();
  const id = q.get("id") ?? "new";
  return <PlanEditor id={id} sample={q.get("from") === "sample"} lang={lang} ai={q.get("ai") === "1"} />;
}

/**
 * The lesson plan builder (tutors). `id = "new"` → a new plan, empty or (`sample`) the school example.
 * Saving creates it (then the URL gets `?id=`) or replaces it whole (PUT).
 */
export function PlanEditor({ id, sample, lang, ai = false }: { id: string; sample: boolean; lang: Locale; ai?: boolean }) {
  const t = T[lang];
  const router = useRouter();
  const isNew = id === "new";
  const [form, setForm] = useState<Form | null>(null);
  const [savedJson, setSavedJson] = useState("");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: "idle" | "saving" | "saved" | "error" | "info"; text?: string }>({ kind: "idle" });

  const { run: withConsent } = useAiConsent();
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [wish, setWish] = useState("");
  const titleRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<Set<SectionId>>(() => new Set<SectionId>(["main", "stages"]));
  const toggle = (id: SectionId) =>
    setOpen((cur) => {
      const next = new Set(cur);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  /** The list on the left: open the block and scroll to it. */
  const go = (id: SectionId) => {
    setOpen((cur) => new Set(cur).add(id));
    requestAnimationFrame(() => document.getElementById(`plan-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const justCreated = useRef<string | null>(null);
  useEffect(() => {
    let off = false;
    if (justCreated.current === id) return;
    if (isNew) {
      const s = samplePlanContent(lang);
      const f = sample ? toForm(s.title, "A2", s.content) : toForm("", null, emptyPlanContent());
      // A new plan counts as unsaved from the start only if it already has content.
      queueMicrotask(() => {
        if (off) return;
        setForm(f);
        setSavedJson(sample ? "" : JSON.stringify(f));
      });
    } else {
      api<LessonPlan>(`/lesson-plans/${id}`)
        .then((p) => {
          if (off) return;
          const f = toForm(p.title, asPlanLevel(p.level), p.content);
          setForm(f);
          setSavedJson(JSON.stringify(f));
        })
        .catch((err) => !off && setLoadError(errorText(err, lang)));
    }
    return () => {
      off = true;
    };
  }, [id, isNew, sample, lang]);

  const dirty = useMemo(() => form !== null && JSON.stringify(form) !== savedJson, [form, savedJson]);
  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  if (loadError) {
    return (
      <div className="mx-auto max-w-3xl">
        <BackLink lang={lang} t={t} dirty={false} />
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">{loadError}</p>
      </div>
    );
  }
  if (!form) return <p className="mx-auto max-w-3xl text-muted-foreground">{t.loading}</p>;

  const set = (patch: Partial<Form>) => {
    setForm({ ...form, ...patch });
    if (status.kind !== "saving") setStatus({ kind: "idle" });
  };
  const setStage = (i: number, patch: Partial<Form["stages"][number]>) => set({ stages: form.stages.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  const setSlide = (i: number, patch: Partial<Form["slides"][number]>) => set({ slides: form.slides.map((s, j) => (j === i ? { ...s, ...patch } : s)) });
  const moveSlide = (i: number, d: -1 | 1) => {
    const slides = [...form.slides];
    [slides[i], slides[i + d]] = [slides[i + d]!, slides[i]!];
    set({ slides });
  };
  const setWord = (i: number, patch: Partial<Form["vocab"][number]>) => set({ vocab: form.vocab.map((v, j) => (j === i ? { ...v, ...patch } : v)) });

  /** One «ИИ» button: asks for one part from what is written, then puts it into the form (the tutor saves as usual). */
  async function assist(part: AssistPart, stage?: number) {
    const f = form!;
    if (f.title.trim().length < 3) {
      setStatus({ kind: "error", text: t.aiNeedTitle });
      go("main");
      setTimeout(() => titleRef.current?.focus(), 300);
      return;
    }
    const filled =
      part === "goal" ? f.goal.trim() : part === "stage" ? f.stages[stage!]!.say.trim() || f.stages[stage!]!.keys.trim() || f.stages[stage!]!.student.trim() : part === "grammar" ? f.grammar?.title.trim() || f.grammar?.ru.trim() : "";
    if (filled && !confirm(t.aiReplace)) return;
    const key = part === "stage" ? `stage-${stage}` : part;
    setAiBusy(key);
    setStatus({ kind: "idle" });
    try {
      const body = {
        part,
        ...(part === "stage" ? { stage } : {}),
        ...(wish.trim() ? { ask: wish.trim().slice(0, 200) } : {}),
        explainLang: lang,
        plan: {
          title: f.title.trim().slice(0, 120),
          level: f.level,
          goal: f.goal.trim().slice(0, 300),
          durationMin: f.durationMin,
          stages: f.stages.map((s) => lines(s.say).slice(0, 10).map((l) => l.slice(0, 300))),
          words: f.vocab.map((v) => v.en.trim().slice(0, 60)).filter(Boolean).slice(0, 60),
          grammar: (f.grammar?.title ?? "").trim().slice(0, 120),
        },
      };
      const a = await withConsent(() => api<Assist>("/lesson-plans/assist", { body }));
      setForm((cur) => (cur ? applyAssist(cur, a, stage, lang) : cur));
      setStatus({ kind: "info", text: t.aiDone });
    } catch (err) {
      if (!(err instanceof AiConsentDeclined)) setStatus({ kind: "error", text: errorText(err, lang) });
    } finally {
      setAiBusy(null);
    }
  }
  const aiBtn = (part: AssistPart, label: string, stage?: number) => (
    <AiButton label={label} busy={aiBusy === (part === "stage" ? `stage-${stage}` : part)} disabled={aiBusy !== null} onClick={() => assist(part, stage)} />
  );

  async function save() {
    const r = fromForm(form!, t);
    if ("error" in r) return setStatus({ kind: "error", text: r.error });
    setStatus({ kind: "saving" });
    try {
      const plan = isNew
        ? await api<LessonPlan>("/lesson-plans", { body: r.body })
        : await api<LessonPlan>(`/lesson-plans/${id}`, { method: "PUT", body: r.body });
      // Show what the server kept (trimmed, empty lines dropped).
      const f = toForm(plan.title, asPlanLevel(plan.level), plan.content);
      setForm(f);
      setSavedJson(JSON.stringify(f));
      setStatus({ kind: "saved" });
      if (isNew) {
        justCreated.current = plan.id;
        router.replace(`${href(lang, "/app/lessons/plans/edit")}?id=${plan.id}`);
      }
    } catch (err) {
      const text = err instanceof ApiError && err.status === 400 ? (lang === "kk" ? "Жоспарда қате бар — өрістерді тексеріңіз." : "В плане есть ошибка — проверьте поля.") : errorText(err, lang);
      setStatus({ kind: "error", text });
    }
  }

  const stagesDone = form.stages.filter((x) => x.say.trim()).length;
  const sections: { id: SectionId; title: string; nav?: string; filled: boolean; count?: string }[] = [
    { id: "main", title: t.main, filled: form.title.trim().length >= 3 && form.goal.trim().length > 0 },
    { id: "stages", title: t.stagesTitle, filled: stagesDone > 0, count: `${stagesDone}/${form.stages.length}` },
    { id: "slides", title: t.slidesTitle, filled: form.slides.length > 0, count: form.slides.length ? String(form.slides.length) : undefined },
    { id: "words", title: t.wordsTitle, filled: form.vocab.length > 0, count: form.vocab.length ? String(form.vocab.length) : undefined },
    { id: "grammar", title: t.grammarTitle, filled: !!form.grammar?.title.trim() },
    { id: "exercises", title: t.exercisesTitle, filled: form.exercises.length > 0, count: form.exercises.length ? String(form.exercises.length) : undefined },
    ...(form.images.length > 0 ? [{ id: "images" as const, title: t.imagesTitle, nav: t.navImages, filled: true, count: String(form.images.length) }] : []),
    { id: "wrapup", title: `${t.checklist} · ${t.homework}`, nav: t.navWrapup, filled: !!(form.checklist.trim() || form.homework.trim()) },
  ];
  const sec = (id: SectionId) => {
    const x = sections.find((y) => y.id === id)!;
    return { id, filled: x.filled, count: x.count, open: open.has(id), onToggle: () => toggle(id) };
  };
  const allOpen = sections.every((x) => open.has(x.id));

  return (
    <div className="mx-auto max-w-5xl pb-28">
      <BackLink lang={lang} t={t} dirty={dirty} />
      {ai && (
        <p className="mt-4 flex items-center gap-2 rounded-2xl bg-ai-soft p-3 text-sm">
          <span className="rounded-md bg-ai px-1.5 py-0.5 text-xs font-semibold text-white">ИИ</span>
          {t.aiDraft}
        </p>
      )}
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{form.title.trim() || t.newTitle}</h1>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav aria-label={t.contents} className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <p className="mb-2 hidden text-xs font-semibold tracking-wide text-muted-foreground uppercase lg:block">{t.contents}</p>
          <ol className="flex min-w-0 gap-1.5 overflow-x-auto pb-1 lg:grid lg:grid-cols-1 lg:gap-0.5 lg:overflow-visible lg:pb-0">
            {sections.map((x) => (
              <li key={x.id} className="shrink-0 lg:min-w-0">
                <button
                  type="button"
                  onClick={() => go(x.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-full px-3 py-1.5 text-left text-sm transition hover:bg-muted lg:rounded-xl",
                    open.has(x.id) ? "font-medium text-foreground" : "text-muted-foreground",
                    "max-lg:border max-lg:bg-background",
                  )}
                >
                  <StatusDot filled={x.filled} />
                  <span className="min-w-0 flex-1 whitespace-nowrap lg:truncate">{x.nav ?? x.title}</span>
                  {x.count && <span className="text-xs text-muted-foreground tabular-nums">{x.count}</span>}
                </button>
              </li>
            ))}
          </ol>
          <button
            type="button"
            onClick={() => setOpen(allOpen ? new Set<SectionId>() : new Set(sections.map((x) => x.id)))}
            className="mt-2 hidden px-3 text-xs font-medium text-brand hover:underline lg:block"
          >
            {allOpen ? t.closeAll : t.openAll}
          </button>
        </nav>

      <div className="grid min-w-0 content-start gap-4">
        <Section {...sec("main")} title={t.main} hint={t.aiHelp}>
          <Label text={t.title}>
            <input ref={titleRef} className={cn(field, "text-base")} value={form.title} maxLength={LIMIT.title} placeholder={t.titlePh} onChange={(e) => set({ title: e.target.value })} />
          </Label>
          <div className="grid gap-1.5 text-sm">
            <span className="font-medium">{t.level}</span>
            <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={t.level}>
              {[null, ...LEVELS].map((lv) => (
                <button
                  key={lv ?? "any"}
                  role="radio"
                  aria-checked={form.level === lv}
                  onClick={() => set({ level: lv })}
                  className={cn(
                    "min-h-10 rounded-full border px-3 py-1 text-sm transition",
                    form.level === lv ? "border-brand bg-brand text-white" : "border-input text-muted-foreground hover:text-foreground",
                  )}
                >
                  {lv ?? t.noLevel}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-1.5 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="plan-goal" className="font-medium">
                {t.goal}
              </label>
              {aiBtn("goal", t.aiGoal)}
            </div>
            <textarea id="plan-goal" className={field} rows={2} value={form.goal} maxLength={LIMIT.goal} placeholder={t.goalPh} onChange={(e) => set({ goal: e.target.value })} />
          </div>
          <Label text={t.duration}>
            <select className={cn(field, "h-10 w-40")} value={form.durationMin ?? ""} onChange={(e) => set({ durationMin: e.target.value ? Number(e.target.value) : null })}>
              <option value="">—</option>
              {[30, 45, 50, 60, 90].map((d) => (
                <option key={d} value={d}>
                  {d} {t.min}
                </option>
              ))}
            </select>
          </Label>
          <Label text={t.aiWish}>
            <input className={field} value={wish} maxLength={200} placeholder={t.aiWishPh} onChange={(e) => setWish(e.target.value)} />
          </Label>
        </Section>

        <Section {...sec("stages")} title={t.stagesTitle} hint={t.stagesHint}>
          {form.stages.map((s, i) => (
            <div key={i} className="rounded-2xl border p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">
                  {i + 1}. {t.stages[i]} <span className="font-normal text-muted-foreground">· {STAGE_MIN[i]} {t.min}</span>
                </h3>
                {aiBtn("stage", t.aiStage, i)}
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <Label text={t.say}>
                  <textarea className={field} rows={rowsFor(s.say, 3)} value={s.say} placeholder={t.sayPh} onChange={(e) => setStage(i, { say: e.target.value })} />
                </Label>
                <div className="grid content-start gap-3">
                  <Label text={t.student}>
                    <input className={field} value={s.student} maxLength={LIMIT.student} placeholder={t.studentPh} onChange={(e) => setStage(i, { student: e.target.value })} />
                  </Label>
                  <Label text={t.keys}>
                    <textarea className={field} rows={rowsFor(s.keys)} value={s.keys} placeholder={t.keysPh} onChange={(e) => setStage(i, { keys: e.target.value })} />
                  </Label>
                </div>
              </div>
            </div>
          ))}
        </Section>

        <Section {...sec("slides")} title={t.slidesTitle} hint={t.slidesHint} action={form.slides.length < LIMIT.slides && aiBtn("slides", t.aiSlides)}>
          {form.slides.map((s, i) => (
            <div key={i} className="grid gap-3 rounded-2xl border p-4 sm:grid-cols-[1fr_15rem]">
              <div className="grid content-start gap-3">
                <div className="flex items-center gap-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{i + 1}</span>
                  <input className={field} value={s.title} maxLength={LIMIT.slideTitle} placeholder={t.slideTitle} aria-label={t.slideTitle} onChange={(e) => setSlide(i, { title: e.target.value })} />
                </div>
                <Label text={t.slideLines}>
                  <textarea className={field} rows={rowsFor(s.lines, 3)} value={s.lines} onChange={(e) => setSlide(i, { lines: e.target.value })} />
                </Label>
                <div className="flex gap-1">
                  <IconBtn label={t.up} disabled={i === 0} onClick={() => moveSlide(i, -1)}>
                    <ArrowUpIcon />
                  </IconBtn>
                  <IconBtn label={t.down} disabled={i === form.slides.length - 1} onClick={() => moveSlide(i, 1)}>
                    <ArrowDownIcon />
                  </IconBtn>
                  <IconBtn label={t.remove} danger onClick={() => set({ slides: form.slides.filter((_, j) => j !== i) })}>
                    <XIcon />
                  </IconBtn>
                </div>
              </div>
              {/* Small copy of what the student sees */}
              <div className="flex aspect-video flex-col justify-center self-start overflow-hidden rounded-xl bg-white p-3 text-[#1d1b2e] shadow-md ring-1 ring-black/5">
                <p className="truncate text-sm font-bold">{s.title || "…"}</p>
                <ul className="mt-1.5 grid gap-0.5">
                  {lines(s.lines)
                    .slice(0, LIMIT.slideLines)
                    .map((l, j) => (
                      <li key={j} className="flex items-baseline gap-1.5 truncate text-[11px]">
                        <span className="size-1 shrink-0 rounded-full bg-brand" />
                        {l}
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          ))}
          {form.slides.length < LIMIT.slides && (
            <button className={cn(buttonVariants({ variant: "outline" }), "h-10 justify-self-start")} onClick={() => set({ slides: [...form.slides, { title: "", lines: "" }] })}>
              <PlusIcon className="size-4" />
              {t.addSlide}
            </button>
          )}
        </Section>

        <Section {...sec("words")} title={t.wordsTitle} hint={t.wordsHint} action={form.vocab.length < LIMIT.words && aiBtn("words", t.aiWords)}>
          {form.vocab.length > 0 && (
            <div className="grid gap-2">
              {form.vocab.map((v, i) => (
                <Fragment key={i}>
                <div className="flex items-center gap-2">
                  <input className={field} value={v.en} maxLength={LIMIT.en} placeholder={t.word} aria-label={t.word} onChange={(e) => setWord(i, { en: e.target.value })} />
                  <span className="text-muted-foreground">—</span>
                  <input className={field} value={v.tr} maxLength={LIMIT.tr} placeholder={t.tr} aria-label={t.tr} onChange={(e) => setWord(i, { tr: e.target.value })} />
                  <IconBtn label={t.remove} danger onClick={() => set({ vocab: form.vocab.filter((_, j) => j !== i) })}>
                    <XIcon />
                  </IconBtn>
                </div>
                {(v.example || v.youglishUrl) && (
                  <p className="-mt-1 mb-1 flex flex-wrap gap-x-3 pl-1 text-xs text-muted-foreground">
                    {v.example && (
                      <span>
                        {t.example}: <span lang="en">{v.example}</span>
                      </span>
                    )}
                    {v.youglishUrl && (
                      <a href={v.youglishUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">
                        {t.inVideo} ↗
                      </a>
                    )}
                  </p>
                )}
                </Fragment>
              ))}
            </div>
          )}
          {form.vocab.length < LIMIT.words && (
            <button className={cn(buttonVariants({ variant: "outline" }), "h-10 justify-self-start")} onClick={() => set({ vocab: [...form.vocab, { en: "", tr: "" }] })}>
              <PlusIcon className="size-4" />
              {t.addWord}
            </button>
          )}
        </Section>

        <Section {...sec("grammar")} title={t.grammarTitle} hint={t.grammarHint} action={aiBtn("grammar", t.aiGrammar)}>
          {form.grammar ? (
            <>
              <Label text={t.grammarName}>
                <input className={field} maxLength={120} value={form.grammar.title} onChange={(e) => set({ grammar: { ...form.grammar!, title: e.target.value } })} />
              </Label>
              <Label text={t.explainRu}>
                <textarea className={field} rows={rowsFor(form.grammar.ru, 2)} maxLength={600} value={form.grammar.ru} onChange={(e) => set({ grammar: { ...form.grammar!, ru: e.target.value } })} />
              </Label>
              <Label text={t.explainKk}>
                <textarea className={field} rows={rowsFor(form.grammar.kk, 2)} maxLength={600} value={form.grammar.kk} onChange={(e) => set({ grammar: { ...form.grammar!, kk: e.target.value } })} />
              </Label>
              <Label text={t.examples}>
                <textarea className={field} rows={rowsFor(form.grammar.examples, 2)} value={form.grammar.examples} onChange={(e) => set({ grammar: { ...form.grammar!, examples: e.target.value } })} />
              </Label>
            </>
          ) : (
            <button className={cn(buttonVariants({ variant: "outline" }), "h-10 justify-self-start")} onClick={() => set({ grammar: { title: "", ru: "", kk: "", examples: "" } })}>
              <PlusIcon className="size-4" />
              {t.addGrammar}
            </button>
          )}
        </Section>

        <Section {...sec("exercises")} title={t.exercisesTitle} hint={t.exercisesHint} action={form.exercises.length < 8 && aiBtn("exercises", t.aiExercise)}>
          {form.exercises.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t.noExercises}</p>
          ) : (
            <ol className="grid list-decimal gap-3 pl-5 text-sm">
              {form.exercises.map((ex, i) => (
                <li key={i}>
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium">{ex.instruction}</p>
                    <IconBtn label={t.remove} danger onClick={() => set({ exercises: form.exercises.filter((_, j) => j !== i) })}>
                      <XIcon />
                    </IconBtn>
                  </div>
                  <ul className="mt-1 grid gap-1 text-muted-foreground">
                    {(ex.items ?? []).map((it, j) => (
                      <li key={j} lang="en">
                        {it.prompt}
                        {it.answer && <span className="text-success"> — {t.answer}: {it.answer}</span>}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          )}
        </Section>

        {form.images.length > 0 && (
          <Section {...sec("images")} title={t.imagesTitle} hint={t.imagesHint}>
            <ul className="grid gap-1 text-sm">
              {form.images.map((im, i) => (
                <li key={i}>
                  <b>{fill(t.slideN, { n: im.slide + 1 })}:</b> <span lang="en">{im.prompt}</span>
                </li>
              ))}
            </ul>
          </Section>
        )}

        <Section {...sec("wrapup")} title={`${t.checklist} · ${t.homework}`} action={aiBtn("wrapup", t.aiWrapup)}>
          <Label text={t.checklist}>
            <textarea className={field} rows={rowsFor(form.checklist, 3)} value={form.checklist} onChange={(e) => set({ checklist: e.target.value })} />
          </Label>
          <Label text={t.homework}>
            <textarea className={field} rows={rowsFor(form.homework, 3)} value={form.homework} onChange={(e) => set({ homework: e.target.value })} />
          </Label>
        </Section>
      </div>
      </div>

      {/* Save bar */}
      <div className="fixed inset-x-0 bottom-16 z-40 border-t bg-background/95 backdrop-blur lg:bottom-0 lg:left-64">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <p
            role="status"
            className={cn("min-w-0 flex-1 text-sm", status.kind === "error" ? "text-destructive" : status.kind === "info" ? "text-ai" : (status.kind === "saved" || !isNew) && !dirty ? "text-success" : "text-muted-foreground")}
          >
            {status.kind === "error" || (status.kind === "info" && !aiBusy)
              ? status.text
              : status.kind === "saving"
                ? t.saving
                : dirty
                  ? t.unsaved
                  : status.kind === "saved" || !isNew
                    ? (
                        <span className="inline-flex items-center gap-1">
                          <CheckIcon className="size-4" />
                          {status.kind === "saved" ? t.saved : t.inPlans}
                        </span>
                      )
                    : null}
          </p>
          <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={status.kind === "saving" || (!dirty && !isNew)} onClick={save}>
            {status.kind === "saving" ? t.saving : !dirty && !isNew ? t.saved : t.save}
          </button>
        </div>
      </div>
    </div>
  );
}

function BackLink({ lang, t, dirty }: { lang: Locale; t: Texts; dirty: boolean }) {
  return (
    <Link
      href={href(lang, "/app/lessons/plans")}
      onClick={(e) => {
        if (dirty && !confirm(t.leave)) e.preventDefault();
      }}
      className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
    >
      <ArrowLeftIcon className="size-4" />
      {t.back}
    </Link>
  );
}

function IconBtn({ label, onClick, disabled, danger, children }: { label: string; onClick: () => void; disabled?: boolean; danger?: boolean; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition hover:bg-muted disabled:opacity-30 [&_svg]:size-4",
        danger ? "hover:text-destructive" : "hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

/** Puts the AI's answer for one part into the form: lists are added to, single parts (goal, stage, grammar) replaced. */
function applyAssist(f: Form, a: Assist, stage: number | undefined, lang: Locale): Form {
  const add = (text: string, more: string[] = []) => [text.trim(), ...more].filter(Boolean).join("\n");
  switch (a.part) {
    case "goal":
      return { ...f, goal: (a.goal ?? "").slice(0, LIMIT.goal) };
    case "stage":
      return {
        ...f,
        stages: f.stages.map((s, i) => (i === stage ? { say: (a.say ?? []).join("\n"), student: (a.student ?? "").slice(0, LIMIT.student), keys: (a.keys ?? []).join("\n") } : s)),
      };
    case "slides":
      return { ...f, slides: [...f.slides, ...(a.slides ?? []).map((s) => ({ title: s.title, lines: s.lines.join("\n") }))].slice(0, LIMIT.slides) };
    case "words": {
      const have = new Set(f.vocab.map((v) => v.en.trim().toLowerCase()));
      const fresh = (a.words ?? [])
        .filter((w) => !have.has(w.en.trim().toLowerCase()))
        .map((w) => ({ en: w.en, tr: lang === "kk" ? w.kk : w.ru, kk: w.kk, ru: w.ru, example: w.example, youglishUrl: youglish(w.en) }));
      // An empty last row (from «Добавить слово») is filled first rather than left above the new words.
      const kept = f.vocab.filter((v) => v.en.trim() || v.tr.trim());
      return { ...f, vocab: [...kept, ...fresh].slice(0, LIMIT.words) };
    }
    case "grammar":
      return { ...f, grammar: { title: a.title ?? "", ru: a.explain_ru ?? "", kk: a.explain_kk ?? "", examples: (a.examples ?? []).join("\n") } };
    case "exercises":
      return { ...f, exercises: [...f.exercises, ...(a.exercises ?? [])].slice(0, 8) };
    case "wrapup":
      return { ...f, checklist: add(f.checklist, a.checklist), homework: add(f.homework, a.homework) };
  }
}

function AiButton({ label, busy, disabled, onClick }: { label: string; busy: boolean; disabled: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-busy={busy}
      className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-ai-soft px-3 text-xs font-semibold text-ai transition hover:bg-ai hover:text-white disabled:pointer-events-none disabled:opacity-60"
    >
      {busy ? <LoaderCircleIcon className="size-3.5 shrink-0 animate-spin" /> : <SparklesIcon className="size-3.5 shrink-0" />}
      {label}
    </button>
  );
}
