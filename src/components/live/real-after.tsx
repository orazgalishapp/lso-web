"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookMarkedIcon, CheckCircle2Icon, Loader2Icon, NotebookTextIcon, StarIcon, WalletIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type Booking } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import type { LessonNote } from "@/lib/lesson-notes";
import { StudentPath } from "@/components/course/student-path";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fmtClock } from "./helpers";
import { Avatar } from "./my-lessons";
import { summaryKey, type TutorSummary } from "./tutor-room";

const T = {
  ru: {
    title: "Итоги урока",
    subtitle: "Отметьте урок в курсе ученика — следующий преподаватель или вы сами начнёте с того места, где остановились.",
    length: "Длительность: {time}",
    noShow: "Ученик не пришёл — урок отмечен как неявка ученика.",
    course: "Курс ученика",
    marked: "Отмечено на уроке",
    mistakes: "Ошибки",
    words: "Слова",
    nothing: "На уроке ничего не отмечали.",
    notes: "Открыть конспект",
    payment: "Оплата",
    paid: "Ученик отметил: оплатил",
    notPaid: "Ученик ещё не отметил оплату",
    received: "Оплату получил(а)",
    receivedDone: "Вы подтвердили получение",
    rating: "Оценка ученика",
    noRating: "Ученик ещё не оценил урок.",
    quiz: "Квиз по уроку: лучший результат {score} из {total} (попыток: {n}).",
    noQuiz: "Квиз по словам урока ученик получит на почту — результат появится здесь.",
    lessons: "К моим урокам",
    students: "Мои ученики",
  },
  kk: {
    title: "Сабақ қорытындысы",
    subtitle: "Сабақты оқушының курсында белгілеңіз — келесі мұғалім немесе сіз тоқтаған жерден бастайсыз.",
    length: "Ұзақтығы: {time}",
    noShow: "Оқушы келмеді — сабақ оқушының келмеуі ретінде белгіленді.",
    course: "Оқушының курсы",
    marked: "Сабақта белгіленгені",
    mistakes: "Қателер",
    words: "Сөздер",
    nothing: "Сабақта ештеңе белгіленбеді.",
    notes: "Конспектіні ашу",
    payment: "Төлем",
    paid: "Оқушы белгіледі: төледі",
    notPaid: "Оқушы төлемді әлі белгілемеді",
    received: "Төлемді алдым",
    receivedDone: "Сіз алғаныңызды растадыңыз",
    rating: "Оқушының бағасы",
    noRating: "Оқушы сабақты әлі бағаламады.",
    quiz: "Сабақ квизі: ең жақсы нәтиже {total} ішінен {score} (әрекет: {n}).",
    noQuiz: "Сабақ сөздері бойынша квизді оқушы поштаға алады — нәтиже осында шығады.",
    lessons: "Менің сабақтарыма",
    students: "Менің оқушыларым",
  },
};
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

function elapsedOf(b: Booking): number {
  try {
    const s = JSON.parse(sessionStorage.getItem(summaryKey(b.id)) ?? "null") as TutorSummary | null;
    if (s?.elapsed) return s.elapsed;
  } catch {}
  const end = b.endedAt ? new Date(b.endedAt).getTime() : new Date(b.endsAt).getTime();
  return Math.max(0, Math.round((end - new Date(b.startsAt).getTime()) / 1000));
}

/**
 * The tutor's summary after a real lesson: record it in the student's course path (the library lesson of the plan
 * is preselected), see what was marked, confirm the payment, see the student's rating.
 */
