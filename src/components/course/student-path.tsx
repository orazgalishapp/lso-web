"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpenIcon,
  CheckCircle2Icon,
  CircleDashedIcon,
  Loader2Icon,
  Trash2Icon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import {
  api,
  type CourseLessonSummary,
  type CoursePath,
} from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    progress: "Курс UiLearn: пройдено {done} из {total}",
    extras: "Дополнительные курсы",
    start: "Начать с урока",
    continue: "Продолжить урок",
    next: "Следующий урок",
    finished: "Все уроки курса пройдены.",
    stopped: "Остановились",
    open: "Открыть урок",
    record: "Отметить урок",
    lesson: "Урок курса",
    done: "Пройден",
    partial: "Не закончили",
    stoppedAt: "Где остановились",
    stoppedPh: "например: дошли до вопросов с does",
    note: "Заметка к следующему уроку",
    notePh: "например: повторить he/she + -s",
    save: "Сохранить",
    cancel: "Отмена",
    history: "История",
    empty: "Уроков курса ещё не отмечали.",
    by: "{who}",
    you: "вы",
    self: "самостоятельно",
    undo: "Удалить отметку",
    sure: "Удалить эту отметку?",
  },
  kk: {
    progress: "UiLearn курсы: {total} сабақтың {done} өтілді",
    extras: "Қосымша курстар",
    start: "Осы сабақтан бастау",
    continue: "Сабақты жалғастыру",
    next: "Келесі сабақ",
    finished: "Курстың барлық сабақтары өтілді.",
    stopped: "Тоқтаған жер",
    open: "Сабақты ашу",
    record: "Сабақты белгілеу",
    lesson: "Курс сабағы",
    done: "Өтілді",
    partial: "Аяқталмады",
    stoppedAt: "Қай жерде тоқтадыңыздар",
    stoppedPh: "мысалы: does сұрақтарына жеттік",
    note: "Келесі сабаққа жазба",
    notePh: "мысалы: he/she + -s қайталау",
    save: "Сақтау",
    cancel: "Болдырмау",
    history: "Тарих",
    empty: "Курс сабақтары әлі белгіленбеген.",
    by: "{who}",
    you: "сіз",
    self: "өз бетімен",
    undo: "Белгіні өшіру",
    sure: "Бұл белгіні өшіресіз бе?",
  },
};
const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/**
 * Tutor, inside «Ученики»: where this student is in the platform course (with any tutor), what to teach next,
 * and a form to record today's lesson — done, or stopped half-way and where.
 */
