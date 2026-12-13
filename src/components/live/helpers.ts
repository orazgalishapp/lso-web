"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";

const noop = () => () => {};

/** false on the server and during hydration, true afterwards — for things that only exist in the browser. */
export const useMounted = () =>
  useSyncExternalStore(noop, () => true, () => false);

/** Current time, ticking every `ms`; null on the server so dates never mismatch on hydration. */
export function useNow(ms = 30_000) {
  return useSyncExternalStore(
    (cb) => {
      const id = setInterval(cb, ms);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / ms) * ms,
    () => null,
  );
}

/* ---------- ratings the student gave (localStorage until accounts exist) ---------- */

const RATINGS = "lso_lesson_ratings";
const RATINGS_EVENT = "lso-ratings";

export function saveRating(id: string, stars: number) {
  const all = { ...readRatings(localStorage.getItem(RATINGS)), [id]: stars };
  localStorage.setItem(RATINGS, JSON.stringify(all));
  window.dispatchEvent(new Event(RATINGS_EVENT));
}

function readRatings(raw: string | null): Record<string, number> {
  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useRatings() {
  const raw = useSyncExternalStore(
    (cb) => {
      window.addEventListener(RATINGS_EVENT, cb);
      window.addEventListener("storage", cb);
      return () => {
        window.removeEventListener(RATINGS_EVENT, cb);
        window.removeEventListener("storage", cb);
      };
    },
    () => localStorage.getItem(RATINGS),
    () => null,
  );
  return useMemo(() => readRatings(raw), [raw]);
}

/* ---------- room preferences chosen on the device-check screen ---------- */

export type RoomPrefs = { cam: boolean; mic: boolean; audioOnly: boolean; record: boolean };
const PREFS = "lso_room_prefs";

export const saveRoomPrefs = (p: RoomPrefs) => sessionStorage.setItem(PREFS, JSON.stringify(p));

export function readRoomPrefs(): RoomPrefs {
  try {
    const p = JSON.parse(sessionStorage.getItem(PREFS) ?? "null");
    if (p) return p;
  } catch {}
  return { cam: false, mic: true, audioOnly: false, record: false };
}

/* ---------- dates ---------- */

const intl = (lang: Locale) => (lang === "kk" ? "kk-KZ" : "ru-RU");

export const fmtDate = (d: Date, lang: Locale, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(intl(lang), opts).format(d);

export const fmtClock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};

/* ---------- chat: contacts and outside links are hidden (platform rule) ---------- */

const CONTACT_PATTERNS = [
  /(?:\+?\d[\s\-().]*){9,}\d/gu, // phone numbers
  /\b(?:https?:\/\/|www\.)\S+/giu, // links
  /\b[\w.-]+\.(?:com|kz|ru|me|org|net|io|app|link)\b\S*/giu, // bare domains
  /@[\p{L}\d_.]{3,}/gu, // @handles, e-mails
  /(?<!\p{L})(?:whats?app|ватсап|вацап|вотсап|telegram|телеграм\p{L}*|телег\p{L}*|instagram|инстаграм\p{L}*|инст\p{L}*|t\.me|wa\.me)(?!\p{L})/giu,
];

export function hideContacts(text: string) {
  let hidden = false;
  let out = text;
  for (const re of CONTACT_PATTERNS) {
    out = out.replace(re, (m) => {
      if (/lso/i.test(m)) return m; // links to our own platform are fine
      hidden = true;
      return "•••";
    });
  }
  return { text: out, hidden };
}

/** Download a calendar file for the lesson (.ics works with Apple, Google and Outlook calendars). */
export function downloadIcs(title: string, start: Date, minutes: number, url: string) {
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + minutes * 60_000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//UiLearn//Lessons//RU",
    "BEGIN:VEVENT",
    `UID:${z(start)}-${Math.random().toString(36).slice(2)}@uilearn.kz`,
    `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(start)}`,
    `DTEND:${z(end)}`,
    `SUMMARY:${title.replace(/[,;]/g, " ")}`,
    `URL:${url}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:UiLearn",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  a.download = "uilearn-lesson.ics";
  a.click();
  URL.revokeObjectURL(a.href);
}

/** Colour for a person's round initial (stable per name). */
export function avatarColor(name: string) {
  const colors = ["#5B5BD6", "#2FA67A", "#E0803A", "#9B59D9", "#2D8FD5", "#D9487A"];
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return colors[h % colors.length];
}
