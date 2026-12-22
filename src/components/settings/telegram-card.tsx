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
import { cn } from "@/lib/utils";
import { TelegramQr } from "./telegram-qr";

type Status = Schemas["TelegramStatus"];

/** The same bot link in Telegram Web, for computers without the Telegram app (t.me only opens the app). */
function webLink(url: string): string {
  const u = new URL(url);
  const app = `tg://resolve?domain=${u.pathname.slice(1)}&start=${u.searchParams.get("start") ?? ""}`;
  return `https://web.telegram.org/a/#?tgaddr=${encodeURIComponent(app)}`;
}

/** Connect the UiLearn Telegram bot. While the bot is switched off on the server: nothing, or a note on its own page. */
export function TelegramCard({ lang, t, page = false }: { lang: Locale; t: Dictionary["settings"]; page?: boolean }) {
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

  // The bot may be opened on another device (QR code), so keep asking while the link is valid.
  useEffect(() => {
    if (!url) return;
    const ask = setInterval(() => document.visibilityState === "visible" && void load(), 4000);
    const expire = setTimeout(() => setUrl(null), 10 * 60_000);
    return () => {
      clearInterval(ask);
      clearTimeout(expire);
    };
  }, [url, load]);

  if (!status) return null;
  if (!status.available || !status.consent) return page ? <p className="text-muted-foreground">{s.off}</p> : null;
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
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="hidden w-44 shrink-0 sm:block">
                <TelegramQr url={url} label={s.qrLabel} />
              </div>
              <div>
                <p className="mb-3 hidden text-sm sm:block">{s.scan}</p>
                <div className="flex flex-wrap gap-2">
                  <a href={url} target="_blank" rel="noopener noreferrer" className={buttonVariants({ size: "lg" })}>
                    {bot(s.open)}
                  </a>
                  <a href={webLink(url)} target="_blank" rel="noopener noreferrer" className={cn(buttonVariants({ size: "lg", variant: "outline" }))}>
                    {s.openWeb}
                  </a>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{s.openHint}</p>
                <p className="mt-1 hidden text-sm text-muted-foreground sm:block">{s.openWebHint}</p>
              </div>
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
