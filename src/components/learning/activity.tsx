"use client";

import { useEffect } from "react";

const SEND_EVERY_MS = 3 * 60_000;

/** Sends minutes to POST /v1/me/activity. `keepalive` lets the last report survive leaving the page. */
function report(minutes: number, speaking: boolean) {
  void fetch("/api/v1/me/activity", {
    method: "POST",
    keepalive: true,
    credentials: "same-origin",
    headers: { "Content-Type": "application/json", "X-LSO-Client": "web" },
    body: JSON.stringify({ minutes, speakingMinutes: speaking ? minutes : 0 }),
  }).catch(() => undefined);
}

/**
 * Counts practice time while this page is visible and reports it every 3 minutes and when leaving.
 * Hidden tabs don't count. Put it on any study screen: `<ActivityPing />` (or `speaking` for voice practice).
 */
export function ActivityPing({ speaking = false }: { speaking?: boolean }) {
  useEffect(() => {
    let ms = 0; // visible time not reported yet
    let since = document.visibilityState === "visible" ? Date.now() : 0;

    const take = () => {
      if (since) {
        ms += Date.now() - since;
        since = document.visibilityState === "visible" ? Date.now() : 0;
      }
    };
    const flush = (min = 1) => {
      take();
      const minutes = Math.min(30, Math.floor(ms / 60_000));
      if (minutes >= min) {
        ms -= minutes * 60_000;
        report(minutes, speaking);
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") since = Date.now();
      else flush();
    };

    const timer = setInterval(() => flush(3), SEND_EVERY_MS);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pagehide", () => flush());
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      flush();
    };
  }, [speaking]);
  return null;
}
