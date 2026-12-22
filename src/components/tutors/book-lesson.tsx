"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeftIcon, CalendarCheckIcon, CheckCircle2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type Booking, type TutorCard, type TutorSlots } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { addDays, kzDate, kzDay, kzTime } from "@/lib/kz-time";
import { CertificateBadges, CvFacts, SpecialtyChips, TutorCvView, TutorPhoto } from "./tutor-cv";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ExplainLangChips } from "./explain-langs";

const DAYS = 14;

const T = {
  ru: {
    back: "Все преподаватели",
    choose: "Выберите день и время",
    tz: "Время по Алматы (UTC+5)",
    noTimes: "В этот день свободного времени нет.",
    noneAtAll: "У преподавателя нет свободного времени в ближайшие 2 недели.",
    summary: "Ваш урок",
    pickFirst: "Выберите время слева",
    duration: "50 минут, видеоурок прямо в UiLearn",
    rule: "Бесплатная отмена — не позже чем за 12 часов до начала.",
    pay: "Оплата — напрямую преподавателю через Kaspi, после записи.",
    confirm: "Подтвердить запись",
    booking: "Записываем…",
    done: "Вы записаны!",
    doneText: "Урок появился в «Мои уроки». Комната откроется за 10 минут до начала.",
    toLessons: "Мои уроки",
    more: "Записаться ещё",
    notFound: "Преподаватель не найден.",
    moveTitle: "Перенос урока",
    moveFrom: "Сейчас: {when}. Выберите новое время — старое освободится.",
    moveConfirm: "Перенести на это время",
    moving: "Переносим…",
    moved: "Урок перенесён!",
    movedText: "Преподаватель получил уведомление. Новое время — в «Мои уроки».",
  },
  kk: {
    back: "Барлық мұғалімдер",
    choose: "Күн мен уақытты таңдаңыз",
    tz: "Уақыт Алматы бойынша (UTC+5)",
    noTimes: "Бұл күні бос уақыт жоқ.",
    noneAtAll: "Мұғалімнің алдағы 2 аптада бос уақыты жоқ.",
    summary: "Сіздің сабағыңыз",
    pickFirst: "Сол жақтан уақыт таңдаңыз",
    duration: "50 минут, бейнесабақ тікелей UiLearn платформасында",
    rule: "Тегін болдырмау — басталуға 12 сағаттан кешіктірмей.",
    pay: "Төлем — жазылғаннан кейін мұғалімге тікелей Kaspi арқылы.",
    confirm: "Жазылуды растау",
    booking: "Жазып жатырмыз…",
    done: "Сіз жазылдыңыз!",
    doneText: "Сабақ «Менің сабақтарым» бөліміне қосылды. Бөлме басталуға 10 минут қалғанда ашылады.",
    toLessons: "Менің сабақтарым",
    more: "Тағы жазылу",
    notFound: "Мұғалім табылмады.",
    moveTitle: "Сабақты ауыстыру",
    moveFrom: "Қазір: {when}. Жаңа уақытты таңдаңыз — ескісі босайды.",
    moveConfirm: "Осы уақытқа ауыстыру",
    moving: "Ауыстырып жатырмыз…",
    moved: "Сабақ ауыстырылды!",
    movedText: "Мұғалімге хабарлама жіберілді. Жаңа уақыт — «Менің сабақтарым» бөлімінде.",
  },
};

/** Reads `?id=` (the tutor) and shows the booking screen. */
export function BookLessonRoute({ lang }: { lang: Locale }) {
  const q = useSearchParams();
  const id = q.get("id") ?? "";
  const invite = q.get("invite") ?? undefined;
  const move = q.get("move") ?? undefined;
  return <BookLesson key={`${id}:${move}`} tutorId={id} lang={lang} inviteCode={invite} moveId={move} />;
}

const fill = (s: string, v: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? "");

/**
 * Student: pick a day and a free time of one tutor (Kazakhstan time) → book.
 * `moveId`: moving an existing lesson to the picked time (POST /bookings/{id}/reschedule).
 */
