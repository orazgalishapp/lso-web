"use client";

import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { ShieldCheckIcon } from "lucide-react";
import { api, type MyTutorProfile, type Schemas } from "@/lib/api/client";
import { useSession } from "@/components/app/session";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    consent: "Согласен(на), что номер Kaspi увидят мои ученики",
    consentHint: "Без этого согласия ученики не видят номер — только ссылку Kaspi Pay, если она есть.",
    hidden: "Сейчас ученики не видят ваш номер: нет согласия на показ.",
    docChecked: "Документ проверен",
    docNotChecked: "Документ ещё не проверен",
    inviteTitle: "Ваша ссылка для учеников",
    inviteHint: "Отправьте её своим ученикам: по ней они сразу попадают на запись к вам.",
    copy: "Скопировать",
    copied: "Ссылка скопирована",
    title: "Оплата от учеников и подписка",
    hint: "Ученики платят вам напрямую. Номер Kaspi и ссылку видит только ваш ученик — внутри урока, который он забронировал.",
    price: "Цена одного урока, ₸",
    phone: "Номер Kaspi для перевода",
    phonePh: "+7 7__ ___ __ __",
    payUrl: "Ссылка Kaspi Pay (если у вас ИП)",
    payUrlPh: "https://pay.kaspi.kz/…",
    save: "Сохранить",
    saved: "Сохранено",
    needOne: "Укажите хотя бы номер Kaspi или ссылку Kaspi Pay — иначе ученик не сможет вам заплатить.",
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
    consent: "Kaspi нөмірімді оқушыларым көретініне келісемін",
    consentHint: "Бұл келісімсіз оқушылар нөмірді көрмейді — бар болса, тек Kaspi Pay сілтемесін көреді.",
    hidden: "Қазір оқушылар нөміріңізді көрмейді: көрсетуге келісім жоқ.",
    docChecked: "Құжат тексерілді",
    docNotChecked: "Құжат әлі тексерілмеген",
    inviteTitle: "Оқушыларға арналған сілтемеңіз",
    inviteHint: "Оны өз оқушыларыңызға жіберіңіз: сілтеме арқылы олар бірден сізге жазылады.",
    copy: "Көшіру",
    copied: "Сілтеме көшірілді",
    title: "Оқушылардан төлем және жазылым",
    hint: "Оқушылар сізге тікелей төлейді. Kaspi нөмірін және сілтемені тек өз оқушыңыз көреді — ол брондаған сабақтың ішінде.",
    price: "Бір сабақтың бағасы, ₸",
    phone: "Аударымға арналған Kaspi нөмірі",
    phonePh: "+7 7__ ___ __ __",
    payUrl: "Kaspi Pay сілтемесі (ЖК болса)",
    payUrlPh: "https://pay.kaspi.kz/…",
    save: "Сақтау",
    saved: "Сақталды",
    needOne: "Kaspi нөмірін немесе Kaspi Pay сілтемесін көрсетіңіз — әйтпесе оқушы сізге төлей алмайды.",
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

/** Tutor: price, Kaspi details for students, and the UiLearn subscription status. */
export function TutorPaymentSettings({ lang }: { lang: Locale }) {
  const t = T[lang];
  const [p, setP] = useState<MyTutorProfile | null>(null);
  const [form, setForm] = useState({ price: "", phone: "", url: "" });
  const [state, setState] = useState<{ kind: "idle" | "saving" | "saved" | "error"; text?: string }>({ kind: "idle" });
  const { me } = useSession();
  // Ф6: consent «tutor_payment_display» — without it the API refuses to save a Kaspi number (422 consent_required).
  const [consent, setConsent] = useState<{ version: string; granted: boolean } | null>(null);
  const [agree, setAgree] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    api<{ items: Schemas["MyConsent"][] }>("/me/consents")
      .then((r) => {
        const c = r.items.find((i) => i.kind === "tutor_payment_display");
        if (c) {
          setConsent({ version: c.version, granted: !!c.granted });
          setAgree(!!c.granted);
        }
      })
      .catch(() => undefined);
  }, []);

  const load = (x: MyTutorProfile) => {
    setP(x);
    setForm({ price: x.lessonPriceKzt?.toString() ?? "", phone: x.kaspiPhone ?? "", url: x.kaspiPayUrl ?? "" });
  };
  useEffect(() => {
    api<MyTutorProfile>("/me/tutor-profile").then(load).catch(() => undefined);
  }, []);
  if (!p) return null;

  async function save() {
    setState({ kind: "saving" });
    try {
      if (consent && agree !== consent.granted) {
        await api("/me/consents", { body: { documents: [{ kind: "tutor_payment_display", version: consent.version, granted: agree }] } });
        setConsent({ ...consent, granted: agree });
      }
      const price = form.price.trim() ? Number(form.price.replace(/\s/g, "")) : null;
      load(
        await api<MyTutorProfile>("/me/tutor-profile", {
          method: "PUT",
          body: { lessonPriceKzt: price, kaspiPhone: form.phone.trim() || null, kaspiPayUrl: form.url.trim() || null },
        }),
      );
      setState({ kind: "saved" });
    } catch (err) {
      setState({ kind: "error", text: errorText(err, lang) });
    }
  }

  const sub = p.subscription;
  const subTone = sub.status === "active" ? "bg-mint-soft text-success" : sub.status === "expiring" ? "bg-sun-soft" : "bg-destructive/10 text-destructive";
  const input = "mt-1 h-10 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40";

  const invite = typeof window === "undefined" ? "" : `${location.origin}/${lang}/tutors/${me.id}?invite=${encodeURIComponent(p.inviteCode)}`;

  return (
    <section className="mt-6 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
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

      <h2 className="mt-6 text-lg font-semibold">{t.title}</h2>
      <p className="mt-0.5 text-sm text-muted-foreground">{t.hint}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          {t.price}
          <input className={input} inputMode="numeric" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value.replace(/[^\d\s]/g, "") })} />
        </label>
        <label className="text-sm font-medium">
          {t.phone}
          <input className={input} type="tel" inputMode="tel" placeholder={t.phonePh} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          {t.payUrl}
          <input className={input} type="url" placeholder={t.payUrlPh} value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} />
        </label>
      </div>
      {!form.phone.trim() && !form.url.trim() && <p className="mt-3 text-xs text-muted-foreground">{t.needOne}</p>}
      {consent && (
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-5 accent-brand" />
          <span>
            <span className="font-medium">{t.consent}</span>
            <span className="block text-xs text-muted-foreground">{t.consentHint}</span>
          </span>
        </label>
      )}
      {p.kaspiPhone && !p.kaspiPhoneShown && <p className="mt-2 rounded-xl bg-sun-soft px-3 py-2 text-sm">{t.hidden}</p>}
      <div className="mt-4 flex items-center gap-3">
        <button className={cn(buttonVariants(), "h-10")} disabled={state.kind === "saving"} onClick={save}>
          {state.kind === "saving" ? "…" : t.save}
        </button>
        {state.kind === "saved" && <span className="text-sm text-success">{t.saved}</span>}
        {state.kind === "error" && <span className="text-sm text-destructive">{state.text}</span>}
      </div>
    </section>
  );
}
