import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getTeacher } from "@/lib/teacher";
import { GamesHub } from "@/components/games/games-hub";
import { HubTabs } from "@/components/games/hub-tabs";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.games.title };
}

/** Games from a topic the student doesn't understand + 13 ready games (vault: 02 Ученик/Игры). */
export default async function GamesPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const teacher = getTeacher(lang);
  return (
    <>
      {/* No ActivityPing here: a finished game reports its own minutes (POST /v1/me/game-results). */}
      <HubTabs lang={lang} active="games" labels={dict.app.stories.tabs} />
      <GamesHub t={dict.app.games} lang={lang} teacher={{ name: teacher.name, face: teacher.face }} />
    </>
  );
}
