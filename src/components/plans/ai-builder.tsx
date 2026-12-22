"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, CameraIcon, CheckIcon, ImagePlusIcon, RefreshCwIcon, SparklesIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type LessonPlan, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormError } from "@/components/auth/fields";
import { AiConsentDeclined, useAiConsent } from "@/components/app/ai-consent";
import { cn } from "@/lib/utils";

type Idea = Schemas["LessonIdea"];
type Ideas = { topic: string; material: string; ideas: Idea[] };
type Photo = { id: number; mediaType: "image/jpeg"; data: string; preview: string };

const T = {
  ru: {
    open: "Сделать урок с ИИ",
    title: "Урок с ИИ",
    intro: "Напишите тему или сфотографируйте свой материал — ИИ предложит 3 способа подачи, а по выбранному соберёт готовый план.",
    topic: "Тема урока",
    topicPh: "Например: Мои выходные",
    teaches: "Чему учит урок",
    teachesPh: "Например: Past Simple неправильных глаголов, рассказ о поездке",
    photos: "Или фото вашего материала",
    photosHint: "Страница учебника, рабочий лист, ваши заметки — до 3 фото. Без лиц и имён учеников.",
    addPhoto: "Добавить фото",
    photoFailed: "Это фото не открылось. Сохраните его как JPG или PNG и попробуйте снова.",
    removePhoto: "Убрать фото",
    level: "Уровень",
    duration: "Длительность",
    min: "мин",
    explainLang: "Язык объяснений",
    langs: { ru: "Русский", kk: "Қазақша" },
    suggest: "Предложить варианты",
    needInput: "Напишите тему (от 3 букв) или добавьте фото.",
    cancel: "Отмена",
    thinking: "ИИ придумывает 3 способа подачи…",
    reading: "ИИ читает фото и придумывает 3 способа подачи…",
    making: "ИИ собирает урок по выбранному способу… Обычно это до минуты.",
    seconds: "{n} с",
    noName: "ИИ не получает ваше имя и контакты.",
    subscription: "Открыть подписку",
    pick: "Выберите, как подать урок",
    pickHint: "Цель урока одна и та же — меняется только подача.",
    choose: "Собрать этот урок",
    more: "Ещё варианты",
    noMore: "Новых вариантов больше нет — ИИ предлагает те же. Измените тему, «Чему учит урок» или уровень, чтобы получить другие.",
    fresh: "Новые варианты",
    back: "Изменить запрос",
    seen: "Что ИИ увидел на фото",
    words: "Слова",
  },
  kk: {
    open: "ЖИ-мен сабақ жасау",
    title: "ЖИ-мен сабақ",
    intro: "Тақырыпты жазыңыз немесе өз материалыңызды суретке түсіріңіз — ЖИ 3 ұсыну жолын ұсынады, таңдалғаны бойынша дайын жоспар құрады.",
    topic: "Сабақ тақырыбы",
    topicPh: "Мысалы: Менің демалысым",
    teaches: "Сабақ нені үйретеді",
    teachesPh: "Мысалы: бұрыс етістіктердің Past Simple түрі, сапар туралы әңгіме",
    photos: "Немесе материалыңыздың фотосы",
    photosHint: "Оқулық беті, жұмыс парағы, жазбаларыңыз — 3 фотоға дейін. Оқушылардың беті мен аты болмасын.",
    addPhoto: "Фото қосу",
    photoFailed: "Бұл фото ашылмады. Оны JPG немесе PNG етіп сақтап, қайталап көріңіз.",
    removePhoto: "Фотоны алып тастау",
    level: "Деңгей",
    duration: "Ұзақтығы",
    min: "мин",
    explainLang: "Түсіндіру тілі",
    langs: { ru: "Русский", kk: "Қазақша" },
    suggest: "Нұсқаларды ұсыну",
    needInput: "Тақырыпты жазыңыз (3 әріптен) немесе фото қосыңыз.",
    cancel: "Болдырмау",
    thinking: "ЖИ 3 ұсыну жолын ойлап жатыр…",
    reading: "ЖИ фотоны оқып, 3 ұсыну жолын ойлап жатыр…",
    making: "ЖИ таңдалған жол бойынша сабақты құрастырып жатыр… Әдетте бір минутқа дейін.",
    seconds: "{n} с",
    noName: "ЖИ сіздің атыңызды және байланыстарыңызды алмайды.",
    subscription: "Жазылымды ашу",
    pick: "Сабақты қалай ұсынасыз, таңдаңыз",
    pickHint: "Сабақ мақсаты бірдей — тек ұсыну жолы өзгереді.",
    choose: "Осы сабақты құрастыру",
    more: "Басқа нұсқалар",
    noMore: "Жаңа нұсқалар жоқ — ЖИ сол нұсқаларды ұсынады. Басқасын алу үшін тақырыпты, «Сабақ неге үйретеді» өрісін немесе деңгейді өзгертіңіз.",
    fresh: "Жаңа нұсқалар",
    back: "Сұрауды өзгерту",
    seen: "ЖИ фотодан не көрді",
    words: "Сөздер",
  },
};

