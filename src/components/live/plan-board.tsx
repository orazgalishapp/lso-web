"use client";

import "./plan-board.css";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CrosshairIcon, MessagesSquareIcon, MinusIcon, PlusIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/**
 * The lesson on the board (video lessons with a live tutor): the plan laid out as cards on a dotted canvas,
 * one row per stage, like the AI teacher's board. The tutor picks the card; both screens move to it.
 * A card holds only what may be on the shared screen: never the tutor's script or the exercise answers.
 */
export type DeckCard =
  | { id: string; kind: "intro"; title: string; goal: string }
  | { id: string; kind: "slide"; title: string; lines: string[] }
  | { id: string; kind: "grammar"; title: string; explain: { ru?: string; kk?: string }; examples: string[] }
  | { id: string; kind: "exercise"; instruction: string; items: string[] }
  | { id: string; kind: "words"; words: { en: string; tr: string }[] }
  | { id: string; kind: "learned"; lines: string[] }
  | { id: string; kind: "homework"; lines: string[] }
  | { id: string; kind: "talk" }
  /** A stage with nothing on the shared screen: just its name. */
  | { id: string; kind: "stage"; stage: number };
/** Where a card sits on the board (sent first, so the student sees the empty frames still to come). */
export type DeckSlot = { id: string; stage: number };

type PlanLike = {
  topic: string;
  goal: string;
  slides: { title: string; lines: string[] }[];
  vocab: { en: string; tr: string }[];
  grammar?: { title: string; explain?: { ru?: string; kk?: string }; examples?: string[] } | null;
  exercises: { instruction: string; items?: { prompt: string }[] }[];
  checklist: string[];
  homework: string[];
  stages: unknown[];
};

/** Plans keep slides without a stage: a story goes to «Объяснение», phrases to «Практика», «your turn» to «Разговор». */
function slideStage(title: string, i: number, n: number) {
  const s = title.toLowerCase();
  if (/your turn|talk|speak|discuss|role|разговор|обсуд|сөйле/.test(s)) return 3;
  if (/phrase|word|practi|exercise|фраз|слов|практ|упражн|сөз|жаттығ/.test(s)) return 2;
  if (/story|dialog|read|text|истор|диалог|текст|оқиға|әңгіме/.test(s)) return 1;
  if (/review|warm|recap|повтор|разогр|разминк|қайтал/.test(s)) return 0;
  return n > 2 && i === n - 1 ? 3 : 1;
}

/** The cards of a plan, in lesson order. Every stage gets at least one card, so «Следующий этап» always lands on one. */
export function buildDeck(l: PlanLike): { slots: DeckSlot[]; cards: DeckCard[] } {
  if (!l.stages.length) return { slots: [], cards: [] };
  const rows: DeckCard[][] = [[], [], [], [], []];
  rows[0].push({ id: "intro", kind: "intro", title: l.topic, goal: l.goal });
  l.slides.forEach((s, i) => rows[slideStage(s.title, i, l.slides.length)].push({ id: `slide-${i}`, kind: "slide", title: s.title, lines: s.lines }));
  if (l.grammar) rows[1].push({ id: "grammar", kind: "grammar", title: l.grammar.title, explain: l.grammar.explain ?? {}, examples: l.grammar.examples ?? [] });
  l.exercises.forEach((e, i) => rows[2].push({ id: `ex-${i}`, kind: "exercise", instruction: e.instruction, items: (e.items ?? []).map((x) => x.prompt) }));
  if (!rows[3].length) rows[3].push({ id: "talk", kind: "talk" });
  if (l.vocab.length) rows[4].push({ id: "words", kind: "words", words: l.vocab.map((w) => ({ en: w.en, tr: w.tr })) });
  if (l.checklist.length) rows[4].push({ id: "learned", kind: "learned", lines: l.checklist });
  if (l.homework.length) rows[4].push({ id: "homework", kind: "homework", lines: l.homework });
  rows.forEach((r, i) => !r.length && r.push({ id: `stage-${i}`, kind: "stage", stage: i }));
  const slots = rows.flatMap((r, stage) => r.map((c) => ({ id: c.id, stage })));
  return { slots, cards: rows.flat() };
}

