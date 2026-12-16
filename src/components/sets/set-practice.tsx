"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, CheckCircle2Icon, Loader2Icon, RotateCcwIcon, XCircleIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type StudySet } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Cards, Learn, PRACTICE_T, Quiz, type Tx, type Word } from "@/components/learning/lesson-practice";
import { pictureUrl, setSize } from "@/components/sets/study-sets";
import { useSession, isTutor } from "@/components/app/session";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const S = {
  ru: {
    from: "Набор от {name}",
    mineBack: "Наборы и картинки",
    studentBack: "Мои задания",
    where: "Где это?",
    names: "Подписи",
    findIt: "Нажмите на картинке:",
    found: "Найдено {n} из {total}",
    wellDone: "Готово: {score} из {total} с первой попытки",
    savedSet: "Результат сохранён — преподаватель его увидит.",
    preview: "Так набор увидит ученик. Результаты учеников видны в «Наборы и картинки».",
  },
  kk: {
    from: "{name} жіберген жиын",
    mineBack: "Жиындар мен суреттер",
    studentBack: "Менің тапсырмаларым",
    where: "Бұл қайда?",
    names: "Белгілер",
    findIt: "Суреттен басыңыз:",
    found: "{total} ішінен {n} табылды",
    wellDone: "Дайын: бірінші әрекетпен {total} ішінен {score}",
    savedSet: "Нәтиже сақталды — мұғалім оны көреді.",
    preview: "Оқушы жиынды осылай көреді. Оқушылардың нәтижелері «Жиындар мен суреттер» бетінде.",
  },
};
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
type Assigned = StudySet & { bestScore: number | null; total: number | null };

