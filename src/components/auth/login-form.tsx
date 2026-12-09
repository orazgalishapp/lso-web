"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, savePendingChallenge, type Challenge, type SignedIn } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Field, FormError, FormSuccess, Segmented } from "./fields";
import { afterSignIn, welcome } from "./code-form";

export function LoginForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const router = useRouter();
  const [method, setMethod] = useState<"phone" | "email">("phone");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const contact = String(data.get(method) ?? "").trim();
    if (!contact || (method === "email" && !data.get("password"))) {
      setError(a.required);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      if (method === "phone") {
        const challenge = await api<Challenge>("/auth/phone/start", { body: { purpose: "login", phone: contact } });
        savePendingChallenge({ ...challenge, contact });
        router.push(href(lang, "/signup/code"));
      } else {
        // Email + password: signed in at once (the session cookie comes with the answer).
        const res = await api<SignedIn>("/auth/email/login", { body: { email: contact, password: String(data.get("password")) } });
        setDone(welcome(res, lang));
        router.push(afterSignIn(res, lang));
      }
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Segmented
        label={a.loginTitle}
        value={method}
        onChange={setMethod}
        options={[
          { value: "phone", label: a.byPhone },
          { value: "email", label: a.byEmail },
        ]}
      />
      {method === "phone" ? (
        <Field id="phone" label={a.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" />
      ) : (
        <>
          <Field id="email" label={a.email} type="email" autoComplete="email" />
          <Field id="password" label={a.password} type="password" autoComplete="current-password" />
          <Link href={href(lang, "/reset")} className="-mt-2 inline-block text-sm font-medium text-brand hover:underline">
            {a.forgot}
          </Link>
        </>
      )}
      <FormError message={error} />
      <FormSuccess message={done} />
      <Button type="submit" size="xl" className="w-full" disabled={busy}>
        {busy ? "…" : method === "phone" ? a.getCode : a.login}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {a.noAccount}{" "}
        <Link href={href(lang, "/signup")} className="font-medium text-brand hover:underline">
          {a.signupLink}
        </Link>
      </p>
    </form>
  );
}
