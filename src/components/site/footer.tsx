import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { legalSlugs } from "@/lib/legal";
import { Logo } from "./logo";

export function SiteFooter({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const product = [
    { href: href(lang, "/tutors"), label: dict.nav.tutors },
    { href: href(lang, "/pricing"), label: dict.nav.pricing },
    { href: href(lang, "/business"), label: dict.nav.business },
    { href: href(lang, "/faq"), label: dict.nav.faq },
    { href: href(lang, "/teach"), label: dict.nav.teach },
  ];

  return (
    <footer className="border-t bg-background">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1.5fr_1fr]">
        <div className="space-y-4">
          <Logo lang={lang} />
          <p className="max-w-xs text-sm text-muted-foreground">{dict.footer.tagline}</p>
          <ul className="flex flex-wrap gap-2 text-xs">
            <li className="rounded-full bg-muted px-2.5 py-1 font-semibold">{dict.footer.adults}</li>
            <li className="rounded-full bg-ai-soft px-2.5 py-1 font-medium text-ai">{dict.footer.aiMarked}</li>
            <li className="rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand-dark">{dict.footer.dataKz}</li>
          </ul>
        </div>
        <FooterList title={dict.footer.product} links={product} />
        <FooterList
          title={dict.footer.docs}
          links={legalSlugs.map((slug) => ({
            href: href(lang, `/legal/${slug}`),
            label: dict.legal.docs[slug].title,
          }))}
        />
        <div className="space-y-3 text-sm">
          <h2 className="font-semibold">{dict.footer.contacts}</h2>
          <p className="text-muted-foreground">hello@lso.kz</p>
        </div>
      </div>
      <div className="border-t py-5 text-center text-xs text-muted-foreground">
        © <CurrentYear /> {dict.footer.rights}
      </div>
    </footer>
  );
}

function FooterList({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div className="space-y-3 text-sm">
      <h2 className="font-semibold">{title}</h2>
      <ul className="space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cached at build/revalidation time: copyright year doesn't need per-request rendering. */
async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}
