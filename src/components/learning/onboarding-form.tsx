"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type NextStep, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button, buttonVariants } from "@/components/ui/button";
import { FormError } from "@/components/auth/fields";
import { useSession } from "@/components/app/session";
import { cn } from "@/lib/utils";

type Text = Dictionary["onboarding"];
type Goal = Schemas["Goal"];
type Obstacle = Schemas["Obstacle"];
type Minutes = Schemas["MinutesPerDay"];
type Interest = Schemas["Interest"];
/** The API defaults `startFrom` to "test", so it may be left out. */
type Request = Omit<Schemas["OnboardingRequest"], "startFrom"> & { startFrom?: "test" | "beginner" };
type Answers = { goals: Goal[]; interests: Interest[]; interestsOther: string; minutesPerDay: Minutes | null; reminderTime: string; pastObstacles: Obstacle[] };

const GOALS: Goal[] = ["career", "relocation_study", "travel", "conversation"];
const MINUTES: Minutes[] = [10, 20, 30, 60];
const INTERESTS: Interest[] = ["football", "sport", "music", "films", "games", "cooking", "travel", "tech", "business", "fashion", "books", "science"];
const OBSTACLES: Obstacle[] = ["fear_of_speaking", "no_time", "expensive", "unclear_explanations", "boring"];

/** Where `next.kind` sends the student after the questionnaire. */
export function nextPath(next: NextStep, lang: Locale) {
  return next.kind === "test" ? href(lang, "/app/test") : href(lang, "/app");
}

/** Rounds "19:32" to the API's 5-minute steps ("19:30"); empty → null. */
function toReminder(v: string): string | null {
  if (!/^\d{2}:\d{2}$/.test(v)) return null;
  const [h, m] = v.split(":").map(Number);
  return `${String(h).padStart(2, "0")}:${String(Math.floor(m / 5) * 5).padStart(2, "0")}`;
}

/**
 * Questionnaire after sign-up (vault: 02 Ученик/Анкета после регистрации): 3 steps (goals and interests on the first).
 * In settings it opens with `editing` and saved answers, and goes back to settings.
 */
