"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeftIcon, BookOpenIcon, CheckIcon, Gamepad2Icon, PenLineIcon, PlayIcon, PresentationIcon, Volume2Icon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type Booking, type LessonPlan, type LessonPlanContent } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { GAMES } from "@/lib/lesson-games";
import { offsetIn, sayAloud, tagName, type LessonNote, type LessonsTogether } from "@/lib/lesson-notes";
import { cn } from "@/lib/utils";
import { kzDay, kzWhen } from "@/lib/kz-time";
import { Avatar } from "./my-lessons";
import { BoardSurface } from "./whiteboard";
import type { LessonRecording } from "./recording";

const T = {
  ru: {
    title: "Конспект урока",
    back: "Мои уроки",
    with: "с",
    all: "Все уроки с",
    recording: "Запись урока",
    part: "Часть",
    moments: "Моменты урока — нажмите, чтобы перейти",
    momentsNoVideo: "Что было на уроке",
    min: "мин",
    words: "Слова урока",
    boards: "Доска урока",
    board: "Доска",
    wordsNote: "Эти слова уже в «Мои слова» — они придут на повторение.",
    review: "Повторить",
    mistakes: "Мои ошибки на уроке",
    grammar: "Грамматика урока",
    exercises: "Упражнения",
    check: "Проверить",
    again: "Ещё раз",
    right: "верно",
    games: "Игры на уроке",
    slides: "Слайды урока",
    stage: "Этап",
    stages: ["Разогрев", "Новая тема", "Практика", "Разговор", "Итог"],
    slide: "Слайд",
    word: "Слово",
    mistake: "Ошибка",
    game: "Игра",
    empty: "На этом уроке преподаватель ничего не отметил. Слова, ошибки и игры появятся здесь, когда преподаватель отметит их во время урока.",
    error: "Не удалось открыть конспект.",
    lessons: "Уроки",
    allWords: "Все слова",
    allMistakes: "Все ошибки",
    open: "Конспект",
    noTopic: "Урок без плана",
    countLessons: ["урок", "урока", "уроков"],
    countWords: ["слово", "слова", "слов"],
    countMistakes: ["ошибка", "ошибки", "ошибок"],
    together: "Всё, что вы прошли вместе",
  },
  kk: {
    title: "Сабақ конспектісі",
    back: "Менің сабақтарым",
    with: "",
    all: "Барлық сабақтар:",
    recording: "Сабақ жазбасы",
    part: "Бөлім",
    moments: "Сабақ сәттері — өту үшін басыңыз",
    momentsNoVideo: "Сабақта не болды",
    min: "мин",
    words: "Сабақ сөздері",
    boards: "Сабақ тақтасы",
    board: "Тақта",
    wordsNote: "Бұл сөздер «Менің сөздерім» бөлімінде — қайталауға келеді.",
    review: "Қайталау",
    mistakes: "Сабақтағы қателерім",
    grammar: "Сабақ грамматикасы",
    exercises: "Жаттығулар",
    check: "Тексеру",
    again: "Қайта",
    right: "дұрыс",
    games: "Сабақтағы ойындар",
    slides: "Сабақ слайдтары",
    stage: "Кезең",
    stages: ["Жылыну", "Жаңа тақырып", "Жаттығу", "Сөйлесу", "Қорытынды"],
    slide: "Слайд",
    word: "Сөз",
    mistake: "Қате",
    game: "Ойын",
    empty: "Бұл сабақта мұғалім ештеңе белгілемеді. Сөздер, қателер мен ойындар мұғалім оларды сабақ кезінде белгілегенде осында шығады.",
    error: "Конспектіні ашу мүмкін болмады.",
    lessons: "Сабақтар",
    allWords: "Барлық сөздер",
    allMistakes: "Барлық қателер",
    open: "Конспект",
    noTopic: "Жоспарсыз сабақ",
    countLessons: ["сабақ", "сабақ", "сабақ"],
    countWords: ["сөз", "сөз", "сөз"],
    countMistakes: ["қате", "қате", "қате"],
    together: "Бірге өткеннің бәрі",
  },
};
type Text = (typeof T)["ru"];

