import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, lessonView, liveLessons } from "@/lib/live-lessons";
import { DeviceCheck } from "@/components/live/device-check";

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
  const l = getLiveLesson(id);
  if (!l) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <DeviceCheck
      lesson={lessonView(l, lang)}
      t={dict.app.check}
      roomHref={href(lang, `/app/room/${id}`)}
      backHref={href(lang, "/app/lessons")}
    />
  );
}
