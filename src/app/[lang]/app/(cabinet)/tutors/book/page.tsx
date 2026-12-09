import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/dictionaries";
import { BookLessonRoute } from "@/components/tutors/book-lesson";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Сабаққа жазылу" : "Запись на урок" };
}

/** Student: pick a time with one tutor (`?id=`). The id is in the query so the cabinet menu can be prerendered. */
export default async function BookPage() {
  const lang = await getLocale();
  return (
    <Suspense fallback={null}>
      <BookLessonRoute lang={lang} />
    </Suspense>
  );
}
