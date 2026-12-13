import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { Building2Icon } from "lucide-react";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { PageHero, Section } from "@/components/site/section";
import { PlanCards } from "@/components/site/plan-cards";
import { FaqList } from "@/components/site/faq-list";
import { CompareTable } from "@/components/site/compare-table";
import { BusinessPlans } from "@/components/business/business-plans";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDictionary();
  return pageMeta("/pricing", d.pricing.title, d.pricing.subtitle);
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
            <Link href={href(lang, "/business")} className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline">
              {dict.business.navLabel} →
            </Link>
          </div>
          <BusinessPlans dict={dict} requestHref={`${href(lang, "/business")}#request`} />
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold">{p.paymentTitle}</h2>
            <ul className="grid gap-3">
              {p.payment.map((m, i) => (
                <li key={m.who} className="rounded-2xl bg-background p-4 shadow-soft">
                  <p className={cn("font-semibold", i === 0 && "text-kaspi")}>{m.who}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{m.how}</p>
                </li>
              ))}
            </ul>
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
