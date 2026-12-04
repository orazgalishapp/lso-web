import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, lessonView, liveLessons } from "@/lib/live-lessons";
import { LiveRoom } from "@/components/live/live-room";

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
  const l = getLiveLesson(id);
  if (!l) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();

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
