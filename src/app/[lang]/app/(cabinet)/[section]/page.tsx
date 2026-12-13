import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConstructionIcon } from "lucide-react";
import { href } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { buttonVariants } from "@/components/ui/button";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

/** Menu sections that are not built yet → «Скоро» page. Slug → key in dict.app.nav. */
const SECTIONS = {
  "ai-teacher": "aiTeacher",
  messages: "messages",
  notifications: "notifications",
} as const;

type Slug = keyof typeof SECTIONS;
const isSection = (s: string): s is Slug => s in SECTIONS;

export function generateStaticParams() {
  return Object.keys(SECTIONS).map((section) => ({ section }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/app/[section]">): Promise<Metadata> {
  const { section } = await params;
  const dict = await getDictionary();
  return { title: isSection(section) ? dict.app.nav[SECTIONS[section]] : dict.app.soon.title };
}

export default function SoonPage({ params }: PageProps<"/[lang]/app/[section]">) {
  // The section comes from the URL, so it is read inside Suspense to keep navigation instant.
  return (
    <Suspense fallback={null}>
      <Soon params={params} />
    </Suspense>
  );
}

async function Soon({ params }: { params: PageProps<"/[lang]/app/[section]">["params"] }) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const lang = await getLocale();
  const dict = await getDictionary();
  const s = dict.app.soon;

  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-2xl bg-sun-soft text-warning">
        <ConstructionIcon className="size-7" />
      </div>
      <h1 className="mt-5 text-2xl font-semibold">{dict.app.nav[SECTIONS[section]]}</h1>
      <p className="mt-2 text-muted-foreground">
        <span className="font-medium text-foreground">{s.title}.</span> {s.sections[SECTIONS[section]]}
      </p>
      {section === "notifications" ? (
        <Link href={`${href(lang, "/app/settings")}?tab=notifications`} className={`${buttonVariants({ size: "xl" })} mt-8`}>
          {s.settings}
        </Link>
      ) : (
        <Link href={href(lang, "/app/course")} className={`${buttonVariants({ size: "xl" })} mt-8`}>
          {s.cta}
        </Link>
      )}
    </div>
  );
}
