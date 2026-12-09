import Link from "next/link";
import { BookOpenTextIcon, Gamepad2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

/** «Игры | Истории» switch on top of both hubs (one menu item: «Игры и истории»). */
export function HubTabs({ lang, active, labels }: { lang: Locale; active: "games" | "stories"; labels: { games: string; stories: string } }) {
  const tabs = [
    { id: "games", path: "/app/games", icon: Gamepad2Icon },
    { id: "stories", path: "/app/stories", icon: BookOpenTextIcon },
  ] as const;
  return (
    <nav className="mx-auto mb-5 flex max-w-5xl gap-1 rounded-full bg-muted p-1 sm:w-fit">
      {tabs.map(({ id, path, icon: Icon }) => (
        <Link
          key={id}
          href={href(lang, path)}
          aria-current={active === id ? "page" : undefined}
          className={cn(
            "inline-flex flex-1 items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition sm:flex-none",
            active === id ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Icon className="size-4" />
          {labels[id]}
        </Link>
      ))}
    </nav>
  );
}
