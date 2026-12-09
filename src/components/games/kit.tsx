"use client";

import { useState, type ComponentProps } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";

export type GT = Dictionary["app"]["games"];

/** What every round screen gets from the player. */
export type Ctx = {
  lang: Locale;
  t: GT;
  /** 1–4: spot → build → trap → boss. */
  stage: number;
  /** Round number across the whole game (0-based) and the total — used by the verb ladder. */
  index: number;
  total: number;
  /** Mistakes so far in the whole game. */
  mistakes: number;
  /** Earlier rounds of the same stage (domino chain, time ruler). */
  prev: unknown[];
};

/**
 * Contract: the round calls onMistake() for every wrong move (the player shows the tip on the first one
 * and counts the rest), and onSolved() once, when the student reached the right answer.
 */
export type RoundProps<R> = { round: R; ctx: Ctx; onMistake: () => void; onSolved: () => void };

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Shuffled once per round; never returns the solved order (that would be a free answer). */
export function useShuffled<T>(items: T[], same: (a: T[]) => boolean = () => false): T[] {
  const [s] = useState(() => {
    let a = shuffle(items);
    for (let i = 0; i < 8 && items.length > 1 && same(a); i++) a = shuffle(items);
    return a;
  });
  return s;
}

/** Briefly marks a wrong element (red + shake), keyed by any id. */
export function useFlash(ms = 650) {
  const [id, setId] = useState<string | null>(null);
  const flash = (key: string) => {
    setId(key);
    setTimeout(() => setId((cur) => (cur === key ? null : cur)), ms);
  };
  return [id, flash] as const;
}

export type TileState = "idle" | "selected" | "right" | "wrong" | "ghost";

export function Tile({ state = "idle", className, ...props }: ComponentProps<"button"> & { state?: TileState }) {
  return (
    <button
      type="button"
      className={cn(
        "min-h-11 rounded-xl border-2 bg-background px-3.5 py-2 text-base font-medium shadow-soft transition select-none active:scale-95 disabled:active:scale-100",
        state === "idle" && "border-border hover:border-brand/50",
        state === "selected" && "border-brand bg-brand-soft text-brand-dark",
        state === "right" && "border-success bg-success/10 text-success",
        state === "wrong" && "lso-shake border-destructive bg-destructive/10 text-destructive",
        state === "ghost" && "border-dashed border-border bg-muted text-transparent shadow-none",
        className,
      )}
      {...props}
    />
  );
}

/** Instruction line above a round. */
export const Hint = ({ children }: { children: React.ReactNode }) => (
  <p className="text-center text-sm text-muted-foreground">{children}</p>
);

/** Sentence with a ___ gap: shows the gap as a dashed slot, or the answer once solved. */
export function Gap({ sentence, fill }: { sentence: string; fill?: string }) {
  const [a, b] = sentence.split("___");
  return (
    <span>
      {a}
      <span
        className={cn(
          "mx-0.5 inline-block min-w-16 rounded-lg border-b-2 px-1.5 text-center",
          fill ? "border-success bg-success/10 text-success" : "border-dashed border-brand/60",
        )}
      >
        {fill ?? " "}
      </span>
      {b}
    </span>
  );
}

export const fmt = (s: string, vars: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
