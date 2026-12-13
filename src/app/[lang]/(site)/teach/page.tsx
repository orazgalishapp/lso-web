import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { CalendarClockIcon, CheckIcon, ClipboardListIcon, UsersIcon, WalletIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Section, SectionTitle } from "@/components/site/section";
import { FaqList } from "@/components/site/faq-list";

const benefitIcons = [ClipboardListIcon, UsersIcon, WalletIcon, CalendarClockIcon];

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/teach", (await getDictionary()).nav.teach);
}

export default async function TeachPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const t = dict.teach;
  const apply = `${href(lang, "/signup")}?role=tutor`;

  return (
    <>
      <section className="border-b bg-background">
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:px-6 sm:py-20">
          <span className="inline-block rounded-full bg-sun-soft px-3 py-1 text-sm font-medium">{t.badge}</span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">{t.title}</h1>
          <p className="max-w-2xl text-lg text-muted-foreground">{t.subtitle}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={apply} className={buttonVariants({ size: "xl" })}>
              {t.apply}
            </Link>
            <Link href="#plan" className={buttonVariants({ variant: "outline", size: "xl" })}>
              {t.samplePlan}
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <SectionTitle title={t.benefitsTitle} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.benefits.map((b, i) => {
            const Icon = benefitIcons[i];
            return (
              <div key={b.title} className="rounded-3xl bg-background shadow-soft p-6">
                <Icon className="mb-4 size-7 text-brand" />
                <h3 className="font-semibold">{b.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section className="border-y bg-background">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-5 text-2xl font-semibold">{t.reqTitle}</h2>
            <ul className="space-y-3">
              {t.req.map((r) => (
                <li key={r} className="flex gap-3">
                  <CheckIcon className="mt-0.5 size-5 shrink-0 text-success" />
                  {r}
                </li>
              ))}
            </ul>
            <h2 className="mt-10 mb-5 text-2xl font-semibold">{t.rulesTitle}</h2>
            <ul className="space-y-2 text-muted-foreground">
              {t.rules.map((r) => (
                <li key={r}>• {r}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-5 text-2xl font-semibold">{t.stepsTitle}</h2>
            <ol className="space-y-3">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4 rounded-xl bg-page p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-semibold text-white">
                    {i + 1}
                  </span>
                  <span className="font-medium">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <Section id="plan">
        <SectionTitle title={t.samplePlan} />
        <LessonPlanSample />
      </Section>

      <Section className="border-t bg-background">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-5">
            <h2 className="text-2xl font-semibold">{t.faqTitle}</h2>
            <Link href={apply} className={buttonVariants({ size: "xl" })}>
              {t.apply}
            </Link>
          </div>
          <FaqList items={t.faq} />
        </div>
      </Section>
    </>
  );
}

/** 50-minute plan structure 5/10/20/10/5 from docs/02_архитектура.md (lesson content stays in English). */
function LessonPlanSample() {
  const stages = [
    { min: 5, title: "Warm-up", text: "Small talk: “What do you do at work?”" },
    { min: 10, title: "New language", text: "Present Perfect: I have worked here for 3 years." },
    { min: 20, title: "Practice", text: "Role-play: telling a new colleague about your job." },
    { min: 10, title: "Mini-game", text: "Find the mistake — 6 sentences from the student’s error profile." },
    { min: 5, title: "Wrap-up", text: "3 new words go to spaced-repetition review." },
  ];
  return (
    <div className="overflow-hidden rounded-3xl bg-background shadow-soft">
      <div className="flex items-center justify-between border-b bg-muted/60 px-5 py-3 text-sm">
        <span className="font-semibold">A2 · Present Perfect — talking about work</span>
        <span className="text-muted-foreground">50 min</span>
      </div>
      <ol className="divide-y">
        {stages.map((s) => (
          <li key={s.title} className="grid grid-cols-[4.5rem_1fr] gap-4 px-5 py-4 sm:grid-cols-[5rem_10rem_1fr]">
            <span className="font-semibold text-brand">{s.min} min</span>
            <span className="font-medium">{s.title}</span>
            <span className="col-span-2 text-sm text-muted-foreground sm:col-span-1">{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