/** A tutor's study set: cards, learn, quiz; for a labelled picture also «where is it?» and the named picture. */
export function SetPractice({ id, lang }: { id: string; lang: Locale }) {
  const t = PRACTICE_T[lang];
  const s = S[lang];
  const { me } = useSession();
  const tutor = me ? isTutor(me) : false;
  const [set, setSet] = useState<Assigned | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"where" | "names" | "cards" | "learn" | "quiz">("cards");

  useEffect(() => {
    let off = false;
    Promise.all([api<StudySet>(`/study-sets/${id}`), api<{ items: Assigned[] }>("/study-sets/assigned").catch(() => ({ items: [] as Assigned[] }))])
      .then(([one, mine]) => {
        if (off) return;
        const a = mine.items.find((x) => x.id === id);
        setSet(a ?? { ...one, bestScore: null, total: null });
        if (one.kind === "picture") setTab("where");
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [id, lang]);

  const words: Word[] = useMemo(
    () => (set ? (set.kind === "words" ? set.words : set.labels.map((l) => ({ en: l.en, tr: l.tr || l.en }))) : []),
    [set],
  );
  const backHref = href(lang, tutor ? "/app/lessons/sets" : "/app/lessons");
  const back = (
    <Link href={backHref} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      {tutor ? s.mineBack : t.back}
    </Link>
  );
  if (error) return <div className="mx-auto max-w-2xl">{back}<p className="mt-4 rounded-2xl bg-muted p-4 text-sm">{error}</p></div>;
  if (!set) return <Loader2Icon className="mx-auto mt-24 size-6 animate-spin text-muted-foreground" />;
  const assigned = !set.mine;
  const tabs = [...(set.kind === "picture" ? (["where", "names"] as const) : []), ...(["cards", "learn", "quiz"] as const)];
  const label = (k: (typeof tabs)[number]) => (k === "where" ? s.where : k === "names" ? s.names : t.tabs[k]);

  return (
    <div className="mx-auto max-w-2xl">
      {back}
      <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">{set.title}</h1>
      <p className="mt-1 text-muted-foreground">
        {set.by && assigned ? fill(s.from, { name: set.by }) : setSize(lang, set)}
        {set.level && ` · ${set.level}`}
      </p>
      {tutor && set.mine && <p className="mt-3 rounded-2xl bg-brand-soft px-4 py-2 text-sm text-brand-dark">{s.preview}</p>}
      <div role="tablist" className="mt-5 inline-flex max-w-full flex-wrap rounded-3xl bg-background p-1 shadow-soft">
        {tabs.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn("rounded-full px-4 py-1.5 text-sm font-medium transition", tab === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground")}
          >
            {label(k)}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {tab === "where" && set.pictureId && <WhereIsIt set={set} s={s} again={t.again} />}
        {tab === "names" && set.pictureId && <Named set={set} />}
        {tab === "cards" && <Cards words={words} t={t} />}
        {tab === "learn" && <Learn words={words} t={t} />}
        {tab === "quiz" && (
          <Quiz
            best={set.bestScore !== null && set.total ? { best: set.bestScore, total: set.total } : null}
            save={async (score, total) => {
              if (!assigned) return "";
              const r = await api<{ bestScore: number | null; total: number | null }>(`/study-sets/${set.id}/result`, { method: "PUT", body: { score, total } });
              setSet((x) => x && { ...x, ...r });
              return s.savedSet;
            }}
            backHref={backHref}
            words={words}
            mistakes={[]}
            builds={[]}
            t={t as Tx}
            lang={lang}
          />
        )}
      </div>
    </div>
  );
}

/** The picture with every point named (to study before «where is it?»). */
function Named({ set }: { set: StudySet }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-background shadow-soft">
      {/* eslint-disable-next-line @next/next/no-img-element -- private picture from our API */}
      <img src={pictureUrl(set.pictureId!)} alt="" className="block w-full select-none" draggable={false} />
      {set.labels.map((l, i) => (
        <span
          key={i}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand px-2.5 py-1 text-xs font-semibold text-white shadow ring-2 ring-white"
          style={{ left: `${l.x}%`, top: `${l.y}%` }}
          title={l.tr}
        >
          {l.en}
        </span>
      ))}
    </div>
  );
}

/** «Where is it?»: a word is shown, the student taps its point on the picture. The first-try score is shown at the end. */
function WhereIsIt({ set, s, again }: { set: StudySet; s: (typeof S)["ru"]; again: string }) {
  const [order, setOrder] = useState(() => set.labels.map((_, i) => i).sort(() => Math.random() - 0.5));
  const [k, setK] = useState(0);
  const [firstTry, setFirstTry] = useState<boolean[]>([]);
  const [wrongAt, setWrongAt] = useState<number | null>(null);
  const [missedOnce, setMissedOnce] = useState(false);
  const done = k >= order.length;
  const target = done ? null : set.labels[order[k]!]!;

  function tap(i: number) {
    if (done) return;
    if (i === order[k]) {
      setFirstTry((f) => [...f, !missedOnce]);
      setMissedOnce(false);
      setWrongAt(null);
      setK((x) => x + 1);
    } else {
      setMissedOnce(true);
      setWrongAt(i);
    }
  }
  const score = firstTry.filter(Boolean).length;

  return (
    <div>
      <p className="text-center text-lg">
        {done ? (
          <span className="inline-flex items-center gap-1.5 font-semibold text-mint">
            <CheckCircle2Icon className="size-5" />
            {fill(s.wellDone, { score, total: order.length })}
          </span>
        ) : (
          <>
            {s.findIt} <b className="text-2xl">{target!.en}</b>
          </>
        )}
      </p>
      <p className="mt-1 text-center text-xs text-muted-foreground">{fill(s.found, { n: k, total: order.length })}</p>
      <div className="relative mt-3 overflow-hidden rounded-3xl bg-background shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element -- private picture from our API */}
        <img src={pictureUrl(set.pictureId!)} alt="" className="block w-full select-none" draggable={false} />
        {set.labels.map((l, i) => {
          const foundIdx = order.slice(0, k).indexOf(i);
          return (
            <button
              key={i}
              onClick={() => tap(i)}
              aria-label={foundIdx >= 0 ? l.en : `${i + 1}`}
              className={cn(
                "absolute grid min-h-8 min-w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full px-2 text-xs font-bold shadow ring-2 ring-white transition",
                foundIdx >= 0 ? "bg-mint text-white" : wrongAt === i ? "animate-pulse bg-destructive text-white" : "bg-foreground/70 text-white hover:bg-brand",
              )}
              style={{ left: `${l.x}%`, top: `${l.y}%` }}
            >
              {foundIdx >= 0 ? l.en : wrongAt === i ? <XCircleIcon className="size-4" /> : "?"}
            </button>
          );
        })}
      </div>
      {done && (
        <div className="mt-3 flex justify-center">
          <Button
            variant="outline"
            onClick={() => {
              setOrder((o) => [...o].sort(() => Math.random() - 0.5));
              setK(0);
              setFirstTry([]);
              setWrongAt(null);
              setMissedOnce(false);
            }}
          >
            <RotateCcwIcon className="size-4" />
            {again}
          </Button>
        </div>
      )}
    </div>
  );
}
