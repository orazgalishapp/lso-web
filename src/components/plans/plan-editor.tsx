"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowDownIcon, ArrowLeftIcon, ArrowUpIcon, CheckIcon, PlusIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, asPlanLevel, type LessonPlan, type LessonPlanContent, type LessonPlanInput, type PlanLevel } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { emptyPlanContent, samplePlanContent, STAGE_MIN } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Same limits as the API (lessonPlanContentSchema); checked here so the tutor sees the problem before saving. */
const LIMIT = { title: 120, goal: 300, line: 300, student: 300, slides: 20, slideTitle: 120, slideLines: 8, slideLine: 200, say: 10, keys: 10, words: 60, en: 60, tr: 80, checklist: 10, check: 200, homework: 10 };
const LEVELS: PlanLevel[] = ["A1", "A2", "B1", "B2", "C1"];

const T = {
  ru: {
    back: "Мои планы",
    main: "Основное",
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
  },
  kk: {
    back: "Менің жоспарларым",
    main: "Негізгі",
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
  vocab: { en: string; tr: string }[];
  checklist: string;
  homework: string;
};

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
  const vocab = f.vocab.map((v) => ({ en: v.en.trim(), tr: v.tr.trim() })).filter((v) => v.en || v.tr);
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

  return { body: { title, level: f.level, content: { goal: f.goal.trim(), stages, slides, vocab, checklist, homework } } };
}

const field =
  "w-full rounded-xl border border-input bg-background px-3 py-2 text-sm outline-none transition placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40";

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      {hint && <p className="mt-0.5 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-4 grid gap-4">{children}</div>
    </section>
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
  return <PlanEditor id={id} sample={q.get("from") === "sample"} lang={lang} />;
}

/**
 * The lesson plan builder (tutors). `id = "new"` → a new plan, empty or (`sample`) the school example.
 * Saving creates it (then the URL gets `?id=`) or replaces it whole (PUT).
 */
export function PlanEditor({ id, sample, lang }: { id: string; sample: boolean; lang: Locale }) {
  const t = T[lang];
  const router = useRouter();
  const isNew = id === "new";
  const [form, setForm] = useState<Form | null>(null);
  const [savedJson, setSavedJson] = useState("");
  const [loadError, setLoadError] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });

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

  return (
    <div className="mx-auto max-w-3xl pb-28">
      <BackLink lang={lang} t={t} dirty={dirty} />
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{form.title.trim() || t.newTitle}</h1>

      <div className="mt-6 grid gap-4">
        <Section title={t.main}>
          <Label text={t.title}>
            <input className={cn(field, "text-base")} value={form.title} maxLength={LIMIT.title} placeholder={t.titlePh} onChange={(e) => set({ title: e.target.value })} />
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
                    "rounded-full border px-3 py-1 text-sm transition",
                    form.level === lv ? "border-brand bg-brand text-white" : "border-input text-muted-foreground hover:text-foreground",
                  )}
                >
                  {lv ?? t.noLevel}
                </button>
              ))}
            </div>
          </div>
          <Label text={t.goal}>
            <textarea className={field} rows={2} value={form.goal} maxLength={LIMIT.goal} placeholder={t.goalPh} onChange={(e) => set({ goal: e.target.value })} />
          </Label>
        </Section>

        <Section title={t.stagesTitle} hint={t.stagesHint}>
          {form.stages.map((s, i) => (
            <div key={i} className="rounded-2xl border p-4">
              <h3 className="font-semibold">
                {i + 1}. {t.stages[i]} <span className="font-normal text-muted-foreground">· {STAGE_MIN[i]} {t.min}</span>
              </h3>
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

        <Section title={t.slidesTitle} hint={t.slidesHint}>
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

        <Section title={t.wordsTitle} hint={t.wordsHint}>
          {form.vocab.length > 0 && (
            <div className="grid gap-2">
              {form.vocab.map((v, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input className={field} value={v.en} maxLength={LIMIT.en} placeholder={t.word} aria-label={t.word} onChange={(e) => setWord(i, { en: e.target.value })} />
                  <span className="text-muted-foreground">—</span>
                  <input className={field} value={v.tr} maxLength={LIMIT.tr} placeholder={t.tr} aria-label={t.tr} onChange={(e) => setWord(i, { tr: e.target.value })} />
                  <IconBtn label={t.remove} danger onClick={() => set({ vocab: form.vocab.filter((_, j) => j !== i) })}>
                    <XIcon />
                  </IconBtn>
                </div>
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

        <Section title={`${t.checklist} · ${t.homework}`}>
          <Label text={t.checklist}>
            <textarea className={field} rows={rowsFor(form.checklist, 3)} value={form.checklist} onChange={(e) => set({ checklist: e.target.value })} />
          </Label>
          <Label text={t.homework}>
            <textarea className={field} rows={rowsFor(form.homework, 3)} value={form.homework} onChange={(e) => set({ homework: e.target.value })} />
          </Label>
        </Section>
      </div>

      {/* Save bar */}
      <div className="fixed inset-x-0 bottom-16 z-40 border-t bg-background/95 backdrop-blur lg:bottom-0 lg:left-64">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <p
            role="status"
            className={cn("min-w-0 flex-1 text-sm", status.kind === "error" ? "text-destructive" : status.kind === "saved" && !dirty ? "text-success" : "text-muted-foreground")}
          >
            {status.kind === "error"
              ? status.text
              : status.kind === "saving"
                ? t.saving
                : dirty
                  ? t.unsaved
                  : status.kind === "saved"
                    ? (
                        <span className="inline-flex items-center gap-1">
                          <CheckIcon className="size-4" />
                          {t.saved}
                        </span>
                      )
                    : null}
          </p>
          <button className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")} disabled={status.kind === "saving" || (!dirty && !isNew)} onClick={save}>
            {status.kind === "saving" ? t.saving : t.save}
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
      className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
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
