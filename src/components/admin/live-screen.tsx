"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { api, ApiError } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------- API shape (lso-api GET /v1/admin/analytics/live)

type Live = {
  at: string;
  online: { session: string; page: string; startedAt: string; lastAt: string; pageViews: number; device: string; os: string; browser: string; lang: string; source: string; user: { id: string; displayName: string } | null }[];
  feed: { id: string; type: "view" | "click"; path: string; label: string; target: string; at: string; device: string; session: string; source: string; who: string | null }[];
  moments: { kind: "signup" | "booking" | "payment"; at: string; who: string; detail: string }[];
  perMinute: number[];
  today: { visitors: number; pageViews: number; clicks: number; signups: number; bookings: number };
};

const EVERY_MS = 5_000;
const DEV: Record<string, string> = { mobile: "📱", tablet: "📱", desktop: "💻" };

const time = (iso: string) => new Date(iso).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Almaty" });
function ago(iso: string, now: number) {
  const s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
  return s < 60 ? `${s} с назад` : s < 3600 ? `${Math.floor(s / 60)} мин назад` : `${Math.floor(s / 3600)} ч назад`;
}
function length(iso: string, now: number) {
  const s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
  return s < 60 ? `${s} с` : `${Math.floor(s / 60)} мин`;
}

/**
 * «Вживую»: who is on the site right now, a running feed of page views and clicks, and sign-ups, bookings and
 * payments as they happen. Asks the API every 5 seconds while the page is visible. `full` = the stand-alone
 * screen at /admin/live (for a second monitor or a phone).
 */
