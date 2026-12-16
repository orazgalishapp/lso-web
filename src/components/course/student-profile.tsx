"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpenIcon, Loader2Icon, RotateCcwIcon, TargetIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type StudentProfile } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { tagName } from "@/lib/lesson-notes";

const T = {
  ru: {
    level: "Уровень",
    noLevel: "не определён",
    lessons: "Уроков с вами: {mine} · всего: {all}",
    noShows: "Пропусков: {n}",
    study: "Сам(а) за 4 недели: {min} мин · игр: {games} · слов в словаре: {words}",
    weak: "Слабые места",
    weakHint: "Темы ошибок за всё время, свежие — выше. Ниже — уроки курса, которые их разбирают.",
    noWeak: "Ошибок пока не отмечено.",
    times: "{n} раз",
    month: "{n} за месяц",
    teach: "Пройти",
    repeat: "Повторить",
    private: "Ученик не делится ошибками из самостоятельных занятий — видны только ошибки с ваших уроков.",
    noLesson: "Урока на эту тему в курсе пока нет — объясните на уроке.",
  },
  kk: {
    level: "Деңгей",
    noLevel: "анықталмаған",
    lessons: "Сізбен сабақ: {mine} · барлығы: {all}",
    noShows: "Келмеген: {n}",
    study: "4 аптада өзі: {min} мин · ойын: {games} · сөздікте: {words} сөз",
    weak: "Әлсіз тұстар",
    weakHint: "Барлық уақыттағы қате тақырыптары, жаңалары — жоғарыда. Төменде — оларды түсіндіретін курс сабақтары.",
    noWeak: "Әзірге қате белгіленбеген.",
    times: "{n} рет",
    month: "айда {n}",
    teach: "Өту",
    repeat: "Қайталау",
    private: "Оқушы өз бетінше жұмыстағы қателерін бөліспейді — тек сіздің сабақтарыңыздағы қателер көрінеді.",
    noLesson: "Бұл тақырыпқа курста сабақ әзірге жоқ — сабақта түсіндіріңіз.",
  },
};
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Tutor, inside «Ученики»: the student at a glance and their weak spots with course lessons to teach or repeat. */
export function StudentProfileCard({ lang, studentId }: { lang: Locale; studentId: string }) {
  const t = T[lang];
  const [p, setP] = useState<StudentProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    let off = false;
    api<StudentProfile>(`/course/students/${studentId}/profile`)
      .then((x) => !off && setP(x))
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [studentId, lang]);

  if (error) return <p className="rounded-2xl bg-muted p-3 text-sm">{error}</p>;
  if (!p) return <Loader2Icon className="mx-auto my-3 size-5 animate-spin text-muted-foreground" />;
  const lessonLink = (id: string) => `${href(lang, "/app/lessons/library")}?lesson=${id}`;

  return (
    <div className="grid gap-3 text-sm">
      <div className="flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground">
        <span>
          {t.level}: <b className="text-foreground">{p.student.level ?? t.noLevel}</b>
        </span>
        <span>{fill(t.lessons, { mine: p.lessons.withYou, all: p.lessons.total })}</span>
        {p.lessons.studentNoShows > 0 && <span>{fill(t.noShows, { n: p.lessons.studentNoShows })}</span>}
        {p.lessons.lastWithYouAt && <span>· {kzWhen(p.lessons.lastWithYouAt, lang)}</span>}
      </div>
      <p className="text-muted-foreground">
        {fill(t.study, { min: p.selfStudy.minutesLast4Weeks, games: p.selfStudy.gamesLast4Weeks, words: p.selfStudy.words })}
      </p>

      <div className="rounded-2xl border p-3">
        <p className="flex items-center gap-1.5 font-semibold">
          <TargetIcon className="size-4 text-brand" />
          {t.weak}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground">{p.student.sharesMistakes ? t.weakHint : t.private}</p>
        {p.weakSpots.length === 0 ? (
          <p className="mt-2 text-muted-foreground">{t.noWeak}</p>
        ) : (
          <ul className="mt-2 grid gap-3">
            {p.weakSpots.map((w) => (
              <li key={w.tag}>
                <p>
                  <b>{tagName(w.tag, lang)}</b>{" "}
                  <span className="text-muted-foreground">
                    · {fill(t.times, { n: w.total })}
                    {w.last30Days > 0 && ` · ${fill(t.month, { n: w.last30Days })}`}
                  </span>
                </p>
                {w.examples.length > 0 && (
                  <ul className="mt-1 grid gap-0.5">
                    {w.examples.map((e) => (
                      <li key={e.wrong + e.right}>
                        <s className="text-destructive/80">{e.wrong}</s> → <span className="font-medium text-mint">{e.right}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {w.lessons.length === 0 ? (
                    <span className="text-xs text-muted-foreground">{t.noLesson}</span>
                  ) : (
                    w.lessons.map((l) => (
                      <Link
                        key={l.id}
                        href={lessonLink(l.id)}
                        className="inline-flex items-center gap-1 rounded-full border bg-background px-3 py-1 text-xs font-medium hover:border-brand/50"
                      >
                        {l.done ? <RotateCcwIcon className="size-3.5" /> : <BookOpenIcon className="size-3.5" />}
                        {l.done ? t.repeat : t.teach}: {l.position}. {l.title}
                      </Link>
                    ))
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
