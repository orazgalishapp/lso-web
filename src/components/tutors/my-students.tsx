"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDownIcon, Loader2Icon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { api, type Booking } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { kzWhen } from "@/lib/kz-time";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar } from "@/components/live/my-lessons";
import { cn } from "@/lib/utils";
import { StudentPath } from "@/components/course/student-path";
import { StudentProfileCard } from "@/components/course/student-profile";

type Text = Dictionary["students"];
type Row = {
  id: string;
  name: string;
  count: number;
  next: string | null;
  last: string | null;
  invite: boolean;
  lastBooking: string | null;
  /** The library lesson of the last lesson's plan (preselected when recording it). */
  lastLessonId: string | null;
};
const fill = (s: string, v: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Tutor «Ученики»: built from the tutor's own lessons (the API has no separate list yet). */
export function MyStudents({ lang, t }: { lang: Locale; t: Text }) {
  const [items, setItems] = useState<Booking[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<string | null>(null);
  const load = useCallback(async () => {
    setError(null);
    try {
      const [u, p] = await Promise.all([
        api<{ items: Booking[] }>("/bookings?when=upcoming"),
        api<{ items: Booking[] }>("/bookings?when=past"),
      ]);
      setItems([...u.items, ...p.items].filter((b) => b.myRole === "tutor"));
    } catch (err) {
      setError(errorText(err, lang));
    }
  }, [lang]);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- first load
    void load();
  }, [load]);

  const rows = useMemo(() => {
    const by = new Map<string, Row>();
    const now = new Date().toISOString();
    for (const b of items ?? []) {
      const r = by.get(b.counterpart.id) ?? {
        id: b.counterpart.id,
        name: b.counterpart.displayName || "—",
        count: 0,
        next: null,
        last: null,
        invite: false,
        lastBooking: null,
        lastLessonId: null,
      };
      r.count += 1;
      r.invite ||= b.source === "tutor_invite";
      if (
        b.status === "booked" &&
        b.startsAt >= now &&
        (!r.next || b.startsAt < r.next)
      )
        r.next = b.startsAt;
      if (b.startsAt < now && (!r.last || b.startsAt > r.last)) {
        r.last = b.startsAt;
        r.lastBooking = b.id;
        r.lastLessonId = b.plan?.courseLessonId ?? null;
      }
      by.set(r.id, r);
    }
    return [...by.values()].sort(
      (a, b) =>
        (a.next ?? "9").localeCompare(b.next ?? "9") ||
        (b.last ?? "").localeCompare(a.last ?? ""),
    );
  }, [items]);

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {t.title}
      </h1>
      <p className="mt-1 text-muted-foreground">{t.hint}</p>
      <div className="mt-6">
        {error ? (
          <div
            role="alert"
            className="rounded-3xl bg-background p-6 text-center shadow-soft"
          >
            <p className="text-destructive">{error}</p>
            <Button variant="outline" className="mt-4" onClick={load}>
              {t.retry}
            </Button>
          </div>
        ) : !items ? (
          <div
            role="status"
            className="grid place-items-center py-16 text-muted-foreground"
          >
            <Loader2Icon className="size-6 animate-spin" />
          </div>
        ) : rows.length === 0 ? (
          <div className="rounded-3xl bg-background p-6 shadow-soft">
            <p className="text-muted-foreground">{t.empty}</p>
            <Link
              href={href(lang, "/app/lessons/schedule")}
              className={cn(buttonVariants(), "mt-4 h-10")}
            >
              {t.toSchedule}
            </Link>
          </div>
        ) : (
          <ul className="grid gap-3">
            {rows.map((r) => (
              <li
                key={r.id}
                className="rounded-3xl bg-background p-4 shadow-soft"
              >
                <div className="flex items-center gap-4">
                  <Avatar name={r.name} className="size-11" />
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="text-base font-semibold">{r.name}</p>
                    <p className="text-muted-foreground">
                      {fill(t.lessons, { n: r.count })} ·{" "}
                      {r.invite ? t.fromInvite : t.fromCatalog}
                    </p>
                    {r.next && (
                      <p>{fill(t.next, { when: kzWhen(r.next, lang) })}</p>
                    )}
                    {!r.next && r.last && (
                      <p className="text-muted-foreground">
                        {fill(t.last, { when: kzWhen(r.last, lang) })}
                      </p>
                    )}
                  </div>
                  <Button
                    variant="outline"
                    className="h-9 shrink-0"
                    aria-expanded={open === r.id}
                    onClick={() => setOpen(open === r.id ? null : r.id)}
                  >
                    {t.course}
                    <ChevronDownIcon
                      className={cn(
                        "size-4 transition-transform",
                        open === r.id && "rotate-180",
                      )}
                    />
                  </Button>
                </div>
                {open === r.id && (
                  <div className="mt-4 grid gap-4 border-t pt-4">
                    <StudentProfileCard lang={lang} studentId={r.id} />
                    <StudentPath
                      lang={lang}
                      studentId={r.id}
                      bookingId={r.lastBooking}
                      suggestLessonId={r.lastLessonId}
                    />
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
