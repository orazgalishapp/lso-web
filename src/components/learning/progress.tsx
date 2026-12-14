"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Loader2Icon, Trash2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/components/app/session";
import { cn } from "@/lib/utils";

type Text = Dictionary["progress"];
type Mistakes = Schemas["MyMistakes"];

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
/** "present_perfect" → "present perfect" for display. */
export const tagName = (tag: string) => tag.replace(/_/g, " ");

/** Links that open the existing practice screens on one topic. */
export function practiceLinks(lang: Locale, tag: string) {
  const topic = encodeURIComponent(tagName(tag));
  return {
    train: `${href(lang, "/app/club")}?topic=${topic}`,
    game: `${href(lang, "/app/games")}?topic=${topic}`,
    story: `${href(lang, "/app/stories")}?topic=${topic}`,
  };
}

/** /app/progress (vault: 02 Ученик/Прогресс и мои ошибки). */
export function ProgressScreen({ lang, t }: { lang: Locale; t: Text }) {
  const { me } = useSession();
  const [p, setP] = useState<Schemas["Progress"] | null>(null);
  const [m, setM] = useState<Mistakes | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const [progress, mistakes] = await Promise.all([api<Schemas["Progress"]>("/me/progress"), api<Mistakes>("/me/mistakes")]);
      setP(progress);
      setM(mistakes);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  async function remove(id: string) {
    if (!window.confirm(t.removeConfirm)) return;
    try {
      await api(`/me/mistakes/${id}`, { method: "DELETE" });
      setM((x) => x && { ...x, recent: x.recent.filter((r) => r.id !== id) });
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  if (error && !p) {
    return (
      <div role="alert" className="mx-auto max-w-md rounded-3xl bg-background p-6 text-center shadow-soft">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" size="lg" className="mt-4" onClick={load}>
          {t.retry}
        </Button>
      </div>
    );
  }
  if (!p || !m) {
    return (
      <div role="status" className="grid place-items-center py-20 text-muted-foreground">
        <Loader2Icon className="size-6 animate-spin" />
      </div>
    );
  }

  const stats = [
    { label: t.streak, value: `🔥 ${p.streakDays}` },
    { label: t.today, value: p.today.minutes },
    { label: t.total, value: Math.round((p.totalMinutes / 60) * 10) / 10 },
    { label: t.lessons, value: p.lessonsCompleted },
    { label: t.words, value: p.words },
    { label: t.mistakesCount, value: p.mistakes },
    { label: t.gamesPlayed, value: p.gamesPlayed },
  ];
  const max = Math.max(30, ...p.weeks.map((w) => w.minutes));
  const level = me.level ?? p.levelHistory.at(-1)?.level ?? null;

  return (
    <div className="mx-auto grid max-w-5xl gap-6">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.title}</h1>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-background p-4 shadow-soft">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
        <section className="rounded-3xl bg-background p-6 shadow-soft">
          <h2 className="font-semibold">{t.weeksTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.weeksHint}</p>
          <ul className="mt-6 flex h-40 items-end gap-2" aria-label={t.weeksTitle}>
            {p.weeks.map((w) => (
              <li key={w.weekStart} className="flex flex-1 flex-col items-center gap-1">
                <span className="text-[11px] tabular-nums text-muted-foreground">{w.minutes}</span>
                <div
                  className="relative w-full overflow-hidden rounded-t-lg bg-brand-soft"
                  style={{ height: `${Math.max(4, (w.minutes / max) * 110)}px` }}
                  title={`${kzDay(w.weekStart, lang, { day: "numeric", month: "short" })}: ${w.minutes} ${t.minutesShort}`}
                >
                  <div className="absolute inset-x-0 bottom-0 bg-brand" style={{ height: `${w.minutes ? (w.speakingMinutes / w.minutes) * 100 : 0}%` }} />
                </div>
                <span className="text-[11px] text-muted-foreground">{kzDay(`${w.weekStart}T12:00:00+05:00`, lang, { day: "numeric", month: "numeric" })}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-background p-6 shadow-soft">
          <h2 className="font-semibold">{t.levelTitle}</h2>
          {level ? <p className="mt-3 text-4xl font-semibold text-brand">{level}</p> : <p className="mt-3 text-muted-foreground">{t.levelNone}</p>}
          {p.levelHistory.length > 0 && (
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {p.levelHistory
                .slice(-4)
                .reverse()
                .map((h) => (
                  <li key={h.at}>
                    {h.level} · {kzDay(h.at, lang, { day: "numeric", month: "long", year: "numeric" })}
                  </li>
                ))}
            </ul>
          )}
          {!level && (
            <Link href={href(lang, "/app/test")} className={cn(buttonVariants({ size: "lg" }), "mt-4")}>
              {t.takeTest}
            </Link>
          )}
        </section>
      </div>

      <section className="rounded-3xl bg-ai-soft/60 p-6">
        <h2 className="font-semibold">{t.mistakesTitle}</h2>
        <p className="text-sm text-muted-foreground">{t.mistakesHint}</p>
        {m.topics.length === 0 ? (
          <p className="mt-4 rounded-2xl bg-background p-4 text-muted-foreground">{t.mistakesEmpty}</p>
        ) : (
          <ul className="mt-4 grid gap-3">
            {m.topics.map((topic) => {
              const links = practiceLinks(lang, topic.tag);
              return (
                <li key={topic.tag} className="rounded-2xl bg-background p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p lang="en" className="font-semibold">
                      {tagName(topic.tag)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {topic.total} {t.times} · {fill(t.last30, { n: topic.last30Days })}
                    </p>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Link href={links.train} className={cn(buttonVariants({ variant: "ai" }), "min-h-10")}>
                      {t.train}
                    </Link>
                    <Link href={links.game} className={cn(buttonVariants({ variant: "outline" }), "min-h-10")}>
                      {t.game}
                    </Link>
                    <Link href={links.story} className={cn(buttonVariants({ variant: "outline" }), "min-h-10")}>
                      {t.story}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {m.recent.length > 0 && (
          <>
            <h3 className="mt-6 text-sm font-semibold">{t.recentTitle}</h3>
            <ul className="mt-2 grid gap-2">
              {m.recent.map((r) => (
                <li key={r.id} className="flex items-start gap-3 rounded-2xl bg-background px-4 py-3">
                  <div className="min-w-0 flex-1 text-sm">
                    <p lang="en">
                      <s className="text-destructive">{r.wrong}</s> → <b className="text-success">{r.right}</b>
                    </p>
                    {r.explain?.[lang] && <p className="mt-1 text-muted-foreground">{r.explain[lang]}</p>}
                    <p className="mt-1 text-xs text-muted-foreground">
                      {tagName(r.tag)} · {t.markedBy[r.markedBy]} · {kzDay(r.createdAt, lang, { day: "numeric", month: "short" })}
                    </p>
                  </div>
                  <button type="button" onClick={() => remove(r.id)} aria-label={t.remove} className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive">
                    <Trash2Icon className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      </section>
    </div>
  );
}
