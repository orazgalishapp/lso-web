"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type SignedIn } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Field, FormError, FormSuccess } from "./fields";
import { afterSignIn, welcome } from "./code-form";

export function LoginForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const router = useRouter();
  // Email only for now (SMS sign-in is switched off on the API).
  const method = "email" as const;
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const contact = String(data.get(method) ?? "").trim();
    if (!contact || !data.get("password")) {
      setError(a.required);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      // Email + password: signed in at once (the session cookie comes with the answer).
      const res = await api<SignedIn>("/auth/email/login", { body: { email: contact, password: String(data.get("password")) } });
      setDone(welcome(res, lang));
      router.push(afterSignIn(res, lang));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field id="email" label={a.email} type="email" autoComplete="email" />
      <Field id="password" label={a.password} type="password" autoComplete="current-password" />
      <Link href={href(lang, "/reset")} className="-mt-2 inline-flex min-h-11 items-center self-start text-sm font-medium text-brand hover:underline">
        {a.forgot}
      </Link>
      <FormError message={error} />
      <FormSuccess message={done} />
      <Button type="submit" size="xl" className="w-full" disabled={busy}>
        {busy ? "…" : a.login}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {a.noAccount}{" "}
        <Link href={href(lang, "/signup")} className="font-medium text-brand hover:underline">
          {a.signupLink}
        </Link>
      </p>
      <p className="text-center text-xs text-muted-foreground">{dict.auth.socialSoon}</p>
    </form>
  );
}
