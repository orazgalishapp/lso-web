"use client";

import { useState } from "react";
import { BookmarkCheckIcon, BookmarkPlusIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import { cn } from "@/lib/utils";

type Source = "lesson" | "ai_chat" | "story" | "game" | "tutor" | "self" | "test";

// Two words only, so they live here instead of being passed down through every screen.
const T = {
  ru: { add: "В словарь", added: "В словаре", failed: "Не сохранилось" },
  kk: { add: "Сөздікке", added: "Сөздікте", failed: "Сақталмады" },
} satisfies Record<Locale, Record<string, string>>;

/**
 * «В словарь»: saves a word to «Мой словарь» (POST /v1/me/words). Saving the same word again is harmless:
 * the API returns the existing one. `tone="dark"` for the lesson room.
 */
export function AddWordButton({
  en,
  tr,
  example,
  source,
  lang,
  tone = "light",
}: {
  en: string;
  tr: string;
  example?: string;
  source: Source;
  lang: Locale;
  tone?: "light" | "dark";
}) {
  const [state, setState] = useState<"idle" | "busy" | "added" | "failed">("idle");
  const t = T[lang];

  async function add() {
    setState("busy");
    try {
      await api("/me/words", { body: { en: en.slice(0, 60), tr: tr.slice(0, 80), ...(example ? { example: example.slice(0, 200) } : {}), source } });
      setState("added");
    } catch {
      setState("failed");
    }
  }

  const added = state === "added";
  return (
    <button
      type="button"
      onClick={add}
      disabled={state === "busy" || added}
      aria-label={`${added ? t.added : t.add}: ${en}`}
      className={cn(
        "inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-medium transition-colors disabled:cursor-default",
        tone === "dark"
          ? added
            ? "text-mint"
            : "bg-white/10 text-white hover:bg-white/20"
          : added
            ? "text-success"
            : "bg-brand-soft text-brand-dark hover:bg-brand-soft/70",
      )}
    >
      {added ? <BookmarkCheckIcon className="size-3.5" /> : <BookmarkPlusIcon className="size-3.5" />}
      {state === "failed" ? t.failed : added ? t.added : t.add}
    </button>
  );
}
