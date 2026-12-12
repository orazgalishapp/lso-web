"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, savePendingChallenge, type Challenge } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Field, FormError, Segmented } from "./fields";

/** Sign-up is open from 16 (decided 2026-12-12); the API checks the same rule by Almaty date (`under_16`). */
const MIN_AGE = 16;
function isOldEnough(birthDate: string) {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return false;
  const now = new Date();
  const age =
    now.getFullYear() -
    birth.getFullYear() -
    (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0);
  return age >= MIN_AGE;
}

export function SignupForm({
  lang,
  dict,
  plan,
  afterTest,
  asTutor = false,
}: {
  lang: Locale;
  dict: Dictionary;
  plan?: string;
  afterTest: boolean;
  /** Teacher sign-up (from «Преподаватели» → «Стать преподавателем»): the account gets the tutor role. */
  asTutor?: boolean;
}) {
  const a = dict.auth;
  const router = useRouter();
  // Email only for now (decided 2026-12-11; SMS is switched off on the API: PHONE_AUTH=off).
  const method = "email" as const;
  const [explain, setExplain] = useState<Locale>(lang);
  const [consentData, setConsentData] = useState(false);
  const [consentOffer, setConsentOffer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const planName = dict.plans.items.find((p) => p.id === plan)?.name;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const contact = String(data.get(method) ?? "").trim();
    const birth = String(data.get("birth") ?? "");

    if (!String(data.get("name") ?? "").trim() || !contact || !birth || !consentData || !consentOffer) {
      setError(a.required);
      return;
    }
    if (!isOldEnough(birth)) {
      setError(a.under16);
      return;
    }
    const password = String(data.get("password") ?? "");
    if (password.length < 8) {
      setError(errorText(new ApiError(400, "password_weak"), lang));
      return;
    }
    setBusy(true);
    try {
      // Current versions of the documents the person agrees to (the server refuses outdated ones).
      const { items } = await api<{ items: { kind: string; version: string }[] }>("/legal/documents");
      const accepted = items.filter((d) => ["personal_data", "offer", "rules"].includes(d.kind)).map((d) => ({ kind: d.kind, version: d.version }));
      const profile = {
        displayName: String(data.get("name")).trim(),
        birthDate: birth,
        explainLang: explain,
        uiLang: lang,
        acceptedDocuments: accepted,
        marketingOptIn: false,
        intent: asTutor
          ? { role: "tutor" }
          : { ...(plan ? { planCode: plan } : {}), ...(afterTest ? { next: "test" } : {}) },
      };
      // A code by email; the account (with this password) appears only after the code.
      const challenge = await api<Challenge>("/auth/email/signup", { body: { email: contact, password, profile } });
      // Keep the contact out of the URL; the code screen reads it from this tab only.
      savePendingChallenge({ ...challenge, contact });
      router.push(href(lang, "/signup/code"));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {asTutor && (
        <div className="rounded-2xl bg-brand-soft p-4 text-sm text-brand-dark">
          {lang === "kk"
            ? "Оқытушы аккаунты. Тіркелген соң профильді толтырыңыз: сабақ бағасы, Kaspi нөмірі немесе Kaspi Pay сілтемесі, кесте. Әкімші тексеріп, мақұлдаған соң оқушылар сізді каталогтан көреді."
            : "Аккаунт преподавателя. После регистрации заполните профиль: цена урока, номер Kaspi или ссылка Kaspi Pay, расписание. После проверки администратором ученики увидят вас в каталоге."}
        </div>
      )}
      {!asTutor && (planName || afterTest) && (
        <div className="flex flex-wrap gap-2 text-sm">
          {planName && (
            <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-dark">
              {a.selectedPlan}: {planName}
            </span>
          )}
          {afterTest && <span className="rounded-full bg-sun-soft px-3 py-1 font-medium">{a.afterTest}</span>}
        </div>
      )}

      <Field id="name" label={a.name} autoComplete="given-name" required />
      <Field id="email" label={a.email} type="email" autoComplete="email" required />
      <Field id="password" label={a.password} type="password" autoComplete="new-password" minLength={8} required />
      <p className="-mt-3 text-xs text-muted-foreground">
        {lang === "kk" ? "Кемінде 8 таңба. Email-ге код жібереміз — растаған соң аккаунт ашылады." : "Минимум 8 символов. Пришлём код на email — после подтверждения аккаунт будет создан."}
      </p>
      <Field id="birth" label={a.birthDate} type="date" autoComplete="bday" required />

      <div className="space-y-1.5">
        <Label>{a.explainLang}</Label>
        <Segmented
          label={a.explainLang}
          value={explain}
          onChange={setExplain}
          options={[
            { value: "kk", label: "Қазақша" },
            { value: "ru", label: "Русский" },
          ]}
        />
      </div>

      <div className="space-y-3 text-sm">
        <Consent id="consent-data" checked={consentData} onChange={setConsentData}>
          {a.consentData} —{" "}
          <Link href={href(lang, "/legal/consent")} className="text-brand underline-offset-2 hover:underline" target="_blank">
            {dict.legal.docs.consent.title.toLowerCase()}
          </Link>
        </Consent>
        <Consent id="consent-offer" checked={consentOffer} onChange={setConsentOffer}>
          {a.consentOffer} —{" "}
          <Link href={href(lang, "/legal/offer")} className="text-brand underline-offset-2 hover:underline" target="_blank">
            {dict.legal.docs.offer.title.toLowerCase()}
          </Link>
        </Consent>
        <Consent id="consent-news">{a.consentNews}</Consent>
      </div>

      <FormError message={error} />

      <Button type="submit" size="xl" className="w-full" disabled={busy}>
        {busy ? "…" : a.createAccount}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {a.haveAccount}{" "}
        <Link href={href(lang, "/login")} className="font-medium text-brand hover:underline">
          {a.loginLink}
        </Link>
      </p>
      {!asTutor && (
        <p className="text-center text-sm text-muted-foreground">
          {lang === "kk" ? "Оқытушысыз ба?" : "Вы преподаватель?"}{" "}
          <Link href={`${href(lang, "/signup")}?role=tutor`} className="font-medium text-brand hover:underline">
            {lang === "kk" ? "Оқытушы ретінде тіркелу" : "Зарегистрироваться как преподаватель"}
          </Link>
        </p>
      )}
    </form>
  );
}

function Consent({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked?: boolean;
  onChange?: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onChange ? (v) => onChange(v === true) : undefined}
        className="mt-0.5"
      />
      <Label htmlFor={id} className="leading-snug font-normal">
        <span>{children}</span>
      </Label>
    </div>
  );
}
