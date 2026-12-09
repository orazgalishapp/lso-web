"use client";

import { useState } from "react";
import { ArrowRightIcon, CheckIcon, SlidersHorizontalIcon, XIcon } from "lucide-react";
import type {
  BuilderRound,
  DetectiveRound,
  MachineRound,
  PairsRound,
  SortRound,
  SpellRound,
  TimelineRound,
  TrueFalseRound,
} from "@/lib/games/types";
import { parseDetective } from "@/lib/games/validate";
import { cn } from "@/lib/utils";
import { fmt, Hint, Tile, useFlash, useShuffled, type GT, type RoundProps } from "./kit";

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/* ───────────── Tiles (Sentence builder + Tense machine) ───────────── */

function TilesBoard({ tiles, extra = [], t, onMistake, onSolved }: { tiles: string[]; extra?: string[]; t: GT; onMistake: () => void; onSolved: () => void }) {
  const pool = useShuffled(
    [...tiles, ...extra].map((text, id) => ({ text, id })),
    (a) => a.slice(0, tiles.length).every((x, i) => same(x.text, tiles[i])),
  );
  const [picked, setPicked] = useState<number[]>([]);
  const [state, setState] = useState<"play" | "wrong" | "done">("play");
  const text = (id: number) => pool.find((p) => p.id === id)!.text;

  const add = (id: number) => {
    if (state !== "play") return;
    const next = [...picked, id];
    setPicked(next);
    if (next.length < tiles.length) return;
    const words = next.map(text);
    if (words.every((w, i) => same(w, tiles[i]))) {
      setState("done");
      onSolved();
      return;
    }
    onMistake();
    setState("wrong");
    // Keep the correct beginning, give the rest back — the student continues from the first wrong tile.
    let k = 0;
    while (k < words.length && same(words[k], tiles[k])) k++;
    setTimeout(() => {
      setPicked(next.slice(0, k));
      setState("play");
    }, 700);
  };

  return (
    <div className="space-y-5">
      <div
        className={cn(
          "flex min-h-16 flex-wrap items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-3 transition",
          state === "done" ? "border-success bg-success/5" : state === "wrong" ? "border-destructive" : "border-border",
        )}
      >
        {picked.map((id) => (
          <Tile
            key={id}
            state={state === "done" ? "right" : state === "wrong" ? "wrong" : "selected"}
            onClick={() => state === "play" && setPicked(picked.filter((x) => x !== id))}
          >
            {text(id)}
          </Tile>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {pool.map((p) => (
          <Tile key={p.id} state={picked.includes(p.id) ? "ghost" : "idle"} disabled={picked.includes(p.id)} onClick={() => add(p.id)}>
            {p.text}
          </Tile>
        ))}
      </div>
      <Hint>{t.ui.tapWords}</Hint>
    </div>
  );
}

export function BuilderGame({ round, ctx, onMistake, onSolved }: RoundProps<BuilderRound>) {
  return (
    <div className="space-y-5">
      {round.prompt && <p className="text-center text-xl font-semibold">{round.prompt[ctx.lang]}</p>}
      <TilesBoard tiles={round.tiles} extra={round.extra} t={ctx.t} onMistake={onMistake} onSolved={onSolved} />
    </div>
  );
}

export function MachineGame({ round, ctx, onMistake, onSolved }: RoundProps<MachineRound>) {
  return (
    <div className="space-y-5">
      <div className="mx-auto max-w-lg rounded-2xl bg-ai-soft p-4 text-center">
        <p className="text-lg font-medium">{round.source}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ai px-3 py-1 text-sm font-semibold text-white">
          <SlidersHorizontalIcon className="size-3.5" />
          {round.change}
        </p>
      </div>
      <TilesBoard tiles={round.tiles} extra={round.extra} t={ctx.t} onMistake={onMistake} onSolved={onSolved} />
    </div>
  );
}

/* ───────────── Timeline ───────────── */

export function TimelineGame({ round, ctx, onMistake, onSolved }: RoundProps<TimelineRound>) {
  const order = useShuffled(round.events, (a) => a.every((x, i) => x === round.events[i]));
  const [done, setDone] = useState<string[]>([]);
  const [bad, flash] = useFlash();

  const tap = (e: string) => {
    if (done.includes(e) || done.length === round.events.length) return;
    if (e === round.events[done.length]) {
      const next = [...done, e];
      setDone(next);
      if (next.length === round.events.length) onSolved();
    } else {
      flash(e);
      onMistake();
    }
  };

  return (
    <div className="space-y-6">
      <p className="mx-auto max-w-lg rounded-2xl bg-muted p-4 text-center text-lg font-medium">{round.sentence}</p>
      <div className="relative mx-auto flex max-w-2xl items-stretch gap-2">
        <div className="absolute inset-x-4 top-1/2 h-1 -translate-y-1/2 rounded-full bg-brand/20" aria-hidden />
        {round.events.map((_, i) => (
          <div
            key={i}
            className={cn(
              "relative flex min-h-20 flex-1 flex-col items-center justify-center gap-1 rounded-2xl border-2 bg-background p-2 text-center text-sm",
              done[i] ? "border-success" : "border-dashed border-border",
            )}
          >
            <span className={cn("grid size-6 place-items-center rounded-full text-xs font-bold", done[i] ? "bg-success text-white" : "bg-muted text-muted-foreground")}>{i + 1}</span>
            <span className="font-medium">{done[i] ?? ""}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {order.map((e) => (
          <Tile key={e} state={done.includes(e) ? "ghost" : bad === e ? "wrong" : "idle"} disabled={done.includes(e)} onClick={() => tap(e)}>
            {e}
          </Tile>
        ))}
      </div>
      <Hint>{ctx.t.ui.tapEvents}</Hint>
    </div>
  );
}

/* ───────────── Error detective ───────────── */

export function DetectiveGame({ round, ctx, onMistake, onSolved }: RoundProps<DetectiveRound>) {
  const [parts] = useState(() => parseDetective(round.text) ?? [{ text: round.text }]);
  const errors = parts.filter((p) => "wrong" in p).length;
  const [found, setFound] = useState<number[]>([]);
  const [bad, flash] = useFlash();

  const hitError = (i: number) => {
    if (found.includes(i)) return;
    const next = [...found, i];
    setFound(next);
    if (next.length === errors) onSolved();
  };
  const missWord = (key: string) => {
    if (found.length === errors) return;
    flash(key);
    onMistake();
  };

  return (
    <div className="space-y-5">
      <Hint>{ctx.t.ui.findErrors}</Hint>
      <p className="mx-auto max-w-2xl rounded-2xl bg-background p-5 text-xl leading-loose shadow-soft">
        {parts.map((p, i) =>
          "wrong" in p ? (
            found.includes(i) ? (
              <span key={i}>
                <s className="text-destructive/70">{p.wrong}</s>
                {p.right && <span className="ml-1 rounded-md bg-success/10 px-1 font-semibold text-success">{p.right}</span>}
                {p.right ? p.after : ""}
              </span>
            ) : (
              <span key={i}>
                <button type="button" onClick={() => hitError(i)} className="rounded-md px-0.5 hover:bg-brand-soft">
                  {p.wrong}
                </button>
                {p.after}
              </span>
            )
          ) : (
            p.text.split(/(\s+)/).map((w, j) => {
              const key = `${i}-${j}`;
              return /[\p{L}\p{N}]/u.test(w) ? (
                <button
                  key={key}
                  type="button"
                  onClick={() => missWord(key)}
                  className={cn("rounded-md px-0.5 hover:bg-brand-soft", bad === key && "lso-shake bg-destructive/10 text-destructive")}
                >
                  {w}
                </button>
              ) : (
                <span key={key}>{w}</span>
              );
            })
          ),
        )}
      </p>
      <p className="text-center text-sm font-semibold">{fmt(ctx.t.ui.found, { f: found.length, n: errors })}</p>
    </div>
  );
}

/* ───────────── Memory pairs ───────────── */

export function PairsGame({ round, ctx, onMistake, onSolved }: RoundProps<PairsRound>) {
  const cards = useShuffled(round.pairs.flatMap(([a, b], pair) => [{ id: pair * 2, pair, text: a, side: 0 }, { id: pair * 2 + 1, pair, text: b, side: 1 }]));
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [seen, setSeen] = useState<number[]>([]);
  const [miss, setMiss] = useState(false);

  const flip = (id: number) => {
    const card = cards.find((c) => c.id === id)!;
    if (open.length === 2 || open.includes(id) || matched.includes(card.pair)) return;
    const next = [...open, id];
    setOpen(next);
    if (next.length < 2) return;
    const [a, b] = next.map((x) => cards.find((c) => c.id === x)!);
    setSeen((s) => [...new Set([...s, a.id, b.id])]);
    if (a.pair === b.pair) {
      const m = [...matched, a.pair];
      setMatched(m);
      setOpen([]);
      if (m.length === round.pairs.length) onSolved();
      return;
    }
    // A mismatch counts as a mistake only if the right partner had already been shown (a real memory slip).
    if (seen.includes(a.id ^ 1) || seen.includes(b.id ^ 1)) onMistake();
    setMiss(true);
    setTimeout(() => {
      setOpen([]);
      setMiss(false);
    }, 900);
  };

  return (
    <div className="space-y-4">
      <Hint>{ctx.t.ui.flip}</Hint>
      <div className={cn("mx-auto grid max-w-2xl gap-2.5", cards.length <= 6 ? "grid-cols-3" : "grid-cols-3 sm:grid-cols-4")}>
        {cards.map((c) => {
          const isOpen = open.includes(c.id) || matched.includes(c.pair);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => flip(c.id)}
              aria-label={isOpen ? c.text : "?"}
              className={cn(
                "grid min-h-20 place-items-center rounded-2xl border-2 p-2 text-center text-sm font-semibold transition sm:text-base",
                matched.includes(c.pair)
                  ? "border-success bg-success/10 text-success"
                  : isOpen
                    ? miss && open.length === 2
                      ? "lso-shake border-destructive bg-destructive/10"
                      : c.side
                        ? "border-ai bg-ai-soft"
                        : "border-brand bg-brand-soft text-brand-dark"
                    : "border-transparent bg-brand text-2xl text-white hover:bg-brand-dark",
              )}
            >
              {isOpen ? c.text : "?"}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── True or false ───────────── */

export function TrueFalseGame({ round, ctx, onMistake, onSolved }: RoundProps<TrueFalseRound>) {
  const [wrong, setWrong] = useState<boolean | null>(null);
  const [solved, setSolved] = useState(false);
  const pick = (v: boolean) => {
    if (solved || wrong === v) return;
    if (v === round.correct) {
      setSolved(true);
      onSolved();
    } else {
      setWrong(v);
      onMistake();
    }
  };
  const btn = (v: boolean) => (solved && v === round.correct ? "right" : wrong === v ? "wrong" : "idle");

  return (
    <div className="space-y-6">
      <p className={cn("mx-auto max-w-lg rounded-2xl bg-background p-6 text-center text-2xl font-semibold shadow-soft", solved && !round.correct && "text-destructive line-through decoration-2")}>
        {round.sentence}
      </p>
      {solved && !round.correct && round.fix && (
        <p className="text-center text-lg">
          <span className="text-muted-foreground">{ctx.t.ui.rightIs}</span> <span className="font-semibold text-success">{round.fix}</span>
        </p>
      )}
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <Tile state={btn(true)} className="flex min-h-14 items-center justify-center gap-2" onClick={() => pick(true)}>
          <CheckIcon className="size-5" />
          {ctx.t.ui.isRight}
        </Tile>
        <Tile state={btn(false)} className="flex min-h-14 items-center justify-center gap-2" onClick={() => pick(false)}>
          <XIcon className="size-5" />
          {ctx.t.ui.isWrong}
        </Tile>
      </div>
    </div>
  );
}

/* ───────────── Word sort ───────────── */

export function SortGame({ round, ctx, onMistake, onSolved }: RoundProps<SortRound>) {
  const order = useShuffled(round.items.map((_, i) => i));
  const [placed, setPlaced] = useState(0);
  const [bad, flash] = useFlash();
  const current = order[placed];

  const drop = (b: number) => {
    if (current === undefined) return;
    if (round.items[current].bucket === b) {
      setPlaced(placed + 1);
      if (placed + 1 === order.length) onSolved();
    } else {
      flash(String(b));
      onMistake();
    }
  };

  return (
    <div className="space-y-5">
      <Hint>{ctx.t.ui.pickItem}</Hint>
      <div className="flex min-h-16 items-center justify-center">
        {current !== undefined && (
          <span key={current} className="animate-in zoom-in-75 rounded-2xl bg-brand px-6 py-3 text-xl font-semibold text-white shadow-soft">
            {round.items[current].text}
          </span>
        )}
      </div>
      <div className={cn("grid gap-3", round.buckets.length === 3 ? "sm:grid-cols-3" : "grid-cols-2")}>
        {round.buckets.map((name, b) => (
          <button
            key={b}
            type="button"
            onClick={() => drop(b)}
            className={cn(
              "flex min-h-36 flex-col items-center gap-2 rounded-3xl border-2 border-dashed p-3 transition hover:border-brand hover:bg-brand-soft/40",
              bad === String(b) ? "lso-shake border-destructive bg-destructive/5" : "border-border",
            )}
          >
            <span className="rounded-full bg-sun-soft px-4 py-1 text-lg font-bold">{name}</span>
            <span className="flex flex-wrap justify-center gap-1.5">
              {order.slice(0, placed).filter((i) => round.items[i].bucket === b).map((i) => (
                <span key={i} className="rounded-lg bg-success/10 px-2 py-0.5 text-sm font-medium text-success">
                  {round.items[i].text}
                </span>
              ))}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Spell it ───────────── */

export function SpellGame({ round, ctx, onMistake, onSolved }: RoundProps<SpellRound>) {
  const word = round.word;
  // Trap and boss stages add two letters that are not needed.
  const [decoys] = useState(() => (ctx.stage >= 3 ? ["e", "a", "i", "o", "s", "r", "t"].filter((l) => !word.toLowerCase().includes(l)).slice(0, 2) : []));
  const letters = useShuffled([...word.split(""), ...decoys].map((ch, id) => ({ ch, id })), (a) => a.map((x) => x.ch).join("") === word);
  const [used, setUsed] = useState<number[]>([]);
  const [bad, flash] = useFlash();

  const tap = (id: number) => {
    if (used.includes(id) || used.length === word.length) return;
    const ch = letters.find((l) => l.id === id)!.ch;
    if (same(ch, word[used.length])) {
      const next = [...used, id];
      setUsed(next);
      if (next.length === word.length) onSolved();
    } else {
      flash(String(id));
      onMistake();
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-center text-2xl font-semibold">{round.clue[ctx.lang]}</p>
      <div className="flex flex-wrap justify-center gap-1.5">
        {word.split("").map((ch, i) => (
          <span
            key={i}
            className={cn(
              "grid size-10 place-items-center rounded-xl border-2 text-xl font-bold sm:size-11",
              i < used.length ? "border-success bg-success/10 text-success" : "border-dashed border-border",
            )}
          >
            {i < used.length ? ch : ""}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {letters.map((l) => (
          <Tile
            key={l.id}
            state={used.includes(l.id) ? "ghost" : bad === String(l.id) ? "wrong" : "idle"}
            disabled={used.includes(l.id)}
            className="size-12 p-0 text-xl lowercase"
            onClick={() => tap(l.id)}
          >
            {l.ch}
          </Tile>
        ))}
      </div>
      <Hint>
        {ctx.t.ui.spell} <ArrowRightIcon className="inline size-3.5" />
      </Hint>
    </div>
  );
}
