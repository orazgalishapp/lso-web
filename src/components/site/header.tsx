import { Suspense } from "react";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { LangSwitch } from "./lang-switch";
import { InstallButton } from "./install-app";
import { MobileMenu } from "./mobile-menu";

/** Desktop menu (5 items so it fits on one line). The phone menu adds «Как это работает». */
export function navLinks(lang: Locale, dict: Dictionary) {
  return [
    { href: href(lang, "/tutors"), label: dict.nav.tutors, tour: "site-tutors" },
    { href: href(lang, "/pricing"), label: dict.nav.pricing, tour: "site-pricing" },
    { href: href(lang, "/business"), label: dict.nav.business, tour: undefined },
    { href: href(lang, "/faq"), label: dict.nav.faq, tour: "site-faq" },
  ];
}

export function SiteHeader({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const links = navLinks(lang, dict);
  const mobileLinks = [{ href: `${href(lang)}#how`, label: dict.nav.how }, ...links];
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Logo lang={lang} />
        <nav className="hidden flex-1 items-center gap-5 text-sm whitespace-nowrap text-muted-foreground xl:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} data-tour={l.tour} className="inline-flex min-h-11 items-center transition-colors hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <span data-tour="site-lang">
            <Suspense fallback={null}>
              <LangSwitch lang={lang} label={dict.nav.language} />
            </Suspense>
          </span>
          <InstallButton t={dict.install} look="header" className="hidden md:inline" />
          <Link
            href={href(lang, "/login")}
            className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "hidden sm:inline-flex")}
          >
            {dict.nav.login}
          </Link>
          <Link
            href={href(lang, "/signup")}
            data-tour="site-start"
            className={cn(buttonVariants({ size: "lg" }), "hidden sm:inline-flex")}
          >
            {dict.nav.start}
          </Link>
          <MobileMenu
            links={mobileLinks}
            title={dict.nav.menu}
            install={dict.install}
            login={{ href: href(lang, "/login"), label: dict.nav.login }}
            start={{ href: href(lang, "/signup"), label: dict.nav.start }}
          />
        </div>
      </div>
    </header>
  );
}
