import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { TutorCatalog } from "@/components/tutors/tutor-catalog";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.nav.tutors };
}

/** Student: real tutors with free time (from the API, in the browser). */
export default async function TutorsPage() {
  const lang = await getLocale();
  return <TutorCatalog lang={lang} />;
}
