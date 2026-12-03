import Link from "next/link";
import { href, type Locale } from "@/i18n/config";

export function Logo({ lang }: { lang: Locale }) {
  return (
    <Link
      href={href(lang)}
      className="flex items-center gap-2 font-semibold text-foreground"
      aria-label="LSO English"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-brand text-sm font-bold text-white">
        L
      </span>
      <span className="text-lg tracking-tight">
        LSO <span className="text-brand">English</span>
      </span>
    </Link>
  );
}
