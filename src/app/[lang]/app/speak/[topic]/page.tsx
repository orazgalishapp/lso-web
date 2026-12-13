import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { allClubTopics, getClubTopic } from "@/lib/club";
import { getTeacher } from "@/lib/teacher";
import { ClubSpeak } from "@/components/club/club-speak";
import { ActivityPing } from "@/components/learning/activity";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return allClubTopics.map((t) => ({ topic: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/app/speak/[topic]">): Promise<Metadata> {
  const topic = getClubTopic((await params).topic);
  return { title: topic ? topic.title.en : undefined };
}

/** Speaking club by voice: the student talks out loud with Асель or an AI partner with an accent. */
export default function SpeakPage({ params }: PageProps<"/[lang]/app/speak/[topic]">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-page" />}>
      <Speak params={params} />
    </Suspense>
  );
}

async function Speak({ params }: { params: PageProps<"/[lang]/app/speak/[topic]">["params"] }) {
  const topic = getClubTopic((await params).topic);
  if (!topic) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();
  const teacher = getTeacher(lang);

  return (
    <>
      <ActivityPing speaking />
      <ClubSpeak
        topic={topic}
        t={dict.app.club}
        lang={lang}
        clubHref={href(lang, "/app/club")}
        chatHref={href(lang, "/app/talk")}
        homeHref={href(lang, "/app")}
        teacher={{ name: teacher.name, face: teacher.face }}
      />
    </>
  );
}
