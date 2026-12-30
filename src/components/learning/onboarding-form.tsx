"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, CheckIcon, PlusIcon } from "lucide-react";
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

/** The picture on every card: the student recognises the answer before reading it. */
const EMOJI = {
  goals: { career: "💼", relocation_study: "🎓", travel: "✈️", conversation: "💬" } satisfies Record<Goal, string>,
  interests: { football: "⚽️", sport: "🏋️", music: "🎧", films: "🎬", games: "🎮", cooking: "🍳", travel: "🏝️", tech: "💻", business: "📈", fashion: "👗", books: "📚", science: "🔬" } satisfies Record<Interest, string>,
  obstacles: { fear_of_speaking: "😳", no_time: "⏰", expensive: "💸", unclear_explanations: "🤯", boring: "🥱" } satisfies Record<Obstacle, string>,
};
/** The reminder in one tap; another time is typed. */
const TIMES = [
  { id: "morning", at: "08:00", emoji: "🌅" },
  { id: "day", at: "13:00", emoji: "☀️" },
  { id: "evening", at: "19:00", emoji: "🌙" },
] as const;
const STEPS = 5;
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

/** One answer: a big card with a picture and one or two words, like in the speaking club. */
function Card({ on, emoji, label, onClick, className }: { on: boolean; emoji: React.ReactNode; label: string; onClick: () => void; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn(
        "relative flex min-w-0 flex-col items-center justify-center gap-3 rounded-3xl bg-background p-4 text-center shadow-soft ring-2 transition hover:-translate-y-0.5",
        on ? "bg-brand-soft ring-brand" : "ring-transparent hover:ring-brand/30",
        className,
      )}
    >
      {on && (
        <span className="absolute top-2.5 right-2.5 grid size-6 place-items-center rounded-full bg-brand text-white">
          <CheckIcon className="size-4" />
        </span>
      )}
      <span className="text-4xl leading-none sm:text-5xl" aria-hidden>
        {emoji}
      </span>
      <span className="max-w-full font-semibold leading-snug text-balance [overflow-wrap:anywhere]">{label}</span>
    </button>
  );
}

/**
 * Questionnaire after sign-up (vault: 02 Ученик/Анкета после регистрации): one question per screen, big cards, few
 * words (owner's wish 2026-12-30). The step is in the address (?step=2), so the phone's «back» goes one question back.
 * In settings it opens with `editing`: all the questions on one page with the saved answers.
 */
