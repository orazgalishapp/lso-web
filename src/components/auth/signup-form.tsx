"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { Field, FormError, FormSuccess, Segmented } from "./fields";

export const PHONE_KEY = "lso_signup_phone";

function isAdult(birthDate: string) {
  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return false;
  const now = new Date();
  const age =
    now.getFullYear() -
    birth.getFullYear() -
    (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0);
  return age >= 18;
}

export function SignupForm({
  lang,
  dict,
  plan,
  afterTest,
}: {
  lang: Locale;
  dict: Dictionary;
  plan?: string;
  afterTest: boolean;
}) {
  const a = dict.auth;
  const router = useRouter();
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [explain, setExplain] = useState<Locale>(lang);
  const [consentData, setConsentData] = useState(false);
  const [consentOffer, setConsentOffer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const planName = dict.plans.items.find((p) => p.id === plan)?.name;

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const data = new FormData(e.currentTarget);
    const contact = String(data.get(method) ?? "").trim();
    const birth = String(data.get("birth") ?? "");

    if (!String(data.get("name") ?? "").trim() || !contact || !birth || !consentData || !consentOffer) {
      setError(a.required);
      return;
    }
    if (!isAdult(birth)) {
      setError(a.under18);
      return;
    }
    if (method === "phone") {
      // Keep the number out of the URL; the code screen reads it from this tab only.
      sessionStorage.setItem(PHONE_KEY, contact);
      router.push(href(lang, "/signup/code"));
    } else {
      setDone(a.codeDone);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {(planName || afterTest) && (
        <div className="flex flex-wrap gap-2 text-sm">
          {planName && (
            <span className="rounded-full bg-brand-soft px-3 py-1 font-medium text-brand-dark">
              {a.selectedPlan}: {planName}
            </span>
          )}
          {afterTest && <span className="rounded-full bg-sun-soft px-3 py-1 font-medium">{a.afterTest}</span>}
        </div>
      )}

      <Segmented
        label={a.signupTitle}
        value={method}
        onChange={setMethod}
        options={[
          { value: "phone", label: a.byPhone },
          { value: "email", label: a.byEmail },
        ]}
      />

      <Field id="name" label={a.name} autoComplete="given-name" required />
      {method === "phone" ? (
        <Field id="phone" label={a.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" required />
      ) : (
        <>
          <Field id="email" label={a.email} type="email" autoComplete="email" required />
          <Field id="password" label={a.password} type="password" autoComplete="new-password" minLength={8} required />
        </>
      )}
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
      <FormSuccess message={done} />

      <Button type="submit" size="xl" className="w-full">
        {method === "phone" ? a.getCode : a.createAccount}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {a.haveAccount}{" "}
        <Link href={href(lang, "/login")} className="font-medium text-brand hover:underline">
          {a.loginLink}
        </Link>
      </p>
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
