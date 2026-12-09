"use client";

import { useSyncExternalStore } from "react";
import type { GameCompleteMessage } from "@/lib/games/types";

/**
 * Finished games and error reports. Kept in the browser for now (no accounts yet, like lesson progress);
 * moves to the backend with login: results → student's mistake profile, reports → /admin/generated.
 */
const RESULTS = "lso_game_results";
const REPORTS = "lso_game_reports";
const EVENT = "lso-games";

export type SavedResult = GameCompleteMessage & { at: number };

const read = (key: string) => {
  try {
    return localStorage.getItem(key) ?? "[]";
  } catch {
    return "[]";
  }
};

function push(key: string, item: unknown, max: number) {
  try {
    const list = [item, ...JSON.parse(read(key))].slice(0, max);
    localStorage.setItem(key, JSON.stringify(list));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* private mode / quota — the game still works */
  }
}

/** Save the result and tell whoever embeds the game (a lesson board, the tutor's room, a native WebView). */
export function reportComplete(msg: GameCompleteMessage) {
  push(RESULTS, { ...msg, at: Date.now() } satisfies SavedResult, 30);
  window.dispatchEvent(new CustomEvent("lso-game-complete", { detail: msg }));
  if (window.parent !== window) window.parent.postMessage(msg, "*");
  (window as unknown as { ReactNativeWebView?: { postMessage(s: string): void } }).ReactNativeWebView?.postMessage(JSON.stringify(msg));
}

export function reportProblem(item: { template: string; topic: string; level: string; game: unknown }) {
  push(REPORTS, { ...item, at: Date.now() }, 50);
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useRecentResults(): SavedResult[] {
  const raw = useSyncExternalStore(subscribe, () => read(RESULTS), () => "[]");
  return JSON.parse(raw) as SavedResult[];
}
