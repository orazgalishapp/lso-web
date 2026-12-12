import type { Metadata } from "next";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { clubTopics, freeTopic } from "@/lib/club";
import { getTeacher } from "@/lib/teacher";
import { ClubPicker } from "@/components/club/club-picker";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.club.title };
}

/** Speaking club with the AI teacher: topics to discuss or debate. */
export default async function ClubPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const teacher = getTeacher(lang);

  return (
    <ClubPicker
      topics={clubTopics}
      free={freeTopic}
      t={dict.app.club}
      lang={lang}
      talkHref={href(lang, "/app/talk")}
      speakHref={href(lang, "/app/speak")}
      face={teacher.face}
      teacherName={teacher.name}
    />
  );
}
