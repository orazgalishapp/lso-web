"use client";

import { useSyncExternalStore } from "react";
import type { Answers, Story } from "@/lib/stories/types";

/**
 * The student's books (a story + its next chapters) and the last questionnaire answers.
 * Kept in this browser for now (no accounts yet); moves to the backend with login.
 */
const BOOKS = "lso_story_books";
const ANSWERS = "lso_story_answers";
const REPORTS = "lso_story_reports";
const EVENT = "lso-stories";

export type Book = { id: string; answers: Answers; chapters: Story[]; at: number };

const read = (key: string, d = "[]") => {
  try {
    return localStorage.getItem(key) ?? d;
  } catch {
    return d;
  }
};

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* private mode / quota — reading still works */
  }
}

const books = (): Book[] => JSON.parse(read(BOOKS)) as Book[];

/** Adds a new book or a chapter to an existing one; the latest book goes first. Max 20 books. */
export function saveChapter(bookId: string, answers: Answers, story: Story) {
  const list = books();
  const old = list.find((b) => b.id === bookId);
  const chapters = old ? [...old.chapters.filter((c) => c.chapter !== story.chapter), story] : [story];
  write(BOOKS, [{ id: bookId, answers, chapters, at: Date.now() }, ...list.filter((b) => b.id !== bookId)].slice(0, 20));
}

export function saveAnswers(a: Answers) {
  write(ANSWERS, a);
}

export function readAnswers(): Partial<Answers> {
  try {
    return JSON.parse(read(ANSWERS, "{}")) as Partial<Answers>;
  } catch {
    return {};
  }
}

export function reportStory(story: Story) {
  write(REPORTS, [{ story, at: Date.now() }, ...(JSON.parse(read(REPORTS)) as unknown[])].slice(0, 50));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useBooks(): Book[] {
  const raw = useSyncExternalStore(subscribe, () => read(BOOKS), () => "[]");
  return JSON.parse(raw) as Book[];
}
