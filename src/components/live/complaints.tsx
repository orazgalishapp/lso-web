"use client";

import { useCallback, useEffect, useState } from "react";
import { FlagIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Schemas } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FormError } from "@/components/auth/fields";
import { cn } from "@/lib/utils";

type T = Dictionary["app"]["lessons"]["complaint"];
type Complaint = Schemas["Complaint"];
type Kind = Schemas["ComplaintType"];
const KINDS: Kind[] = ["lesson_not_held", "paid_no_lesson", "behaviour", "other"];

/** «Пожаловаться» (Ф4): the form in a window. Used on a past lesson and in the room's «⚑ Проблема» menu. */
export function ComplaintDialog({
  bookingId,
  lang,
  t,
  open,
  onOpenChange,
  onSent,
}: {
  bookingId: string;
  lang: Locale;
  t: T;
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSent?: (c: Complaint) => void;
}) {
  const [kind, setKind] = useState<Kind>("lesson_not_held");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const c = await api<Complaint>(`/bookings/${bookingId}/complaints`, { body: { type: kind, text: text.trim() } });
      setText("");
      onSent?.(c);
      onOpenChange(false);
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogTitle>{t.title}</DialogTitle>
        <DialogDescription>{t.textHint}</DialogDescription>
        <form onSubmit={send} className="grid gap-4">
          <fieldset className="grid gap-2">
            <legend className="mb-1 text-sm font-medium">{t.type}</legend>
            {KINDS.map((k) => (
              <label key={k} className={cn("flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3", kind === k && "border-brand bg-brand-soft")}>
                <input type="radio" name="complaint-type" value={k} checked={kind === k} onChange={() => setKind(k)} className="accent-brand" />
                {t.types[k]}
              </label>
            ))}
          </fieldset>
          <label className="grid gap-1 text-sm font-medium">
            {t.text}
            <textarea
              required
              minLength={10}
              maxLength={2000}
              rows={4}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="rounded-xl border bg-background p-3 text-base font-normal"
            />
          </label>
          <FormError message={error} />
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={busy}>
              {t.cancel}
            </Button>
            <Button type="submit" disabled={busy || text.trim().length < 10}>
              {busy ? "…" : t.send}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

/** Complaints on one lesson (mine and about me), the «Пожаловаться» button and the one reply the other side may write. */
export function LessonComplaints({ bookingId, lang, t, onToast }: { bookingId: string; lang: Locale; t: T; onToast: (s: string) => void }) {
  const [items, setItems] = useState<Complaint[] | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setItems((await api<{ items: Complaint[] }>(`/bookings/${bookingId}/complaints`)).items);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [bookingId, lang]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  const mineExists = items?.some((c) => c.mine);
  return (
    <section className="sm:col-span-2">
      {items && items.length > 0 && (
        <>
          <h3 className="font-semibold">{t.list}</h3>
          <ul className="mt-2 grid gap-2">
            {items.map((c) => (
              <ComplaintItem key={c.id} c={c} lang={lang} t={t} onChange={(x) => setItems((list) => list && list.map((y) => (y.id === x.id ? x : y)))} />
            ))}
          </ul>
        </>
      )}
      {!mineExists && (
        <Button variant="ghost" className="mt-2 text-muted-foreground" onClick={() => setOpen(true)}>
          <FlagIcon className="size-4" /> {t.button}
        </Button>
      )}
      <FormError message={error} />
      <ComplaintDialog
        bookingId={bookingId}
        lang={lang}
        t={t}
        open={open}
        onOpenChange={setOpen}
        onSent={(c) => {
          setItems((list) => [...(list ?? []), c]);
          onToast(t.sent);
        }}
      />
    </section>
  );
}

function ComplaintItem({ c, lang, t, onChange }: { c: Complaint; lang: Locale; t: T; onChange: (c: Complaint) => void }) {
  const [reply, setReply] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canReply = !c.mine && !c.reply && (c.status === "new" || c.status === "in_review");

  async function send(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      onChange(await api<Complaint>(`/complaints/${c.id}/reply`, { body: { text: reply.trim() } }));
    } catch (err) {
      setError(errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  return (
    <li className="rounded-xl bg-muted/60 p-3">
      <p className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <b className="text-foreground">{c.mine ? t.mine : t.aboutMe}</b> · {t.types[c.type]} · {kzWhen(c.createdAt, lang)}
        <span className="rounded-full bg-background px-2 py-0.5">{t.status[c.status]}</span>
      </p>
      <p className="mt-1 whitespace-pre-line">{c.text}</p>
      {c.reply && (
        <p className="mt-2 border-l-2 pl-3">
          <span className="text-xs text-muted-foreground">{t.answer}: </span>
          {c.reply}
        </p>
      )}
      {c.resolution && (
        <p className="mt-2 rounded-lg bg-background p-2">
          <span className="text-xs text-muted-foreground">{t.resolution}: </span>
          {c.resolution}
        </p>
      )}
      {canReply && (
        <form onSubmit={send} className="mt-2 flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor={`reply-${c.id}`}>
            {t.replyPlaceholder}
          </label>
          <input
            id={`reply-${c.id}`}
            value={reply}
            maxLength={2000}
            onChange={(e) => setReply(e.target.value)}
            placeholder={t.replyPlaceholder}
            className="h-11 flex-1 rounded-xl border bg-background px-3"
          />
          <Button type="submit" disabled={busy || !reply.trim()}>
            {t.reply}
          </Button>
        </form>
      )}
      <FormError message={error} />
    </li>
  );
}
