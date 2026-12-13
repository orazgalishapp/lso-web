"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Field, FormError, FormSuccess } from "@/components/auth/fields";

const TEAM_SIZES = ["5-20", "21-50", "51-200", "200+"] as const;

/** Company request (POST /v1/b2b-leads). Email or phone is enough; the hidden `website` field catches bots. */
export function BusinessForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const f = dict.business.form;
  const [size, setSize] = useState(0);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    if (!get("company") || !get("name") || (!get("email") && !get("phone")) || !consent) {
      setError(f.required);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const docs = await api<{ items: { kind: string; version: string }[] }>("/legal/documents");
      const doc = docs.items.find((d) => d.kind === "b2b_lead_processing");
      const phone = get("phone").replace(/[^\d+]/g, "");
      await api("/b2b-leads", {
        body: {
          companyName: get("company"),
          contactName: get("name"),
          contactRole: get("role") || null,
          email: get("email") || null,
          phone: phone ? (phone.startsWith("+") ? phone : `+${phone.replace(/^8/, "7")}`) : null,
          teamSize: TEAM_SIZES[size],
          goal: get("goal") || null,
          lang,
          acceptedDocument: { kind: "b2b_lead_processing", version: doc?.version ?? "" },
          website: get("website"),
        },
      });
      setDone(true);
      form.reset();
      setConsent(false);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-5" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="company" label={f.company} autoComplete="organization" />
        <Field id="name" label={f.name} autoComplete="name" />
        <Field id="role" label={f.role} autoComplete="organization-title" />
        <Field id="email" label={f.email} type="email" autoComplete="email" />
        <Field id="phone" label={f.phone} type="tel" inputMode="tel" autoComplete="tel" placeholder="+7 7__ ___ __ __" />
        <div className="space-y-1.5">
          <Label>{f.size}</Label>
          <div role="radiogroup" aria-label={f.size} className="grid grid-cols-4 gap-1 rounded-full bg-muted p-1 text-sm font-medium">
            {f.sizes.map((s, i) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === i}
                onClick={() => setSize(i)}
                className={cn(
                  "min-h-11 rounded-full py-2",
                  size === i ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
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

      {/* Bots fill every field; people never see this one. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      <FormError message={error} />
      <FormSuccess message={done ? f.done : null} />

      <Button type="submit" size="xl" className="w-full sm:w-auto" disabled={busy}>
        {f.submit}
      </Button>
    </form>
  );
}
