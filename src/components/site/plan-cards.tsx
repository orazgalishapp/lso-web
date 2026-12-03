"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import { formatTenge } from "@/lib/format";

const QUARTER_DISCOUNT = 0.85;

export function PlanCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const [quarterly, setQuarterly] = useState(false);
  const p = dict.plans;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <div role="radiogroup" className="inline-flex rounded-full bg-background p-1 text-sm font-medium shadow-soft">
          {[false, true].map((q) => (
            <button
              key={String(q)}
              type="button"
              role="radio"
              aria-checked={quarterly === q}
              onClick={() => setQuarterly(q)}
              className={cn(
                "rounded-full px-4 py-2 transition-colors",
                quarterly === q ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {q ? p.quarterly : p.monthly}
              {q && (
                <span className={cn("ml-1.5 rounded px-1 text-xs", quarterly ? "bg-white/20" : "bg-sun-soft text-foreground")}>
                  {p.quarterlySave}
                </span>
              )}
            </button>
          ))}
        </div>
        <span className="text-sm text-muted-foreground">{dict.common.testPrices}</span>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {p.items.map((plan) => {
          const featured = plan.id === "hybrid";
          const price = quarterly ? plan.price * QUARTER_DISCOUNT : plan.price;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-3xl bg-background shadow-soft p-6",
                featured && "border-brand shadow-[0_0_0_1px_var(--brand)]",
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-sun px-3 py-0.5 text-xs font-semibold">
                  {p.popular}
                </span>
              )}
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.text}</p>
              <p className="mt-5 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatTenge(price)} {dict.common.currency}
                </span>
                <span className="text-sm text-muted-foreground">{plan.unit}</span>
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={`${href(lang, "/signup")}?plan=${plan.id}`}
                className={cn(buttonVariants({ variant: featured ? "default" : "outline", size: "xl" }), "mt-6 w-full")}
              >
                {p.choose}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
