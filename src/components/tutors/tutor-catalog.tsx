"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ClockIcon, ShieldCheckIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type TutorCard } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Avatar } from "@/components/live/my-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    title: "Преподаватели",
    subtitle: "Все преподаватели проверены школой. Время урока — по Алматы (UTC+5), урок длится 50 минут.",
    next: "Ближайшее время",
    none: "Нет свободного времени в ближайшие 2 недели",
    pick: "Выбрать время",
    empty: "Пока нет преподавателей с открытым расписанием.",
    signIn: "Войдите, чтобы записаться на урок.",
    signInBtn: "Войти",
    checked: "Проверен школой",
  },
  kk: {
    title: "Мұғалімдер",
    subtitle: "Барлық мұғалімді мектеп тексерген. Сабақ уақыты — Алматы бойынша (UTC+5), сабақ 50 минут.",
    next: "Ең жақын уақыт",
    none: "Алдағы 2 аптада бос уақыт жоқ",
    pick: "Уақыт таңдау",
    empty: "Әзірге кестесі ашық мұғалім жоқ.",
    signIn: "Сабаққа жазылу үшін кіріңіз.",
    signInBtn: "Кіру",
    checked: "Мектеп тексерген",
  },
};

/** Student: real tutors from the API, those with free time first → "Выбрать время". */
export function TutorCatalog({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [tutors, setTutors] = useState<TutorCard[] | null>(null);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let off = false;
    api<{ items: TutorCard[] }>("/tutors")
      .then((r) => !off && setTutors(r.items))
      .catch((err) => !off && setError(err));
    return () => {
      off = true;
    };
  }, []);

  const signedOut = error instanceof ApiError && error.code === "unauthenticated";

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      <p className="mt-1 text-muted-foreground">{t.subtitle}</p>

      {signedOut ? (
        <div className="mt-6 rounded-3xl bg-background p-5 shadow-soft">
          <p>{t.signIn}</p>
          <Link href={href(lang, "/login")} className={cn(buttonVariants({ size: "lg" }), "mt-4 h-11 px-6")}>
            {t.signInBtn}
          </Link>
        </div>
      ) : error ? (
        <p className="mt-6 rounded-2xl bg-muted p-4 text-sm">{errorText(error, lang)}</p>
      ) : (
        <div className="mt-6 grid gap-3">
          {tutors?.length === 0 && <p className="rounded-2xl bg-background p-5 text-sm text-muted-foreground shadow-soft">{t.empty}</p>}
          {tutors?.map((tu) => (
            <article key={tu.id} className="rounded-3xl bg-background p-5 shadow-soft">
              <div className="flex items-start gap-4">
                <Avatar name={tu.displayName || "?"} className="size-14 text-xl" />
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg font-semibold">{tu.displayName}</h2>
                  <p className="inline-flex items-center gap-1 text-xs font-medium text-success">
                    <ShieldCheckIcon className="size-3.5" />
                    {t.checked}
                  </p>
                  {tu.bio && <p className="mt-2 text-sm text-muted-foreground">{tu.bio}</p>}
                  {tu.lessonPriceKzt != null && (
                    <p className="mt-2 text-sm font-semibold">
                      {tu.lessonPriceKzt.toLocaleString("ru-RU")} ₸ <span className="font-normal text-muted-foreground">{lang === "kk" ? "/ сабақ · Kaspi арқылы тікелей" : "/ урок · напрямую через Kaspi"}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <span className={cn("inline-flex items-center gap-1.5 text-sm", tu.nextSlotAt ? "text-foreground" : "text-muted-foreground")}>
                  <ClockIcon className="size-4" />
                  {tu.nextSlotAt ? `${t.next}: ${kzWhen(tu.nextSlotAt, lang)}` : t.none}
                </span>
                {tu.nextSlotAt && (
                  <Link href={`${href(lang, "/app/tutors/book")}?id=${tu.id}`} className={cn(buttonVariants({ size: "lg" }), "ml-auto h-10 px-5")}>
                    {t.pick}
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
