"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, Volume2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isQuiet } from "@/lib/quiet-mode";
import { cn } from "@/lib/utils";

/**
 * «0,75×»: the browser's own English voice reads the story slowly; the word being read is highlighted.
 * Nothing is sent anywhere. Off while «Не могу слушать сейчас» is on.
 */
export function SlowRead({ texts, label, stopLabel, quietLabel, onBlock }: { texts: { i: number; text: string }[]; label: string; stopLabel: string; quietLabel: string; onBlock: (i: number | null) => void }) {
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState<{ text: string; at: number } | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const stop = useRef(false);

  useEffect(() => () => {
    stop.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
  }, []);

  function end() {
    stop.current = true;
    speechSynthesis.cancel();
    setPlaying(false);
    setLine(null);
    onBlock(null);
  }

  function play() {
    if (!("speechSynthesis" in window)) return;
    if (isQuiet("listen")) return setNote(quietLabel);
    setNote(null);
    stop.current = false;
    setPlaying(true);
    const voice = speechSynthesis.getVoices().find((v) => /^en(-|_)(GB|US)/i.test(v.lang));
    const next = (k: number) => {
      const item = texts[k];
      if (stop.current || !item) return end();
      onBlock(item.i);
      setLine({ text: item.text, at: 0 });
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = voice?.lang ?? "en-US";
      if (voice) u.voice = voice;
      u.rate = 0.75;
      u.onboundary = (e) => e.name === "word" && setLine({ text: item.text, at: e.charIndex });
      u.onend = () => next(k + 1);
      u.onerror = () => end();
      speechSynthesis.speak(u);
    };
    speechSynthesis.cancel();
    next(0);
  }

  // The word under the voice: from the boundary position to the next space.
  const words = (line ? line.text.split(/(\s+)/) : []).reduce<{ w: string; start: number }[]>(
    (acc, w) => [...acc, { w, start: acc.length ? acc[acc.length - 1]!.start + acc[acc.length - 1]!.w.length : 0 }],
    [],
  );
  return (
    <>
      <Button variant={playing ? "secondary" : "ghost"} size="sm" aria-pressed={playing} onClick={playing ? end : play}>
        {playing ? <PauseIcon /> : <Volume2Icon />}
        {playing ? stopLabel : label}
      </Button>
      {note && <span className="text-sm text-muted-foreground">{note}</span>}
      {line && (
        <p lang="en" aria-live="off" className="basis-full rounded-2xl bg-background px-4 py-2 text-base shadow-soft">
          {words.map(({ w, start }, k) => {
            const on = /\S/.test(w) && line.at >= start && line.at < start + w.length;
            return (
              <span key={k} className={cn(on && "rounded bg-sun px-0.5")}>
                {w}
              </span>
            );
          })}
        </p>
      )}
    </>
  );
}
