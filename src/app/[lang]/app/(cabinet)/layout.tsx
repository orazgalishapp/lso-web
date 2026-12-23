import { Suspense } from "react";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href } from "@/i18n/config";
import { Logo } from "@/components/site/logo";
import { LangSwitch } from "@/components/site/lang-switch";
import { AppBottomNav, AppSidebar } from "@/components/app/app-nav";
import { SidebarUser, TopBarUser } from "@/components/app/top-bar-user";
import { StreakBadge } from "@/components/app/streak-badge";
import { InstallButton, InstallCard } from "@/components/site/install-app";
import { PlanBanner, SubscriptionBanner } from "@/components/billing/billing";
import { CabinetGuide, GuideButton } from "@/components/app/guide-tour";

// The cabinet waits for the session check in the browser (SessionGate), so it is not prerendered for instant navigation.
export const instant = false;

/** Cabinet (students and tutors): menu on the left (bottom bar on phones), top bar with ҚАЗ/РУС, notifications and profile. */
export default async function CabinetLayout({ children }: LayoutProps<"/[lang]/app">) {
  const lang = await getLocale();
  const dict = await getDictionary();
  const a = dict.app;

  return (
    <CabinetGuide lang={lang}>
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r bg-background px-4 py-5 lg:flex">
        <div className="px-2">
          <Logo lang={lang} to="/app" />
        </div>
        <AppSidebar lang={lang} nav={a.nav} />
        <InstallButton t={dict.install} look="sidebar" className="-mt-4" />
        <SidebarUser lang={lang} signOut={dict.session.signOut} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
          <div className="lg:hidden">
            <Logo lang={lang} to="/app" />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <StreakBadge label={a.top.streak} />
            <span data-tour="lang">
              <Suspense fallback={null}>
                <LangSwitch lang={lang} label={dict.nav.language} />
              </Suspense>
            </span>
            <GuideButton lang={lang} guideHref={href(lang, "/app/help")} />
            <TopBarUser lang={lang} notifications={a.top.notifications} profile={a.top.profile} />
          </div>
        </header>
        <main className="flex-1 px-4 pt-6 pb-24 sm:px-6 lg:pb-10">
          <SubscriptionBanner lang={lang} t={dict.billing} />
          <PlanBanner lang={lang} t={dict.billing} />
          <InstallCard t={dict.install} />
          {children}
        </main>
      </div>

      <AppBottomNav lang={lang} nav={a.nav} />
    </div>
    </CabinetGuide>
  );
}
