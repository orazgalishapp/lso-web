"use client";

import { useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon, SparklesIcon, UserRoundIcon, UsersRoundIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { CEFR } from "@/lib/games/types";
import { CITY_OPTIONS, LEARN_OPTIONS, MINUTE_OPTIONS, MOOD_OPTIONS } from "@/lib/stories/formats";
import { READY_TOPICS } from "@/lib/stories/ready";
import type { Answers } from "@/lib/stories/types";
import { Button } from "@/components/ui/button";
import { fmt } from "@/components/games/kit";
import { cn } from "@/lib/utils";

export type ST = Dictionary["app"]["stories"];

const STEPS = 5;

const DEFAULTS: Answers = { topic: "", learn: "read", mood: "real", hero: "character", city: "any", minutes: 3, level: "A2" };

/** One big card per answer. */
function Choice({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 rounded-2xl border-2 bg-background p-4 text-left shadow-soft transition active:scale-[0.99]",
        on ? "border-ai bg-ai-soft" : "border-transparent hover:border-ai/30",
        className,
      )}
    >
      {children}
    </button>
  );
}

const Chip = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
  <button
    type="button"
    role="radio"
    aria-checked={on}
    onClick={onClick}
    className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium shadow-soft transition", on ? "bg-ai text-white" : "bg-background hover:ring-2 hover:ring-ai/30")}
  >
    {children}
  </button>
);

/**
 * 5 short questions → Answers. The format is NOT asked: the hub picks it with pickFormat().
 * `initial` pre-fills the last answers (kept in this browser).
 */
