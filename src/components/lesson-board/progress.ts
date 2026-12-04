"use client";

import { useSyncExternalStore } from "react";

/**
 * Which lessons the student finished. Kept in the browser for now (there are no accounts yet);
 * moves to the backend together with login.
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

export function markLessonDone(id: string) {
  const done = new Set<string>(JSON.parse(read()));
  done.add(id);
  localStorage.setItem(KEY, JSON.stringify([...done]));
  window.dispatchEvent(new Event(EVENT));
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