const T = {
  ru: {
    lesson: "Урок",
    goal: "Цель",
    slide: "Слайд",
    grammar: "Правило",
    exercise: "Упражнение",
    words: "Слова урока",
    learned: "Сегодня вы научились",
    homework: "Домашнее задание",
    talk: "Поговорим",
    talkHint: "Отвечайте по-английски",
    listen: "Слушайте преподавателя",
    back: "К текущей карточке",
    backStudent: "Вернуться к уроку",
    zoomIn: "Крупнее",
    zoomOut: "Мельче",
    prev: "Назад",
    next: "Дальше",
  },
  kk: {
    lesson: "Сабақ",
    goal: "Мақсат",
    slide: "Слайд",
    grammar: "Ереже",
    exercise: "Жаттығу",
    words: "Сабақтың сөздері",
    learned: "Бүгін үйрендіңіз",
    homework: "Үй жұмысы",
    talk: "Сөйлесейік",
    talkHint: "Ағылшынша жауап беріңіз",
    listen: "Мұғалімді тыңдаңыз",
    back: "Ағымдағы картаға",
    backStudent: "Сабаққа оралу",
    zoomIn: "Үлкейту",
    zoomOut: "Кішірейту",
    prev: "Артқа",
    next: "Әрі қарай",
  },
};

function label(c: DeckCard, t: (typeof T)["ru"], n: number, stageNames: string[]) {
  if (c.kind === "intro") return t.lesson;
  if (c.kind === "stage") return stageNames[c.stage] ?? "";
  if (c.kind === "slide") return `${t.slide} ${n}`;
  if (c.kind === "exercise") return `${t.exercise} ${n}`;
  return t[c.kind];
}

