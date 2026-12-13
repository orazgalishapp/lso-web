import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, DownloadIcon, FileTextIcon } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { isLegalSlug, legalSlugs } from "@/lib/legal";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return legalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isLegalSlug(slug)) return {};
  return pageMeta(`/legal/${slug}`, (await getDictionary()).legal.docs[slug].title);
}

export default async function LegalPage({ params }: PageProps<"/[lang]/legal/[slug]">) {
  const { slug } = await params;
  if (!isLegalSlug(slug)) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();
  const l = dict.legal;
  const doc = l.docs[slug];

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[16rem_1fr]">
      <nav aria-label={l.title}>
        <p className="mb-3 text-sm font-semibold">{l.title}</p>
        <ul className="space-y-1 text-sm">
          {legalSlugs.map((s) => (
            <li key={s}>
              <Link
                href={href(lang, `/legal/${s}`)}
                aria-current={s === slug ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2",
                  s === slug ? "bg-brand-soft font-medium text-brand-dark" : "text-muted-foreground hover:bg-background",
                )}
              >
                {l.docs[s].title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <article className="rounded-3xl bg-background shadow-soft p-6 sm:p-10">
        <div className="mb-8 flex flex-wrap gap-2">
          <Link href={href(lang)} className={buttonVariants({ variant: "ghost", size: "lg" })}>
            <ArrowLeftIcon />
            {dict.common.back}
          </Link>
          <Button variant="outline" size="lg" disabled>
            <DownloadIcon />
            {l.download} · {l.soon}
          </Button>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{doc.title}</h1>
        <p className="mt-4 flex gap-2 rounded-xl bg-sun-soft p-4 text-sm">
          <FileTextIcon className="mt-0.5 size-4 shrink-0" />
          {l.draft}
        </p>
        <h2 className="mt-8 mb-3 font-semibold">{l.contains}</h2>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground">
          {doc.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </article>
    </div>
  );
}
