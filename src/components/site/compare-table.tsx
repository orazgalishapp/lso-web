"use client";

import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";

/** «Сравнить подробно» — collapsed by default so the page stays short on phones. */
export function CompareTable({ dict }: { dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const p = dict.pricing;

  return (
    <div className="mt-12">
      <Button variant="outline" size="xl" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? p.compareHide : p.compareShow}
        <ChevronDownIcon className={cn("transition-transform", open && "rotate-180")} />
      </Button>
      {open && (
        <div className="mt-5 overflow-x-auto rounded-3xl bg-background shadow-soft">
          <table className="w-full min-w-[36rem] text-sm">
            <caption className="sr-only">{p.compareTitle}</caption>
            <thead>
              <tr className="border-b bg-muted/60 text-left">
                <th scope="col" className="p-4 font-medium text-muted-foreground" />
                {dict.plans.items.map((plan) => (
                  <th key={plan.id} scope="col" className="p-4 font-semibold">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {p.compareRows.map((row) => (
                <tr key={row.label} className="border-b last:border-0">
                  <th scope="row" className="p-4 text-left font-medium">
                    {row.label}
                  </th>
                  {row.values.map((v, i) => (
                    <td
                      key={i}
                      className={cn("p-4", v === "✓" && "font-semibold text-success", v === "—" && "text-muted-foreground")}
                    >
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
