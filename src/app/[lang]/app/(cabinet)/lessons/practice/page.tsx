import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/dictionaries";
import { LessonPracticeRoute } from "@/components/learning/lesson-practice";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Жаттығу: сөздер мен квиз" : "Практика: слова и квиз" };
}

/** After a lesson (`?id=<lesson>`): its words as cards, a learn mode and a short quiz — the homework sent by email. */
export default async function LessonPracticePage() {
  const lang = await getLocale();
  return (
    <Suspense fallback={null}>
      <LessonPracticeRoute lang={lang} />
    </Suspense>
  );
}