const card = "rounded-3xl bg-background p-5 shadow-soft sm:p-6";
/** "1 слово", "3 слова", "5 слов" (Kazakh does not change the word). */
const plural = (n: number, forms: string[]) => {
  const m10 = n % 10;
  const m100 = n % 100;
  const i = m10 === 1 && m100 !== 11 ? 0 : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 1 : 2;
  return `${n} ${forms[i]}`;
};
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** `?id=<lesson>` → one lesson's page; `?with=<person>` → everything with one tutor (or student). */
export function LessonNotesRoute({ lang }: { lang: Locale }) {
  const q = useSearchParams();
  const id = q.get("id");
  const other = q.get("with");
  if (other) return <Together otherId={other} lang={lang} />;
  if (id) return <OneLesson id={id} lang={lang} />;
  return <Failed lang={lang} text={T[lang].error} />;
}

function Failed({ lang, text }: { lang: Locale; text: string }) {
  return (
    <div className="mx-auto max-w-3xl">
      <BackLink lang={lang} />
      <p role="alert" className={cn(card, "mt-4 text-destructive")}>
        {text}
      </p>
    </div>
  );
}

function BackLink({ lang }: { lang: Locale }) {
  return (
    <Link href={href(lang, "/app/lessons")} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      {T[lang].back}
    </Link>
  );
}

type Loaded = { booking: Booking; notes: LessonNote[]; plan: LessonPlan | null; recordings: LessonRecording[] };

