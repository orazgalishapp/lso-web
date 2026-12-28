"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** How close to the left edge a swipe must start to pull the menu out. */
const EDGE = 28;
/** Movement before we decide the finger is going sideways, not scrolling. */
const SLOP = 8;

/**
 * Phone side menu: the ☰ button or a swipe from the left edge pulls it out, a swipe to the left
 * (on the menu or the dark area) or a tap on the dark area puts it back. The menu follows the finger.
 * Hidden from md up, where the normal sidebar is shown.
 */
export function SwipeDrawer({
  open,
  onOpenChange,
  label,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  label: string;
  children: React.ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);
  /** How far the menu is pulled out while a finger is on it, 0…1; null when no finger. */
  const [pull, setPull] = useState<number | null>(null);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  // One set of touch listeners on the whole page: they see edge swipes and swipes on the menu.
  useEffect(() => {
    let start: { x: number; y: number; t: number; from: number } | null = null;
    let sideways: boolean | null = null;
    let last = 0;
    const width = () => panel.current?.offsetWidth ?? 300;
    const desktop = () => matchMedia("(min-width: 768px)").matches;

    function down(e: TouchEvent) {
      if (desktop() || e.touches.length !== 1) return;
      const p = e.touches[0];
      if (!openRef.current && p.clientX > EDGE) return;
      start = { x: p.clientX, y: p.clientY, t: e.timeStamp, from: openRef.current ? 1 : 0 };
      sideways = null;
      last = start.from;
    }
    function move(e: TouchEvent) {
      if (!start) return;
      const p = e.touches[0];
      const dx = p.clientX - start.x;
      const dy = p.clientY - start.y;
      if (sideways === null) {
        if (Math.abs(dx) < SLOP && Math.abs(dy) < SLOP) return;
        sideways = Math.abs(dx) > Math.abs(dy);
        if (!sideways) {
          start = null; // scrolling the menu or the page: leave it alone
          return;
        }
      }
      last = Math.min(1, Math.max(0, start.from + dx / width()));
      setPull(last);
    }
    function up(e: TouchEvent) {
      if (!start) return;
      const s = start;
      start = null;
      if (!sideways) return;
      // A quick flick counts even if it was short.
      const speed = (last - s.from) / Math.max(1, e.timeStamp - s.t); // share of width per ms
      const shouldOpen = Math.abs(speed) > 0.002 ? speed > 0 : last > 0.5;
      setPull(null);
      if (shouldOpen !== openRef.current) onOpenChange(shouldOpen);
    }
    addEventListener("touchstart", down, { passive: true });
    addEventListener("touchmove", move, { passive: true });
    addEventListener("touchend", up);
    addEventListener("touchcancel", up);
    return () => {
      removeEventListener("touchstart", down);
      removeEventListener("touchmove", move);
      removeEventListener("touchend", up);
      removeEventListener("touchcancel", up);
    };
  }, [onOpenChange]);

  // While open: Esc closes, and the page under it does not scroll.
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onOpenChange(false);
    addEventListener("keydown", key);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button, a")?.focus({ preventScroll: true });
    return () => {
      removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
    };
  }, [open, onOpenChange]);

  const shown = pull ?? (open ? 1 : 0);
  const dragging = pull !== null;

  return (
    <div className="md:hidden" aria-hidden={!open && !dragging}>
      <div
        onClick={() => onOpenChange(false)}
        className={cn("fixed inset-0 z-40 bg-black/40 touch-pan-y", !dragging && "transition-opacity duration-200", shown === 0 && "pointer-events-none")}
        style={{ opacity: shown }}
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        inert={!open && !dragging}
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[min(300px,85vw)] touch-pan-y flex-col bg-background shadow-xl",
          !dragging && "transition-transform duration-200 ease-out",
        )}
        style={{ transform: `translateX(${(shown - 1) * 100}%)` }}
      >
        {children}
      </div>
    </div>
  );
}
