import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { TutorProfile } from "@/components/tutors/tutor-profile";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Оқытушы профилім" : "Мой профиль преподавателя" };
}

/** Tutor: explanation languages, about me, price and Kaspi, invite link, subscription. */
export default async function TutorProfilePage() {
  const lang = await getLocale();
  return <TutorProfile lang={lang} />;
}
