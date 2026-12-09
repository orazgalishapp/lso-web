"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CircleDotIcon, DownloadIcon, Trash2Icon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import { api, type Booking } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

export type Consent = Booking["recording"];

export type LessonRecording = {
  id: string;
  status: "recording" | "processing" | "ready" | "failed";
  startedAt: string;
  endedAt: string | null;
  durationSec: number | null;
  sizeBytes: number | null;
  deleteAfter: string;
};

const T = {
  ru: {
    on: "Запись идёт",
    off: "Без записи",
    rule: "Урок записывается, только если согласны оба. Любой может остановить запись в любой момент.",
    you: "Вы",
    yes: "согласны",
    no: "против",
    yesOther: "согласен(на)",
    noOther: "против",
    unknown: "не ответил(а)",
    allow: "Согласен(на) на запись",
    deny: "Не записывать",
    waiting: "Запись начнётся, когда урок начнётся и оба согласятся.",
    starting: "Оба согласны — запись включается…",
    stopped: "Запись остановлена",
    recordings: "Записи урока",
    part: "Часть",
    processing: "Обрабатывается…",
    failed: "Не удалось сохранить",
    deletesOn: "Удалится",
    remove: "Удалить",
    removeConfirm: "Удалить запись для вас обоих? Это нельзя отменить.",
    download: "Скачать",
  },
  kk: {
    on: "Жазба жүріп жатыр",
    off: "Жазбасыз",
    rule: "Сабақ екеуі де келіссе ғана жазылады. Кез келген адам жазбаны кез келген сәтте тоқтата алады.",
    you: "Сіз",
    yes: "келісесіз",
    no: "қарсы",
    yesOther: "келіседі",
    noOther: "қарсы",
    unknown: "жауап бермеді",
    allow: "Жазуға келісемін",
    deny: "Жазбау",
    waiting: "Жазба сабақ басталып, екеуі келіскенде басталады.",
    starting: "Екеуі келісті — жазба қосылып жатыр…",
    stopped: "Жазба тоқтатылды",
    recordings: "Сабақ жазбалары",
    part: "Бөлім",
    processing: "Өңделіп жатыр…",
    failed: "Сақталмады",
    deletesOn: "Өшіріледі",
    remove: "Өшіру",
    removeConfirm: "Жазбаны екеуіңіз үшін де өшіру керек пе? Бұны қайтару мүмкін емес.",
    download: "Жүктеу",
  },
};

/** My and the other person's answer for one lesson; `save` sends mine to the API. */
export function useRecordingConsent(bookingId: string | null, initial: Consent | null, lang: Locale) {
  const [consent, setConsent] = useState<Consent | null>(initial);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const save = useCallback(
    async (granted: boolean) => {
      if (!bookingId) return null;
      setBusy(true);
      setError(null);
      try {
        const b = await api<Booking>(`/bookings/${bookingId}/recording-consent`, { method: "PUT", body: { granted } });
        setConsent(b.recording);
        return b.recording;
      } catch (err) {
        setError(errorText(err, lang));
        return null;
      } finally {
        setBusy(false);
      }
    },
    [bookingId, lang],
  );
  /** The other person changed their answer (data message in the room). */
  const setTheirs = useCallback((theirs: boolean) => {
    setConsent((c) => (c ? { ...c, theirs, allowed: c.mine === true && theirs } : c));
  }, []);
  return { consent, save, setTheirs, error, busy };
}

/**
 * Top-bar control in a real lesson: red "recording" while LiveKit records the room, otherwise "no recording".
 * Opens a small panel with both answers and my yes / no.
 */
