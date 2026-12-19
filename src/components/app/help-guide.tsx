"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/config";
import { HELP } from "@/content/guide";
import { cn } from "@/lib/utils";
import { GuideReplayButton } from "./guide-tour";
import { isTutor, useSession } from "./session";

type Tab = "student" | "tutor";

/** Written guide by role; opens on the signed-in person's own role, the other tab is one click away. */
export function HelpGuide({ lang }: { lang: Locale }) {
  const { me } = useSession();
  const t = HELP[lang];
  const [tab, setTab] = useState<Tab>(isTutor(me) ? "tutor" : "student");

  return (
    <div className="mx-auto grid max-w-3xl gap-6">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
        <p className="mt-1 text-muted-foreground">{t.subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div role="tablist" className="flex rounded-full border p-0.5 text-sm font-medium">
          {(["student", "tutor"] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cn(
                "min-h-9 rounded-full px-4 transition-colors",
                tab === k ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {k === "student" ? t.student : t.tutor}
            </button>
          ))}
        </div>
        <div className="ml-auto">
          <GuideReplayButton label={t.replay} />
        </div>
      </div>

      <div className="grid gap-4">
        {t.sections[tab].map((s, n) => (
          <section key={s.title} className="rounded-2xl border bg-background p-5">
            <h2 className="flex items-center gap-3 text-lg font-semibold">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-soft text-sm text-brand-dark">{n + 1}</span>
              {s.title}
            </h2>
            <ol className="mt-3 grid gap-2 pl-11 text-sm leading-relaxed">
              {s.steps.map((step, k) => (
                <li key={k} className="list-decimal marker:text-muted-foreground">{step}</li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
