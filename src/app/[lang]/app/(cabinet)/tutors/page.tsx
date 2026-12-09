import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { TutorCatalog } from "@/components/tutors/tutor-catalog";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.nav.tutors };
}

/** Student: real tutors with free time (from the API, in the browser). */
export default async function TutorsPage() {
  const lang = await getLocale();
  return <TutorCatalog lang={lang} />;
}
