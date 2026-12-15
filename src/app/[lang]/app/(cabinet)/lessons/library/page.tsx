import { Suspense } from "react";
import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { CourseLibrary } from "@/components/course/library";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return {
    title: lang === "kk" ? "Сабақтар кітапханасы" : "Библиотека уроков",
  };
}

/** Tutor: the platform course — ready lessons to teach as they are or to copy into own plans. */
export default async function LibraryPage() {
  const lang = await getLocale();
  return (
    <Suspense>
      <CourseLibrary lang={lang} />
    </Suspense>
  );
}
