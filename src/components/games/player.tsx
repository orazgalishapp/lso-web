"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  BookOpenIcon,
  FlagIcon,
  FlameIcon,
  LightbulbIcon,
  RotateCcwIcon,
  SparklesIcon,
  TimerIcon,
  TrendingDownIcon,
  TrendingUpIcon,
  ShuffleIcon,
  TrophyIcon,
  XIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { TEMPLATE_BY_ID } from "@/lib/games/catalog";
import type { GameResponse, L10n, RoundMap, TemplateId } from "@/lib/games/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fmt, type Ctx, type GT, type RoundProps } from "./kit";
import { BuilderGame, DetectiveGame, MachineGame, PairsGame, SortGame, SpellGame, TimelineGame, TrueFalseGame } from "./rounds-a";
import { DominoGame, HeadlineGame, LadderGame, RulerGame, WhereGame } from "./rounds-b";
import { SceneGame } from "./rounds-c";
import { api } from "@/lib/api/client";
import { roundText } from "@/lib/games/round-text";
import { SCENES } from "@/lib/games/scenes";
import { reportComplete, reportProblem, sendResult } from "./store";

const SCREENS: { [K in TemplateId]: ComponentType<RoundProps<RoundMap[K]>> } = {
  builder: BuilderGame,
  timeline: TimelineGame,
  detective: DetectiveGame,
  pairs: PairsGame,
  truefalse: TrueFalseGame,
  sort: SortGame,
  spell: SpellGame,
  machine: MachineGame,
  headline: HeadlineGame,
  domino: DominoGame,
  where: WhereGame,
  ruler: RulerGame,
  ladder: LadderGame,
  scene: SceneGame,
};

/** Seconds a round gets in the boss stage. */
const BOSS_SECONDS: Partial<Record<TemplateId, number>> = { scene: 45, pairs: 50, sort: 40, detective: 30, timeline: 25, builder: 25, machine: 25, spell: 25 };
const bossSeconds = (t: TemplateId) => BOSS_SECONDS[t] ?? 15;

type Result = { clean: boolean; tip: L10n; round: RoundMap[TemplateId] };

/** Whole minutes since `t` (at least 1), for the progress page. Outside the component: reading the clock is not render work. */
const now = () => Date.now();
const minutesSince = (t: number) => Math.max(1, Math.ceil((now() - (t || now())) / 60_000));

