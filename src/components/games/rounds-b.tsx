"use client";

import { useState } from "react";
import { LinkIcon, NewspaperIcon } from "lucide-react";
import type { DominoRound, HeadlineRound, LadderRound, Place, RulerRound, Thing, WhereRound } from "@/lib/games/types";
import { cn } from "@/lib/utils";
import { fmt, Gap, Hint, shuffle, Tile, useFlash, useShuffled, type RoundProps } from "./kit";

/** Options under a gap: a wrong pick turns red and stays disabled, the student tries again. */
function Options({ options, answer, onMistake, onSolved, solved }: { options: string[]; answer: number; onMistake: () => void; onSolved: () => void; solved: boolean }) {
  const [wrong, setWrong] = useState<number[]>([]);
  const order = useShuffled(options.map((_, i) => i));
  return (
    <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))]">
      {order.map((i) => (
        <Tile
          key={i}
          state={solved && i === answer ? "right" : wrong.includes(i) ? "wrong" : "idle"}
          disabled={solved || wrong.includes(i)}
          className="min-h-12"
          onClick={() => {
            if (i === answer) onSolved();
            else {
              setWrong([...wrong, i]);
              onMistake();
            }
          }}
        >
          {options[i]}
        </Tile>
      ))}
    </div>
  );
}

function useSolved(onSolved: () => void) {
  const [solved, setSolved] = useState(false);
  return [
    solved,
    () => {
      setSolved(true);
      onSolved();
    },
  ] as const;
}

/* ───────────── Headline editor ───────────── */

export function HeadlineGame({ round, ctx, onMistake, onSolved }: RoundProps<HeadlineRound>) {
  const [solved, solve] = useSolved(onSolved);
  return (
    <div className="space-y-6">
      <div className="mx-auto max-w-lg overflow-hidden rounded-2xl border-2 border-foreground/80 bg-[#FFFDF7] shadow-soft">
        <p className="flex items-center gap-1.5 border-b-2 border-foreground/80 px-4 py-1.5 text-xs font-bold tracking-widest text-foreground/70 uppercase">
          <NewspaperIcon className="size-3.5" />
          {ctx.t.ui.newsDesk}
        </p>
        <p className="px-4 pt-4 font-serif text-2xl leading-tight font-black tracking-tight uppercase">{round.headline}</p>
        <p className="px-4 pt-3 pb-5 font-serif text-lg">
          <Gap sentence={round.sentence} fill={solved ? round.options[round.answer] : undefined} />
        </p>
      </div>
      <Options options={round.options} answer={round.answer} onMistake={onMistake} onSolved={solve} solved={solved} />
    </div>
  );
}

/* ───────────── Conditional domino ───────────── */

export function DominoGame({ round, ctx, onMistake, onSolved }: RoundProps<DominoRound>) {
  const [solved, solve] = useSolved(onSolved);
  const prev = ctx.prev as DominoRound[];
  return (
    <div className="space-y-5">
      <ol className="mx-auto max-w-xl space-y-1.5">
        {prev.map((r, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
            <LinkIcon className="size-3.5 shrink-0 text-success" />
            <span className="rounded-xl bg-success/5 px-3 py-1.5 ring-1 ring-success/20">
              <Gap sentence={r.sentence} fill={r.options[r.answer]} />
            </span>
          </li>
        ))}
      </ol>
      <div className="mx-auto flex max-w-xl overflow-hidden rounded-2xl border-2 border-foreground/80 bg-background text-lg shadow-soft">
        <span className="grid w-10 shrink-0 place-items-center border-r-2 border-dashed border-foreground/30 bg-sun-soft text-sm font-bold">{prev.length + 1}</span>
        <p className="p-4 font-medium">
          <Gap sentence={round.sentence} fill={solved ? round.options[round.answer] : undefined} />
        </p>
      </div>
      <Options options={round.options} answer={round.answer} onMistake={onMistake} onSolved={solve} solved={solved} />
      <Hint>{ctx.t.ui.chain}</Hint>
    </div>
  );
}

/* ───────────── Where is it? ───────────── */

const EMOJI: Record<Thing, string> = { cat: "🐈", ball: "⚽", phone: "📱", keys: "🔑", apple: "🍎", book: "📘" };
const TABLE_PLACES: Place[] = ["on", "under", "above", "next to", "behind", "in front of"];