export function OnboardingForm({ lang, t, editing = false, onSaved }: { lang: Locale; t: Text; editing?: boolean; onSaved?: () => void }) {
  const router = useRouter();
  const { refresh } = useSession();
  const [step, setStep] = useState(1);
  const [a, setA] = useState<Answers>({ goals: [], interests: [], interestsOther: "", minutesPerDay: null, reminderTime: "", pastObstacles: [] });
  const [other, setOther] = useState(false);
  const [ownTime, setOwnTime] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) return;
    api<Schemas["Onboarding"]>("/me/onboarding")
      .then((o) => setA({ goals: o.goals, interests: o.interests, interestsOther: o.interestsOther, minutesPerDay: o.minutesPerDay ?? null, reminderTime: o.reminderTime ?? "", pastObstacles: o.pastObstacles }))
      .catch((err) => setError(errorText(err, lang)));
  }, [editing, lang]);

  useEffect(() => {
    if (editing) return;
    const read = () => setStep(Math.min(STEPS, Math.max(1, Number(new URLSearchParams(window.location.search).get("step")) || 1)));
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, [editing]);
  const go = (n: number) => {
    setStep(n);
    window.history.pushState(null, "", n > 1 ? `?step=${n}` : window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  /** One answer only: a tap also goes on to the next question. */
  const pick = (part: Partial<Answers>, on: boolean) => {
    setA({ ...a, ...part });
    if (!editing && on) go(step + 1);
  };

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

  const showOther = other || a.interestsOther !== "";
  const customTime = ownTime || (a.reminderTime !== "" && !TIMES.some((x) => x.at === a.reminderTime));

  const questions = [
    {
      title: t.goalsTitle,
      body: (
        <div className="grid grid-cols-2 gap-3">
          {GOALS.map((g) => (
            <Card key={g} on={a.goals.includes(g)} emoji={EMOJI.goals[g]} label={t.goals[g]} className="min-h-36" onClick={() => setA({ ...a, goals: toggle(a.goals, g) })} />
          ))}
        </div>
      ),
    },
    {
      title: t.interestsTitle,
      body: (
        <>
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {INTERESTS.map((i) => (
              <Card key={i} on={a.interests.includes(i)} emoji={EMOJI.interests[i]} label={t.interests[i]} className="min-h-26 gap-2 px-1.5 text-sm sm:text-base" onClick={() => setA({ ...a, interests: toggle(a.interests, i) })} />
            ))}
          </div>
          {showOther ? (
            <input
              autoFocus={other}
              aria-label={t.interestsOther}
              placeholder={t.interestsOther}
              maxLength={100}
              value={a.interestsOther}
              onChange={(e) => setA({ ...a, interestsOther: e.target.value })}
              className="mt-3 h-12 w-full rounded-2xl border bg-background px-4 text-base"
            />
          ) : (
            <Button variant="ghost" size="lg" className="mt-3" onClick={() => setOther(true)}>
              <PlusIcon />
              {t.own}
            </Button>
          )}
          <p className="mt-2 text-xs text-muted-foreground">{t.interestsHint}</p>
        </>
      ),
    },
    {
      title: t.timeTitle,
      body: (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MINUTES.map((m) => {
            const on = a.minutesPerDay === m;
            return (
              <Card
                key={m}
                on={on}
                emoji={<Clock minutes={m} />}
                label={t.minutes[String(m) as keyof Text["minutes"]]}
                className="min-h-36"
                onClick={() => pick({ minutesPerDay: on && editing ? null : m }, true)}
              />
            );
          })}
        </div>
      ),
    },
    {
      title: t.reminderTitle,
      body: (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TIMES.map((x) => (
              <Card
                key={x.id}
                on={!customTime && a.reminderTime === x.at}
                emoji={x.emoji}
                label={`${t.times[x.id]}, ${x.at}`}
                className="min-h-36"
                onClick={() => {
                  setOwnTime(false);
                  pick({ reminderTime: x.at }, true);
                }}
              />
            ))}
            <Card
              on={editing && !customTime && a.reminderTime === ""}
              emoji="🔕"
              label={t.times.none}
              className="min-h-36"
              onClick={() => {
                setOwnTime(false);
                pick({ reminderTime: "" }, true);
              }}
            />
          </div>
          {customTime ? (
            <input
              id="reminder"
              aria-label={t.reminderTitle}
              type="time"
              step={300}
              value={a.reminderTime}
              onChange={(e) => {
                setOwnTime(true);
                setA({ ...a, reminderTime: e.target.value });
              }}
              className="mt-3 h-12 w-40 rounded-2xl border bg-background px-4 text-base"
            />
          ) : (
            <Button variant="ghost" size="lg" className="mt-3" onClick={() => setOwnTime(true)}>
              <PlusIcon />
              {t.times.own}
            </Button>
          )}
        </>
      ),
    },
    {
      title: t.obstaclesTitle,
      body: (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {OBSTACLES.map((o) => (
            <Card
              key={o}
              on={a.pastObstacles.includes(o)}
              emoji={EMOJI.obstacles[o]}
              label={t.obstacles[o]}
              className="min-h-32"
              onClick={() => setA({ ...a, pastObstacles: toggle(a.pastObstacles, o) })}
            />
          ))}
        </div>
      ),
    },
  ];

  if (editing)
    return (
      <div className="space-y-8 py-4">
        {questions.map((q) => (
          <section key={q.title} aria-label={q.title}>
            <h3 className="mb-4 text-lg font-semibold">{q.title}</h3>
            {q.body}
          </section>
        ))}
        <FormError message={error} />
        <Button size="xl" className="w-full sm:w-auto" disabled={busy} onClick={() => save(answers())}>
          {busy ? "…" : t.done}
        </Button>
      </div>
    );

  const q = questions[step - 1];
  return (
    <div className="mx-auto max-w-2xl py-2">
      <div className="flex min-h-11 items-center gap-3">
        {step > 1 && (
          <Button variant="ghost" size="icon-lg" aria-label={t.back} disabled={busy} onClick={() => go(step - 1)}>
            <ArrowLeftIcon />
          </Button>
        )}
        <div className="flex flex-1 gap-1.5" role="progressbar" aria-label={t.step} aria-valuemin={1} aria-valuemax={STEPS} aria-valuenow={step}>
          {questions.map((x, i) => (
            <span key={x.title} className={cn("h-2 flex-1 rounded-full transition", i < step ? "bg-brand" : "bg-brand/15")} />
          ))}
        </div>
        <button type="button" className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "text-muted-foreground")} disabled={busy} onClick={() => save({})}>
          {t.skip}
        </button>
      </div>

      <h1 className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">{q.title}</h1>
      <div key={step} className="mt-6">
        {q.body}
      </div>

      <div className="mt-4">
        <FormError message={error} />
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {step < STEPS ? (
          <Button size="xl" className="w-full" disabled={busy} onClick={() => go(step + 1)}>
            {t.next}
          </Button>
        ) : (
          <>
            <Button size="xl" className="w-full" disabled={busy} onClick={() => save({ ...answers(), startFrom: "test" })}>
              {busy ? "…" : t.done}
            </Button>
            <Button variant="ghost" size="xl" className="w-full" disabled={busy} onClick={() => save({ ...answers(), startFrom: "beginner" })}>
              🌱 {t.beginner}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

/** A clock face with the study time coloured in. */
function Clock({ minutes }: { minutes: Minutes }) {
  const r = 15;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="size-14">
      <circle cx="32" cy="32" r="29" className="fill-brand/10" />
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth={r * 2 - 4} strokeDasharray={`${(minutes / 60) * c} ${c}`} transform="rotate(-90 32 32)" className="stroke-brand" />
      <circle cx="32" cy="32" r="29" fill="none" strokeWidth="4" className="stroke-brand" />
      <circle cx="32" cy="32" r="3.5" className="fill-white" />
    </svg>
  );
}
