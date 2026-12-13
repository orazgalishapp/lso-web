import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import {
  ArrowRightIcon,
  BarChart3Icon,
  BriefcaseIcon,
  ClipboardCheckIcon,
  FileTextIcon,
  LockIcon,
  MapPinIcon,
  ReceiptIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import { Section, SectionTitle } from "@/components/site/section";
import { FaqList } from "@/components/site/faq-list";
import { BusinessPlans } from "@/components/business/business-plans";
import { BusinessForm } from "@/components/business/business-form";

const trustIcons = [FileTextIcon, ReceiptIcon, MapPinIcon];
const benefitIcons = [BriefcaseIcon, BarChart3Icon, ClipboardCheckIcon, ReceiptIcon];
const benefitStyles = ["bg-mint-soft text-mint", "bg-ai-soft text-ai", "bg-sun-soft text-warning", "bg-brand-soft text-brand"];

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return pageMeta("/business", dict.business.navLabel, dict.business.subtitle);
}

export default async function BusinessPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const b = dict.business;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-page">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_240px_at_10%_20%,var(--brand-soft),transparent),radial-gradient(460px_260px_at_90%_10%,var(--mint-soft),transparent)]"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-background px-3.5 py-1 text-sm font-medium text-brand-dark shadow-soft">
              {b.badge}
            </span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{b.title}</h1>
            <p className="max-w-xl text-lg text-muted-foreground">{b.subtitle}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="#request" className={buttonVariants({ size: "xl" })}>
                {b.ctaRequest}
                <ArrowRightIcon />
              </Link>
              <Link href="#plans" className={buttonVariants({ variant: "outline", size: "xl" })}>
                {b.ctaPricing}
              </Link>
            </div>
            <ul className="flex flex-col gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:gap-5">
              {b.trust.map((t, i) => {
                const Icon = trustIcons[i];
                return (
                  <li key={t} className="flex items-center gap-2">
                    <Icon className="size-4 text-brand" />
                    {t}
                  </li>
                );
              })}
            </ul>
          </div>
          <HrReport dict={dict} />
        </div>
      </section>

      {/* Benefits */}
      <Section>
        <SectionTitle title={b.benefitsTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {b.benefits.map((item, i) => {
            const Icon = benefitIcons[i];
            return (
              <div key={item.title} className="rounded-3xl bg-background p-6 shadow-soft">
                <div className={cn("mb-4 grid size-12 place-items-center rounded-2xl", benefitStyles[i])}>
                  <Icon className="size-6" />
                </div>
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Steps + industries */}
      <Section className="bg-background">
        <SectionTitle title={b.stepsTitle} />
        <ol className="grid gap-5 md:grid-cols-4">
          {b.steps.map((s, i) => (
            <li key={s.title} className="rounded-3xl bg-page p-6">
              <span className="mb-4 grid size-10 place-items-center rounded-full bg-brand text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <h3 className="mb-4 font-semibold">{b.industriesTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {b.industries.map((x) => (
              <li key={x} className="rounded-full bg-page px-4 py-2 text-sm">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Plans */}
      <Section id="plans">
        <SectionTitle title={b.plansTitle} className="mb-6" />
        <BusinessPlans dict={dict} requestHref="#request" />
      </Section>

      {/* Privacy note + FAQ */}
      <Section className="bg-background">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight">{b.faqTitle}</h2>
            <p className="flex gap-3 rounded-3xl bg-ai-soft p-5 text-sm">
              <LockIcon className="mt-0.5 size-5 shrink-0 text-ai" />
              {b.reportText}
            </p>
          </div>
          <FaqList items={b.faq} />
        </div>
      </Section>

      {/* Request form */}
      <Section id="request">
        <div className="grid gap-10 rounded-3xl bg-background p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_1.7fr]">
          <div className="space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight">{b.formTitle}</h2>
            <p className="text-muted-foreground">{b.formText}</p>
            <p className="rounded-2xl bg-sun-soft p-3 text-sm">{b.hrSoon}</p>
          </div>
          <BusinessForm lang={lang} dict={dict} />
        </div>
      </Section>
    </>
  );
}

/** Sample HR dashboard card (no real people). */
function HrReport({ dict }: { dict: Dictionary }) {
  const r = dict.business.report;
  const stats = [
    { value: "24", label: r.people },
    { value: "87%", label: r.active },
    { value: "A2+", label: r.avgLevel },
    { value: "312", label: r.hours },
  ];
  return (
    <div className="rounded-3xl bg-background p-5 shadow-xl shadow-brand/10">
      <div className="mb-4 flex items-center justify-between">
        <p className="flex items-center gap-2 font-semibold">
          <BarChart3Icon className="size-4 text-brand" />
          {r.heading}
        </p>
        <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">{r.sample}</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-page p-3">
            <p className="text-xl font-semibold">{s.value}</p>
            <p className="text-[11px] leading-tight text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>
      <table className="mt-4 w-full text-left text-sm">
        <thead>
          <tr className="text-xs text-muted-foreground">
            {r.columns.map((c) => (
              <th key={c} className="pb-2 font-medium">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {r.rows.map((row) => (
            <tr key={row.name} className="border-t">
              <td className="py-2.5">{row.name}</td>
              <td className="py-2.5 font-medium">{row.level}</td>
              <td className="py-2.5">
                <div className="h-2 w-16 overflow-hidden rounded-full bg-muted sm:w-20">
                  <div className="h-full rounded-full bg-brand" style={{ width: `${row.progress}%` }} />
                </div>
              </td>
              <td className="py-2.5 text-xs text-muted-foreground">{row.activity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
