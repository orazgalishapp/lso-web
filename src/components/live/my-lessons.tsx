"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CalendarPlusIcon,
  ChevronDownIcon,
  ClockIcon,
  PlayCircleIcon,
  StarIcon,
  VideoIcon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { LessonView } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { avatarColor, downloadIcs, fmtDate, useNow, useRatings } from "./helpers";

type T = Dictionary["app"]["lessons"];
type Tab = "upcoming" | "past" | "package";

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center rounded-full font-semibold text-white", className)}
      style={{ background: avatarColor(name) }}
    >
      {name[0]}
    </span>
  );
}

/** Student «Мои уроки»: upcoming (enter / reschedule / calendar), past (notes, mistakes, rating), package. */
export function MyLessons({
  lang,
  t,
  upcoming,
  past,
  pkg,
}: {
  lang: Locale;
  t: T;
  upcoming: LessonView[];
  past: LessonView[];
  pkg: { total: number; left: number; validDays: number };
}) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [toast, setToast] = useState<string | null>(null);
  const [rule, setRule] = useState(false);
  const now = useNow(1000 * 15);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted-foreground">{t.subtitle}</p>

      <div role="tablist" className="mt-6 inline-flex rounded-full bg-background p-1 shadow-soft">
        {(["upcoming", "past", "package"] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition",
              tab === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.tabs[k]}
            {k === "upcoming" && <span className="ml-1.5 opacity-70">{upcoming.length}</span>}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3">
        {tab === "upcoming" &&
          upcoming.map((l) => (
            <Upcoming key={l.id} l={l} lang={lang} t={t} now={now} onRule={() => setRule(true)} onToast={say} />
          ))}
        {tab === "upcoming" && (
          <Link href={href(lang, "/tutors")} className={cn(buttonVariants({ variant: "outline" }), "h-11 justify-self-start")}>
            {t.book}
          </Link>
        )}

        {tab === "past" && past.map((l) => <Past key={l.id} l={l} lang={lang} t={t} now={now} onToast={say} />)}

        {tab === "package" && <Package lang={lang} t={t} pkg={pkg} now={now} />}
      </div>

      <p className="mt-6 text-xs text-muted-foreground">{t.demo}</p>

      {rule && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4" onClick={() => setRule(false)}>
          <div className="w-full max-w-sm rounded-3xl bg-background p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold">{t.ruleTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.rule}</p>
            <button className={cn(buttonVariants(), "mt-5 w-full")} onClick={() => setRule(false)}>
              {t.ok}
            </button>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg lg:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}

function when(startsInMin: number, now: number, lang: Locale, t: T) {
  const start = new Date(now + startsInMin * 60_000);
  if (startsInMin <= 0) return { start, label: t.live, soon: true };
  if (startsInMin < 60) return { start, label: fill(t.startsIn, { min: startsInMin }), soon: startsInMin <= 10 };
  start.setMinutes(0, 0, 0); // demo lessons further away start on the hour
  const day = new Date(now);
  const diffDays = Math.round(
    (new Date(start).setHours(0, 0, 0, 0) - new Date(day).setHours(0, 0, 0, 0)) / 86_400_000,
  );
  const time = fmtDate(start, lang, { hour: "2-digit", minute: "2-digit" });
  const dayLabel =
    diffDays === 0 ? t.today : diffDays === 1 ? t.tomorrow : fmtDate(start, lang, { weekday: "short", day: "numeric", month: "long" });
  return { start, label: `${dayLabel}, ${time}`, soon: false };
}

function Upcoming({
  l,
  lang,
  t,
  now,
  onRule,
  onToast,
}: {
  l: LessonView;
  lang: Locale;
  t: T;
  now: number | null;
  onRule: () => void;
  onToast: (s: string) => void;
}) {
  // Demo: the time is counted from when the page was opened, so the first lesson is always «soon».
  const [opened, setOpened] = useState<number | null>(null);
  if (opened === null && now !== null) setOpened(now);
  const w =
    now === null || opened === null
      ? null
      : when(Math.max(0, Math.ceil((l.startsInMin ?? 0) - (now - opened) / 60_000)), now, lang, t);

  return (
    <article className={cn("rounded-3xl bg-background p-5 shadow-soft", w?.soon && "ring-2 ring-brand/40")}>
      <div className="flex items-start gap-4">
        <Avatar name={l.tutor.name} className="size-12 text-lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">{l.tutor.name}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                w?.soon ? "bg-brand-soft text-brand-dark" : "bg-muted text-muted-foreground",
              )}
            >
              <ClockIcon className="size-3" />
              {w?.label ?? "—"} · {l.durationMin} {t.min}
            </span>
          </div>
          <h2 className="mt-1 text-lg font-semibold">{l.topic}</h2>
          <p className="text-sm text-muted-foreground">{l.goal}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {w?.soon ? (
          <Link href={href(lang, `/app/room/${l.id}/check`)} className={cn(buttonVariants({ size: "lg" }), "h-10 px-5")}>
            <VideoIcon className="size-4" />
            {t.enter}
          </Link>
        ) : (
          <span className="mr-2 text-xs text-muted-foreground">{t.enterHint}</span>
        )}
        <button className={cn(buttonVariants({ variant: "outline" }), "h-10")} onClick={onRule}>
          {t.reschedule}
        </button>
        <button className={cn(buttonVariants({ variant: "ghost" }), "h-10 text-muted-foreground")} onClick={onRule}>
          {t.cancel}
        </button>
        <button
          className={cn(buttonVariants({ variant: "ghost" }), "ml-auto h-10")}
          onClick={() =>
            w
              ? downloadIcs(`LSO: ${l.topic} — ${l.tutor.name}`, w.start, l.durationMin, location.origin + href(lang, "/app/lessons"))
              : onToast(t.demoAction)
          }
        >
          <CalendarPlusIcon className="size-4" />
          {t.calendar}
        </button>
      </div>
    </article>
  );
}

