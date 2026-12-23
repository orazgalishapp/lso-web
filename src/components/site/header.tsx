import { Suspense } from "react";
import Link from "next/link";
import { cookies } from "next/headers";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SESSION_COOKIE } from "@/lib/session-cookie";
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
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
        <Suspense fallback={<Logo lang={lang} />}>
          <HomeLogo lang={lang} />
        </Suspense>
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
          <Suspense fallback={<AccountButtons lang={lang} dict={dict} signedIn={false} />}>
            <CurrentAccountButtons lang={lang} dict={dict} />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

/** Only says a session cookie is there; whether it is still valid is checked by the API in the cabinet. */
const hasSession = async () => (await cookies()).has(SESSION_COOKIE);

async function HomeLogo({ lang }: { lang: Locale }) {
  return <Logo lang={lang} to={(await hasSession()) ? "/app" : "/"} />;
}

async function CurrentAccountButtons({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return <AccountButtons lang={lang} dict={dict} signedIn={await hasSession()} />;
}

/** «Войти» + «Начать бесплатно» for guests, «Мой кабинет» for signed-in people. Phones: the same inside the menu. */
function AccountButtons({ lang, dict, signedIn }: { lang: Locale; dict: Dictionary; signedIn: boolean }) {
  const links = navLinks(lang, dict);
  const login = signedIn ? undefined : { href: href(lang, "/login"), label: dict.nav.login };
  const start = signedIn
    ? { href: href(lang, "/app"), label: dict.nav.cabinet }
    : { href: href(lang, "/signup"), label: dict.nav.start };
  return (
    <>
      {login && (
        <Link href={login.href} className={cn(buttonVariants({ variant: "ghost", size: "lg" }), "hidden sm:inline-flex")}>
          {login.label}
        </Link>
      )}
      <Link
        href={start.href}
        data-tour="site-start"
        className={cn(buttonVariants({ size: "lg" }), "hidden sm:inline-flex")}
      >
        {start.label}
      </Link>
      <MobileMenu
        // «Как это работает» is on the home page, which signed-in people skip.
        links={signedIn ? links : [{ href: `${href(lang)}#how`, label: dict.nav.how }, ...links]}
        title={dict.nav.menu}
        install={dict.install}
        login={login}
        start={start}
      />
    </>
  );
}
