import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2Icon, CircleIcon, SparklesIcon } from "lucide-react";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { getLessons, summarize } from "@/lib/lessons";
import { buttonVariants } from "@/components/ui/button";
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

  const stats = [
    { label: h.stats.level, value: "A1" },
    { label: h.stats.streak, value: "🔥 3" },
    { label: h.stats.lessons, value: "—" },
    { label: h.stats.minutes, value: "—" },
  ];

  return (
    <div className="mx-auto grid max-w-5xl gap-6">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{h.hello}</h1>
        <p className="mt-1 text-muted-foreground">{h.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-background p-4 shadow-soft">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <ContinueCard lang={lang} lessons={lessons} text={h} face={TEACHER_FACE} />

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl bg-background p-6 shadow-soft">
          <h2 className="font-semibold">{h.planTitle}</h2>
          <ul className="mt-4 grid gap-3 text-sm">
            {h.plan.map((p, i) => (
              <li key={p} className="flex items-center gap-3">
                {i === 0 ? <CheckCircle2Icon className="size-5 text-mint" /> : <CircleIcon className="size-5 text-muted-foreground/50" />}
                {p}
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-3xl bg-ai-soft/60 p-6">
          <h2 className="flex items-center gap-2 font-semibold">
            <SparklesIcon className="size-4 text-ai" />
            {h.mistakesTitle}
          </h2>
          <ul className="mt-4 grid gap-2 text-sm">
            {h.mistakes.map((m) => (
              <li key={m} className="rounded-xl bg-background px-3 py-2">{m}</li>
            ))}
          </ul>
          <Link href={href(lang, "/app/course")} className={`${buttonVariants({ variant: "ai", size: "lg" })} mt-4 px-4`}>
            {h.train}
          </Link>
        </section>
      </div>
    </div>
  );
}