/** Bottom-centre of the object for each place, in % of the scene (x, y), plus scale and layer. */
const SPOT: Record<Place, { x: number; y: number; s: number; z: number }> = {
  on: { x: 50, y: 48, s: 1, z: 2 },
  under: { x: 50, y: 88, s: 1, z: 2 },
  above: { x: 50, y: 24, s: 1, z: 2 },
  "next to": { x: 84, y: 88, s: 1, z: 2 },
  behind: { x: 56, y: 54, s: 1, z: 0 },
  "in front of": { x: 42, y: 96, s: 1.15, z: 3 },
  in: { x: 50, y: 66, s: 1, z: 0 },
  between: { x: 50, y: 88, s: 1, z: 2 },
};

function Scene({ thing, place, show = true, small = false }: { thing: Thing; place: Place; show?: boolean; small?: boolean }) {
  const kind = place === "in" ? "box" : place === "between" ? "boxes" : "table";
  const spot = SPOT[place];
  return (
    <div className={cn("relative mx-auto w-full overflow-hidden bg-mint-soft", small ? "h-32 rounded-2xl" : "h-56 max-w-sm rounded-3xl")}>
      <div className="absolute inset-x-0 top-[88%] bottom-0 bg-mint/25" aria-hidden />
      {kind === "table" && (
        <div aria-hidden className="absolute inset-0 z-[1]">
          <div className="absolute top-[48%] left-[28%] h-[5%] w-[44%] rounded-md bg-[#B9875A]" />
          <div className="absolute top-[53%] left-[31%] h-[35%] w-[3%] bg-[#9C6E45]" />
          <div className="absolute top-[53%] left-[66%] h-[35%] w-[3%] bg-[#9C6E45]" />
        </div>
      )}
      {kind === "box" && <div aria-hidden className="absolute top-[60%] left-[33%] z-[1] h-[28%] w-[34%] rounded-md border-2 border-[#9C6E45] bg-[#D9AE7E]" />}
      {kind === "boxes" &&
        ["left-[12%]", "left-[64%]"].map((l) => <div key={l} aria-hidden className={cn("absolute top-[60%] z-[1] h-[28%] w-[24%] rounded-md border-2 border-[#9C6E45] bg-[#D9AE7E]", l)} />)}
      {show && (
        <span
          className={cn("absolute animate-in leading-none zoom-in-50", small ? "text-2xl" : "text-4xl")}
          style={{
            left: `${spot.x}%`,
            top: `${spot.y}%`,
            transform: `translate(-50%, -100%) scale(${spot.s})`,
            zIndex: spot.z,
            // «behind»: only the top peeks out over the tabletop.
            clipPath: place === "behind" ? "inset(0 0 35% 0)" : undefined,
          }}
          aria-label={`${thing} ${place}`}
        >
          {EMOJI[thing]}
        </span>
      )}
    </div>
  );
}

