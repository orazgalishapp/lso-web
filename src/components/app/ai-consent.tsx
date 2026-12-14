"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { SparklesIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, ApiError } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

type Text = Dictionary["aiConsent"];
type LegalDoc = { kind: string; version: string; url: Record<Locale, string> };

/** Thrown when the person said «Не сейчас»; callers show `text.declined` or nothing. */
export class AiConsentDeclined extends Error {
  constructor() {
    super("ai_consent_declined");
  }
}

type Run = <T>(call: () => Promise<T>) => Promise<T>;
/** `ask`: open the window directly (for features that keep working without AI and only offer it). */
const Ctx = createContext<{ run: Run; ask: () => Promise<boolean>; declined: string } | null>(null);

/** True when the API refused because the «Использование ИИ» consent is missing (decision 1B, API 0.18.0). */
export const needsAiConsent = (err: unknown) =>
  err instanceof ApiError &&
  err.code === "consent_required" &&
  Array.isArray(err.params.kinds) &&
  (err.params.kinds as string[]).includes("ai_external_processing");

/**
 * Wrap every API call that uses AI: `const { run } = useAiConsent(); await run(() => api(...))`.
 * If the API answers `422 consent_required` for `ai_external_processing`, the window asks once,
 * saves the answer (`POST /v1/me/consents`) and repeats the call.
 */
export function useAiConsent() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAiConsent outside AiConsentProvider");
  return c;
}

export function AiConsentProvider({ lang, text, children }: { lang: Locale; text: Text; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [doc, setDoc] = useState<LegalDoc | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const answer = useRef<((ok: boolean) => void) | null>(null);

  const ask = useCallback(async (): Promise<boolean> => {
    const { items } = await api<{ items: LegalDoc[] }>("/legal/documents");
    const d = items.find((i) => i.kind === "ai_external_processing");
    if (!d) return false;
    setDoc(d);
    setError(null);
    setOpen(true);
    return new Promise<boolean>((resolve) => {
      answer.current = resolve;
    });
  }, []);

  const run: Run = useCallback(
    async (call) => {
      try {
        return await call();
      } catch (err) {
        if (!needsAiConsent(err)) throw err;
        if (!(await ask())) throw new AiConsentDeclined();
        return call();
      }
    },
    [ask],
  );

  function close(ok: boolean) {
    setOpen(false);
    answer.current?.(ok);
    answer.current = null;
  }

  async function agree() {
    if (!doc) return;
    setBusy(true);
    try {
      await api("/me/consents", { body: { documents: [{ kind: doc.kind, version: doc.version, granted: true }] } });
      close(true);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Ctx.Provider value={{ run, ask, declined: text.declined }}>
      {children}
      <Dialog open={open} onOpenChange={(o) => !o && close(false)}>
        <DialogContent className="sm:max-w-md" showCloseButton={false}>
          <DialogTitle className="flex items-center gap-2 text-lg">
            <span className="rounded-md bg-ai-soft px-1.5 py-0.5 text-xs font-semibold text-ai">ИИ</span>
            {text.title}
          </DialogTitle>
          <DialogDescription className="text-foreground/80">{text.intro}</DialogDescription>
          <ul className="space-y-2">
            {text.points.map((p) => (
              <li key={p} className="flex gap-2">
                <SparklesIcon className="mt-0.5 size-4 shrink-0 text-ai" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          {doc && (
            <a href={doc.url[lang]} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline">
              {text.readDoc}
            </a>
          )}
          {error && (
            <p role="alert" className="rounded-lg bg-destructive/10 px-3 py-2 text-destructive">
              {error}
            </p>
          )}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => close(false)} disabled={busy}>
              {text.decline}
            </Button>
            <Button onClick={agree} disabled={busy} className="bg-ai hover:bg-ai/90">
              {busy ? "…" : text.agree}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