export function BookLesson({ tutorId, lang, inviteCode, moveId }: { tutorId: string; lang: Locale; inviteCode?: string; moveId?: string }) {
  const t = T[lang];
  const [tutor, setTutor] = useState<TutorCard | null>(null);
  const [slots, setSlots] = useState<TutorSlots | null>(null);
  const [loadError, setLoadError] = useState<unknown>(null);
  const [day, setDay] = useState<string | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [booked, setBooked] = useState<Booking | null>(null);
  const [moving, setMoving] = useState<Booking | null>(null);
  useEffect(() => {
    if (!moveId) return;
    let off = false;
    api<Booking>(`/bookings/${moveId}`)
      .then((b) => !off && setMoving(b))
      .catch(() => undefined);
    return () => {
      off = true;
    };
  }, [moveId]);
  // One key per attempt: a retry after a lost answer does not book twice.
  const attempt = useRef<string | null>(null);

  const loadSlots = useCallback(
    () =>
      api<TutorSlots>(`/tutors/${tutorId}/slots?days=${DAYS}`).then((s) => {
        setSlots(s);
        return s;
      }),
    [tutorId],
  );

  useEffect(() => {
    let off = false;
    Promise.all([api<TutorCard>(`/tutors/${tutorId}`), loadSlots()])
      .then(([tu, s]) => {
        if (off) return;
        setTutor(tu);
        setDay(s.slots[0] ? kzDate(s.slots[0]) : s.from);
      })
      .catch((err) => !off && setLoadError(err));
    return () => {
      off = true;
    };
  }, [tutorId, loadSlots]);

  const byDay = useMemo(() => {
    const m = new Map<string, string[]>();
    for (const s of slots?.slots ?? []) m.set(kzDate(s), [...(m.get(kzDate(s)) ?? []), s]);
    return m;
  }, [slots]);
  const days = useMemo(() => (slots ? Array.from({ length: DAYS }, (_, i) => addDays(slots.from, i)) : []), [slots]);

  async function book() {
    if (!picked) return;
    setBusy(true);
    setError(null);
    try {
      attempt.current ??= crypto.randomUUID();
      const b = moveId
        ? await api<Booking>(`/bookings/${moveId}/reschedule`, { body: { startsAt: picked } })
        : await api<Booking>("/bookings", { body: { tutorId, startsAt: picked, ...(inviteCode ? { inviteCode } : {}) }, headers: { "Idempotency-Key": attempt.current } });
      setBooked(b);
    } catch (err) {
      setError(errorText(err, lang));
      if (err instanceof ApiError && (err.code === "slot_taken" || err.code === "booking_time_invalid")) {
        setPicked(null);
        attempt.current = null;
        await loadSlots().catch(() => undefined);
      }
    } finally {
      setBusy(false);
    }
  }

  const back = (
    <Link href={href(lang, "/app/tutors")} className="inline-flex min-h-11 items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
      <ArrowLeftIcon className="size-4" />
      {t.back}
    </Link>
  );

  if (loadError) {
    const notFound = loadError instanceof ApiError && loadError.code === "not_found";
    return (
      <div className="mx-auto max-w-4xl">
        {back}
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">{notFound ? t.notFound : errorText(loadError, lang)}</p>
      </div>
    );
  }
  if (!tutor || !slots || !day) return <div className="mx-auto max-w-4xl">{back}</div>;

  if (booked) {
    return (
      <div className="mx-auto max-w-xl py-10 text-center">
        <CheckCircle2Icon className="mx-auto size-14 text-success" />
        <h1 className="mt-4 text-2xl font-semibold">{moveId ? t.moved : t.done}</h1>
        <p className="mt-2 text-lg">
          {tutor.displayName} · {kzDay(booked.startsAt, lang)}, {kzTime(booked.startsAt, lang)}–{kzTime(booked.endsAt, lang)}
        </p>
        <p className="mt-2 text-muted-foreground">{moveId ? t.movedText : t.doneText}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href={href(lang, "/app/lessons")} className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}>
            {t.toLessons}
          </Link>
          <Link href={href(lang, "/app/tutors")} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-6")}>
            {t.more}
          </Link>
        </div>
      </div>
    );
  }

  const times = byDay.get(day) ?? [];
  const end = picked ? new Date(new Date(picked).getTime() + slots.durationMin * 60_000) : null;

  return (
    <div className="mx-auto max-w-4xl">
      {back}
      <div className="mt-4 flex items-center gap-4">
        <TutorPhoto name={tutor.displayName} photoUrl={tutor.photoUrl} className="size-20 text-3xl" />
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h1 className="text-2xl font-semibold">{tutor.displayName}</h1>
          {tutor.headline && <p className="font-medium text-brand-dark">{tutor.headline}</p>}
          <CvFacts cv={tutor} lang={lang} />
          <ExplainLangChips langs={tutor.explainLanguages} lang={lang} className="my-1" />
          <SpecialtyChips items={tutor.specialties} lang={lang} className="mt-1" />
          <CertificateBadges items={tutor.certificates} className="mt-1.5" />
        </div>
      </div>
      {(tutor.bio || tutor.lessonStyle || tutor.workHistory.length > 0 || tutor.education.length > 0) && <details className="mt-3 rounded-2xl bg-background p-4 text-sm shadow-soft">
        <summary className="cursor-pointer font-medium text-brand">{lang === "kk" ? "Оқытушының толық түйіндемесі" : "Всё резюме преподавателя"}</summary>
        <TutorCvView cv={{ ...tutor, englishLevel: tutor.englishLevel ?? null }} lang={lang} header={false} hide={["specialties", "certificates"]} className="mt-3" />
      </details>}
      {moveId && (
        <div className="mt-4 rounded-2xl bg-brand-soft/60 px-4 py-3 text-sm">
          <p className="font-semibold">{t.moveTitle}</p>
          {moving && <p className="mt-0.5">{fill(t.moveFrom, { when: `${kzDay(moving.startsAt, lang)}, ${kzTime(moving.startsAt, lang)}` })}</p>}
        </div>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_20rem]">
        <section className="rounded-3xl bg-background p-5 shadow-soft">
          <h2 className="font-semibold">{t.choose}</h2>
          <p className="text-xs text-muted-foreground">{t.tz}</p>

          {slots.slots.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">{t.noneAtAll}</p>
          ) : (
            <>
              <div className="-mx-1 mt-4 flex gap-1.5 overflow-x-auto px-1 pb-2" role="tablist" aria-label={t.choose}>
                {days.map((d) => {
                  const n = byDay.get(d)?.length ?? 0;
                  return (
                    <button
                      key={d}
                      role="tab"
                      aria-selected={d === day}
                      disabled={n === 0}
                      onClick={() => {
                        setDay(d);
                        setPicked(null);
                        attempt.current = null;
                      }}
                      className={cn(
                        "flex w-14 shrink-0 flex-col items-center rounded-2xl border py-2 text-xs transition disabled:opacity-35",
                        d === day ? "border-brand bg-brand text-white" : "hover:border-brand/50",
                      )}
                    >
                      <span className="uppercase opacity-80">{kzDay(`${d}T12:00:00+05:00`, lang, { weekday: "short" })}</span>
                      <span className="text-lg font-semibold">{Number(d.slice(8))}</span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-sm font-medium first-letter:uppercase">{kzDay(`${day}T12:00:00+05:00`, lang)}</p>
              {times.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">{t.noTimes}</p>
              ) : (
                <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {times.map((s) => (
                    <button
                      key={s}
                      aria-pressed={s === picked}
                      onClick={() => {
                        setPicked(s);
                        attempt.current = null;
                      }}
                      className={cn(
                        "h-11 rounded-xl border text-sm font-medium tabular-nums transition",
                        s === picked ? "border-brand bg-brand-soft text-brand-dark ring-2 ring-brand/40" : "hover:border-brand/50",
                      )}
                    >
                      {kzTime(s, lang)}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        <aside className="h-fit rounded-3xl bg-background p-5 shadow-soft lg:sticky lg:top-20">
          <h2 className="flex items-center gap-2 font-semibold">
            <CalendarCheckIcon className="size-5 text-brand" />
            {t.summary}
          </h2>
          {picked && end ? (
            <p className="mt-3 text-lg font-semibold first-letter:uppercase">
              {kzDay(picked, lang)}
              <br />
              {kzTime(picked, lang)}–{kzTime(end, lang)}
            </p>
          ) : (
            <p className="mt-3 text-sm text-muted-foreground">{t.pickFirst}</p>
          )}
          <p className="mt-1 text-sm text-muted-foreground">{t.duration}</p>
          <ul className="mt-4 grid gap-2 text-xs text-muted-foreground">
            <li>{t.rule}</li>
            <li>{t.pay}</li>
          </ul>
          {error && (
            <p role="alert" className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}
          <button className={cn(buttonVariants({ size: "lg" }), "mt-4 h-11 w-full")} disabled={!picked || busy} onClick={book}>
            {busy ? (moveId ? t.moving : t.booking) : moveId ? t.moveConfirm : t.confirm}
          </button>
        </aside>
      </div>
    </div>
  );
}
