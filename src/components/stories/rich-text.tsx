"use client";

import { Fragment, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Story } from "@/lib/stories/types";
import { cn } from "@/lib/utils";

/**
 * Story text with marks: [[had left]] = the target grammar.
 * - highlight on: target forms are coloured;
 * - find mode: targets look like normal text until the student taps them (found → coloured),
 *   a tap on any other word flashes red;
 * - glossary words are underlined with dots; a tap shows the Russian/Kazakh translation.
 */

export type Find = { on: boolean; found: Set<string>; onFind: (id: string) => void };

type Gloss = Story["glossary"];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function GlossWord({ word, tr }: { word: string; tr: string }) {
  const [open, setOpen] = useState(false);
  return (
    <span className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        onBlur={() => setOpen(false)}
        className="cursor-help underline decoration-ai/60 decoration-dotted decoration-2 underline-offset-4"
      >
        {word}
      </button>
      {open && (
        <span role="tooltip" className="absolute bottom-full left-1/2 z-20 mb-1 -translate-x-1/2 rounded-xl bg-foreground px-2.5 py-1 text-sm whitespace-nowrap text-background shadow-soft">
          {tr}
        </span>
      )}
    </span>
  );
}

function Plain({ text, gloss, lang, find, wrong }: { text: string; gloss: Gloss; lang: Locale; find?: Find; wrong: (k: string) => void }) {
  const words = gloss.map((g) => g.word).filter(Boolean).sort((a, b) => b.length - a.length);
  const parts = words.length ? text.split(new RegExp(`\\b(${words.map(esc).join("|")})\\b`, "i")) : [text];
  return (
    <>
      {parts.map((p, i) => {
        const g = i % 2 === 1 ? gloss.find((x) => x.word.toLowerCase() === p.toLowerCase()) : undefined;
        if (g) return <GlossWord key={i} word={p} tr={g[lang]} />;
        if (!find?.on) return <Fragment key={i}>{p}</Fragment>;
        // In find mode every plain word is tappable, so a wrong tap can be shown.
        return p.split(/(\s+)/).map((w, j) =>
          /^\s*$/.test(w) ? (
            w
          ) : (
            <span key={`${i}-${j}`} onClick={() => wrong(`${i}-${j}-${w}`)} className="cursor-pointer rounded hover:bg-muted">
              {w}
            </span>
          ),
        );
      })}
    </>
  );
}

/** Renders one English string. `id` must be unique per string in the story (targets are id:index). */
export function Rich({ id, text, highlight, gloss, lang, find }: { id: string; text: string; highlight: boolean; gloss: Gloss; lang: Locale; find?: Find }) {
  const [miss, setMiss] = useState<string | null>(null);
  const wrong = (k: string) => {
    setMiss(k);
    setTimeout(() => setMiss((m) => (m === k ? null : m)), 600);
  };
  const parts = text.split(/\[\[([^\]]+)\]\]/);
  return (
    <>
      {parts.map((p, i) => {
        if (i % 2 === 0) {
          return (
            <span key={i} className={cn(miss?.startsWith(`${i}:`) && "lso-shake text-destructive")}>
              <Plain text={p} gloss={gloss} lang={lang} find={find} wrong={(k) => wrong(`${i}:${k}`)} />
            </span>
          );
        }
        const tid = `${id}:${i}`;
        if (find?.on) {
          const done = find.found.has(tid);
          return (
            <span
              key={i}
              onClick={() => find.onFind(tid)}
              className={cn("cursor-pointer rounded px-0.5 transition", done ? "bg-sun font-semibold text-foreground" : "hover:bg-muted")}
            >
              {p}
            </span>
          );
        }
        return (
          <span key={i} className={cn("rounded px-0.5 transition", highlight && "bg-sun font-semibold text-foreground")}>
            {p}
          </span>
        );
      })}
    </>
  );
}

/** Ids of every [[target]] in the story, in reading order (same ids as <Rich> builds). */
export function targetIds(texts: { id: string; text: string }[]): string[] {
  return texts.flatMap(({ id, text }) => text.split(/\[\[([^\]]+)\]\]/).flatMap((_, i) => (i % 2 === 1 ? [`${id}:${i}`] : [])));
}

/** Removes the marks: for prompts and outcomes shown as plain text. */
export const unmark = (s: string) => s.replace(/\[\[([^\]]+)\]\]/g, "$1");
