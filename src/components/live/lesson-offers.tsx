"use client";

import { useCallback, useEffect, useState } from "react";
import { CheckIcon, Loader2Icon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { api, type LessonOffer } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Button } from "@/components/ui/button";
import { Avatar } from "./my-lessons";

const T = {
  ru: {
    title: "Преподаватель предлагает урок",
    note: "Урок запишется, когда вы его примете. Время Астаны.",
    until: "Ответьте до: {when}",
    price: "{price} ₸ — оплата преподавателю",
    accept: "Принять",
    decline: "Отклонить",
    accepted: "Урок записан",
    declined: "Вы отклонили предложение",
  },
  kk: {
    title: "Оқытушы сабақ ұсынады",
    note: "Қабылдасаңыз, сабақ жазылады. Астана уақыты.",
    until: "Жауап беру мерзімі: {when}",
    price: "{price} ₸ — төлем оқытушыға",
    accept: "Қабылдау",
    decline: "Бас тарту",
    accepted: "Сабақ жазылды",
    declined: "Ұсыныстан бас тарттыңыз",
  },
};

/** Lesson times a tutor suggested (from the Telegram bot), for students who answer on the site. */
export function LessonOffers({ lang, onBooked, onToast }: { lang: Locale; onBooked: () => void; onToast: (msg: string) => void }) {
  const t = T[lang];
  const [items, setItems] = useState<LessonOffer[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    try {
      setItems((await api<{ items: LessonOffer[] }>("/lesson-offers")).items);
    } catch {
      // The lessons themselves are shown below; their own error message is enough.
    }
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  const answer = async (o: LessonOffer, action: "accept" | "decline") => {
    setBusy(o.id);
    setError(null);
    try {
      await api(`/lesson-offers/${o.id}/${action}`, { method: "POST" });
      onToast(action === "accept" ? t.accepted : t.declined);
      if (action === "accept") onBooked();
    } catch (err) {
      setError(errorText(err, lang));
    }
    await load();
    setBusy(null);
  };

  if (!items.length && !error) return null;
  return (
    <section className="mt-6 grid gap-3" aria-label={t.title}>
      {items.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold">{t.title}</h2>
          <p className="text-sm text-muted-foreground">{t.note}</p>
        </div>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {items.map((o) => (
        <article key={o.id} className="flex flex-wrap items-center gap-4 rounded-3xl bg-background p-5 shadow-soft">
          <Avatar name={o.tutor.displayName} className="size-11" />
          <div className="min-w-0 flex-1 basis-48">
            <p className="font-medium">{kzWhen(o.startsAt, lang)}</p>
            <p className="text-sm text-muted-foreground">
              {o.tutor.displayName}
              {o.priceKzt !== null && ` · ${t.price.replace("{price}", o.priceKzt.toLocaleString("ru-RU"))}`}
            </p>
            <p className="text-sm text-muted-foreground">{t.until.replace("{when}", kzWhen(o.expiresAt, lang))}</p>
          </div>
          <div className="flex gap-2">
            <Button className="h-10" disabled={busy !== null} onClick={() => answer(o, "accept")}>
              {busy === o.id ? <Loader2Icon className="size-4 animate-spin" /> : <CheckIcon className="size-4" />}
              {t.accept}
            </Button>
            <Button variant="outline" className="h-10" disabled={busy !== null} onClick={() => answer(o, "decline")}>
              {t.decline}
            </Button>
          </div>
        </article>
      ))}
    </section>
  );
}
