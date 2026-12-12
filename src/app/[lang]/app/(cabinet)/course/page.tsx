import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLessons, summarize } from "@/lib/lessons";
import { LessonList } from "@/components/app/course-progress";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).app.course.title };
}

/** Программа — modules with their AI-teacher lessons (02 Ученик/Программа). */
export default async function CoursePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const c = dict.app.course;
  const lessons = (await getLessons()).map(summarize);
  const modules = [...new Set(lessons.map((l) => l.lso_module))];

  return (
    <div className="mx-auto grid max-w-3xl gap-8">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{c.title}</h1>
        <p className="mt-1 text-muted-foreground">{c.subtitle}</p>
      </div>
      {modules.map((m) => {
        const items = lessons.filter((l) => l.lso_module === m);
        return (
          <section key={m} className="grid gap-3">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground">
              <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-brand-dark">{items[0].level}</span>
              {c.module} {m}
            </h2>
            <LessonList lang={lang} lessons={items} text={c} />
          </section>
        );
      })}
    </div>
  );
}
