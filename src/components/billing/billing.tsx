"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckIcon, Loader2Icon, XIcon, ZapIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Booking, type MyTutorProfile, type StudentPlan } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay, kzWhen } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { isLearner, isTutor, useOptionalSession, useSession } from "@/components/app/session";
import { cn } from "@/lib/utils";
import { LessonSets } from "./lesson-sets";

type Text = Dictionary["billing"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
/** Whole tenge with spaces: 14 673 ₸. */
export const tenge = (n: number) => `${n.toLocaleString("ru-RU")} ₸`;
const longDate = (iso: string, lang: Locale) => kzDay(iso, lang, { day: "numeric", month: "long", year: "numeric" });
const daysLeft = (iso: string) => Math.max(0, Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000));

function useLoad<T>(load: () => Promise<T>, lang: Locale) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const run = useCallback(async () => {
    setError(null);
    try {
      setData(await load());
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [load, lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void run();
  }, [run]);
  return { data, error, run, setData };
}

function State({ error, retry, onRetry }: { error: string | null; retry: string; onRetry: () => void }) {
  if (!error)
    return (
      <div role="status" className="grid place-items-center py-16 text-muted-foreground">
        <Loader2Icon className="size-6 animate-spin" />
      </div>
    );
  return (
    <div role="alert" className="rounded-3xl bg-background p-6 text-center shadow-soft">
      <p className="text-destructive">{error}</p>
      <Button variant="outline" className="mt-4" onClick={onRetry}>
        {retry}
      </Button>
    </div>
  );
}

/** /app/billing: the tutor's UiLearn subscription, or for a student the sets of lessons with Асель (prices only until they are on sale) + lesson payment marks. */
export function Billing({ lang, t }: { lang: Locale; t: Text }) {
  const { me } = useSession();
  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{isTutor(me) ? t.tutorTitle : t.title}</h1>
      {isTutor(me) ? <TutorBilling lang={lang} t={t} /> : <StudentBilling lang={lang} t={t} />}
    </div>
  );
}

const loadProfile = () => api<MyTutorProfile>("/me/tutor-profile");

function TutorBilling({ lang, t }: { lang: Locale; t: Text }) {
  const r = useLoad(loadProfile, lang);
  if (!r.data) return <State error={r.error} retry={t.retry} onRetry={r.run} />;
  const sub = r.data.subscription;
  const tone = sub.status === "active" ? "bg-mint-soft text-success" : sub.status === "expiring" ? "bg-sun-soft" : "bg-destructive/10 text-destructive";
  return (
    <>
      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <p className="text-3xl font-semibold">{fill(t.price, { price: tenge(sub.priceKzt) })}</p>
        <p className={cn("mt-3 inline-block rounded-full px-3 py-1 text-sm font-medium", tone)}>{t.status[sub.status]}</p>
        {sub.paidUntil && (
          <p className="mt-3 text-muted-foreground">
            {fill(t.paidUntil, { date: longDate(sub.paidUntil, lang) })}
            {(sub.status === "active" || sub.status === "expiring") && ` · ${fill(t.daysLeft, { n: daysLeft(sub.paidUntil) })}`}
          </p>
        )}
      </section>
      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="font-semibold">{t.howTitle}</h2>
        <p className="mt-2 text-muted-foreground">{t.how}</p>
        {(sub.status === "none" || sub.status === "expired") && <UrgentPay lang={lang} t={t} />}
        <p className="mt-4 text-sm text-muted-foreground">{t.refund}</p>
        <p className="mt-2 text-sm text-muted-foreground">{t.historySoon}</p>
      </section>
    </>
  );
}