export function WhereGame({ round, ctx, onMistake, onSolved }: RoundProps<WhereRound>) {
  const [solved, solve] = useSolved(onSolved);
  const [bad, flash] = useFlash();
  const be = round.thing === "keys" ? "are" : "is";
  const ref = round.place === "in" ? "box" : round.place === "between" ? "boxes" : "table";
  // «Place» mode: read the sentence, pick the matching picture out of four.
  const pictures = useShuffled([round.place, ...shuffle(TABLE_PLACES.filter((p) => p !== round.place)).slice(0, 3)]);

  if (round.mode === "place") {
    return (
      <div className="space-y-4">
        <p className="text-center text-2xl font-semibold">
          The {round.thing} {be} <span className="text-brand">{round.place}</span> the {ref}.
        </p>
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
          {pictures.map((p) => (
            <button
              key={p}
              type="button"
              disabled={solved}
              aria-label={p}
              onClick={() => {
                if (p === round.place) solve();
                else {
                  flash(p);
                  onMistake();
                }
              }}
              className={cn(
                "rounded-2xl border-2 p-1 transition hover:border-brand",
                solved && p === round.place ? "border-success" : bad === p ? "lso-shake border-destructive" : "border-transparent",
                solved && p !== round.place && "opacity-40",
              )}
            >
              <Scene thing={round.thing} place={p} small />
            </button>
          ))}
        </div>
        <Hint>{ctx.t.ui.putThing}</Hint>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <Scene thing={round.thing} place={round.place} />
      <p className="text-center text-2xl font-semibold">
        <Gap sentence={`The ${round.thing} ${be} ___ the ${ref}.`} fill={solved ? round.place : undefined} />
      </p>
      <Options options={round.options ?? [round.place]} answer={(round.options ?? [round.place]).indexOf(round.place)} onMistake={onMistake} onSolved={solve} solved={solved} />
      <Hint>{ctx.t.ui.pickPlace}</Hint>
    </div>
  );
}

/* ───────────── Time ruler ───────────── */

export function RulerGame({ round, ctx, onMistake, onSolved }: RoundProps<RulerRound>) {
  const [solved, solve] = useSolved(onSolved);
  const [bad, flash] = useFlash();
  // Earlier phrases of this stage stay on the ruler — the student sees the pattern grow.
  const prev = (ctx.prev as RulerRound[]).filter((r) => r.zones.join() === round.zones.join());
  const placedIn = (z: number) => [...prev.filter((r) => r.answer === z).map((r) => r.phrase), ...(solved && round.answer === z ? [round.phrase] : [])];

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <span className={cn("rounded-2xl px-5 py-2.5 text-xl font-semibold shadow-soft transition", solved ? "bg-success/10 text-success" : "bg-brand text-white")}>{round.phrase}</span>
      </div>
      {round.sentence && (
        <p className="text-center text-lg">
          <Gap sentence={round.sentence} fill={solved ? round.zones[round.answer] : undefined} />
        </p>
      )}
      <div className="mx-auto max-w-2xl">
        <div className="flex h-3 overflow-hidden rounded-full" aria-hidden>
          {round.zones.map((z, i) => (
            <span key={z} className={cn("flex-1", ["bg-brand/30", "bg-ai/30", "bg-sun/50", "bg-mint/40"][i])} />
          ))}
        </div>
        <div className="mt-2 grid gap-2" style={{ gridTemplateColumns: `repeat(${round.zones.length}, minmax(0, 1fr))` }}>
          {round.zones.map((z, i) => (
            <button
              key={z}
              type="button"
              disabled={solved}
              onClick={() => {
                if (i === round.answer) solve();
                else {
                  flash(z);
                  onMistake();
                }
              }}
              className={cn(
                "flex min-h-28 flex-col items-center gap-1.5 rounded-2xl border-2 border-dashed p-2 transition hover:border-brand hover:bg-brand-soft/40",
                bad === z ? "lso-shake border-destructive bg-destructive/5" : solved && i === round.answer ? "border-success bg-success/5" : "border-border",
              )}
            >
              <span className="text-xl font-bold">{z}</span>
              {placedIn(i).map((p) => (
                <span key={p} className="rounded-lg bg-background px-2 py-0.5 text-xs font-medium shadow-soft">
                  {p}
                </span>
              ))}
            </button>
          ))}
        </div>
      </div>
      <Hint>{ctx.t.ui.ruler}</Hint>
    </div>
  );
}

/* ───────────── Verb ladder ───────────── */

export function LadderGame({ round, ctx, onMistake, onSolved }: RoundProps<LadderRound>) {
  const [solved, solve] = useSolved(onSolved);
  const steps = ctx.total;
  // Each right answer climbs a step, each mistake slides one down.
  const height = Math.max(0, Math.min(steps, ctx.index - ctx.mistakes + (solved ? 1 : 0)));
  // Only the forms up to the asked one: for buy — bought — bought the third form would give the answer away.
  const shown = round.forms.slice(0, round.ask + 1).map((f, i) => (i === round.ask ? (solved ? f : "?") : f));

  return (
    <div className="mx-auto flex max-w-2xl items-stretch gap-5">
      <div className="flex w-14 shrink-0 flex-col-reverse gap-1 rounded-2xl bg-muted p-1.5" aria-label={fmt(ctx.t.ui.ladder, { i: height, n: steps })}>
        {Array.from({ length: steps }, (_, i) => (
          <span key={i} className={cn("min-h-2 flex-1 rounded-md transition-colors", i < height ? "bg-sun" : "bg-background")} />
        ))}
      </div>
      <div className="min-w-0 flex-1 space-y-5">
        <p className="text-sm font-semibold text-muted-foreground">{fmt(ctx.t.ui.ladder, { i: height, n: steps })}</p>
        <div className="rounded-2xl bg-background p-5 shadow-soft">
          <p className="text-3xl font-bold">{round.forms[0]}</p>
          <p className="text-muted-foreground">{round.meaning[ctx.lang]}</p>
          <p className="mt-4 flex flex-wrap items-center gap-2 text-lg">
            {shown.map((f, i) => (
              <span key={i} className={cn("rounded-lg px-2.5 py-1 font-semibold", i === round.ask ? (solved ? "bg-success/10 text-success" : "bg-sun-soft") : "bg-muted")}>
                {f}
              </span>
            ))}
          </p>
          <p className="mt-3 text-sm font-medium text-ai">{round.ask === 1 ? ctx.t.ui.pastSimple : ctx.t.ui.participle}</p>
        </div>
        <Options options={round.options} answer={round.options.indexOf(round.forms[round.ask])} onMistake={onMistake} onSolved={solve} solved={solved} />
      </div>
    </div>
  );
}