/** «Конспект урока»: one lesson — recording with bookmarks, words, mistakes, grammar with exercises, games, slides. */
function OneLesson({ id, lang }: { id: string; lang: Locale }) {
  const t = T[lang];
  const [data, setData] = useState<Loaded | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let off = false;
    Promise.all([
      api<Booking>(`/bookings/${id}`),
      api<{ items: LessonNote[] }>(`/bookings/${id}/notes`),
      api<{ plan: LessonPlan | null }>(`/bookings/${id}/plan`),
      api<{ items: LessonRecording[] }>(`/bookings/${id}/recordings`).catch(() => ({ items: [] })),
    ])
      .then(([booking, notes, plan, recs]) => {
        if (!off) setData({ booking, notes: notes.items, plan: plan.plan, recordings: recs.items.filter((r) => r.status === "ready") });
      })
      .catch((e) => !off && setError(errorText(e, lang)));
    return () => {
      off = true;
    };
  }, [id, lang]);

  if (error) return <Failed lang={lang} text={`${t.error} ${error}`} />;
  if (!data) return <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-3xl bg-background/60" />;

  const { booking: b, notes, plan, recordings } = data;
  const words = notes.flatMap((n) => (n.kind === "word" ? [n] : []));
  const mistakes = notes.flatMap((n) => (n.kind === "mistake" ? [n] : []));
  const games = notes.flatMap((n) => (n.kind === "game" ? [n] : []));
  const boards = notes.flatMap((n) => (n.kind === "board" && n.items.length ? [n] : [])).sort((a, b) => a.board - b.board);
  const c = plan?.content as LessonPlanContent | undefined;
  const slides = c?.slides ?? [];
  const nothing = !notes.length && !c?.grammar && !slides.length && !recordings.length;
  const other = b.counterpart.displayName;

  return (
    <div className="mx-auto grid max-w-3xl gap-4">
      <BackLink lang={lang} />
      <header className={cn(card, "flex items-center gap-4")}>
        <Avatar name={other} className="size-14 text-xl" />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">
            {t.title} · {kzWhen(b.startsAt, lang)}
          </p>
          <h1 className="mt-0.5 text-xl font-semibold sm:text-2xl">{b.plan?.title ?? t.noTopic}</h1>
          <Link href={`${href(lang, "/app/lessons/notes")}?with=${b.counterpart.id}`} className="mt-1 inline-block text-sm font-medium text-brand hover:underline">
            {t.all} {other} →
          </Link>
        </div>
      </header>

      {nothing && <p className={cn(card, "text-muted-foreground")}>{t.empty}</p>}

      {boards.length > 0 && (
        <section className={card}>
          <h2 className="flex items-center gap-2 font-semibold">
            <PenLineIcon className="size-5 text-brand" />
            {t.boards}
          </h2>
          <div className={cn("mt-3 grid gap-3", boards.length > 1 && "sm:grid-cols-2")}>
            {boards.map((bd) => (
              <figure key={bd.id} className="overflow-hidden rounded-2xl ring-1 ring-border">
                <div className="aspect-video">
                  <BoardSurface items={bd.items} />
                </div>
                {boards.length > 1 && (
                  <figcaption className="border-t bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
                    {t.board} {bd.board + 1}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      <Moments notes={notes.filter((n) => n.kind !== "board")} recordings={recordings} bookingId={b.id} startsAt={b.startsAt} lang={lang} />

      {words.length > 0 && (
        <section className={card}>
          <h2 className="font-semibold">{t.words}</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {words.map((w) => (
              <li key={w.id} className="flex items-center gap-3 rounded-2xl bg-muted/50 px-3 py-2.5">
                <button onClick={() => sayAloud(w.en)} aria-label="🔊" className="grid size-9 shrink-0 place-items-center rounded-full bg-background text-brand hover:bg-brand-soft">
                  <Volume2Icon className="size-4" />
                </button>
                <span className="min-w-0">
                  <b className="block font-semibold">{w.en}</b>
                  <span className="text-sm text-muted-foreground">{w.tr}</span>
                </span>
              </li>
            ))}
          </ul>
          {b.myRole === "student" && (
            <p className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              {t.wordsNote}
              <Link href={href(lang, "/app/review")} className="font-medium text-brand hover:underline">
                {t.review} →
              </Link>
            </p>
          )}
        </section>
      )}

      {mistakes.length > 0 && (
        <section className={card}>
          <h2 className="font-semibold">{t.mistakes}</h2>
          <ul className="mt-3 grid gap-2">
            {mistakes.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-muted/50 px-3 py-2.5">
                <s className="text-destructive/80">{m.wrong}</s>
                <span className="text-muted-foreground">→</span>
                <b className="font-medium text-success">{m.right}</b>
                <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">{tagName(m.tag, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {c?.grammar && (
        <section className={card}>
          <h2 className="flex items-center gap-2 font-semibold">
            <BookOpenIcon className="size-5 text-brand" />
            {t.grammar}: {c.grammar.title}
          </h2>
          {(c.grammar.explain[lang] || c.grammar.explain.ru) && <p className="mt-2 whitespace-pre-line text-muted-foreground">{c.grammar.explain[lang] || c.grammar.explain.ru}</p>}
          {(c.grammar.examples ?? []).length > 0 && (
            <ul className="mt-3 grid gap-1.5">
              {(c.grammar.examples ?? []).map((e) => (
                <li key={e} className="flex items-center gap-2">
                  <button onClick={() => sayAloud(e)} aria-label="🔊" className="text-brand">
                    <Volume2Icon className="size-4" />
                  </button>
                  <span className="italic">{e}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {c?.exercises?.some((e) => (e.items ?? []).some((i) => i.answer)) && (
        <section className={card}>
          <h2 className="font-semibold">{t.exercises}</h2>
          <div className="mt-3 grid gap-5">
            {(c.exercises ?? []).map((e, i) => (
              <Exercise key={i} instruction={e.instruction} items={e.items ?? []} t={t} />
            ))}
          </div>
        </section>
      )}

      {games.length > 0 && (
        <section className={card}>
          <h2 className="flex items-center gap-2 font-semibold">
            <Gamepad2Icon className="size-5 text-brand" />
            {t.games}: {games.filter((g) => g.correct).length} / {games.length}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {games.map((g) => (
              <li key={g.id} className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-sm", g.correct ? "bg-mint-soft text-success" : "bg-muted text-muted-foreground")}>
                {g.correct ? <CheckIcon className="size-3.5" /> : <XIcon className="size-3.5" />}
                {GAMES.find((x) => x.kind === g.game)?.name[lang]}: {g.prompt.split("|").join(", ")}
              </li>
            ))}
          </ul>
        </section>
      )}

      {slides.length > 0 && (
        <details className={card}>
          <summary className="cursor-pointer font-semibold">
            {t.slides} ({slides.length})
          </summary>
          <ol className="mt-3 grid gap-3">
            {slides.map((s, i) => (
              <li key={i} className="rounded-2xl bg-muted/50 p-3">
                <b className="font-semibold">
                  {i + 1}. {s.title}
                </b>
                {(s.lines ?? []).length > 0 && (
                  <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
                    {(s.lines ?? []).map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}

/**
 * The recording (if any) with the lesson's moments under it: tapping a moment jumps the video there.
 * Without a recording the same moments show as "minute of the lesson".
 */
function Moments({
  notes,
  recordings,
  bookingId,
  startsAt,
  lang,
}: {
  notes: LessonNote[];
  recordings: LessonRecording[];
  bookingId: string;
  startsAt: string;
  lang: Locale;
}) {
  const t = T[lang];
  const [part, setPart] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const pending = useRef<number | null>(null);
  const rec = recordings[part];

  const label = (n: LessonNote) => {
    switch (n.kind) {
      case "word":
        return { icon: "Aa", text: `${n.en} — ${n.tr}`, tone: "bg-brand-soft text-brand-dark" };
      case "mistake":
        return { icon: "✎", text: `${n.wrong} → ${n.right}`, tone: "bg-red-50 text-red-800" };
      case "slide":
        return { icon: <PresentationIcon className="size-3.5" />, text: `${t.slide} ${n.index + 1}: ${n.title}`, tone: "bg-muted" };
      case "stage":
        return { icon: "▸", text: `${t.stage}: ${t.stages[n.index] ?? n.index + 1}`, tone: "bg-muted" };
      case "game":
        return { icon: <Gamepad2Icon className="size-3.5" />, text: `${GAMES.find((g) => g.kind === n.game)?.name[lang] ?? t.game} ${n.correct ? "✓" : "✗"}`, tone: "bg-muted" };
      case "board":
        return { icon: <PenLineIcon className="size-3.5" />, text: `${t.board} ${n.board + 1}`, tone: "bg-muted" };
    }
  };

  const items = useMemo(
    () =>
      notes.map((n) => {
        // Which part of the recording holds this moment, and where in it.
        let where: { part: number; sec: number } | null = null;
        recordings.forEach((r, i) => {
          const s = offsetIn(r, n.at);
          if (where === null && s !== null) where = { part: i, sec: s };
        });
        return { n, where: where as { part: number; sec: number } | null, lessonMin: Math.max(0, Math.round((new Date(n.at).getTime() - new Date(startsAt).getTime()) / 60_000)) };
      }),
    [notes, recordings, startsAt],
  );

  function jump(to: { part: number; sec: number }) {
    if (to.part !== part) {
      pending.current = to.sec;
      setPart(to.part);
      return;
    }
    const v = video.current;
    if (!v) return;
    v.currentTime = to.sec;
    void v.play().catch(() => undefined);
    v.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  if (!notes.length && !recordings.length) return null;
  return (
    <section className={card}>
      {rec && (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="font-semibold">{t.recording}</h2>
            {recordings.length > 1 &&
              recordings.map((r, i) => (
                <button key={r.id} onClick={() => setPart(i)} className={cn("rounded-full px-3 py-1 text-xs font-medium", i === part ? "bg-brand text-white" : "bg-muted")}>
                  {t.part} {i + 1}
                </button>
              ))}
          </div>
          <video
            key={rec.id}
            ref={video}
            src={`/api/v1/bookings/${bookingId}/recordings/${rec.id}/file`}
            controls
            preload="metadata"
            onLoadedMetadata={(e) => {
              if (pending.current === null) return;
              e.currentTarget.currentTime = pending.current;
              pending.current = null;
              void e.currentTarget.play().catch(() => undefined);
            }}
            className="aspect-video w-full rounded-2xl bg-black"
          />
        </>
      )}
      {items.length > 0 && (
        <>
          <h3 className={cn("text-sm font-medium text-muted-foreground", rec && "mt-4")}>{rec ? t.moments : t.momentsNoVideo}</h3>
          <ol className="mt-2 grid gap-1.5">
            {items.map(({ n, where, lessonMin }) => {
              const l = label(n);
              const body = (
                <>
                  <span className="w-12 shrink-0 text-xs text-muted-foreground tabular-nums">{where ? mmss(where.sec) : `${lessonMin} ${t.min}`}</span>
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold", l.tone)}>{l.icon}</span>
                  <span className="min-w-0 truncate text-sm">{l.text}</span>
                  {where && <PlayIcon className="ml-auto size-4 shrink-0 text-brand opacity-0 transition group-hover:opacity-100" />}
                </>
              );
              return (
                <li key={n.id}>
                  {where ? (
                    <button onClick={() => jump(where)} className="group flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-muted">
                      {body}
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 px-2 py-1.5">{body}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </>
      )}
    </section>
  );
}

/** One exercise from the plan: type the answers, then check (answers come from the API only after the lesson). */
function Exercise({ instruction, items, t }: { instruction: string; items: { prompt: string; answer: string }[]; t: Text }) {
  const [vals, setVals] = useState<string[]>(() => items.map(() => ""));
  const [checked, setChecked] = useState(false);
  const norm = (s: string) => s.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").replace(/[.!?]$/, "");
  const ok = (i: number) => norm(vals[i] ?? "") === norm(items[i]!.answer);
  const score = items.filter((_, i) => ok(i)).length;
  return (
    <div>
      <p className="text-sm font-medium">{instruction}</p>
      <ol className="mt-2 grid gap-2">
        {items.map((it, i) => (
          <li key={i} className="grid gap-1 sm:grid-cols-[1fr_14rem] sm:items-center sm:gap-3">
            <span>
              {i + 1}. {it.prompt}
            </span>
            <span className="flex items-center gap-2">
              <input
                value={vals[i]}
                onChange={(e) => (setChecked(false), setVals((v) => v.map((x, j) => (j === i ? e.target.value : x))))}
                className={cn(
                  "h-10 min-w-0 flex-1 rounded-xl border bg-background px-3 outline-none focus:ring-2 focus:ring-brand/40",
                  checked && (ok(i) ? "border-success bg-mint-soft" : "border-destructive/60 bg-red-50"),
                )}
              />
              {checked && !ok(i) && <span className="shrink-0 text-sm font-medium text-success">{it.answer}</span>}
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center gap-3">
        <button onClick={() => setChecked(true)} className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
          {t.check}
        </button>
        {checked && (
          <>
            <span className="text-sm font-medium">
              {score} / {items.length} {t.right}
            </span>
            <button onClick={() => (setVals(items.map(() => "")), setChecked(false))} className="text-sm text-muted-foreground hover:text-foreground">
              {t.again}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

/** «Все уроки с …»: every lesson with one person, all words and all mistakes together. */
function Together({ otherId, lang }: { otherId: string; lang: Locale }) {
  const t = T[lang];
  const [data, setData] = useState<LessonsTogether | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let off = false;
    api<LessonsTogether>(`/bookings/together?with=${encodeURIComponent(otherId)}`)
      .then((r) => !off && setData(r))
      .catch((e) => !off && setError(errorText(e, lang)));
    return () => {
      off = true;
    };
  }, [otherId, lang]);

  if (error) return <Failed lang={lang} text={`${t.error} ${error}`} />;
  if (!data) return <div className="mx-auto h-64 max-w-3xl animate-pulse rounded-3xl bg-background/60" />;
  const name = data.person.displayName;
  const shown = data.lessons.filter((l) => !l.status.startsWith("cancelled"));

  return (
    <div className="mx-auto grid max-w-3xl gap-4">
      <BackLink lang={lang} />
      <header className={cn(card, "flex items-center gap-4")}>
        <Avatar name={name} className="size-14 text-xl" />
        <div>
          <h1 className="text-xl font-semibold sm:text-2xl">
            {t.all} {name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t.together}: {plural(shown.length, t.countLessons)} · {plural(data.words.length, t.countWords)} · {plural(data.mistakes.length, t.countMistakes)}
          </p>
        </div>
      </header>

      {data.words.length > 0 && (
        <section className={card}>
          <h2 className="font-semibold">
            {t.allWords} ({data.words.length})
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {data.words.map((w) => (
              <li key={w.id}>
                <button onClick={() => sayAloud(w.en)} className="flex items-center gap-1.5 rounded-full bg-muted/60 px-3 py-1.5 text-sm hover:bg-brand-soft">
                  <Volume2Icon className="size-3.5 text-brand" />
                  <b className="font-medium">{w.en}</b>
                  <span className="text-muted-foreground">{w.tr}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data.mistakes.length > 0 && (
        <section className={card}>
          <h2 className="font-semibold">
            {t.allMistakes} ({data.mistakes.length})
          </h2>
          <ul className="mt-3 grid gap-2">
            {data.mistakes.map((m) => (
              <li key={m.id} className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl bg-muted/50 px-3 py-2.5">
                <s className="text-destructive/80">{m.wrong}</s>
                <span className="text-muted-foreground">→</span>
                <b className="font-medium text-success">{m.right}</b>
                <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-xs text-muted-foreground">{tagName(m.tag, lang)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={card}>
        <h2 className="font-semibold">{t.lessons}</h2>
        <ul className="mt-3 grid gap-2">
          {shown.map((l) => (
            <li key={l.id}>
              <Link href={`${href(lang, "/app/lessons/notes")}?id=${l.id}`} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-muted">
                <span className="w-28 shrink-0 text-sm text-muted-foreground">{kzDay(l.startsAt, lang, { day: "numeric", month: "long" })}</span>
                <span className="min-w-0 flex-1 truncate font-medium">{l.topic ?? t.noTopic}</span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {plural(l.words, t.countWords)} · {plural(l.mistakes, t.countMistakes)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
