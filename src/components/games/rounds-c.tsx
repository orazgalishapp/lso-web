"use client";

import { useRef, useState } from "react";
import { CheckIcon } from "lucide-react";
import { answers, objectBox, SCENES } from "@/lib/games/scenes";
import type { SceneRound } from "@/lib/games/types";
import { cn } from "@/lib/utils";
import { ART, BACKGROUND } from "./scenes";
import { fmt, Hint, type RoundProps } from "./kit";

/* ───────────── Find it in the picture ───────────── */

type Pop = { x: number; y: number; text: string; ok: boolean; key: number };

/** Taps are checked against object boxes (+ a little padding, so small things are easy to hit). */
const PAD = 8;

export function SceneGame({ round, ctx, onMistake, onSolved }: RoundProps<SceneRound>) {
  const scene = SCENES[round.scene];
  const svgRef = useRef<SVGSVGElement>(null);
  const [found, setFound] = useState<Record<string, number>>({}); // thing → index of the tapped object
  const [pop, setPop] = useState<Pop | null>(null);
  const done = Object.keys(found).length === round.find.length;
  const lang = ctx.lang;

  const show = (p: Omit<Pop, "key">) => {
    const key = Date.now();
    setPop({ ...p, key });
    setTimeout(() => setPop((cur) => (cur?.key === key ? null : cur)), 1400);
  };

  const tap = (e: React.MouseEvent<SVGSVGElement>) => {
    if (done || !svgRef.current) return;
    const ctm = svgRef.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    // Topmost object exactly under the finger; if none, the topmost one within PAD (small things are easy to hit,
    // but the padding never steals a tap from an object that was hit exactly).
    const find = (pad: number) => {
      for (let i = scene.objects.length - 1; i >= 0; i--) {
        const [x, y, w, h] = objectBox(scene, scene.objects[i]);
        if (p.x >= x - pad && p.x <= x + w + pad && p.y >= y - pad && p.y <= y + h + pad) return i;
      }
      return -1;
    };
    const exact = find(0);
    const hit = exact >= 0 ? exact : find(PAD);
    if (hit < 0) return show({ x: p.x, y: p.y, text: ctx.t.ui.miss, ok: false });

    const kind = scene.objects[hit].kind;
    const target = round.find.find((f) => !(f.thing in found) && answers(scene, f.thing, kind));
    if (target) {
      const next = { ...found, [target.thing]: hit };
      setFound(next);
      show({ x: p.x, y: p.y, text: target.thing, ok: true });
      if (Object.keys(next).length === round.find.length) onSolved();
      return;
    }
    if (round.find.some((f) => f.thing in found && answers(scene, f.thing, kind))) return; // already found — no penalty
    // A wrong thing: say what it is — the student learns one more word.
    const k = scene.kinds[kind];
    show({ x: p.x, y: p.y, text: fmt(ctx.t.ui.thatIs, { word: k.word, tr: k[lang] }), ok: false });
    onMistake();
  };

  return (
    <div className="space-y-4">
      <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${scene.w} ${scene.h}`}
          onClick={tap}
          role="img"
          aria-label={scene.name[lang]}
          className="block w-full min-w-[680px] cursor-crosshair touch-manipulation overflow-hidden rounded-3xl border-2 border-border bg-white select-none"
        >
          {BACKGROUND[round.scene]()}
          {scene.objects.map((o, i) => {
            const Art = ART[round.scene][o.kind];
            return (
              <g key={i} transform={`translate(${o.at[0]} ${o.at[1]}) scale(${o.s ?? 1})`}>
                {Art ? <Art /> : null}
              </g>
            );
          })}
          {/* Found things: a green ring and the word. */}
          {Object.entries(found).map(([thing, i]) => {
            const [x, y, w, h] = objectBox(scene, scene.objects[i]);
            const ly = y > 40 ? y - 10 : y + h + 26;
            return (
              <g key={thing} className="pointer-events-none animate-in zoom-in-75">
                <ellipse cx={x + w / 2} cy={y + h / 2} rx={w / 2 + 12} ry={h / 2 + 12} fill="none" stroke="#16A34A" strokeWidth={4} strokeDasharray="10 6" />
                <rect x={x + w / 2 - thing.length * 5.5 - 10} y={ly - 22} width={thing.length * 11 + 20} height={28} rx={14} fill="#16A34A" />
                <text x={x + w / 2} y={ly - 3} textAnchor="middle" fontSize={18} fontWeight={700} fill="#fff" fontFamily="system-ui, sans-serif">
                  {thing}
                </text>
              </g>
            );
          })}
          {pop && (
            <g key={pop.key} className="pointer-events-none">
              <circle cx={pop.x} cy={pop.y} r={14} fill="none" stroke={pop.ok ? "#16A34A" : "#DC2626"} strokeWidth={4} />
              {!pop.ok && (
                <>
                  <rect x={Math.min(Math.max(pop.x - pop.text.length * 5, 6), scene.w - pop.text.length * 10 - 26)} y={pop.y > 60 ? pop.y - 56 : pop.y + 22} width={pop.text.length * 10 + 20} height={32} rx={16} fill="#DC2626" />
                  <text
                    x={Math.min(Math.max(pop.x - pop.text.length * 5, 6), scene.w - pop.text.length * 10 - 26) + 10}
                    y={pop.y > 60 ? pop.y - 34 : pop.y + 44}
                    fontSize={17}
                    fontWeight={600}
                    fill="#fff"
                    fontFamily="system-ui, sans-serif"
                  >
                    {pop.text}
                  </text>
                </>
              )}
            </g>
          )}
        </svg>
      </div>

      <ul className="grid gap-2 sm:grid-cols-2">
        {round.find.map((f) => {
          const ok = f.thing in found;
          const k = scene.kinds[f.thing];
          const showWord = round.mode === "word" || ok;
          return (
            <li key={f.thing} className={cn("flex gap-3 rounded-2xl border-2 p-3 transition", ok ? "border-success bg-success/10" : "border-border bg-background")}>
              <span className={cn("mt-0.5 grid size-6 shrink-0 place-items-center rounded-full", ok ? "bg-success text-white" : "border-2 border-dashed border-muted-foreground/40")}>
                {ok && <CheckIcon className="size-4" />}
              </span>
              <div className="min-w-0">
                <p className="font-semibold">
                  {showWord ? f.thing : "? ? ?"}
                  {showWord && <span className="ml-2 text-sm font-normal text-muted-foreground">{k?.[lang]}</span>}
                </p>
                <p className="text-sm text-foreground/80">{f.clue}</p>
              </div>
            </li>
          );
        })}
      </ul>
      <Hint>{round.mode === "word" ? ctx.t.ui.findWords : ctx.t.ui.findClues}</Hint>
    </div>
  );
}
