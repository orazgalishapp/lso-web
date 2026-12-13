import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, lessonView, liveLessons } from "@/lib/live-lessons";
import { LiveRoom } from "@/components/live/live-room";
import { RealStudentRoom } from "@/components/live/real-lesson";
import { isRealLessonId } from "@/lib/api/client";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return liveLessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/app/room/[id]">): Promise<Metadata> {
  const l = getLiveLesson((await params).id);
  return { title: l ? l.topic : undefined };
}

/** Live lesson with a human tutor — full screen, no cabinet menu. */
export default function RoomPage({ params }: PageProps<"/[lang]/app/room/[id]">) {
  // The lesson id comes from the URL, so it is read inside Suspense to keep navigation instant.
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-[#121118]" />}>
      <Room params={params} />
    </Suspense>
  );
}

async function Room({ params }: { params: PageProps<"/[lang]/app/room/[id]">["params"] }) {
  const { id } = await params;
  const lang = await getLocale();
  const dict = await getDictionary();
  // Real lesson from the API (UUID); demo lessons keep their ids like "L-1041".
  if (isRealLessonId(id)) return <RealStudentRoom id={id} lang={lang} t={dict.app.room} langLabel={dict.nav.language} complaint={dict.app.lessons.complaint} />;
  const l = getLiveLesson(id);
  if (!l) notFound();

  return (
    <LiveRoom
      lesson={lessonView(l, lang)}
      t={dict.app.room}
      lang={lang}
      langLabel={dict.nav.language}
      leaveHref={href(lang, `/app/lessons/${id}/rate`)}
      checkHref={href(lang, `/app/room/${id}/check`)}
    />
  );
}
