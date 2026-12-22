"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckIcon, Loader2Icon, SearchIcon, XIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { api, type Booking, type CourseLessonSummary, type LessonPlan, type LessonPlanSummary } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    title: "Какой урок ведём?",
    text: "Слайды, слова и план сменятся сразу. Таймер, чат, доска и отмеченные слова останутся.",
    mine: "Мои планы",
    course: "Программа",
    search: "Найти урок",
    all: "Все",
    empty: "Своих планов пока нет. Возьмите готовый урок из «Программы».",
    nothing: "Ничего не нашлось.",
    now: "Сейчас",
    copied: "Есть в ваших планах",
    courseHint: "Копия урока сохранится в «Мои планы».",
    counts: "слайдов: {s} · слов: {w}",
    close: "Закрыть",
    retry: "Повторить",
  },
  kk: {
    title: "Қай сабақты өткіземіз?",
    text: "Слайдтар, сөздер мен жоспар бірден ауысады. Таймер, чат, тақта және белгіленген сөздер қалады.",
    mine: "Менің жоспарларым",
    course: "Бағдарлама",
    search: "Сабақты іздеу",
    all: "Барлығы",
    empty: "Әзірге жеке жоспарыңыз жоқ. «Бағдарламадан» дайын сабақ алыңыз.",
    nothing: "Ештеңе табылмады.",
    now: "Қазір",
    copied: "Жоспарларыңызда бар",
    courseHint: "Сабақтың көшірмесі «Менің жоспарларым» бөлімінде сақталады.",
    counts: "слайд: {s} · сөз: {w}",
    close: "Жабу",
    retry: "Қайталау",
  },
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
/** The title the API gives to a tutor's copy of a course lesson — so the same lesson is not copied twice. */
const copyTitle = (l: CourseLessonSummary) => `${l.id} · ${l.title}`.slice(0, 120);

/**
 * Tutor, inside the call: pick one of my plans or a ready course lesson (copied into my plans first).
 * The choice is saved on the booking, so a page refresh and the lesson summary use the same plan.
 */
