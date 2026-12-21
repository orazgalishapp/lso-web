"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  EraserIcon,
  HighlighterIcon,
  PenLineIcon,
  PlusIcon,
  Trash2Icon,
  TypeIcon,
  Undo2Icon,
  XIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Schemas } from "@/lib/api/client";
import { cn } from "@/lib/utils";

/** One thing on the board: a pen/highlighter line (x,y,x,y…) or typed text. Coordinates on a 1600 × 900 board. */
export type BoardItem = Schemas["BoardItem"];
type Line = Extract<BoardItem, { p: number[] }>;
type Text = Extract<BoardItem, { v: string }>;
/** A change to the board. The tutor's screen makes them; both screens apply them the same way. */
export type BoardOp =
  | { op: "add"; items: BoardItem[] }
  | { op: "remove"; ids: string[] }
  | { op: "set"; items: BoardItem[] };

export const BOARD_W = 1600;
export const BOARD_H = 900;
/** A board message stays well under the call's message size: a full board is sent in parts of about this many characters. */
const CHUNK = 8000;

export function applyBoardOp(items: BoardItem[], op: BoardOp): BoardItem[] {
  if (op.op === "set") return op.items;
  if (op.op === "add") {
    const ids = new Set(op.items.map((i) => i.id));
    return [...items.filter((i) => !ids.has(i.id)), ...op.items];
  }
  const gone = new Set(op.ids);
  return items.filter((i) => !gone.has(i.id));
}

/** The whole board as messages: the first replaces, the rest add. */
export function boardSyncOps(items: BoardItem[]): BoardOp[] {
  const ops: BoardOp[] = [];
  let part: BoardItem[] = [];
  let size = 0;
  for (const it of items) {
    const n = JSON.stringify(it).length;
    if (part.length && size + n > CHUNK) {
      ops.push(
        ops.length ? { op: "add", items: part } : { op: "set", items: part },
      );
      part = [];
      size = 0;
    }
    part.push(it);
    size += n;
  }
  ops.push(
    ops.length ? { op: "add", items: part } : { op: "set", items: part },
  );
  return ops;
}

// Ink, violet, red, green and the marker yellow of the AI teacher's board.
const COLORS = ["#1e1e1e", "#7c3aed", "#e5484d", "#14ae5c"] as const;
const HL = "#ffe08a";
type Tool = "pen" | "hl" | "text" | "eraser";
const newId = () =>
  Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

const T = {
  ru: {
    pen: "Ручка",
    hl: "Маркер",
    text: "Текст",
    eraser: "Ластик",
    undo: "Отменить",
    clear: "Очистить доску",
    newBoard: "Новая доска",
    close: "Закрыть доску",
    typeHere: "Напишите и нажмите Enter",
    board: "Доска",
    confirmClear: "Стереть всё с доски?",
  },
  kk: {
    pen: "Қалам",
    hl: "Маркер",
    text: "Мәтін",
    eraser: "Өшіргіш",
    undo: "Болдырмау",
    clear: "Тақтаны тазалау",
    newBoard: "Жаңа тақта",
    close: "Тақтаны жабу",
    typeHere: "Жазып, Enter басыңыз",
    board: "Тақта",
    confirmClear: "Тақтадағының бәрін өшіру керек пе?",
  },
};

