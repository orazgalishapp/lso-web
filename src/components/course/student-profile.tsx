"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpenIcon, HeartIcon, Loader2Icon, RotateCcwIcon, SparklesIcon, TargetIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Schemas } from "@/lib/api/client";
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
    interests: "Интересы",
    noInterests: "Ученик пока не указал интересы.",
    topics: "Тема уроков для Асель",
    topicsHint: "Асель построит примеры и ролевую игру вокруг этой темы. Грамматика и фразы урока не меняются.",
    topicPlaceholder: "Например: собеседование на работу",
    scopeAll: "Все уроки",
    scopeNext: "Только урок {n}",
    save: "Сохранить",
    allLessons: "все уроки",
    lesson: "урок {id}",
    remove: "Убрать",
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
    interests: "Қызығушылықтар",
    noInterests: "Оқушы әзірге қызығушылықтарын көрсетпеген.",
    topics: "Әсельге арналған сабақ тақырыбы",
    topicsHint: "Әсель мысалдар мен рөлдік ойынды осы тақырыптың төңірегінде құрады. Сабақтың грамматикасы мен фразалары өзгермейді.",
    topicPlaceholder: "Мысалы: жұмысқа сұхбат",
    scopeAll: "Барлық сабақ",
    scopeNext: "Тек {n} сабақ",
    save: "Сақтау",
    allLessons: "барлық сабақ",
    lesson: "{id} сабақ",
    remove: "Алып тастау",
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

      <p className="flex flex-wrap items-center gap-1.5">
        <HeartIcon className="size-4 text-brand" />
        <span className="text-muted-foreground">{t.interests}:</span>
        {p.student.interests.length === 0 && !p.student.interestsOther ? (
          <span className="text-muted-foreground">{t.noInterests}</span>
        ) : (
          <b>{[...p.student.interests.map((i) => interestName(i, lang)), p.student.interestsOther].filter(Boolean).join(", ")}</b>
        )}
      </p>

      <TopicBox lang={lang} studentId={studentId} next={p.course.next?.lesson ?? null} topics={p.topics} />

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

const INTEREST_NAMES: Record<Locale, Record<string, string>> = {
  ru: { football: "футбол", sport: "спорт", music: "музыка", films: "фильмы и сериалы", games: "игры", cooking: "кулинария", travel: "путешествия", tech: "IT", business: "бизнес", fashion: "мода", books: "книги", science: "наука" },
  kk: { football: "футбол", sport: "спорт", music: "музыка", films: "фильмдер", games: "ойындар", cooking: "аспаздық", travel: "саяхат", tech: "IT", business: "бизнес", fashion: "сән", books: "кітаптар", science: "ғылым" },
};
const interestName = (code: string, lang: Locale) => INTEREST_NAMES[lang][code] ?? code;

type Topic = Schemas["LessonTopic"];

/** The tutor's topic for the student's lessons: for every lesson, or only the next one. Асель adapts examples to it. */
function TopicBox({ lang, studentId, next, topics }: { lang: Locale; studentId: string; next: { id: string; position: number } | null; topics: Topic[] }) {
  const t = T[lang];
  const [items, setItems] = useState(topics);
  const [text, setText] = useState("");
  const [scope, setScope] = useState<"all" | "next">("all");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function put(lessonId: string | null, topic: string) {
    setBusy(true);
    setError(null);
    try {
      const r = await api<{ items: Topic[] }>(`/course/students/${studentId}/topic`, { method: "PUT", body: { lessonId, topic } });
      setItems(r.items);
      if (topic) setText("");
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border p-3">
      <p className="flex items-center gap-1.5 font-semibold">
        <SparklesIcon className="size-4 text-brand" />
        {t.topics}
      </p>
      <p className="mt-0.5 text-xs text-muted-foreground">{t.topicsHint}</p>
      {items.length > 0 && (
        <ul className="mt-2 grid gap-1">
          {items.map((x) => (
            <li key={x.lessonId ?? ""} className="flex items-center gap-2">
              <span className="text-muted-foreground">{x.lessonId ? fill(t.lesson, { id: x.lessonId }) : t.allLessons}:</span>
              <b>{x.topic}</b>
              <button type="button" aria-label={t.remove} title={t.remove} disabled={busy} className="ml-auto rounded-full p-1 hover:bg-muted" onClick={() => put(x.lessonId, "")}>
                <XIcon className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <form
        className="mt-2 flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (text.trim()) put(scope === "next" && next ? next.id : null, text.trim());
        }}
      >
        <Input value={text} maxLength={200} placeholder={t.topicPlaceholder} aria-label={t.topics} onChange={(e) => setText(e.target.value)} className="min-w-48 flex-1" />
        {next && (
          <select value={scope} onChange={(e) => setScope(e.target.value as "all" | "next")} className="h-9 rounded-md border bg-background px-2 text-sm" aria-label={t.scopeAll}>
            <option value="all">{t.scopeAll}</option>
            <option value="next">{fill(t.scopeNext, { n: `${next.position} (${next.id})` })}</option>
          </select>
        )}
        <Button type="submit" size="sm" disabled={busy || !text.trim()}>
          {t.save}
        </Button>
      </form>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
    </div>
  );
}
