import Link from "next/link";
import { Building2Icon, CheckIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/ru";
import { formatTenge } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Per-employee B2B tariffs. Used on /business and as a block on /pricing. */
export function BusinessPlans({ dict, requestHref }: { dict: Dictionary; requestHref: string }) {
  const b = dict.business;
  return (
    <div className="space-y-5">
      <p className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
        <span>{b.plansNote}</span>
        <span>{dict.common.testPrices}</span>
      </p>
      <div className="grid gap-5 md:grid-cols-3">
        {b.plans.map((plan) => {
          const featured = plan.id === "team-tutor";
          const enterprise = plan.price === 0;
          return (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-3xl p-6 shadow-soft",
                enterprise ? "bg-foreground text-white" : "bg-background",
                featured && "shadow-[0_0_0_2px_var(--brand)]",
              )}
            >
              {featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-sun px-3 py-0.5 text-xs font-semibold text-foreground">
                  {b.popular}
                </span>
              )}
              <div className="flex items-center gap-2">
                {enterprise && <Building2Icon className="size-5 text-sun" />}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
              </div>
              <p className={cn("mt-1 text-sm", enterprise ? "text-white/70" : "text-muted-foreground")}>{plan.min}</p>
              <p className="mt-5 flex flex-wrap items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">
                  {enterprise ? b.onRequest : `${formatTenge(plan.price)} ${dict.common.currency}`}
                </span>
                {!enterprise && <span className="text-sm text-muted-foreground">{b.perSeat}</span>}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckIcon className={cn("mt-0.5 size-4 shrink-0", enterprise ? "text-sun" : "text-success")} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={requestHref}
                className={cn(
                  buttonVariants({ variant: featured ? "default" : enterprise ? "sun" : "outline", size: "xl" }),
                  "mt-6 w-full",
                )}
              >
                {b.choose}
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
