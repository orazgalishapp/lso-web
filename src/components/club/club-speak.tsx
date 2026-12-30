"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  CaptionsIcon,
  CheckIcon,
  LanguagesIcon,
  LightbulbIcon,
  MicIcon,
  MicOffIcon,
  RepeatIcon,
  MessageSquareTextIcon,
  ShuffleIcon,
  SnailIcon,
  SparklesIcon,
  SwordsIcon,
  UserRoundIcon,
  XIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import type { ClubTopic, Line } from "@/lib/club";
import { clubPartners, getClubPartner, getPartner, partners, surprisePartner, type Partner } from "@/lib/partners";
import { useAiConsent } from "@/components/app/ai-consent";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isQuiet, useQuiet } from "@/lib/quiet-mode";
import { playVoice, stopVoice } from "@/lib/voice";
import { fmtClock, hideContacts, useMounted, useNow } from "@/components/live/helpers";
import { Report } from "./club-talk";
import { checkText, handover, initialState, opening, reply, suggestions, type Check, type EngineState, type Fix, type Greeter } from "./engine";
import { withFocus } from "./focus";
import { readClubPrefs, readTalkMode, saveMistake, saveTalkMode, type ClubPrefs } from "./prefs";
import { PartnerAvatar, type AvatarState } from "./partner-avatar";
import { speakText, type SpeakText } from "./speak-text";

/**
 * Voice speaking club: the student talks out loud, the partner answers out loud. No typing.
 * Speech recognition is the browser's (Chrome / Safari). Each phrase goes to lso-api POST /v1/club/reply
 * (AI gateway: consent, contacts removed, daily limit); without the AI the rule-based engine answers.
 * The partner's voice comes from POST /v1/club/tts (Azure or ElevenLabs on the server), else the browser voice.
 */

type T = Dictionary["app"]["club"];
type Msg =
  | { id: number; role: "partner"; partner: string; lines: Line[]; showTr?: boolean }
  | { id: number; role: "me"; text: string; check: Check };
type Status = "connecting" | "speaking" | "thinking" | "yourTurn" | "listening";
type Emotion = "happy" | "proud" | "thinking" | "surprised" | "laughing" | "encouraging";
type AiRemaining = { used: number; max: number | null };
/** POST /v1/club/reply (lso-api): the AI partner through the AI gateway, or `demo` + why — then the rules answer. */
type AiReply =
  | { source: "ai"; lines: Line[]; fixed: string; fixes: Fix[]; emotion: Emotion; argument: boolean; remaining: AiRemaining }
  | { source: "demo"; note: "demo" | "consent_required" | "pass_required" | "limit_reached" | "ai_failed"; remaining?: AiRemaining };
/** Shown under the partner when the AI is not answering for a reason the student can act on. */
type AiNote = { kind: "consent_required" | "declined" | "pass_required" | "limit_reached" | "ai_failed"; max?: number | null };
const API_HEADERS = { "Content-Type": "application/json", "X-LSO-Client": "web" };
const EMOJI: Record<Emotion, string> = { happy: "😊", proud: "🎉", thinking: "🤔", surprised: "😮", laughing: "😄", encouraging: "💪" };

type Props = {
  topic: ClubTopic;
  t: T;
  lang: Locale;
  clubHref: string;
  chatHref: string;
  homeHref: string;
  teacher: { name: string; face: string };
};

export function ClubSpeak(props: Props) {
  const mounted = useMounted();
  if (!mounted) return <div className="fixed inset-0 bg-page" />;
  return <Room {...props} />;
}

const en = (lines: Line[]) => lines.map((l) => l.en).join(" ");
const tr = (lines: Line[], l: Locale) => lines.map((x) => x[l] || x.en).join(" ");
const greeter = (p: Partner): Greeter => ({ en: p.name.en, ru: p.name.ru, kk: p.name.kk, from: p.from, teacher: p.id === "assel" });
const fill = (s: string, name: string) => s.replace("{name}", name);

/* ---------- Browser speech ---------- */

