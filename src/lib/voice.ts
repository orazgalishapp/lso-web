"use client";

import { useEffect, useRef, useState } from "react";
import { isQuiet, useQuiet } from "@/lib/quiet-mode";

/**
 * Real voices (lso-api POST /v1/club/tts: Azure, else ElevenLabs) with the browser's own voice as the fallback.
 * One <audio> element for the whole site: Safari lets it play later only if it was started once by a tap.
 */
export type VoiceLang = "en" | "ru" | "kk";

/** 10 ms of silence. */
const SILENCE = "data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==";
let player: HTMLAudioElement | null = null;
let seq = 0;
/** Partner + language without a real voice (no key, no such voice) — don't ask again this visit. */
const noRealVoice = new Set<string>();

if (typeof window !== "undefined") {
  const unlock = () => {
    window.removeEventListener("pointerup", unlock, true);
    window.removeEventListener("keydown", unlock, true);
    // Already speaking (the browser allowed it without a tap): nothing to unlock.
    if (player && !player.paused) return;
    player ??= new Audio();
    player.src = SILENCE;
    void player.play().catch(() => undefined);
  };
  window.addEventListener("pointerup", unlock, true);
  window.addEventListener("keydown", unlock, true);
}

export function stopVoice() {
  seq++;
  if (player) {
    player.onended = null;
    player.onerror = null;
    player.pause();
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
}

type Say = { partner: string; text: string; lang?: VoiceLang; slow?: boolean; lesson?: boolean };

/** Plays the line; `onEnd` is called once when it ends or cannot play, and never after stopVoice(). */
export async function playVoice({ partner, text, lang = "en", slow = false, lesson = false }: Say, inBrowser: (onEnd: () => void) => void, onEnd: () => void = () => {}) {
  stopVoice();
  const mine = seq;
  const end = () => {
    if (mine === seq) onEnd();
  };
  const id = `${partner}|${lang}`;
  if (!noRealVoice.has(id)) {
    try {
      const res = await fetch("/api/v1/club/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-LSO-Client": "web" },
        body: JSON.stringify({ partner, text, slow, ...(lang !== "en" && { lang }), ...(lesson && { lesson }) }),
      });
      if (mine !== seq) return; // stopped while loading
      if (res.status === 200) {
        const url = URL.createObjectURL(await res.blob());
        if (mine !== seq) return URL.revokeObjectURL(url);
        const a = (player ??= new Audio());
        const done = () => {
          // «ended» of the unlocking silence may still arrive after the line was put in.
          if (a.src !== url) return;
          a.onended = null;
          a.onerror = null;
          URL.revokeObjectURL(url);
          end();
        };
        a.src = url;
        a.onended = done;
        a.onerror = done;
        await a.play().catch(() => {
          if (mine === seq) done();
        });
        return;
      }
      // Busy (429) or a network hiccup can pass; a missing key or voice will not.
      if (/^(no_key|no_voice|month_limit|(az|el)_40[0-4])$/.test(res.headers.get("x-tts-fallback") ?? "")) noRealVoice.add(id);
    } catch {
      if (mine !== seq) return;
    }
  }
  inBrowser(end);
}

const BROWSER_LANG = { en: "en-US", ru: "ru-RU", kk: "kk-KZ" } as const;

function asselInBrowser(text: string, lang: VoiceLang, onEnd: () => void) {
  if (!("speechSynthesis" in window)) return onEnd();
  const voices = speechSynthesis.getVoices();
  // A Russian or English voice cannot read Kazakh: better silent than wrong.
  if (lang === "kk" && !voices.some((v) => v.lang.startsWith("kk"))) return onEnd();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = BROWSER_LANG[lang];
  const v = voices.find((x) => x.lang.replace("_", "-") === u.lang);
  if (v) u.voice = v;
  u.onend = onEnd;
  u.onerror = onEnd;
  speechSynthesis.speak(u);
}

/**
 * Асель reads a lesson line. Text without Russian or Kazakh letters is read as English.
 * `lesson`: a ready-made line, the same for everybody — the server keeps its recording. Never for AI chat lines.
 */
export function asselSays(text: string, lang: VoiceLang = "en", lesson = false) {
  if (isQuiet("listen") || !text.trim()) return;
  const l = /\p{Script=Cyrillic}/u.test(text) ? lang : "en";
  void playVoice({ partner: "assel", text, lang: l, lesson }, (end) => asselInBrowser(text, l, end));
}

const SOUND_KEY = "uilearn.teacher-sound";

/** Асель reads each new line by herself while the sound is on (remembered in this browser; on at first). */
export function useTeacherVoice(text: string | null, lang: VoiceLang, lesson = false) {
  const [sound, setSound] = useState(true);
  const quiet = useQuiet();
  const read = useRef(false);
  useEffect(() => {
    if (!read.current) {
      read.current = true;
      if (localStorage.getItem(SOUND_KEY) === "off") {
        queueMicrotask(() => setSound(false));
        return;
      }
    }
    if (!text || !sound || quiet.listen || localStorage.getItem(SOUND_KEY) === "off") return;
    // A moment's delay: the screen settles first, and a line that is replaced at once is never sent.
    const id = window.setTimeout(() => asselSays(text, lang, lesson), 250);
    return () => {
      window.clearTimeout(id);
      stopVoice();
    };
  }, [text, lang, lesson, sound, quiet.listen]);
  const toggle = () => {
    localStorage.setItem(SOUND_KEY, sound ? "off" : "on");
    setSound(!sound);
  };
  return { sound, toggle };
}