export function RealTutorAfter({ id, lang }: { id: string; lang: Locale }) {
  const t = T[lang];
  const [b, setB] = useState<Booking | null>(null);
  const [notes, setNotes] = useState<LessonNote[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let off = false;
    Promise.all([api<Booking>(`/bookings/${id}`), api<{ items: LessonNote[] }>(`/bookings/${id}/notes`).catch(() => ({ items: [] }))])
      .then(([booking, n]) => {
        if (off) return;
        setB(booking);
        setNotes(n.items);
      })
      .catch((err) => !off && setError(errorText(err, lang)));
    return () => {
      off = true;
    };
  }, [id, lang]);

  async function received() {
    setBusy(true);
    try {
      setB(await api<Booking>(`/bookings/${id}/payment/received`, { body: {} }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  if (error && !b) return <p className="mx-auto mt-16 max-w-md rounded-2xl bg-muted p-4 text-center">{error}</p>;
  if (!b) return <Loader2Icon className="mx-auto mt-24 size-6 animate-spin text-muted-foreground" />;

  const mistakes = notes.flatMap((n) => (n.kind === "mistake" ? [n] : []));
  const words = notes.flatMap((n) => (n.kind === "word" ? [n] : []));
  const card = "rounded-3xl bg-background p-5 shadow-soft sm:p-6";
  const came = b.status !== "no_show_student";

  return (
    <div className="min-h-dvh bg-page px-4 py-6 sm:px-6">
      <div className="mx-auto grid max-w-3xl gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
            <span className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground">{fill(t.length, { time: fmtClock(elapsedOf(b)) })}</span>
          </div>
          <p className="mt-1 text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3 shadow-soft">
          <Avatar name={b.counterpart.displayName || "?"} className="size-10" />
          <div className="min-w-0">
            <p className="font-medium">{b.counterpart.displayName}</p>
            <p className="truncate text-sm text-muted-foreground">{b.plan?.title ?? ""}</p>
          </div>
        </div>

        {!came && <p className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">{t.noShow}</p>}

        {came && (
          <section className={card}>
            <h2 className="mb-3 flex items-center gap-2 font-semibold">
              <BookMarkedIcon className="size-5 text-brand" />
              {t.course}
            </h2>
            <StudentPath lang={lang} studentId={b.counterpart.id} bookingId={b.id} suggestLessonId={b.plan?.courseLessonId ?? null} autoOpen />
          </section>
        )}

        <section className={card}>
          <h2 className="flex items-center gap-2 font-semibold">
            <NotebookTextIcon className="size-5 text-brand" />
            {t.marked}
          </h2>
          {mistakes.length + words.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">{t.nothing}</p>
          ) : (
            <div className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              {mistakes.length > 0 && (
                <div>
                  <p className="font-medium">
                    {t.mistakes} · {mistakes.length}
                  </p>
                  <ul className="mt-1 grid gap-1">
                    {mistakes.map((m) => (
                      <li key={m.id}>
                        <span className="text-red-600 line-through">{m.wrong}</span> → <span className="text-emerald-700">{m.right}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {words.length > 0 && (
                <div>
                  <p className="font-medium">
                    {t.words} · {words.length}
                  </p>
                  <ul className="mt-1 grid gap-1">
                    {words.map((w) => (
                      <li key={w.id}>
                        {w.en} — <span className="text-muted-foreground">{w.tr}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <Link href={`${href(lang, "/app/lessons/notes")}?id=${b.id}`} className={cn(buttonVariants({ variant: "outline" }), "mt-4")}>
            {t.notes}
          </Link>
        </section>

        <section className={card}>
          <h2 className="flex items-center gap-2 font-semibold">
            <WalletIcon className="size-5 text-brand" />
            {t.payment}
          </h2>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span className={cn("rounded-full px-3 py-1", b.payment.studentPaidAt ? "bg-amber-100 text-amber-900" : "bg-muted text-muted-foreground")}>
              {b.payment.studentPaidAt ? t.paid : t.notPaid}
            </span>
            {b.payment.tutorReceivedAt ? (
              <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-emerald-700">
                <CheckCircle2Icon className="size-4" />
                {t.receivedDone}
              </span>
            ) : (
              <Button variant="outline" disabled={busy} onClick={() => void received()}>
                {t.received}
              </Button>
            )}
          </div>
        </section>

        {came && (
          <section className={card}>
            <h2 className="flex items-center gap-2 font-semibold">
              <StarIcon className="size-5 text-brand" />
              {t.rating}
            </h2>
            {b.rating ? (
              <div className="mt-2 text-sm">
                <Stars n={b.rating.stars} />
                {b.rating.comment && <p className="mt-1">«{b.rating.comment}»</p>}
              </div>
            ) : (
              <p className="mt-2 text-sm text-muted-foreground">{t.noRating}</p>
            )}
            <p className="mt-3 text-sm text-muted-foreground">
              {b.quiz ? fill(t.quiz, { score: b.quiz.bestScore, total: b.quiz.total, n: b.quiz.attempts }) : t.noQuiz}
            </p>
          </section>
        )}

        {error && <p className="rounded-2xl bg-muted p-3 text-sm">{error}</p>}

        <div className="flex flex-wrap gap-2">
          <Link href={href(lang, "/app/lessons")} className={buttonVariants({ size: "lg" })}>
            {t.lessons}
          </Link>
          <Link href={href(lang, "/app/students")} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {t.students}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Stars({ n, className }: { n: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} aria-label={`${n}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <StarIcon key={i} className={cn("size-4", i <= n ? "fill-sun text-sun" : "text-muted-foreground/30")} />
      ))}
    </span>
  );
}
