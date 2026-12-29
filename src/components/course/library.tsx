"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  CopyPlusIcon,
  Loader2Icon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import {
  api,
  ApiError,
  type CourseLesson,
  type CourseLessonSummary,
  type LessonPlanSummary,
} from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Short level names for the topic chips. */
const LEVEL_NAMES: Record<string, string> = {
  elementary: "Elementary",
  "pre-intermediate": "Pre-Intermediate",
  intermediate: "Intermediate",
  "upper-intermediate": "Upper-Intermediate",
  advanced: "Advanced",
  "english-for-work": "English for Work",
};

const T = {
  ru: {
    back: "Мои уроки",
    title: "Библиотека уроков",
    subtitle:
      "Готовый курс UiLearn: каждый урок — фразы, типичные ошибки казахо- и русскоязычных учеников, история и повторение. Ведите урок по нему как есть или сделайте копию в свои планы и поменяйте под ученика. По этим же урокам занимается ИИ-учитель Асель.",
    topic: "Тема",
    lessons: "уроков: {n}",
    phrases: "Фразы урока",
    mistakes: "Типичная ошибка",
    options: "Можно менять на",
    story: "История урока",
    review: "Повторение прошлых уроков",
    situation: "Ситуация для разговора",
    ideas: "Идеи из жизни в Казахстане",
    notes: "Заметки для преподавателя",
    next: "Следующий урок",
    toPlan: "Сделать мой план",
    toPlanHint:
      "Копия появится в «Планы уроков» — её можно менять и прикреплять к урокам.",
    tutorsOnly: "Библиотека уроков — для преподавателей.",
    signIn: "Войти",
  },
  kk: {
    back: "Менің сабақтарым",
    title: "Сабақтар кітапханасы",
    subtitle:
      "UiLearn дайын курсы: әр сабақта — фразалар, қазақ және орыс тілді оқушылардың жиі қателері, оқиға және қайталау. Сабақты осылай өткізіңіз немесе өз жоспарларыңызға көшірмесін жасап, оқушыға қарай өзгертіңіз. ЖИ-мұғалім Әсель де осы сабақтармен оқытады.",
    topic: "Тақырып",
    lessons: "сабақ: {n}",
    phrases: "Сабақ фразалары",
    mistakes: "Жиі қате",
    options: "Ауыстыруға болады",
    story: "Сабақ оқиғасы",
    review: "Өткен сабақтарды қайталау",
    situation: "Сөйлесуге арналған жағдай",
    ideas: "Қазақстандағы өмірден идеялар",
    notes: "Мұғалімге арналған жазбалар",
    next: "Келесі сабақ",
    toPlan: "Менің жоспарым ету",
    toPlanHint:
      "Көшірме «Сабақ жоспарлары» бөлімінде пайда болады — оны өзгертуге және сабаққа тіркеуге болады.",
    tutorsOnly: "Сабақтар кітапханасы — мұғалімдерге арналған.",
    signIn: "Кіру",
  },
};
type Text = (typeof T)["ru"];
const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Tutor: the platform course by topic; open a lesson to see the tutor's material and copy it into own plans. */
export function CourseLibrary({ lang }: { lang: Locale }) {
  const t = T[lang];
  const params = useSearchParams();
  const [items, setItems] = useState<CourseLessonSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(params.get("lesson"));

  useEffect(() => {
    let off = false;
    api<{ items: CourseLessonSummary[] }>("/course/lessons")
      .then((r) => !off && setItems(r.items))
      .catch(
        (err) =>
          !off && setError(err instanceof ApiError ? err.code : "network"),
      );
    return () => {
      off = true;
    };
  }, []);

  useEffect(() => {
    if (open)
      document
        .getElementById(`lesson-${open}`)
        ?.scrollIntoView({ block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only after the list loads
  }, [items]);

  const modules = useMemo(() => {
    const by = new Map<string, CourseLessonSummary[]>();
    for (const l of items ?? [])
      by.set(l.module, [...(by.get(l.module) ?? []), l]);
    return [...by.entries()];
  }, [items]);

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href={href(lang, "/app/lessons")}
        className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" />
        {t.back}
      </Link>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 max-w-2xl text-muted-foreground">{t.subtitle}</p>

      {error === "unauthenticated" ? (
        <Link
          href={href(lang, "/login")}
          className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-primary-foreground"
        >
          {t.signIn}
        </Link>
      ) : error ? (
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">
          {errorText(new ApiError(0, error), lang)}
        </p>
      ) : !items ? (
        <div
          role="status"
          className="grid place-items-center py-16 text-muted-foreground"
        >
          <Loader2Icon className="size-6 animate-spin" />
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-8">
          {modules.map(([m, ls]) => (
            <section
              key={m}
              className="grid min-w-0 grid-cols-1 gap-3"
              aria-labelledby={`module-${m}`}
            >
              <h2
                id={`module-${m}`}
                className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted-foreground"
              >
                <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-brand-dark">
                  {LEVEL_NAMES[ls[0].course] ?? "Elementary"} · {ls[0].level}
                </span>
                {/^\d+$/.test(m.slice(-2)) && <>{t.topic} {Number(m.slice(-2))} ·{" "}</>}
                <span className="text-foreground">
                  {ls[0].moduleTitle[lang] || ls[0].moduleTitle.ru}
                </span>
                <span className="font-normal">
                  · {fill(t.lessons, { n: ls.length })}
                </span>
              </h2>
              {ls.map((l) => (
                <LessonCard
                  key={l.id}
                  lesson={l}
                  lang={lang}
                  t={t}
                  open={open === l.id}
                  onToggle={() => setOpen(open === l.id ? null : l.id)}
                />
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function LessonCard({
  lesson,
  lang,
  t,
  open,
  onToggle,
}: {
  lesson: CourseLessonSummary;
  lang: Locale;
  t: Text;
  open: boolean;
  onToggle: () => void;
}) {
  const router = useRouter();
  const [full, setFull] = useState<CourseLesson | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open || full) return;
    let off = false;
    api<CourseLesson>(`/course/lessons/${lesson.id}`)
      .then((r) => !off && setFull(r))
      .catch(
        (err) =>
          !off &&
          setError(
            err instanceof ApiError && err.code === "forbidden"
              ? t.tutorsOnly
              : errorText(err, lang),
          ),
      );
    return () => {
      off = true;
    };
  }, [open, full, lesson.id, lang, t.tutorsOnly]);

  async function toPlan() {
    setBusy(true);
    try {
      const p = await api<LessonPlanSummary>(
        `/course/lessons/${lesson.id}/plan`,
        { method: "POST" },
      );
      router.push(`${href(lang, "/app/lessons/plans/edit")}?id=${p.id}`);
    } catch (err) {
      setError(errorText(err, lang));
      setBusy(false);
    }
  }

  const objective =
    (lang === "kk" && lesson.objective.kk) || lesson.objective.ru;
  return (
    <article
      id={`lesson-${lesson.id}`}
      className="min-w-0 scroll-mt-20 rounded-3xl bg-background shadow-soft [overflow-wrap:anywhere]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-4 p-5 text-left"
      >
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-sm font-semibold text-brand-dark">
          {lesson.position}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">{lesson.title}</span>
          <span className="mt-0.5 block text-sm text-muted-foreground">
            {objective}
          </span>
          {!open && (
            <span className="mt-2 block truncate text-sm text-brand-dark">
              {lesson.phrases.slice(0, 3).join(" · ")}
            </span>
          )}
        </span>
        <ChevronDownIcon
          className={cn(
            "mt-1 size-5 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="grid grid-cols-1 gap-5 border-t px-5 pt-4 pb-5 text-sm">
          {error && <p className="rounded-2xl bg-muted p-3">{error}</p>}
          {!full && !error && (
            <Loader2Icon className="mx-auto size-5 animate-spin text-muted-foreground" />
          )}
          {full && (
            <>
              <div>
                <Button onClick={toPlan} disabled={busy} className="h-10">
                  {busy ? (
                    <Loader2Icon className="size-4 animate-spin" />
                  ) : (
                    <CopyPlusIcon className="size-4" />
                  )}
                  {t.toPlan}
                </Button>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  {t.toPlanHint}
                </p>
              </div>
              <Block title={t.phrases}>
                <ol className="grid gap-3">
                  {full.checklist.map((c, i) => (
                    <li key={i} className="rounded-2xl bg-muted/50 p-3">
                      <p className="font-semibold">{c.phrase}</p>
                      {c.options.length > 1 && (
                        <p className="mt-1 text-muted-foreground">
                          {t.options}: {c.options.join(", ")}
                        </p>
                      )}
                      {(c.mistakes[lang] || c.mistakes.ru || c.mistakes.kk) && (
                        <p className="mt-1">
                          <span className="font-medium text-destructive">
                            {t.mistakes}:
                          </span>{" "}
                          {c.mistakes[lang] || c.mistakes.ru || c.mistakes.kk}
                        </p>
                      )}
                      {c.note && (
                        <p className="mt-1 text-muted-foreground">{c.note}</p>
                      )}
                    </li>
                  ))}
                </ol>
              </Block>
              {full.story.lines.length > 0 && (
                <Block title={t.story}>
                  {full.story.context && (
                    <p className="mb-2 text-muted-foreground">
                      {full.story.context}
                    </p>
                  )}
                  <div className="grid gap-1 rounded-2xl bg-muted/50 p-3 font-mono text-[13px]">
                    {full.story.lines.map((x, i) => (
                      <p key={i}>{x}</p>
                    ))}
                  </div>
                </Block>
              )}
              {full.review.length > 0 && (
                <Block title={t.review}>
                  <p>{full.review.join(" · ")}</p>
                </Block>
              )}
              {full.situation && (
                <Block title={t.situation}>
                  <p>{full.situation}</p>
                </Block>
              )}
              {full.ideas.length > 0 && (
                <Block title={t.ideas}>
                  <p>{full.ideas.join(" · ")}</p>
                </Block>
              )}
              {full.teacherNotes && (
                <Block title={t.notes}>
                  <p className="text-muted-foreground">{full.teacherNotes}</p>
                </Block>
              )}
              {full.next && (
                <Block title={t.next}>
                  <p className="text-muted-foreground">{full.next}</p>
                </Block>
              )}
            </>
          )}
        </div>
      )}
    </article>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {title}
      </h3>
      {children}
    </section>
  );
}
