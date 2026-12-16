"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  CheckIcon,
  CircleDashedIcon,
  PlayIcon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { LessonSummary } from "@/lib/lessons";
import { api, type CoursePath } from "@/lib/api/client";
import { buttonVariants } from "@/components/ui/button";
import { moveLocalToAccount, useDoneLessons } from "@/components/lesson-board/progress";
import { kzWhen } from "@/lib/kz-time";
import { cn } from "@/lib/utils";

const lessonHref = (lang: Locale, id: string) =>
  href(lang, `/app/lesson/${id}`);

/** The student's course path from the account (with tutors and alone); null while loading or when signed out. */
function useCoursePath() {
  const [path, setPath] = useState<CoursePath | null>(null);
  useEffect(() => {
    let off = false;
    moveLocalToAccount()
      .then((moved) => moved ?? api<CoursePath>("/course/me"))
      .then((p) => !off && setPath(p))
      .catch(() => {});
    return () => {
      off = true;
    };
  }, []);
  return path;
}

/**
 * Where the student is: lessons done with a tutor (account) or alone on this device, the one left half-way,
 * and the next lesson — the tutor's suggestion when there is one, otherwise the first lesson not done.
 */
function useCourse(lessons: LessonSummary[]) {
  const local = useDoneLessons();
  const path = useCoursePath();
  const steps = path?.steps ?? [];
  const done = new Set([
    ...local,
    ...steps.filter((s) => s.status === "done").map((s) => s.lesson.id),
  ]);
  const partial = new Set(
    steps
      .filter((s) => s.status === "partial" && !done.has(s.lesson.id))
      .map((s) => s.lesson.id),
  );
  const suggested =
    steps.length && path?.next && !done.has(path.next.lesson.id)
      ? path.next.lesson.id
      : null;
  const nextId =
    suggested ?? lessons.find((l) => !done.has(l.lso_lesson))?.lso_lesson;
  return { done, partial, nextId, path };
}

/** Home: «Продолжить обучение» — the next lesson of the course. */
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
  const { done, nextId } = useCourse(lessons);
  const next = lessons.find((l) => l.lso_lesson === nextId);
  const count = lessons.filter((l) => done.has(l.lso_lesson)).length;
  const pct = Math.round((count / Math.max(lessons.length, 1)) * 100);

  return (
    <div className="flex flex-col gap-5 rounded-3xl bg-background p-6 shadow-soft sm:flex-row sm:items-center">
      <div
        className="size-20 shrink-0 rounded-2xl bg-cover bg-center ring-4 ring-ai-soft"
        style={{ backgroundImage: `url(${face})` }}
        aria-hidden
      />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-muted-foreground">
          {text.continueTitle}
        </p>
        {next ? (
          <>
            <h2 className="mt-1 text-xl font-semibold">
              {next.lesson_number}. {next.title_en}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {text.withTeacher}
            </p>
          </>
        ) : (
          <h2 className="mt-1 text-xl font-semibold">{text.allDone}</h2>
        )}
        <div className="mt-3 flex items-center gap-3">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-mint transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-xs font-medium text-muted-foreground tabular-nums">
            {count}/{lessons.length}
          </span>
        </div>
      </div>
      {next && (
        <Link
          href={lessonHref(lang, next.lso_lesson)}
          className={buttonVariants({ size: "xl" })}
        >
          <PlayIcon className="size-4" />
          {count ? text.continueCta : text.startCta}
        </Link>
      )}
    </div>
  );
}

/** Programme: topics with their lessons — ✓ finished, «Не закончили» half-way, «Следующий» next — and the last lesson with a tutor. */
export function CourseProgramme({
  lang,
  lessons,
  text,
}: {
  lang: Locale;
  lessons: LessonSummary[];
  text: Dictionary["app"]["course"];
}) {
  const { done, partial, nextId, path } = useCourse(lessons);
  const last = path?.steps[0];
  const modules = [...new Set(lessons.map((l) => l.lso_module))];
  const count = lessons.filter((l) => done.has(l.lso_lesson)).length;

  return (
    <div className="grid gap-8">
      <div className="grid gap-3 rounded-3xl bg-background p-5 shadow-soft">
        <p className="text-sm font-medium">
          {text.progress
            .replace("{done}", String(count))
            .replace("{total}", String(lessons.length))}
        </p>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-mint transition-all"
            style={{
              width: `${Math.round((count / Math.max(lessons.length, 1)) * 100)}%`,
            }}
          />
        </div>
        {last && (
          <div className="rounded-2xl bg-brand-soft/60 p-3 text-sm">
            <p className="text-xs font-semibold text-brand-dark uppercase">
              {text.lastWithTutor}
            </p>
            <p className="mt-0.5 font-semibold">
              {last.lesson.position}. {last.lesson.title}
              <span className="font-normal text-muted-foreground">
                {" "}
                · {last.status === "done" ? text.done : text.partial} ·{" "}
                {kzWhen(last.createdAt, lang)}
                {last.by?.displayName ? ` · ${last.by.displayName}` : ""}
              </span>
            </p>
            {last.stoppedAt && (
              <p className="mt-1">
                {text.stopped}: {last.stoppedAt}
              </p>
            )}
            {last.note && (
              <p className="mt-1 text-muted-foreground">
                {text.tutorNote}: {last.note}
              </p>
            )}
          </div>
        )}
      </div>

      {modules.map((m) => {
        const items = lessons.filter((l) => l.lso_module === m);
        const title =
          items[0].lso_module_title?.[lang] || items[0].lso_module_title?.ru;
        return (
          <section key={m} className="grid gap-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-brand-dark">
                {items[0].level}
              </span>
              {text.module} {Number(m.slice(-2))}
              {title && <span className="text-foreground">· {title}</span>}
            </h2>
            <ol className="grid gap-3">
              {items.map((l) => {
                const isDone = done.has(l.lso_lesson);
                const isPartial = partial.has(l.lso_lesson);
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
                          isDone
                            ? "bg-mint-soft text-mint"
                            : isNext
                              ? "bg-brand text-white"
                              : "bg-muted text-muted-foreground",
                        )}
                      >
                        {isDone ? (
                          <CheckIcon className="size-5" />
                        ) : isPartial && !isNext ? (
                          <CircleDashedIcon className="size-5" />
                        ) : (
                          l.lesson_number
                        )}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold">{l.title_en}</span>
                          {isDone && (
                            <span className="rounded-full bg-mint-soft px-2 py-0.5 text-xs font-medium text-mint">
                              {text.done}
                            </span>
                          )}
                          {isPartial && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                              {text.partial}
                            </span>
                          )}
                          {isNext && (
                            <span className="rounded-full bg-brand-soft px-2 py-0.5 text-xs font-medium text-brand-dark">
                              {text.next}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 line-clamp-1 text-sm text-muted-foreground">
                          {(lang === "kk" && l.objective_kk) || l.objective_ru}
                        </span>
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
          </section>
        );
      })}
    </div>
  );
}