export function Questionnaire({ t, lang, initial, onDone, onCancel }: { t: ST; lang: Locale; initial: Partial<Answers>; onDone: (a: Answers) => void; onCancel: () => void }) {
  const [a, setA] = useState<Answers>({ ...DEFAULTS, ...initial });
  const [step, setStep] = useState(0);
  const [error, setError] = useState(false);
  const set = (p: Partial<Answers>) => setA((x) => ({ ...x, ...p }));
  const q = t.q;

  const next = () => {
    if (step === 0 && !a.topic.trim()) return setError(true);
    if (step < STEPS - 1) setStep(step + 1);
    else onDone({ ...a, topic: a.topic.trim() });
  };
  /** Picking a card moves on by itself — one tap per question. */
  const pickAndGo = (p: Partial<Answers>) => {
    set(p);
    setTimeout(() => setStep((s) => Math.min(s + 1, STEPS - 1)), 180);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-center justify-between gap-3">
        <button type="button" onClick={step ? () => setStep(step - 1) : onCancel} className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeftIcon className="size-4" />
          {t.back}
        </button>
        <span className="text-sm text-muted-foreground">{fmt(q.step, { i: step + 1, n: STEPS })}</span>
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden>
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 rounded-full transition", i <= step ? "bg-ai" : "bg-ai/15")} />
        ))}
      </div>

      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        {step === 0 && (
          <section>
            <h2 className="text-2xl font-semibold">{q.topicTitle}</h2>
            <p className="mt-1 text-muted-foreground">{q.topicHint}</p>
            <input
              autoFocus
              value={a.topic}
              maxLength={200}
              onChange={(e) => {
                set({ topic: e.target.value });
                setError(false);
              }}
              placeholder={q.topicPlaceholder}
              aria-label={q.topicTitle}
              className="mt-4 h-14 w-full rounded-2xl border border-input bg-background px-4 text-lg outline-none focus:border-ai focus:ring-3 focus:ring-ai/20"
            />
            {error && <p className="mt-1 text-sm text-destructive">{t.needTopic}</p>}
            <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label={q.topicTitle}>
              {READY_TOPICS.map((x) => x[lang]).map((c) => (
                <Chip
                  key={c}
                  on={a.topic === c}
                  onClick={() => {
                    set({ topic: c });
                    setError(false);
                  }}
                >
                  {c}
                </Chip>
              ))}
            </div>
          </section>
        )}

        {step === 1 && (
          <section>
            <h2 className="text-2xl font-semibold">{q.learnTitle}</h2>
            <div className="mt-4 grid gap-2.5" role="radiogroup" aria-label={q.learnTitle}>
              {LEARN_OPTIONS.map((o) => (
                <Choice key={o.id} on={a.learn === o.id} onClick={() => pickAndGo({ learn: o.id })}>
                  <span>
                    <span className="block font-semibold">{o.label[lang]}</span>
                    <span className="block text-sm text-muted-foreground">{o.hint[lang]}</span>
                  </span>
                </Choice>
              ))}
            </div>
          </section>
        )}

        {step === 2 && (
          <section>
            <h2 className="text-2xl font-semibold">{q.moodTitle}</h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label={q.moodTitle}>
              {MOOD_OPTIONS.map((o) => (
                <Choice key={o.id} on={a.mood === o.id} onClick={() => pickAndGo({ mood: o.id })}>
                  <span className="text-2xl" aria-hidden>
                    {o.emoji}
                  </span>
                  <span className="font-semibold">{o.label[lang]}</span>
                </Choice>
              ))}
            </div>
          </section>
        )}

        {step === 3 && (
          <section>
            <h2 className="text-2xl font-semibold">{q.heroTitle}</h2>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2" role="radiogroup" aria-label={q.heroTitle}>
              <Choice on={a.hero === "me"} onClick={() => set({ hero: "me" })}>
                <UserRoundIcon className="size-6 shrink-0 text-ai" />
                <span>
                  <span className="block font-semibold">{q.heroMe}</span>
                  <span className="block text-sm text-muted-foreground">{q.heroMeHint}</span>
                </span>
              </Choice>
              <Choice on={a.hero === "character"} onClick={() => set({ hero: "character" })}>
                <UsersRoundIcon className="size-6 shrink-0 text-ai" />
                <span>
                  <span className="block font-semibold">{q.heroCharacter}</span>
                  <span className="block text-sm text-muted-foreground">{q.heroCharacterHint}</span>
                </span>
              </Choice>
            </div>
            <h3 className="mt-6 font-semibold">{q.city}</h3>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label={q.city}>
              {CITY_OPTIONS.map((c) => (
                <Chip key={c} on={a.city === c} onClick={() => set({ city: c })}>
                  {q.cities[c]}
                </Chip>
              ))}
            </div>
          </section>
        )}

        {step === 4 && (
          <section>
            <h2 className="text-2xl font-semibold">{q.lengthTitle}</h2>
            <div className="mt-4 grid grid-cols-3 gap-2.5" role="radiogroup" aria-label={q.lengthTitle}>
              {MINUTE_OPTIONS.map((m) => (
                <Choice key={m} on={a.minutes === m} onClick={() => set({ minutes: m })} className="justify-center text-lg font-semibold">
                  {fmt(q.minutes, { n: m })}
                </Choice>
              ))}
            </div>
            <h3 className="mt-6 font-semibold">{q.level}</h3>
            <div role="radiogroup" aria-label={q.level} className="mt-2 inline-flex gap-1 rounded-full bg-muted p-1">
              {CEFR.map((l) => (
                <button
                  key={l}
                  type="button"
                  role="radio"
                  aria-checked={a.level === l}
                  onClick={() => set({ level: l })}
                  className={cn("rounded-full px-3.5 py-1.5 text-sm font-medium transition", a.level === l ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}
                >
                  {l}
                </button>
              ))}
            </div>
          </section>
        )}

        <Button type="submit" variant="ai" size="xl" className="mt-8 w-full">
          {step < STEPS - 1 ? (
            <>
              {t.next}
              <ArrowRightIcon />
            </>
          ) : (
            <>
              <SparklesIcon />
              {t.create}
            </>
          )}
        </Button>
      </form>
    </div>
  );
}