export function GamePlayer({
  data,
  lang,
  t,
  teacher,
  onExit,
  onRegenerate,
  onChangeTemplate,
}: {
  data: GameResponse;
  lang: Locale;
  t: GT;
  teacher: { name: string; face: string };
  onExit: () => void;
  /** Present when the game came from the student's own request: a new variation at level −1 / 0 / +1. */
  onRegenerate?: (dir: -1 | 0 | 1) => void;
  /** «Сменить шаблон»: the same words in another game. */
  onChangeTemplate?: () => void;
}) {
  const game = data.game;
  const info = TEMPLATE_BY_ID[game.template];
  const flat = game.stages.flatMap((s, si) => s.rounds.map((round, ri) => ({ si, ri, round })));
  const bossRounds = game.stages[3].rounds.length;
  const maxScore = (flat.length - bossRounds) * 10 + Array.from({ length: bossRounds }, (_, i) => 10 * Math.min(1 + i, 3)).reduce((a, b) => a + b, 0);

  const [phase, setPhase] = useState<"intro" | "play" | "done">("intro");
  const [replay, setReplay] = useState(0);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [roundMistakes, setRoundMistakes] = useState(0);
  const [sheet, setSheet] = useState<"tip" | "rule" | null>(null);
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [timeUp, setTimeUp] = useState(false);
  const [reported, setReported] = useState(false);
  /** Result reached «Прогресс» (signed in, API up). */
  const [saved, setSaved] = useState(false);
  const startedAt = useRef(0);
  const nextRef = useRef<HTMLButtonElement>(null);
  const begin = () => {
    startedAt.current = now();
    setSaved(false);
    setPhase("play");
  };

  const cur = flat[Math.min(index, flat.length - 1)];
  const boss = cur.si === 3;

  const finish = (all: Result[], up = false) => {
    setPhase("done");
    setTimeUp(up);
    setTimeLeft(null);
    const msg = {
      type: "LESSON_GAME_COMPLETE" as const,
      template: game.template,
      topic: game.topic,
      level: game.level,
      score,
      maxScore,
      correct: all.filter((r) => r.clean).length,
      totalQuestions: flat.length,
      mistakes: all.filter((r) => !r.clean).map((r) => r.tip.ru),
    };
    reportComplete(msg);
    const missed = all.filter((r) => !r.clean).map((r) => ({ ...roundText(game.template, r.round, lang), tip: r.tip }));
    void sendResult(msg, { minutes: minutesSince(startedAt.current), contentId: data.contentId, missed }).then(setSaved);
  };

  const next = () => {
    if (index + 1 >= flat.length) return finish(results);
    const n = flat[index + 1];
    if (n.si === 3 && cur.si !== 3) {
      // The boss streak (×1 → ×2 → ×3) starts fresh, so the score can't pass maxScore.
      setStreak(0);
      setTimeLeft(flat.filter((f) => f.si === 3).length * bossSeconds(game.template));
    }
    setIndex(index + 1);
    setSolved(false);
    setRoundMistakes(0);
    setSheet(null);
  };

  const onMistake = () => {
    if (solved || phase !== "play") return;
    setMistakes((m) => m + 1);
    setRoundMistakes((c) => c + 1);
    setStreak(0);
    // The tip pauses the game only on the first mistake of a round; after that we just count.
    if (roundMistakes === 0) setSheet("tip");
  };

  const onSolved = () => {
    if (solved) return;
    const clean = roundMistakes === 0;
    setSolved(true);
    setScore((s) => s + (clean ? 10 * (boss ? Math.min(1 + streak, 3) : 1) : 3));
    setStreak((s) => (clean ? s + 1 : 0));
    setResults((r) => [...r, { clean, tip: cur.round.tip, round: cur.round }]);
  };

  // Boss stage: auto-advance after a short "Верно!", so the timer feels like a sprint.
  useEffect(() => {
    if (!solved) return;
    if (boss) {
      const id = setTimeout(() => nextRef.current?.click(), 800);
      return () => clearTimeout(id);
    }
    nextRef.current?.focus();
  }, [solved, boss]);

  // Boss timer runs while no tip is open.
  useEffect(() => {
    if (timeLeft === null || phase !== "play" || sheet) return;
    const id = setTimeout(() => {
      if (timeLeft > 1) return setTimeLeft(timeLeft - 1);
      // Time is up: rounds that were not reached count as missed.
      const missed = flat.slice(results.length).map((f) => ({ clean: false, tip: f.round.tip, round: f.round }));
      const all = [...results, ...missed];
      setResults(all);
      finish(all, true);
    }, 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase, sheet, results, score]);

  const restart = () => {
    begin();
    setReplay((r) => r + 1);
    setIndex(0);
    setResults([]);
    setMistakes(0);
    setRoundMistakes(0);
    setSheet(null);
    setSolved(false);
    setScore(0);
    setStreak(0);
    setTimeLeft(null);
    setTimeUp(false);
  };

  const Screen = SCREENS[game.template] as ComponentType<RoundProps<unknown>>;
  const ctx: Ctx = { lang, t, stage: cur.si + 1, index, total: flat.length, mistakes, prev: game.stages[cur.si].rounds.slice(0, cur.ri) };
  const stageRounds = game.stages[cur.si].rounds.length;

  /* ───── Intro ───── */
  if (phase === "intro") {
    return (
      <Shell onExit={onExit} t={t}>
        <div className="mx-auto max-w-xl space-y-6 py-4 text-center">
          <Badges data={data} t={t} lang={lang} />
          <div>
            <p className="text-sm font-semibold text-ai">{info.name[lang]}</p>
            <h2 className="mt-1 text-2xl font-semibold sm:text-3xl">{game.topic}</h2>
            <p className="mt-1 text-muted-foreground">{info.how[lang]}</p>
          </div>
          <div className="flex items-start gap-3 rounded-3xl bg-ai-soft p-4 text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={teacher.face} alt="" className="size-12 shrink-0 rounded-full object-cover ring-2 ring-white" />
            <div>
              <p className="text-sm font-semibold">
                {teacher.name} · {t.rule}
              </p>
              <p className="mt-0.5">{game.rule[lang]}</p>
            </div>
          </div>
          <ol className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
            {t.stages.map((s, i) => (
              <li key={s} className="flex items-center gap-2 rounded-2xl bg-muted px-3 py-2 text-left">
                <span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-xs font-bold", i === 3 ? "bg-sun" : "bg-background")}>{i === 3 ? <TimerIcon className="size-3.5" /> : i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
          <Button size="xl" className="w-full sm:w-auto sm:min-w-56" onClick={begin}>
            {t.start}
          </Button>
        </div>
      </Shell>
    );
  }

  /* ───── Results ───── */
  if (phase === "done") {
    const correct = results.filter((r) => r.clean).length;
    const tips = [...new Map(results.filter((r) => !r.clean).map((r) => [r.tip[lang], r.tip[lang]])).values()];
    return (
      <Shell onExit={onExit} t={t}>
        <div className="mx-auto max-w-xl space-y-6 py-4 text-center">
          <div className="mx-auto grid size-16 place-items-center rounded-3xl bg-sun-soft text-warning">
            <TrophyIcon className="size-8" />
          </div>
          <div>
            {timeUp && <p className="font-semibold text-warning">{t.timeUp}</p>}
            <h2 className="text-2xl font-semibold">{t.resultTitle}</h2>
            <p className="mt-1 text-muted-foreground">{game.topic}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-brand-soft p-4">
              <p className="text-3xl font-bold text-brand-dark">{score}</p>
              <p className="text-sm text-brand-dark/80">
                / {maxScore} {t.points}
              </p>
            </div>
            <div className="rounded-2xl bg-mint-soft p-4">
              <p className="text-3xl font-bold text-mint">
                {correct}/{flat.length}
              </p>
              <p className="text-sm text-foreground/70">{t.firstTry}</p>
            </div>
          </div>
          <div className="rounded-3xl bg-background p-5 text-left shadow-soft">
            <p className="font-semibold">{tips.length ? t.mistakesTitle : t.noMistakes}</p>
            {tips.length > 0 && (
              <ul className="mt-3 space-y-2">
                {tips.map((x) => (
                  <li key={x} className="flex gap-2 text-sm">
                    <LightbulbIcon className="mt-0.5 size-4 shrink-0 text-warning" />
                    {x}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {saved && <p className="text-sm text-muted-foreground">{t.saved}</p>}
          {game.template === "scene" && <SceneWords rounds={results.map((r) => r.round as RoundMap["scene"])} t={t} lang={lang} />}
          <div className="flex flex-wrap justify-center gap-2">
            <Button size="xl" onClick={restart}>
              <RotateCcwIcon />
              {t.again}
            </Button>
            {onRegenerate && (
              <>
                <Button size="xl" variant="outline" onClick={() => onRegenerate(1)}>
                  <TrendingUpIcon />
                  {t.harder}
                </Button>
                <Button size="xl" variant="outline" onClick={() => onRegenerate(-1)}>
                  <TrendingDownIcon />
                  {t.easier}
                </Button>
              </>
            )}
            {onChangeTemplate && (
              <Button size="xl" variant="outline" onClick={onChangeTemplate}>
                <ShuffleIcon />
                {t.changeTemplate}
              </Button>
            )}
            <Button size="xl" variant="ghost" onClick={onExit}>
              {t.other}
            </Button>
          </div>
          <button
            type="button"
            disabled={reported}
            onClick={() => {
              void reportProblem({ kind: "game", contentId: data.contentId, body: game, topic: game.topic, level: game.level });
              setReported(true);
            }}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground disabled:hover:text-muted-foreground"
          >
            <FlagIcon className="size-3.5" />
            {reported ? t.reported : t.report}
          </button>
        </div>
      </Shell>
    );
  }

  /* ───── Play ───── */
  return (
    <Shell
      onExit={onExit}
      t={t}
      top={
        <div className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-2">
          <div className="flex min-w-40 flex-1 gap-1" aria-label={fmt(t.stageOf, { i: cur.si + 1 })}>
            {game.stages.map((s, si) => (
              <span key={si} className="h-2 flex-1 overflow-hidden rounded-full bg-brand/15">
                <span
                  className={cn("block h-full rounded-full transition-all", si === 3 ? "bg-sun" : "bg-brand")}
                  style={{ width: `${si < cur.si ? 100 : si > cur.si ? 0 : ((cur.ri + (solved ? 1 : 0)) / s.rounds.length) * 100}%` }}
                />
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold tabular-nums">
            {score} <span className="font-normal text-muted-foreground">{t.points}</span>
          </span>
          {boss && streak > 0 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-0.5 text-sm font-semibold">
              <FlameIcon className="size-4 text-warning" />×{Math.min(1 + streak, 3)}
            </span>
          )}
          {timeLeft !== null && (
            <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-sm font-semibold tabular-nums", timeLeft <= 5 ? "bg-destructive/10 text-destructive" : "bg-muted")}>
              <TimerIcon className="size-4" />
              {timeLeft}
            </span>
          )}
        </div>
      }
    >
      <div className="relative">
        <div className="mb-5 flex items-center justify-between gap-3">
          <p className="text-sm">
            <span className="font-semibold">{t.stages[cur.si]}</span>{" "}
            <span className="text-muted-foreground">
              · {fmt(t.stageOf, { i: cur.si + 1 })} · {fmt(t.roundOf, { i: cur.ri + 1, n: stageRounds })}
            </span>
          </p>
          <button type="button" onClick={() => setSheet("rule")} className="inline-flex items-center gap-1 rounded-full bg-ai-soft px-3 py-1 text-sm font-medium text-ai hover:bg-ai/15">
            <BookOpenIcon className="size-3.5" />
            {t.rule}
          </button>
        </div>

        <div className={cn("min-h-72", sheet && "pointer-events-none")} aria-hidden={!!sheet}>
          <Screen key={`${replay}-${index}`} round={cur.round} ctx={ctx} onMistake={onMistake} onSolved={onSolved} />
        </div>

        {/* Feedback after a solved round */}
        <div className="mt-6 flex min-h-12 items-center justify-center gap-3">
          {solved && (
            <>
              <span className="animate-in font-semibold text-success fade-in">
                {t.correct} +{roundMistakes === 0 ? 10 * (boss ? Math.min(streak, 3) || 1 : 1) : 3}
              </span>
              <Button ref={nextRef} size="xl" className="animate-in fade-in" onClick={next}>
                {t.next}
              </Button>
            </>
          )}
        </div>

        {/* Tip (first mistake) or rule — pauses the round */}
        {sheet && (
          <div className="absolute inset-x-0 bottom-0 z-10 animate-in rounded-3xl border bg-background p-5 shadow-[0_-8px_40px_rgb(37_33_59/0.15)] slide-in-from-bottom-4">
            <div className="flex items-start gap-3">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-2xl", sheet === "tip" ? "bg-sun-soft text-warning" : "bg-ai-soft text-ai")}>
                {sheet === "tip" ? <LightbulbIcon className="size-5" /> : <BookOpenIcon className="size-5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-muted-foreground">{sheet === "tip" ? t.tipTitle : t.rule}</p>
                <p className="mt-0.5 text-lg">{sheet === "tip" ? cur.round.tip[lang] : game.rule[lang]}</p>
              </div>
            </div>
            <Button size="xl" className="mt-4 w-full" autoFocus onClick={() => setSheet(null)}>
              {t.gotIt}
            </Button>
          </div>
        )}
      </div>
    </Shell>
  );
}

function Shell({ children, top, onExit, t }: { children: React.ReactNode; top?: React.ReactNode; onExit: () => void; t: GT }) {
  return (
    <section className="mx-auto max-w-4xl rounded-[2rem] bg-page p-4 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        {top ?? <span className="flex-1" />}
        <button type="button" onClick={onExit} aria-label={t.quit} className="grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-background hover:text-foreground">
          <XIcon className="size-5" />
        </button>
      </div>
      {children}
    </section>
  );
}

/** «Найди на картинке»: offer the words of this picture for «Мои слова» (source game). */
function SceneWords({ rounds, t, lang }: { rounds: RoundMap["scene"][]; t: GT; lang: Locale }) {
  const [state, setState] = useState<"idle" | "busy" | number>("idle");
  const words = [...new Map(rounds.flatMap((r) => r.find.map((f) => SCENES[r.scene].kinds[f.thing])).filter((k) => !!k).map((k) => [k.word, k])).values()];
  if (!words.length) return null;
  const add = async () => {
    setState("busy");
    let n = 0;
    for (const w of words) {
      try {
        await api("/me/words", { body: { en: w.word, tr: w[lang], source: "game" } });
        n++;
      } catch {
        /* limit or offline: the rest still try */
      }
    }
    setState(n);
  };
  return (
    <div className="rounded-3xl bg-mint-soft p-4 text-left">
      <p lang="en" className="text-sm">
        {words.map((w) => w.word).join(" · ")}
      </p>
      {typeof state === "number" ? (
        <p className="mt-2 text-sm font-semibold text-mint">{fmt(t.wordsAdded, { n: state })}</p>
      ) : (
        <Button className="mt-3" variant="secondary" size="lg" disabled={state === "busy"} onClick={() => void add()}>
          <BookOpenIcon />
          {fmt(t.addWords, { n: words.length })}
        </Button>
      )}
    </div>
  );
}

function Badges({ data, t, lang }: { data: GameResponse; t: GT; lang: Locale }) {
  const kind = TEMPLATE_BY_ID[data.game.template].kind;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap justify-center gap-1.5 text-xs font-semibold">
        <span className="rounded-full bg-muted px-2.5 py-1">{data.game.level}</span>
        <span className="rounded-full bg-brand-soft px-2.5 py-1 text-brand-dark">{t.kinds[kind]}</span>
        <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1", data.source === "sample" ? "bg-muted" : "bg-ai-soft text-ai")}>
          {data.source !== "sample" && <SparklesIcon className="size-3" />}
          {t.source[data.source]}
        </span>
      </div>
      {data.note && data.note in t.notes && (
        <p className="rounded-2xl bg-sun-soft px-4 py-2 text-sm" lang={lang}>
          {t.notes[data.note as keyof GT["notes"]]}
        </p>
      )}
      {data.source === "ai" && data.remaining && data.remaining.max !== null && (
        <p className="text-xs text-muted-foreground">{fmt(t.remaining, { used: data.remaining.used, max: data.remaining.max })}</p>
      )}
    </div>
  );
}

