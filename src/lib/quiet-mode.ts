"use client";

import { useEffect, useState } from "react";

/**
 * «Не могу говорить сейчас» / «Не могу слушать сейчас»: for 15 minutes the voice tasks (mic, dictation) or the
 * audio (spoken lines) step aside. Kept in sessionStorage as two timestamps — nothing personal.
 */
export type QuietKind = "speak" | "listen";
const KEY = (k: QuietKind) => `uilearn.quiet.${k}`;
const MINUTES = 15;
const EVENT = "uilearn-quiet";

function until(k: QuietKind) {
  if (typeof window === "undefined") return 0;
  const v = Number(sessionStorage.getItem(KEY(k)) ?? 0);
  return v > Date.now() ? v : 0;
}

export function isQuiet(k: QuietKind) {
  return until(k) > 0;
}

export function setQuiet(k: QuietKind, on: boolean) {
  if (on) sessionStorage.setItem(KEY(k), String(Date.now() + MINUTES * 60_000));
  else sessionStorage.removeItem(KEY(k));
  window.dispatchEvent(new Event(EVENT));
}

export function useQuiet() {
  const [state, setState] = useState({ speak: false, listen: false });
  useEffect(() => {
    const read = () => setState({ speak: isQuiet("speak"), listen: isQuiet("listen") });
    queueMicrotask(read);
    window.addEventListener(EVENT, read);
    // Turns itself off after 15 minutes.
    const id = window.setInterval(read, 30_000);
    return () => {
      window.removeEventListener(EVENT, read);
      clearInterval(id);
    };
  }, []);
  return { ...state, toggle: (k: QuietKind) => setQuiet(k, !state[k]) };
}