const LEVELS = ["A1", "A2", "B1", "B2", "C1"] as const;
const DURATIONS = [30, 45, 50, 60] as const;
const MAX_PHOTOS = 3;
/** Claude shrinks anything bigger than this on the long side anyway: shrinking here makes the upload small and fast. */
const MAX_SIDE = 1568;

/** A photo from the phone or computer → a JPEG at most 1568 px on the long side, as base64 (no data: prefix). */
async function shrink(file: File): Promise<{ data: string; preview: string }> {
  const bitmap = await createImageBitmap(file);
  const k = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * k);
  canvas.height = Math.round(bitmap.height * k);
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const url = canvas.toDataURL("image/jpeg", 0.82);
  return { data: url.slice(url.indexOf(",") + 1), preview: url };
}

/** «Сделать урок с ИИ»: topic and/or photos → 3 ways of presenting it → the chosen one becomes a plan in the editor. */
export function AiLessonBuilder({ lang }: { lang: Locale }) {
  const t = T[lang];
  const router = useRouter();
  const { run } = useAiConsent();
  const fileRef = useRef<HTMLInputElement>(null);
  const photoId = useRef(0);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ topic: "", teaches: "", level: "A2" as (typeof LEVELS)[number], durationMin: 50 as (typeof DURATIONS)[number], explainLang: lang });
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [ideas, setIdeas] = useState<Ideas | null>(null);
  // Titles already shown for this request: «Ещё варианты» asks for other ones; `noMore` when nothing new came back.
  const [seen, setSeen] = useState<string[]>([]);
  const [round, setRound] = useState<"first" | "fresh" | "noMore">("first");
  const [busy, setBusy] = useState<null | "ideas" | "plan">(null);
  const [elapsed, setElapsed] = useState(0);
  const [error, setError] = useState<{ text: string; subscription: boolean } | null>(null);

  useEffect(() => {
    if (!busy) return;
    const started = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - started) / 1000)), 1000);
    return () => clearInterval(id);
  }, [busy]);

  const ready = form.topic.trim().length >= 3 || photos.length > 0;
  const fail = (err: unknown) => {
    if (!(err instanceof AiConsentDeclined)) setError({ text: errorText(err, lang), subscription: err instanceof ApiError && err.code === "subscription_required" });
    setBusy(null);
  };

  async function addPhotos(files: FileList | null) {
    setError(null);
    for (const file of Array.from(files ?? []).slice(0, MAX_PHOTOS - photos.length)) {
      try {
        const p = await shrink(file);
        setPhotos((ps) => (ps.length >= MAX_PHOTOS ? ps : [...ps, { id: ++photoId.current, mediaType: "image/jpeg", ...p }]));
      } catch {
        setError({ text: t.photoFailed, subscription: false });
      }
    }
    if (fileRef.current) fileRef.current.value = "";
  }

  async function suggest(e?: React.FormEvent, more = false) {
    e?.preventDefault();
    if (!ready) return setError({ text: t.needInput, subscription: false });
    setElapsed(0);
    setBusy("ideas");
    setError(null);
    try {
      const body = {
        level: form.level,
        durationMin: form.durationMin,
        explainLang: form.explainLang,
        ...(form.topic.trim() ? { topic: form.topic.trim() } : {}),
        ...(form.teaches.trim() ? { teaches: form.teaches.trim() } : {}),
        ...(photos.length ? { photos: photos.map((p) => ({ mediaType: p.mediaType, data: p.data })) } : {}),
        ...(more && seen.length ? { avoid: seen.slice(-12) } : {}),
      };
      const got = await run(() => api<Ideas>("/lesson-plans/ideas", { body }));
      const before = more ? seen : [];
      const isNew = got.ideas.some((i) => !before.includes(i.title));
      setSeen([...before, ...got.ideas.map((i) => i.title).filter((x) => !before.includes(x))]);
      setRound(!more ? "first" : isNew ? "fresh" : "noMore");
      setIdeas(got);
      setBusy(null);
    } catch (err) {
      fail(err);
    }
  }

  async function make(idea: Idea) {
    if (!ideas) return;
    setElapsed(0);
    setBusy("plan");
    setError(null);
    try {
      const body = {
        topic: (form.topic.trim() || ideas.topic).slice(0, 200),
        level: form.level,
        durationMin: form.durationMin,
        explainLang: form.explainLang,
        idea,
        ...(form.teaches.trim() ? { teaches: form.teaches.trim() } : {}),
        ...(ideas.material ? { material: ideas.material } : {}),
      };
      const plan = await run(() => api<LessonPlan>("/lesson-plans/generate", { body }));
      // Close and reset: the page keeps this component alive, so «назад» must not find it still «собирает».
      setBusy(null);
      setOpen(false);
      setIdeas(null);
      setSeen([]);
      router.push(`${href(lang, "/app/lessons/plans/edit")}?id=${plan.id}&ai=1`);
    } catch (err) {
      fail(err);
    }
  }

  const field = "h-11 w-full rounded-xl border bg-background px-3 text-base";
  const errorBox = error && (
    <div>
      <FormError message={error.text} />
      {error.subscription && (
        <Link href={href(lang, "/app/billing")} className={cn(buttonVariants({ variant: "outline" }), "mt-2 h-10")}>
          {t.subscription}
        </Link>
      )}
    </div>
  );
  const picking = Boolean(ideas) && !busy;

  return (
    <>
      <Button variant="ai" size="lg" className="h-11 px-5" onClick={() => setOpen(true)}>
        <SparklesIcon /> {t.open}
      </Button>
      <Dialog open={open} onOpenChange={(o) => !busy && setOpen(o)}>
        <DialogContent className={cn("max-h-[92dvh] overflow-y-auto", picking ? "sm:max-w-4xl" : "sm:max-w-lg")}>
          <DialogTitle className="flex items-center gap-2">
            <span className="rounded-md bg-ai-soft px-1.5 py-0.5 text-xs font-semibold text-ai">ИИ</span>
            {picking ? t.pick : t.title}
          </DialogTitle>
          <DialogDescription>{picking ? t.pickHint : t.intro}</DialogDescription>

          {busy ? (
            <div role="status" className="grid place-items-center gap-3 py-10 text-center">
              <SparklesIcon className="size-8 animate-pulse text-ai" />
              <p>{busy === "plan" ? t.making : photos.length ? t.reading : t.thinking}</p>
              <p className="text-sm tabular-nums text-muted-foreground">{t.seconds.replace("{n}", String(elapsed))}</p>
              <div className="h-2 w-48 overflow-hidden rounded-full bg-ai-soft" aria-hidden>
                <div className="h-full rounded-full bg-ai transition-all" style={{ width: `${Math.min(95, (elapsed / (busy === "plan" ? 60 : 25)) * 100)}%` }} />
              </div>
            </div>
          ) : ideas ? (
            <div className="grid gap-4">
              <div className="grid gap-3 md:grid-cols-3">
                {ideas.ideas.map((idea, i) => (
                  <article key={i} className="flex flex-col rounded-2xl border bg-background p-4 shadow-sm transition hover:border-ai/60 hover:shadow-md">
                    <span className="w-fit rounded-full bg-ai-soft px-2.5 py-0.5 text-xs font-semibold text-ai">{idea.approach}</span>
                    <h3 className="mt-2 text-base leading-snug font-semibold">{idea.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{idea.summary}</p>
                    <ul className="mt-3 grid gap-1 text-sm">
                      {idea.activities.map((a) => (
                        <li key={a} className="flex gap-1.5">
                          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-ai" />
                          {a}
                        </li>
                      ))}
                    </ul>
                    {(idea.words ?? []).length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1" aria-label={t.words}>
                        {(idea.words ?? []).map((w) => (
                          <span key={w} className="rounded-md bg-muted px-1.5 py-0.5 text-xs">
                            {w}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto pt-4">
                      <Button variant="ai" className="w-full" onClick={() => make(idea)}>
                        <SparklesIcon /> {t.choose}
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
              {round !== "first" && (
                <p role="status" className={cn("rounded-2xl px-4 py-3 text-sm", round === "noMore" ? "bg-sun-soft text-foreground" : "bg-ai-soft text-ai")}>
                  {round === "noMore" ? t.noMore : t.fresh}
                </p>
              )}
              {ideas.material && (
                <details className="rounded-2xl bg-muted/50 px-4 py-3 text-sm">
                  <summary className="cursor-pointer font-medium">{t.seen}</summary>
                  <p className="mt-2 whitespace-pre-line text-muted-foreground">{ideas.material}</p>
                </details>
              )}
              {errorBox}
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
                <Button variant="outline" onClick={() => { setIdeas(null); setSeen([]); setRound("first"); }}>
                  <ArrowLeftIcon /> {t.back}
                </Button>
                <Button variant="outline" onClick={() => suggest(undefined, true)}>
                  <RefreshCwIcon /> {t.more}
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={suggest} className="grid gap-3">
              <label className="grid gap-1 text-sm font-medium">
                {t.topic}
                <input maxLength={200} value={form.topic} placeholder={t.topicPh} onChange={(e) => setForm({ ...form, topic: e.target.value })} className={field} />
              </label>
              <label className="grid gap-1 text-sm font-medium">
                {t.teaches}
                <textarea
                  rows={2}
                  maxLength={300}
                  value={form.teaches}
                  placeholder={t.teachesPh}
                  onChange={(e) => setForm({ ...form, teaches: e.target.value })}
                  className="w-full resize-none rounded-xl border bg-background px-3 py-2 text-base"
                />
              </label>

              <div className="grid gap-2 rounded-2xl border border-dashed p-3">
                <p className="flex items-center gap-1.5 text-sm font-medium">
                  <CameraIcon className="size-4 text-ai" />
                  {t.photos}
                </p>
                <p className="text-xs text-muted-foreground">{t.photosHint}</p>
                <div className="flex flex-wrap gap-2">
                  {photos.map((p) => (
                    <div key={p.id} className="relative size-20 overflow-hidden rounded-xl ring-1 ring-border">
                      {/* eslint-disable-next-line @next/next/no-img-element -- a local preview of the tutor's own photo */}
                      <img src={p.preview} alt="" className="size-full object-cover" />
                      <button
                        type="button"
                        aria-label={t.removePhoto}
                        onClick={() => setPhotos((ps) => ps.filter((x) => x.id !== p.id))}
                        className="absolute top-1 right-1 grid size-6 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
                      >
                        <XIcon className="size-3.5" />
                      </button>
                    </div>
                  ))}
                  {photos.length < MAX_PHOTOS && (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="grid size-20 place-items-center rounded-xl bg-ai-soft/60 text-center text-[11px] font-medium text-ai hover:bg-ai-soft"
                    >
                      <span className="grid place-items-center gap-1">
                        <ImagePlusIcon className="size-5" />
                        {t.addPhoto}
                      </span>
                    </button>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" multiple hidden onChange={(e) => void addPhotos(e.target.files)} />
              </div>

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
              <p className="text-xs text-muted-foreground">{t.noName}</p>
              {errorBox}
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                  {t.cancel}
                </Button>
                <Button type="submit" variant="ai" disabled={!ready}>
                  <SparklesIcon /> {t.suggest}
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