export function StudentPath({
  lang,
  studentId,
  bookingId,
  suggestLessonId = null,
  autoOpen = false,
}: {
  lang: Locale;
  studentId: string;
  bookingId: string | null;
  /** The library lesson this lesson's plan was made from: the form picks it instead of «next». */
  suggestLessonId?: string | null;
  /** Open the record form at once (the after-lesson summary), unless this lesson is already recorded. */
  autoOpen?: boolean;
}) {
  const t = T[lang];
  const [path, setPath] = useState<CoursePath | null>(null);
  const [lessons, setLessons] = useState<CourseLessonSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<{
    lessonId: string;
    status: "done" | "partial";
    stoppedAt: string;
    note: string;
  } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let off = false;
    Promise.all([
      api<CoursePath>(`/course/students/${studentId}`),
      api<{ items: CourseLessonSummary[] }>("/course/lessons"),
    ])
      .then(([p, l]) => {
        if (off) return;
        setPath(p);
        setLessons(l.items);
        const recorded = bookingId && p.steps.some((x) => x.bookingId === bookingId);
        const pick = suggestLessonId && l.items.some((x) => x.id === suggestLessonId) ? suggestLessonId : p.next?.lesson.id;
        if (autoOpen && !recorded && pick) setForm({ lessonId: pick, status: "done", stoppedAt: "", note: "" });
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [studentId, lang, bookingId, suggestLessonId, autoOpen]);

  async function save() {
    if (!form) return;
    setBusy(true);
    setError(null);
    try {
      setPath(
        await api<CoursePath>(`/course/students/${studentId}/steps`, {
          method: "POST",
          body: {
            ...form,
            stoppedAt: form.status === "partial" ? form.stoppedAt : "",
            bookingId,
          },
        }),
      );
      setForm(null);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  async function undo(id: string) {
    if (!confirm(t.sure)) return;
    try {
      setPath(
        await api<CoursePath>(`/course/steps/${id}`, { method: "DELETE" }),
      );
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  if (error && !path)
    return <p className="rounded-2xl bg-muted p-3 text-sm">{error}</p>;
  if (!path)
    return (
      <Loader2Icon className="mx-auto my-3 size-5 animate-spin text-muted-foreground" />
    );

  const last = path.steps[0];
  // Where this very lesson stopped: the latest step may be from an optional course.
  const half = path.steps.find((s) => s.lesson.id === path.next?.lesson.id);
  const lessonLink = (id: string) =>
    `${href(lang, "/app/lessons/library")}?lesson=${id}`;
  const moduleTitle = (l: { moduleTitle: { ru: string; kk: string } }) =>
    l.moduleTitle[lang] || l.moduleTitle.ru;
  const pct = path.total ? Math.round((path.doneCount / path.total) * 100) : 0;

  return (
    <div className="grid gap-4 text-sm">
      <div>
        <p className="font-medium">
          {path.courses.find((c) => c.id === path.course.id)?.title[lang] ?? ""}
          {" · "}
          {fill(t.progress, { done: path.doneCount, total: path.total })}
        </p>
        <div
          className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-brand"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {path.extras.some((c) => c.doneCount > 0) && (
        <p className="text-muted-foreground">
          {t.extras}:{" "}
          {path.extras
            .filter((c) => c.doneCount > 0)
            .map((c) => `${c.title[lang]} — ${c.doneCount}/${c.total}`)
            .join(", ")}
        </p>
      )}

      {path.next ? (
        <div className="rounded-2xl bg-brand-soft/60 p-3">
          <p className="text-xs font-semibold text-brand-dark uppercase">
            {t[path.next.reason]}
          </p>
          <p className="mt-0.5 font-semibold">
            {path.next.lesson.position}. {path.next.lesson.title}{" "}
            <span className="font-normal text-muted-foreground">
              · {moduleTitle(path.next.lesson)}
            </span>
          </p>
          {path.next.reason === "continue" && half?.stoppedAt && (
            <p className="mt-1">
              {t.stopped}: {half.stoppedAt}
            </p>
          )}
          {last?.note && (
            <p className="mt-1 text-muted-foreground">{last.note}</p>
          )}
          <div className="mt-2 flex flex-wrap gap-2">
            <Link
              href={lessonLink(path.next.lesson.id)}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border bg-background px-4 font-medium"
            >
              <BookOpenIcon className="size-4" />
              {t.open}
            </Link>
            {!form && (
              <Button
                className="h-9"
                onClick={() =>
                  setForm({
                    lessonId: suggestLessonId && lessons.some((x) => x.id === suggestLessonId) ? suggestLessonId : path.next!.lesson.id,
                    status: "done",
                    stoppedAt: "",
                    note: "",
                  })
                }
              >
                {t.record}
              </Button>
            )}
          </div>
        </div>
      ) : (
        <p className="rounded-2xl bg-brand-soft/60 p-3">{t.finished}</p>
      )}

      {form && (
        <div className="grid gap-3 rounded-2xl border p-3">
          <label className="grid gap-1">
            <span className="font-medium">{t.lesson}</span>
            <select
              className="h-10 rounded-xl border bg-background px-3"
              value={form.lessonId}
              onChange={(e) => setForm({ ...form, lessonId: e.target.value })}
            >
              {lessons.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.position}. {l.title} — {moduleTitle(l)}
                </option>
              ))}
            </select>
          </label>
          <fieldset className="flex flex-wrap gap-2">
            {(["done", "partial"] as const).map((s) => (
              <label
                key={s}
                className={cn(
                  "flex h-10 cursor-pointer items-center gap-2 rounded-full border px-4",
                  form.status === s && "border-brand bg-brand-soft/60",
                )}
              >
                <input
                  type="radio"
                  name={`status-${studentId}`}
                  className="sr-only"
                  checked={form.status === s}
                  onChange={() => setForm({ ...form, status: s })}
                />
                {s === "done" ? (
                  <CheckCircle2Icon className="size-4" />
                ) : (
                  <CircleDashedIcon className="size-4" />
                )}
                {t[s]}
              </label>
            ))}
          </fieldset>
          {form.status === "partial" && (
            <label className="grid gap-1">
              <span className="font-medium">{t.stoppedAt}</span>
              <input
                className="h-10 rounded-xl border bg-background px-3"
                maxLength={300}
                placeholder={t.stoppedPh}
                value={form.stoppedAt}
                onChange={(e) =>
                  setForm({ ...form, stoppedAt: e.target.value })
                }
              />
            </label>
          )}
          <label className="grid gap-1">
            <span className="font-medium">{t.note}</span>
            <textarea
              className="min-h-16 rounded-xl border bg-background px-3 py-2"
              maxLength={500}
              placeholder={t.notePh}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
            />
          </label>
          {error && <p className="text-destructive">{error}</p>}
          <div className="flex gap-2">
            <Button className="h-10" onClick={save} disabled={busy}>
              {busy && <Loader2Icon className="size-4 animate-spin" />}
              {t.save}
            </Button>
            <Button
              variant="outline"
              className="h-10"
              onClick={() => setForm(null)}
            >
              {t.cancel}
            </Button>
          </div>
        </div>
      )}

      <div>
        <h4 className="mb-1.5 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          {t.history}
        </h4>
        {path.steps.length === 0 ? (
          <p className="text-muted-foreground">{t.empty}</p>
        ) : (
          <ul className="grid gap-2">
            {path.steps.map((s) => (
              <li key={s.id} className="flex items-start gap-2">
                {s.status === "done" ? (
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-brand" />
                ) : (
                  <CircleDashedIcon className="mt-0.5 size-4 shrink-0 text-amber-600" />
                )}
                <div className="min-w-0 flex-1">
                  <p>
                    <Link
                      href={lessonLink(s.lesson.id)}
                      className="font-medium hover:underline"
                    >
                      {s.lesson.position}. {s.lesson.title}
                    </Link>{" "}
                    <span className="text-muted-foreground">
                      · {t[s.status]} · {kzWhen(s.createdAt, lang)} ·{" "}
                      {s.mine ? t.you : s.by?.displayName || t.self}
                    </span>
                  </p>
                  {s.stoppedAt && (
                    <p>
                      {t.stopped}: {s.stoppedAt}
                    </p>
                  )}
                  {s.note && <p className="text-muted-foreground">{s.note}</p>}
                </div>
                {s.mine && (
                  <button
                    aria-label={t.undo}
                    onClick={() => undo(s.id)}
                    className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-destructive"
                  >
                    <Trash2Icon className="size-4" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
