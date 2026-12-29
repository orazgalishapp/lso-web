import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLesson, getLessons } from "@/lib/lessons";
import { getTeacher } from "@/lib/teacher";
import { LessonRoom } from "@/components/lesson-board/lesson-room";
import { LESSON_VIDEOS } from "@/content/videos/el-01";
import { LESSON_PRACTICE } from "@/content/practice";
import { ActivityPing } from "@/components/learning/activity";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

/** Optional courses (EXTRA_COURSES in lso-api/src/modules/course/levels.ts). */
const OPTIONAL = ["english-for-work"];

/** One page per lesson file — a new file in src/content/lessons/ gets its page at build time. */
export async function generateStaticParams() {
  return (await getLessons()).map((l) => ({ id: l.lso_lesson }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/app/lesson/[id]">): Promise<Metadata> {
  const lesson = await getLesson((await params).id);
  return { title: lesson ? `${lesson.lso_lesson} · ${lesson.title_en}` : undefined };
}

/** Full-screen lesson (no cabinet menu, like a classroom): the AI lesson with Асель when real AI is on, else the board. */
export default function LessonPage({ params }: PageProps<"/[lang]/app/lesson/[id]">) {
  // The lesson id comes from the URL, so it is read inside Suspense to keep navigation instant.
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-[#F5F5F5]" />}>
      <Lesson params={params} />
    </Suspense>
  );
}

async function Lesson({ params }: { params: PageProps<"/[lang]/app/lesson/[id]">["params"] }) {
  const lesson = await getLesson((await params).id);
  if (!lesson) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();

  return (
    <>
      <ActivityPing />
      <LessonRoom
        video={LESSON_VIDEOS[lesson.lso_lesson] ?? null}
        practice={LESSON_PRACTICE[lesson.lso_lesson] ?? null}
        lesson={lesson}
        lang={lang}
        t={dict.app.board}
        langLabel={dict.nav.language}
        teacher={getTeacher(lang)}
        // An optional course opens on its own list again, not on the student's level.
        courseHref={href(lang, "/app/course") + (OPTIONAL.includes(lesson.lso_course) ? `?course=${lesson.lso_course}` : "")}
      />
    </>
  );
}