/** «Срочно»: the admins get an email to send the payment details now (once an hour, the server keeps it so). */
function UrgentPay({ lang, t }: { lang: Locale; t: Text }) {
  const [state, setState] = useState<"idle" | "busy" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  async function send() {
    setState("busy");
    try {
      await api<{ sent: boolean }>("/me/subscription-urgent", { method: "POST" });
      setState("sent");
    } catch (err) {
      setError(errorText(err, lang));
      setState("error");
    }
  }
  return (
    <div className="mt-4 rounded-2xl bg-sun-soft p-4">
      {state === "sent" ? (
        <p className="flex items-start gap-2 text-sm font-medium">
          <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />
          {t.urgentSent}
        </p>
      ) : (
        <>
          <p className="text-sm">{t.urgentHint}</p>
          <Button className="mt-3 h-11 px-5" disabled={state === "busy"} onClick={send}>
            {state === "busy" ? <Loader2Icon className="size-4 animate-spin" /> : <ZapIcon className="size-4" />}
            {t.urgent}
          </Button>
          {state === "error" && <p className="mt-2 text-sm text-destructive">{error}</p>}
        </>
      )}
    </div>
  );
}

const loadBookings = async () => {
  const [u, p] = await Promise.all([api<{ items: Booking[] }>("/bookings?when=upcoming"), api<{ items: Booking[] }>("/bookings?when=past")]);
  return [...u.items, ...p.items].filter((b) => b.myRole === "student");
};

const loadPlan = () => api<StudentPlan>("/me/plan");

