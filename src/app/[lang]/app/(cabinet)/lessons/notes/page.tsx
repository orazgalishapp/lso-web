import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/dictionaries";
import { LessonNotesRoute } from "@/components/live/lesson-notes";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Сабақ конспектісі" : "Конспект урока" };
}

/**
 * «Конспект урока»: `?id=<lesson>` → one lesson (recording with bookmarks, words, mistakes, grammar, games);
 * `?with=<person>` → «Все уроки с …», everything with one tutor or student. Ids in the query, not the path,
 * so the cabinet menu around it can be prerendered.
 */
export default async function LessonNotesPage() {
  const lang = await getLocale();
  return (
    <Suspense fallback={null}>
      <LessonNotesRoute lang={lang} />
    </Suspense>
  );
}
