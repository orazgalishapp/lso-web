import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLiveLesson, lessonView, liveLessons } from "@/lib/live-lessons";
import { RateLesson, RealRateLesson } from "@/components/live/rate-lesson";
import { isRealLessonId } from "@/lib/api/client";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export function generateStaticParams() {
  return liveLessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.app.rate.title };
}

/** Rating right after a live lesson. */
export default function RatePage({ params }: PageProps<"/[lang]/app/lessons/[id]/rate">) {
  return (
    <Suspense fallback={null}>
      <Rate params={params} />
    </Suspense>
  );
}

async function Rate({ params }: { params: PageProps<"/[lang]/app/lessons/[id]/rate">["params"] }) {
  const { id } = await params;
  const lang = await getLocale();
  const dict = await getDictionary();
  if (isRealLessonId(id)) return <RealRateLesson id={id} lang={lang} t={dict.app.rate} complaint={dict.app.lessons.complaint} />;
  const l = getLiveLesson(id);
  if (!l) notFound();
  return <RateLesson lesson={lessonView(l, lang)} lang={lang} t={dict.app.rate} />;
}
