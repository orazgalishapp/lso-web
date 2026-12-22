"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenIcon,
  CalendarClockIcon,
  CalendarIcon,
  ClipboardListIcon,
  ShieldIcon,
  GraduationCapIcon,
  CreditCardIcon,
  Gamepad2Icon,
  HomeIcon,
  MessagesSquareIcon,
  MessageCircleIcon,
  SendIcon,
  SettingsIcon,
  SparklesIcon,
  TrendingUpIcon,
  UsersIcon,
  UserRoundIcon,
  LibraryIcon,
  LayersIcon,
  type LucideIcon, RepeatIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { cn } from "@/lib/utils";
import type { Me } from "@/lib/api/client";
import { isAdmin, isTutor, useSession } from "./session";

type NavText = Dictionary["app"]["nav"];
type Item = { path: string; label: string; icon: LucideIcon; ai?: boolean; soon?: boolean };

/** Student menu — the order follows 02 Ученик/Обзор ученика in the vault. Tutors get their own work menu. */
function items(n: NavText, me: Me): Item[] {
  const list: Item[] = isTutor(me)
    ? [
        { path: "/app/lessons", label: n.lessons, icon: CalendarIcon },
        { path: "/app/lessons/schedule", label: n.schedule, icon: CalendarClockIcon },
        { path: "/app/lessons/profile", label: n.tutorProfile, icon: UserRoundIcon },
        { path: "/app/lessons/plans", label: n.plans, icon: ClipboardListIcon },
        { path: "/app/lessons/library", label: n.library, icon: LibraryIcon },
        { path: "/app/lessons/sets", label: n.sets, icon: LayersIcon },
        { path: "/app/students", label: n.students, icon: GraduationCapIcon },
        { path: "/app/billing", label: n.subscription, icon: CreditCardIcon },
        { path: "/app/settings", label: n.settings, icon: SettingsIcon },
      ]
    : [
        { path: "/app", label: n.home, icon: HomeIcon },
        { path: "/app/course", label: n.course, icon: BookOpenIcon },
        { path: "/app/review", label: n.review, icon: RepeatIcon },
        { path: "/app/ai-teacher", label: n.aiTeacher, icon: SparklesIcon, ai: true, soon: true },
        { path: "/app/club", label: n.club, icon: MessagesSquareIcon, ai: true },
        { path: "/app/games", label: n.games, icon: Gamepad2Icon },
        { path: "/app/tutors", label: n.tutors, icon: UsersIcon },
        { path: "/app/lessons", label: n.lessons, icon: CalendarIcon },
        { path: "/app/progress", label: n.progress, icon: TrendingUpIcon },
        { path: "/app/messages", label: n.messages, icon: MessageCircleIcon, soon: true },
        { path: "/app/billing", label: n.billing, icon: CreditCardIcon },
        { path: "/app/settings", label: n.settings, icon: SettingsIcon },
      ];
  if (isAdmin(me)) list.push({ path: "/admin", label: n.admin, icon: ShieldIcon });
  return list;
}

/** Phone bottom bar: 5 items. Student: Главная · Учиться · Клуб · Уроки · Ещё (settings). Tutor: Уроки · Расписание · Профиль · Планы · Настройки (the rest is in the side menu). */
function fiveFor(all: Item[], n: NavText, me: Me): Item[] {
  if (isTutor(me)) return [all[0], all[1], all[2], all[3], all[8]];
  return [all[0], all[1], all[4], all[7], { ...all[11], label: n.more }];
}

/** `data-tour` name for the step-by-step hints: "/app/lessons/plans" → "nav-app-lessons-plans". */
const tourKey = (path: string) => `nav${path.replace(/\//g, "-")}`;

function useActive(lang: Locale, paths: string[]) {
  const pathname = usePathname();
  // The longest matching menu path wins («Расписание» inside «Уроки» lights only «Расписание»).
  const matches = (path: string) => {
    const full = href(lang, path);
    if (path === "/app") return pathname === full;
    // «Игры и истории» is one menu item for two pages.
    if (path === "/app/games" && pathname.startsWith(href(lang, "/app/stories"))) return true;
    return pathname === full || pathname.startsWith(`${full}/`);
  };
  const best = paths.filter(matches).sort((a, b) => b.length - a.length)[0];
  return (path: string) => path === best;
}

export function AppSidebar({ lang, nav }: { lang: Locale; nav: NavText }) {
  const { me } = useSession();
  const list = items(nav, me);
  const telegram: Item = { path: "/app/telegram", label: nav.telegram, icon: SendIcon };
  const isActive = useActive(lang, [...list, telegram].map((i) => i.path));
  const link = ({ path, label, icon: Icon, ai, soon }: Item) => (
        <Link
          key={path}
          href={href(lang, path)}
          data-tour={tourKey(path)}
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
          {soon && <span className="ml-auto rounded-full bg-sun-soft px-1.5 py-0.5 text-[10px] font-semibold text-warning">{nav.soonBadge}</span>}
        </Link>
  );
  return (
    <nav className="flex flex-col gap-1">
      {list.map(link)}
      <div className="mt-2 border-t pt-3">{link(telegram)}</div>
    </nav>
  );
}

/** Phone: the left menu becomes a bottom bar of 5 items (Главная · Учиться · Клуб · Уроки · Ещё). */
export function AppBottomNav({ lang, nav }: { lang: Locale; nav: NavText }) {
  const { me } = useSession();
  const all = items(nav, me);
  const five = fiveFor(all, nav, me);
  const isActive = useActive(lang, five.map((i) => i.path));
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      {five.map(({ path, label, icon: Icon, ai }) => (
        <Link
          key={path}
          href={href(lang, path)}
          data-tour={tourKey(path)}
          aria-current={isActive(path) ? "page" : undefined}
          className={cn(
            "flex min-h-14 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium",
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
