"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SparklesIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type LessonPlan } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormError } from "@/components/auth/fields";
import { AiConsentDeclined, useAiConsent } from "@/components/app/ai-consent";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    open: "Сделать урок с ИИ",
    title: "Урок с ИИ",
    intro: "ИИ соберёт черновик по шаблону школы: 5 этапов, слайды, слова с переводом, грамматику и упражнения. Потом вы всё поправите.",
    topic: "Тема урока",
    topicPh: "Например: Past Simple — рассказ о выходных",
    level: "Уровень",
    goal: "Цель (необязательно)",
    goalPh: "Что ученик сможет сделать после урока",
    duration: "Длительность",
    min: "мин",
    explainLang: "Язык объяснений",
    langs: { ru: "Русский", kk: "Қазақша" },
    make: "Собрать урок",
    cancel: "Отмена",
    working: "ИИ собирает урок… Обычно это до минуты.",
    seconds: "{n} с",
    noName: "ИИ не получает ваше имя и контакты.",
    subscription: "Открыть подписку",
  },
  kk: {
    open: "ЖИ-мен сабақ жасау",
    title: "ЖИ-мен сабақ",
    intro: "ЖИ мектеп үлгісі бойынша жоба құрастырады: 5 кезең, слайдтар, аудармасы бар сөздер, грамматика және жаттығулар. Кейін бәрін өзіңіз түзетесіз.",
    topic: "Сабақ тақырыбы",
    topicPh: "Мысалы: Past Simple — демалыс туралы әңгіме",
    level: "Деңгей",
    goal: "Мақсат (міндетті емес)",
    goalPh: "Сабақтан кейін оқушы не істей алады",
    duration: "Ұзақтығы",
    min: "мин",
    explainLang: "Түсіндіру тілі",
    langs: { ru: "Русский", kk: "Қазақша" },
    make: "Сабақты құрастыру",
    cancel: "Болдырмау",
    working: "ЖИ сабақты құрастырып жатыр… Әдетте бір минутқа дейін.",
    seconds: "{n} с",
    noName: "ЖИ сіздің атыңызды және байланыстарыңызды алмайды.",
    subscription: "Жазылымды ашу",
  },
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
const DURATIONS = [30, 45, 50, 60] as const;

/** «Сделать урок с ИИ» (POST /v1/lesson-plans/generate): the draft opens in the plan editor. */
export function AiLessonBuilder({ lang }: { lang: Locale }) {
  const t = T[lang];
  const router = useRouter();
  const { run } = useAiConsent();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ topic: "", level: "A2" as (typeof LEVELS)[number], goal: "", durationMin: 50 as (typeof DURATIONS)[number], explainLang: lang });
  const [busy, setBusy] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<{ text: string; subscription: boolean } | null>(null);

  useEffect(() => {
    if (!busy) return;
    const started = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(id);
  }, [busy]);

  async function make(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setElapsed(0);
    setError(null);
    try {
      const body = { topic: form.topic.trim(), level: form.level, durationMin: form.durationMin, explainLang: form.explainLang, ...(form.goal.trim() ? { goal: form.goal.trim() } : {}) };
      const plan = await run(() => api<LessonPlan>("/lesson-plans/generate", { body }));
      router.push(`${href(lang, "/app/lessons/plans/edit")}?id=${plan.id}&ai=1`);
    } catch (err) {
      if (!(err instanceof AiConsentDeclined)) setError({ text: errorText(err, lang), subscription: err instanceof ApiError && err.code === "subscription_required" });
      setBusy(false);
    }
  }

  const field = "h-11 w-full rounded-xl border bg-background px-3 text-base";
  return (
    <>
      <Button variant="ai" size="lg" className="h-11 px-5" onClick={() => setOpen(true)}>
        <SparklesIcon /> {t.open}
      </Button>
      <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
        <DialogContent className="sm:max-w-lg">
          <DialogTitle className="flex items-center gap-2">
            <span className="rounded-md bg-ai-soft px-1.5 py-0.5 text-xs font-semibold text-ai">ИИ</span>
            {t.title}
          </DialogTitle>
          <DialogDescription>{t.intro}</DialogDescription>
          {busy ? (
            <div role="status" className="grid place-items-center gap-3 py-10 text-center">
              <SparklesIcon className="size-8 animate-pulse text-ai" />
              <p>{t.working}</p>
              <p className="text-sm tabular-nums text-muted-foreground">{t.seconds.replace("{n}", String(elapsed))}</p>
              <div className="h-2 w-48 overflow-hidden rounded-full bg-ai-soft" aria-hidden>
                <div className="h-full rounded-full bg-ai transition-all" style={{ width: `${Math.min(95, (elapsed / 60) * 100)}%` }} />
              </div>
            </div>
          ) : (
            <form onSubmit={make} className="grid gap-3">
              <label className="grid gap-1 text-sm font-medium">
                {t.topic}
                <input required minLength={3} maxLength={200} value={form.topic} placeholder={t.topicPh} onChange={(e) => setForm({ ...form, topic: e.target.value })} className={field} />
              </label>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <label className="grid gap-1 text-sm font-medium">
                  {t.level}
                  <select value={form.level} onChange={(e) => setForm({ ...form, level: e.target.value as (typeof LEVELS)[number] })} className={field}>
                    {LEVELS.map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                  </select>
                </label>
                <label className="grid gap-1 text-sm font-medium">
                  {t.duration}
                  <select value={form.durationMin} onChange={(e) => setForm({ ...form, durationMin: Number(e.target.value) as (typeof DURATIONS)[number] })} className={field}>
                    {DURATIONS.map((d) => (
                      <option key={d} value={d}>
                        {d} {t.min}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="col-span-2 grid gap-1 text-sm font-medium sm:col-span-1">
                  {t.explainLang}
                  <select value={form.explainLang} onChange={(e) => setForm({ ...form, explainLang: e.target.value as Locale })} className={field}>
                    {(["ru", "kk"] as const).map((l) => (
                      <option key={l} value={l}>
                        {t.langs[l]}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-1 text-sm font-medium">
                {t.goal}
                <input maxLength={300} value={form.goal} placeholder={t.goalPh} onChange={(e) => setForm({ ...form, goal: e.target.value })} className={field} />
              </label>
              <p className="text-xs text-muted-foreground">{t.noName}</p>
              {error && (
                <div>
                  <FormError message={error.text} />
                  {error.subscription && (
                    <Link href={href(lang, "/app/billing")} className={cn(buttonVariants({ variant: "outline" }), "mt-2 h-10")}>
                      {t.subscription}
                    </Link>
                  )}
                </div>
              )}
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  {t.cancel}
                </Button>
                <Button type="submit" variant="ai" disabled={form.topic.trim().length < 3}>
                  <SparklesIcon /> {t.make}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
