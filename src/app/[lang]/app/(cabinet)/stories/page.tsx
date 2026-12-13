import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getTeacher } from "@/lib/teacher";
import { HubTabs } from "@/components/games/hub-tabs";
import { StoriesHub } from "@/components/stories/stories-hub";
import { ActivityPing } from "@/components/learning/activity";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.stories.title };
}

/** Stories and books for a grammar topic (vault: 07 Игры и истории/Истории и книги под грамматику). */
export default async function StoriesPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const teacher = getTeacher(lang);
  return (
    <>
      <ActivityPing />
      <HubTabs lang={lang} active="stories" labels={dict.app.stories.tabs} />
      <StoriesHub t={dict.app.stories} lang={lang} teacher={{ name: teacher.name, face: teacher.face }} />
    </>
  );
}
