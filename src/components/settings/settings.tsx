"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRightIcon, LockIcon, Loader2Icon, MonitorSmartphoneIcon, SendIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError, type Challenge, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { downloadMyData } from "@/lib/data-export";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormError } from "@/components/auth/fields";
import { isLearner, useSession } from "@/components/app/session";
import { OnboardingForm } from "@/components/learning/onboarding-form";
import { cn } from "@/lib/utils";
import { StudentLanguages } from "./student-languages";
import { InstallButton } from "@/components/site/install-app";
import { TelegramCard } from "./telegram-card";

type Text = Dictionary["settings"];
type Tab = keyof Text["tabs"];
const TABS: Tab[] = ["profile", "notifications", "consents", "devices", "privacy"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

const Spinner = () => (
  <div role="status" className="grid place-items-center py-16 text-muted-foreground">
    <Loader2Icon className="size-6 animate-spin" />
  </div>
);

function Problem({ text, onRetry, retry }: { text: string; onRetry: () => void; retry: string }) {
  return (
    <div role="alert" className="rounded-2xl bg-destructive/10 p-4 text-destructive">
      <p>{text}</p>
      <Button variant="outline" className="mt-3" onClick={onRetry}>
        {retry}
      </Button>
    </div>
  );
}

/** Loads one API resource with loading / error / retry. */
function useResource<T>(path: string, lang: Locale) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const load = useCallback(async () => {
    setError(null);
    try {
      setData(await api<T>(path));
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [path, lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);
  return { data, setData, error, load };
}

const card = "rounded-3xl bg-background p-5 shadow-soft sm:p-6";

/** /app/settings (vault: 02 Ученик/Настройки и профиль) — for students and tutors. `?tab=notifications` opens a tab. */
export function Settings({ lang, t, onboardingText, installText }: { lang: Locale; t: Text; onboardingText: Dictionary["onboarding"]; installText: Dictionary["install"] }) {
  const [tab, setTab] = useState<Tab>("profile");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("tab") as Tab | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- open the tab named in the address once
    if (q && TABS.includes(q)) setTab(q);
  }, []);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.title}</h1>
      <div role="tablist" className="-mx-4 mt-4 flex gap-1 overflow-x-auto px-4 pb-1">
        {TABS.map((k) => (
          <button
            key={k}
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={cn(
              "min-h-11 shrink-0 rounded-full px-4 text-sm font-medium whitespace-nowrap",
              tab === k ? "bg-brand-soft text-brand-dark" : "text-muted-foreground hover:bg-muted",
            )}
          >
            {t.tabs[k]}
          </button>
        ))}
      </div>
      <div className="mt-6">
        {tab === "profile" && <Profile lang={lang} t={t} onboardingText={onboardingText} />}
        {tab === "notifications" && (
          <div className="grid gap-6">
            <TelegramCard lang={lang} t={t} />
            <Notifications lang={lang} t={t} />
          </div>
        )}
        {tab === "consents" && <Consents lang={lang} t={t} />}
        {tab === "devices" && <Devices lang={lang} t={t} />}
        {tab === "privacy" && <Privacy lang={lang} t={t} />}
      </div>
      {/* Phones have no side menu, so the Telegram section is reached from here. */}
      <Link href={href(lang, "/app/telegram")} className={cn(card, "mt-6 flex min-h-11 items-center gap-3 font-medium lg:hidden")}>
        <SendIcon className="size-5 text-brand" aria-hidden />
        {t.telegram.title}
        <ChevronRightIcon className="ml-auto size-5 text-muted-foreground" aria-hidden />
      </Link>
      <InstallButton t={installText} look="row" className="mt-3 block lg:hidden" />
      <Button
        variant="ghost"
        size="lg"
        className="mt-8"
        onClick={async () => {
          await api("/auth/logout", { body: {} }).catch(() => undefined);
          location.href = href(lang, "/"); // full reload: drop everything kept for the old session
        }}
      >
        {t.privacy.logout}
      </Button>
    </div>
  );
}

