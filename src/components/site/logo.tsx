import Link from "next/link";
import { href, type Locale } from "@/i18n/config";

// Text-only wordmark for now; the dolphin mark will be added later.
export function Logo({ lang }: { lang: Locale }) {
  return (
    <Link
      href={href(lang)}
      className="flex min-h-11 items-center font-semibold text-foreground"
      aria-label="UiLearn"
    >
      <span className="text-lg font-bold tracking-tight text-brand">UiLearn</span>
    </Link>
  );
}