export function OnboardingForm({ lang, t, editing = false, onSaved }: { lang: Locale; t: Text; editing?: boolean; onSaved?: () => void }) {
  const router = useRouter();
  const { refresh } = useSession();
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({ goals: [], interests: [], interestsOther: "", minutesPerDay: null, reminderTime: "", pastObstacles: [] });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) return;
    api<Schemas["Onboarding"]>("/me/onboarding")
      .then((o) => setA({ goals: o.goals, interests: o.interests, interestsOther: o.interestsOther, minutesPerDay: o.minutesPerDay ?? null, reminderTime: o.reminderTime ?? "", pastObstacles: o.pastObstacles }))
      .catch((err) => setError(errorText(err, lang)));
  }, [editing, lang]);

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function save(body: Request) {
    setBusy(true);
    setError(null);
    try {
      const res = await api<{ next: NextStep }>("/me/onboarding", { method: "PUT", body });
      await refresh();
      if (onSaved) onSaved();
      else router.push(nextPath(res.next, lang));
    } catch (err) {
      setError(errorText(err, lang));
      setBusy(false);
    }
  }

  const answers = (): Request => ({
    goals: a.goals,
    interests: a.interests,
    interestsOther: a.interestsOther.trim(),
    minutesPerDay: a.minutesPerDay,
    reminderTime: toReminder(a.reminderTime),
    pastObstacles: a.pastObstacles,
  });

  const chip = (on: boolean) =>
    cn(
      "flex min-h-12 items-center justify-between gap-2 rounded-2xl border-2 px-4 py-3 text-left text-sm font-medium transition-colors",
      on ? "border-brand bg-brand-soft text-brand-dark" : "border-border bg-background hover:border-brand/40",
    );

  return (
    <div className="mx-auto max-w-xl py-4">
      {!editing && (
        <>
          <p className="text-sm text-muted-foreground">
            {t.step} {step} {t.of} 3
          </p>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(step / 3) * 100}%` }} />
          </div>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight">{t.title}</h1>
        </>
      )}

      {(editing || step === 1) && (
        <fieldset className="mt-6">
          <legend className="text-lg font-semibold">{t.goalsTitle}</legend>
          <p className="text-sm text-muted-foreground">{t.goalsHint}</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {GOALS.map((g) => {
              const on = a.goals.includes(g);
              return (
                <button key={g} type="button" aria-pressed={on} className={chip(on)} onClick={() => setA({ ...a, goals: toggle(a.goals, g) })}>
                  {t.goals[g]}
                  {on && <CheckIcon className="size-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      {(editing || step === 1) && (
        <fieldset className="mt-6">
          <legend className="text-lg font-semibold">{t.interestsTitle}</legend>
          <p className="text-sm text-muted-foreground">{t.interestsHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {INTERESTS.map((i) => {
              const on = a.interests.includes(i);
              return (
                <button key={i} type="button" aria-pressed={on} className={chip(on)} onClick={() => setA({ ...a, interests: toggle(a.interests, i) })}>
                  {t.interests[i]}
                  {on && <CheckIcon className="size-4 shrink-0" />}
                </button>
              );
            })}
          </div>
          <input
            aria-label={t.interestsOther}
            placeholder={t.interestsOther}
            maxLength={100}
            value={a.interestsOther}
            onChange={(e) => setA({ ...a, interestsOther: e.target.value })}
            className="mt-3 h-12 w-full rounded-xl border bg-background px-3 text-base"
          />
        </fieldset>
      )}

      {(editing || step === 2) && (
        <div className="mt-6 space-y-6">
          <fieldset>
            <legend className="text-lg font-semibold">{t.timeTitle}</legend>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {MINUTES.map((m) => {
                const on = a.minutesPerDay === m;
                return (
                  <button key={m} type="button" aria-pressed={on} className={cn(chip(on), "justify-center")} onClick={() => setA({ ...a, minutesPerDay: on ? null : m })}>
                    {t.minutes[String(m) as keyof Text["minutes"]]}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div>
            <label htmlFor="reminder" className="text-lg font-semibold">
              {t.reminderTitle}
            </label>
            <p className="text-sm text-muted-foreground">{t.reminderHint}</p>
            <input
              id="reminder"
              type="time"
              step={300}
              value={a.reminderTime}
              onChange={(e) => setA({ ...a, reminderTime: e.target.value })}
              className="mt-3 h-12 w-40 rounded-xl border bg-background px-3 text-base"
            />
          </div>
        </div>
      )}

      {(editing || step === 3) && (
        <fieldset className="mt-6">
          <legend className="text-lg font-semibold">{t.obstaclesTitle}</legend>
          <p className="text-sm text-muted-foreground">{t.obstaclesHint}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {OBSTACLES.map((o) => {
              const on = a.pastObstacles.includes(o);
              return (
                <button key={o} type="button" aria-pressed={on} className={chip(on)} onClick={() => setA({ ...a, pastObstacles: toggle(a.pastObstacles, o) })}>
                  {t.obstacles[o]}
                  {on && <CheckIcon className="size-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </fieldset>
      )}

      <div className="mt-6">
        <FormError message={error} />
      </div>

      {editing ? (
        <Button size="xl" className="mt-6 w-full sm:w-auto" disabled={busy} onClick={() => save(answers())}>
          {busy ? "…" : t.done}
        </Button>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {step > 1 && (
              <Button variant="outline" size="xl" disabled={busy} onClick={() => setStep(step - 1)}>
                {t.back}
              </Button>
            )}
            {step < 3 ? (
              <Button size="xl" disabled={busy} onClick={() => setStep(step + 1)}>
                {t.next}
              </Button>
            ) : (
              <Button size="xl" disabled={busy} onClick={() => save({ ...answers(), startFrom: "test" })}>
                {busy ? "…" : t.done}
              </Button>
            )}
            <button type="button" className={cn(buttonVariants({ variant: "ghost", size: "xl" }), "ml-auto")} disabled={busy} onClick={() => save({})}>
              {t.skip}
            </button>
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => save({ ...answers(), startFrom: "beginner" })}
            className="mt-8 flex w-full flex-col items-start rounded-2xl border border-dashed px-4 py-3 text-left hover:bg-muted"
          >
            <span className="font-semibold">{t.beginner}</span>
            <span className="text-sm text-muted-foreground">{t.beginnerHint}</span>
          </button>
        </>
      )}
    </div>
  );
}