/** "Dana: Hi!" lines: a dialog, shown as chat bubbles like the AI teacher's story. */
const SPEAKER = /^([A-ZА-ЯЁӘҒҚҢӨҰҮҺІ][\p{L} .'-]{0,24}):\s+(.+)$/u;

function Body({ card, lang, t, stageNames }: { card: DeckCard; lang: Locale; t: (typeof T)["ru"]; stageNames: string[] }) {
  switch (card.kind) {
    case "intro":
      return (
        <>
          <p className="pb-eyebrow">{t.lesson}</p>
          <h2 className="pb-h1">{card.title}</h2>
          {card.goal && (
            <p className="pb-muted">
              <b>{t.goal}:</b> {card.goal}
            </p>
          )}
        </>
      );
    case "slide": {
      const said = card.lines.map((l) => SPEAKER.exec(l));
      const dialog = said.filter(Boolean).length >= Math.max(2, Math.ceil(card.lines.length * 0.6));
      const first = said.find(Boolean)?.[1];
      return (
        <>
          <h2 className="pb-h2" lang="en">
            {card.title}
          </h2>
          {dialog ? (
            <div className="pb-chat" lang="en">
              {card.lines.map((l, i) => {
                const m = said[i];
                return (
                  <div key={i} className={cn("pb-bubble", m && m[1] !== first && "right")}>
                    {m && <small>{m[1]}</small>}
                    {m ? m[2] : l}
                  </div>
                );
              })}
            </div>
          ) : (
            <ul className="pb-lines" lang="en">
              {card.lines.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          )}
        </>
      );
    }
    case "grammar": {
      const explain = card.explain[lang === "kk" ? "kk" : "ru"] || card.explain.ru || card.explain.kk;
      return (
        <>
          <p className="pb-eyebrow">{t.grammar}</p>
          <h2 className="pb-h2" lang="en">
            {card.title}
          </h2>
          {explain && <p className="pb-muted">{explain}</p>}
          {card.examples.length > 0 && (
            <ul className="pb-phrases" lang="en">
              {card.examples.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          )}
        </>
      );
    }
    case "exercise":
      return (
        <>
          <h2 className="pb-h3">{card.instruction}</h2>
          <ol className="pb-items" lang="en">
            {card.items.map((x, i) => (
              <li key={i}>
                <span>{i + 1}</span>
                {x}
              </li>
            ))}
          </ol>
        </>
      );
    case "words":
      return (
        <>
          <h2 className="pb-h3">{t.words}</h2>
          <dl className="pb-words">
            {card.words.map((w, i) => (
              <div key={i}>
                <dt lang="en">{w.en}</dt>
                <dd>{w.tr}</dd>
              </div>
            ))}
          </dl>
        </>
      );
    case "learned":
    case "homework":
      return (
        <>
          <h2 className="pb-h3">{card.kind === "learned" ? t.learned : t.homework}</h2>
          <ul className={card.kind === "learned" ? "pb-checks" : "pb-lines"}>
            {card.lines.map((l, i) => (
              <li key={i}>{l}</li>
            ))}
          </ul>
        </>
      );
    case "stage":
      return (
        <div className="pb-talk">
          <MessagesSquareIcon className="size-10" />
          <h2 className="pb-h2">{stageNames[card.stage]}</h2>
          <p className="pb-muted">{t.listen}</p>
        </div>
      );
    case "talk":
      return (
        <div className="pb-talk">
          <MessagesSquareIcon className="size-10" />
          <h2 className="pb-h2">{t.talk}</h2>
          <p className="pb-muted">{t.talkHint}</p>
        </div>
      );
  }
}

/**
 * The board camera: moves to the current card (it fits the free space, left of the video tiles), and lets each person
 * drag, scroll and zoom to look around. `moved` = this person looked elsewhere, so the way back is offered.
 */
function useCamera(current: string | null, reserve: number, version: unknown) {
  const vp = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cam = useRef({ x: 0, y: 0, s: 1 });
  // The card this person looked away from; a new card brings the camera back by itself.
  const [movedFrom, setMovedFrom] = useState<string | null>(null);
  const moved = movedFrom !== null && movedFrom === current;
  const movedRef = useRef(false);
  const dragged = useRef(false);

  const apply = useCallback((anim: boolean) => {
    const { x, y, s } = cam.current;
    if (!vp.current || !world.current) return;
    vp.current.classList.toggle("dragging", !anim);
    world.current.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    let dot = 24 * s;
    while (dot < 14) dot *= 2;
    vp.current.style.backgroundSize = `${dot}px ${dot}px`;
    vp.current.style.backgroundPosition = `${x}px ${y}px`;
  }, []);

  const fit = useCallback(
    (anim = true) => {
      const el = current ? world.current?.querySelector<HTMLElement>(`[data-card="${current}"]`) : null;
      if (!vp.current || !el) return;
      const right = vp.current.clientWidth >= 560 ? reserve : 0;
      const w = vp.current.clientWidth - right;
      const h = vp.current.clientHeight;
      const top = 72; // room for the zoom buttons and the card's label
      const bottom = 64; // room for the buttons under the board
      const s = Math.max(0.4, Math.min(1, (w - 32) / el.offsetWidth, (h - top - bottom) / el.offsetHeight));
      const y = Math.max(top, (h - bottom - el.offsetHeight * s) / 2);
      cam.current = { s, x: (w - el.offsetWidth * s) / 2 - el.offsetLeft * s, y: y - el.offsetTop * s };
      apply(anim);
    },
    [current, reserve, apply],
  );

  const back = useCallback(() => {
    movedRef.current = false;
    setMovedFrom(null);
    fit(true);
  }, [fit]);

  // A new card: the camera goes to it, for everyone.
  useLayoutEffect(() => {
    movedRef.current = false;
    fit(true);
  }, [current, fit]);
  // A card grew or arrived (the student gets its text a moment later): follow it, unless this person looked away.
  useLayoutEffect(() => {
    if (!movedRef.current) fit(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version]);
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const ro = new ResizeObserver(() => !movedRef.current && fit(false));
    ro.observe(el);
    return () => ro.disconnect();
  }, [fit]);

  const markMoved = () => {
    if (movedRef.current) return;
    movedRef.current = true;
    setMovedFrom(current);
  };
  const zoomAt = useCallback(
    (f: number, px: number, py: number) => {
      const c = cam.current;
      const s = Math.min(1.6, Math.max(0.2, c.s * f));
      cam.current = { s, x: px - ((px - c.x) * s) / c.s, y: py - ((py - c.y) * s) / c.s };
      apply(false);
      markMoved();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apply],
  );
  const zoom = (f: number) => vp.current && zoomAt(f, vp.current.clientWidth / 2, vp.current.clientHeight / 2);

  // Wheel: pan; pinch on a trackpad (ctrl + wheel): zoom where the pointer is.
  useEffect(() => {
    const el = vp.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      if (e.ctrlKey) return zoomAt(Math.exp(-e.deltaY / 200), e.clientX - r.left, e.clientY - r.top);
      cam.current = { ...cam.current, x: cam.current.x - e.deltaX, y: cam.current.y - e.deltaY };
      apply(false);
      markMoved();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apply, zoomAt]);

  // Drag with the mouse or a finger. A short move is still a click (the tutor picks a card by clicking it).
  const drag = useRef<{ x: number; y: number; cx: number; cy: number; id: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button, a, input")) return;
    dragged.current = false;
    drag.current = { x: e.clientX, y: e.clientY, cx: cam.current.x, cy: cam.current.y, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!dragged.current && Math.hypot(dx, dy) < 5) return;
    if (!dragged.current) vp.current?.setPointerCapture(e.pointerId);
    dragged.current = true;
    cam.current = { ...cam.current, x: d.cx + dx, y: d.cy + dy };
    apply(false);
    markMoved();
  };
  const onPointerUp = () => {
    drag.current = null;
    vp.current?.classList.remove("dragging");
  };

  return { vp, world, moved, back, zoom, dragged, handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}

export function PlanBoard({
  slots,
  cards,
  current,
  stageNames,
  lang,
  role,
  onPick,
  reserve = 196,
  dock,
}: {
  slots: DeckSlot[];
  /** Cards known on this screen (the student gets each one when the tutor reaches it). */
  cards: DeckCard[];
  current: string | null;
  stageNames: string[];
  lang: Locale;
  role: "tutor" | "student";
  /** Tutor: a click on a card makes it the current one. */
  onPick?: (id: string) => void;
  /** Width kept free on the right for the video tiles. */
  reserve?: number;
  /** Extra buttons in the bar under the board (the tutor's ◀ ▶, «Доска»). */
  dock?: ReactNode;
}) {
  const t = T[lang === "kk" ? "kk" : "ru"];
  const byId = new Map(cards.map((c) => [c.id, c]));
  const { vp, world, moved, back, zoom, dragged, handlers } = useCamera(current, reserve, cards.length + (current ?? ""));
  const nos = new Map<string, number>();
  const count: Record<string, number> = {};
  for (const s of slots) {
    const c = byId.get(s.id);
    const k = c?.kind ?? "";
    count[k] = (count[k] ?? 0) + 1;
    nos.set(s.id, count[k]);
  }
  const currentIdx = slots.findIndex((s) => s.id === current);

  return (
    <div className="pb absolute inset-0">
      <div ref={vp} className="pb-vp" {...handlers}>
        <div ref={world} className="pb-world">
          {stageNames.map((name, stage) => {
            const row = slots.filter((s) => s.stage === stage);
            if (!row.length) return null;
            return (
              <div key={stage} className="pb-row">
                <p className="pb-stage">
                  {stage + 1} · {name}
                </p>
                <div className="pb-cards">
                  {row.map((s) => {
                    const c = byId.get(s.id);
                    const i = slots.indexOf(s);
                    const now = s.id === current;
                    return (
                      <section
                        key={s.id}
                        data-card={s.id}
                        className={cn("pb-card", now && "now", !c && "todo", role === "tutor" && !now && "pick", currentIdx >= 0 && i < currentIdx && "past")}
                        onClick={() => !dragged.current && role === "tutor" && onPick?.(s.id)}
                        aria-current={now ? "step" : undefined}
                      >
                        <span className="pb-label">{c ? label(c, t, nos.get(s.id) ?? 1, stageNames) : ""}</span>
                        {c ? (
                          <div className="pb-body">
                            <Body card={c} lang={lang} t={t} stageNames={stageNames} />
                          </div>
                        ) : (
                          <span className="pb-num">{i + 1}</span>
                        )}
                      </section>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
        <span className="pb-zoom pb-tl">
          <button type="button" aria-label={t.zoomOut} onClick={() => zoom(1 / 1.25)} className="pb-icon">
            <MinusIcon className="size-4" />
          </button>
          <button type="button" aria-label={t.zoomIn} onClick={() => zoom(1.25)} className="pb-icon">
            <PlusIcon className="size-4" />
          </button>
        </span>
      <div className="pb-dock">
        {dock}
        {moved && (
          <button type="button" onClick={back} className="pb-btn pb-primary">
            <CrosshairIcon className="size-4" />
            {role === "tutor" ? t.back : t.backStudent}
          </button>
        )}
      </div>
    </div>
  );
}

/** The tutor's ◀ n / N ▶ for the board's dock. */
export function DeckArrows({ at, total, onGo, lang }: { at: number; total: number; onGo: (i: number) => void; lang: Locale }) {
  const t = T[lang === "kk" ? "kk" : "ru"];
  return (
    <span className="pb-arrows">
      <button type="button" aria-label={t.prev} disabled={at <= 0} onClick={() => onGo(at - 1)} className="pb-icon">
        <ChevronLeftIcon className="size-4" />
      </button>
      <span className="tabular-nums">
        {at + 1} / {total}
      </span>
      <button type="button" aria-label={t.next} disabled={at >= total - 1} onClick={() => onGo(at + 1)} className="pb-icon">
        <ChevronRightIcon className="size-4" />
      </button>
    </span>
  );
}