type Alt = { transcript: string };
type Result = ArrayLike<Alt> & { isFinal: boolean };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { resultIndex: number; results: ArrayLike<Result> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionCtor = new () => Recognition;
const getRecognition = (): RecognitionCtor | undefined =>
  (window as unknown as { SpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
  (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition;

/** Pick a browser voice that gives the partner's accent: preferred names, then the language, then any English voice. */
function pickVoice(p: Partner): SpeechSynthesisVoice | undefined {
  const all = speechSynthesis.getVoices();
  const base = p.speechLang.split("-")[0];
  return (
    all.find((v) => v.lang.replace("_", "-").startsWith(base) && p.voiceNames.some((n) => v.name.includes(n))) ??
    all.find((v) => v.lang.replace("_", "-") === p.speechLang) ??
    all.find((v) => v.lang.startsWith(base)) ??
    all.find((v) => /^en(-|_)US/i.test(v.lang))
  );
}

/** The partner's real voice (Azure or ElevenLabs via lso-api); the browser voice if it is not available. */
function say(p: Partner, text: string, slow: boolean, onEnd: () => void) {
  // «Не могу слушать сейчас»: no sound for 15 minutes; the line shows as text and the talk goes on.
  if (isQuiet("listen")) {
    stopVoice();
    window.setTimeout(onEnd, 400);
    return;
  }
  void playVoice(
    { partner: p.id, text, slow: slow && !p.hd, speed: slow && p.hd ? 0.78 : 1, quickStart: true },
    (rest, end) => sayInBrowser(p, rest, slow, end),
    onEnd,
  );
}

function sayInBrowser(p: Partner, text: string, slow: boolean, onEnd: () => void) {
  if (!("speechSynthesis" in window)) return onEnd();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/…/g, ""));
  const v = pickVoice(p);
  if (v) u.voice = v;
  u.lang = v?.lang ?? p.speechLang;
  u.rate = p.rate * (slow ? 0.72 : 1);
  u.pitch = p.pitch;
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    window.clearTimeout(guard);
    onEnd();
  };
  // Some browsers forget to fire «end» — finish anyway after the expected time.
  const guard = window.setTimeout(finish, 1500 + (text.length * 85) / u.rate);
  u.onend = finish;
  u.onerror = finish;
  speechSynthesis.speak(u);
}

/* ---------- Room ---------- */

/** The student blocked the microphone itself (Safari may not know the answer: then it is not the microphone). */
const micDenied = async () => {
  try {
    return (await navigator.permissions.query({ name: "microphone" as PermissionName })).state === "denied";
  } catch {
    return false;
  }
};

/** Browsers that use Apple's speech recognition: Safari on a Mac, every browser on iPhone and iPad. */
const appleSpeech = (): "mac" | "ios" | null => {
  const ua = navigator.userAgent;
  if (/iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return /Macintosh/.test(ua) && !/Chrom|Edg|Firefox/.test(ua) ? "mac" : null;
};

function Room({ topic: base, t, lang, clubHref, chatHref, homeHref, teacher }: Props) {
  const s = speakText(lang);
  const [prefs] = useState<ClubPrefs>(() => readClubPrefs(base.id, lang));
  const topic = useMemo(() => withFocus(base, prefs.focus), [base, prefs.focus]);
  const debate = prefs.mode === "debate" && !!topic.sides;
  const ex = prefs.expl;
  const canListen = getRecognition() !== undefined;

  const [phase, setPhase] = useState<"start" | "talk" | "done">("start");
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const now = useNow(1000);
  const elapsed = startedAt === null || now === null ? 0 : Math.max(0, (now - startedAt) / 1000);
  const timeUp = elapsed >= prefs.minutes * 60;

  const [partner, setPartner] = useState<Partner>(() => getClubPartner(prefs.partner));
  const [mode, setMode] = useState<"hold" | "free">(() => readTalkMode());
  const [status, setStatus] = useState<Status>("connecting");
  const [subs, setSubs] = useState(false);
  const quiet = useQuiet();
  const [showLog, setShowLog] = useState(false);
  const [help, setHelp] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [heard, setHeard] = useState("");
  const [notice, setNotice] = useState<string | null>(null);
  const [fatal, setFatal] = useState<string | null>(canListen ? null : s.errUnsupported);
  /** Apple browsers: the microphone is allowed, but speech recognition is not (a separate permission). */
  const [speechOff, setSpeechOff] = useState<"mac" | "ios" | null>(null);
  /** Partner lines with the translation opened. */
  const [trIds, setTrIds] = useState<Set<number>>(() => new Set());
  /** The last message seen in the chat panel; corrections after it are counted on its tab. */
  const [seen, setSeen] = useState(0);
  const pull = useRef<number | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [emotion, setEmotion] = useState<Emotion | null>(null);
  /** null = not known yet; true = replies come from the AI model; false = built-in rules (demo). */
  const [aiOn, setAiOn] = useState<boolean | null>(null);
  const [aiNote, setAiNote] = useState<AiNote | null>(null);
  const { ask: askAiConsent } = useAiConsent();

  const nextId = useRef(1);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [state, setState] = useState<EngineState>(initialState);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [strong, setStrong] = useState(0);

  // Refs so speech callbacks always see the latest values.
  const rec = useRef<Recognition | null>(null);
  const holding = useRef(false);
  const finals = useRef("");
  const interim = useRef("");
  const modeRef = useRef(mode);
  const statusRef = useRef(status);
  const stateRef = useRef(state);
  const partnerRef = useRef(partner);
  const shortRun = useRef(0);
  const silenceTimer = useRef<number | undefined>(undefined);
  const timers = useRef<number[]>([]);
  const startRef = useRef<() => void>(() => {});
  // Status changes go through setStat so speech callbacks see them at once.
  const setStat = useCallback((x: Status) => {
    statusRef.current = x;
    setStatus(x);
  }, []);

  const lastPartner = [...msgs].reverse().find((m): m is Extract<Msg, { role: "partner" }> => m.role === "partner");

  const lastId = msgs.at(-1)?.id ?? 0;
  const unseen = msgs.filter((m) => m.role === "me" && m.id > seen && m.check.fixes.length > 0).length;
  function openLog(open: boolean) {
    pull.current = null;
    setShowLog(open);
    setSeen(lastId);
  }
  // The newest line is always in view.
  useEffect(() => {
    if (showLog) logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [showLog, lastId]);

  // Voices load asynchronously in Chrome.
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.getVoices();
    const ts = timers.current;
    return () => {
      ts.forEach(clearTimeout);
      window.clearTimeout(silenceTimer.current);
      stopVoice();
      rec.current?.abort();
    };
  }, []);

  /* ----- listening ----- */

  const stopListening = useCallback(() => {
    window.clearTimeout(silenceTimer.current);
    const r = rec.current;
    rec.current = null;
    if (r) {
      r.onend = null;
      r.abort();
    }
  }, []);

  const armSilence = useCallback(() => {
    window.clearTimeout(silenceTimer.current);
    silenceTimer.current = window.setTimeout(() => {
      if (modeRef.current === "free" && statusRef.current === "listening") setNotice(s.silent);
    }, 12_000);
  }, [s.silent]);

  // Latest «send» for speech callbacks (they are created once per listening session).
  const sendRef = useRef<(text: string) => void>(() => {});

  const startListening = useCallback(() => {
    const Ctor = getRecognition();
    if (!Ctor || rec.current) return;
    stopVoice();
    const r = new Ctor();
    r.lang = "en-US";
    r.interimResults = true;
    r.continuous = true;
    finals.current = "";
    interim.current = "";
    setHeard("");
    r.onresult = (e) => {
      let live = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        const txt = res[0].transcript;
        if (res.isFinal) {
          if (modeRef.current === "free") {
            // Hands-free: every finished phrase is sent at once.
            stopListening();
            setHeard("");
            sendRef.current(txt);
            return;
          }
          finals.current = `${finals.current} ${txt}`.trim();
        } else live += txt;
      }
      interim.current = live;
      setHeard(`${finals.current} ${live}`.trim());
      setNotice(null);
      armSilence();
    };
    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed" || e.error === "audio-capture") {
        // Nothing was said: end this turn without sending, the student can try again.
        r.onend = null;
        if (rec.current === r) rec.current = null;
        holding.current = false;
        window.clearTimeout(silenceTimer.current);
        setNotice(null);
        setStat("yourTurn");
        if (e.error === "audio-capture") return setFatal(s.errNoMic);
        void micDenied().then((denied) => {
          const apple = denied ? null : appleSpeech();
          setSpeechOff(apple);
          setFatal(apple ? s.errSpeech.replace("{app}", apple === "mac" ? "Safari" : "браузер") : s.errDenied);
        });
      } else if (e.error === "network") setNotice(s.errNetwork);
      else if (e.error === "no-speech") setNotice(modeRef.current === "free" ? s.silent : s.notHeard);
    };
    r.onend = () => {
      // Hands-free: the browser stops after a pause — start again while it is still our turn.
      if (rec.current === r) rec.current = null;
      if (modeRef.current === "free" && statusRef.current === "listening") {
        window.setTimeout(() => statusRef.current === "listening" && startRef.current(), 250);
      }
    };
    rec.current = r;
    try {
      r.start();
      setStat("listening");
      armSilence();
    } catch {
      rec.current = null;
    }
  }, [armSilence, stopListening, setStat, s]);

  /** Partner speaks; afterwards it is the student's turn (hands-free starts listening by itself). */
  const speakLines = useCallback(
    (p: Partner, lines: Line[], slow = false) => {
      stopListening();
      setStat("speaking");
      say(p, en(lines), slow, () => {
        if (statusRef.current !== "speaking") return;
        if (modeRef.current === "free") startListening();
        else setStat("yourTurn");
      });
    },
    [startListening, stopListening, setStat],
  );

  /** «Разрешить ИИ»: the consent window; from the next phrase the AI answers. */
  async function allowAi() {
    const ok = await askAiConsent().catch(() => false);
    setAiNote(ok ? null : { kind: "declined" });
  }

  function sendImpl(raw: string) {
    const text = raw.trim();
    if (!text) {
      setNotice(s.notHeard);
      setStat(modeRef.current === "free" ? "listening" : "yourTurn");
      if (modeRef.current === "free") startListening();
      return;
    }
    const n = text.split(/\s+/).length;
    shortRun.current = n < 2 ? shortRun.current + 1 : 0;
    if (modeRef.current === "free" && shortRun.current >= 3) {
      setNotice(s.noisy);
      shortRun.current = 0;
    }
    const { text: safe, hidden } = hideContacts(text);
    const check = checkText(safe, prefs.strict);
    const myId = nextId.current++;
    // What was said before — for the AI model (no names or ids).
    const history = msgs.map((m) => ({ who: m.role === "me" ? "student" : "partner", text: m.role === "me" ? m.text : en(m.lines) }));
    setMsgs((m) => [...m, { id: myId, role: "me", text: safe, check }]);
    setHelp(false);
    setEmotion(null);
    setStat("thinking");
    // The rules still move the topic forward (question number, debate score) and are the fallback answer.
    const r = reply(topic, prefs.mode, prefs.side, stateRef.current, safe, hidden);
    setState(r.state);
    if (r.strongArg) setStrong((k) => k + 1);
    const p = partnerRef.current;
    const started = Date.now();

    void fetch("/api/v1/club/reply", {
      method: "POST",
      headers: API_HEADERS,
      body: JSON.stringify({ topic: topic.id, partner: p.id, mode: prefs.mode, side: prefs.side, strict: prefs.strict, history, text: safe }),
      signal: AbortSignal.timeout(12_000), // slow AI → answer with the rules, the talk must not hang
    })
      .then((res) => (res.ok ? (res.json() as Promise<AiReply>) : null))
      .catch(() => null)
      .then((ai) => {
        if (statusRef.current !== "thinking" || partnerRef.current.id !== p.id) return; // finished or switched meanwhile
        const useAi = ai?.source === "ai" && !hidden;
        setAiOn(ai?.source === "ai");
        if (ai?.source === "ai") setAiNote(null);
        else if (ai?.source === "demo" && ai.note !== "demo") {
          const note = ai.note;
          // «Не сейчас» stays until the student allows the AI in settings.
          setAiNote((cur) => (note === "consent_required" && cur?.kind === "declined" ? cur : { kind: note, max: ai.remaining?.max }));
        }
        const lines = useAi ? ai.lines : r.lines;
        if (useAi) {
          setMsgs((m) => m.map((x) => (x.id === myId && x.role === "me" ? { ...x, check: { fixed: ai.fixed, fixes: ai.fixes } } : x)));
          setEmotion(ai.emotion);
        }
        const wait = useAi ? 0 : Math.max(0, 600 + Math.min(900, en(lines).length * 6) - (Date.now() - started));
        timers.current.push(
          window.setTimeout(() => {
            setMsgs((m) => [...m, { id: nextId.current++, role: "partner", partner: p.id, lines, showTr: useAi ? false : r.showTr }]);
            speakLines(p, lines);
          }, wait),
        );
      });
  }

  // Keep the latest values for speech callbacks.
  useEffect(() => {
    modeRef.current = mode;
    stateRef.current = state;
    partnerRef.current = partner;
    sendRef.current = sendImpl;
    startRef.current = startListening;
  });

  /** After a microphone or speech error: the talk button works again without reloading the page. */
  function retry() {
    setFatal(null);
    setSpeechOff(null);
    // Hands-free listens at once: the browser may ask for permission only right after a tap.
    if (modeRef.current === "free" && statusRef.current === "yourTurn") startListening();
  }

  /* ----- hold to talk ----- */

  const holdStart = useCallback(() => {
    if (holding.current || timeUp || fatal || statusRef.current === "thinking") return;
    holding.current = true;
    setNotice(null);
    startListening();
  }, [startListening, timeUp, fatal]);

  const holdEnd = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    const r = rec.current;
    if (!r) return;
    // Wait for the browser to deliver the last words, then send.
    r.onend = () => {
      rec.current = null;
      sendRef.current(`${finals.current} ${interim.current}`.trim());
      setHeard("");
    };
    r.stop();
  }, []);

  // Space bar = the talk button (hold mode).
  useEffect(() => {
    if (phase !== "talk" || mode !== "hold" || fatal) return;
    const down = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat || (e.target instanceof Element && e.target.closest("input,textarea,a"))) return;
      e.preventDefault();
      holdStart();
    };
    const up = (e: KeyboardEvent) => {
      if (e.code !== "Space") return;
      e.preventDefault();
      holdEnd();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [phase, mode, fatal, holdStart, holdEnd]);

  /* ----- start, switch, finish ----- */

  async function begin() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((x) => x.stop());
    } catch (err) {
      const name = (err as DOMException)?.name;
      setFatal(name === "NotFoundError" ? s.errNoMic : name === "NotReadableError" ? s.errBusy : s.errDenied);
      return;
    }
    setPhase("talk");
    setStartedAt(Date.now());
    const lines = opening(topic, prefs.mode, prefs.side, greeter(partner));
    setMsgs([{ id: 0, role: "partner", partner: partner.id, lines }]);
    speakLines(partner, lines);
  }

  function switchTo(p: Partner) {
    setSwitching(false);
    if (p.id === partner.id) return;
    stopListening();
    stopVoice();
    setPartner(p);
    partnerRef.current = p;
    const lines = handover(topic, prefs.mode, prefs.side, stateRef.current, greeter(p));
    setMsgs((m) => [...m, { id: nextId.current++, role: "partner", partner: p.id, lines }]);
    speakLines(p, lines);
  }

  function changeMode(m: "hold" | "free") {
    setMode(m);
    modeRef.current = m;
    saveTalkMode(m);
    setNotice(null);
    stopListening();
    if (m === "free" && statusRef.current !== "speaking" && statusRef.current !== "thinking") startListening();
    else if (m === "hold" && statusRef.current === "listening") setStat("yourTurn");
  }

  function finish() {
    stopListening();
    stopVoice();
    setPhase("done");
  }

  function keep(f: Fix) {
    saveMistake(f.wrong, f.right);
    setSaved((x) => new Set(x).add(`${f.wrong}→${f.right}`));
  }

  useEffect(() => {
    if (timeUp && phase === "talk") stopListening();
  }, [timeUp, phase, stopListening]);


  /* ----- report ----- */

  const mine = msgs.filter((m): m is Extract<Msg, { role: "me" }> => m.role === "me");
  const fixes = mine.flatMap((m) => m.check.fixes);
  const myText = mine.map((m) => m.text.toLowerCase()).join(" ");
  const wordsUsed = topic.words.filter((w) => myText.includes(w.en.toLowerCase()));
  const totalWords = mine.reduce((k, m) => k + m.text.split(/\s+/).filter(Boolean).length, 0);

  if (phase === "done") {
    return (
      <Report
        t={t}
        topic={topic}
        lang={lang}
        ex={ex}
        teacher={teacher}
        stats={{ minutes: Math.max(1, Math.round(elapsed / 60)), messages: mine.length, words: totalWords, fixes: fixes.length, args: debate ? state.args : null, strong }}
        fixes={fixes}
        words={topic.words.map((w) => ({ ...w, used: wordsUsed.includes(w) }))}
        saved={saved}
        onKeep={keep}
        clubHref={clubHref}
        homeHref={homeHref}
        labels={s.statsSpoken}
      />
    );
  }

  const name = partner.name[lang];
  const avatarState: AvatarState = status === "speaking" ? "speaking" : status === "listening" ? "listening" : status === "thinking" ? "thinking" : "idle";
  const statusText =
    status === "connecting"
      ? s.connecting
      : status === "listening"
        ? s.listening
        : status === "thinking"
          ? fill(s.thinking, name)
          : status === "speaking"
            ? fill(s.speaking, name)
            : s.yourTurn;
  /** The partner's words on the main screen: when asked for, or when the student is lost. The face makes room for them. */
  const caption = phase === "talk" && !!lastPartner && (!!lastPartner.showTr || ((subs || quiet.listen) && !showLog));
  const ideas = suggestions(topic, prefs.mode, prefs.side, state);
  const busy = status === "thinking" || status === "connecting";

  return (
    <div className="fixed inset-0 flex flex-col bg-page">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-2 border-b bg-background px-3 sm:gap-3 sm:px-5">
        <Link href={clubHref} aria-label={s.backToClub} className="grid size-10 place-items-center rounded-full hover:bg-muted">
          <XIcon className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold leading-tight">
            {topic.emoji} {topic.title.en}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {debate ? (
              <span className="inline-flex items-center gap-1">
                <SwordsIcon className="size-3" /> {t.modes.debate}
              </span>
            ) : (
              t.modes.discuss
            )}{" "}
            · {topic.title[lang]}
          </p>
        </div>
        <span className={cn("rounded-full px-2.5 py-1 text-sm font-medium tabular-nums", timeUp ? "bg-sun-soft" : "bg-muted")}>
          {fmtClock(elapsed)}
          <span className="text-muted-foreground max-sm:hidden"> / {prefs.minutes}:00</span>
        </span>
        <button className={cn(buttonVariants({ variant: "outline" }), "h-9 px-3")} onClick={finish} disabled={phase !== "talk"}>
          {t.finish}
        </button>
      </header>
      <p className="flex shrink-0 items-center justify-center gap-1.5 bg-ai-soft px-3 py-1.5 text-center text-xs font-medium text-ai">
        <SparklesIcon className="size-3.5 shrink-0" />
        {t.aiNotice} <span className="font-normal opacity-80">· {s.mightErr}</span>
      </p>

      <div className={cn("grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)]", showLog && "lg:grid-cols-[1fr_400px]")}>
        {/* Stage */}
        <main className="relative flex min-h-0 flex-col items-center overflow-y-auto px-4 pt-4 pb-4 [&>:first-child]:mt-auto [&>:last-child]:mb-auto">
          <div className="relative">
            <PartnerAvatar
              partner={partner}
              size={caption ? 120 : 208}
              state={phase === "talk" ? avatarState : "idle"}
              className={cn("transition-[width,height]", caption ? "sm:size-[200px]! [@media(max-height:700px)]:size-[104px]!" : "sm:size-[272px]! [@media(max-height:700px)]:size-[168px]!")}
            />
            {emotion && status === "speaking" && (
              <span key={lastPartner?.id} className="absolute -top-1 -left-1 animate-bounce text-4xl" aria-hidden>
                {EMOJI[emotion]}
              </span>
            )}
          </div>
          <p className="mt-4 text-2xl font-semibold">{name}</p>
          <p className="text-sm text-muted-foreground">
            {partner.flag} {partner.tag[lang]} · {t.ai}
            {aiOn === false && <span className="ml-1.5 rounded-full bg-muted px-1.5 py-0.5 text-[11px]">{s.demoReplies}</span>}
          </p>
          {aiNote && (
            <div role="status" className="mt-3 max-w-md rounded-xl bg-ai-soft px-3 py-2 text-center text-sm text-ai">
              {aiNote.kind === "consent_required" && (
                <>
                  <p>{s.aiAsk.replace("{name}", name)}</p>
                  <button
                    onClick={() => void allowAi()}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ai px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
                  >
                    <SparklesIcon className="size-4" />
                    {s.aiAllow}
                  </button>
                </>
              )}
              {aiNote.kind === "declined" && <p>{s.aiDeclined}</p>}
              {aiNote.kind === "limit_reached" && <p>{s.aiLimit.replace("{max}", String(aiNote.max ?? ""))}</p>}
              {aiNote.kind === "pass_required" && <p>{s.aiPass}</p>}
              {aiNote.kind === "ai_failed" && <p>{s.aiFailed}</p>}
            </div>
          )}

          {phase === "talk" && (
            <p
              aria-live="polite"
              className={cn(
                "mt-5 rounded-full px-3 py-1 text-sm font-medium",
                status === "listening" ? "bg-mint-soft text-success" : status === "yourTurn" ? "bg-brand-soft text-brand-dark" : "bg-muted text-muted-foreground",
              )}
            >
              {statusText}
            </p>
          )}

          {/* Only what helps to talk: your words while you speak, a short note, subtitles if asked for. */}
          <div className="mt-3 flex w-full max-w-xl flex-col items-center gap-2 text-center">
            {heard ? (
              <p className="text-lg text-foreground/80 italic">{heard}…</p>
            ) : (
              caption &&
              lastPartner && (
                <>
                  <p className="text-lg text-balance">{en(lastPartner.lines)}</p>
                  {/* The student is lost: the translation opens by itself. */}
                  {lastPartner.showTr && <p className="text-sm text-balance text-muted-foreground">{tr(lastPartner.lines, ex)}</p>}
                </>
              )
            )}
            {notice && <p className="rounded-xl bg-sun-soft px-3 py-2 text-sm">{notice}</p>}
            {phase === "talk" && lastPartner && !busy && status !== "listening" && (
              <div className="flex flex-wrap justify-center gap-0.5 text-[13px] text-muted-foreground sm:gap-1 sm:text-sm">
                <Mini onClick={() => speakLines(partner, lastPartner.lines)}>
                  <RepeatIcon className="size-4" />
                  {s.repeat}
                </Mini>
                <Mini onClick={() => speakLines(partner, lastPartner.lines, true)}>
                  <SnailIcon className="size-4" />
                  {s.slower}
                </Mini>
                {/* Only for the partners with an accent. */}
                {partner.id !== "assel" && !partner.hd && (
                  <Mini onClick={() => speakLines(partners[0], lastPartner.lines)}>
                    <UserRoundIcon className="size-4" />
                    {s.plain}
                  </Mini>
                )}
                <Mini onClick={() => setSubs((v) => !v)} pressed={subs}>
                  <CaptionsIcon className="size-4" />
                  {s.subtitles}
                </Mini>
              </div>
            )}
          </div>
        </main>

        {/* The chat: hidden at the edge, pulled out when needed */}
        {phase === "talk" && !showLog && (
          <button
            onClick={() => openLog(true)}
            onPointerDown={(e) => (pull.current = e.clientX)}
            onPointerMove={(e) => {
              if (pull.current !== null && e.buttons && pull.current - e.clientX > 24) openLog(true);
            }}
            aria-label={unseen ? `${s.chatPanel}: ${s.chatFixes}` : s.chatPanel}
            aria-expanded={false}
            className="fixed top-[27%] right-0 z-30 sm:top-1/2 flex -translate-y-1/2 touch-pan-y flex-col items-center gap-2 rounded-l-2xl border border-r-0 bg-background py-4 pr-2 pl-2.5 text-sm font-medium shadow-soft transition hover:pr-4"
          >
            <MessageSquareTextIcon className="size-5 text-brand" />
            <span className="[writing-mode:vertical-rl]">{s.chatPanel}</span>
            {unseen > 0 && <span className="absolute -top-1.5 -left-1.5 grid size-5 place-items-center rounded-full bg-sun text-xs font-semibold text-foreground">{unseen}</span>}
          </button>
        )}
        {showLog && (
          <>
            <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => openLog(false)} />
            <aside
              aria-label={s.chatPanel}
              onPointerDown={(e) => (pull.current = e.pointerType === "touch" ? e.clientX : null)}
              onPointerMove={(e) => {
                if (pull.current !== null && e.clientX - pull.current > 70) openLog(false);
              }}
              className="fixed inset-y-0 right-0 z-50 flex w-[88vw] max-w-[400px] touch-pan-y animate-in flex-col bg-background shadow-xl duration-200 slide-in-from-right lg:static lg:z-auto lg:w-auto lg:max-w-none lg:border-l lg:shadow-none"
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b px-4">
                <h2 className="font-semibold">{s.chatPanel}</h2>
                <button onClick={() => openLog(false)} aria-label={t.close} className="grid size-9 place-items-center rounded-full hover:bg-muted">
                  <XIcon className="size-4" />
                </button>
              </div>
              <div ref={logRef} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 text-sm *:shrink-0">
                {mine.length === 0 && <p className="text-muted-foreground">{s.transcriptEmpty}</p>}
                {msgs.map((m) =>
                  m.role === "partner" ? (
                    <div key={m.id} className="flex gap-2">
                      <PartnerAvatar partner={getPartner(m.partner)} size={32} />
                      <div className="min-w-0 rounded-2xl rounded-tl-md bg-muted px-3 py-2">
                        <p className="text-[15px]">{en(m.lines)}</p>
                        {m.showTr || trIds.has(m.id) ? (
                          <p className="mt-1.5 border-t pt-1.5 text-muted-foreground">{tr(m.lines, ex)}</p>
                        ) : (
                          <button
                            onClick={() => setTrIds((x) => new Set(x).add(m.id))}
                            className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
                          >
                            <LanguagesIcon className="size-3.5" />
                            {t.translate}
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <MyLine key={m.id} m={m} s={s} t={t} ex={ex} saved={saved} onKeep={keep} />
                  ),
                )}
              </div>
            </aside>
          </>
        )}
      </div>

      {/* Controls */}
      {phase === "talk" && (
        <footer className="shrink-0 border-t bg-background px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-xl flex-col items-center gap-3">
            {timeUp ? (
              <div className="flex w-full flex-wrap items-center justify-between gap-3 rounded-2xl bg-sun-soft px-4 py-3">
                <p className="text-sm font-medium">{t.timeUp}</p>
                <button className={cn(buttonVariants(), "h-9 px-4")} onClick={finish}>
                  {t.seeReport}
                </button>
              </div>
            ) : fatal ? (
              <div role="alert" className="w-full rounded-2xl bg-destructive/10 p-4 text-sm">
                <p className="font-medium text-destructive">{fatal}</p>
                {speechOff && (
                  <>
                    <ol className="mt-2 grid list-decimal gap-1 pl-5">
                      {(speechOff === "mac" ? s.speechMac : s.speechIos).map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ol>
                    {speechOff === "mac" && <p className="mt-2">{s.speechMacElse}</p>}
                  </>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className={cn(buttonVariants(), "h-10 px-4")} onClick={retry}>
                    {s.tryAgain}
                  </button>
                  <Link href={`${chatHref}/${topic.id}`} className={cn(buttonVariants({ variant: "outline" }), "h-10 px-4")}>
                    {s.toChat}
                  </Link>
                </div>
              </div>
            ) : (
              <>
                {help && (
                  <div className="w-full rounded-2xl bg-sun-soft/70 p-3">
                    <p className="text-xs font-medium text-foreground/70">{s.hintTitle}</p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {ideas.map((x) => (
                        <li key={x} className="rounded-full bg-background px-3 py-1 text-sm">
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex w-full items-center justify-between gap-3">
                  <button
                    onClick={() => setHelp((h) => !h)}
                    aria-expanded={help}
                    className={cn("flex w-20 flex-col items-center gap-1 rounded-2xl py-1.5 text-xs font-medium hover:bg-muted", help && "bg-sun-soft")}
                  >
                    <LightbulbIcon className="size-5" />
                    {s.hint}
                  </button>

                  {mode === "hold" ? (
                    <button
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        holdStart();
                      }}
                      onPointerUp={holdEnd}
                      onPointerCancel={holdEnd}
                      onContextMenu={(e) => e.preventDefault()}
                      disabled={busy}
                      aria-label={s.holdToTalk}
                      className={cn(
                        "relative grid size-20 touch-none place-items-center rounded-full text-white shadow-lg transition select-none disabled:opacity-50 sm:size-24",
                        status === "listening" ? "scale-110 bg-destructive" : "bg-brand hover:bg-brand-dark",
                      )}
                    >
                      {status === "listening" && <span className="absolute inset-0 animate-[mic-wave_1.2s_ease-out_infinite] rounded-full bg-destructive" />}
                      <MicIcon className="relative size-9" />
                    </button>
                  ) : (
                    <button
                      onClick={() => (status === "listening" ? (stopListening(), setStat("yourTurn")) : startListening())}
                      disabled={busy || status === "speaking"}
                      aria-pressed={status === "listening"}
                      className={cn(
                        "relative grid size-20 place-items-center rounded-full text-white shadow-lg transition disabled:opacity-50 sm:size-24",
                        status === "listening" ? "bg-success" : "bg-muted-foreground",
                      )}
                    >
                      {status === "listening" && <span className="absolute inset-0 animate-[mic-wave_1.6s_ease-out_infinite] rounded-full bg-success" />}
                      {status === "listening" ? <MicIcon className="relative size-9" /> : <MicOffIcon className="relative size-9" />}
                    </button>
                  )}

                  <button
                    onClick={() => setSwitching(true)}
                    className="flex w-20 flex-col items-center gap-1 rounded-2xl py-1.5 text-xs font-medium hover:bg-muted"
                  >
                    <PartnerAvatar partner={partner} size={22} />
                    {s.partner}
                  </button>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                  {status === "listening" && mode === "hold" ? s.releaseToSend : fill(mode === "hold" ? s.holdHint : s.freeHint, name)}
                </p>

                <div role="radiogroup" className="flex gap-1 rounded-full bg-muted p-1 text-sm">
                  {(["hold", "free"] as const).map((m) => (
                    <button
                      key={m}
                      role="radio"
                      aria-checked={mode === m}
                      onClick={() => changeMode(m)}
                      className={cn("rounded-full px-3 py-1 font-medium transition", mode === m ? "bg-background shadow-soft" : "text-muted-foreground")}
                    >
                      {m === "hold" ? s.modeHold : s.modeFree}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </footer>
      )}

      {/* Start: microphone consent + unlocks sound (browsers need a tap first) */}
      {phase === "start" && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-3xl bg-background p-6 text-center shadow-xl">
            <div className="flex justify-center">
              <PartnerAvatar partner={partner} size={96} />
            </div>
            <h2 className="mt-4 text-xl font-semibold">{s.startTitle}</h2>
            <p className="mt-1 text-foreground/75">{fill(s.startText, name)}</p>
            {fatal ? (
              <>
                <p className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{fatal}</p>
                <div className="mt-5 grid gap-2">
                  {canListen && (
                    <button className={cn(buttonVariants({ size: "xl" }), "w-full")} onClick={() => window.location.reload()}>
                      {s.repeat}
                    </button>
                  )}
                  <Link href={`${chatHref}/${topic.id}`} className={cn(buttonVariants({ variant: canListen ? "outline" : "default", size: "xl" }), "w-full")}>
                    {s.toChat}
                  </Link>
                </div>
              </>
            ) : (
              <>
                <button className={cn(buttonVariants({ size: "xl" }), "mt-5 w-full")} onClick={begin}>
                  <MicIcon className="size-4" />
                  {s.allow}
                </button>
                <p className="mt-3 text-xs text-muted-foreground">{s.privacy}</p>
              </>
            )}
            <p className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-ai">
              <SparklesIcon className="size-3.5" />
              {t.aiNotice}
            </p>
          </div>
        </div>
      )}

      {/* Switch partner */}
      {switching && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={() => setSwitching(false)}>
          <div
            role="dialog"
            aria-modal
            aria-labelledby="switch-title"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-background p-5 shadow-xl sm:rounded-3xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="switch-title" className="text-lg font-semibold">
                  {s.changeTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{s.changeHint}</p>
              </div>
              <button onClick={() => setSwitching(false)} aria-label={t.close} className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-muted">
                <XIcon className="size-4" />
              </button>
            </div>
            <button className={cn(buttonVariants({ variant: "outline" }), "mt-4 h-11 w-full")} onClick={() => switchTo(surprisePartner(partner.id))}>
              <ShuffleIcon className="size-4" />
              {s.surprise}
            </button>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {clubPartners.map((x) => (
                <li key={x.id}>
                  <button
                    onClick={() => switchTo(x)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition hover:bg-muted",
                      x.id === partner.id && "border-brand bg-brand-soft",
                    )}
                  >
                    <span className="relative">
                      <PartnerAvatar partner={x} size={48} />
                      <span className="absolute -right-1 -bottom-1 text-base leading-none">{x.flag}</span>
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold leading-tight">
                        {x.name[lang]}
                        {x.id === partner.id && <span className="ml-1.5 text-xs font-medium text-brand-dark">· {s.current}</span>}
                      </span>
                      <span className="block text-xs text-muted-foreground">{x.tag[lang]}</span>
                      <span className="block text-xs text-foreground/70">{x.about[lang]}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">{s.partnersHint}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function MyLine({
  m,
  s,
  t,
  ex,
  saved,
  onKeep,
}: {
  m: Extract<Msg, { role: "me" }>;
  s: SpeakText;
  t: T;
  ex: Locale;
  saved: Set<string>;
  onKeep: (f: Fix) => void;
}) {
  const allSaved = m.check.fixes.every((f) => saved.has(`${f.wrong}→${f.right}`));
  return (
    <div className="flex flex-col items-end">
      <p className="text-xs text-muted-foreground">{s.heard}</p>
      <p className="mt-0.5 rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-left text-white">{m.text}</p>
      {m.check.fixes.length > 0 ? (
        <div className="mt-1.5 rounded-2xl border border-sun bg-sun-soft/60 px-4 py-3 text-left text-sm">
          <p className="text-xs font-semibold tracking-wide text-foreground/60 uppercase">{t.correction}</p>
          <p className="mt-1 font-medium">{m.check.fixed}</p>
          <ul className="mt-1.5 space-y-1">
            {m.check.fixes.map((f) => (
              <li key={`${f.wrong}→${f.right}`}>
                <span className="text-destructive line-through">{f.wrong}</span> → <span className="font-medium text-success">{f.right}</span>
                <span className="block text-foreground/70">{f.why[ex]}</span>
              </li>
            ))}
          </ul>
          <button
            onClick={() => m.check.fixes.forEach(onKeep)}
            disabled={allSaved}
            className="mt-2 rounded-full bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted disabled:opacity-70"
          >
            {allSaved ? `✓ ${t.savedToMistakes}` : t.toMistakes}
          </button>
        </div>
      ) : (
        m.text.split(/\s+/).length >= 4 && (
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-success">
            <CheckIcon className="size-3.5" />
            {t.noMistakes}
          </p>
        )
      )}
    </div>
  );
}

function Mini({ children, onClick, pressed }: { children: React.ReactNode; onClick: () => void; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn("inline-flex items-center gap-1.5 rounded-full px-2 py-1.5 hover:bg-muted sm:px-3 hover:text-foreground", pressed && "bg-brand-soft text-brand-dark")}
    >
      {children}
    </button>
  );
}
