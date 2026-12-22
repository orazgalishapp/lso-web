"use client";

import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { ShieldCheckIcon } from "lucide-react";
import { api, type MyTutorProfile } from "@/lib/api/client";
import { useSession } from "@/components/app/session";
import { cn } from "@/lib/utils";
import { TutorKaspi } from "./tutor-kaspi";

const T = {
  ru: {
    docChecked: "Документ проверен",
    docNotChecked: "Документ ещё не проверен",
    inviteTitle: "Ваша ссылка для учеников",
    inviteHint: "Отправьте её своим ученикам: по ней они сразу попадают на запись к вам.",
    copy: "Скопировать",
    copied: "Ссылка скопирована",
    sub: "Подписка UiLearn",
    perMonth: "₸ в месяц",
    until: "оплачена до",
    states: {
      active: "активна",
      expiring: "скоро закончится",
      expired: "закончилась — ученики вас сейчас не видят",
      none: "ещё не оплачена — ученики вас пока не видят",
    },
    howToPay: "Как оплатить: в январе — переводом по реквизитам, которые пришлёт администратор. После оплаты администратор отметит её здесь.",
    status: {
      applicant: "Заявка на проверке у администратора",
      approved: "Вы одобрены",
      suspended: "Профиль приостановлен администратором",
      disabled: "Профиль отключён",
    },
  },
  kk: {
    docChecked: "Құжат тексерілді",
    docNotChecked: "Құжат әлі тексерілмеген",
    inviteTitle: "Оқушыларға арналған сілтемеңіз",
    inviteHint: "Оны өз оқушыларыңызға жіберіңіз: сілтеме арқылы олар бірден сізге жазылады.",
    copy: "Көшіру",
    copied: "Сілтеме көшірілді",
    sub: "UiLearn жазылымы",
    perMonth: "₸ айына",
    until: "төленген мерзімі",
    states: {
      active: "белсенді",
      expiring: "жақында аяқталады",
      expired: "аяқталды — оқушылар сізді қазір көрмейді",
      none: "әлі төленбеген — оқушылар сізді әзірге көрмейді",
    },
    howToPay: "Қалай төлеу керек: қаңтарда — әкімші жіберетін деректемелер бойынша аударыммен. Төлегеннен кейін әкімші оны осында белгілейді.",
    status: {
      applicant: "Өтінім әкімшінің тексеруінде",
      approved: "Сіз мақұлдандыңыз",
      suspended: "Профильді әкімші тоқтатты",
      disabled: "Профиль өшірілген",
    },
  },
};

const fmtDate = (iso: string, lang: Locale) =>
  new Date(iso).toLocaleDateString(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Almaty" });

/** Tutor: profile status, invite link and the UiLearn subscription; then the separate Kaspi card. */
export function TutorPaymentSettings({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [p, setP] = useState<MyTutorProfile | null>(null);
  const { me } = useSession();
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    api<MyTutorProfile>("/me/tutor-profile").then(setP).catch(() => undefined);
  }, []);
  if (!p) return null;

  const sub = p.subscription;
  const subTone = sub.status === "active" ? "bg-mint-soft text-success" : sub.status === "expiring" ? "bg-sun-soft" : "bg-destructive/10 text-destructive";

  const invite = typeof window === "undefined" ? "" : `${location.origin}/${lang}/tutors/${me.id}?invite=${encodeURIComponent(p.inviteCode)}`;

  return (
    <>
      <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
        <div className="mb-4 flex flex-wrap gap-2">
          <p className={cn("rounded-2xl px-3 py-2 text-sm", p.status === "approved" ? "bg-mint-soft" : "bg-sun-soft")}>{t.status[p.status]}</p>
          <p className={cn("inline-flex items-center gap-1 rounded-2xl px-3 py-2 text-sm", p.documentChecked ? "bg-mint-soft text-success" : "bg-muted text-muted-foreground")}>
            {p.documentChecked ? <ShieldCheckIcon className="size-4" /> : null}
            {p.documentChecked ? t.docChecked : t.docNotChecked}
          </p>
        </div>

        <div className="mb-6 rounded-2xl bg-brand-soft/60 p-4">
          <h2 className="font-semibold">{t.inviteTitle}</h2>
          <p className="text-sm text-muted-foreground">{t.inviteHint}</p>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input readOnly value={invite} aria-label={t.inviteTitle} className="h-11 min-w-0 flex-1 rounded-xl border bg-background px-3 text-sm" onFocus={(e) => e.target.select()} />
            <button
              className={cn(buttonVariants(), "h-11")}
              onClick={() =>
                navigator.clipboard?.writeText(invite).then(
                  () => setCopied(true),
                  () => undefined,
                )
              }
            >
              {copied ? t.copied : t.copy}
            </button>
          </div>
        </div>

        <div className={cn("rounded-2xl px-4 py-3 text-sm", subTone)}>
          <b className="font-semibold">{t.sub}</b> · {sub.priceKzt.toLocaleString("ru-RU")} {t.perMonth} — {t.states[sub.status]}
          {sub.paidUntil && (
            <span>
              {" "}
              ({t.until} {fmtDate(sub.paidUntil, lang)})
            </span>
          )}
          {sub.status !== "active" && <p className="mt-1 text-xs opacity-80">{t.howToPay}</p>}
        </div>
      </section>

      <TutorKaspi lang={lang} profile={p} onSaved={setP} />
    </>
  );
}
