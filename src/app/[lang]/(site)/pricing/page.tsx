import type { Metadata } from "next";
import Link from "next/link";
import { Building2Icon, CheckIcon, GiftIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { PageHero, Section } from "@/components/site/section";
import { PlanCards } from "@/components/site/plan-cards";
import { FaqList } from "@/components/site/faq-list";
import { CompareTable } from "@/components/site/compare-table";
import { BusinessPlans } from "@/components/business/business-plans";

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).pricing.title };
}

export default async function PricingPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const p = dict.pricing;

  return (
    <>
      <PageHero title={p.title} text={p.subtitle} />
      <Section className="pt-12">
        <PlanCards lang={lang} dict={dict} />

        <div className="mt-8 flex flex-col gap-5 rounded-3xl border border-dashed border-brand/40 bg-brand-soft/60 p-6 sm:flex-row sm:items-center">
          <div className="grid size-12 shrink-0 place-items-center rounded-xl bg-background text-brand">
            <GiftIcon className="size-6" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold">{p.freeTitle}</h2>
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground">
              {p.free.map((f) => (
                <li key={f} className="flex items-center gap-1.5">
                  <CheckIcon className="size-4 text-success" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Link href={href(lang, "/signup")} className={buttonVariants({ size: "xl" })}>
            {p.tryFree}
          </Link>
        </div>

        <CompareTable dict={dict} />

        <div id="business" className="mt-16 scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-sm font-medium text-brand-dark shadow-soft">
                <Building2Icon className="size-4" />
                B2B
              </span>
              <h2 className="text-3xl font-semibold tracking-tight">{dict.business.pricingTeaserTitle}</h2>
              <p className="max-w-2xl text-muted-foreground">{dict.business.pricingTeaserText}</p>
            </div>
            <Link href={href(lang, "/business")} className="text-sm font-medium text-brand hover:underline">
              {dict.business.navLabel} →
            </Link>
          </div>
          <BusinessPlans dict={dict} requestHref={`${href(lang, "/business")}#request`} />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{p.paymentTitle}</h2>
            <div className="flex gap-3">
              {p.payment.map((m, i) => (
                <span
                  key={m}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm font-semibold",
                    i === 0 ? "bg-kaspi text-white" : "border bg-background",
                  )}
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{p.faqTitle}</h2>
            <FaqList items={p.faq} />
          </div>
        </div>
      </Section>
    </>
  );
}
