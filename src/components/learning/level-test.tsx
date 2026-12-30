"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2Icon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, type CoursePath, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { FormError } from "@/components/auth/fields";
import { useSession } from "@/components/app/session";
import { Logo } from "@/components/site/logo";
import { cn } from "@/lib/utils";

type Text = Dictionary["levelTest"];
type LevelTest = Schemas["LevelTest"];

const LETTERS = ["A", "B", "C", "D", "E", "F"];

/**
 * Level test A1–C1 (vault: 02 Ученик/Тест уровня). Intro → questions one by one → result page.
 * The API keeps an unfinished test for 24 hours and allows a new one once in 30 days.
 */
export function LevelTestScreen({ lang, t }: { lang: Locale; t: Text }) {
  const router = useRouter();
  const { refresh } = useSession();
  const [test, setTest] = useState<LevelTest | null | undefined>(undefined);
  const [choice, setChoice] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retakeAfter, setRetakeAfter] = useState<string | null>(null);
  const shownAt = useRef(0);

  const load = useCallback(async () => {
    try {
      setTest(await api<LevelTest>("/level-test"));
    } catch (err) {
      // No test yet → the intro.
      if (err instanceof ApiError && err.status === 404) setTest(null);
      else setError(errorText(err, lang));
    }
  }, [lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  useEffect(() => {
    shownAt.current = Date.now();
  }, [test?.question?.id]);

  async function start() {
    setBusy(true);
    setError(null);
    try {
      setTest(await api<LevelTest>("/level-test", { body: {} }));
    } catch (err) {
      if (err instanceof ApiError && err.code === "limit_reached" && typeof err.params.retakeAfter === "string") setRetakeAfter(err.params.retakeAfter);
      else setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  async function answer(skipped: boolean) {
    if (!test?.question) return;
    setBusy(true);
    setError(null);
    try {
      const next = await api<LevelTest>(`/level-test/${test.id}/answers`, {
        body: { questionId: test.question.id, ...(skipped ? { skipped: true } : { choice: choice! }), ms: Date.now() - shownAt.current },
      });
      setChoice(null);
      if (next.status === "finished") {
        await refresh();
        router.push(href(lang, "/app/test/result"));
        return;
      }
      setTest(next);
    } catch (err) {
      setError(errorText(err, lang));
      // The question on screen may be out of date (answered in another tab): reload it.
      if (err instanceof ApiError && err.code === "validation_failed") void load();
    } finally {
      setBusy(false);
    }
  }

  const header = (
    <header className="flex h-16 items-center gap-3 border-b bg-background px-4 sm:px-6">
      <Logo lang={lang} to="/app" />
      <span className="hidden text-sm font-medium text-muted-foreground sm:inline">· {t.title}</span>
      <Link href={href(lang, "/app")} className={cn(buttonVariants({ variant: "ghost" }), "ml-auto min-h-11")}>
        <XIcon /> {t.exit}
      </Link>
    </header>
  );

  if (test === undefined && !error) {
    return (
      <div className="min-h-dvh bg-page">
        {header}
        <div role="status" className="grid place-items-center py-24 text-muted-foreground">
          <Loader2Icon className="size-6 animate-spin" />
        </div>
      </div>
    );
  }

  const q = test?.status === "in_progress" ? test.question : null;

  return (
    <div className="min-h-dvh bg-page">
      {header}
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        {!q ? (
          <section className="rounded-3xl bg-background p-6 shadow-soft sm:p-10">
            <h1 className="text-2xl font-semibold tracking-tight">{t.introTitle}</h1>
            {test?.status === "expired" && <p className="mt-3 rounded-xl bg-sun-soft p-3 text-sm">{t.expired}</p>}
            <p className="mt-4 text-muted-foreground">{t.introText}</p>
            <p className="mt-3 text-muted-foreground">{t.introDontKnow}</p>
            <div className="mt-6">
              <FormError message={error} />
            </div>
            {retakeAfter || test?.status === "finished" ? (
              <div className="mt-6 space-y-3">
                {(retakeAfter ?? test?.result?.retakeAfter) && (
                  <p className="text-sm">
                    {t.retakeLater} <b>{kzDay(retakeAfter ?? test!.result!.retakeAfter, lang, { day: "numeric", month: "long", year: "numeric" })}</b>
                  </p>
                )}
                <Link href={href(lang, "/app/test/result")} className={buttonVariants({ size: "xl" })}>
                  {t.seeResult}
                </Link>
              </div>
            ) : (
              <Button size="xl" className="mt-6" disabled={busy} onClick={start}>
                {busy ? "…" : t.start}
              </Button>
            )}
          </section>
        ) : (
          <section aria-live="polite">
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                {t.question} {test!.progress.answered + 1} {t.of}
                {test!.progress.total}
              </span>
              <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-dark">{t.sections[q.section]}</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
              <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${Math.min(100, (test!.progress.answered / Math.max(1, test!.progress.total)) * 100)}%` }} />
            </div>
            <div className="mt-6 rounded-3xl bg-background p-6 shadow-soft sm:p-8">
              <p lang="en" className="text-xl font-medium leading-relaxed">
                {q.question}
              </p>
              <div role="radiogroup" aria-label={q.question} className="mt-6 grid gap-3">
                {q.options.map((o, i) => (
                  <button
                    key={`${q.id}-${i}`}
                    type="button"
                    role="radio"
                    aria-checked={choice === i}
                    onClick={() => setChoice(i)}
                    className={cn(
                      "flex min-h-12 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-medium transition-colors",
                      choice === i ? "border-brand bg-brand-soft text-brand-dark" : "border-border hover:border-brand/40",
                    )}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted text-xs font-semibold">{LETTERS[i]}</span>
                    <span lang="en">{o}</span>
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <FormError message={error} />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="xl" disabled={busy || choice === null} onClick={() => answer(false)}>
                  {busy ? "…" : t.answer}
                </Button>
                <Button size="xl" variant="outline" disabled={busy} onClick={() => answer(true)}>
                  {t.dontKnow}
                </Button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/** Result of the latest finished test (vault: 02 Ученик/Результат теста). */
export function LevelTestResult({ lang, t }: { lang: Locale; t: Text }) {
  const [test, setTest] = useState<LevelTest | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [path, setPath] = useState<CoursePath | null>(null);

  useEffect(() => {
    api<CoursePath>("/course/me").then(setPath, () => undefined);
    api<LevelTest>("/level-test")
      .then(setTest)
      .catch((err) => (err instanceof ApiError && err.status === 404 ? setTest(null) : setError(errorText(err, lang))));
  }, [lang]);

  if (error) return <FormError message={error} />;
  if (test === undefined) {
    return (
      <div role="status" className="grid place-items-center py-24 text-muted-foreground">
        <Loader2Icon className="size-6 animate-spin" />
      </div>
    );
  }
  const r = test?.status === "finished" ? test.result : null;
  if (!r) {
    return (
      <div className="mx-auto max-w-md py-16 text-center">
        <p className="text-muted-foreground">{t.introTitle}</p>
        <Link href={href(lang, "/app/test")} className={cn(buttonVariants({ size: "xl" }), "mt-6")}>
          {test?.status === "in_progress" ? t.resume : t.start}
        </Link>
      </div>
    );
  }
  const level = t.levels[r.level];
  const course = path?.courses.find((c) => c.id === path.course.id);

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-4">
      <section className="rounded-3xl bg-background p-6 text-center shadow-soft sm:p-10">
        <p className="text-sm text-muted-foreground">{t.resultTitle}</p>
        <p className="mt-2 text-4xl font-semibold tracking-tight text-brand">{level.name}</p>
        <p className="mx-auto mt-4 max-w-md text-muted-foreground">{level.text}</p>
        {course && (
          <p className="mx-auto mt-5 max-w-md rounded-2xl bg-mint-soft px-4 py-3 font-medium">
            {t.built.replace("{course}", course.title[lang]).replace("{n}", String(course.total))}
          </p>
        )}
        <Link href={href(lang, "/app/course")} className={cn(buttonVariants({ size: "xl" }), "mt-5 w-full sm:w-auto")}>
          {t.startCourse}
        </Link>
      </section>

      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="font-semibold">{t.scoresTitle}</h2>
        <ul className="mt-4 space-y-3">
          {Object.entries(r.scores).map(([section, pct]) => (
            <li key={section}>
              <div className="flex justify-between text-sm">
                <span>{t.sections[section as keyof Text["sections"]] ?? section}</span>
                <span className="tabular-nums text-muted-foreground">{pct}%</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full bg-brand" style={{ width: `${pct}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      {r.weakTags.length > 0 && (
        <section className="rounded-3xl bg-background p-6 shadow-soft">
          <h2 className="font-semibold">{t.weakTitle}</h2>
          <ul className="mt-4 space-y-2">
            {r.weakTags.map((tag) => (
              <li key={tag} className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-page px-4 py-3">
                <span lang="en" className="font-medium">
                  {tag}
                </span>
                <Link href={`${href(lang, "/app/games")}?topic=${encodeURIComponent(tag)}`} className={cn(buttonVariants({ variant: "outline" }), "min-h-10")}>
                  {t.weakGame}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link href={href(lang, "/app/tutors")} className={buttonVariants({ size: "xl", variant: "outline" })}>
          {t.trialLesson}
        </Link>
        <Link href={href(lang, "/app")} className={buttonVariants({ size: "xl", variant: "ghost" })}>
          {t.home}
        </Link>
      </div>
    </div>
  );
}
