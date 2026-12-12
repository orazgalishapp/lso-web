import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { PlansList } from "@/components/plans/plans-list";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  return { title: lang === "kk" ? "Сабақ жоспарлары" : "Планы уроков" };
}

/** Tutor: own lesson plans (from the API, in the browser). */
export default async function PlansPage() {
  const lang = await getLocale();
  return <PlansList lang={lang} />;
}
