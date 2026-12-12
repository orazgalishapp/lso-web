import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LESSON_PACKAGE, lessonView, liveLessons } from "@/lib/live-lessons";
import { MyLessons } from "@/components/live/my-lessons";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.lessons.title };
}

/** «Мои уроки» — lessons with a live tutor: upcoming, past, package. */
export default async function LessonsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const views = liveLessons.map((l) => lessonView(l, lang));

  return (
    <MyLessons
      lang={lang}
      t={dict.app.lessons}
      upcoming={views.filter((l) => l.startsInMin !== null).sort((a, b) => a.startsInMin! - b.startsInMin!)}
      past={views.filter((l) => l.daysAgo !== null).sort((a, b) => a.daysAgo! - b.daysAgo!)}
      pkg={LESSON_PACKAGE}
    />
  );
}
