"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon, CheckIcon, FlagIcon, PlusIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/ru";
import type { TutorLessonView } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fmtClock, useMounted } from "./helpers";
import { Avatar } from "./my-lessons";
import { summaryKey, type Mistake, type TutorSummary } from "./tutor-room";

type T = Dictionary["app"]["after"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Tutor's summary right after a live lesson (spec: 03 Преподаватель/После урока). */
export function TutorAfter(props: { lesson: TutorLessonView; t: T; roomHref: string; homeHref: string }) {
  // The lesson's marked mistakes and words come from sessionStorage → browser only.
  const mounted = useMounted();
  if (!mounted) return <div className="min-h-dvh bg-page" />;
  return <After {...props} />;
}

function readSummary(id: string): TutorSummary {
  try {
    const s = JSON.parse(sessionStorage.getItem(summaryKey(id)) ?? "null");
    if (s) return s;
  } catch {}
  return { elapsed: 0, mistakes: [], words: [], recorded: false };
}

function After({ lesson, t, roomHref, homeHref }: { lesson: TutorLessonView; t: T; roomHref: string; homeHref: string }) {
  const [summary] = useState(() => readSummary(lesson.id));
  const [checks, setChecks] = useState<boolean[]>(() => lesson.checklist.map(() => false));
  const [goal, setGoal] = useState<number | null>(null);
  const [mistakes, setMistakes] = useState<Mistake[]>(summary.mistakes);
  const [picked, setPicked] = useState<number[]>(() => summary.mistakes.slice(0, 3).map((_, i) => i));
  const [said, setSaid] = useState("");
  const [correct, setCorrect] = useState("");
  const [hw, setHw] = useState(0);
  const [note, setNote] = useState("");
  const [comment, setComment] = useState("");
  const [review, setReview] = useState(false);
  const [given, setGiven] = useState(false);
  const [problemOpen, setProblemOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const say = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2600);
  };

  const togglePick = (i: number) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < 3 ? [...p, i] : p));

  function addMistake(e: React.FormEvent) {
    e.preventDefault();
    if (!said.trim()) return;
    const i = mistakes.length;
    setMistakes((m) => [...m, { type: "—", said: said.trim(), correct: correct.trim() }]);
    setPicked((p) => (p.length < 3 ? [...p, i] : p));
    setSaid("");
    setCorrect("");
  }

  const card = "rounded-3xl bg-background p-5 shadow-soft sm:p-6";
  const h = "font-semibold";

  if (done)
    return (
      <div className="grid min-h-dvh place-items-center bg-page p-4">
        <div className="max-w-md text-center">
          <CheckCircle2Icon className="mx-auto size-14 text-mint" />
          <p className="mt-4 text-lg font-semibold">{t.done}</p>
          <Link href={homeHref} className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
            OK
          </Link>
        </div>
      </div>
    );

  return (
    <div className="min-h-dvh bg-page px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-3xl">
        <Link href={roomHref} className="text-sm text-muted-foreground hover:text-foreground">
          ← {t.back}
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
          <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">
            {fill(t.lessonLength, { time: fmtClock(summary.elapsed) })}
          </span>
        </div>
        <p className="mt-1 text-muted-foreground">{t.subtitle}</p>

        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-background px-4 py-3 shadow-soft">
          <Avatar name={lesson.student?.name ?? "?"} className="size-10" />
          <div className="min-w-0">
            <p className="font-medium">
              {lesson.student?.name} {lesson.student && <span className="text-muted-foreground">· {lesson.student.level}</span>}
            </p>
            <p className="truncate text-sm text-muted-foreground">{lesson.topic}</p>
          </div>
        </div>

        <div className="mt-5 grid gap-4">
          {/* Checklist + goal */}
          <section className={card}>
            {lesson.checklist.length > 0 && (
              <>
                <h2 className={h}>{t.checklist}</h2>
                <ul className="mt-3 grid gap-2">
                  {lesson.checklist.map((c, i) => (
                    <li key={c}>
                      <button
                        onClick={() => setChecks((cs) => cs.map((v, j) => (j === i ? !v : v)))}
                        aria-pressed={checks[i]}
                        className="flex w-full items-center gap-3 rounded-xl px-1 py-1 text-left text-sm"
                      >
                        <span
                          className={cn(
                            "grid size-5 shrink-0 place-items-center rounded-md border",
                            checks[i] ? "border-mint bg-mint text-white" : "border-input",
                          )}
                        >
                          {checks[i] && <CheckIcon className="size-3.5" />}
                        </span>
                        {c}
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h2 className={cn(h, lesson.checklist.length > 0 && "mt-5")}>{t.goalDone}</h2>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {t.goalOptions.map((g, i) => (
                <button
                  key={g}
                  onClick={() => setGoal(i)}
                  aria-pressed={goal === i}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-sm font-medium transition",
                    goal === i ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          </section>

          {/* Mistakes */}
          <section className={card}>
            <h2 className={h}>{t.mistakes}</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{mistakes.length ? t.mistakesHint : t.noMistakes}</p>
            <ul className="mt-3 grid gap-2">
              {mistakes.map((m, i) => (
                <li key={i}>
                  <button
                    onClick={() => togglePick(i)}
                    aria-pressed={picked.includes(i)}
                    className={cn(
                      "flex w-full flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition",
                      picked.includes(i) ? "border-brand bg-brand-soft/50" : "hover:bg-muted",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-5 shrink-0 place-items-center rounded-md border",
                        picked.includes(i) ? "border-brand bg-brand text-white" : "border-input",
                      )}
                    >
                      {picked.includes(i) && <CheckIcon className="size-3.5" />}
                    </span>
                    {m.type !== "—" && <span className="rounded bg-muted px-1.5 py-0.5 text-xs">{m.type}</span>}
                    <s className="text-destructive/80">{m.said}</s>
                    {m.correct && <b className="font-medium text-mint">→ {m.correct}</b>}
                  </button>
                </li>
              ))}
            </ul>
            <form onSubmit={addMistake} className="mt-3 flex flex-wrap gap-2">
              <input
                value={said}
                onChange={(e) => setSaid(e.target.value)}
                placeholder="I from Almaty"
                className="h-10 min-w-0 flex-1 rounded-xl border px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
              />
              <input
                value={correct}
                onChange={(e) => setCorrect(e.target.value)}
                placeholder="I am from Almaty"
                className="h-10 min-w-0 flex-1 rounded-xl border px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
              />
              <button type="submit" className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
                <PlusIcon className="size-4" />
                {t.addMistake}
              </button>
            </form>
            {summary.words.length > 0 && (
              <>
                <h3 className="mt-5 text-sm font-semibold">{t.words}</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {summary.words.map((w) => (
                    <span key={w.en} className="rounded-full bg-mint-soft px-2.5 py-1 text-xs">
                      <b className="font-medium">{w.en}</b> {w.tr && <span className="text-muted-foreground">— {w.tr}</span>}
                    </span>
                  ))}
                </div>
              </>
            )}
          </section>

          {/* Homework */}
          {lesson.homework.length > 0 && (
            <section className={card}>
              <h2 className={h}>{t.homework}</h2>
              <div className="mt-3 grid gap-2">
                {lesson.homework.map((o, i) => (
                  <button
                    key={o}
                    onClick={() => setHw(i)}
                    role="radio"
                    aria-checked={hw === i}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left text-sm transition",
                      hw === i ? "border-brand bg-brand-soft/50" : "hover:bg-muted",
                    )}
                  >
                    <span className={cn("size-4 shrink-0 rounded-full border-2", hw === i ? "border-[5px] border-brand" : "border-input")} />
                    {o}
                  </button>
                ))}
              </div>
              <button
                onClick={() => (setGiven(true), say(t.given))}
                disabled={given}
                className={cn(buttonVariants({ variant: given ? "outline" : "default" }), "mt-4 h-10 px-5")}
              >
                {given && <CheckIcon className="size-4" />}
                {given ? t.given : t.give}
              </button>
            </section>
          )}

          {/* Notes */}
          <section className={card}>
            <label className="grid gap-1.5">
              <span className={h}>{t.comment}</span>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
                className="resize-none rounded-2xl border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
              />
            </label>
            <label className="mt-4 grid gap-1.5">
              <span className={h}>
                {t.privateNote} <span className="text-sm font-normal text-muted-foreground">· {t.privateHint}</span>
              </span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={2}
                className="resize-none rounded-2xl border bg-sun-soft/40 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
              />
            </label>
            {summary.recorded && (
              <button onClick={() => setReview((r) => !r)} aria-pressed={review} className="mt-4 flex items-start gap-3 text-left text-sm">
                <span
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border",
                    review ? "border-brand bg-brand text-white" : "border-input",
                  )}
                >
                  {review && <CheckIcon className="size-3.5" />}
                </span>
                <span>
                  <b className="font-medium">{t.review}</b>
                  <span className="block text-muted-foreground">{t.reviewHint}</span>
                </span>
              </button>
            )}
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => setDone(true)} className={cn(buttonVariants({ size: "xl" }), "px-8")}>
              {t.saveAll}
            </button>
            <div className="relative ml-auto">
              <button
                onClick={() => setProblemOpen((o) => !o)}
                className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive"
              >
                <FlagIcon className="size-4" />
                {t.problem}
              </button>
              {problemOpen && (
                <div className="absolute right-0 bottom-8 z-10 grid w-60 gap-1 rounded-2xl bg-background p-2 shadow-xl ring-1 ring-black/5">
                  {t.problems.map((p) => (
                    <button
                      key={p}
                      onClick={() => (setProblemOpen(false), say(t.problemSent))}
                      className="rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <p className="pb-6 text-xs text-muted-foreground">{t.demo}</p>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
