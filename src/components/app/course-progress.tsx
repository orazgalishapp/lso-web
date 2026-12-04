"use client";

import Link from "next/link";
import { ArrowRightIcon, CheckIcon, PlayIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { LessonSummary } from "@/lib/lessons";
import { buttonVariants } from "@/components/ui/button";
import { useDoneLessons } from "@/components/lesson-board/progress";
import { cn } from "@/lib/utils";

const lessonHref = (lang: Locale, id: string) => href(lang, `/app/lesson/${id}`);

/** Home: «Продолжить обучение» — the first lesson the student hasn't finished yet. */
export function ContinueCard({
  lang,
  lessons,
  text,
  face,
}: {
  lang: Locale;
  lessons: LessonSummary[];
  text: Dictionary["app"]["home"];
  face: string;
}) {
  const done = useDoneLessons();
  const next = lessons.find((l) => !done.includes(l.lso_lesson));
  const count = lessons.filter((l) => done.includes(l.lso_lesson)).length;
  const pct = Math.round((count / Math.max(lessons.length, 1)) * 100);

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-background p-6 shadow-soft sm:flex-row sm:items-center">
      <div
        className="size-20 shrink-0 rounded-2xl bg-cover bg-center ring-4 ring-ai-soft"
        style={{ backgroundImage: `url(${face})` }}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-muted-foreground">{text.continueTitle}</p>
        {next ? (
          <>
            <h2 className="mt-1 text-xl font-semibold">
              {next.lso_lesson} · {next.title_en}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">{text.withTeacher}</p>
          </>
        ) : (
          <h2 className="mt-1 text-xl font-semibold">{text.allDone}</h2>
        )}
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-mint transition-all" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {count}/{lessons.length}
          </span>
        </div>
      </div>
      {next && (
        <Link href={lessonHref(lang, next.lso_lesson)} className={buttonVariants({ size: "xl" })}>
          <PlayIcon className="size-4" />
          {count ? text.continueCta : text.startCta}
        </Link>
      )}
    </div>
  );
}

/** Programme: the lessons of a module, with ✓ for finished ones and «Следующий» on the next one. */
export function LessonList({
  lang,
  lessons,
  text,
}: {
  lang: Locale;
  lessons: LessonSummary[];
  text: Dictionary["app"]["course"];
}) {
  const done = useDoneLessons();
  const nextId = lessons.find((l) => !done.includes(l.lso_lesson))?.lso_lesson;

  return (
    <ol className="grid gap-3">
      {lessons.map((l) => {
        const isDone = done.includes(l.lso_lesson);
        const isNext = l.lso_lesson === nextId;
        return (
          <li key={l.lso_lesson}>
            <Link
              href={lessonHref(lang, l.lso_lesson)}
              className={cn(
                "group flex items-center gap-4 rounded-2xl bg-background p-4 shadow-soft ring-1 ring-transparent transition hover:ring-brand/30",
                isNext && "ring-brand/40",
              )}
            >
              <span
                className={cn(
                  "grid size-11 shrink-0 place-items-center rounded-xl text-sm font-semibold",
                  isDone ? "bg-mint-soft text-mint" : isNext ? "bg-brand text-white" : "bg-muted text-muted-foreground",
                )}
              >
                {isDone ? <CheckIcon className="size-5" /> : l.lesson_number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{l.title_en}</span>
                  {isDone && <span className="rounded-full bg-mint-soft px-2 py-0.5 text-xs font-medium text-mint">{text.done}</span>}
                  {isNext && <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-dark">{text.next}</span>}
                </span>
                <span className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">{l.objective_ru}</span>
              </span>
              <span className="hidden text-xs text-muted-foreground sm:block">
                ~{l.duration_min} {text.min}
              </span>
              <ArrowRightIcon className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-brand" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
