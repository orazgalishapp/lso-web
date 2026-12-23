"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzDay } from "@/lib/kz-time";
import { downloadMyData } from "@/lib/data-export";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/auth/fields";
import { useSession } from "@/components/app/session";
import { Logo } from "@/components/site/logo";

/** /app/restore — the account is waiting for deletion (next.kind = restore_account). */
export function RestoreScreen({ lang, t }: { lang: Locale; t: Dictionary["restore"] }) {
  const router = useRouter();
  const { me, refresh } = useSession();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const date = me.deletion ? kzDay(me.deletion.scheduledAt, lang, { day: "numeric", month: "long", year: "numeric" }) : "—";

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-dvh bg-page">
      <header className="flex h-16 items-center border-b bg-background px-4 sm:px-6">
        <Logo lang={lang} to="/app" />
      </header>
      <main className="mx-auto max-w-lg px-4 py-12">
        <section className="rounded-3xl bg-background p-6 shadow-soft sm:p-8">
          <h1 className="text-2xl font-semibold tracking-tight">{t.title}</h1>
          <p className="mt-3 text-muted-foreground">{t.text.replace("{date}", date)}</p>
          <div className="mt-6 grid gap-3">
            <Button
              size="xl"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await api("/me/deletion/cancel", { body: {} });
                  await refresh();
                  router.replace(href(lang, "/app"));
                })
              }
            >
              {t.restore}
            </Button>
            <Button size="xl" variant="outline" disabled={busy} onClick={() => run(downloadMyData)}>
              {t.export}
            </Button>
            <Button
              size="xl"
              variant="ghost"
              disabled={busy}
              onClick={() =>
                run(async () => {
                  await api("/auth/logout", { body: {} }).catch(() => undefined);
                  location.href = href(lang, "/"); // full reload: drop everything kept for the old session
                })
              }
            >
              {t.logout}
            </Button>
          </div>
          <div className="mt-4">
            <FormError message={error} />
          </div>
        </section>
      </main>
    </div>
  );
}
