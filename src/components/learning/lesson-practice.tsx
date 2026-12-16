"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeftIcon, CheckCircle2Icon, Loader2Icon, RotateCcwIcon, Volume2Icon, XCircleIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type Booking, type LessonPlan, type LessonPlanContent } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { sayAloud, type LessonNote } from "@/lib/lesson-notes";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SetPractice } from "@/components/sets/set-practice";

export const PRACTICE_T = {
  ru: {
    title: "Слова и квиз урока",
    back: "Мои уроки",
    with: "Урок с {name} · {when}",
    tabs: { cards: "Карточки", learn: "Учить", quiz: "Квиз" },
    empty: "На этом уроке слов и ошибок не отмечали — практиковать пока нечего.",
    words: "{n} слов",
    flip: "Нажмите, чтобы перевернуть",
    prev: "Назад",
    next: "Дальше",
    learnHint: "Каждое слово — дважды: сначала выберите, потом напишите. Ошибка — слово вернётся позже.",
    pick: "Выберите слово по-английски",
    type: "Напишите по-английски",
    check: "Проверить",
    right: "Верно!",
    wrong: "Правильно: {answer}",
    go: "Дальше",
    learned: "Все слова урока выучены!",
    again: "Ещё раз",
    which: "Какое предложение правильное?",
    build: "Составьте фразу со словом в скобках",
    quizHint: "{n} вопросов по словам и ошибкам этого урока.",
    start: "Начать квиз",
    score: "{score} из {total}",
    best: "Лучший результат: {best} из {total} · попыток: {n}",
    bestOnly: "Лучший результат: {best} из {total}",
    missed: "Повторите",
    saved: "Результат сохранён — преподаватель его увидит.",
    retry: "Пройти ещё раз",
    q: "Вопрос {i} из {n}",
  },
  kk: {
    title: "Сабақтың сөздері мен квизі",
    back: "Менің сабақтарым",
    with: "{name} сабағы · {when}",
    tabs: { cards: "Карточкалар", learn: "Үйрену", quiz: "Квиз" },
    empty: "Бұл сабақта сөздер мен қателер белгіленбеді — әзірге жаттығатын ештеңе жоқ.",
    words: "{n} сөз",
    flip: "Аудару үшін басыңыз",
    prev: "Артқа",
    next: "Әрі қарай",
    learnHint: "Әр сөз — екі рет: алдымен таңдаңыз, сосын жазыңыз. Қате болса — сөз кейін қайта келеді.",
    pick: "Ағылшынша сөзді таңдаңыз",
    type: "Ағылшынша жазыңыз",
    check: "Тексеру",
    right: "Дұрыс!",
    wrong: "Дұрысы: {answer}",
    go: "Әрі қарай",
    learned: "Сабақтың барлық сөздері үйренілді!",
    again: "Тағы бір рет",
    which: "Қай сөйлем дұрыс?",
    build: "Жақшадағы сөзбен фраза құраңыз",
    quizHint: "Осы сабақтың сөздері мен қателері бойынша {n} сұрақ.",
    start: "Квизді бастау",
    score: "{total} ішінен {score}",
    best: "Ең жақсы нәтиже: {total} ішінен {best} · әрекет: {n}",
    bestOnly: "Ең жақсы нәтиже: {total} ішінен {best}",
    missed: "Қайталаңыз",
    saved: "Нәтиже сақталды — мұғалім оны көреді.",
    retry: "Қайта өту",
    q: "{n} сұрақтың {i}-сі",
  },
};
export type Tx = (typeof PRACTICE_T)["ru"];
const T = PRACTICE_T;
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export type Word = { en: string; tr: string };
type Mistake = { wrong: string; right: string; tag: string };
/** «Make the phrase» from the plan's exercises (answers are shown to the student after the lesson). */
type Build = { prompt: string; answer: string };
/** Common words to fill the answer options when the lesson has only a few. */
const FILLER: Word[] = [
  { en: "house", tr: "дом" },
  { en: "water", tr: "вода" },
  { en: "friend", tr: "друг" },
  { en: "work", tr: "работа" },
  { en: "morning", tr: "утро" },
];