function StudentBilling({ lang, t }: { lang: Locale; t: Text }) {
  const { me } = useSession();
  const r = useLoad(loadBookings, lang);
  const e = me.entitlements;
  const lim = e.limits;
  const n = (v: number | null | undefined) => (v == null ? t.unlimited : v);
  const plan = useLoad(loadPlan, lang);
  const offered = plan.data?.enabled;
  const { run: reloadPlan } = plan;
  // Back from the Kaspi app, or later the same day: the payment may be confirmed by now.
  useEffect(() => {
    const again = () => document.visibilityState === "visible" && void reloadPlan();
    document.addEventListener("visibilitychange", again);
    return () => document.removeEventListener("visibilitychange", again);
  }, [reloadPlan]);
  return (
    <>
      {plan.data?.enabled && <LessonSets plan={plan.data} onPlan={plan.setData} lang={lang} t={t} />}
      {plan.data && !offered && (
        // Not on sale yet: the prices, without buttons.
        <section className="rounded-3xl bg-background p-6 shadow-soft">
          <h2 className="text-lg font-semibold">{t.studentTitle}</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {plan.data.sets.map((x) => (
              <li key={x.lessons} className="rounded-2xl bg-page p-4 text-center">
                <p className="text-sm text-muted-foreground">{fill(x.lessons < 5 ? t.setsLessons.few : t.setsLessons.many, { n: x.lessons })}</p>
                <p className="mt-1 font-semibold tabular-nums">{tenge(x.priceKzt)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{t.studentSoon}</p>
        </section>
      )}
      <section className="rounded-3xl bg-mint-soft/60 p-6">
        <p>{offered ? t.setsTutor : t.studentText}</p>
      </section>
      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="font-semibold">{t.plan}</h2>
        <p className="mt-2">{e.periodEnd && e.status === "trialing" ? fill(t.trial, { date: longDate(e.periodEnd, lang) }) : e.periodEnd && e.status === "active" ? fill(t.paidUntil, { date: longDate(e.periodEnd, lang) }) : t.freePlan}</p>
        <p className="mt-1 text-sm text-muted-foreground">{fill(offered ? t.setsLimits : t.limits, { chat: n(lim.aiChatSessionsPerDay), games: n(lim.gamesPerDay), stories: n(lim.storiesPerDay) })}</p>
      </section>
      <section className="rounded-3xl bg-background p-6 shadow-soft">
        <h2 className="font-semibold">{t.lessonsTitle}</h2>
        {!r.data ? (
          <State error={r.error} retry={t.retry} onRetry={r.run} />
        ) : r.data.length === 0 ? (
          <p className="mt-2 text-muted-foreground">{t.lessonsEmpty}</p>
        ) : (
          <ul className="mt-3 divide-y">
            {r.data.map((b) => (
              <li key={b.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span>
                  <b>{kzWhen(b.startsAt, lang)}</b> · {b.counterpart.displayName}
                  {b.payment.priceKzt != null && <span className="text-muted-foreground"> · {tenge(b.payment.priceKzt)}</span>}
                </span>
                <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs", b.payment.tutorReceivedAt ? "bg-mint-soft text-success" : b.payment.studentPaidAt ? "bg-sun-soft" : "bg-muted text-muted-foreground")}>
                  {b.payment.tutorReceivedAt && <CheckIcon className="size-3.5" />}
                  {b.payment.tutorReceivedAt ? t.confirmed : b.payment.studentPaidAt ? t.paid : t.notPaid}
                </span>
              </li>
            ))}
          </ul>
        )}
        <Link href={href(lang, "/app/lessons")} className={cn(buttonVariants({ variant: "outline" }), "mt-4 h-10")}>
          {t.open}
        </Link>
      </section>
    </>
  );
}

const HIDE_KEY = "uilearn_plan_banner";
const about = (p: StudentPlan) => [p.status, p.lessonsLeft, p.endsAt, p.order?.status].join("|");
function isHidden(p: StudentPlan): boolean {
  try {
    const h = JSON.parse(localStorage.getItem(HIDE_KEY) ?? "null") as { about: string; until: number } | null;
    return !!h && h.about === about(p) && h.until > Date.now();
  } catch {
    return false;
  }
}

/** Students, while the sets are offered: a quiet line when lessons with Асель are paused or about to be.
 * Closing it hides it for a week, or until something changes. */
export function PlanBanner({ lang, t }: { lang: Locale; t: Text }) {
  const s = useOptionalSession();
  const learner = !!s && isLearner(s.me);
  const pathname = usePathname();
  const [plan, setPlan] = useState<StudentPlan | null>(null);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (!learner) return;
    loadPlan()
      .then((p) => {
        setClosed(isHidden(p));
        setPlan(p);
      })
      .catch(() => undefined);
  }, [learner]);
  if (closed || !plan?.enabled || (plan.status !== "paused" && plan.status !== "expiring") || pathname.endsWith("/app/billing")) return null;
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sun-soft p-4 text-sm">
      <p>{plan.order?.status === "claimed" ? t.setsChecking : plan.status === "paused" ? t.setsPaused : `${t.setsTitle}: ${fill(t.setsLeft, { n: plan.lessonsLeft }).toLowerCase()}, ${fill(t.setsUntil, { date: longDate(plan.endsAt, lang) }).toLowerCase()}`}</p>
      <div className="flex items-center gap-1">
      <Link href={href(lang, "/app/billing")} className={cn(buttonVariants({ variant: "outline" }), "h-9 bg-background")}>
        {t.bannerCta}
      </Link>
      <button
        type="button"
        aria-label={t.setsHide}
        className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-background"
        onClick={() => {
          setClosed(true);
          try {
            localStorage.setItem(HIDE_KEY, JSON.stringify({ about: about(plan), until: Date.now() + 7 * 86_400_000 }));
          } catch {}
        }}
      >
        <XIcon className="size-4" />
      </button>
      </div>
    </div>
  );
}

/** Tutors: reminder in the cabinet 7 days before the subscription ends, and after it has ended. */
export function SubscriptionBanner({ lang, t }: { lang: Locale; t: Text }) {
  const s = useOptionalSession();
  const tutor = !!s && isTutor(s.me);
  const [sub, setSub] = useState<MyTutorProfile["subscription"] | null>(null);
  useEffect(() => {
    if (!tutor) return;
    loadProfile()
      .then((p) => setSub(p.subscription))
      .catch(() => undefined);
  }, [tutor]);
  if (!sub) return null;
  const soon = sub.paidUntil && (sub.status === "active" || sub.status === "expiring") && daysLeft(sub.paidUntil) <= 7;
  const ended = sub.status === "expired" || sub.status === "none";
  if (!soon && !ended) return null;
  return (
    <div className={cn("mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-sm", ended ? "bg-destructive/10" : "bg-sun-soft")}>
      <p>{ended ? t.bannerExpired : fill(t.banner, { date: longDate(sub.paidUntil!, lang) })}</p>
      <Link href={href(lang, "/app/billing")} className={cn(buttonVariants({ variant: "outline" }), "h-9 bg-background")}>
        {t.bannerCta}
      </Link>
    </div>
  );
}
