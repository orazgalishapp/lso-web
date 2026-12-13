"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

const labels: Record<Locale, string> = { kk: "ҚАЗ", ru: "РУС" };

/** ҚАЗ / РУС switch: keeps the same page and remembers the choice for a year. */
export function LangSwitch({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const rest = pathname.replace(/^\/(ru|kk)(?=\/|$)/, "");

  return (
    <div
      role="group"
      aria-label={label}
      className="flex rounded-full border bg-background p-0.5 text-xs font-semibold"
    >
      {[...locales].reverse().map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}${search ? `?${search}` : ""}`}
          aria-current={l === lang ? "true" : undefined}
          onClick={() => {
            document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
          }}
          className={cn(
            "relative rounded-full px-2.5 py-1 transition-colors after:absolute after:inset-x-0 after:-inset-y-2.5 after:content-['']",
            l === lang
              ? "bg-brand text-white"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {labels[l]}
        </Link>
      ))}
    </div>
  );
}
