import type { Locale } from "@/i18n/config";
import type { Mode, Strictness } from "./engine";

/** Settings chosen before the talk — kept for this browser tab only. */
/** channel: «voice» = speaking club (talk out loud), «chat» = chat club (type). */
export type Channel = "voice" | "chat";
export type ClubPrefs = { topic: string; mode: Mode; side: 0 | 1; strict: Strictness; expl: Locale; minutes: number; partner: string };

const KEY = "lso_club_prefs";
const CHANNEL = "lso_club_channel";
const HOLD = "lso_club_talk_mode";

export function saveClubPrefs(p: ClubPrefs) {
  sessionStorage.setItem(KEY, JSON.stringify(p));
}

/** Speaking or chat — remembered on this device. */
export const readChannel = (): Channel => (localStorage.getItem(CHANNEL) === "chat" ? "chat" : "voice");
export const saveChannel = (c: Channel) => localStorage.setItem(CHANNEL, c);

/** «Hold and talk» or «Hands-free» — remembered on this device. */
export const readTalkMode = (): "hold" | "free" => (localStorage.getItem(HOLD) === "free" ? "free" : "hold");
export const saveTalkMode = (m: "hold" | "free") => localStorage.setItem(HOLD, m);

export function readClubPrefs(topic: string, lang: Locale): ClubPrefs {
  const fallback: ClubPrefs = { topic, mode: "discuss", side: 0, strict: "balanced", expl: lang, minutes: 15, partner: "assel" };
  try {
    const p = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as ClubPrefs | null;
    return p && p.topic === topic ? { ...fallback, ...p } : fallback;
  } catch {
    return fallback;
  }
}

/* ---------- «Мои ошибки» from the club (localStorage until accounts exist) ---------- */

const MISTAKES = "lso_my_mistakes";

export function saveMistake(wrong: string, right: string) {
  try {
    const all = JSON.parse(localStorage.getItem(MISTAKES) ?? "[]") as { wrong: string; right: string; at: number }[];
    if (!all.some((m) => m.wrong === wrong && m.right === right)) all.push({ wrong, right, at: Date.now() });
    localStorage.setItem(MISTAKES, JSON.stringify(all));
  } catch {
    /* storage full or blocked — not critical in the demo */
  }
}
