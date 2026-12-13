import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLessons, summarize } from "@/lib/lessons";
import { HomeLive } from "@/components/app/home-live";
import { ContinueCard } from "@/components/app/course-progress";
import { TEACHER_FACE } from "@/lib/teacher";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).app.title };
}

/** Главная ученика — «what to do today» in 3 seconds (02 Ученик/Главная ученика). */
export default async function StudentHome() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const h = dict.app.home;
  const lessons = (await getLessons()).map(summarize);

  return (
    <div className="mx-auto grid max-w-5xl gap-6">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{h.hello}</h1>
        <p className="mt-1 text-muted-foreground">{h.subtitle}</p>
      </div>

      <HomeLive lang={lang} t={h}>
        <div className="grid gap-2">
          <ContinueCard lang={lang} lessons={lessons} text={h} face={TEACHER_FACE} />
          <p className="px-1 text-xs text-muted-foreground">{h.courseLocal}</p>
        </div>
      </HomeLive>
    </div>
  );
}
