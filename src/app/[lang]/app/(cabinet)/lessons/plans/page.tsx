import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { PlansList } from "@/components/plans/plans-list";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Сабақ жоспарлары" : "Планы уроков" };
}

/** Tutor: own lesson plans (from the API, in the browser). */
export default async function PlansPage() {
  const lang = await getLocale();
  return <PlansList lang={lang} />;
}