export function LiveScreen({ full = false, lang = "ru" }: { full?: boolean; lang?: string }) {
  const [d, setD] = useState<Live | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [now, setNow] = useState(0); // set after the first load (no clock during prerender)
  const seen = useRef<Set<string>>(new Set());
  const [fresh, setFresh] = useState<Set<string>>(new Set());

  const load = useCallback(async () => {
    try {
      const next = await api<Live>("/admin/analytics/live");
      // Highlight events that arrived since the last look.
      const first = seen.current.size === 0;
      const added = new Set(next.feed.filter((f) => !seen.current.has(f.id)).map((f) => f.id));
      next.feed.forEach((f) => seen.current.add(f.id));
      setFresh(first ? new Set() : added);
      setD(next);
      setErr(null);
    } catch (e) {
      setErr(errorText(e instanceof ApiError ? e : new ApiError(0, "network"), "ru"));
    }
    setNow(Date.now());
  }, []);

  useEffect(() => {
    if (paused) return;
    void load();
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") void load();
    }, EVERY_MS);
    const tick = window.setInterval(() => setNow(Date.now()), 1000);
    return () => {
      window.clearInterval(id);
      window.clearInterval(tick);
    };
  }, [load, paused]);

  const max = Math.max(1, ...(d?.perMinute ?? [0]));

  return (
    <div className={cn("space-y-4", full && "min-h-screen bg-page p-4 md:p-6")}>
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex items-center gap-2 text-lg font-semibold">
          <span className={cn("relative inline-flex size-3", paused && "opacity-40")}>
            {!paused && <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />}
            <span className="relative inline-flex size-3 rounded-full bg-mint" />
          </span>
          {d ? d.online.length : "…"} на сайте сейчас
        </span>
        <span className="text-sm text-muted-foreground">{paused ? "пауза" : `обновляется каждые ${EVERY_MS / 1000} с`}</span>
        <div className="ml-auto flex gap-2">
          <button onClick={() => setPaused(!paused)} className="rounded-full border bg-white px-3 py-1.5 text-sm hover:bg-muted">
            {paused ? "▶ Продолжить" : "❚❚ Пауза"}
          </button>
          {!full && (
            <a href={`/${lang}/admin/live`} target="_blank" rel="noreferrer" className="rounded-full border bg-white px-3 py-1.5 text-sm hover:bg-muted">
              ⤢ На весь экран
            </a>
          )}
        </div>
      </div>

      {err && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}

      {d && (
        <>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {(
              [
                ["Посетителей сегодня", d.today.visitors],
                ["Просмотров сегодня", d.today.pageViews],
                ["Кликов сегодня", d.today.clicks],
                ["Регистраций сегодня", d.today.signups],
                ["Записей на уроки сегодня", d.today.bookings],
              ] as const
            ).map(([label, v]) => (
              <div key={label} className="rounded-2xl border bg-white p-4">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">{v.toLocaleString("ru-RU")}</p>
              </div>
            ))}
          </div>

          <section className="rounded-2xl border bg-white p-4">
            <div className="mb-2 flex justify-between text-sm">
              <h3 className="font-semibold">Просмотры за последние 30 минут</h3>
              <span className="text-muted-foreground tabular-nums">сейчас: {d.perMinute.at(-1)} / мин</span>
            </div>
            <div className="flex h-16 items-end gap-[2px]">
              {d.perMinute.map((v, i) => (
                <div key={i} className="flex h-full flex-1 items-end" title={`${30 - i} мин назад: ${v}`}>
                  <div className={cn("w-full rounded-t-[3px]", i === 29 ? "bg-brand-dark" : "bg-brand")} style={{ height: v ? `${Math.max(4, (v / max) * 100)}%` : "1px", opacity: v ? 1 : 0.3 }} />
                </div>
              ))}
            </div>
            <div className="mt-1 flex justify-between text-[11px] text-muted-foreground">
              <span>30 мин назад</span>
              <span>сейчас</span>
            </div>
          </section>

          <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
            <section className="rounded-2xl border bg-white p-4">
              <h3 className="mb-3 font-semibold">Кто на сайте (активны последние 5 минут)</h3>
              {d.online.length === 0 ? (
                <p className="text-sm text-muted-foreground">Сейчас никого нет.</p>
              ) : (
                <ul className="divide-y">
                  {d.online.map((o) => (
                    <li key={o.session} className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2 text-sm">
                      <span className="text-lg" aria-hidden>{DEV[o.device] ?? "🌐"}</span>
                      <span className="min-w-[110px] font-medium">{o.user ? o.user.displayName : <span className="text-muted-foreground">Гость</span>}</span>
                      <span className="rounded-full bg-brand-soft px-2 py-0.5 font-mono text-xs">{o.page || "—"}</span>
                      <span className="text-xs text-muted-foreground">
                        на сайте {length(o.startedAt, now)} · {o.pageViews} стр. · {o.source || "прямой заход"} · {[o.os, o.browser, o.lang].filter(Boolean).join(" · ")}
                      </span>
                      <span className="ml-auto text-xs text-muted-foreground tabular-nums">{ago(o.lastAt, now)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="rounded-2xl border bg-white p-4">
              <h3 className="mb-3 font-semibold">Важное за сутки</h3>
              {d.moments.length === 0 ? (
                <p className="text-sm text-muted-foreground">Пока ничего.</p>
              ) : (
                <ul className="space-y-2 text-sm">
                  {d.moments.map((m, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span aria-hidden>{m.kind === "signup" ? "🎉" : m.kind === "booking" ? "📅" : "💳"}</span>
                      <span className="flex-1">
                        <b>{m.who || "—"}</b>{" "}
                        {m.kind === "signup" ? "зарегистрировался(-ась)" : m.kind === "booking" ? `записался(-ась) на урок ${m.detail}` : `оплатил(а) подписку ${Number(m.detail).toLocaleString("ru-RU")} ₸`}
                      </span>
                      <span className="text-xs text-muted-foreground tabular-nums">{ago(m.at, now)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>

          <section className="rounded-2xl border bg-white p-4">
            <h3 className="mb-3 font-semibold">Лента: что происходит</h3>
            {d.feed.length === 0 ? (
              <p className="text-sm text-muted-foreground">За сутки событий нет.</p>
            ) : (
              <ul className={cn("divide-y text-sm", full ? "max-h-none" : "max-h-[480px] overflow-y-auto")}>
                {d.feed.map((f) => (
                  <li key={f.id} className={cn("flex flex-wrap items-center gap-x-3 gap-y-0.5 px-1 py-1.5 transition-colors duration-1000", fresh.has(f.id) && "bg-sun-soft")}>
                    <span className="w-[70px] text-xs text-muted-foreground tabular-nums">{time(f.at)}</span>
                    <span aria-hidden>{DEV[f.device] ?? "🌐"}</span>
                    <span className="min-w-[90px]">{f.who ?? <span className="text-muted-foreground">гость {f.session.slice(0, 4)}</span>}</span>
                    {f.type === "view" ? (
                      <span>
                        открыл(а) <span className="font-mono text-xs">{f.path}</span>
                        {f.source && <span className="text-xs text-muted-foreground"> · пришёл(-ла) из {f.source}</span>}
                      </span>
                    ) : (
                      <span>
                        нажал(а) <b>«{f.label || "—"}»</b> <span className="text-xs text-muted-foreground">на <span className="font-mono">{f.path}</span>{f.target && <> → <span className="font-mono">{f.target}</span></>}</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
          <p className="text-xs text-muted-foreground">Время — Алматы. Последнее обновление: {time(d.at)}.</p>
        </>
      )}
    </div>
  );
}
