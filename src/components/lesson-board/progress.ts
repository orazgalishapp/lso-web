"use client";

import { useSyncExternalStore } from "react";
import { api, type CoursePath } from "@/lib/api/client";

/**
 * Which course lessons the student finished alone. Saved to the account (POST /v1/course/me/steps → «done» steps
 * without a tutor, so the course path and the tutor see them). The browser list is only a fallback for when the
 * account cannot be reached; `moveLocalToAccount` sends it once and clears it.
 */
const KEY = "lso_done_lessons";
const EVENT = "lso-progress";

function read(): string {
  try {
    return localStorage.getItem(KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function keepLocal(ids: string[]) {
  try {
    const done = new Set<string>([...JSON.parse(read()), ...ids]);
    localStorage.setItem(KEY, JSON.stringify([...done]));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* private mode */
  }
}

export function markLessonDone(id: string) {
  api("/course/me/steps", { body: { lessonIds: [id] } }).catch(() => keepLocal([id]));
}

let moving: Promise<CoursePath | null> | null = null;

/** Lessons finished before progress was saved to the account (or while offline): send them once, then forget them. */
export function moveLocalToAccount(): Promise<CoursePath | null> {
  // Several parts of a page ask at once; they share one request.
  moving ??= sendLocal().finally(() => {
    moving = null;
  });
  return moving;
}

async function sendLocal(): Promise<CoursePath | null> {
  const ids = JSON.parse(read()) as string[];
  if (ids.length === 0) return null;
  try {
    const path = await api<CoursePath>("/course/me/steps", { body: { lessonIds: ids.slice(0, 200) } });
    localStorage.removeItem(KEY);
    window.dispatchEvent(new Event(EVENT));
    return path;
  } catch {
    return null;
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

/** Finished lesson ids. Empty on the server, filled in after the page loads. */
export function useDoneLessons(): string[] {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return JSON.parse(raw) as string[];
}
