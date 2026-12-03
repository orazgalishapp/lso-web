"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { Field, FormError, FormSuccess } from "./fields";

export function ResetForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = String(new FormData(e.currentTarget).get("contact") ?? "").trim();
    if (!value) {
      setError(a.required);
      return;
    }
    setError(null);
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <Field id="contact" label={a.resetField} autoComplete="username" />
      <FormError message={error} />
      <FormSuccess message={sent ? a.resetSent : null} />
      <Button type="submit" size="xl" className="w-full">
        {a.resetSend}
      </Button>
      <Link href={href(lang, "/login")} className="block text-center text-sm font-medium text-brand hover:underline">
        {dict.common.back}
      </Link>
    </form>
  );
}