function Profile({ lang, t, onboardingText }: { lang: Locale; t: Text; onboardingText: Dictionary["onboarding"] }) {
  const { me } = useSession();
  const [saved, setSaved] = useState(false);
  const rows = [
    { label: t.profile.name, value: me.displayName },
    { label: t.profile.email, value: me.emailMasked ?? "—" },
    ...(isLearner(me) ? [] : [{ label: t.profile.explainLang, value: t.profile.langs[me.explainLang as Locale] ?? me.explainLang }]),
  ];
  return (
    <div className="grid gap-6">
      <section className={card}>
        <dl className="grid gap-3">
          {rows.map((r) => (
            <div key={r.label} className="flex flex-wrap justify-between gap-2 border-b pb-3 last:border-0 last:pb-0">
              <dt className="text-muted-foreground">{r.label}</dt>
              <dd className="font-medium">{r.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">{t.profile.changeSoon}</p>
      </section>
      {isLearner(me) && <StudentLanguages lang={lang} t={t} />}
      {isLearner(me) && (
        <section className={card}>
          <h2 className="font-semibold">{t.profile.learning}</h2>
          <OnboardingForm lang={lang} t={onboardingText} editing onSaved={() => setSaved(true)} />
          {saved && <p role="status" className="text-sm text-success">✓ {t.saved}</p>}
        </section>
      )}
    </div>
  );
}

function Switch({ on, onChange, label, hint, disabled }: { on: boolean; onChange: (v: boolean) => void; label: string; hint: string; disabled?: boolean }) {
  return (
    <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-2">
      <span>
        <span className="block font-medium">{label}</span>
        <span className="block text-sm text-muted-foreground">{hint}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        checked={on}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="relative h-7 w-12 shrink-0 rounded-full bg-muted transition-colors peer-checked:bg-brand peer-focus-visible:ring-3 peer-focus-visible:ring-brand/40 after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:after:translate-x-5"
      />
    </label>
  );
}

function Notifications({ lang, t }: { lang: Locale; t: Text }) {
  const { me } = useSession();
  const r = useResource<Schemas["NotificationSettings"]>("/me/notification-settings", lang);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  if (r.error && !r.data) return <Problem text={r.error} onRetry={r.load} retry={t.retry} />;
  if (!r.data) return <Spinner />;
  const n = t.notifications;
  const keys = (["lessonReminders", "lessonUpdates", ...(isLearner(me) ? [] : ["subscriptionReminders"])] as const) as readonly (keyof Schemas["NotificationSettings"])[];

  async function set(k: keyof Schemas["NotificationSettings"], v: boolean) {
    const before = r.data!;
    r.setData({ ...before, [k]: v }); // flip at once; undo if saving fails
    setBusy(true);
    setError(null);
    try {
      r.setData(await api<Schemas["NotificationSettings"]>("/me/notification-settings", { method: "PUT", body: { [k]: v } }));
    } catch (err) {
      r.setData(before);
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={card}>
      <p className="text-sm text-muted-foreground">{n.intro}</p>
      <div className="mt-3 divide-y">
        {keys.map((k) => (
          <Switch key={k} on={r.data![k]} disabled={busy} onChange={(v) => set(k, v)} label={n[k]} hint={n[`${k}Hint`]} />
        ))}
      </div>
      <FormError message={error} />
    </section>
  );
}

function Consents({ lang, t }: { lang: Locale; t: Text }) {
  const r = useResource<{ items: Schemas["MyConsent"][] }>("/me/consents", lang);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  if (r.error && !r.data) return <Problem text={r.error} onRetry={r.load} retry={t.retry} />;
  if (!r.data) return <Spinner />;
  const c = t.consents;

  async function answer(doc: Schemas["MyConsent"], granted: boolean) {
    setBusy(doc.kind);
    setError(null);
    try {
      r.setData(await api<{ items: Schemas["MyConsent"][] }>("/me/consents", { body: { documents: [{ kind: doc.kind, version: doc.version, granted }] } }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className={card}>
      <p className="text-sm text-muted-foreground">{c.intro}</p>
      <ul className="mt-4 divide-y">
        {r.data.items.map((d) => (
          <li key={d.kind} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="font-medium">{d.title[lang]}</p>
              <p className="text-sm text-muted-foreground">
                {c.version} {d.version} · {d.granted ? c.granted : c.notGranted}
                {d.answeredAt ? ` · ${kzWhen(d.answeredAt, lang)}` : ""} ·{" "}
                <a href={d.url[lang]} target="_blank" rel="noopener" className="text-brand hover:underline">
                  {c.open}
                </a>
              </p>
            </div>
            {d.required ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground" title={c.locked}>
                <LockIcon className="size-3.5" /> {c.required}
              </span>
            ) : (
              <Button variant={d.granted ? "outline" : "default"} disabled={busy === d.kind} onClick={() => answer(d, !d.granted)}>
                {d.granted ? c.withdraw : c.give}
              </Button>
            )}
          </li>
        ))}
      </ul>
      <FormError message={error} />
    </section>
  );
}

function Devices({ lang, t }: { lang: Locale; t: Text }) {
  const r = useResource<{ items: Schemas["SessionInfo"][] }>("/me/sessions", lang);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  if (r.error && !r.data) return <Problem text={r.error} onRetry={r.load} retry={t.retry} />;
  if (!r.data) return <Spinner />;
  const d = t.devices;
  const others = r.data.items.filter((s) => !s.current);

  async function end(id: string) {
    setBusy(true);
    setError(null);
    try {
      await api(`/me/sessions/${id}`, { method: "DELETE" });
      r.setData((x) => x && { items: x.items.filter((s) => s.id !== id) });
      setNote(fill(d.ended, { n: 1 }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }
  async function endOthers() {
    setBusy(true);
    setError(null);
    try {
      const res = await api<{ revoked: number }>("/me/sessions/revoke-all", { body: {} });
      r.setData((x) => x && { items: x.items.filter((s) => s.current) });
      setNote(fill(d.ended, { n: res.revoked }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={card}>
      <p className="text-sm text-muted-foreground">{d.intro}</p>
      <ul className="mt-4 divide-y">
        {r.data.items.map((s) => (
          <li key={s.id} className="flex flex-wrap items-center gap-3 py-3">
            <MonitorSmartphoneIcon className="size-5 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">
                {s.device.browser || s.device.os ? s.device.label : d.unknown}
                {s.current && <span className="ml-2 rounded-full bg-mint-soft px-2 py-0.5 text-xs text-success">{d.current}</span>}
              </p>
              <p className="text-sm text-muted-foreground">
                {d.lastSeen}: {kzWhen(s.lastSeenAt, lang)}
                {s.ipMasked ? ` · ${s.ipMasked}` : ""}
              </p>
            </div>
            {!s.current && (
              <Button variant="outline" disabled={busy} onClick={() => end(s.id)}>
                {d.end}
              </Button>
            )}
          </li>
        ))}
      </ul>
      {others.length === 0 ? (
        <p className="mt-2 text-sm text-muted-foreground">{d.empty}</p>
      ) : (
        <Button variant="outline" size="lg" className="mt-4" disabled={busy} onClick={endOthers}>
          {d.endOthers}
        </Button>
      )}
      {note && <p role="status" className="mt-3 text-sm text-success">✓ {note}</p>}
      <FormError message={error} />
    </section>
  );
}

function Privacy({ lang, t }: { lang: Locale; t: Text }) {
  const { me } = useSession();
  const p = t.privacy;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [code, setCode] = useState("");
  const [dialogError, setDialogError] = useState<string | null>(null);

  async function exportData() {
    setBusy(true);
    setError(null);
    try {
      await downloadMyData();
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  async function startDelete() {
    setBusy(true);
    setError(null);
    try {
      setChallenge(await api<Challenge>("/me/reauth", { body: { channel: "email" } }));
      setCode("");
      setDialogError(null);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  async function confirmDelete(e: React.FormEvent) {
    e.preventDefault();
    if (!challenge) return;
    setBusy(true);
    setDialogError(null);
    try {
      await api(`/me/reauth/${challenge.challengeId}/verify`, { body: { code } });
      await api("/me/deletion", { body: {} });
      // The API ended every session, this one too.
      location.href = href(lang, "/"); // full reload: drop everything kept for the old session
    } catch (err) {
      setDialogError(errorText(err, lang));
      if (err instanceof ApiError && err.code === "account_has_future_lessons") setChallenge(null);
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6">
      <section className={card}>
        <h2 className="font-semibold">{p.exportTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{p.exportText}</p>
        <Button variant="outline" size="lg" className="mt-4" disabled={busy} onClick={exportData}>
          {p.export}
        </Button>
      </section>
      <section className={cn(card, "ring-1 ring-destructive/20")}>
        <h2 className="font-semibold text-destructive">{p.deleteTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{p.deleteText}</p>
        <Button variant="destructive" size="lg" className="mt-4" disabled={busy || me.impersonated} onClick={startDelete}>
          {p.delete}
        </Button>
      </section>
      <FormError message={error ?? (!challenge ? dialogError : null)} />

      <Dialog open={!!challenge} onOpenChange={(o) => !o && setChallenge(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogTitle>{p.confirmTitle}</DialogTitle>
          <DialogDescription>{fill(p.codeSent, { email: challenge?.destinationMasked ?? me.emailMasked ?? "email" })}</DialogDescription>
          <form onSubmit={confirmDelete} className="grid gap-3">
            <label htmlFor="reauth-code" className="text-sm font-medium">
              {p.code}
            </label>
            <input
              id="reauth-code"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
              className="h-12 rounded-xl border bg-background px-3 text-center text-xl tracking-[0.4em]"
            />
            <FormError message={dialogError} />
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button type="button" variant="outline" onClick={() => setChallenge(null)} disabled={busy}>
                {p.cancel}
              </Button>
              <Button type="submit" variant="destructive" disabled={busy || code.length !== 6}>
                {busy ? "…" : p.confirm}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
