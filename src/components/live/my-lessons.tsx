"use client";

import { AssignedSets } from "@/components/sets/study-sets";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDaysIcon,
  CalendarPlusIcon,
  ChevronDownIcon,
  ClockIcon,
  FileTextIcon,
  Loader2Icon,
  NotebookTextIcon,
  PlayCircleIcon,
  StarIcon,
  UserRoundIcon,
  VideoIcon,
  CopyIcon,
  CheckIcon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { bookingLessonView, type LessonView } from "@/lib/live-lessons";
import { api, type Booking, type LessonPlanSummary, type Me } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzTime, kzWhen } from "@/lib/kz-time";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { avatarColor, downloadIcs, fmtDate, useNow, useRatings } from "./helpers";
import { LessonOffers } from "./lesson-offers";
import { LessonRecordings } from "./recording";
import { LessonComplaints } from "./complaints";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormError } from "@/components/auth/fields";

type T = Dictionary["app"]["lessons"];
type Tab = "upcoming" | "past";

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

export function Avatar({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("grid shrink-0 place-items-center rounded-full font-semibold text-white", className)}
      style={{ background: avatarColor(name) }}
    >
      {name[0]}
    </span>
  );
}

/** «Мои уроки» for students and tutors: upcoming (enter / cancel / calendar / payment), past (status, recordings, complaints). */
export function MyLessons({ lang, t }: { lang: Locale; t: T }) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [real, setReal] = useState<{ upcoming: LessonView[]; past: LessonView[] } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoadError(null);
    try {
      const [u, p] = await Promise.all([api<{ items: Booking[] }>("/bookings?when=upcoming"), api<{ items: Booking[] }>("/bookings?when=past")]);
      const now = Date.now();
      setReal({ upcoming: u.items.map((b) => bookingLessonView(b, lang, now)), past: p.items.map((b) => bookingLessonView(b, lang, now)) });
    } catch (err) {
      setLoadError(errorText(err, lang));
    }
  }, [lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);
  // Tutors: their lesson plans, to pick one for each lesson.
  const [plans, setPlans] = useState<LessonPlanSummary[] | null>(null);
  useEffect(() => {
    let off = false;
    api<Me>("/me")
      .then((me) => (me.roles.includes("tutor") ? api<{ items: LessonPlanSummary[] }>("/lesson-plans") : null))
      .then((r) => !off && r && setPlans(r.items))
      .catch(() => undefined);
    return () => {
      off = true;
    };
  }, []);
  const onBooking = (b: Booking) =>
    setReal((r) => r && { ...r, upcoming: r.upcoming.map((l) => (l.id === b.id ? bookingLessonView(b, lang) : l)) });
  const onCancelled = (b: Booking) =>
    setReal((r) => r && { upcoming: r.upcoming.filter((l) => l.id !== b.id), past: [bookingLessonView(b, lang), ...r.past] });
  const upcoming = real?.upcoming ?? [];
  const past = real?.past ?? [];
  const [toast, setToast] = useState<string | null>(null);
  const [rule, setRule] = useState(false);
  const now = useNow(1000 * 15);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
          <p className="mt-1 text-muted-foreground">{t.subtitle}</p>
        </div>
        {plans && (
          <div className="flex flex-wrap gap-2">
            <Link href={href(lang, "/app/lessons/schedule")} className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
              <CalendarDaysIcon className="size-4" />
              {lang === "kk" ? "Күнтізбе" : "Календарь"}
            </Link>
            <Link href={href(lang, "/app/lessons/profile")} className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
              <UserRoundIcon className="size-4" />
              {lang === "kk" ? "Профилім" : "Мой профиль"}
            </Link>
            <Link href={href(lang, "/app/lessons/plans")} className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
              <FileTextIcon className="size-4" />
              {lang === "kk" ? "Менің жоспарларым" : "Мои планы уроков"}
            </Link>
          </div>
        )}
      </div>

      {!plans && <LessonOffers lang={lang} onBooked={load} onToast={say} />}
      {!plans && <AssignedSets lang={lang} />}

      <div role="tablist" className="mt-6 inline-flex rounded-full bg-background p-1 shadow-soft">
        {(["upcoming", "past"] as const).map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "rounded-full px-4 py-1.5 text-sm font-medium transition",
              tab === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.tabs[k]}
            {k === "upcoming" && <span className="ml-1.5 opacity-70">{upcoming.length}</span>}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3">
        {!real && !loadError && (
          <div role="status" className="grid place-items-center py-16 text-muted-foreground">
            <Loader2Icon className="size-6 animate-spin" />
          </div>
        )}
        {loadError && (
          <div role="alert" className="rounded-3xl bg-background p-6 text-center shadow-soft">
            <p className="text-destructive">{loadError}</p>
            <button className={cn(buttonVariants({ variant: "outline" }), "mt-4 h-10")} onClick={load}>
              {t.retry}
            </button>
          </div>
        )}
        {real && tab === "upcoming" && upcoming.length === 0 && <p className="rounded-3xl bg-background p-6 text-muted-foreground shadow-soft">{t.upcomingEmpty}</p>}
        {real && tab === "past" && past.length === 0 && <p className="rounded-3xl bg-background p-6 text-muted-foreground shadow-soft">{t.pastEmpty}</p>}
        {tab === "upcoming" &&
          upcoming.map((l) => (
            <Upcoming key={l.id} l={l} lang={lang} t={t} now={now} onRule={() => setRule(true)} onToast={say} plans={plans} onBooking={onBooking} onCancelled={onCancelled} />
          ))}
        {tab === "upcoming" && real && !plans && (
          <Link href={href(lang, "/app/tutors")} className={cn(buttonVariants({ variant: "outline" }), "h-11 justify-self-start")}>
            {t.book}
          </Link>
        )}

        {tab === "past" && past.map((l) => <Past key={l.id} l={l} lang={lang} t={t} now={now} onToast={say} />)}
      </div>

      {rule && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4" onClick={() => setRule(false)}>
          <div className="w-full max-w-sm rounded-3xl bg-background p-6 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold">{t.ruleTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{t.rule}</p>
            <button className={cn(buttonVariants(), "mt-5 w-full")} onClick={() => setRule(false)}>
              {t.ok}
            </button>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-foreground px-4 py-2 text-sm text-background shadow-lg lg:bottom-8">
          {toast}
        </div>
      )}
    </div>
  );
}

