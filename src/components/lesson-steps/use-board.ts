"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const HEAD = 61; // the header bar
const LABEL = 40; // room for the widget's label under it

/**
 * The camera of the widget board: goes to the current widget, follows it when it grows (an explanation appears), and
 * lets the student drag, scroll and zoom. `moved` = the student looked elsewhere, so offer the way back.
 */
export function useBoard(current: string, follow: boolean) {
  const vp = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const cam = useRef({ x: 0, y: 0, s: 1 });
  // The widget the student moved away from; the next widget starts with the camera on it again.
  const [movedFrom, setMovedFrom] = useState<string | null>(null);
  const movedRef = useRef<string | null>(null);
  const mark = useCallback(
    (m: boolean) => {
      movedRef.current = m ? current : null;
      setMovedFrom(movedRef.current);
    },
    [current],
  );

  const apply = useCallback((anim: boolean) => {
    const { x, y, s } = cam.current;
    vp.current!.classList.toggle("dragging", !anim);
    world.current!.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    // Zoomed out, the dots stay far enough apart to be calm.
    let dot = 24 * s;
    while (dot < 14) dot *= 2;
    vp.current!.style.backgroundSize = `${dot}px ${dot}px`;
    vp.current!.style.backgroundPosition = `${x}px ${y}px`;
  }, []);

  /** Space to the right of the teacher and under the header (above the phone keyboard). */
  const area = () => {
    const root = vp.current!.parentElement!;
    const fig = root.querySelector<HTMLElement>(".lb-figure");
    const left = fig && fig.offsetWidth ? fig.offsetLeft + fig.offsetWidth : 0;
    return { left, w: root.clientWidth - left, h: Math.min(root.clientHeight, window.visualViewport?.height ?? Infinity) };
  };

  const show = useCallback(
    (id: string, { anim = true, end = false } = {}) => {
      const el = world.current?.querySelector<HTMLElement>(`[data-w="${id}"]`);
      if (!el) return;
      const { left, w, h } = area();
      const s = Math.min(1, (w - 24) / el.offsetWidth);
      const top = HEAD + LABEL;
      const over = top + el.offsetHeight * s + 16 - h;
      cam.current = { s, x: left + (w - el.offsetWidth * s) / 2 - el.offsetLeft * s, y: top - (end && over > 0 ? over : 0) - el.offsetTop * s };
      apply(anim);
      if (cursor.current) {
        cursor.current.style.left = `${el.offsetLeft + el.offsetWidth - 14}px`;
        cursor.current.style.top = `${el.offsetTop + el.offsetHeight - 10}px`;
      }
    },
    [apply],
  );

  const first = useRef(true);
  useEffect(() => {
    show(current, { anim: !first.current });
    first.current = false;
    const el = world.current?.querySelector<HTMLElement>(`[data-w="${current}"]`);
    if (!el) return;
    let height = el.offsetHeight;
    const ro = new ResizeObserver(() => {
      const grew = el.offsetHeight > height;
      height = el.offsetHeight;
      if (movedRef.current !== current && follow) show(current, { end: grew });
    });
    ro.observe(el);
    const onResize = () => movedRef.current !== current && show(current, { anim: false });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [current, follow, show]);

  const zoomAt = useCallback(
    (px: number, py: number, f: number) => {
      const c = cam.current;
      const s = Math.max(0.12, Math.min(2, c.s * f));
      cam.current = { s, x: px - (px - c.x) * (s / c.s), y: py - (py - c.y) * (s / c.s) };
      apply(false);
      mark(true);
    },
    [apply, mark],
  );

  useEffect(() => {
    const el = vp.current!;
    const ac = new AbortController();
    const o = { signal: ac.signal };
    let drag: { x: number; y: number; cx: number; cy: number; on: boolean } | null = null;
    el.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0 || (e.target as Element).closest("input,textarea")) return;
      drag = { x: e.clientX, y: e.clientY, cx: cam.current.x, cy: cam.current.y, on: false };
    }, o);
    el.addEventListener("pointermove", (e) => {
      if (!drag || !e.isPrimary) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) {
        // A tap on a task button stays a tap; only a real drag moves the board.
        if (Math.hypot(dx, dy) < 8) return;
        drag.on = true;
        el.setPointerCapture(e.pointerId);
        mark(true);
      }
      cam.current = { ...cam.current, x: drag.cx + dx, y: drag.cy + dy };
      apply(false);
    }, o);
    const stop = () => {
      drag = null;
    };
    el.addEventListener("pointerup", stop, o);
    el.addEventListener("pointercancel", stop, o);
    // Keyboard: Tab to a button outside the screen brings it into view.
    el.addEventListener("focusin", (e) => {
      const r = (e.target as Element).getBoundingClientRect();
      const bottom = Math.min(el.clientHeight, window.visualViewport?.height ?? Infinity) - 90;
      const dy = r.top < HEAD + 10 ? HEAD + 10 - r.top : r.bottom > bottom ? bottom - r.bottom : 0;
      if (!dy || !(e.target as Element).matches(":focus-visible")) return;
      cam.current = { ...cam.current, y: cam.current.y + dy };
      apply(false);
    }, o);
    el.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) return zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * 0.01));
      cam.current = { ...cam.current, x: cam.current.x - e.deltaX, y: cam.current.y - e.deltaY };
      apply(false);
      mark(true);
    }, { passive: false, signal: ac.signal });
    return () => ac.abort();
  }, [apply, mark, zoomAt]);

  return {
    vp,
    world,
    cursor,
    moved: movedFrom === current,
    zoom: (f: number) => zoomAt(window.innerWidth / 2, window.innerHeight / 2, f),
    /** Go and look at another widget (the story), without leaving the task. */
    look: (id: string) => {
      show(id);
      mark(true);
    },
    home: () => {
      mark(false);
      show(current);
    },
    /** The whole lesson at once. */
    overview: () => {
      const { left, w, h } = area();
      const el = world.current!;
      const s = Math.min(1, (w - 32) / el.offsetWidth, (h - HEAD - 80) / el.offsetHeight);
      cam.current = { s, x: left + (w - el.offsetWidth * s) / 2, y: HEAD + 8 };
      apply(true);
      mark(true);
    },
  };
}
