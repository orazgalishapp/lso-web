"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { EyeIcon, Loader2Icon, WifiOffIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { EXPIRED_PARAM } from "@/lib/session-cookie";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, type Me } from "@/lib/api/client";
import { buttonVariants } from "@/components/ui/button";

type SessionText = Dictionary["session"];

type Session = { me: Me; refresh: () => Promise<void>; lang: Locale };
const SessionContext = createContext<Session | null>(null);

/** The signed-in user inside /app, /tutor. Throws outside a <SessionGate>. */
export function useSession(): Session {
  const s = useContext(SessionContext);
  if (!s) throw new Error("useSession outside SessionGate");
  return s;
}

/** Same, but null outside the cabinet (for components shared with the public site). */
export const useOptionalSession = () => useContext(SessionContext);

export const isTutor = (me: Me) => me.roles.includes("tutor");
export const isAdmin = (me: Me) => me.roles.includes("admin");
/** A student who is not also a tutor: the learning menu, onboarding and the level test are for them. */
export const isLearner = (me: Me) => !isTutor(me) && !me.roles.includes("company_hr");

// ---------------------------------------------------------------- where to come back after signing in

const RETURN_KEY = "lso_return";
/** Remember the cabinet page someone opened while signed out (this tab only; a path, no personal data). */
export const saveReturnPath = (path: string) => sessionStorage.setItem(RETURN_KEY, path);
export function takeReturnPath(lang: Locale): string | null {
  const p = sessionStorage.getItem(RETURN_KEY);
  sessionStorage.removeItem(RETURN_KEY);
  // Only our own cabinet pages in the current language (never an outside address).
  return p && (p.startsWith(`/${lang}/app`) || p.startsWith(`/${lang}/tutor`)) ? p : null;
}

/**
 * Wraps every cabinet page. Asks the API who is signed in:
 * - nobody → login, then back to this page;
 * - account waiting for deletion → the restore screen;
 * - a student who hasn't answered the questionnaire → onboarding.
 * The API still checks every request; this only decides what to show.
 */
export function SessionGate({ lang, text, children }: { lang: Locale; text: SessionText; children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<{ kind: "loading" } | { kind: "error" } | { kind: "ok"; me: Me }>({ kind: "loading" });

  const load = useCallback(async () => {
    try {
      const me = await api<Me>("/me");
      setState({ kind: "ok", me });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        saveReturnPath(window.location.pathname + window.location.search);
        // `expired` makes the proxy drop the dead cookie (it is httpOnly), so the login form opens instead of looping back here.
        router.replace(`${href(lang, "/login")}?${EXPIRED_PARAM}=1`);
        return;
      }
      setState({ kind: "error" });
    }
  }, [lang, router]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load of the session
    void load();
  }, [load]);

  const target = state.kind === "ok" ? redirectFor(state.me, pathname, lang) : null;
  useEffect(() => {
    if (target) router.replace(target);
  }, [target, router]);

  if (state.kind === "loading" || target) {
    return (
      <div role="status" className="grid min-h-dvh place-items-center text-muted-foreground">
        <span className="flex items-center gap-2 text-sm">
          <Loader2Icon className="size-5 animate-spin" /> {text.loading}
        </span>
      </div>
    );
  }
  if (state.kind === "error") {
    return (
      <div role="alert" className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <WifiOffIcon className="mx-auto size-8 text-muted-foreground" />
          <p className="mt-3 text-sm">{text.error}</p>
          <button className={`${buttonVariants()} mt-4`} onClick={() => { setState({ kind: "loading" }); void load(); }}>
            {text.retry}
          </button>
        </div>
      </div>
    );
  }

  return (
    <SessionContext.Provider value={{ me: state.me, refresh: load, lang }}>
      {state.me.impersonated && (
        <p className="sticky top-0 z-50 flex items-center justify-center gap-2 bg-ai px-4 py-2 text-center text-sm font-medium text-white">
          <EyeIcon className="size-4 shrink-0" /> {text.viewAs}
        </p>
      )}
      {children}
    </SessionContext.Provider>
  );
}

function redirectFor(me: Me, pathname: string, lang: Locale): string | null {
  const at = (p: string) => pathname === href(lang, p) || pathname.startsWith(`${href(lang, p)}/`);
  if (me.status === "deleting") return at("/app/restore") ? null : href(lang, "/app/restore");
  if (at("/app/restore")) return href(lang, "/app");
  if (isLearner(me) && !me.onboardingCompleted && !me.impersonated && !at("/app/onboarding") && !at("/app/test")) {
    return href(lang, "/app/onboarding");
  }
  return null;
}