function when(startsInMin: number, now: number, lang: Locale, t: T) {
  const start = new Date(now + startsInMin * 60_000);
  if (startsInMin <= 0) return { start, label: t.live, soon: true };
  if (startsInMin < 60) return { start, label: fill(t.startsIn, { min: startsInMin }), soon: startsInMin <= 10 };
  start.setMinutes(0, 0, 0); // demo lessons further away start on the hour
  const day = new Date(now);
  const diffDays = Math.round(
    (new Date(start).setHours(0, 0, 0, 0) - new Date(day).setHours(0, 0, 0, 0)) / 86_400_000,
  );
  const time = fmtDate(start, lang, { hour: "2-digit", minute: "2-digit" });
  const dayLabel =
    diffDays === 0 ? t.today : diffDays === 1 ? t.tomorrow : fmtDate(start, lang, { weekday: "short", day: "numeric", month: "long" });
  return { start, label: `${dayLabel}, ${time}`, soon: false };
}

/** Real lessons: "Идёт сейчас" / "Через 25 мин" / "Завтра, 10:00" — always Kazakhstan time, never rounded. */
function realWhen(startsAt: string, now: number, lang: Locale, t: T) {
  const start = new Date(startsAt);
  const mins = Math.ceil((start.getTime() - now) / 60_000);
  if (mins <= 0) return { start, label: t.live, soon: true };
  if (mins < 60) return { start, label: fill(t.startsIn, { min: mins }), soon: mins <= 10 };
  const label = kzWhen(startsAt, lang, now);
  return { start, label: label[0]!.toUpperCase() + label.slice(1), soon: false };
}

