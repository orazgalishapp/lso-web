import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, liveLessons, tutorView } from "@/lib/live-lessons";
import { TutorRoom } from "@/components/live/tutor-room";
import { RealTutorRoom } from "@/components/live/real-lesson";
import { isRealLessonId } from "@/lib/api/client";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return liveLessons.filter((l) => l.startsInMin !== undefined).map((l) => ({ id: l.id }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.tutorRoom.title };
}

/** Tutor's side of the live lesson — full screen, plan panel on the right. */
export default function TutorRoomPage({ params }: PageProps<"/[lang]/tutor/room/[id]">) {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-[#121118]" />}>
      <Room params={params} />
    </Suspense>
  );
}

async function Room({ params }: { params: PageProps<"/[lang]/tutor/room/[id]">["params"] }) {
  const { id } = await params;
  const lang = await getLocale();
  const dict = await getDictionary();
  if (isRealLessonId(id)) {
    return (
      <RealTutorRoom
        id={id}
        lang={lang}
        t={dict.app.tutorRoom}
        controls={dict.app.room.controls}
        demoAction={dict.app.lessons.demoAction}
        langLabel={dict.nav.language}
      />
    );
  }
  const l = getLiveLesson(id);
  if (!l) notFound();

  return (
    <TutorRoom
      lesson={tutorView(l, lang)}
      t={dict.app.tutorRoom}
      controls={dict.app.room.controls}
      demoAction={dict.app.lessons.demoAction}
      lang={lang}
      langLabel={dict.nav.language}
      afterHref={href(lang, `/tutor/lessons/${id}/after`)}
    />
  );
}
