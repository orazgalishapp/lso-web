import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, liveLessons, tutorView } from "@/lib/live-lessons";
import { TutorAfter } from "@/components/live/tutor-after";
import { RealTutorAfter } from "@/components/live/real-after";
import { isRealLessonId } from "@/lib/api/client";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return liveLessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.after.title };
}

/** Tutor's lesson summary (3–5 minutes after the lesson). */
export default function AfterPage({ params }: PageProps<"/[lang]/tutor/lessons/[id]/after">) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-page" />}>
      <After params={params} />
    </Suspense>
  );
}

async function After({ params }: { params: PageProps<"/[lang]/tutor/lessons/[id]/after">["params"] }) {
  const { id } = await params;
  const lang = await getLocale();
  // A real lesson (UUID): everything comes from the API in the browser.
  if (isRealLessonId(id)) return <RealTutorAfter id={id} lang={lang} />;
  const l = getLiveLesson(id);
  if (!l) notFound();
  const dict = await getDictionary();

  return (
    <TutorAfter
      lesson={tutorView(l, lang)}
      t={dict.app.after}
      roomHref={href(lang, `/tutor/room/${id}`)}
      homeHref={href(lang, "/teach")}
    />
  );
}
