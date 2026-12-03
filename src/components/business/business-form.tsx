"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import { Field, FormError, FormSuccess } from "@/components/auth/fields";

/** Company request form. Demo only: nothing is sent until a backend exists. */
export function BusinessForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.business.form;
  const [size, setSize] = useState(f.sizes[0]);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (!get("company") || !get("name") || (!get("email") && !get("phone")) || !consent) {
      setError(f.required);
      return;
    }
    setError(null);
    setDone(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="company" label={f.company} autoComplete="organization" />
        <Field id="name" label={f.name} autoComplete="name" />
        <Field id="role" label={f.role} autoComplete="organization-title" />
        <Field id="email" label={f.email} type="email" autoComplete="email" />
        <Field id="phone" label={f.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" />
        <div className="space-y-1.5">
          <Label>{f.size}</Label>
          <div role="radiogroup" aria-label={f.size} className="grid grid-cols-4 gap-1 rounded-full bg-muted p-1 text-sm font-medium">
            {f.sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={cn(
                  "rounded-full py-2",
                  size === s ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="goal">{f.goal}</Label>
        <textarea
          id="goal"
          name="goal"
          rows={3}
          placeholder={f.goalPlaceholder}
          className="w-full rounded-xl border border-input bg-transparent px-3 py-2.5 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
        />
      </div>

      <div className="flex items-start gap-3 text-sm">
        <Checkbox id="b2b-consent" checked={consent} onCheckedChange={(v) => setConsent(v === true)} className="mt-0.5" />
        <Label htmlFor="b2b-consent" className="leading-snug font-normal">
          <span>
            {f.consent} —{" "}
            <Link href={href(lang, "/legal/privacy")} target="_blank" className="text-brand hover:underline">
              {dict.legal.docs.privacy.title.toLowerCase()}
            </Link>
          </span>
        </Label>
      </div>

      <FormError message={error} />
      <FormSuccess message={done ? f.done : null} />

      <Button type="submit" size="xl" className="w-full sm:w-auto">
        {f.submit}
      </Button>
    </form>
  );
}
