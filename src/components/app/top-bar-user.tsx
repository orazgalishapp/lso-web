"use client";

import Link from "next/link";
import { useState } from "react";
import { BellIcon, LogOutIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api } from "@/lib/api/client";
import { useSession } from "./session";

/** Top bar, right side: notification settings and the profile circle (first letter of the name) → settings. */
export function TopBarUser({ lang, notifications, profile }: { lang: Locale; notifications: string; profile: string }) {
  const { me } = useSession();
  const initial = (me.displayName.trim()[0] ?? "?").toUpperCase();
  return (
    <>
      <Link
        href={href(lang, "/app/notifications")}
        aria-label={notifications}
        className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <BellIcon className="size-[18px]" />
      </Link>
      <Link
        href={href(lang, "/app/settings")}
        aria-label={`${profile}: ${me.displayName}`}
        className="relative grid size-9 place-items-center rounded-full bg-brand text-sm font-semibold text-white after:absolute after:-inset-1 after:rounded-full after:content-['']"
      >
        {initial}
      </Link>
    </>
  );
}

/** Bottom of the left menu: who is signed in, and «Выйти». */
export function SidebarUser({ lang, signOut }: { lang: Locale; signOut: string }) {
  const { me } = useSession();
  const [busy, setBusy] = useState(false);
  async function logout() {
    setBusy(true);
    try {
      await api("/auth/logout", { body: {} });
    } catch {
      // Signed out anyway on this device: the cookie is dropped by the API or has expired.
    }
    location.href = href(lang, "/");
  }
  return (
    <div className="mt-auto flex items-center gap-2 rounded-xl border px-3 py-2">
      <span className="min-w-0 flex-1 truncate text-sm font-medium">{me.displayName}</span>
      <button
        type="button"
        onClick={logout}
        disabled={busy}
        className="flex min-h-9 items-center gap-1 rounded-lg px-2 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <LogOutIcon className="size-4" /> {signOut}
      </button>
    </div>
  );
}