export function RecordingControl({
  lang,
  other,
  isRecording,
  rec,
  onChanged,
}: {
  lang: Locale;
  other: string;
  /** LiveKit's own "this room is being recorded" (the truth both people see). */
  isRecording: boolean;
  rec: ReturnType<typeof useRecordingConsent>;
  onChanged: (granted: boolean) => void;
}) {
  const t = T[lang];
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  const c = rec.consent;
  const word = (v: boolean | null | undefined) => (v === true ? t.yes : v === false ? t.no : t.unknown);
  async function answer(granted: boolean) {
    const r = await rec.save(granted);
    if (r) onChanged(granted);
  }

  return (
    <div ref={box} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition",
          isRecording ? "bg-red-500/15 text-red-300 hover:bg-red-500/25" : "bg-white/10 text-white/70 hover:bg-white/15",
        )}
      >
        <i className={cn("size-2 rounded-full", isRecording ? "animate-pulse bg-red-500" : "bg-white/40")} />
        <span className="hidden sm:inline">{isRecording ? t.on : t.off}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-9 z-30 w-72 rounded-2xl bg-[#211f2b] p-4 text-sm text-white shadow-xl ring-1 ring-white/10">
          <p className="text-white/70">{t.rule}</p>
          <ul className="mt-3 grid gap-1">
            <li>
              {t.you}: <b className="font-medium">{word(c?.mine)}</b>
            </li>
            <li>
              {other}: <b className="font-medium">{c?.theirs === true ? t.yesOther : c?.theirs === false ? t.noOther : t.unknown}</b>
            </li>
          </ul>
          {!isRecording && c?.allowed && <p className="mt-2 text-xs text-white/60">{t.starting}</p>}
          {!isRecording && !c?.allowed && <p className="mt-2 text-xs text-white/60">{t.waiting}</p>}
          {rec.error && <p className="mt-2 rounded-lg bg-red-500/15 px-2 py-1 text-xs text-red-200">{rec.error}</p>}
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              disabled={rec.busy || c?.mine === true}
              onClick={() => answer(true)}
              className="rounded-xl bg-white/10 px-3 py-2 text-xs font-medium hover:bg-white/15 disabled:opacity-40"
            >
              <CircleDotIcon className="mr-1 inline size-3.5 text-red-400" />
              {t.allow}
            </button>
            <button
              disabled={rec.busy || c?.mine === false}
              onClick={() => answer(false)}
              className="rounded-xl bg-white/10 px-3 py-2 text-xs font-medium hover:bg-white/15 disabled:opacity-40"
            >
              {t.deny}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const fmtDur = (sec: number | null) => (sec === null ? "" : `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`);

/** Past lesson: its recordings with a player, download and delete (either person). `empty` when there are none. */
export function LessonRecordings({ bookingId, lang, empty = null }: { bookingId: string; lang: Locale; empty?: React.ReactNode }) {
  const t = T[lang];
  const [items, setItems] = useState<LessonRecording[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let off = false;
    api<{ items: LessonRecording[] }>(`/bookings/${bookingId}/recordings`)
      // A failed attempt has no video: nothing to show.
      .then((r) => !off && setItems(r.items.filter((x) => x.status !== "failed")))
      .catch(() => !off && setItems([]));
    return () => {
      off = true;
    };
  }, [bookingId]);

  async function remove(id: string) {
    if (!window.confirm(t.removeConfirm)) return;
    try {
      await api(`/bookings/${bookingId}/recordings/${id}`, { method: "DELETE" });
      setItems((xs) => xs?.filter((x) => x.id !== id) ?? null);
    } catch (err) {
      setError(errorText(err, lang));
    }
  }

  if (!items) return null;
  if (!items.length) return <>{empty}</>;
  const day = (iso: string) => new Intl.DateTimeFormat(lang === "kk" ? "kk-KZ" : "ru-RU", { day: "numeric", month: "long", timeZone: "Asia/Almaty" }).format(new Date(iso));
  return (
    <section className="mt-3 rounded-2xl bg-muted/50 p-3">
      <h4 className="text-sm font-medium">{t.recordings}</h4>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
      <ul className="mt-2 grid gap-3">
        {items.map((r, i) => {
          const src = `/api/v1/bookings/${bookingId}/recordings/${r.id}/file`;
          return (
            <li key={r.id} className="grid gap-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                {items.length > 1 && (
                  <span className="font-medium text-foreground">
                    {t.part} {i + 1}
                  </span>
                )}
                {r.durationSec !== null && <span className="tabular-nums">{fmtDur(r.durationSec)}</span>}
                {r.status === "processing" || r.status === "recording" ? <span>{t.processing}</span> : null}
                {r.status === "failed" && <span className="text-destructive">{t.failed}</span>}
                <span>
                  {t.deletesOn} {day(r.deleteAfter)}
                </span>
                <span className="ml-auto flex gap-1">
                  {r.status === "ready" && (
                    <a href={src} download="lso-lesson.mp4" className="inline-flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-background">
                      <DownloadIcon className="size-3.5" />
                      {t.download}
                    </a>
                  )}
                  <button onClick={() => remove(r.id)} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 hover:bg-background hover:text-destructive">
                    <Trash2Icon className="size-3.5" />
                    {t.remove}
                  </button>
                </span>
              </div>
              {r.status === "ready" && <video src={src} controls preload="metadata" className="aspect-video w-full rounded-xl bg-black" />}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Device check, real lesson: the other person's answer under the yes / no buttons. */
export function ConsentNote({ consent, other, lang, error }: { consent: Consent | null; other: string; lang: Locale; error: string | null }) {
  const t = T[lang];
  if (!consent && !error) return null;
  const word = (v: boolean | null | undefined) => (v === true ? t.yesOther : v === false ? t.noOther : t.unknown);
  return (
    <p className="mt-2 text-xs text-muted-foreground">
      {error ? <span className="text-destructive">{error}</span> : <>{other}: {word(consent?.theirs)}</>}
    </p>
  );
}
