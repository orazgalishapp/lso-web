"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, type Challenge, type SignedIn } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { afterSignIn, welcome } from "./code-form";
import { Field, FormError, FormSuccess } from "./fields";

const T = {
  ru: {
    phone: "Для входа по номеру телефона пароль не нужен — войдите по коду из SMS.",
    toLogin: "Войти по коду",
    codeSent: "Если аккаунт с этим email есть, мы отправили на него 6 цифр:",
    code: "Код из письма",
    check: "Проверить код",
    dev: "Тестовый режим. Код из письма",
    paste: "вставить",
    resend: "Отправить код снова",
    newPassword: "Новый пароль",
    repeat: "Повторите пароль",
    hint: "Минимум 8 символов. После смены пароля другие устройства выйдут из аккаунта.",
    mismatch: "Пароли не совпадают.",
    save: "Сохранить и войти",
    other: "Другой email",
  },
  kk: {
    phone: "Телефон нөмірімен кіру үшін құпиясөз керек емес — SMS кодымен кіріңіз.",
    toLogin: "Кодпен кіру",
    codeSent: "Егер осы email-мен аккаунт болса, оған 6 сан жібердік:",
    code: "Хаттағы код",
    check: "Кодты тексеру",
    dev: "Тест режимі. Хаттағы код",
    paste: "қою",
    resend: "Кодты қайта жіберу",
    newPassword: "Жаңа құпиясөз",
    repeat: "Құпиясөзді қайталаңыз",
    hint: "Кемінде 8 таңба. Құпиясөзді ауыстырған соң басқа құрылғылар аккаунттан шығады.",
    mismatch: "Құпиясөздер сәйкес емес.",
    save: "Сақтап, кіру",
    other: "Басқа email",
  },
};

type Step =
  | { kind: "contact" }
  | { kind: "phone" }
  | { kind: "code"; email: string; challenge: Challenge }
  | { kind: "password"; resetToken: string };

/** Forgotten password: email → 6-digit code from the email → new password → signed in. Phone accounts sign in by SMS code instead. */
export function ResetForm({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const a = dict.auth;
  const t = T[lang];
  const router = useRouter();
  const [step, setStep] = useState<Step>({ kind: "contact" });
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function run(fn: () => Promise<void>) {
    setError(null);
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  function onContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const contact = String(new FormData(e.currentTarget).get("contact") ?? "").trim();
    if (!contact) return setError(a.required);
    void run(async () => {
      const r = await api<{ next: "enter_code"; challenge: Challenge } | { next: "login_by_code" }>("/auth/password-reset/start", { body: { contact } });
      if (r.next === "login_by_code") return setStep({ kind: "phone" });
      setCode("");
      setStep({ kind: "code", email: contact, challenge: r.challenge });
    });
  }

  function onCode(e: React.FormEvent) {
    e.preventDefault();
    if (step.kind !== "code") return;
    if (!/^\d{6}$/.test(code)) return setError(a.codeInvalid);
    void run(async () => {
      const r = await api<{ result: "reset_allowed"; resetToken: string }>(`/auth/challenges/${step.challenge.challengeId}/verify`, { body: { code } });
      setStep({ kind: "password", resetToken: r.resetToken });
    });
  }

  function resend() {
    if (step.kind !== "code") return;
    void run(async () => {
      const c = await api<Challenge>(`/auth/challenges/${step.challenge.challengeId}/resend`, { body: {} });
      setStep({ ...step, challenge: c });
    });
  }

  function onPassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step.kind !== "password") return;
    const data = new FormData(e.currentTarget);
    const newPassword = String(data.get("newPassword") ?? "");
    if (newPassword.length < 8) return setError(errorText(new ApiError(400, "password_weak"), lang));
    if (newPassword !== String(data.get("repeat") ?? "")) return setError(t.mismatch);
    void run(async () => {
      const res = await api<SignedIn>("/auth/password-reset/complete", { body: { resetToken: step.resetToken, newPassword } });
      setDone(welcome(res, lang));
      router.push(afterSignIn(res, lang));
    });
  }

  if (step.kind === "phone") {
    return (
      <div className="space-y-5">
        <p className="text-sm">{t.phone}</p>
        <Button size="xl" className="w-full" onClick={() => router.push(href(lang, "/login"))}>
          {t.toLogin}
        </Button>
      </div>
    );
  }

  if (step.kind === "code") {
    return (
      <form onSubmit={onCode} className="space-y-5" noValidate>
        <p className="text-sm text-muted-foreground">
          {t.codeSent} <b className="break-all text-foreground">{step.email}</b>
        </p>
        {step.challenge.devCode && (
          <button
            type="button"
            onClick={() => setCode(step.challenge.devCode!)}
            className="w-full rounded-xl border border-dashed border-amber-400 bg-amber-50 px-3 py-2 text-left text-sm text-amber-900"
          >
            {t.dev}: <b className="tracking-widest">{step.challenge.devCode}</b> <span className="underline">{t.paste}</span>
          </button>
        )}
        <Field
          id="code"
          label={t.code}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={6}
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
        />
        <FormError message={error} />
        <Button type="submit" size="xl" className="w-full" disabled={busy}>
          {t.check}
        </Button>
        <div className="flex justify-between text-sm">
          <button type="button" onClick={resend} disabled={busy} className="font-medium text-brand hover:underline">
            {t.resend}
          </button>
          <button type="button" onClick={() => setStep({ kind: "contact" })} className="font-medium text-brand hover:underline">
            {t.other}
          </button>
        </div>
      </form>
    );
  }

  if (step.kind === "password") {
    return (
      <form onSubmit={onPassword} className="space-y-5" noValidate>
        <Field id="newPassword" label={t.newPassword} type="password" autoComplete="new-password" minLength={8} />
        <Field id="repeat" label={t.repeat} type="password" autoComplete="new-password" minLength={8} />
        <p className="-mt-3 text-xs text-muted-foreground">{t.hint}</p>
        <FormError message={error} />
        <FormSuccess message={done} />
        <Button type="submit" size="xl" className="w-full" disabled={busy}>
          {t.save}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={onContact} className="space-y-5" noValidate>
      <Field id="contact" label={a.resetField} autoComplete="username" />
      <FormError message={error} />
      <Button type="submit" size="xl" className="w-full" disabled={busy}>
        {a.resetSend}
      </Button>
      <Link href={href(lang, "/login")} className="flex min-h-11 items-center justify-center text-sm font-medium text-brand hover:underline">
        {dict.common.back}
      </Link>
    </form>
  );
}
