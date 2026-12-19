"use client";

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenIcon, CircleHelpIcon, PlayIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { GUIDE_UI, GUIDE_VERSION, TOURS, type GuideRole, type GuideStep } from "@/content/guide";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isTutor, useSession } from "./session";

/**
 * Step-by-step popup hints («где что и куда нажимать»).
 * A step points at an element with `data-tour="…"`: the rest of the screen dims and a card explains it.
 * When the element is not on screen (phone menu, other page) the card sits in the middle.
 * Seen/skipped is remembered on this device only (localStorage, no personal data).
 */

const seenKey = (role: GuideRole) => `uilearn_guide_${role}_v${GUIDE_VERSION}`;
const PAD = 6; // space around the highlighted element
const GAP = 12; // space between the element and the card
const CARD_W = 340;

type Ctx = { start: () => void };
const TourContext = createContext<Ctx | null>(null);
/** Restart the tour from anywhere inside <GuideTour> (the «?» menu, the help page). */
export const useGuideTour = () => useContext(TourContext);

function visibleTarget(name?: string): HTMLElement | null {
  if (!name) return null;
  for (const el of document.querySelectorAll<HTMLElement>(`[data-tour="${name}"]`)) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== "hidden") return el;
  }
  return null;
}

type Box = { top: number; left: number; width: number; height: number };

/** Where the card goes: to the right of a side-menu item, else below or above the element, kept inside the screen. */
function placeCard(box: Box | null, cardH: number): { top: number; left: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const w = Math.min(CARD_W, vw - 24);
  if (!box) return { top: Math.max(12, (vh - cardH) / 2), left: (vw - w) / 2 };
  const clampX = (x: number) => Math.min(Math.max(12, x), vw - w - 12);
  const clampY = (y: number) => Math.min(Math.max(12, y), vh - cardH - 12);
  const right = box.left + box.width + GAP;
  if (right + w <= vw - 12 && box.left < vw / 3) return { top: clampY(box.top + box.height / 2 - cardH / 2), left: right };
  if (box.top + box.height + GAP + cardH <= vh - 12) return { top: box.top + box.height + GAP, left: clampX(box.left + box.width / 2 - w / 2) };
  if (box.top - GAP - cardH >= 12) return { top: box.top - GAP - cardH, left: clampX(box.left + box.width / 2 - w / 2) };
  return { top: clampY(vh - cardH - 12), left: clampX(box.left) };
}

