"use client";

import { EXPLAIN_LANG_NAMES, EXPLAIN_LANGS, ExplainLangChips, type ExplainLanguage } from "./explain-langs";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, ClockIcon, ShieldCheckIcon, SlidersHorizontalIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, ApiError, type TutorCard } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { CertificateBadges, CvFacts, SpecialtyChips, TutorCvView, TutorPhoto } from "./tutor-cv";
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
    loading: "Загружаем преподавателей…",
    more: "Ещё фильтры",
    soon: "Свободны в ближайшие 3 дня",
    price: "Цена урока",
    anyPrice: "Любая",
    upTo: "до {n} ₸",
    kaspiPay: "Принимает Kaspi Pay",
    nothing: "Никто не подходит под фильтры.",
    reset: "Сбросить фильтры",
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
    loading: "Мұғалімдер жүктелуде…",
    more: "Қосымша сүзгілер",
    soon: "Алдағы 3 күнде бос",
    price: "Сабақ бағасы",
    anyPrice: "Кез келген",
    upTo: "{n} ₸ дейін",
    kaspiPay: "Kaspi Pay қабылдайды",
    nothing: "Сүзгілерге ешкім сай келмейді.",
    reset: "Сүзгілерді тазалау",
  },
};

/** Student: real tutors from the API, those with free time first → "Выбрать время". */
export function TutorCatalog({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [tutors, setTutors] = useState<TutorCard[] | null>(null);
  const [error, setError] = useState<unknown>(null);
  const [open, setOpen] = useState(false);
  const [loadedAt, setLoadedAt] = useState(0);
  const [f, setF] = useState<{ soon: boolean; maxPrice: number; kaspiPay: boolean; lang: ExplainLanguage | "" }>({ soon: false, maxPrice: 0, kaspiPay: false, lang: "" });
  const filtered = (tutors ?? []).filter(
    (tu) =>
      (!f.soon || (tu.nextSlotAt && new Date(tu.nextSlotAt).getTime() - loadedAt < 3 * 86_400_000)) &&
      (!f.maxPrice || (tu.lessonPriceKzt != null && tu.lessonPriceKzt <= f.maxPrice)) &&
      (!f.kaspiPay || tu.paymentMethods.includes("kaspi_pay")) &&
      (!f.lang || tu.explainLanguages.includes(f.lang)),
  );
  const filtering = f.soon || f.maxPrice > 0 || f.kaspiPay || f.lang !== "";

  useEffect(() => {
    let off = false;
    api<{ items: TutorCard[] }>("/tutors")
      .then((r) => {
        if (off) return;
        setLoadedAt(Date.now());
        setTutors(r.items);
      })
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
          {!tutors && <p role="status" className="text-sm text-muted-foreground">{t.loading}</p>}
          {tutors && tutors.length > 0 && (
            <div className="rounded-2xl bg-background p-3 shadow-soft">
              <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-h-11 w-full items-center gap-2 px-2 text-sm font-medium">
                <SlidersHorizontalIcon className="size-4" />
                {t.more}
                {filtering && <span className="size-2 rounded-full bg-brand" aria-hidden />}
                <ChevronDownIcon className={cn("ml-auto size-4 transition-transform", open && "rotate-180")} />
              </button>
              {open && (
                <div className="grid gap-3 px-2 pt-2 pb-1 text-sm sm:grid-cols-2 sm:items-end">
                  <label className="grid gap-1">
                    {lang === "kk" ? "Түсіндіру тілі" : "Язык объяснения"}
                    <select className="h-11 rounded-xl border bg-background px-3" value={f.lang} onChange={(e) => setF({ ...f, lang: e.target.value as ExplainLanguage | "" })}>
                      <option value="">{lang === "kk" ? "Кез келген" : "Любой"}</option>
                      {EXPLAIN_LANGS.map((l) => (
                        <option key={l} value={l}>
                          {EXPLAIN_LANG_NAMES[lang][l]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex min-h-11 items-center gap-2">
                    <input type="checkbox" className="size-5" checked={f.soon} onChange={(e) => setF({ ...f, soon: e.target.checked })} />
                    {t.soon}
                  </label>
                  <label className="grid gap-1">
                    {t.price}
                    <select className="h-11 rounded-xl border bg-background px-3" value={f.maxPrice} onChange={(e) => setF({ ...f, maxPrice: Number(e.target.value) })}>
                      <option value={0}>{t.anyPrice}</option>
                      {[5000, 8000, 12000].map((n) => (
                        <option key={n} value={n}>
                          {t.upTo.replace("{n}", n.toLocaleString("ru-RU"))}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="flex min-h-11 items-center gap-2">
                    <input type="checkbox" className="size-5" checked={f.kaspiPay} onChange={(e) => setF({ ...f, kaspiPay: e.target.checked })} />
                    {t.kaspiPay}
                  </label>
                </div>
              )}
            </div>
          )}
          {tutors?.length === 0 && <p className="rounded-2xl bg-background p-5 text-sm text-muted-foreground shadow-soft">{t.empty}</p>}
          {tutors && tutors.length > 0 && filtered.length === 0 && (
            <div className="rounded-2xl bg-background p-5 text-sm shadow-soft">
              <p className="text-muted-foreground">{t.nothing}</p>
              <button className="mt-2 font-medium text-brand hover:underline" onClick={() => setF({ soon: false, maxPrice: 0, kaspiPay: false, lang: "" })}>
                {t.reset}
              </button>
            </div>
          )}
          {filtered.map((tu) => (
            <article key={tu.id} className="rounded-3xl bg-background p-5 shadow-soft">
              <div className="flex items-start gap-4">
                <TutorPhoto name={tu.displayName} photoUrl={tu.photoUrl} className="size-20 text-3xl" />
                <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  <h2 className="text-lg font-semibold">{tu.displayName}</h2>
                  {tu.headline && <p className="font-medium text-brand-dark">{tu.headline}</p>}
                  <p className="inline-flex items-center gap-1 text-xs font-medium text-success">
                    <ShieldCheckIcon className="size-3.5" />
                    {t.checked}
                  </p>
                  <CvFacts cv={tu} lang={lang} />
                  <SpecialtyChips items={tu.specialties} lang={lang} max={4} className="mt-2" />
                  <CertificateBadges items={tu.certificates.slice(0, 3)} className="mt-2" />
                  <ExplainLangChips langs={tu.explainLanguages} lang={lang} className="mt-2" />
                  {tu.bio && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{tu.bio}</p>}
                  {(tu.lessonStyle || tu.workHistory.length > 0 || tu.education.length > 0) && <details className="group mt-2 text-sm">
                    <summary className="w-fit cursor-pointer font-medium text-brand hover:underline">{lang === "kk" ? "Толық түйіндеме" : "Всё резюме"}</summary>
                    <TutorCvView cv={{ ...tu, englishLevel: tu.englishLevel ?? null }} lang={lang} header={false} hide={["specialties", "certificates", "bio"]} className="mt-3 rounded-2xl bg-page p-4" />
                  </details>}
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
