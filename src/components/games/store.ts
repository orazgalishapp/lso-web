"use client";

import { useSyncExternalStore } from "react";
import { api } from "@/lib/api/client";
import type { GameCompleteMessage, L10n } from "@/lib/games/types";

/**
 * Finished games and error reports. Sent to lso-api (results → progress minutes and «Мои ошибки»,
 * reports → the methodologist queue); the browser keeps the recent list too, and a copy of reports
 * that could not be sent.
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

export type MissedRound = { wrong: string; right: string; tip: L10n };

/** POST /v1/me/game-results: minutes → progress, every missed round → «Мои ошибки» (source game). */
export async function sendResult(msg: GameCompleteMessage, extra: { minutes: number; contentId?: string; missed: MissedRound[] }): Promise<boolean> {
  try {
    await api("/me/game-results", {
      body: {
        template: msg.template,
        topic: msg.topic.slice(0, 120),
        level: msg.level,
        score: msg.score,
        maxScore: msg.maxScore,
        correct: msg.correct,
        total: msg.totalQuestions,
        minutes: Math.max(1, Math.min(30, extra.minutes)),
        ...(extra.contentId ? { contentId: extra.contentId } : {}),
        mistakes: extra.missed.slice(0, 30),
      },
    });
    return true;
  } catch {
    return false;
  }
}

/** «Сообщить об ошибке» → POST /v1/content-reports (the methodologist queue); kept here if the API is unreachable. */
export async function reportProblem(item: { kind: "game" | "story"; contentId?: string; body: unknown; topic: string; level: string }) {
  try {
    await api("/content-reports", { body: { kind: item.kind, body: item.body, ...(item.contentId ? { contentId: item.contentId } : {}) } });
  } catch {
    push(REPORTS, { ...item, at: Date.now() }, 50);
  }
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
