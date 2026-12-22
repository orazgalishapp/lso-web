"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { FormError } from "@/components/auth/fields";
import { Button } from "@/components/ui/button";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

type Languages = Schemas["StudentLanguages"];
type Spoken = Languages["spokenLanguages"][number];
const SPOKEN: Spoken[] = ["kk", "ru", "en", "uz", "ky", "tr", "zh"];

const chip = (on: boolean) =>
  cn("min-h-11 rounded-full border px-4 text-sm font-medium", on ? "border-brand bg-brand-soft text-brand-dark" : "text-muted-foreground hover:bg-muted");

/** Student profile: the language lessons are explained in, and the languages the student speaks. */
export function StudentLanguages({ lang, t }: { lang: Locale; t: Dictionary["settings"] }) {
  const p = t.profile;
  const [value, setValue] = useState<Languages | null>(null);
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api<Languages>("/me/languages").then(setValue, (err) => setError(errorText(err, lang)));
  }, [lang]);

  const change = (patch: Partial<Languages>) => {
    setValue((v) => v && { ...v, ...patch });
    setState("idle");
  };
  async function save() {
    if (!value) return;
    setState("saving");
    setError(null);
    try {
      setValue(await api<Languages>("/me/languages", { method: "PUT", body: value }));
      setState("saved");
    } catch (err) {
      setError(errorText(err, lang));
      setState("idle");
    }
  }

  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6">
      <h2 className="font-semibold">{p.languages}</h2>
      {value && (
        <>
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-medium">{p.explainLang}</legend>
            <div className="flex flex-wrap gap-2">
              {(["kk", "ru"] as const).map((l) => (
                <button key={l} type="button" aria-pressed={value.explainLang === l} className={chip(value.explainLang === l)} onClick={() => change({ explainLang: l })}>
                  {p.langs[l]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-4">
            <legend className="mb-2 text-sm font-medium">{p.spoken}</legend>
            <div className="flex flex-wrap gap-2">
              {SPOKEN.map((l) => {
                const on = value.spokenLanguages.includes(l);
                return (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={on}
                    className={chip(on)}
                    onClick={() => change({ spokenLanguages: on ? value.spokenLanguages.filter((x) => x !== l) : [...value.spokenLanguages, l] })}
                  >
                    {p.langNames[l]}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <Button size="lg" className="mt-5" disabled={state === "saving"} onClick={save}>
            {p.save}
          </Button>
          {state === "saved" && (
            <p role="status" className="mt-2 text-sm text-success">
              ✓ {t.saved}
            </p>
          )}
        </>
      )}
      <FormError message={error} />
    </section>
  );
}