/** Lines go as a smooth path through their points. */
function pathOf(p: number[]) {
  if (p.length <= 2) return `M${p[0]} ${p[1]} l0.1 0`;
  let d = `M${p[0]} ${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) {
    const mx = (p[i]! + p[i + 2]!) / 2;
    const my = (p[i + 1]! + p[i + 3]!) / 2;
    d += ` Q${p[i]} ${p[i + 1]} ${mx} ${my}`;
  }
  return `${d} L${p[p.length - 2]} ${p[p.length - 1]}`;
}

/** Is board point (x, y) on this item? (for the eraser) */
function hits(it: BoardItem, x: number, y: number) {
  if ("v" in it) {
    const lines = it.v.split("\n");
    const w = Math.max(...lines.map((l) => l.length)) * it.s * 0.56;
    return (
      x >= it.x - 8 &&
      x <= it.x + w + 8 &&
      y >= it.y - 8 &&
      y <= it.y + lines.length * it.s * 1.25 + 8
    );
  }
  const r = it.w / 2 + 14;
  for (let i = 0; i < it.p.length; i += 2) {
    if ((it.p[i]! - x) ** 2 + (it.p[i + 1]! - y) ** 2 <= r * r) return true;
  }
  return false;
}

/** What is drawn: the same on both screens and in the lesson notes. */
export function BoardSurface({
  items,
  live,
  className,
  children,
  svgProps,
}: {
  items: BoardItem[];
  live?: BoardItem | null;
  className?: string;
  children?: React.ReactNode;
  svgProps?: React.SVGProps<SVGSVGElement> & { ref?: React.Ref<SVGSVGElement> };
}) {
  const all = live ? [...items.filter((i) => i.id !== live.id), live] : items;
  return (
    <svg
      viewBox={`0 0 ${BOARD_W} ${BOARD_H}`}
      preserveAspectRatio="xMidYMid meet"
      className={cn("block size-full touch-none select-none", className)}
      {...svgProps}
    >
      <rect width={BOARD_W} height={BOARD_H} fill="#ffffff" />
      {all.map((it) =>
        "v" in it ? (
          <text
            key={it.id}
            x={it.x}
            y={it.y}
            fill={it.c}
            fontSize={it.s}
            fontFamily="Inter, system-ui, sans-serif"
            fontWeight={500}
            dominantBaseline="hanging"
          >
            {it.v.split("\n").map((l, i) => (
              <tspan key={i} x={it.x} dy={i === 0 ? 0 : it.s * 1.25}>
                {l || " "}
              </tspan>
            ))}
          </text>
        ) : (
          <path
            key={it.id}
            d={pathOf(it.p)}
            fill="none"
            stroke={it.c}
            strokeWidth={it.w}
            strokeLinecap={it.t === "hl" ? "butt" : "round"}
            strokeLinejoin="round"
            style={it.t === "hl" ? { mixBlendMode: "multiply" } : undefined}
          />
        ),
      )}
      {children}
    </svg>
  );
}

/**
 * The lesson whiteboard. `onOp` set → the tutor's board with tools; without it → the student's view.
 * `onLive` gets the line being drawn (for the other screen to follow the pen), null when it is done.
 */
export function Whiteboard({
  items,
  live,
  onOp,
  onLive,
  onNew,
  onClose,
  boardNo,
  lang,
}: {
  items: BoardItem[];
  live?: BoardItem | null;
  onOp?: (op: BoardOp) => void;
  onLive?: (item: BoardItem | null) => void;
  onNew?: () => void;
  onClose?: () => void;
  boardNo?: number;
  lang: Locale;
}) {
  const t = T[lang];
  const editable = Boolean(onOp);
  const svgRef = useRef<SVGSVGElement>(null);
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState<string>(COLORS[0]);
  const [drawing, setDrawing] = useState<Line | null>(null);
  /** The open text box: board point, colour, text, and where it sits on screen (worked out on the click, so it opens at once). */
  const [typing, setTyping] = useState<{
    x: number;
    y: number;
    v: string;
    c: string;
    box: { left: number; top: number; scale: number };
  } | null>(null);
  /** My changes, newest last, to undo them one by one. */
  const history = useRef<BoardOp[]>([]);
  const itemsRef = useRef(items);
  useLayoutEffect(() => {
    itemsRef.current = items;
  }, [items]);
  const lastLive = useRef(0);
  const erased = useRef<Set<string>>(new Set());

  const apply = (op: BoardOp, undo: BoardOp) => {
    history.current = [...history.current.slice(-80), undo];
    onOp?.(op);
  };

  const toBoard = (e: { clientX: number; clientY: number }) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = svg.getScreenCTM();
    const p = m ? pt.matrixTransform(m.inverse()) : pt;
    return {
      x: Math.round(Math.max(-50, Math.min(BOARD_W + 50, p.x))),
      y: Math.round(Math.max(-50, Math.min(BOARD_H + 50, p.y))),
    };
  };

  function eraseAt(x: number, y: number) {
    const hit = itemsRef.current.filter(
      (it) => !erased.current.has(it.id) && hits(it, x, y),
    );
    if (!hit.length) return;
    hit.forEach((h) => erased.current.add(h.id));
    apply(
      { op: "remove", ids: hit.map((h) => h.id) },
      { op: "add", items: hit },
    );
  }

  function commitText() {
    if (!typing) return;
    const v = typing.v.trim();
    setTyping(null);
    if (!v) return;
    const item: Text = {
      id: newId(),
      t: "text",
      c: typing.c,
      x: Math.max(0, Math.min(BOARD_W, typing.x)),
      y: Math.max(0, Math.min(BOARD_H, typing.y)),
      s: 44,
      v: v.slice(0, 300),
    };
    apply({ op: "add", items: [item] }, { op: "remove", ids: [item.id] });
  }

  function down(e: React.PointerEvent<SVGSVGElement>) {
    if (!editable || (e.pointerType === "mouse" && e.button !== 0)) return;
    const { x, y } = toBoard(e);
    if (tool === "text") {
      // Keep the click from taking focus away from the new text box.
      e.preventDefault();
      commitText();
      const svg = e.currentTarget;
      const r = svg.getBoundingClientRect();
      const parent = svg.parentElement!.getBoundingClientRect();
      const scale = Math.min(r.width / BOARD_W, r.height / BOARD_H);
      const ty = y - 22;
      setTyping({
        x,
        y: ty,
        v: "",
        c: color,
        box: {
          left:
            r.left - parent.left + (r.width - BOARD_W * scale) / 2 + x * scale,
          top:
            r.top - parent.top + (r.height - BOARD_H * scale) / 2 + ty * scale,
          scale,
        },
      });
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    if (tool === "eraser") {
      erased.current = new Set();
      eraseAt(x, y);
      return;
    }
    const line: Line =
      tool === "hl"
        ? { id: newId(), t: "hl", c: HL, w: 28, p: [x, y] }
        : { id: newId(), t: "pen", c: color, w: 5, p: [x, y] };
    setDrawing(line);
  }

  function move(e: React.PointerEvent<SVGSVGElement>) {
    if (!editable || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const { x, y } = toBoard(e);
    if (tool === "eraser") return eraseAt(x, y);
    setDrawing((d) => {
      if (!d) return d;
      const lx = d.p[d.p.length - 2]!;
      const ly = d.p[d.p.length - 1]!;
      // Skip points closer than 3 board pixels: smaller lines, same look.
      if ((lx - x) ** 2 + (ly - y) ** 2 < 9 || d.p.length >= 3998) return d;
      const next = { ...d, p: [...d.p, x, y] };
      const now = Date.now();
      if (onLive && now - lastLive.current > 90) {
        lastLive.current = now;
        onLive(next);
      }
      return next;
    });
  }

  function up() {
    if (!drawing) return;
    const done =
      drawing.p.length === 2
        ? { ...drawing, p: [...drawing.p, drawing.p[0]! + 1, drawing.p[1]!] }
        : drawing;
    setDrawing(null);
    onLive?.(null);
    apply({ op: "add", items: [done] }, { op: "remove", ids: [done.id] });
  }

  function undo() {
    const last = history.current.pop();
    if (last) onOp?.(last);
  }

  function clear() {
    if (!itemsRef.current.length || !confirm(t.confirmClear)) return;
    apply({ op: "set", items: [] }, { op: "set", items: itemsRef.current });
  }

  // Keyboard: Ctrl/Cmd+Z undoes (not while typing on the board or in a field).
  useEffect(() => {
    if (!editable) return;
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        undo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editable]);

  const toolBtn = (k: Tool, label: string, icon: React.ReactNode) => (
    <button
      key={k}
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={tool === k}
      onClick={() => {
        commitText();
        setTool(k);
      }}
      className={cn(
        "grid size-9 place-items-center rounded-lg transition",
        tool === k
          ? "bg-brand text-white"
          : "text-[#757575] hover:bg-[#f5f5f5] hover:text-[#1e1e1e]",
      )}
    >
      {icon}
    </button>
  );

  return (
    // Always 16:9, as big as fits: what the student sees is exactly the tutor's board.
    <div className="flex size-full flex-col items-center gap-2">
      <div
        className="grid min-h-0 w-full flex-1 place-items-center pt-6"
        style={{ containerType: "size" }}
      >
        <div
          className="relative"
          style={{
            width: "min(100cqw, 100cqh * 16 / 9)",
            aspectRatio: "16 / 9",
          }}
        >
          {/* Like a frame on the AI teacher's board: its name above it. */}
          {boardNo !== undefined && (
            <span className="pointer-events-none absolute -top-[22px] left-0 text-xs font-medium whitespace-nowrap text-[#757575]">
              {t.board} {boardNo + 1}
            </span>
          )}
          <div className="relative size-full overflow-hidden rounded-md bg-white shadow-[0_1px_3px_rgba(0,0,0,.08),0_0_0_1px_rgba(0,0,0,.04)]">
            <BoardSurface
              items={items}
              live={drawing ?? live}
              className={cn(
                editable &&
                  (tool === "text"
                    ? "cursor-text"
                    : tool === "eraser"
                      ? "cursor-cell"
                      : "cursor-crosshair"),
              )}
              svgProps={{
                ref: svgRef,
                onPointerDown: down,
                onPointerMove: move,
                onPointerUp: up,
                onPointerCancel: up,
              }}
            />

            {typing && (
              <textarea
                autoFocus
                rows={1}
                value={typing.v}
                placeholder={t.typeHere}
                maxLength={300}
                onChange={(e) => setTyping({ ...typing, v: e.target.value })}
                onBlur={commitText}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    commitText();
                  } else if (e.key === "Escape") setTyping(null);
                }}
                className="absolute min-w-48 resize-none rounded-md border border-dashed border-brand/60 bg-white/90 p-0 font-medium outline-none"
                style={{
                  left: typing.box.left,
                  top: typing.box.top,
                  fontSize: 44 * typing.box.scale,
                  lineHeight: 1.25,
                  color: typing.c,
                  width: `max(12rem, ${(typing.v.length + 2) * 0.6}em)`,
                }}
              />
            )}
          </div>
        </div>
      </div>
      {editable && (
        <div className="flex max-w-full shrink-0 flex-wrap items-center justify-center gap-0.5 rounded-xl bg-white p-1 text-[#1e1e1e] shadow-[0_1px_3px_rgba(0,0,0,.1),0_0_0_1px_rgba(0,0,0,.05)]">
          {toolBtn("pen", t.pen, <PenLineIcon className="size-4" />)}
          {toolBtn("hl", t.hl, <HighlighterIcon className="size-4" />)}
          {toolBtn("text", t.text, <TypeIcon className="size-4" />)}
          {toolBtn("eraser", t.eraser, <EraserIcon className="size-4" />)}
          <span className="mx-1 h-6 w-px shrink-0 bg-black/10" />
          {COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              aria-label={c}
              onClick={() => {
                setColor(c);
                // An open text box takes the new colour too.
                setTyping((ty) => (ty ? { ...ty, c } : ty));
                if (tool === "eraser" || tool === "hl") setTool("pen");
              }}
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full",
                color === c &&
                  tool !== "eraser" &&
                  tool !== "hl" &&
                  "ring-2 ring-brand/50",
              )}
            >
              <span className="size-5 rounded-full" style={{ background: c }} />
            </button>
          ))}
          <span className="mx-1 h-6 w-px shrink-0 bg-black/10" />
          <button
            type="button"
            title={t.undo}
            aria-label={t.undo}
            onClick={undo}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-[#757575] hover:bg-[#f5f5f5] hover:text-[#1e1e1e]"
          >
            <Undo2Icon className="size-4" />
          </button>
          <button
            type="button"
            title={t.clear}
            aria-label={t.clear}
            onClick={clear}
            className="grid size-9 shrink-0 place-items-center rounded-lg text-[#757575] hover:bg-[#f5f5f5] hover:text-[#1e1e1e] hover:text-red-600"
          >
            <Trash2Icon className="size-4" />
          </button>
          {onNew && (
            <button
              type="button"
              onClick={onNew}
              // Always there (greyed out on an empty board), so the toolbar never shifts under the cursor.
              disabled={!items.length}
              className="flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#f5f5f5] px-3 text-xs font-semibold hover:bg-[#ebebeb] disabled:opacity-40 disabled:hover:bg-[#f5f5f5]"
            >
              <PlusIcon className="size-4" />
              {t.newBoard}
            </button>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 shrink-0 items-center gap-1 rounded-lg bg-[#1e1e1e] px-3 text-xs font-semibold text-white hover:bg-black"
            >
              <XIcon className="size-4" />
              {t.close}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
