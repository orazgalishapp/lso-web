import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { MyLessons } from "@/components/live/my-lessons";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.lessons.title };
}

/** «Мои уроки» — lessons with a live tutor: upcoming and past. */
export default async function LessonsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <MyLessons lang={lang} t={dict.app.lessons} />;
}
