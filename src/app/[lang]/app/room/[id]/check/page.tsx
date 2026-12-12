import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, lessonView, liveLessons } from "@/lib/live-lessons";
import { DeviceCheck } from "@/components/live/device-check";
import { RealDeviceCheck } from "@/components/live/real-lesson";
import { isRealLessonId } from "@/lib/api/client";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return liveLessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.check.title };
}

/** Waiting room: camera, microphone, internet and recording consent before the live lesson. */
export default function CheckPage({ params }: PageProps<"/[lang]/app/room/[id]/check">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-page" />}>
      <Check params={params} />
    </Suspense>
  );
}

async function Check({ params }: { params: PageProps<"/[lang]/app/room/[id]/check">["params"] }) {
  const { id } = await params;
  const lang = await getLocale();
  const dict = await getDictionary();
  if (isRealLessonId(id)) return <RealDeviceCheck id={id} lang={lang} t={dict.app.check} />;
  const l = getLiveLesson(id);
  if (!l) notFound();

  return (
    <DeviceCheck
      lesson={lessonView(l, lang)}
      t={dict.app.check}
      roomHref={href(lang, `/app/room/${id}`)}
      backHref={href(lang, "/app/lessons")}
    />
  );
}
