"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, FileTextIcon, PlusIcon, SparklesIcon, Trash2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type LessonPlanSummary } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AiLessonBuilder } from "./ai-builder";

const T = {
  ru: {
    back: "Мои уроки",
    title: "Мои планы уроков",
    subtitle: "Готовьте урок заранее: этапы, слайды и слова. На уроке план открывается рядом с видео, а ученик видит только слайды и слова.",
    create: "Новый план",
    fromSample: "Начать с примера",
    empty: "Планов пока нет. Начните с примера — откройте его и поменяйте под своего ученика.",
    slides: "слайдов",
    words: "слов",
    edited: "изменён",
    open: "Открыть",
    del: "Удалить",
    sure: "Удалить план «{title}»? Уроки, к которым он прикреплён, останутся без плана.",
    tutorsOnly: "Планы уроков есть только у преподавателей.",
    signIn: "Войти",
  },
  kk: {
    back: "Менің сабақтарым",
    title: "Менің сабақ жоспарларым",
    subtitle: "Сабақты алдын ала дайындаңыз: кезеңдер, слайдтар және сөздер. Сабақта жоспар бейненің жанында ашылады, ал оқушы тек слайдтар мен сөздерді көреді.",
    create: "Жаңа жоспар",
    fromSample: "Үлгіден бастау",
    empty: "Әзірге жоспар жоқ. Үлгіден бастаңыз — ашып, оқушыңызға қарай өзгертіңіз.",
    slides: "слайд",
    words: "сөз",
    edited: "өзгертілді",
    open: "Ашу",
    del: "Өшіру",
    sure: "«{title}» жоспарын өшіресіз бе? Ол тіркелген сабақтар жоспарсыз қалады.",
    tutorsOnly: "Сабақ жоспарлары тек мұғалімдерде бар.",
    signIn: "Кіру",
  },
};

/** Tutor: list of own lesson plans → open, delete, create (empty or from the example). */
export function PlansList({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [plans, setPlans] = useState<LessonPlanSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    let off = false;
    api<{ items: LessonPlanSummary[] }>("/lesson-plans")
      .then((r) => !off && setPlans(r.items))
      .catch((err) => !off && setError(err instanceof ApiError ? err.code : "network"));
    return () => {
      off = true;
    };
  }, []);

  async function remove(p: LessonPlanSummary) {
    if (!confirm(t.sure.replace("{title}", p.title))) return;
    setBusy(p.id);
    try {
      await api(`/lesson-plans/${p.id}`, { method: "DELETE" });
      setPlans((ps) => ps?.filter((x) => x.id !== p.id) ?? null);
    } catch (err) {
      alert(errorText(err, lang));
    } finally {
      setBusy(null);
    }
  }

  const fmt = (iso: string) => new Date(iso).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "long" });

  return (
    <div className="mx-auto max-w-3xl">
      <Link href={href(lang, "/app/lessons")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeftIcon className="size-4" />
        {t.back}
      </Link>
      <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 max-w-2xl text-muted-foreground">{t.subtitle}</p>

      {error === "unauthenticated" ? (
        <Link href={href(lang, "/login")} className={cn(buttonVariants({ size: "lg" }), "mt-6 h-11 px-6")}>
          {t.signIn}
        </Link>
      ) : error ? (
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">{error === "forbidden" ? t.tutorsOnly : errorText(new ApiError(0, error), lang)}</p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-2">
            <AiLessonBuilder lang={lang} />
            <Link href={href(lang, "/app/lessons/plans/edit")} className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
              <PlusIcon className="size-4" />
              {t.create}
            </Link>
            <Link href={`${href(lang, "/app/lessons/plans/edit")}?from=sample`} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-5")}>
              <SparklesIcon className="size-4" />
              {t.fromSample}
            </Link>
          </div>

          <div className="mt-5 grid gap-3">
            {plans?.length === 0 && <p className="rounded-2xl bg-background p-5 text-sm text-muted-foreground shadow-soft">{t.empty}</p>}
            {plans?.map((p) => (
              <article key={p.id} className="flex items-center gap-4 rounded-3xl bg-background p-5 shadow-soft">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-brand-soft text-brand-dark">
                  <FileTextIcon className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="truncate font-semibold">
                    {p.title}
                    {p.level && <span className="ml-2 rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">{p.level}</span>}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {p.counts.slides} {t.slides} · {p.counts.words} {t.words} · {t.edited} {fmt(p.updatedAt)}
                  </p>
                </div>
                <Link href={`${href(lang, "/app/lessons/plans/edit")}?id=${p.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-9")}>
                  {t.open}
                </Link>
                <button
                  aria-label={t.del}
                  disabled={busy === p.id}
                  onClick={() => remove(p)}
                  className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive disabled:opacity-50"
                >
                  <Trash2Icon className="size-4" />
                </button>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
