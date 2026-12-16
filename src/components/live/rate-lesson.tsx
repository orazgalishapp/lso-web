"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon, Loader2Icon, NotebookTextIcon, StarIcon } from "lucide-react";
import { api, type Booking } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { ComplaintDialog } from "./complaints";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { LessonView } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar } from "./my-lessons";
import { saveRating } from "./helpers";

type T = Dictionary["app"]["rate"];

/** Right after a live lesson: stars, quick tags, comment, «continue with this tutor?». */
export function RateLesson({ lesson, lang, t }: { lesson: LessonView; lang: Locale; t: T }) {
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [again, setAgain] = useState<boolean | null>(null);
  const [sent, setSent] = useState(false);
  const [complained, setComplained] = useState(false);

  const toggle = (tag: string) => setTags((cur) => (cur.includes(tag) ? cur.filter((x) => x !== tag) : [...cur, tag]));

  if (sent)
    return (
      <div className="mx-auto max-w-md py-12 text-center">
        <CheckCircle2Icon className="mx-auto size-14 text-mint" />
        <p className="mt-4 text-lg font-semibold">{t.thanks}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {again === false ? (
            <Link href={href(lang, "/tutors")} className={buttonVariants({ size: "lg" })}>
              {t.change}
            </Link>
          ) : (
            <Link href={href(lang, "/tutors")} className={buttonVariants({ size: "lg" })}>
              {t.bookAgain}
            </Link>
          )}
          <Link href={href(lang, "/app/lessons")} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {t.myLessons}
          </Link>
          <Link href={href(lang, "/app")} className={buttonVariants({ variant: "ghost", size: "lg" })}>
            {t.home}
          </Link>
        </div>
      </div>
    );

  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-3xl bg-background p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <Avatar name={lesson.tutor.name} className="size-12 text-lg" />
          <div>
            <p className="text-sm text-muted-foreground">{lesson.tutor.name}</p>
            <p className="font-semibold">{lesson.topic}</p>
          </div>
        </div>

        <h1 className="mt-6 text-2xl font-semibold">{t.title}</h1>
        <div className="mt-3 flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              role="radio"
              aria-checked={stars === i}
              aria-label={`${i}`}
              onMouseEnter={() => setHover(i)}
              onClick={() => setStars(i)}
              className="p-1 transition hover:scale-110"
            >
              <StarIcon
                className={cn("size-9", i <= (hover || stars) ? "fill-sun text-sun" : "text-muted-foreground/30")}
              />
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {t.tags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggle(tag)}
              aria-pressed={tags.includes(tag)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition",
                tags.includes(tag) ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
              )}
            >
              {tag}
            </button>
          ))}
        </div>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder={t.comment}
          rows={3}
          className="mt-5 w-full resize-none rounded-2xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
        />

        <p className="mt-5 font-medium">{t.again}</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[true, false].map((v) => (
            <button
              key={String(v)}
              onClick={() => setAgain(v)}
              aria-pressed={again === v}
              className={cn(
                "rounded-xl border px-3 py-2 text-sm font-medium transition",
                again === v ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
              )}
            >
              {v ? t.yes : t.no}
            </button>
          ))}
        </div>

        <button
          disabled={!stars}
          onClick={() => {
            saveRating(lesson.id, stars);
            setSent(true);
          }}
          className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}
        >
          {t.send}
        </button>
      </div>

      <div className="mt-4 text-center">
        {complained ? (
          <p className="text-sm text-muted-foreground">{t.complainSent}</p>
        ) : (
          <button onClick={() => setComplained(true)} className="text-sm text-muted-foreground hover:text-destructive">
            {t.complain}
          </button>
        )}
      </div>
    </div>
  );
}

/** The API's rating tags, in the student's language. */
export const RATING_TAGS: Record<string, { ru: string; kk: string }> = {
  clear: { ru: "Понятно объясняет", kk: "Түсінікті түсіндіреді" },
  useful: { ru: "Полезный урок", kk: "Пайдалы сабақ" },
  friendly: { ru: "Доброжелательно", kk: "Мейірімді" },
  good_pace: { ru: "Хороший темп", kk: "Қарқыны жақсы" },
  too_fast: { ru: "Слишком быстро", kk: "Тым жылдам" },
  too_slow: { ru: "Слишком медленно", kk: "Тым баяу" },
  tech_problems: { ru: "Технические проблемы", kk: "Техникалық ақаулар" },
  late_start: { ru: "Опоздание", kk: "Кешігу" },
};

const R = {
  ru: { closed: "Оценить урок можно в течение 7 дней после него.", practice: "Слова и квиз урока", notes: "Конспект урока", edit: "Изменить оценку", yours: "Ваша оценка" },
  kk: { closed: "Сабақты одан кейін 7 күн ішінде бағалауға болады.", practice: "Сабақтың сөздері мен квизі", notes: "Сабақ конспектісі", edit: "Бағаны өзгерту", yours: "Сіздің бағаңыз" },
};

