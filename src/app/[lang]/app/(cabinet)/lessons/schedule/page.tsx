import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { MySchedule } from "@/components/tutors/my-schedule";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Менің кестем" : "Моё расписание" };
}

/** Tutor: working hours, closed days, "about me". */
export default async function SchedulePage() {
  const lang = await getLocale();
  return <MySchedule lang={lang} />;
}