const norm = (s: string) => s.trim().toLowerCase().replace(/[.!?,]+$/g, "").replace(/\s+/g, " ");
function shuffle<X>(xs: X[]): X[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}
/** Four answer options (English) for one word: the word plus three others from the lesson (then common words). */
function optionsFor(w: Word, all: Word[]): string[] {
  const others = shuffle([...all, ...FILLER].filter((x) => norm(x.en) !== norm(w.en))).map((x) => x.en);
  return shuffle([w.en, ...[...new Set(others)].slice(0, 3)]);
}

/** Records practice minutes for the streak and the progress page (best effort). */
function useActivity() {
  // Starts on the first render in the browser (0 = not started yet).
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);
  return () => {
    const minutes = Math.min(30, Math.max(1, Math.round((Date.now() - started.current) / 60_000)));
    started.current = Date.now();
    void api("/me/activity", { body: { minutes } }).catch(() => undefined);
  };
}

/** Reads `?id=` (a lesson) or `?set=` (a study set from a tutor). */
export function LessonPracticeRoute({ lang }: { lang: Locale }) {
  const q = useSearchParams();
  const set = q.get("set");
  if (set) return <SetPractice key={set} id={set} lang={lang} />;
  const id = q.get("id") ?? "";
  return <LessonPractice key={id} id={id} lang={lang} />;
}

