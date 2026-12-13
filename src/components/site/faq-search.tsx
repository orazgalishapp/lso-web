"use client";

import { useState } from "react";
import { MailIcon, SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { Dictionary } from "@/i18n/ru";
import { FaqList } from "./faq-list";

export function FaqSearch({ dict }: { dict: Dictionary }) {
  const f = dict.faq;
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const groups = f.groups
    .map((g) => ({
      ...g,
      items: g.items.filter((i) => !q || `${i.q} ${i.a}`.toLowerCase().includes(q)),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="grid gap-10 lg:grid-cols-[14rem_1fr]">
      <nav className="hidden lg:block">
        <ul className="sticky top-24 space-y-1 text-sm">
          {f.groups.map((g) => (
            <li key={g.title}>
              <a href={`#${slug(g.title)}`} className="block rounded-lg px-3 py-2 text-muted-foreground hover:bg-background hover:text-foreground">
                {g.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-10">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={f.search}
            aria-label={f.search}
            className="h-12 rounded-xl bg-background pl-12 text-base"
          />
        </div>

        {groups.length === 0 && <p className="text-muted-foreground">{f.empty}</p>}

        {groups.map((g) => (
          <section key={g.title} id={slug(g.title)} className="scroll-mt-24 space-y-4">
            <h2 className="text-xl font-semibold">{g.title}</h2>
            <FaqList items={g.items} />
          </section>
        ))}

        <div className="flex flex-col gap-3 rounded-3xl bg-background shadow-soft p-6 sm:flex-row sm:items-center">
          <MailIcon className="size-6 shrink-0 text-brand" />
          <div>
            <p className="font-semibold">{f.support}</p>
            <p className="text-sm text-muted-foreground">
              {f.supportText}{" "}
              <a href="mailto:hello@uilearn.kz" className="font-medium text-brand hover:underline">
                hello@uilearn.kz
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");
