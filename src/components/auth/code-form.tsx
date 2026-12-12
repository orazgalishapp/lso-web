"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, clearPendingChallenge, readPendingChallenge, savePendingChallenge, type Challenge, type PendingChallenge, type SignedIn } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { FormError, FormSuccess } from "./fields";
import { takeReturnPath } from "@/components/app/session";

const LENGTH = 6;
const RESEND_SECONDS = 45;

const T = {
  ru: {
    emailTitle: "Код из письма",
    emailSubtitle: "Мы отправили 6 цифр на",
    emailHint: "Письмо не пришло? Проверьте «Спам» и «Промоакции».",
    changeEmail: "Изменить email",
    devSms: "Тестовый режим: SMS не отправляется. Код",
    devEmail: "Тестовый режим. Код из письма",
    paste: "вставить",
    noPending: "Код не найден — возможно, вкладка была закрыта. Начните заново.",
    again: "Начать заново",
  },
  kk: {
    emailTitle: "Хаттағы код",
    emailSubtitle: "6 санды мына мекенжайға жібердік:",
    emailHint: "Хат келмеді ме? «Спам» және «Промоакциялар» қалталарын тексеріңіз.",
    changeEmail: "Email-ді өзгерту",
    devSms: "Тест режимі: SMS жіберілмейді. Код",
    devEmail: "Тест режимі. Хаттағы код",
    paste: "қою",
    noPending: "Код табылмады — бәлкім, бет жабылған. Қайта бастаңыз.",
    again: "Қайта бастау",
  },
};

/**
 * Where to go after signing in, following the API's `next.kind`. A cabinet page the person opened while signed out
 * wins over the default (but never over restore / onboarding / test, which come first).
 */
export function afterSignIn(res: SignedIn, lang: Locale) {
  const back = takeReturnPath(lang);
  switch (res.next.kind) {
    case "restore_account":
      return href(lang, "/app/restore");
    case "onboarding":
      return href(lang, "/app/onboarding");
    case "test":
      return href(lang, "/app/test");
    case "admin_home":
      return back ?? href(lang, "/admin");
    case "checkout":
      return href(lang, "/app/billing");
    case "tutor_apply":
    case "tutor_home":
      return back ?? href(lang, "/app/lessons");
    default:
      if (res.user.roles.includes("admin") && !back) return href(lang, "/admin");
      if (res.user.roles.includes("tutor")) return back ?? href(lang, "/app/lessons");
      return back ?? href(lang, "/app");
  }
}
export const welcome = (res: SignedIn, lang: Locale) => (lang === "kk" ? `Қош келдіңіз, ${res.user.displayName}!` : `Добро пожаловать, ${res.user.displayName}!`);

/** The code page's title: "Код из SMS" or "Код из письма", depending on where the code went (known only in the browser). */
export function CodeHeading({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  // Sign-in is email-only for now, so email is the default until this tab's challenge says otherwise.
  const [email, setEmail] = useState(true);
  useEffect(() => {
    const channel = readPendingChallenge()?.channel;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from this tab's storage
    if (channel) setEmail(channel === "email");
  }, []);
  const t = T[lang];
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{email ? t.emailTitle : dict.auth.codeTitle}</h1>
      <p className="mt-1.5 text-muted-foreground">{email ? t.emailSubtitle : dict.auth.codeSubtitle}</p>
    </>
  );
}

export function CodeForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const t = T[lang];
  const router = useRouter();
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(""));
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<PendingChallenge | null | undefined>(undefined);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const p = readPendingChallenge();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from this tab's storage
    setPending(p);
    if (p) setSeconds(p.resendAfterSec);
    inputs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [seconds]);

  function setDigit(i: number, raw: string) {
    const value = raw.replace(/\D/g, "");
    if (value.length > 1) {
      // Pasted the whole code.
      const next = value.slice(0, LENGTH).split("");
      setDigits([...next, ...Array(LENGTH - next.length).fill("")]);
      inputs.current[Math.min(next.length, LENGTH - 1)]?.focus();
      return;
    }
    setDigits((d) => d.map((x, j) => (j === i ? value : x)));
    if (value && i < LENGTH - 1) inputs.current[i + 1]?.focus();
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!pending) return;
    if (digits.some((d) => !d)) {
      setError(a.codeInvalid);
      return;
    }
    setError(null);
    setBusy(true);
    try {
      const res = await api<SignedIn>(`/auth/challenges/${pending.challengeId}/verify`, { body: { code: digits.join("") } });
      clearPendingChallenge();
      setDone(welcome(res, lang));
      router.push(afterSignIn(res, lang));
    } catch (err) {
      setError(errorText(err, lang));
      setDigits(Array(LENGTH).fill(""));
      inputs.current[0]?.focus();
    } finally {
      setBusy(false);
    }
  }

  async function resend() {
    if (!pending) return;
    setError(null);
    try {
      const c = await api<Challenge>(`/auth/challenges/${pending.challengeId}/resend`, { body: {} });
      const next = { ...c, contact: pending.contact };
      savePendingChallenge(next);
      setPending(next);
      setSeconds(c.resendAfterSec);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  // Opened directly or in another tab: nothing to confirm.
  if (pending === null) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">{t.noPending}</p>
        <Link href={href(lang, "/signup")} className="font-medium text-brand hover:underline">
          {t.again}
        </Link>
      </div>
    );
  }

  const email = pending?.channel === "email";
  const mmss = `0:${String(seconds).padStart(2, "0")}`;

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {pending?.contact && <p className="-mt-3 font-medium break-all">{pending.contact}</p>}
      {email && <p className="-mt-3 text-xs text-muted-foreground">{t.emailHint}</p>}
      {pending?.devCode && (
        <button
          type="button"
          onClick={() => setDigits(pending.devCode!.split(""))}
          className="w-full rounded-xl border border-dashed border-amber-400 bg-amber-50 px-3 py-2 text-left text-sm text-amber-900"
        >
          {email ? t.devEmail : t.devSms}: <b className="tracking-widest">{pending.devCode}</b> <span className="underline">{t.paste}</span>
        </button>
      )}
      <div className="grid grid-cols-6 gap-2">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputs.current[i] = el;
            }}
            value={d}
            onChange={(e) => setDigit(i, e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !d && i > 0) inputs.current[i - 1]?.focus();
            }}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={LENGTH}
            aria-label={`${i + 1}`}
            className="aspect-square w-full min-w-0 rounded-xl border-2 bg-background text-center text-xl font-semibold outline-none focus:border-brand"
          />
        ))}
      </div>

      <FormError message={error} />
      <FormSuccess message={done} />

      <Button type="submit" size="xl" className="w-full" disabled={busy || !pending}>
        {a.codeConfirm}
      </Button>

      <div className="flex items-center justify-between text-sm">
        {seconds > 0 ? (
          <span className="text-muted-foreground">
            {a.codeResendIn} {mmss}
          </span>
        ) : (
          <button type="button" onClick={resend} className="font-medium text-brand hover:underline">
            {a.codeResend}
          </button>
        )}
        <Link href={href(lang, "/signup")} className="font-medium text-brand hover:underline">
          {email ? t.changeEmail : a.codeChangeNumber}
        </Link>
      </div>
    </form>
  );
}
