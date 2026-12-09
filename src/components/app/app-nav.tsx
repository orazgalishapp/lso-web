"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenIcon,
  CalendarIcon,
  CreditCardIcon,
  Gamepad2Icon,
  HomeIcon,
  MessagesSquareIcon,
  MessageCircleIcon,
  SettingsIcon,
  SparklesIcon,
  TrendingUpIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";

type NavText = Dictionary["app"]["nav"];
type Item = { path: string; label: string; icon: LucideIcon; ai?: boolean };

/** Student menu — the order follows 02 Ученик/Обзор ученика in the vault. */
function items(n: NavText): Item[] {
  return [
    { path: "/app", label: n.home, icon: HomeIcon },
    { path: "/app/course", label: n.course, icon: BookOpenIcon },
    { path: "/app/ai-teacher", label: n.aiTeacher, icon: SparklesIcon, ai: true },
    { path: "/app/club", label: n.club, icon: MessagesSquareIcon, ai: true },
    { path: "/app/games", label: n.games, icon: Gamepad2Icon },
    { path: "/app/tutors", label: n.tutors, icon: UsersIcon },
    { path: "/app/lessons", label: n.lessons, icon: CalendarIcon },
    { path: "/app/progress", label: n.progress, icon: TrendingUpIcon },
    { path: "/app/messages", label: n.messages, icon: MessageCircleIcon },
    { path: "/app/billing", label: n.billing, icon: CreditCardIcon },
    { path: "/app/settings", label: n.settings, icon: SettingsIcon },
  ];
}

function useActive(lang: Locale) {
  const pathname = usePathname();
  return (path: string) => {
    const full = href(lang, path);
    if (path === "/app") return pathname === full;
    // «Игры и истории» is one menu item for two pages.
    if (path === "/app/games" && pathname.startsWith(href(lang, "/app/stories"))) return true;
    return pathname === full || pathname.startsWith(`${full}/`);
  };
}

export function AppSidebar({ lang, nav }: { lang: Locale; nav: NavText }) {
  const isActive = useActive(lang);
  return (
    <nav className="flex flex-col gap-1">
      {items(nav).map(({ path, label, icon: Icon, ai }) => (
        <Link
          key={path}
          href={href(lang, path)}
          aria-current={isActive(path) ? "page" : undefined}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
            isActive(path)
              ? "bg-brand-soft text-brand-dark"
              : "text-muted-foreground hover:bg-muted hover:text-foreground",
          )}
        >
          <Icon className={cn("size-[18px]", ai && "text-ai")} />
          {label}
        </Link>
      ))}
    </nav>
  );
}

/** Phone: the left menu becomes a bottom bar of 5 items (Главная · Учиться · Клуб · Уроки · Ещё). */
export function AppBottomNav({ lang, nav }: { lang: Locale; nav: NavText }) {
  const isActive = useActive(lang);
  const all = items(nav);
  const five = [all[0], all[1], all[3], all[6], { ...all[10], label: nav.more }];
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      {five.map(({ path, label, icon: Icon, ai }) => (
        <Link
          key={path}
          href={href(lang, path)}
          className={cn(
            "flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium",
            isActive(path) ? "text-brand" : "text-muted-foreground",
          )}
        >
          <Icon className={cn("size-5", ai && !isActive(path) && "text-ai")} />
          <span className="max-w-full truncate px-1">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