function Upcoming({
  l,
  lang,
  t,
  now,
  onRule,
  onToast,
  plans,
  onBooking,
  onCancelled,
}: {
  l: LessonView;
  lang: Locale;
  t: T;
  now: number | null;
  onRule: () => void;
  onToast: (s: string) => void;
  plans: LessonPlanSummary[] | null;
  onBooking: (b: Booking) => void;
  onCancelled: (b: Booking) => void;
}) {
  const [cancelOpen, setCancelOpen] = useState(false);
  // Demo: the time is counted from when the page was opened, so the first lesson is always «soon».
  const [opened, setOpened] = useState<number | null>(null);
  if (opened === null && now !== null) setOpened(now);
  const w =
    now === null || opened === null
      ? null
      : l.startsAt
        ? // Real lesson: exact time in Kazakhstan time; the room opens 10 minutes before the start.
          realWhen(l.startsAt, now, lang, t)
        : when(Math.max(0, Math.ceil((l.startsInMin ?? 0) - (now - opened) / 60_000)), now, lang, t);
  // Once a real lesson has started it can no longer be cancelled or moved (the outcome is decided by who came).
  const started = Boolean(l.startsAt && now !== null && new Date(l.startsAt).getTime() <= now);
  // A tutor goes straight into the tutor room; a student checks camera and microphone first.
  const enterHref = l.myRole === "tutor" ? href(lang, `/tutor/room/${l.id}`) : href(lang, `/app/room/${l.id}/check`);

  return (
    <article className={cn("rounded-3xl bg-background p-5 shadow-soft", w?.soon && "ring-2 ring-brand/40")}>
      <div className="flex items-start gap-4">
        <Avatar name={l.tutor.name} className="size-12 text-lg" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="font-medium">
              {l.tutor.name}
              {l.startsAt && <span className="font-normal text-muted-foreground"> · {l.myRole === "tutor" ? (lang === "kk" ? "оқушы" : "ученик") : lang === "kk" ? "мұғалім" : "преподаватель"}</span>}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                w?.soon ? "bg-brand-soft text-brand-dark" : "bg-muted text-muted-foreground",
              )}
            >
              <ClockIcon className="size-3" />
              {w?.label ?? "—"} · {l.durationMin} {t.min}
            </span>
          </div>
          <h2 className="mt-1 text-lg font-semibold">{l.topic}</h2>
          {l.goal && <p className="text-sm text-muted-foreground">{l.goal}</p>}
          {plans && l.startsAt && l.myRole === "tutor" && <PlanPicker l={l} lang={lang} plans={plans} onBooking={onBooking} onToast={onToast} />}
        </div>
      </div>
      {l.myRole === "tutor" && l.startsAt && <TutorCall l={l} lang={lang} now={now} live={!!w?.soon} enterHref={enterHref} onToast={onToast} />}
      {l.payment && l.myRole && <LessonPayment l={l} lang={lang} onBooking={onBooking} onToast={onToast} />}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {l.myRole === "tutor" && l.startsAt ? null : w?.soon ? (
          <Link href={enterHref} className={cn(buttonVariants({ size: "lg" }), "h-10 px-5")}>
            <VideoIcon className="size-4" />
            {t.enter}
          </Link>
        ) : (
          <span className="mr-2 text-xs text-muted-foreground">{t.enterHint}</span>
        )}
        {l.myRole === "student" && l.status === "booked" && w && !started && (
          // Moving is free until 12 hours before the start; later the rule explains why only cancelling is left.
          w.start.getTime() - (now ?? 0) >= 12 * 3600_000 ? (
            <Link href={`${href(lang, "/app/tutors/book")}?id=${l.tutor.id}&move=${l.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-10")}>
              {t.reschedule}
            </Link>
          ) : (
            <button className={cn(buttonVariants({ variant: "outline" }), "h-10")} onClick={onRule}>
              {t.reschedule}
            </button>
          )
        )}
        {l.status === "booked" && !started && (
          <button className={cn(buttonVariants({ variant: "ghost" }), "h-10 text-muted-foreground")} onClick={() => setCancelOpen(true)}>
            {t.cancel}
          </button>
        )}
        <button
          className={cn(buttonVariants({ variant: "ghost" }), "ml-auto h-10")}
          onClick={() =>
            w
              ? downloadIcs(`UiLearn: ${l.topic} — ${l.tutor.name}`, w.start, l.durationMin, location.origin + href(lang, "/app/lessons"))
              : onToast(t.demoAction)
          }
        >
          <CalendarPlusIcon className="size-4" />
          {t.calendar}
        </button>
      </div>
      <CancelDialog
        l={l}
        lang={lang}
        t={t}
        open={cancelOpen}
        onOpenChange={setCancelOpen}
        onCancelled={(b) => {
          onCancelled(b);
          onToast(t.cancelled);
        }}
      />
    </article>
  );
}

const CALL = {
  ru: {
    title: "Видеозвонок с учеником",
    enter: "Войти в видеозвонок",
    opens: "Комната откроется в {time} — за 10 минут до начала.",
    student: "Ссылка для ученика",
    studentHint: "Ученик входит по ней после проверки камеры. Работает только в его аккаунте UiLearn.",
    copy: "Скопировать",
    copied: "Ссылка для ученика скопирована",
  },
  kk: {
    title: "Оқушымен бейнеқоңырау",
    enter: "Бейнеқоңырауға кіру",
    opens: "Бөлме {time}-да ашылады — басталуға 10 минут қалғанда.",
    student: "Оқушыға арналған сілтеме",
    studentHint: "Оқушы камераны тексергеннен кейін осы арқылы кіреді. Тек оның UiLearn аккаунтында ашылады.",
    copy: "Көшіру",
    copied: "Оқушының сілтемесі көшірілді",
  },
};

/** Tutor: this lesson's own call — my way in, and the student's link to send in a reminder. */
function TutorCall({ l, lang, now, live, enterHref, onToast }: { l: LessonView; lang: Locale; now: number | null; live: boolean; enterHref: string; onToast: (s: string) => void }) {
  const t = CALL[lang];
  const [copied, setCopied] = useState(false);
  const opensAt = new Date(new Date(l.startsAt!).getTime() - 10 * 60_000);
  const studentLink = now === null ? "" : `${location.origin}${href(lang, `/app/room/${l.id}/check`)}`;
  return (
    <div className={cn("mt-4 rounded-2xl p-4 text-sm", live ? "bg-brand-soft" : "bg-page")}>
      <p className="flex items-center gap-2 font-medium">
        <VideoIcon className="size-4 text-brand" />
        {t.title}
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        {live ? (
          <Link href={enterHref} className={cn(buttonVariants({ size: "lg" }), "h-11 px-5")}>
            <VideoIcon className="size-4" />
            {t.enter}
          </Link>
        ) : (
          <span className="text-muted-foreground">{fill(t.opens, { time: kzTime(opensAt, lang) })}</span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/60 pt-3">
        <span className="font-medium">{t.student}</span>
        <code className="max-w-full min-w-0 flex-1 truncate rounded-lg bg-background px-2 py-1 text-xs text-muted-foreground">{studentLink.replace(/^https?:\/\//, "")}</code>
        <button
          className={cn(buttonVariants({ variant: "outline" }), "h-9")}
          onClick={() =>
            navigator.clipboard?.writeText(studentLink).then(
              () => {
                setCopied(true);
                onToast(t.copied);
              },
              () => undefined,
            )
          }
        >
          {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
          {t.copy}
        </button>
        <p className="w-full text-xs text-muted-foreground">{t.studentHint}</p>
      </div>
    </div>
  );
}

const PAY = {
  ru: {
    price: "Цена урока",
    noPrice: "цену назовёт преподаватель",
    payTo: "Оплата напрямую преподавателю",
    transfer: "Перевод Kaspi на номер",
    payLink: "Оплатить через Kaspi Pay",
    copy: "Скопировать",
    copied: "Номер скопирован",
    iPaid: "Я оплатил(а)",
    paidMark: "Вы отметили оплату",
    received: "Оплату получил(а)",
    receivedMark: "Преподаватель подтвердил оплату",
    studentPaid: "Ученик отметил: оплатил",
    studentNotYet: "Ученик ещё не отметил оплату",
    youConfirmed: "Вы подтвердили получение",
    note: "Это отметка для вас и преподавателя. UiLearn не принимает оплату за уроки. Сохраните чек Kaspi.",
  },
  kk: {
    price: "Сабақ бағасы",
    noPrice: "бағаны оқытушы айтады",
    payTo: "Оқытушыға тікелей төлем",
    transfer: "Kaspi аударымы, нөмір",
    payLink: "Kaspi Pay арқылы төлеу",
    copy: "Көшіру",
    copied: "Нөмір көшірілді",
    iPaid: "Төледім",
    paidMark: "Сіз төлемді белгіледіңіз",
    received: "Төлемді алдым",
    receivedMark: "Оқытушы төлемді растады",
    studentPaid: "Оқушы белгіледі: төледі",
    studentNotYet: "Оқушы төлемді әлі белгілеген жоқ",
    youConfirmed: "Сіз алғаныңызды растадыңыз",
    note: "Бұл — сіз бен оқытушыға арналған белгі. UiLearn сабақ үшін төлем қабылдамайды. Kaspi түбіртегін сақтаңыз.",
  },
};
const fmtPhone = (e164: string) => e164.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 $1 $2 $3 $4");

/** Real lesson: the price and how to pay the tutor directly; "I paid" (student) and "Received" (tutor) marks. */
function LessonPayment({
  l,
  lang,
  onBooking,
  onToast,
}: {
  l: LessonView;
  lang: Locale;
  onBooking: (b: Booking) => void;
  onToast: (s: string) => void;
}) {
  const t = PAY[lang];
  const [pay, setPay] = useState(l.payment!);
  const [busy, setBusy] = useState(false);
  const student = l.myRole === "student";

  async function mark(kind: "sent" | "received") {
    setBusy(true);
    try {
      const b = await api<Booking>(`/bookings/${l.id}/payment/${kind}`, { body: {} });
      setPay(b.payment);
      onBooking(b);
    } catch (err) {
      onToast(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-4 rounded-2xl bg-page p-4 text-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">{student ? t.payTo : t.price}</span>
        <span className="text-base font-semibold">{pay.priceKzt != null ? `${pay.priceKzt.toLocaleString("ru-RU")} ₸` : <span className="text-sm font-normal text-muted-foreground">{t.noPrice}</span>}</span>
      </div>
      {student && (pay.kaspiPhone || pay.kaspiPayUrl) && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {pay.kaspiPhone && (
            <>
              <span className="text-muted-foreground">{t.transfer}</span>
              <b className="font-semibold tabular-nums">{fmtPhone(pay.kaspiPhone)}</b>
              <button
                className={cn(buttonVariants({ variant: "ghost" }), "h-8 px-2")}
                onClick={() => navigator.clipboard?.writeText(pay.kaspiPhone!).then(() => onToast(t.copied), () => undefined)}
              >
                {t.copy}
              </button>
            </>
          )}
          {pay.kaspiPayUrl && (
            <a href={pay.kaspiPayUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ variant: "outline" }), "h-9")}>
              {t.payLink}
            </a>
          )}
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {student ? (
          pay.studentPaidAt ? (
            <span className="rounded-full bg-mint-soft px-3 py-1 text-xs font-medium text-success">✓ {t.paidMark}</span>
          ) : (
            <button className={cn(buttonVariants(), "h-9")} disabled={busy} onClick={() => mark("sent")}>
              {t.iPaid}
            </button>
          )
        ) : (
          <>
            <span className={cn("rounded-full px-3 py-1 text-xs font-medium", pay.studentPaidAt ? "bg-sun-soft" : "bg-muted text-muted-foreground")}>
              {pay.studentPaidAt ? t.studentPaid : t.studentNotYet}
            </span>
            {pay.tutorReceivedAt ? (
              <span className="rounded-full bg-mint-soft px-3 py-1 text-xs font-medium text-success">✓ {t.youConfirmed}</span>
            ) : (
              <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} disabled={busy} onClick={() => mark("received")}>
                {t.received}
              </button>
            )}
          </>
        )}
        {student && pay.tutorReceivedAt && <span className="rounded-full bg-mint-soft px-3 py-1 text-xs font-medium text-success">✓ {t.receivedMark}</span>}
      </div>
      {student && <p className="mt-2 text-xs text-muted-foreground">{t.note}</p>}
    </div>
  );
}

/** Tutor: which of my plans this lesson uses. Saved at once. */
function PlanPicker({
  l,
  lang,
  plans,
  onBooking,
  onToast,
}: {
  l: LessonView;
  lang: Locale;
  plans: LessonPlanSummary[];
  onBooking: (b: Booking) => void;
  onToast: (s: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  const label = lang === "kk" ? "Сабақ жоспары" : "План урока";
  async function pick(planId: string) {
    setBusy(true);
    try {
      onBooking(await api<Booking>(`/bookings/${l.id}/plan`, { method: "PUT", body: { planId: planId || null } }));
      onToast(lang === "kk" ? "Жоспар сақталды" : "План прикреплён");
    } catch (err) {
      onToast(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
      <FileTextIcon className="size-4 text-muted-foreground" />
      {plans.length ? (
        <select
          aria-label={label}
          disabled={busy}
          value={l.plan?.id ?? ""}
          onChange={(e) => pick(e.target.value)}
          className="h-9 max-w-full rounded-full border border-input bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/40"
        >
          <option value="">{lang === "kk" ? "— жоспар таңдалмаған —" : "— план не выбран —"}</option>
          {plans.map((p) => (
            <option key={p.id} value={p.id}>
              {p.title}
            </option>
          ))}
        </select>
      ) : (
        <span className="text-muted-foreground">{lang === "kk" ? "Әзірге жоспар жоқ." : "Планов пока нет."}</span>
      )}
      <Link href={`${href(lang, "/app/lessons/plans/edit")}?${l.plan ? `id=${l.plan.id}` : "from=sample"}`} className="inline-flex min-h-11 items-center font-medium text-brand hover:underline">
        {l.plan ? (lang === "kk" ? "Өңдеу" : "Изменить") : lang === "kk" ? "Жоспар құру" : "Создать план"}
      </Link>
    </div>
  );
}

function Past({
  l,
  lang,
  t,
  now,
  onToast,
}: {
  l: LessonView;
  lang: Locale;
  t: T;
  now: number | null;
  onToast: (s: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ratings = useRatings();
  const stars = ratings[l.id] ?? l.rating;
  const date = now === null || l.daysAgo === null ? "—" : fmtDate(new Date(now - l.daysAgo * 86_400_000), lang, { day: "numeric", month: "long" });

  return (
    <article className="rounded-3xl bg-background p-5 shadow-soft">
      <div className="flex items-start gap-4">
        <Avatar name={l.tutor.name} className="size-12 text-lg" />
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {l.startsAt ? kzWhen(l.startsAt, lang) : date} · {l.tutor.name}
            {l.status && (
              <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", l.status === "completed" ? "bg-mint-soft text-success" : "bg-muted")}>
                {t.statuses[l.status]}
                {l.lateCancel ? ` · ${t.late}` : ""}
              </span>
            )}
          </p>
          <h2 className="mt-0.5 text-lg font-semibold">{l.topic}</h2>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {stars ? (
              <span className="flex items-center gap-0.5" aria-label={`${stars}/5`}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className={cn("size-4", i <= stars ? "fill-sun text-sun" : "text-muted-foreground/30")} />
                ))}
                {l.myRole === "student" && l.canRate && (
                  <Link href={href(lang, `/app/lessons/${l.id}/rate`)} className="ml-2 text-xs font-medium text-brand hover:underline">
                    {t.rateEdit}
                  </Link>
                )}
              </span>
            ) : l.myRole === "student" && l.canRate ? (
              <Link href={href(lang, `/app/lessons/${l.id}/rate`)} className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
                <StarIcon className="size-4" />
                {t.rateNow}
              </Link>
            ) : l.myRole === "tutor" && l.status === "completed" ? (
              <span className="text-xs text-muted-foreground">{t.notRated}</span>
            ) : null}
            {l.myRole === "student" && l.status === "completed" && (
              <Link href={`${href(lang, "/app/lessons/practice")}?id=${l.id}`} className="text-sm font-medium text-brand hover:underline">
                {t.practice}
                {l.quiz ? ` · ${l.quiz.bestScore}/${l.quiz.total}` : ""}
              </Link>
            )}
            {l.myRole === "tutor" && l.quiz && (
              <span className="text-xs text-muted-foreground">{fill(t.quizScore, { score: l.quiz.bestScore, total: l.quiz.total })}</span>
            )}
            {l.myRole === "tutor" && l.status === "completed" && (
              <Link href={href(lang, `/tutor/lessons/${l.id}/after`)} className="text-sm font-medium text-brand hover:underline">
                {t.summary}
              </Link>
            )}
            {l.myRole && (
              <Link href={`${href(lang, "/app/lessons/notes")}?id=${l.id}`} className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline">
                <NotebookTextIcon className="size-4" />
                {lang === "kk" ? "Конспект" : "Конспект урока"}
              </Link>
            )}
            <button
              onClick={() => setOpen((o) => !o)}
              className={cn("inline-flex items-center gap-1 text-sm font-medium text-brand", !l.myRole && "ml-auto")}
              aria-expanded={open}
            >
              {open ? t.hide : t.details}
              <ChevronDownIcon className={cn("size-4 transition", open && "rotate-180")} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="mt-4 grid gap-4 border-t pt-4 text-sm sm:grid-cols-2">
          {l.note && (
            <section>
              <h3 className="font-semibold">{t.note}</h3>
              <p className="mt-1 text-muted-foreground">{l.note}</p>
            </section>
          )}
          {l.homework && (
            <section>
              <h3 className="font-semibold">{t.homework}</h3>
              <p className="mt-1 text-muted-foreground">{l.homework}</p>
              <Link href={href(lang, "/app/course")} className="mt-1 inline-block font-medium text-brand">
                {t.openHomework} →
              </Link>
            </section>
          )}
          {l.mistakes.length > 0 && (
            <section className="sm:col-span-2">
              <h3 className="font-semibold">{t.mistakes}</h3>
              <ul className="mt-2 grid gap-2">
                {l.mistakes.map((m) => (
                  <li key={m.wrong} className="flex flex-wrap items-center gap-2 rounded-xl bg-muted/60 px-3 py-2">
                    <s className="text-destructive/80">{m.wrong}</s>
                    <span className="text-muted-foreground">→</span>
                    <b className="font-medium text-mint">{m.right}</b>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {l.payment && l.myRole && (
            <div className="sm:col-span-2">
              <LessonPayment l={l} lang={lang} onBooking={() => undefined} onToast={onToast} />
            </div>
          )}
          {/* Real lesson: a recording may exist even if someone said "no" later (it covers the part before). */}
          {l.myRole && (
            <div className="sm:col-span-2">
              <LessonRecordings
                bookingId={l.id}
                lang={lang}
                empty={
                  <span className="text-xs text-muted-foreground">
                    {t.recording}: {t.noRecording}
                  </span>
                }
              />
            </div>
          )}
          <section className="flex flex-wrap items-center gap-2 sm:col-span-2">
            {l.myRole ? null : l.recording ? (
              <button className={cn(buttonVariants({ variant: "outline" }), "h-9")} onClick={() => onToast(t.demoAction)}>
                <PlayCircleIcon className="size-4" />
                {t.recording}: {t.watch}
              </button>
            ) : (
              <span className="text-xs text-muted-foreground">
                {t.recording}: {t.noRecording}
              </span>
            )}
            {l.myRole === "student" && (
              <Link href={href(lang, "/app/tutors")} className="ml-auto text-sm text-muted-foreground hover:text-foreground">
                {t.changeTutor}
              </Link>
            )}
          </section>
          {l.startsAt && <LessonComplaints bookingId={l.id} lang={lang} t={t.complaint} onToast={onToast} />}
        </div>
      )}
    </article>
  );
}


/** Real cancel (POST /bookings/{id}/cancel). Less than 12 hours before → the API marks it late. */
function CancelDialog({
  l,
  lang,
  t,
  open,
  onOpenChange,
  onCancelled,
}: {
  l: LessonView;
  lang: Locale;
  t: T;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onCancelled: (b: Booking) => void;
}) {
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [late] = useState(() => (l.startsAt ? new Date(l.startsAt).getTime() - Date.now() < 12 * 3_600_000 : false));

  async function cancel() {
    setBusy(true);
    setError(null);
    try {
      const b = await api<Booking>(`/bookings/${l.id}/cancel`, { body: reason.trim() ? { reason: reason.trim() } : {} });
      onOpenChange(false);
      onCancelled(b);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle>{t.cancelTitle}</DialogTitle>
        <DialogDescription>{late ? t.cancelLate : t.rule}</DialogDescription>
        <label className="grid gap-1 text-sm font-medium">
          {t.cancelReason}
          <textarea rows={2} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} className="rounded-xl border bg-background p-3 text-base font-normal" />
        </label>
        <FormError message={error} />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button className={cn(buttonVariants({ variant: "outline" }), "h-10")} onClick={() => onOpenChange(false)} disabled={busy}>
            {t.cancelKeep}
          </button>
          <button className={cn(buttonVariants({ variant: "destructive" }), "h-10")} onClick={cancel} disabled={busy}>
            {busy ? "…" : t.cancelConfirm}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