function TourOverlay({ steps, lang, onClose }: { steps: GuideStep[]; lang: Locale; onClose: () => void }) {
  const ui = GUIDE_UI[lang];
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const step = steps[i];
  const last = i === steps.length - 1;

  const measure = useCallback(() => {
    const el = visibleTarget(step.target);
    const r = el?.getBoundingClientRect();
    const b = r ? { top: r.top - PAD, left: r.left - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 } : null;
    setBox(b);
    setPos(placeCard(b, cardRef.current?.offsetHeight ?? 220));
  }, [step.target]);

  useLayoutEffect(() => {
    visibleTarget(step.target)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measuring the page: the card has to be placed after it is drawn
    measure();
    cardRef.current?.focus();
  }, [measure, step.target]);

  useEffect(() => {
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [measure]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((n) => Math.min(n + 1, steps.length - 1));
      if (e.key === "ArrowLeft") setI((n) => Math.max(n - 1, 0));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, steps.length]);

  return (
    <div className="fixed inset-0 z-[100]" data-guide-tour="">
      {/* Dim everything; the highlighted element shows through a hole made by a huge shadow. */}
      {box ? (
        <div
          aria-hidden
          className="pointer-events-none fixed rounded-xl ring-2 ring-brand transition-all duration-200"
          style={{ ...box, boxShadow: "0 0 0 9999px rgb(15 23 42 / 0.55)" }}
        />
      ) : (
        <div aria-hidden className="fixed inset-0 bg-slate-900/55" />
      )}
      {/* Clicks outside the card do nothing, so a stray tap doesn't lose the tour. */}
      <div className="fixed inset-0" />

      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        aria-describedby="guide-text"
        tabIndex={-1}
        className="fixed rounded-2xl border bg-background p-5 shadow-xl outline-none transition-[top,left] duration-200"
        style={{ width: `min(${CARD_W}px, calc(100vw - 24px))`, top: pos?.top ?? -9999, left: pos?.left ?? 0 }}
      >
        <div className="flex items-start gap-3">
          <h2 id="guide-title" className="flex-1 text-base font-semibold">{step.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={ui.close}
            className="-mt-1 -mr-1 grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <XIcon className="size-4" />
          </button>
        </div>
        <p id="guide-text" className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>

        <div className="mt-4 flex items-center gap-1" aria-hidden>
          {steps.map((_, n) => (
            <span key={n} className={cn("h-1.5 rounded-full transition-all", n === i ? "w-5 bg-brand" : "w-1.5 bg-muted-foreground/30")} />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {ui.of.replace("{n}", String(i + 1)).replace("{total}", String(steps.length))}
          </span>
          <div className="ml-auto flex gap-2">
            {i === 0 ? (
              <Button variant="ghost" size="sm" onClick={onClose}>{ui.skip}</Button>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setI(i - 1)}>{ui.back}</Button>
            )}
            <Button size="sm" onClick={() => (last ? onClose() : setI(i + 1))}>{last ? ui.done : ui.next}</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Cabinet / site wrapper. `auto`: show the tour by itself the first time on this device.
 * Visitors (public site) are first asked in a small corner card instead of a full-screen popup.
 */
export function GuideTour({
  lang,
  role,
  auto = true,
  children,
}: {
  lang: Locale;
  role: GuideRole;
  auto?: boolean;
  children?: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [ask, setAsk] = useState(false);

  const markSeen = useCallback(() => {
    try {
      localStorage.setItem(seenKey(role), new Date().toISOString());
    } catch {
      // Private mode: the tour may show again next time, that's fine.
    }
  }, [role]);

  useEffect(() => {
    if (!auto) return;
    let seen = true;
    try {
      seen = Boolean(localStorage.getItem(seenKey(role)));
    } catch {
      // No storage: don't nag.
    }
    if (seen) return;
    // Wait for the page to draw its menu before pointing at it.
    const t = setTimeout(() => (role === "visitor" ? setAsk(true) : setOpen(true)), 800);
    return () => clearTimeout(t);
  }, [auto, role]);

  // Navigating away closes the tour (the elements it points at are gone).
  const [path, setPath] = useState(pathname);
  if (path !== pathname) {
    setPath(pathname);
    if (open) setOpen(false);
  }

  const start = useCallback(() => {
    setAsk(false);
    setOpen(true);
  }, []);
  const close = useCallback(() => {
    markSeen();
    setOpen(false);
    setAsk(false);
  }, [markSeen]);

  const ui = GUIDE_UI[lang];
  return (
    <TourContext.Provider value={{ start }}>
      {children}
      {open && <TourOverlay steps={TOURS[role][lang]} lang={lang} onClose={close} />}
      {ask && !open && (
        <div
          role="dialog"
          aria-label={ui.help}
          className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-sm rounded-2xl border bg-background p-4 shadow-xl sm:left-auto"
        >
          <p className="text-sm">{ui.visitorAsk}</p>
          <div className="mt-3 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={close}>{ui.visitorNo}</Button>
            <Button size="sm" onClick={start}>
              <PlayIcon className="size-4" /> {ui.visitorYes}
            </Button>
          </div>
        </div>
      )}
    </TourContext.Provider>
  );
}

/** «?» in the top bar: replay the hints or open the written guide. */
export function GuideButton({ lang, guideHref }: { lang: Locale; guideHref?: string }) {
  const tour = useGuideTour();
  const ui = GUIDE_UI[lang];
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setMenu(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        data-tour="help"
        aria-label={ui.help}
        aria-expanded={menu}
        onClick={() => setMenu((m) => !m)}
        className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <CircleHelpIcon className="size-[18px]" />
      </button>
      {menu && (
        <div className="absolute right-0 z-50 mt-1 w-64 rounded-xl border bg-background p-1 shadow-lg">
          <button
            type="button"
            onClick={() => {
              setMenu(false);
              tour?.start();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted"
          >
            <PlayIcon className="size-4 text-brand" /> {ui.replay}
          </button>
          {guideHref && (
            <Link
              href={guideHref}
              onClick={() => setMenu(false)}
              className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-muted"
            >
              <BookOpenIcon className="size-4 text-brand" /> {ui.openGuide}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/** Help page button: start the on-screen hints. */
export function GuideReplayButton({ label }: { label: string }) {
  const tour = useGuideTour();
  return (
    <Button onClick={() => tour?.start()}>
      <PlayIcon className="size-4" /> {label}
    </Button>
  );
}

export const guidePath = (lang: Locale) => href(lang, "/app/help");

/** Cabinet: student or tutor tour, by the signed-in account. Not while an admin is looking «as» someone, not during onboarding. */
export function CabinetGuide({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  const { me } = useSession();
  const pathname = usePathname();
  const role: GuideRole = isTutor(me) ? "tutor" : "student";
  const auto = !me.impersonated && !pathname.includes("/app/onboarding") && !pathname.includes("/app/test");
  return (
    <GuideTour lang={lang} role={role} auto={auto}>
      {children}
    </GuideTour>
  );
}
