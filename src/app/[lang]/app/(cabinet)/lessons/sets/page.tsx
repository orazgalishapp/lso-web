import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { StudySets } from "@/components/sets/study-sets";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Жиындар мен суреттер" : "Наборы и картинки" };
}

/** Tutor: own word sets and labelled pictures, shared sets of other tutors, giving a set to a student. */
export default async function StudySetsPage() {
  const lang = await getLocale();
  return <StudySets lang={lang} />;
}
