"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ExternalLinkIcon, Loader2Icon, SearchIcon, Trash2Icon, Volume2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { ActivityPing } from "@/components/learning/activity";
import { cn } from "@/lib/utils";
import { Learn, Match } from "./practice";

type Text = Dictionary["review"];
type Word = Schemas["MyWord"];
type Grade = "again" | "hard" | "good" | "easy";

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Reads an English word aloud with the browser's own voice (nothing is sent anywhere). */
function say(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function Problem({ text, onRetry, retry }: { text: string; onRetry: () => void; retry: string }) {
  return (
    <div role="alert" className="rounded-3xl bg-background p-6 text-center shadow-soft">
      <p className="text-destructive">{text}</p>
      <Button variant="outline" size="lg" className="mt-4" onClick={onRetry}>
        {retry}
      </Button>
    </div>
  );
}

const Spinner = () => (
  <div role="status" className="grid place-items-center py-20 text-muted-foreground">
    <Loader2Icon className="size-6 animate-spin" />
  </div>
);

/** /app/review (vault: 02 Ученик/Повторение слов): due cards, then «Мой словарь». */
export function Review({ lang, t }: { lang: Locale; t: Text }) {
  const [tab, setTab] = useState<"cards" | "learn" | "match" | "dictionary">("cards");
  return (
    <div className="mx-auto max-w-2xl">
      <ActivityPing />
      <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
      <div role="tablist" className="mt-4 flex max-w-full gap-1 overflow-x-auto rounded-full bg-muted p-1 sm:inline-flex">
        {(["cards", "learn", "match", "dictionary"] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn("min-h-10 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap", tab === k ? "bg-background shadow-soft" : "text-muted-foreground")}
          >
            {t.tabs[k]}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "cards" && <Cards lang={lang} t={t} />}
        {tab === "learn" && <Learn lang={lang} t={t} />}
        {tab === "match" && <Match lang={lang} t={t} />}
        {tab === "dictionary" && <MyDictionary lang={lang} t={t} />}
      </div>
    </div>
  );
}

function Cards({ lang, t }: { lang: Locale; t: Text }) {
  const [words, setWords] = useState<Word[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [busy, setBusy] = useState(false);
  const [results, setResults] = useState<Word[]>([]);

  const load = useCallback(async () => {
    setError(null);
    setWords(null);
    try {
      const r = await api<Schemas["MyWords"]>("/me/words?due=true&limit=50");
      setWords(r.items);
      setI(0);
      setResults([]);
      setFlipped(false);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  async function grade(g: Grade) {
    const w = words![i];
    setBusy(true);
    try {
      const next = await api<Word>(`/me/words/${w.id}/review`, { body: { grade: g } });
      setResults((r) => [...r, next]);
      setI((x) => x + 1);
      setFlipped(false);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  if (error && !words) return <Problem text={error} onRetry={load} retry={t.retry} />;
  if (!words) return <Spinner />;

  if (words.length === 0) {
    return (
      <div className="rounded-3xl bg-background p-8 text-center shadow-soft">
        <p className="text-lg font-semibold">{t.emptyTitle}</p>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">{t.emptyText}</p>
        <Link href={href(lang, "/app")} className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
          {t.finish}
        </Link>
      </div>
    );
  }

  if (i >= words.length) {
    const good = results.filter((r) => r.lastGrade === "good" || r.lastGrade === "easy").length;
    const next = results.map((r) => r.dueAt).sort()[0];
    return (
      <div className="rounded-3xl bg-background p-8 text-center shadow-soft">
        <p className="text-2xl font-semibold">{t.doneTitle}</p>
        <p className="mt-2 text-muted-foreground">
          {next ? fill(t.doneText, { good, n: results.length, when: kzWhen(next, lang) }) : fill(t.doneNoNext, { good, n: results.length })}
        </p>
        <Link href={href(lang, "/app")} className={cn(buttonVariants({ size: "lg" }), "mt-6")}>
          {t.finish}
        </Link>
      </div>
    );
  }

  const w = words[i];
  return (
    <section aria-live="polite">
      <p className="text-sm text-muted-foreground">{fill(t.counter, { i: i + 1, n: words.length })}</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(i / words.length) * 100}%` }} />
      </div>
      <div className="mt-4 rounded-3xl bg-background p-6 text-center shadow-soft sm:p-10">
        <div className="flex items-center justify-center gap-2">
          <p lang="en" className="text-3xl font-semibold">
            {w.en}
          </p>
          <button type="button" onClick={() => say(w.en)} aria-label={t.listen} className="grid size-11 place-items-center rounded-full hover:bg-muted">
            <Volume2Icon className="size-5" />
          </button>
        </div>
        {flipped ? (
          <div className="mt-6 space-y-3">
            <p className="text-xl">{w.tr}</p>
            {w.example && (
              <p className="text-muted-foreground">
                <span className="text-xs uppercase">{t.example}: </span>
                <span lang="en">{w.example}</span>
              </p>
            )}
            <a href={w.youglishUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-brand hover:underline">
              {t.inVideo} <ExternalLinkIcon className="size-3.5" />
            </a>
          </div>
        ) : (
          <Button size="xl" className="mt-8" onClick={() => setFlipped(true)}>
            {t.show}
          </Button>
        )}
      </div>
      {flipped && (
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(["again", "hard", "good", "easy"] as const).map((g) => (
            <Button
              key={g}
              size="xl"
              variant={g === "good" ? "default" : "outline"}
              disabled={busy}
              onClick={() => grade(g)}
              className={cn(g === "again" && "text-destructive")}
            >
              {t.grades[g]}
            </Button>
          ))}
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-center text-sm text-destructive">{error}</p>}
    </section>
  );
}

function MyDictionary({ lang, t }: { lang: Locale; t: Text }) {
  const [data, setData] = useState<Schemas["MyWords"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");

  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await api<Schemas["MyWords"]>("/me/words?limit=200"));
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (data?.items ?? []).filter((w) => !s || w.en.toLowerCase().includes(s) || w.tr.toLowerCase().includes(s));
  }, [data, q]);

  async function remove(w: Word) {
    if (!window.confirm(fill(t.removeConfirm, { w: w.en }))) return;
    try {
      await api(`/me/words/${w.id}`, { method: "DELETE" });
      setData((d) => d && { ...d, items: d.items.filter((x) => x.id !== w.id), total: d.total - 1 });
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  if (error && !data) return <Problem text={error} onRetry={load} retry={t.retry} />;
  if (!data) return <Spinner />;
  if (data.total === 0) return <p className="rounded-3xl bg-background p-8 text-center text-muted-foreground shadow-soft">{t.dictEmpty}</p>;

  return (
    <section>
      <p className="text-sm text-muted-foreground">
        {fill(t.total, { n: data.total })} · {fill(t.dueNow, { n: data.dueNow })}
      </p>
      <label className="relative mt-3 block">
        <span className="sr-only">{t.search}</span>
        <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.search}
          className="h-12 w-full rounded-xl border bg-background pr-3 pl-9 text-base"
        />
      </label>
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
      {shown.length === 0 ? (
        <p className="mt-6 text-center text-muted-foreground">{t.nothingFound}</p>
      ) : (
        <ul className="mt-4 divide-y rounded-3xl bg-background shadow-soft">
          {shown.map((w) => (
            <li key={w.id} className="flex items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p lang="en" className="font-semibold">
                  {w.en}
                </p>
                <p className="text-sm text-muted-foreground">
                  {w.tr} · {t.sources[w.source as keyof Text["sources"]] ?? w.source}
                </p>
              </div>
              <button type="button" onClick={() => say(w.en)} aria-label={`${t.listen}: ${w.en}`} className="grid size-11 place-items-center rounded-full hover:bg-muted">
                <Volume2Icon className="size-4" />
              </button>
              <button type="button" onClick={() => remove(w)} aria-label={`${t.remove}: ${w.en}`} className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive">
                <Trash2Icon className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