function Past({
  l,
  lang,
  t,
  now,
  onToast,
}: {
  l: LessonView;
  lang: Locale;
  t: T;
  now: number | null;
  onToast: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ratings = useRatings();
  const stars = ratings[l.id] ?? l.rating;
  const date = now === null || l.daysAgo === null ? "—" : fmtDate(new Date(now - l.daysAgo * 86_400_000), lang, { day: "numeric", month: "long" });

  return (
    <article className="rounded-3xl bg-background p-5 shadow-soft">
      <div className="flex items-start gap-4">
        <Avatar name={l.tutor.name} className="size-12 text-lg" />
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">
            {date} · {l.tutor.name}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold">{l.topic}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {stars ? (
              <span className="flex items-center gap-0.5" aria-label={`${stars}/5`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className={cn("size-4", i <= stars ? "fill-sun text-sun" : "text-muted-foreground/30")} />
                ))}
              </span>
            ) : (
              <Link href={href(lang, `/app/lessons/${l.id}/rate`)} className={cn(buttonVariants({ size: "sm" }), "h-8 px-3")}>
                <StarIcon className="size-3.5" />
                {t.rate}
              </Link>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-brand"
              aria-expanded={open}
            >
              {open ? t.hide : t.details}
              <ChevronDownIcon className={cn("size-4 transition", open && "rotate-180")} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="mt-4 grid gap-4 border-t pt-4 text-sm sm:grid-cols-2">
          {l.note && (
            <section>
              <h3 className="font-semibold">{t.note}</h3>
              <p className="mt-1 text-muted-foreground">{l.note}</p>
            </section>
          )}
          {l.homework && (
            <section>
              <h3 className="font-semibold">{t.homework}</h3>
              <p className="mt-1 text-muted-foreground">{l.homework}</p>
              <Link href={href(lang, "/app/course")} className="mt-1 inline-block font-medium text-brand">
                {t.openHomework} →
              </Link>
            </section>
          )}
          {l.mistakes.length > 0 && (
            <section className="sm:col-span-2">
              <h3 className="font-semibold">{t.mistakes}</h3>
              <ul className="mt-2 grid gap-2">
                {l.mistakes.map((m) => (
                  <li key={m.wrong} className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/60 px-3 py-2">
                    <s className="text-destructive/80">{m.wrong}</s>
                    <span className="text-muted-foreground">→</span>
                    <b className="font-medium text-mint">{m.right}</b>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className="flex flex-wrap items-center gap-2 sm:col-span-2">
            {l.recording ? (
              <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} onClick={() => onToast(t.demoAction)}>
                <PlayCircleIcon className="size-4" />
                {t.recording}: {t.watch}
              </button>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t.recording}: {t.noRecording}
              </span>
            )}
            <Link href={href(lang, "/tutors")} className="ml-auto text-sm text-muted-foreground hover:text-foreground">
              {t.changeTutor}
            </Link>
          </section>
        </div>
      )}
    </article>
  );
}

function Package({
  lang,
  t,
  pkg,
  now,
}: {
  lang: Locale;
  t: T;
  pkg: { total: number; left: number; validDays: number };
  now: number | null;
}) {
  const until = now === null ? "—" : fmtDate(new Date(now + pkg.validDays * 86_400_000), lang, { day: "numeric", month: "long" });
  return (
    <div className="rounded-3xl bg-background p-6 shadow-soft">
      <div className="flex items-end gap-2">
        <span className="text-5xl font-semibold tabular-nums">{pkg.left}</span>
        <span className="pb-1.5 text-muted-foreground">
          {t.left} {fill(t.of, { n: pkg.total })}
        </span>
      </div>
      <div className="mt-4 flex gap-1.5">
        {Array.from({ length: pkg.total }, (_, i) => (
          <span key={i} className={cn("h-2.5 flex-1 rounded-full", i < pkg.total - pkg.left ? "bg-muted" : "bg-mint")} />
        ))}
      </div>
      <p className="mt-4 text-sm text-muted-foreground">{fill(t.until, { date: until })}</p>
      <p className="mt-1 text-sm text-muted-foreground">{t.packageNote}</p>
      <Link href={href(lang, "/pricing")} className={cn(buttonVariants({ size: "lg" }), "mt-5 h-11 px-5")}>
        {t.buy}
      </Link>
    </div>
  );
}
