"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Site analytics for the admin «Аналитика» tab: page views, time on each page (only while the tab is visible),
 * how far people scroll and what they click (button or link text only — never typed text or form values).
 * A random id is kept in this browser (no cookie). Visitors with «Do Not Track» / GPC on are not counted.
 * Events go in small batches to /api/v1/analytics/events.
 */

type Ev = { type: "view" | "leave" | "click"; path: string; at: number; durationMs?: number; scrollPct?: number; label?: string; target?: string };

const VID = "uil_vid";
const SID = "uil_sid";
const SESSION_GAP = 30 * 60_000;

type State = {
  on: boolean;
  vid: string;
  sid: string;
  newSession: boolean;
  queue: Ev[];
  page: string | null;
  visibleMs: number;
  since: number | null;
  scroll: number;
};

function uuid() {
  return typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (Number(c) ^ (crypto.getRandomValues(new Uint8Array(1))[0]! & (15 >> (Number(c) / 4)))).toString(16));
}

function store(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem(key, value);
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function optedOut() {
  const n = navigator as Navigator & { globalPrivacyControl?: boolean };
  return n.doNotTrack === "1" || n.globalPrivacyControl === true;
}

export function SiteAnalytics() {
  const pathname = usePathname();
  const st = useRef<State | null>(null);

  // Set up once: ids, listeners, regular sending.
  useEffect(() => {
    if (optedOut()) return;
    let vid = store(VID);
    if (!vid) vid = store(VID, uuid()) ?? uuid();
    const s: State = { on: true, vid, sid: "", newSession: false, queue: [], page: null, visibleMs: 0, since: document.visibilityState === "visible" ? Date.now() : null, scroll: 0 };
    st.current = s;
    touchSession(s);

    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h <= 0 ? 100 : Math.round(((window.scrollY || 0) / h) * 100);
      if (pct > s.scroll) s.scroll = Math.min(100, pct);
    };
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("a,button,[role=button],[role=tab],summary,label");
      if (!el || el.closest("[data-no-track]")) return;
      const label = (el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.getAttribute("title") || "").replace(/\s+/g, " ").trim().slice(0, 60);
      const href = el instanceof HTMLAnchorElement ? el.href : undefined;
      if (!label && !href) return;
      s.queue.push({ type: "click", path: s.page ?? location.pathname, at: Date.now(), label: label || undefined, target: href });
      touchSession(s);
    };
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        leave(s);
        flush(s);
      } else {
        // Back after a long break: count it as a new visit with a fresh view.
        const before = s.sid;
        touchSession(s);
        s.since = Date.now();
        if (s.sid !== before && s.page) {
          s.queue.push({ type: "view", path: s.page, at: Date.now() });
          s.scroll = 0;
        }
      }
    };
    const onHide = () => {
      leave(s);
      flush(s);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", onHide);
    const timer = window.setInterval(() => flush(s), 10_000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pagehide", onHide);
      window.clearInterval(timer);
      onHide();
      s.on = false;
    };
  }, []);

  // Each page: close the previous one, open this one.
  useEffect(() => {
    const s = st.current;
    if (!s?.on || !pathname) return;
    if (s.page === pathname) return;
    if (s.page) leave(s);
    touchSession(s);
    s.page = pathname;
    s.visibleMs = 0;
    s.scroll = 0;
    s.since = document.visibilityState === "visible" ? Date.now() : null;
    s.queue.push({ type: "view", path: pathname, at: Date.now() });
    // A short page may never scroll: measure after it paints.
    window.setTimeout(() => window.dispatchEvent(new Event("scroll")), 500);
    if (s.queue.length >= 20) flush(s);
  }, [pathname]);

  return null;
}


function touchSession(s: State) {
  const now = Date.now();
  let cur: { id: string; last: number } | null = null;
  try {
    cur = JSON.parse(store(SID) ?? "null");
  } catch {
    cur = null;
  }
  if (!cur || now - cur.last > SESSION_GAP) {
    cur = { id: uuid(), last: now };
    s.newSession = true;
  }
  if (s.sid && s.sid !== cur.id) s.newSession = true;
  s.sid = cur.id;
  store(SID, JSON.stringify({ id: cur.id, last: now }));
}

/** The visitor left the current page (or hid the tab): send the visible time and scroll depth. */
function leave(s: State) {
  if (!s.page) return;
  if (s.since !== null) s.visibleMs += Date.now() - s.since;
  s.since = null;
  if (s.visibleMs < 300) return;
  s.queue.push({ type: "leave", path: s.page, at: Date.now(), durationMs: Math.round(s.visibleMs), scrollPct: s.scroll });
  s.visibleMs = 0;
}

function flush(s: State) {
  if (!s.queue.length) return;
  const events = s.queue.splice(0, 50);
  const now = Date.now();
  const body: Record<string, unknown> = {
    visitorId: s.vid,
    sessionId: s.sid,
    screenW: Math.round(window.screen?.width || window.innerWidth),
    events: events.map(({ at, ...e }) => ({ ...e, ago: Math.max(0, Math.min(3_600_000, now - at)) })),
  };
  // Where the visit came from: only with its first page view.
  if (s.newSession && events.some((e) => e.type === "view")) {
    s.newSession = false;
    if (document.referrer) body.referrer = document.referrer.slice(0, 500);
    const q = new URLSearchParams(location.search);
    for (const [k, f] of [["utm_source", "utmSource"], ["utm_medium", "utmMedium"], ["utm_campaign", "utmCampaign"]] as const) {
      const v = q.get(k);
      if (v) body[f] = v.slice(0, 100);
    }
  }
  fetch("/api/v1/analytics/events", {
    method: "POST",
    keepalive: true,
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", "X-LSO-Client": "web" },
    body: JSON.stringify(body),
  }).catch(() => undefined);
  if (s.queue.length) flush(s);
}
