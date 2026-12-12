import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { MySchedule } from "@/components/tutors/my-schedule";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Менің кестем" : "Моё расписание" };
}

/** Tutor: working hours, closed days, "about me". */
export default async function SchedulePage() {
  const lang = await getLocale();
  return <MySchedule lang={lang} />;
}
