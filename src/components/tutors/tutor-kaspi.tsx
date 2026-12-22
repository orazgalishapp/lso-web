"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { CheckCircle2Icon, CircleDashedIcon, CopyIcon, EyeOffIcon, LinkIcon, Loader2Icon, LockIcon, SmartphoneIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Locale } from "@/i18n/config";
import { api, type MyTutorProfile, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

const T = {
  ru: {
    title: "Оплата от учеников",
    hint: "Ученики платят вам напрямую в Kaspi. UiLearn не берёт комиссию и не держит эти деньги.",
    on: "Подключено",
    off: "Не подключено",
    hiddenPill: "Номер скрыт",
    step1: "Цена одного урока",
    step2: "Куда ученик переводит деньги",
    step2Hint: "Достаточно одного способа. Можно указать оба — ученик выберет удобный.",
    step3: "Так это увидит ученик",
    phoneTitle: "Перевод по номеру",
    phoneFor: "Подходит всем",
    phoneHint: "Номер телефона, к которому привязан ваш Kaspi Gold.",
    phone: "Номер Kaspi",
    payTitle: "Ссылка Kaspi Pay",
    payFor: "Если у вас ИП",
    payHint: "Скопируйте свою ссылку на оплату из приложения Kaspi Pay и вставьте сюда.",
    payUrl: "Ссылка Kaspi Pay",
    consent: "Согласен(на), что номер Kaspi увидят мои ученики",
    consentHint: "Без этого согласия номер не виден ученикам.",
    needConsent: "Чтобы сохранить номер, поставьте эту галочку.",
    badUrl: "Нужна ссылка с сайта kaspi.kz, например https://pay.kaspi.kz/…",
    hidden: "Сейчас ученики не видят ваш номер: нет согласия на показ.",
    privacy: "Номер и ссылку видит только ваш ученик — внутри урока, который он забронировал.",
    payTo: "Оплата преподавателю",
    noPrice: "цена не указана",
    transfer: "Перевод Kaspi на номер",
    payButton: "Оплатить через Kaspi Pay",
    empty: "Пока ученику некуда платить. Укажите номер Kaspi или ссылку Kaspi Pay.",
    save: "Сохранить оплату",
    saved: "Сохранено",
    unsaved: "Есть несохранённые изменения",
  },
  kk: {
    title: "Оқушылардан төлем",
    hint: "Оқушылар сізге Kaspi арқылы тікелей төлейді. UiLearn комиссия алмайды және бұл ақшаны ұстамайды.",
    on: "Қосылған",
    off: "Қосылмаған",
    hiddenPill: "Нөмір жасырын",
    step1: "Бір сабақтың бағасы",
    step2: "Оқушы ақшаны қайда аударады",
    step2Hint: "Бір тәсіл жеткілікті. Екеуін де көрсетуге болады — оқушы өзіне ыңғайлысын таңдайды.",
    step3: "Оқушы мұны осылай көреді",
    phoneTitle: "Нөмір бойынша аударым",
    phoneFor: "Барлығына ыңғайлы",
    phoneHint: "Kaspi Gold картаңыз тіркелген телефон нөмірі.",
    phone: "Kaspi нөмірі",
    payTitle: "Kaspi Pay сілтемесі",
    payFor: "ЖК болса",
    payHint: "Kaspi Pay қолданбасынан төлем сілтемеңізді көшіріп, осында қойыңыз.",
    payUrl: "Kaspi Pay сілтемесі",
    consent: "Kaspi нөмірімді оқушыларым көретініне келісемін",
    consentHint: "Бұл келісімсіз оқушылар нөмірді көрмейді.",
    needConsent: "Нөмірді сақтау үшін осы белгіні қойыңыз.",
    badUrl: "kaspi.kz сайтының сілтемесі керек, мысалы https://pay.kaspi.kz/…",
    hidden: "Қазір оқушылар нөміріңізді көрмейді: көрсетуге келісім жоқ.",
    privacy: "Нөмір мен сілтемені тек өз оқушыңыз көреді — ол брондаған сабақтың ішінде.",
    payTo: "Оқытушыға төлем",
    noPrice: "бағасы көрсетілмеген",
    transfer: "Kaspi аударымы, нөмір",
    payButton: "Kaspi Pay арқылы төлеу",
    empty: "Әзірге оқушы төлей алмайды. Kaspi нөмірін немесе Kaspi Pay сілтемесін көрсетіңіз.",
    save: "Төлемді сақтау",
    saved: "Сақталды",
    unsaved: "Сақталмаған өзгерістер бар",
  },
};

const fmtPhone = (e164: string) => e164.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 $1 $2 $3 $4");
const digits = (s: string) => s.replace(/\D/g, "");

/** "pay.kaspi.kz/…" → with https://; null when it is not a kaspi.kz link (the API accepts only those). */
function kaspiUrl(raw: string): string | null {
  const s = raw.trim();
  try {
    const u = new URL(/^[a-z][a-z\d+.-]*:/i.test(s) ? s : `https://${s}`);
    return u.protocol === "https:" && (u.hostname === "kaspi.kz" || u.hostname.endsWith(".kaspi.kz")) ? u.href : null;
  } catch {
    return null;
  }
}

const toForm = (p: MyTutorProfile) => ({
  price: p.lessonPriceKzt?.toString() ?? "",
  phone: p.kaspiPhone ? fmtPhone(p.kaspiPhone) : "",
  url: p.kaspiPayUrl ?? "",
});

const inputCls =
  "mt-1 h-11 w-full rounded-xl border bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-brand/40 aria-invalid:border-destructive";

/** Tutor: «Оплата от учеников» — price, Kaspi number and/or Kaspi Pay link, and what the student will see. */
export function TutorKaspi({ lang, profile, onSaved }: { lang: Locale; profile: MyTutorProfile; onSaved: (p: MyTutorProfile) => void }) {
  const t = T[lang];
  const id = useId();
  const [form, setForm] = useState(() => toForm(profile));
  const [state, setState] = useState<{ kind: "idle" | "saving" | "saved" | "consent" | "url" | "error"; text?: string }>({ kind: "idle" });
  // Consent «tutor_payment_display»: without it the API refuses to save a Kaspi number (422 consent_required).
  const [consent, setConsent] = useState<{ version: string; granted: boolean } | null>(null);
  const [agree, setAgree] = useState(false);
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

  const set = (patch: Partial<typeof form>) => {
    setForm((f) => ({ ...f, ...patch }));
    setState({ kind: "idle" });
  };

  const saved = toForm(profile);
  const phone = form.phone.trim();
  const url = form.url.trim() ? kaspiUrl(form.url) : null;
  const price = digits(form.price) ? Number(digits(form.price)) : null;
  const phoneChanged = digits(phone) !== digits(saved.phone);
  const dirty = form.price !== saved.price || phoneChanged || form.url.trim() !== saved.url || (consent !== null && agree !== consent.granted);

  async function save() {
    if (phone && phoneChanged && consent && !agree) return setState({ kind: "consent" });
    if (form.url.trim() && !url) return setState({ kind: "url" });
    setState({ kind: "saving" });
    try {
      if (consent && agree !== consent.granted) {
        await api("/me/consents", { body: { documents: [{ kind: "tutor_payment_display", version: consent.version, granted: agree }] } });
        setConsent({ ...consent, granted: agree });
      }
      const next = await api<MyTutorProfile>("/me/tutor-profile", {
        method: "PUT",
        // An unchanged number is left out: the API refuses it without consent, so taking the consent back would fail.
        body: { lessonPriceKzt: price, kaspiPayUrl: url, ...(phoneChanged ? { kaspiPhone: phone || null } : {}) },
      });
      setForm(toForm(next));
      onSaved(next);
      setState({ kind: "saved" });
    } catch (err) {
      setState({ kind: "error", text: errorText(err, lang) });
    }
  }

  const status =
    profile.kaspiPayUrl || (profile.kaspiPhone && profile.kaspiPhoneShown)
      ? { label: t.on, tone: "bg-mint-soft text-success", Icon: CheckCircle2Icon }
      : profile.kaspiPhone
        ? { label: t.hiddenPill, tone: "bg-sun-soft text-warning", Icon: EyeOffIcon }
        : { label: t.off, tone: "bg-muted text-muted-foreground", Icon: CircleDashedIcon };
  const showPhone = !!phone && agree;

  return (
    <section id="kaspi" aria-labelledby={`${id}-title`} className="scroll-mt-20 overflow-hidden rounded-3xl bg-background shadow-soft">
      <header className="border-b bg-kaspi/5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static SVG */}
          <img src="/brand/kaspi.svg" alt="Kaspi.kz" width={141} height={33} className="h-8 w-auto" />
          <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium", status.tone)}>
            <status.Icon className="size-4" />
            {status.label}
          </span>
        </div>
        <h2 id={`${id}-title`} className="mt-4 text-lg font-semibold">
          {t.title}
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{t.hint}</p>
      </header>

      <div className="grid gap-7 p-5 sm:p-6">
        <Step n={1} title={t.step1} titleId={`${id}-price`}>
          <div className="relative max-w-52">
            <input
              className={cn(inputCls, "pr-9 text-base font-medium tabular-nums")}
              inputMode="numeric"
              aria-labelledby={`${id}-price`}
              value={form.price}
              onChange={(e) => set({ price: digits(e.target.value) })}
            />
            <span aria-hidden className="pointer-events-none absolute top-1 right-3 flex h-11 items-center text-muted-foreground">
              ₸
            </span>
          </div>
        </Step>

        <Step n={2} title={t.step2} hint={t.step2Hint}>
          <div className="grid gap-3 md:grid-cols-2">
            <Way icon={<SmartphoneIcon className="size-5" />} title={t.phoneTitle} forWhom={t.phoneFor} hint={t.phoneHint} filled={!!phone}>
              <input
                className={inputCls}
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                aria-label={t.phone}
                placeholder="+7 7__ ___ __ __"
                value={form.phone}
                onChange={(e) => set({ phone: e.target.value })}
              />
              {consent && (
                <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={agree}
                    aria-invalid={state.kind === "consent"}
                    onChange={(e) => {
                      setAgree(e.target.checked);
                      setState({ kind: "idle" });
                    }}
                    className="mt-0.5 size-5 shrink-0 accent-brand"
                  />
                  <span>
                    {t.consent}
                    <span className="block text-xs text-muted-foreground">{t.consentHint}</span>
                  </span>
                </label>
              )}
              {state.kind === "consent" && <Problem>{t.needConsent}</Problem>}
              {profile.kaspiPhone && !profile.kaspiPhoneShown && state.kind !== "consent" && (
                <p className="mt-2 rounded-xl bg-sun-soft px-3 py-2 text-sm">{t.hidden}</p>
              )}
            </Way>

            <Way icon={<LinkIcon className="size-5" />} title={t.payTitle} forWhom={t.payFor} hint={t.payHint} filled={!!url}>
              <input
                className={inputCls}
                type="url"
                inputMode="url"
                aria-label={t.payUrl}
                aria-invalid={state.kind === "url"}
                placeholder="https://pay.kaspi.kz/…"
                value={form.url}
                onChange={(e) => set({ url: e.target.value })}
              />
              {state.kind === "url" && <Problem>{t.badUrl}</Problem>}
            </Way>
          </div>
        </Step>

        <Step n={3} title={t.step3}>
          {/* The same look as the payment block inside a booked lesson (live/my-lessons.tsx). A picture, not controls. */}
          <div className="rounded-2xl bg-page p-4 text-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-medium">{t.payTo}</span>
              {price !== null ? (
                <span className="text-base font-semibold">{price.toLocaleString("ru-RU")} ₸</span>
              ) : (
                <span className="text-muted-foreground">{t.noPrice}</span>
              )}
            </div>
            {showPhone || url ? (
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                {showPhone && (
                  <span className="inline-flex flex-wrap items-center gap-x-2">
                    <span className="text-muted-foreground">{t.transfer}</span>
                    <b className="font-semibold tabular-nums">{phone}</b>
                    <CopyIcon aria-hidden className="size-4 text-muted-foreground" />
                  </span>
                )}
                {url && <span className={cn(buttonVariants({ variant: "outline" }), "pointer-events-none h-9 px-4")}>{t.payButton}</span>}
              </div>
            ) : (
              <p className="mt-2 text-muted-foreground">{t.empty}</p>
            )}
          </div>
          <p className="mt-2 flex items-start gap-1.5 text-xs text-muted-foreground">
            <LockIcon aria-hidden className="mt-px size-3.5 shrink-0" />
            {t.privacy}
          </p>
        </Step>

        <div className="flex flex-wrap items-center gap-3">
          <button className={cn(buttonVariants(), "h-11 px-6")} disabled={!dirty || state.kind === "saving"} onClick={save}>
            {state.kind === "saving" && <Loader2Icon className="size-4 animate-spin" />}
            {t.save}
          </button>
          <p role="status" className={cn("text-sm", state.kind === "error" ? "text-destructive" : state.kind === "saved" ? "text-success" : "text-muted-foreground")}>
            {state.kind === "error" ? state.text : state.kind === "saved" ? t.saved : dirty ? t.unsaved : null}
          </p>
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, titleId, hint, children }: { n: number; title: string; titleId?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="flex items-center gap-2.5 font-semibold">
        <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft text-sm text-brand-dark">
          {n}
        </span>
        <span id={titleId}>{title}</span>
      </h3>
      {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Way({ icon, title, forWhom, hint, filled, children }: { icon: ReactNode; title: string; forWhom: string; hint: string; filled: boolean; children: ReactNode }) {
  return (
    <div className={cn("min-w-0 rounded-2xl border p-4 transition-colors", filled && "border-mint bg-mint-soft/30")}>
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-kaspi/10 text-kaspi">
          {icon}
        </span>
        <div className="min-w-0">
          <h4 className="text-sm font-semibold">{title}</h4>
          <p className="text-xs text-muted-foreground">{forWhom}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-muted-foreground">{hint}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Problem({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="mt-2 text-sm text-destructive">
      {children}
    </p>
  );
}
