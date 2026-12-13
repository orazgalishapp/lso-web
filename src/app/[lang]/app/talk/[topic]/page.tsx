import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { allClubTopics, getClubTopic } from "@/lib/club";
import { getTeacher } from "@/lib/teacher";
import { ClubTalk } from "@/components/club/club-talk";
import { ActivityPing } from "@/components/learning/activity";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return allClubTopics.map((t) => ({ topic: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/app/talk/[topic]">): Promise<Metadata> {
  const topic = getClubTopic((await params).topic);
  return { title: topic ? topic.title.en : undefined };
}

/** Speaking club conversation with Асель — full screen, like a lesson. */
export default function TalkPage({ params }: PageProps<"/[lang]/app/talk/[topic]">) {
  // The topic comes from the URL, so it is read inside Suspense to keep navigation instant.
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-page" />}>
      <Talk params={params} />
    </Suspense>
  );
}

async function Talk({ params }: { params: PageProps<"/[lang]/app/talk/[topic]">["params"] }) {
  const topic = getClubTopic((await params).topic);
  if (!topic) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();
  const teacher = getTeacher(lang);

  return (
    <>
      <ActivityPing />
      <ClubTalk
        topic={topic}
        t={dict.app.club}
        lang={lang}
        clubHref={href(lang, "/app/club")}
        homeHref={href(lang, "/app")}
        teacher={{ name: teacher.name, face: teacher.face }}
      />
    </>
  );
}
