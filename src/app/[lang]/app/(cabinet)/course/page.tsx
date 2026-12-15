import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLessons, summarize } from "@/lib/lessons";
import { CourseProgramme } from "@/components/app/course-progress";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).app.course.title };
}

/** Программа — the platform course by topic, with the student's progress (lessons with tutors + self-study). */
export default async function CoursePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const c = dict.app.course;
  const lessons = (await getLessons()).map(summarize);
  return (
    <div className="mx-auto grid max-w-3xl gap-8">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{c.title}</h1>
        <p className="mt-1 text-muted-foreground">{c.subtitle}</p>
      </div>
      <CourseProgramme lang={lang} lessons={lessons} text={c} />
    </div>
  );
}
