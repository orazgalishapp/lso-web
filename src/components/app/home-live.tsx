"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarIcon, RepeatIcon, SparklesIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Booking, type Schemas } from "@/lib/api/client";
import { kzWhen } from "@/lib/kz-time";
import { buttonVariants } from "@/components/ui/button";
import { useSession } from "@/components/app/session";
import { practiceLinks, tagName } from "@/components/learning/progress";
import { cn } from "@/lib/utils";
import { getTeacher } from "@/lib/teacher";

type Text = Dictionary["app"]["home"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

type Data = {
  progress: Schemas["Progress"] | null;
  words: Schemas["MyWords"] | null;
  mistakes: Schemas["MyMistakes"] | null;
  next: Booking | null;
  testOpen: boolean;
};

/** Loads every card's data at once; a failed part just hides its card (the page still works offline-ish). */
function useHomeData() {
  const [d, setD] = useState<Data | null>(null);
  useEffect(() => {
    const opt = <T,>(p: Promise<T>) => p.catch(() => null);
    Promise.all([
      opt(api<Schemas["Progress"]>("/me/progress")),
      opt(api<Schemas["MyWords"]>("/me/words?due=true&limit=1")),
      opt(api<Schemas["MyMistakes"]>("/me/mistakes")),
      opt(api<{ items: Booking[] }>("/bookings?when=upcoming")),
      // 404 = never started; any failure just hides the banner.
      api<Schemas["LevelTest"]>("/level-test").then(
        (t) => t.status === "in_progress",
        () => false,
      ),
    ]).then(([progress, words, mistakes, bookings, testOpen]) =>
      setD({
        progress,
        words,
        mistakes,
        next: bookings?.items.filter((b) => b.status === "booked" || b.status === "in_progress").sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0] ?? null,
        testOpen,
      }),
    );
  }, []);
  return d;
}

const Skeleton = ({ className }: { className?: string }) => <div className={cn("animate-pulse rounded-2xl bg-muted", className)} />;

/** Top of the student home: level, streak, lessons, minutes today + the open-test banner. */
function HomeStats({ lang, t, d }: { lang: Locale; t: Text; d: Data }) {
  const { me } = useSession();
  const stats = [
    { label: t.stats.level, value: me.level ?? "—", to: "/app/progress" },
    { label: t.stats.streak, value: d.progress ? `🔥 ${d.progress.streakDays}` : "—", to: "/app/progress" },
    { label: t.stats.lessons, value: d.progress?.lessonsCompleted ?? "—", to: "/app/lessons" },
    { label: t.stats.minutes, value: d.progress?.today.minutes ?? "—", to: "/app/progress" },
  ];
  return (
    <>
      {d.testOpen && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sun-soft p-4">
          <p className="text-sm">{t.testBanner}</p>
          <Link href={href(lang, "/app/test")} className={buttonVariants({ size: "lg" })}>
            {t.testCta}
          </Link>
        </div>
      )}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={href(lang, s.to)} className="rounded-2xl bg-background p-4 shadow-soft hover:ring-2 hover:ring-brand/20">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{s.value}</p>
          </Link>
        ))}
      </div>
    </>
  );
}

/** «Повторить слова (N)» and the next live lesson. */
function HomeCards({ lang, t, d }: { lang: Locale; t: Text; d: Data }) {
  const due = d.words?.dueNow ?? 0;
  const top = d.mistakes?.topics.slice(0, 3) ?? [];
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="flex items-center gap-2 font-semibold">
          <RepeatIcon className="size-4 text-brand" /> {t.reviewTitle}
        </h2>
        <p className="mt-2 text-muted-foreground">{due > 0 ? fill(t.reviewDue, { n: due }) : t.reviewNone}</p>
        <Link href={href(lang, "/app/review")} className={cn(buttonVariants({ size: "lg", variant: due > 0 ? "default" : "outline" }), "mt-4 px-4")}>
          {t.reviewCta}
          {due > 0 ? ` (${due})` : ""}
        </Link>
      </section>

      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="flex items-center gap-2 font-semibold">
          <CalendarIcon className="size-4 text-brand" /> {t.nextLesson}
        </h2>
        {d.next ? (
          <p className="mt-2">
            <b>{kzWhen(d.next.startsAt, lang)}</b> · {d.next.counterpart.displayName}
          </p>
        ) : (
          <p className="mt-2 text-muted-foreground">—</p>
        )}
        <Link href={href(lang, d.next ? "/app/lessons" : "/app/tutors")} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "mt-4 px-4")}>
          {t.openLessons}
        </Link>
      </section>

      <section className="rounded-3xl bg-ai-soft/60 p-6 md:col-span-2">
        <h2 className="flex items-center gap-2 font-semibold">
          <SparklesIcon className="size-4 text-ai" />
          {t.mistakesTitle}
        </h2>
        {top.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-2xl bg-background p-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={getTeacher(lang).face} alt="" className="size-10 shrink-0 rounded-full object-cover" />
            <p className="min-w-0 flex-1 text-sm">
              {fill(t.suggestGame, { name: getTeacher(lang).name })} <b lang="en">{tagName(top[0].tag)}</b>
            </p>
            <Link href={practiceLinks(lang, top[0].tag).game} className={cn(buttonVariants({ variant: "ai", size: "lg" }), "px-4")}>
              {t.playGame}
            </Link>
          </div>
        )}
        {top.length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">{t.mistakesEmpty}</p>
        ) : (
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-3">
            {top.map((m) => (
              <li key={m.tag}>
                <Link href={practiceLinks(lang, m.tag).game} className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-background px-3 py-2 hover:ring-2 hover:ring-ai/30">
                  <span lang="en">{tagName(m.tag)}</span>
                  <span className="text-muted-foreground">×{m.total}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Link href={href(lang, "/app/progress")} className={`${buttonVariants({ variant: "ai", size: "lg" })} mt-4 px-4`}>
          {t.train}
        </Link>
      </section>
    </div>
  );
}

/** Student home with real data: stats, then `children` (the local course card), then words, next lesson, mistakes. */
export function HomeLive({ lang, t, children }: { lang: Locale; t: Text; children: React.ReactNode }) {
  const d = useHomeData();
  if (!d) {
    return (
      <>
        <Skeleton className="h-20" />
        {children}
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="h-36" />
          <Skeleton className="h-36" />
        </div>
      </>
    );
  }
  return (
    <>
      <HomeStats lang={lang} t={t} d={d} />
      {children}
      <HomeCards lang={lang} t={t} d={d} />
    </>
  );
}
