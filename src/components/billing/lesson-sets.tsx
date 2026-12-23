"use client";

import { useState } from "react";
import { CheckIcon, ClockIcon, CopyIcon, ExternalLinkIcon, Loader2Icon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type StudentPlan } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/components/app/session";
import { QrCode } from "@/components/settings/telegram-qr";
import { cn } from "@/lib/utils";

type Text = Dictionary["billing"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
const tenge = (n: number) => `${n.toLocaleString("ru-RU")} ₸`;
const longDate = (iso: string, lang: Locale) => kzDay(iso, lang, { day: "numeric", month: "long", year: "numeric" });

/**
 * Sets of lessons with Асель: what is left, picking a set, paying by the school's Kaspi link (a button on a phone, a
 * QR code on a computer) with a personal code, «Я оплатил». An admin who sees the money opens the lessons.
 */
export function LessonSets({ plan, onPlan, lang, t }: { plan: StudentPlan; onPlan: (p: StudentPlan) => void; lang: Locale; t: Text }) {
  const { me } = useSession();
  const [busy, setBusy] = useState<number | "paid" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const tone = plan.status === "active" || plan.status === "trial" ? "bg-mint-soft text-success" : plan.status === "expiring" ? "bg-sun-soft" : "bg-muted text-muted-foreground";
  const order = plan.order;
  const has = plan.status === "active" || plan.status === "expiring";

  async function send(what: number | "paid") {
    setBusy(what);
    setError(null);
    try {
      onPlan(await api<StudentPlan>(what === "paid" ? "/me/plan/order/paid" : "/me/plan/order", { method: "POST", ...(what === "paid" ? {} : { body: { lessons: what } }) }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{t.setsTitle}</h2>
        <span className={cn("rounded-full px-3 py-1 text-sm font-medium", tone)}>{t.setsStatus[plan.status]}</span>
      </div>
      {has ? (
        <div className="mt-3">
          <p className="text-2xl font-semibold">{fill(t.setsLeft, { n: plan.lessonsLeft })}</p>
          <p className="mt-1 text-muted-foreground">
            {fill(t.setsUntil, { date: longDate(plan.endsAt, lang) })} · {fill(t.setsPasses, { n: plan.clubPassesLeft })}
          </p>
        </div>
      ) : (
        <p className="mt-3">{plan.status === "trial" ? fill(t.setsTrial, { date: longDate(plan.endsAt, lang) }) : t.setsPaused}</p>
      )}

      {order?.status === "claimed" ? (
        <div role="status" className="mt-5 flex items-start gap-3 rounded-2xl bg-sun-soft p-4">
          <ClockIcon className="mt-0.5 size-5 shrink-0" />
          <div>
            <p className="font-semibold">{t.setsChecking}</p>
            <p className="mt-1 text-sm"><WithCode text={fill(t.setsCheckingText, { n: order.lessons, price: tenge(order.amountKzt), code: order.code })} code={order.code} /></p>
          </div>
        </div>
      ) : (
        <>
          <h3 className="mt-6 font-semibold">{has ? t.setsMore : t.setsPick}</h3>
          <div role="radiogroup" aria-label={t.setsPick} className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {plan.sets.map((s) => {
              const on = order?.lessons === s.lessons;
              return (
                <button
                  key={s.lessons}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  disabled={busy !== null || me.impersonated}
                  onClick={() => (on && order?.status === "new" ? undefined : void send(s.lessons))}
                  className={cn("rounded-2xl border-2 p-3 text-left transition disabled:opacity-60 sm:p-4", on ? "border-brand bg-brand-soft" : "border-border hover:border-brand/50")}
                >
                  <span className="flex items-center justify-between gap-1 text-sm font-medium">
                    {fill(t.setsLessons[s.lessons === 3 ? "few" : "many"], { n: s.lessons })}
                    {busy === s.lessons ? <Loader2Icon className="size-4 animate-spin" /> : on && <CheckIcon className="size-4 text-brand" />}
                  </span>
                  <span className="mt-1 block text-xl font-semibold whitespace-nowrap">{tenge(s.priceKzt)}</span>
                  <span className="mt-1 block text-xs text-muted-foreground">{fill(t.setsPerLesson, { price: tenge(Math.round(s.priceKzt / s.lessons)) })}</span>
                  <span className="block text-xs text-muted-foreground">{fill(t.setsPassesIn, { n: s.clubPasses })}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{fill(t.setsRules, { days: plan.validDays })}</p>
        </>
      )}

      {order && order.status !== "claimed" && plan.payUrl && (
        <div className="mt-5 rounded-2xl border p-4 sm:p-5">
          {order.status === "rejected" && (
            <p role="alert" className="mb-4 rounded-xl bg-destructive/10 p-3 text-sm">
              <WithCode text={fill(t.setsNotFound, { price: tenge(order.amountKzt), code: order.code })} code={order.code} />
            </p>
          )}
          <h3 className="font-semibold">{t.setsPay}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{t.setsPayHint}</p>
          <div className="mt-4 grid gap-5 md:grid-cols-[1fr_auto]">
            <div className="grid content-start gap-3">
              <CopyRow label={t.setsAmount} shown={tenge(order.amountKzt)} value={String(order.amountKzt)} t={t} />
              <CopyRow label={t.setsCode} shown={order.code} value={order.code} t={t} />
              <a href={plan.payUrl} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants(), "h-12 text-base md:hidden")}>
                {t.setsPayButton} <ExternalLinkIcon className="size-4" />
              </a>
            </div>
            <div className="hidden w-48 text-center md:block">
              <QrCode url={plan.payUrl} label={t.setsQr} />
              <p className="mt-2 text-xs text-muted-foreground">{t.setsQr}</p>
              <a href={plan.payUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-medium text-brand hover:underline">
                {t.setsQrLink}
              </a>
            </div>
          </div>
          <div className="mt-5 border-t pt-4">
            <Button variant="outline" className="h-12 w-full text-base md:w-auto md:px-6" disabled={busy !== null || me.impersonated} onClick={() => void send("paid")}>
              {busy === "paid" ? <Loader2Icon className="size-4 animate-spin" /> : <CheckIcon className="size-4" />}
              {t.setsPaid}
            </Button>
            <p className="mt-2 text-sm text-muted-foreground">{t.setsPaidHint}</p>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </section>
  );
}

/** Keeps the code in one piece at the end of a line. */
function WithCode({ text, code }: { text: string; code: string }) {
  const [before, after] = text.split(code);
  return (
    <>
      {before}
      <span className="font-semibold whitespace-nowrap">{code}</span>
      {after}
    </>
  );
}

function CopyRow({ label, shown, value, t }: { label: string; shown: string; value: string; t: Text }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl bg-muted px-4 py-2.5">
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold">{shown}</p>
      </div>
      <Button
        variant="outline"
        className="h-10 shrink-0 bg-background"
        aria-label={`${t.setsCopy}: ${label}`}
        onClick={() =>
          void navigator.clipboard?.writeText(value).then(
            () => {
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            },
            () => undefined,
          )
        }
      >
        {copied ? <CheckIcon className="size-4 text-success" /> : <CopyIcon className="size-4" />}
        <span aria-live="polite">{copied ? t.setsCopied : t.setsCopy}</span>
      </Button>
    </div>
  );
}
