"use client";

import { useEffect, useState } from "react";

/**
 * `?topic=…` from «Игра по ошибке» / «История по ошибке» links (a grammar topic, never personal data).
 * Read once in the browser after the first render, so server and client markup match.
 */
export function useUrlTopic() {
  const [topic, setTopic] = useState<string | null>(null);
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic")?.trim().slice(0, 120);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the address bar
    if (t) setTopic(t);
  }, []);
  return topic;
}