export function LessonPicker({
  bookingId,
  currentId,
  lang,
  onPicked,
  onClose,
}: {
  bookingId: string;
  currentId: string | null;
  lang: Locale;
  onPicked: (booking: Booking, plan: LessonPlan) => void;
  onClose: () => void;
}) {
  const t = T[lang];
  const [plans, setPlans] = useState<LessonPlanSummary[] | null>(null);
  const [course, setCourse] = useState<CourseLessonSummary[] | null>(null);
  const [tab, setTab] = useState<"mine" | "course">("mine");
  const [level, setLevel] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let off = false;
    Promise.all([api<{ items: LessonPlanSummary[] }>("/lesson-plans"), api<{ items: CourseLessonSummary[] }>("/course/lessons")])
      .then(([p, c]) => {
        if (off) return;
        setPlans(p.items);
        setCourse(c.items);
        if (!p.items.length) setTab("course");
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [lang, attempt]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);

  const needle = q.trim().toLowerCase();
  const mine = useMemo(() => (plans ?? []).filter((p) => p.title.toLowerCase().includes(needle)), [plans, needle]);
  const ready = useMemo(
    () =>
      (course ?? []).filter(
        (l) =>
          (!level || l.level === level) &&
          [l.id, l.title, l.objective.ru, l.objective.kk ?? "", l.moduleTitle.ru, l.moduleTitle.kk].some((s) => s.toLowerCase().includes(needle)),
      ),
    [course, level, needle],
  );

  /** `key` marks the pressed row; `planId` gives the plan to attach (for a course lesson: its copy). */
  async function pick(key: string, planId: () => Promise<string>) {
    setBusy(key);
    setError(null);
    try {
      const id = await planId();
      const booking = await api<Booking>(`/bookings/${bookingId}/plan`, { method: "PUT", body: { planId: id } });
      const { plan } = await api<{ plan: LessonPlan | null }>(`/bookings/${bookingId}/plan`);
      if (!plan) throw new Error("plan is missing");
      onPicked(booking, plan);
    } catch (err) {
      setError(errorText(err, lang));
      setBusy(null);
    }
  }
  async function copyOf(l: CourseLessonSummary) {
    const had = plans?.find((p) => p.title === copyTitle(l));
    if (had) return had.id;
    const made = await api<LessonPlanSummary>(`/course/lessons/${l.id}/plan`, { method: "POST" });
    // If attaching fails, the next try uses this copy.
    setPlans((ps) => [made, ...(ps ?? [])]);
    return made.id;
  }

  const row = (key: string, title: string, sub: string, mark: string | null, current: boolean, onClick: () => void) => (
    <li key={key}>
      <button
        type="button"
        disabled={Boolean(busy) || current}
        onClick={onClick}
        className={cn(
          "flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-2.5 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/40",
          current ? "border-brand bg-brand-soft" : "enabled:hover:bg-muted disabled:opacity-60",
        )}
      >
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-medium break-words">{title}</span>
          <span className="line-clamp-2 text-xs text-muted-foreground">{sub}</span>
        </span>
        {busy === key ? (
          <Loader2Icon className="size-4 shrink-0 animate-spin text-brand" />
        ) : current ? (
          <span className="flex shrink-0 items-center gap-1 text-xs font-medium text-brand-dark">
            <CheckIcon className="size-3.5" />
            {t.now}
          </span>
        ) : (
          mark && <span className="shrink-0 text-xs text-muted-foreground max-sm:hidden">{mark}</span>
        )}
      </button>
    </li>
  );

  const loading = !plans || !course;
  const shown = tab === "mine" ? mine.length : ready.length;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-3 sm:p-4" onClick={() => !busy && onClose()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-picker-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-[min(42rem,90dvh)] w-full max-w-xl flex-col rounded-3xl bg-background p-5 text-foreground shadow-2xl sm:p-6"
      >
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h2 id="lesson-picker-title" className="text-lg font-semibold">
              {t.title}
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">{t.text}</p>
          </div>
          <button type="button" aria-label={t.close} disabled={Boolean(busy)} onClick={onClose} className="-mt-1 -mr-1 grid size-10 shrink-0 place-items-center rounded-full hover:bg-muted">
            <XIcon className="size-5" />
          </button>
        </div>

        <div className="mt-4 flex gap-1 rounded-full bg-muted p-1">
          {(["mine", "course"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
              className={cn("h-9 flex-1 rounded-full text-sm font-medium", tab === k ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground")}
            >
              {t[k]}
            </button>
          ))}
        </div>
        <label className="relative mt-3 block">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            autoFocus
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t.search}
            aria-label={t.search}
            className="h-10 w-full rounded-xl border bg-background pr-3 pl-9 text-sm outline-none focus:ring-2 focus:ring-brand/40"
          />
        </label>
        {tab === "course" && (
          <>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[null, ...LEVELS].map((l) => (
                <button
                  key={l ?? "all"}
                  type="button"
                  aria-pressed={level === l}
                  onClick={() => setLevel(l)}
                  className={cn("h-8 rounded-full border px-3 text-xs font-medium", level === l ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted")}
                >
                  {l ?? t.all}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{t.courseHint}</p>
          </>
        )}

        {error && (
          <p role="alert" className="mt-3 rounded-2xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
            {loading && (
              <button type="button" onClick={() => (setError(null), setAttempt((n) => n + 1))} className="ml-2 font-medium underline">
                {t.retry}
              </button>
            )}
          </p>
        )}
        <div className="mt-3 min-h-0 flex-1 overflow-y-auto">
          {loading ? (
            !error && (
              <div role="status" className="grid place-items-center py-12 text-muted-foreground">
                <Loader2Icon className="size-6 animate-spin" />
              </div>
            )
          ) : shown === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-muted-foreground">{tab === "mine" && !plans.length ? t.empty : t.nothing}</p>
          ) : (
            <ul className="grid gap-1.5 p-0.5">
              {tab === "mine"
                ? mine.map((p) =>
                    row(
                      p.id,
                      p.title,
                      [p.level, t.counts.replace("{s}", String(p.counts.slides)).replace("{w}", String(p.counts.words))].filter(Boolean).join(" · "),
                      null,
                      p.id === currentId,
                      () => void pick(p.id, async () => p.id),
                    ),
                  )
                : ready.map((l) => {
                    const had = plans.find((p) => p.title === copyTitle(l));
                    return row(
                      l.id,
                      `${l.position}. ${l.title}`,
                      `${l.level} · ${(lang === "kk" && l.objective.kk) || l.objective.ru}`,
                      had ? t.copied : null,
                      Boolean(had) && had!.id === currentId,
                      () => void pick(l.id, () => copyOf(l)),
                    );
                  })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
