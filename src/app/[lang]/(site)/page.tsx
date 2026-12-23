import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  BotIcon,
  Building2Icon,
  CreditCardIcon,
  MapPinIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  VideoIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { sampleTutors } from "@/lib/tutors";
import { cn } from "@/lib/utils";
import { AiBadge, Section, SectionTitle } from "@/components/site/section";
import { PlanCards } from "@/components/site/plan-cards";
import { FaqList } from "@/components/site/faq-list";
import { DemoGame } from "@/components/site/demo-game";
import { TutorCard } from "@/components/site/tutor-card";
import { InstallButton } from "@/components/site/install-app";
import { GuideTour } from "@/components/app/guide-tour";

const trustIcons = [MapPinIcon, CreditCardIcon, ShieldCheckIcon];
const wayIcons = [VideoIcon, BotIcon, SparklesIcon];
/** Pastel card colours: mint, lavender, peach. */
const wayStyles = [
  { card: "bg-mint-soft", icon: "text-mint" },
  { card: "bg-ai-soft", icon: "text-ai" },
  { card: "bg-sun-soft", icon: "text-warning" },
];

export async function generateMetadata(): Promise<Metadata> {
  return pageMeta("/");
}

export default async function HomePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  const h = dict.home;
  const signupTest = `${href(lang, "/signup")}?next=test`;
  const faqPreview = dict.faq.groups.flatMap((g) => g.items).slice(0, 6);

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-page">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(420px_240px_at_12%_18%,var(--mint-soft),transparent),radial-gradient(460px_260px_at_88%_8%,var(--sun-soft),transparent),radial-gradient(520px_300px_at_50%_100%,var(--ai-soft),transparent)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-12 px-4 py-16 text-center sm:px-6 lg:py-24">
          <div className="flex max-w-3xl flex-col items-center space-y-7">
            <span className="inline-block rounded-full bg-background px-3.5 py-1 text-sm font-medium text-brand-dark shadow-soft">
              {h.badge}
            </span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.6rem] lg:leading-[1.08]">
              {h.title}
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">{h.subtitle}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href={signupTest} className={buttonVariants({ size: "xl" })}>
                {h.ctaTest}
                <ArrowRightIcon />
              </Link>
              <Link href="#how" className={buttonVariants({ variant: "outline", size: "xl" })}>
                {h.ctaHow}
              </Link>
            </div>
            <InstallButton t={dict.install} look="hero" />
            <ul className="flex flex-col items-center gap-3 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-5">
              {h.trust.map((t, i) => {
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
          <ChatPreview dict={dict} />
        </div>
      </section>

      {/* 3. Three ways */}
      <Section>
        <SectionTitle title={h.waysTitle} />
        <div className="grid gap-5 md:grid-cols-3">
          {h.ways.map((w, i) => {
            const Icon = wayIcons[i];
            return (
              <div key={w.title} className={cn("rounded-3xl p-7", wayStyles[i].card)}>
                <div className={cn("mb-5 grid size-12 place-items-center rounded-3xl bg-background", wayStyles[i].icon)}>
                  <Icon className="size-6" />
                </div>
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  {w.title}
                  {i === 1 && <AiBadge label={dict.common.aiLabel} />}
                </h3>
                <p className="mt-2 text-muted-foreground">{w.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 4. How it works */}
      <Section id="how" className="border-y bg-background">
        <SectionTitle title={h.stepsTitle} />
        <ol className="grid gap-5 md:grid-cols-4">
          {h.steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl bg-page p-6">
              <span className="mb-4 grid size-10 place-items-center rounded-full bg-brand text-lg font-semibold text-white">
                {i + 1}
              </span>
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Games & stories */}
      <Section>
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl bg-ai-soft p-8 sm:p-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-sm font-semibold text-ai">
              <SparklesIcon className="size-4" />
              {h.gamesBadge}
            </span>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{h.gamesTitle}</h2>
            <p className="text-lg text-muted-foreground">{h.gamesText}</p>
            <div className="flex flex-col items-start gap-2">
              <DemoGame dict={dict} signupHref={href(lang, "/signup")} />
              <span className="text-sm text-muted-foreground">{h.gamesNote}</span>
            </div>
          </div>
          <GamePreview />
        </div>
      </Section>

      {/* 6. Tutors */}
      <Section className="border-y bg-background">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle title={h.tutorsTitle} text={h.tutorsText} className="mb-0" />
          <Link href={href(lang, "/tutors")} className={buttonVariants({ variant: "outline", size: "lg" })}>
            {h.tutorsAll}
            <ArrowRightIcon />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {sampleTutors.slice(0, 3).map((t, i) => (
            <TutorCard
              key={t.id}
              tutor={t}
              index={i}
              lang={lang}
              dict={dict}
              bookHref={`${href(lang, "/signup")}?next=/app/tutors/${t.id}`}
            />
          ))}
        </div>
      </Section>

      {/* 7. Pricing */}
      <Section id="pricing">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle title={h.pricingTitle} className="mb-0" />
          <Link href={href(lang, "/pricing")} className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline">
            {h.pricingAll} →
          </Link>
        </div>
        <div className="mt-8">
          <PlanCards lang={lang} dict={dict} />
        </div>
      </Section>

      {/* 9. FAQ */}
      <Section className="border-t bg-background">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{h.faqTitle}</h2>
            <Link href={href(lang, "/faq")} className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline">
              {h.faqAll} →
            </Link>
          </div>
          <FaqList items={faqPreview} />
        </div>
      </Section>

      {/* B2B banner */}
      <Section className="pb-0">
        <div className="flex flex-col gap-5 rounded-3xl bg-mint-soft p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-background text-mint">
            <Building2Icon className="size-7" />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold">{dict.business.homeTitle}</h2>
            <p className="mt-1 text-muted-foreground">{dict.business.homeText}</p>
          </div>
          <Link href={href(lang, "/business")} className={buttonVariants({ variant: "outline", size: "xl" })}>
            {dict.business.homeCta}
            <ArrowRightIcon />
          </Link>
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="rounded-3xl bg-brand px-8 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{h.finalTitle}</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-white/85">{h.finalText}</p>
          <Link href={signupTest} className={cn(buttonVariants({ variant: "sun", size: "xl" }), "mt-8 max-w-full max-sm:h-auto max-sm:min-h-12 max-sm:px-4 max-sm:py-2 max-sm:whitespace-normal")}>
            {h.ctaTest}
            <ArrowRightIcon />
          </Link>
        </div>
      </Section>

      {/* First visit: a small corner card offers a 30-second tour of the site. */}
      <GuideTour lang={lang} role="visitor" />
    </>
  );
}

function ChatPreview({ dict }: { dict: Awaited<ReturnType<typeof getDictionary>> }) {
  const c = dict.home.chat;
  return (
    <div className="relative mx-auto w-full max-w-lg rounded-3xl bg-background p-5 text-left shadow-xl shadow-brand/10">
      <div className="mb-4 flex items-center justify-between border-b pb-3">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <BotIcon className="size-4 text-ai" />
          {c.title}
        </p>
        <AiBadge label={dict.common.aiLabel} />
      </div>
      <div className="space-y-3 text-sm">
        <div className="ml-auto w-fit max-w-[85%] rounded-3xl rounded-br-md bg-brand px-4 py-2.5 text-white">
          {c.userMsg}
        </div>
        <div className="max-w-[90%] space-y-2 rounded-3xl rounded-bl-md bg-ai-soft p-4">
          <p className="text-xs font-semibold text-ai">{c.ai}</p>
          <p>
            <span className="text-destructive line-through decoration-2">I have finished</span>{" "}
            <span className="rounded bg-success/15 px-1 font-semibold text-success">I finished</span>
          </p>
          <p className="font-medium">{c.fix}</p>
          <p className="text-muted-foreground">{c.why}</p>
        </div>
        <div className="max-w-[85%] rounded-3xl rounded-bl-md bg-muted px-4 py-2.5">{c.next}</div>
      </div>
    </div>
  );
}

/** Decorative card: a Past Perfect example that is not one of the demo game's questions. */
function GamePreview() {
  return (
    <div aria-hidden className="rotate-1 rounded-3xl bg-background p-5 shadow-lg">
      <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5 font-medium">
          <BookOpenIcon className="size-3.5" /> Past Perfect
        </span>
        <UsersIcon className="size-3.5" />
      </div>
      <p className="rounded-xl bg-muted p-4 text-center font-medium">When we arrived, the film ___ already started.</p>
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-medium">
        <span className="rounded-xl border-2 p-2.5 text-center">has</span>
        <span className="rounded-xl border-2 border-success bg-success/10 p-2.5 text-center text-success">
          had
        </span>
      </div>
    </div>
  );
}
