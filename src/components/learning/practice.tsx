"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckIcon, Loader2Icon, RotateCcwIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Text = Dictionary["review"];
type Word = Schemas["MyWord"];

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const shuffle = <T,>(a: T[]) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j]!, b[i]!];
  }
  return b;
};

/** The person's words for the practice modes. Practice does not change the review schedule. */
function useWords(lang: Locale) {
  const [words, setWords] = useState<Word[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(() => {
    api<Schemas["MyWords"]>("/me/words?limit=200").then(
      (r) => {
        setError(null);
        setWords(r.items);
      },
      (err) => setError(errorText(err, lang)),
    );
  }, [lang]);
  useEffect(load, [load]);
  return { words, error, load };
}

function Frame({ t, words, error, load, min, children }: { t: Text; words: Word[] | null; error: string | null; load: () => void; min: number; children: React.ReactNode }) {
  if (error && !words)
    return (
      <div role="alert" className="rounded-3xl bg-background p-6 text-center shadow-soft">
        <p className="text-destructive">{error}</p>
        <Button variant="outline" size="lg" className="mt-4" onClick={load}>
          {t.retry}
        </Button>
      </div>
    );
  if (!words)
    return (
      <div role="status" className="grid place-items-center py-20 text-muted-foreground">
        <Loader2Icon className="size-6 animate-spin" />
      </div>
    );
  if (words.length < min) return <p className="rounded-3xl bg-background p-8 text-center text-muted-foreground shadow-soft">{fill(t.needWords, { n: min })}</p>;
  return <>{children}</>;
}

/** «Учить»: an English word and four translations to choose from. */
export function Learn({ lang, t }: { lang: Locale; t: Text }) {
  const w = useWords(lang);
  return (
    <Frame t={t} {...w} min={4}>
      {w.words && <LearnRound words={w.words} t={t} />}
    </Frame>
  );
}

function LearnRound({ words, t }: { words: Word[]; t: Text }) {
  const [order, setOrder] = useState(() => shuffle(words).slice(0, 10));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const word = order[i];
  const options = useMemo(() => (word ? shuffle([word, ...shuffle(words.filter((x) => x.id !== word.id && x.tr !== word.tr)).slice(0, 3)]) : []), [word, words]);

  if (!word)
    return (
      <div className="rounded-3xl bg-background p-8 text-center shadow-soft">
        <p className="text-xl font-semibold">{fill(t.practiceDone, { good: right, n: order.length })}</p>
        <Button size="lg" className="mt-5" onClick={() => { setOrder(shuffle(words).slice(0, 10)); setI(0); setRight(0); setPicked(null); }}>
          <RotateCcwIcon /> {t.again}
        </Button>
      </div>
    );

  function pick(o: Word) {
    if (picked) return;
    setPicked(o.id);
    if (o.id === word!.id) setRight((r) => r + 1);
  }
  return (
    <div className="rounded-3xl bg-background p-6 shadow-soft">
      <p className="text-sm text-muted-foreground">{fill(t.counter, { i: i + 1, n: order.length })}</p>
      <p lang="en" className="mt-4 text-center text-3xl font-semibold">{word.en}</p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {options.map((o) => {
          const ok = picked && o.id === word.id;
          const bad = picked === o.id && o.id !== word.id;
          return (
            <button
              key={o.id}
              disabled={!!picked}
              onClick={() => pick(o)}
              className={cn("min-h-12 rounded-2xl border px-4 text-left transition", ok && "border-success bg-mint-soft", bad && "border-destructive bg-destructive/10", !picked && "hover:bg-muted")}
            >
              {o.tr}
            </button>
          );
        })}
      </div>
      {picked && (
        <Button size="lg" className="mt-5 w-full" onClick={() => { setI((x) => x + 1); setPicked(null); }}>
          {t.next}
        </Button>
      )}
    </div>
  );
}

/** «Найди пару»: tap an English word, then its translation. */
export function Match({ lang, t }: { lang: Locale; t: Text }) {
  const w = useWords(lang);
  return (
    <Frame t={t} {...w} min={3}>
      {w.words && <MatchRound words={w.words} t={t} />}
    </Frame>
  );
}

function MatchRound({ words, t }: { words: Word[]; t: Text }) {
  const deal = useCallback(() => {
    const set = shuffle(words).slice(0, 5);
    return { set, right: shuffle(set) };
  }, [words]);
  const [{ set, right }, setDeal] = useState(deal);
  const [left, setLeft] = useState<string | null>(null);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);

  function tapRight(id: string) {
    if (!left || done.has(id)) return;
    if (id === left) {
      setDone((d) => new Set(d).add(id));
      setLeft(null);
    } else {
      setWrong(id);
      window.setTimeout(() => setWrong(null), 600);
    }
  }
  const tile = "min-h-12 w-full rounded-2xl border px-3 text-left text-sm transition disabled:opacity-40";
  if (done.size === set.length)
    return (
      <div className="rounded-3xl bg-background p-8 text-center shadow-soft">
        <CheckIcon className="mx-auto size-8 text-success" />
        <p className="mt-2 text-xl font-semibold">{t.matchDone}</p>
        <Button size="lg" className="mt-5" onClick={() => { setDeal(deal()); setDone(new Set()); setLeft(null); }}>
          <RotateCcwIcon /> {t.again}
        </Button>
      </div>
    );
  return (
    <div className="rounded-3xl bg-background p-5 shadow-soft">
      <p className="mb-4 text-sm text-muted-foreground">{t.matchHint}</p>
      <div className="grid grid-cols-2 gap-2">
        <div className="grid gap-2">
          {set.map((w) => (
            <button key={w.id} lang="en" disabled={done.has(w.id)} aria-pressed={left === w.id} onClick={() => setLeft(w.id)} className={cn(tile, left === w.id && "border-brand bg-brand-soft", done.has(w.id) && "border-success")}>
              {w.en}
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {right.map((w) => (
            <button key={w.id} disabled={done.has(w.id)} onClick={() => tapRight(w.id)} className={cn(tile, wrong === w.id && "border-destructive bg-destructive/10", done.has(w.id) && "border-success")}>
              {w.tr}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
