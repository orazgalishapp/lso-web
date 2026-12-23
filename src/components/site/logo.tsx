import Image from "next/image";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";

// Horizontal dolphin logo from Canva (vault: 09 Дизайн/Логотип).
// Both files are 357x120 with a transparent background; the dark one has light text for dark mode.
const W = 357;
const H = 120;

/** `to` — where a click leads: the public home page by default, "/app" or "/admin" for signed-in screens. */
export function Logo({ lang, to = "/" }: { lang: Locale; to?: "/" | "/app" | "/admin" }) {
  return (
    <Link href={href(lang, to)} className="flex min-h-11 shrink-0 items-center" aria-label="UiLearn">
      <Image
        src="/brand/uilearn-logo.png"
        alt=""
        width={W}
        height={H}
        priority
        className="h-10 w-auto dark:hidden"
      />
      <Image
        src="/brand/uilearn-logo-dark.png"
        alt=""
        width={W}
        height={H}
        priority
        className="hidden h-10 w-auto dark:block"
      />
    </Link>
  );
}