/** After a lesson: its words as cards, a guided learn mode and a short quiz (the homework the student gets by email). */
export function LessonPractice({ id, lang }: { id: string; lang: Locale }) {
  const t = T[lang];
  const [data, setData] = useState<{ b: Booking; words: Word[]; mistakes: Mistake[]; builds: Build[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"cards" | "learn" | "quiz">("cards");

  useEffect(() => {
    let off = false;
    Promise.all([
      api<Booking>(`/bookings/${id}`),
      api<{ items: LessonNote[] }>(`/bookings/${id}/notes`).catch(() => ({ items: [] as LessonNote[] })),
      api<{ plan: LessonPlan | null }>(`/bookings/${id}/plan`).catch(() => ({ plan: null })),
    ])
      .then(([b, n, p]) => {
        if (off) return;
        const seen = new Set<string>();
        const words: Word[] = [];
        for (const w of [...n.items.flatMap((x) => (x.kind === "word" ? [{ en: x.en, tr: x.tr }] : [])), ...(p.plan?.content.vocab ?? [])]) {
          if (!w.en.trim() || !w.tr.trim() || seen.has(norm(w.en))) continue;
          seen.add(norm(w.en));
          words.push({ en: w.en.trim(), tr: w.tr.trim() });
        }
        const mistakes = n.items.flatMap((x) => (x.kind === "mistake" ? [{ wrong: x.wrong, right: x.right, tag: x.tag }] : []));
        const builds = ((p.plan?.content as LessonPlanContent | undefined)?.exercises ?? []).flatMap((e) => (e.items ?? []).filter((i) => i.answer?.trim()).map((i) => ({ prompt: i.prompt, answer: i.answer })));
        setData({ b, words, mistakes, builds });
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [id, lang]);

  const back = (
    <Link href={href(lang, "/app/lessons")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      {t.back}
    </Link>
  );
  if (error) return <div className="mx-auto max-w-2xl">{back}<p className="mt-4 rounded-2xl bg-muted p-4 text-sm">{error}</p></div>;
  if (!data) return <Loader2Icon className="mx-auto mt-24 size-6 animate-spin text-muted-foreground" />;
  const { b, words, mistakes, builds } = data;
  const empty = words.length === 0 && mistakes.length === 0 && builds.length === 0;

  return (
    <div className="mx-auto max-w-2xl">
      {back}
      <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted-foreground">
        {fill(t.with, { name: b.counterpart.displayName, when: kzWhen(b.startsAt, lang) })}
        {b.plan && ` · ${b.plan.title}`}
      </p>
      {empty ? (
        <p className="mt-6 rounded-3xl bg-background p-6 text-center text-muted-foreground shadow-soft">{t.empty}</p>
      ) : (
        <>
          <div role="tablist" className="mt-5 inline-flex rounded-full bg-background p-1 shadow-soft">
            {(["cards", "learn", "quiz"] as const)
              .filter((k) => k === "quiz" || words.length > 0)
              .map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition", tab === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground")}
                >
                  {t.tabs[k]}
                </button>
              ))}
          </div>
          <div className="mt-4">
            {tab === "cards" && words.length > 0 && <Cards words={words} t={t} />}
            {tab === "learn" && words.length > 0 && <Learn words={words} t={t} />}
            {(tab === "quiz" || words.length === 0) && (
              <Quiz
                best={b.quiz && { best: b.quiz.bestScore, total: b.quiz.total, n: b.quiz.attempts }}
                save={async (score, total, missed) => {
                  const nb = await api<Booking>(`/bookings/${b.id}/quiz`, { method: "PUT", body: { score, total, missed } });
                  setData((d) => d && { ...d, b: nb });
                  return t.saved;
                }}
                backHref={href(lang, "/app/lessons")}
                words={words}
                mistakes={mistakes}
                builds={builds}
                t={t}
                lang={lang}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export function Cards({ words, t }: { words: Word[]; t: Tx }) {
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const w = words[i]!;
  const go = (d: number) => {
    setI((x) => (x + d + words.length) % words.length);
    setFlipped(false);
  };
  return (
    <div>
      <p className="text-sm text-muted-foreground">
        {i + 1} / {words.length}
      </p>
      <button
        onClick={() => setFlipped((f) => !f)}
        className="mt-2 grid min-h-56 w-full place-items-center rounded-3xl bg-background p-8 text-center shadow-soft transition hover:shadow-md"
        aria-label={t.flip}
      >
        <span>
          <span className="block text-3xl font-semibold">{flipped ? w.tr : w.en}</span>
          <span className="mt-3 block text-xs text-muted-foreground">{t.flip}</span>
        </span>
      </button>
      <div className="mt-3 flex items-center justify-between">
        <Button variant="outline" onClick={() => go(-1)}>
          {t.prev}
        </Button>
        <Button variant="ghost" onClick={() => sayAloud(w.en)} aria-label="Say">
          <Volume2Icon className="size-5" />
        </Button>
        <Button onClick={() => go(1)}>{t.next}</Button>
      </div>
    </div>
  );
}

/** Guided learn mode: every word twice (choose, then type); a wrong answer puts the word back a few places later. */
export function Learn({ words, t }: { words: Word[]; t: Tx }) {
  const done = useActivity();
  const fresh = () => shuffle(words.map((w) => ({ w, stage: 0 })));
  const [queue, setQueue] = useState(fresh);
  const [answer, setAnswer] = useState<{ ok: boolean; given: string } | null>(null);
  const [typed, setTyped] = useState("");
  const item = queue[0];
  const options = useMemo(() => (item ? optionsFor(item.w, words) : []), [item, words]);
  const progress = Math.round((words.length * 2 - queue.reduce((s, x) => s + (2 - x.stage), 0)) / (words.length * 2) * 100);

  useEffect(() => {
    if (!item) done();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, when the queue empties
  }, [item]);

  if (!item)
    return (
      <div className="rounded-3xl bg-background p-8 text-center shadow-soft">
        <CheckCircle2Icon className="mx-auto size-12 text-mint" />
        <p className="mt-3 text-lg font-semibold">{t.learned}</p>
        <Button className="mt-4" variant="outline" onClick={() => setQueue(fresh())}>
          <RotateCcwIcon className="size-4" />
          {t.again}
        </Button>
      </div>
    );

  const submit = (given: string) => setAnswer({ ok: norm(given) === norm(item.w.en), given });
  const next = () => {
    setQueue(([head, ...rest]) => {
      if (!head) return rest;
      if (answer?.ok) return head.stage + 1 >= 2 ? rest : [...rest.slice(0, 2), { ...head, stage: head.stage + 1 }, ...rest.slice(2)];
      return [...rest.slice(0, 3), head, ...rest.slice(3)];
    });
    setAnswer(null);
    setTyped("");
  };

  return (
    <div className="rounded-3xl bg-background p-6 shadow-soft">
      <p className="text-xs text-muted-foreground">{t.learnHint}</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${progress}%` }} />
      </div>
      <p className="mt-5 text-sm text-muted-foreground">{item.stage === 0 ? t.pick : t.type}</p>
      <p className="mt-1 text-2xl font-semibold">{item.w.tr}</p>
      {item.stage === 0 ? (
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <button
              key={o}
              disabled={answer !== null}
              onClick={() => submit(o)}
              className={cn(
                "min-h-12 rounded-2xl border px-4 text-left font-medium transition hover:border-brand/50",
                answer && norm(o) === norm(item.w.en) && "border-mint bg-mint-soft",
                answer && !answer.ok && o === answer.given && "border-destructive bg-destructive/10",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      ) : (
        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!answer && typed.trim()) submit(typed);
          }}
        >
          <input
            autoFocus
            value={typed}
            disabled={answer !== null}
            onChange={(e) => setTyped(e.target.value)}
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            className="h-12 min-w-0 flex-1 rounded-2xl border bg-background px-4 outline-none focus:ring-2 focus:ring-brand/40"
          />
          {!answer && <Button className="h-12">{t.check}</Button>}
        </form>
      )}
      {answer && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className={cn("flex items-center gap-1.5 font-medium", answer.ok ? "text-mint" : "text-destructive")}>
            {answer.ok ? <CheckCircle2Icon className="size-5" /> : <XCircleIcon className="size-5" />}
            {answer.ok ? t.right : fill(t.wrong, { answer: item.w.en })}
          </p>
          <Button autoFocus onClick={next}>
            {t.go}
          </Button>
        </div>
      )}
    </div>
  );
}

type Q =
  | { kind: "pick"; w: Word; options: string[] }
  | { kind: "type"; w: Word }
  | { kind: "fix"; m: Mistake; options: string[] }
  | { kind: "build"; x: Build };

/**
 * Up to 10 questions: marked mistakes («which sentence is right?»), «make the phrase» from the plan, then words
 * (choose; the last two typed).
 */
function buildQuiz(words: Word[], mistakes: Mistake[], builds: Build[]): Q[] {
  const fixes: Q[] = shuffle(mistakes).slice(0, 4).map((m) => ({ kind: "fix", m, options: shuffle([m.right, m.wrong]) }));
  const made: Q[] = shuffle(builds).slice(0, words.length ? 3 : 10 - fixes.length).map((x) => ({ kind: "build", x }));
  const ws = shuffle(words).slice(0, 10 - fixes.length - made.length);
  const typedFrom = ws.length >= 4 ? ws.length - 2 : ws.length;
  const wordQs: Q[] = ws.map((w, i) => (i >= typedFrom ? { kind: "type", w } : { kind: "pick", w, options: optionsFor(w, words) }));
  const typed = (q: Q) => Number(q.kind === "type" || q.kind === "build");
  return [...fixes, ...wordQs, ...made].sort((a, b) => typed(a) - typed(b));
}

export type Missed = { kind: "mistake"; tag: string; wrong: string; right: string } | { kind: "word"; en: string; tr: string };

export function Quiz({
  best,
  save,
  backHref,
  words,
  mistakes,
  builds,
  t,
  lang,
}: {
  /** The best result so far (n = attempts, if known). */
  best: { best: number; total: number; n?: number } | null;
  /** Saves the result; resolves to the line shown under the score. */
  save: (score: number, total: number, missed: Missed[]) => Promise<string>;
  backHref: string;
  words: Word[];
  mistakes: Mistake[];
  builds: Build[];
  t: Tx;
  lang: Locale;
}) {
  const done = useActivity();
  const [qs, setQs] = useState<Q[] | null>(null);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [current, setCurrent] = useState<{ ok: boolean; given: string } | null>(null);
  const [typed, setTyped] = useState("");
  const [saved, setSaved] = useState<string | null>(null);
  const n = Math.min(10, Math.min(4, mistakes.length) + Math.min(words.length ? 3 : 10, builds.length) + words.length);
  const finished = qs !== null && i >= qs.length;

  useEffect(() => {
    if (!finished || !qs) return;
    const missed = qs.flatMap((q, k): Missed[] =>
      answers[k] || q.kind === "build"
        ? []
        : q.kind === "fix"
          ? [{ kind: "mistake", tag: q.m.tag, wrong: q.m.wrong, right: q.m.right }]
          : [{ kind: "word", en: q.w.en, tr: q.w.tr }],
    );
    done();
    save(answers.filter(Boolean).length, qs.length, missed)
      .then(setSaved)
      .catch((err) => setSaved(errorText(err, lang)));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per finished quiz
  }, [finished]);

  if (!qs)
    return (
      <div className="rounded-3xl bg-background p-6 text-center shadow-soft">
        <p>{fill(t.quizHint, { n })}</p>
        {best && <p className="mt-1 text-sm text-muted-foreground">{fill(best.n ? t.best : t.bestOnly, { best: best.best, total: best.total, n: best.n ?? 0 })}</p>}
        <Button className="mt-4" size="lg" onClick={() => setQs(buildQuiz(words, mistakes, builds))}>
          {t.start}
        </Button>
      </div>
    );

  if (finished) {
    const score = answers.filter(Boolean).length;
    return (
      <div className="rounded-3xl bg-background p-6 shadow-soft">
        <p className="text-center text-3xl font-semibold">{fill(t.score, { score, total: qs.length })}</p>
        {saved && <p className="mt-1 text-center text-sm text-muted-foreground">{saved}</p>}
        {score < qs.length && (
          <div className="mt-4">
            <p className="font-semibold">{t.missed}</p>
            <ul className="mt-2 grid gap-1 text-sm">
              {qs.map((q, k) =>
                answers[k] ? null : (
                  <li key={k}>
                    {q.kind === "fix" ? (
                      <>
                        <s className="text-destructive/80">{q.m.wrong}</s> → <b className="font-medium text-mint">{q.m.right}</b>
                      </>
                    ) : q.kind === "build" ? (
                      <b className="font-medium">{q.x.answer}</b>
                    ) : (
                      <>
                        <b>{q.w.en}</b> — {q.w.tr}
                      </>
                    )}
                  </li>
                ),
              )}
            </ul>
          </div>
        )}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button
            variant="outline"
            onClick={() => {
              setQs(buildQuiz(words, mistakes, builds));
              setI(0);
              setAnswers([]);
              setSaved(null);
            }}
          >
            <RotateCcwIcon className="size-4" />
            {t.retry}
          </Button>
          <Link href={backHref} className={buttonVariants()}>
            {t.back}
          </Link>
        </div>
      </div>
    );
  }

  const q = qs[i]!;
  const correct = q.kind === "fix" ? q.m.right : q.kind === "build" ? q.x.answer : q.w.en;
  const submit = (given: string) => setCurrent({ ok: norm(given) === norm(correct), given });
  const next = () => {
    setAnswers((a) => [...a, current!.ok]);
    setCurrent(null);
    setTyped("");
    setI((x) => x + 1);
  };

  return (
    <div className="rounded-3xl bg-background p-6 shadow-soft">
      <p className="text-xs text-muted-foreground">{fill(t.q, { i: i + 1, n: qs.length })}</p>
      <p className="mt-3 text-sm text-muted-foreground">{q.kind === "fix" ? t.which : q.kind === "pick" ? t.pick : q.kind === "build" ? t.build : t.type}</p>
      {(q.kind === "pick" || q.kind === "type") && <p className="mt-1 text-2xl font-semibold">{q.w.tr}</p>}
      {q.kind === "build" && <p className="mt-1 text-xl font-semibold">{q.x.prompt}</p>}
      {q.kind === "type" || q.kind === "build" ? (
        <form
          className="mt-4 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!current && typed.trim()) submit(typed);
          }}
        >
          <input
            autoFocus
            value={typed}
            disabled={current !== null}
            onChange={(e) => setTyped(e.target.value)}
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            className="h-12 min-w-0 flex-1 rounded-2xl border bg-background px-4 outline-none focus:ring-2 focus:ring-brand/40"
          />
          {!current && <Button className="h-12">{t.check}</Button>}
        </form>
      ) : (
        <div className={cn("mt-4 grid gap-2", q.kind === "pick" && "sm:grid-cols-2")}>
          {q.options.map((o) => (
            <button
              key={o}
              disabled={current !== null}
              onClick={() => submit(o)}
              className={cn(
                "min-h-12 rounded-2xl border px-4 py-2 text-left font-medium transition hover:border-brand/50",
                current && norm(o) === norm(correct) && "border-mint bg-mint-soft",
                current && !current.ok && o === current.given && "border-destructive bg-destructive/10",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      )}
      {current && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <p className={cn("flex items-center gap-1.5 font-medium", current.ok ? "text-mint" : "text-destructive")}>
            {current.ok ? <CheckCircle2Icon className="size-5" /> : <XCircleIcon className="size-5" />}
            {current.ok ? t.right : fill(t.wrong, { answer: correct })}
          </p>
          <Button autoFocus onClick={next}>
            {t.go}
          </Button>
        </div>
      )}
    </div>
  );
}