/**
 * A real lesson (UUID): the student lands here when the tutor ends the lesson, or from «Мои уроки».
 * Stars, quick tags and a comment go to the API (the tutor sees them); a complaint goes to the methodist.
 */
export function RealRateLesson({ id, lang, t, complaint }: { id: string; lang: Locale; t: T; complaint: Dictionary["app"]["lessons"]["complaint"] }) {
  const r = R[lang];
  const [b, setB] = useState<Booking | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);
  const [complained, setComplained] = useState(false);

  useEffect(() => {
    let off = false;
    api<Booking>(`/bookings/${id}`)
      .then((x) => {
        if (off) return;
        setB(x);
        if (x.rating) {
          setStars(x.rating.stars);
          setTags(x.rating.tags);
          setComment(x.rating.comment);
        }
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [id, lang]);

  async function send() {
    setBusy(true);
    setError(null);
    try {
      setB(await api<Booking>(`/bookings/${id}/rating`, { method: "PUT", body: { stars, tags, comment } }));
      setSent(true);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  const toggle = (tag: string) => setTags((cur) => (cur.includes(tag) ? cur.filter((x) => x !== tag) : [...cur, tag]));
  if (!b && !error) return <Loader2Icon className="mx-auto mt-24 size-6 animate-spin text-muted-foreground" />;
  if (!b) return <p className="mx-auto mt-16 max-w-md rounded-2xl bg-muted p-4 text-center">{error}</p>;

  const notesLink = (
    <Link href={`${href(lang, "/app/lessons/notes")}?id=${id}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
      <NotebookTextIcon className="size-4" />
      {r.notes}
    </Link>
  );

  if (sent)
    return (
      <div className="mx-auto max-w-md py-12 text-center">
        <CheckCircle2Icon className="mx-auto size-14 text-mint" />
        <p className="mt-4 text-lg font-semibold">{t.thanks}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Link href={`${href(lang, "/app/lessons/practice")}?id=${id}`} className={buttonVariants({ size: "lg" })}>
            {r.practice}
          </Link>
          {notesLink}
          <Link href={href(lang, "/app/lessons")} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {t.myLessons}
          </Link>
        </div>
      </div>
    );

  const name = b.counterpart.displayName || "—";
  return (
    <div className="mx-auto max-w-lg">
      <div className="rounded-3xl bg-background p-6 shadow-soft sm:p-8">
        <div className="flex items-center gap-3">
          <Avatar name={name} className="size-12 text-lg" />
          <div>
            <p className="text-sm text-muted-foreground">{name}</p>
            <p className="font-semibold">{b.plan?.title ?? ""}</p>
          </div>
        </div>

        {!b.canRate ? (
          <>
            {b.rating && (
              <p className="mt-6 flex items-center gap-2">
                {r.yours}:
                {[1, 2, 3, 4, 5].map((i) => (
                  <StarIcon key={i} className={cn("size-5", i <= b.rating!.stars ? "fill-sun text-sun" : "text-muted-foreground/30")} />
                ))}
              </p>
            )}
            <p className="mt-4 text-muted-foreground">{r.closed}</p>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-2xl font-semibold">{b.rating ? r.edit : t.title}</h1>
            <div className="mt-3 flex gap-1" onMouseLeave={() => setHover(0)} role="radiogroup">
              {[1, 2, 3, 4, 5].map((i) => (
                <button
                  key={i}
                  role="radio"
                  aria-checked={stars === i}
                  aria-label={`${i}`}
                  onMouseEnter={() => setHover(i)}
                  onClick={() => setStars(i)}
                  className="p-1 transition hover:scale-110"
                >
                  <StarIcon className={cn("size-9", i <= (hover || stars) ? "fill-sun text-sun" : "text-muted-foreground/30")} />
                </button>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {Object.entries(RATING_TAGS).map(([code, label]) => (
                <button
                  key={code}
                  onClick={() => toggle(code)}
                  aria-pressed={tags.includes(code)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-sm transition",
                    tags.includes(code) ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
                  )}
                >
                  {label[lang]}
                </button>
              ))}
            </div>
            <textarea
              value={comment}
              maxLength={500}
              onChange={(e) => setComment(e.target.value)}
              placeholder={t.comment}
              rows={3}
              className="mt-5 w-full resize-none rounded-2xl border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand/40"
            />
            {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
            <button disabled={!stars || busy} onClick={() => void send()} className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")}>
              {t.send}
            </button>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {notesLink}
        {complained ? (
          <p className="text-sm text-muted-foreground">{t.complainSent}</p>
        ) : (
          <button onClick={() => setComplaintOpen(true)} className="text-sm text-muted-foreground hover:text-destructive">
            {t.complain}
          </button>
        )}
      </div>
      <ComplaintDialog bookingId={id} lang={lang} t={complaint} open={complaintOpen} onOpenChange={setComplaintOpen} onSent={() => setComplained(true)} />
    </div>
  );
}
