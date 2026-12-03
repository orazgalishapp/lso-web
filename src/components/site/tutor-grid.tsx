"use client";

import { useState } from "react";
import { InfoIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { sampleTutors } from "@/lib/tutors";
import { cn } from "@/lib/utils";
import { TutorCard } from "./tutor-card";

type LangFilter = "all" | "ru" | "kk";

export function TutorGrid({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.tutors;
  const [langFilter, setLangFilter] = useState<LangFilter>("all");
  const [goal, setGoal] = useState<number | null>(null);

  const list = sampleTutors.filter(
    (tu) =>
      (langFilter === "all" || tu.langs.includes(langFilter)) &&
      (goal === null || tu.goals.includes(goal)),
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
        <FilterGroup label={t.filterLang}>
          {(["all", "kk", "ru"] as const).map((l) => (
            <Chip key={l} active={langFilter === l} onClick={() => setLangFilter(l)}>
              {l === "all" ? t.filterAll : t.langs[l]}
            </Chip>
          ))}
        </FilterGroup>
        <FilterGroup label={t.filterGoal}>
          <Chip active={goal === null} onClick={() => setGoal(null)}>
            {t.filterAll}
          </Chip>
          {t.goals.map((g, i) => (
            <Chip key={g} active={goal === i} onClick={() => setGoal(i)}>
              {g}
            </Chip>
          ))}
        </FilterGroup>
      </div>

      <p className="flex items-start gap-2 rounded-xl bg-sun-soft px-4 py-3 text-sm">
        <InfoIcon className="mt-0.5 size-4 shrink-0" />
        {t.sampleNotice}
      </p>

      {list.length === 0 ? (
        <p className="rounded-3xl bg-background shadow-soft p-10 text-center text-muted-foreground">{t.empty}</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((tu, i) => (
            <TutorCard
              key={tu.id}
              tutor={tu}
              index={i}
              lang={lang}
              dict={dict}
              bookHref={`${href(lang, "/signup")}?next=/app/tutors/${tu.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-medium text-muted-foreground">{label}:</span>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active ? "border-brand bg-brand text-white" : "bg-background hover:border-brand",
      )}
    >
      {children}
    </button>
  );
}
