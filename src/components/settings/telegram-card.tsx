"use client";

import { useCallback, useEffect, useState } from "react";
import { SendIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { FormError } from "@/components/auth/fields";
import { useSession } from "@/components/app/session";
import { Button, buttonVariants } from "@/components/ui/button";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";

type Status = Schemas["TelegramStatus"];

/** Connect the UiLearn Telegram bot. Shows nothing while the bot is switched off on the server. */
export function TelegramCard({ lang, t }: { lang: Locale; t: Dictionary["settings"] }) {
  const { me } = useSession();
  const s = t.telegram;
  const [status, setStatus] = useState<Status | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const next = await api<Status>("/me/telegram");
      setStatus(next);
      if (next.linked) setUrl(null);
    } catch {
      // The rest of the page works without this card.
    }
  }, []);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
    // Back from Telegram: show that it is connected.
    const seen = () => document.visibilityState === "visible" && void load();
    document.addEventListener("visibilitychange", seen);
    window.addEventListener("focus", seen);
    return () => {
      document.removeEventListener("visibilitychange", seen);
      window.removeEventListener("focus", seen);
    };
  }, [load]);

  if (!status?.available || !status.consent) return null;
  const { consent } = status;
  const bot = (text: string) => text.replace("{bot}", status.botUsername);

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }
  const connect = () => run(async () => setUrl((await api<{ url: string }>("/me/telegram/link", { body: { consentVersion: consent.version } })).url));
  const disconnect = () =>
    run(async () => {
      await api("/me/telegram", { method: "DELETE" });
      setAgreed(false);
      await load();
    });

  return (
    <section className="rounded-3xl bg-background p-5 shadow-soft sm:p-6" aria-labelledby="telegram-title">
      <h2 id="telegram-title" className="flex flex-wrap items-center gap-2 font-semibold">
        <SendIcon className="size-5 text-brand" aria-hidden />
        {s.title}
        {status.linked && <span className="rounded-full bg-mint-soft px-2 py-0.5 text-xs font-medium text-success">{s.linked}</span>}
      </h2>
      {status.linked ? (
        <>
          <p className="mt-1 text-sm text-muted-foreground">{status.blocked ? s.blocked : status.notifications ? bot(s.linkedHint) : s.muted}</p>
          <Button variant="outline" size="lg" className="mt-4" disabled={busy || me.impersonated} onClick={disconnect}>
            {s.disconnect}
          </Button>
        </>
      ) : (
        <>
          <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
          {url ? (
            <div className="mt-4">
              <a href={url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}>
                {bot(s.open)}
              </a>
              <p className="mt-2 text-sm text-muted-foreground">{s.openHint}</p>
            </div>
          ) : (
            <>
              <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 size-5 shrink-0 accent-brand" />
                <span>
                  {s.agree}{" "}
                  <a href={consent.url[lang]} target="_blank" rel="noopener" className="text-brand hover:underline">
                    {s.document}
                  </a>
                </span>
              </label>
              <Button size="lg" className="mt-4" disabled={!agreed || busy || me.impersonated} onClick={connect}>
                {s.connect}
              </Button>
            </>
          )}
        </>
      )}
      <FormError message={error} />
    </section>
  );
}
