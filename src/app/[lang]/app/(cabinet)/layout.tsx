import { Suspense } from "react";
import { BellIcon } from "lucide-react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Logo } from "@/components/site/logo";
import { LangSwitch } from "@/components/site/lang-switch";
import { AppBottomNav, AppSidebar } from "@/components/app/app-nav";

/** Student cabinet: menu on the left (bottom bar on phones), top bar with ҚАЗ/РУС, notifications and profile. */
export default async function CabinetLayout({ children }: LayoutProps<"/[lang]/app">) {
  const lang = await getLocale();
  const dict = await getDictionary();
  const a = dict.app;

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 border-r bg-background px-4 py-5 lg:flex">
        <div className="px-2">
          <Logo lang={lang} />
        </div>
        <AppSidebar lang={lang} nav={a.nav} />
        <p className="mt-auto rounded-xl bg-sun-soft px-3 py-2 text-xs text-foreground/70">{a.top.demo}</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
          <div className="lg:hidden">
            <Logo lang={lang} />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden items-center gap-1 rounded-full bg-sun-soft px-3 py-1 text-sm font-semibold sm:flex">
              🔥 3 <span className="font-normal text-muted-foreground">{a.top.streak}</span>
            </span>
            <Suspense fallback={null}>
              <LangSwitch lang={lang} label={dict.nav.language} />
            </Suspense>
            <button
              type="button"
              aria-label={a.top.notifications}
              className="grid size-9 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <BellIcon className="size-[18px]" />
            </button>
            <span
              aria-label={a.top.profile}
              className="grid size-9 place-items-center rounded-full bg-brand text-sm font-semibold text-white"
            >
              А
            </span>
          </div>
        </header>
        <main className="flex-1 px-4 pt-6 pb-24 sm:px-6 lg:pb-10">{children}</main>
      </div>

      <AppBottomNav lang={lang} nav={a.nav} />
    </div>
  );
}
