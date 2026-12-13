import Link from "next/link";
import { CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import { TUTOR_SUBSCRIPTION_KZT, tenge } from "@/lib/prices";

/** Two cards: students learn free, tutors pay the UiLearn subscription (decided 2026-12-11). */
export function PlanCards({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const p = dict.plans;
  const cards = [
    { key: "student", plan: p.student, price: p.student.price, unit: "", cta: href(lang, "/signup"), ctaText: p.student.cta, more: null, featured: true },
    { key: "tutor", plan: p.tutor, price: tenge(TUTOR_SUBSCRIPTION_KZT), unit: p.perMonth, cta: `${href(lang, "/signup")}?role=tutor`, ctaText: p.tutor.cta, more: href(lang, "/teach"), featured: false },
  ];
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {cards.map((c) => (
        <div key={c.key} className={cn("relative flex flex-col rounded-3xl bg-background p-6 shadow-soft", c.featured && "shadow-[0_0_0_1px_var(--brand)]")}>
          <h3 className="text-lg font-semibold">{c.plan.name}</h3>
          <p className="mt-3 flex items-baseline gap-1.5">
            <span className="text-3xl font-semibold tracking-tight">{c.price}</span>
            {c.unit && <span className="text-sm text-muted-foreground">{c.unit}</span>}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">{c.plan.text}</p>
          <ul className="mt-5 flex-1 space-y-2.5 text-sm">
            {c.plan.features.map((f) => (
              <li key={f} className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-success" />
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link href={c.cta} className={cn(buttonVariants({ size: "xl", variant: c.featured ? "default" : "outline" }), "flex-1")}>
              {c.ctaText}
            </Link>
            {c.more && (
              <Link href={c.more} className={buttonVariants({ size: "xl", variant: "ghost" })}>
                {p.tutor.more}
              </Link>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
