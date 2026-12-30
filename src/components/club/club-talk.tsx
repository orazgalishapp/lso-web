"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  BookmarkCheckIcon,
  BookmarkPlusIcon,
  CheckIcon,
  FlagIcon,
  LanguagesIcon,
  LightbulbIcon,
  MicIcon,
  PencilLineIcon,
  SendHorizontalIcon,
  SparklesIcon,
  SwordsIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { CLUB_PHRASES, type ClubTopic, type Line } from "@/lib/club";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isQuiet } from "@/lib/quiet-mode";
import { fmtClock, hideContacts, useMounted, useNow } from "@/components/live/helpers";
import { checkText, initialState, opening, reply, suggestions, type Check, type EngineState, type Fix } from "./engine";
import { withFocus } from "./focus";
import { readClubPrefs, saveMistake, type ClubPrefs } from "./prefs";

type T = Dictionary["app"]["club"];
type Msg =
  | { id: number; role: "asel"; lines: Line[]; showTr?: boolean }
  | { id: number; role: "me"; text: string; check: Check };

type Props = {
  topic: ClubTopic;
  t: T;
  lang: Locale;
  clubHref: string;
  homeHref: string;
  teacher: { name: string; face: string };
};

/** Speaking club conversation — client only (settings, timer, voice live in the browser). */
export function ClubTalk(props: Props) {
  const mounted = useMounted();
  if (!mounted) return <div className="fixed inset-0 bg-page" />;
  return <Talk {...props} />;
}

const en = (lines: Line[]) => lines.map((l) => l.en).join(" ");
const tr = (lines: Line[], l: Locale) => lines.map((x) => x[l] || x.en).join(" ");

/* Browser speech: Асель's voice (speechSynthesis) and dictation (SpeechRecognition, Chrome / Safari). */
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionCtor = new () => Recognition;
const getRecognition = () =>
  (window as unknown as { SpeechRecognition?: RecognitionCtor; webkitSpeechRecognition?: RecognitionCtor }).SpeechRecognition ??
  (window as unknown as { webkitSpeechRecognition?: RecognitionCtor }).webkitSpeechRecognition;

function speak(text: string) {
  if (!("speechSynthesis" in window) || isQuiet("listen")) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/…/g, ""));
  u.lang = "en-GB";
  u.rate = 0.92;
  const v = speechSynthesis.getVoices().find((x) => /^en(-|_)(GB|US)/i.test(x.lang) && /female|samantha|serena|karen|kate|libby/i.test(x.name));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}

function Talk({ topic: base, t, lang, clubHref, homeHref, teacher }: Props) {
  const [prefs] = useState<ClubPrefs>(() => readClubPrefs(base.id, lang));
  const topic = useMemo(() => withFocus(base, prefs.focus), [base, prefs.focus]);
  const debate = prefs.mode === "debate" && !!topic.sides;
  const ex = prefs.expl;

  const [startedAt] = useState(() => Date.now());
  const now = useNow(1000);
  const elapsed = now === null ? 0 : Math.max(0, (now - startedAt) / 1000);
  const timeUp = elapsed >= prefs.minutes * 60;

  const nextId = useRef(1);
  const [msgs, setMsgs] = useState<Msg[]>(() => [{ id: 0, role: "asel", lines: opening(topic, prefs.mode, prefs.side) }]);
  const [state, setState] = useState<EngineState>(initialState);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [voice, setVoice] = useState(true);
  const [help, setHelp] = useState(false);
  const [listening, setListening] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [reported, setReported] = useState<Set<number>>(() => new Set());
  const [shownTr, setShownTr] = useState<Set<number>>(() => new Set());
  const [strong, setStrong] = useState(0);
  const [done, setDone] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recRef = useRef<Recognition | null>(null);
  const timers = useRef<number[]>([]);

  // Speak the opening once; stop speech and timers when leaving.
  useEffect(() => {
    if (voice) speak(en(msgs[0].role === "asel" ? msgs[0].lines : []));
    const ts = timers.current;
    return () => {
      ts.forEach(clearTimeout);
      if ("speechSynthesis" in window) speechSynthesis.cancel();
      recRef.current?.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, help]);

  const canDictate = getRecognition() !== undefined;

  function send(raw: string) {
    const text = raw.trim();
    if (!text || typing || timeUp) return;
    const { text: safe, hidden } = hideContacts(text);
    const check = checkText(safe, prefs.strict);
    setMsgs((m) => [...m, { id: nextId.current++, role: "me", text: safe, check }]);
    setInput("");
    setHelp(false);
    setRetrying(false);
    setTyping(true);

    const r = reply(topic, prefs.mode, prefs.side, state, safe, hidden);
    setState(r.state);
    if (r.strongArg) setStrong((n) => n + 1);
    const delay = 700 + Math.min(1400, en(r.lines).length * 12);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMsgs((m) => [...m, { id: nextId.current++, role: "asel", lines: r.lines, showTr: r.showTr }]);
        if (voice) speak(en(r.lines));
      }, delay),
    );
  }

  function dictate() {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const Ctor = getRecognition();
    if (!Ctor) return;
    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    const before = input ? `${input.trimEnd()} ` : "";
    rec.onresult = (e) => {
      let s = "";
      for (let i = 0; i < e.results.length; i++) s += e.results[i][0].transcript;
      setInput(before + s);
    };
    rec.onend = () => {
      setListening(false);
      inputRef.current?.focus();
    };
    recRef.current = rec;
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    rec.start();
    setListening(true);
  }

  function keep(f: Fix) {
    saveMistake(f.wrong, f.right);
    setSaved((s) => new Set(s).add(`${f.wrong}→${f.right}`));
  }

  const mine = msgs.filter((m): m is Extract<Msg, { role: "me" }> => m.role === "me");
  const fixes = mine.flatMap((m) => m.check.fixes);
  const myText = mine.map((m) => m.text.toLowerCase()).join(" ");
  const wordsUsed = topic.words.filter((w) => myText.includes(w.en.toLowerCase()));
  const totalWords = mine.reduce((n, m) => n + m.text.split(/\s+/).filter(Boolean).length, 0);

  if (done) {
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
      />
    );
  }

  const her = topic.sides?.[1 - prefs.side];
  const ideas = suggestions(topic, prefs.mode, prefs.side, state);

  return (
    <div className="fixed inset-0 flex flex-col bg-page">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center gap-3 border-b bg-background px-3 sm:px-5">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-10 rounded-full object-cover" />
          <span className="absolute -right-1 -bottom-1 rounded-full bg-ai px-1 text-[10px] font-bold text-white">{t.ai}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold leading-tight">
            {teacher.name}
            <span className="ml-2 font-normal text-muted-foreground max-sm:hidden">· {topic.title.en}</span>
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {debate ? (
              <span className="inline-flex items-center gap-1">
                <SwordsIcon className="size-3" /> {t.modes.debate}
              </span>
            ) : (
              t.modes.discuss
            )}
            <span className="sm:hidden"> · {topic.title.en}</span>
          </p>
        </div>
        <span className={cn("rounded-full px-2.5 py-1 text-sm font-medium tabular-nums", timeUp ? "bg-sun-soft" : "bg-muted")}>
          {fmtClock(elapsed)}
          <span className="text-muted-foreground max-sm:hidden"> / {prefs.minutes}:00</span>
        </span>
        <button
          onClick={() => {
            if (voice && "speechSynthesis" in window) speechSynthesis.cancel();
            setVoice((v) => !v);
          }}
          aria-pressed={voice}
          aria-label={t.voice}
          title={t.voice}
          className="grid size-10 place-items-center rounded-full hover:bg-muted"
        >
          {voice ? <Volume2Icon className="size-5" /> : <VolumeXIcon className="size-5 text-muted-foreground" />}
        </button>
        <button className={cn(buttonVariants({ variant: "outline" }), "h-9 px-3")} onClick={() => setDone(true)}>
          {t.finish}
        </button>
      </header>
      <p className="flex shrink-0 items-center justify-center gap-1.5 bg-ai-soft px-3 py-1.5 text-center text-xs font-medium text-ai">
        <SparklesIcon className="size-3.5 shrink-0" />
        {t.aiNotice}
      </p>

      <div className="grid min-h-0 flex-1 lg:grid-cols-[1fr_320px]">
        {/* Chat */}
        <div className="flex min-h-0 flex-col">
          <div ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-3 py-5 sm:px-6" aria-live="polite">
            <div className="mx-auto flex max-w-2xl flex-col gap-4">
              {msgs.map((m) =>
                m.role === "asel" ? (
                  <div key={m.id} className="flex max-w-[88%] items-end gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={teacher.face} alt="" className="size-8 shrink-0 rounded-full object-cover" />
                    <div>
                      {/* Tap the message → translation (same as the «Перевод» button). */}
                      <div
                        className={cn("rounded-2xl rounded-bl-md bg-background px-4 py-2.5 shadow-soft", !m.showTr && "cursor-pointer")}
                        onClick={() => !m.showTr && setShownTr((s) => { const n = new Set(s); if (n.has(m.id)) n.delete(m.id); else n.add(m.id); return n; })}
                      >
                        <p>{en(m.lines)}</p>
                        {(m.showTr || shownTr.has(m.id)) && <p className="mt-1.5 border-t pt-1.5 text-sm text-muted-foreground">{tr(m.lines, ex)}</p>}
                      </div>
                      <div className="mt-1 flex gap-1 pl-1 text-xs text-muted-foreground">
                        {!m.showTr && (
                          <MiniBtn onClick={() => setShownTr((s) => { const n = new Set(s); if (n.has(m.id)) n.delete(m.id); else n.add(m.id); return n; })}>
                            <LanguagesIcon className="size-3.5" />
                            {t.translate}
                          </MiniBtn>
                        )}
                        <MiniBtn onClick={() => speak(en(m.lines))}>
                          <Volume2Icon className="size-3.5" />
                          {t.listen}
                        </MiniBtn>
                        {m.id > 0 && (
                          <MiniBtn onClick={() => setReported((s) => new Set(s).add(m.id))} disabled={reported.has(m.id)}>
                            <FlagIcon className="size-3.5" />
                            {reported.has(m.id) ? t.reported : t.complain}
                          </MiniBtn>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div key={m.id} className="ml-auto flex max-w-[88%] flex-col items-end gap-1.5">
                    <p className="rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-white">{m.text}</p>
                    {m.check.fixes.length > 0 ? (
                      <CorrectionCard
                        check={m.check}
                        t={t}
                        ex={ex}
                        saved={saved}
                        onKeep={keep}
                        onRetry={() => {
                          setInput("");
                          setRetrying(true);
                          inputRef.current?.focus();
                        }}
                      />
                    ) : (
                      m.text.split(/\s+/).length >= 4 && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success">
                          <CheckIcon className="size-3.5" />
                          {t.noMistakes}
                        </span>
                      )
                    )}
                  </div>
                ),
              )}
              {typing && (
                <div className="flex items-end gap-2" aria-label={t.typing}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={teacher.face} alt="" className="size-8 rounded-full object-cover" />
                  <span className="flex gap-1 rounded-2xl rounded-bl-md bg-background px-4 py-3.5 shadow-soft">
                    {[0, 150, 300].map((d) => (
                      <i key={d} className="size-2 animate-bounce rounded-full bg-muted-foreground/60" style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="shrink-0 border-t bg-background px-3 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-6">
            <div className="mx-auto max-w-2xl">
              {timeUp ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-sun-soft px-4 py-3">
                  <p className="text-sm font-medium">{t.timeUp}</p>
                  <button className={cn(buttonVariants(), "h-9 px-4")} onClick={() => setDone(true)}>
                    {t.seeReport}
                  </button>
                </div>
              ) : (
                <>
                  {help && (
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {ideas.map((s) => (
                        <button
                          key={s}
                          onClick={() => {
                            setInput(s);
                            setHelp(false);
                            inputRef.current?.focus();
                          }}
                          className="rounded-full border bg-background px-3 py-1.5 text-left text-sm hover:bg-muted"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                  <form
                    className="flex items-end gap-1.5 sm:gap-2"
                    onSubmit={(e) => {
                      e.preventDefault();
                      send(input);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setHelp((h) => !h)}
                      aria-expanded={help}
                      aria-label={t.helpMe}
                      title={t.helpMe}
                      className={cn("grid size-10 shrink-0 place-items-center rounded-full hover:bg-muted sm:size-11", help && "bg-sun-soft")}
                    >
                      <LightbulbIcon className="size-5" />
                    </button>
                    <textarea
                      ref={inputRef}
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                          e.preventDefault();
                          send(input);
                        }
                      }}
                      rows={1}
                      placeholder={retrying ? t.retryPlaceholder : t.placeholder}
                      aria-label={t.placeholder}
                      className="max-h-32 min-h-11 min-w-0 flex-1 resize-none rounded-2xl border bg-background px-3 py-2.5 outline-none placeholder:truncate focus:border-brand sm:px-4"
                    />
                    {canDictate && (
                      <button
                        type="button"
                        onClick={dictate}
                        aria-pressed={listening}
                        aria-label={listening ? t.stopListening : t.dictate}
                        title={listening ? t.stopListening : t.dictate}
                        className={cn(
                          "grid size-10 shrink-0 place-items-center rounded-full transition sm:size-11",
                          listening ? "animate-pulse bg-destructive text-white" : "bg-muted hover:bg-muted/70",
                        )}
                      >
                        <MicIcon className="size-5" />
                      </button>
                    )}
                    <button
                      type="submit"
                      disabled={!input.trim() || typing}
                      aria-label={t.send}
                      className="grid size-10 shrink-0 place-items-center rounded-full bg-brand text-white disabled:opacity-40 sm:size-11"
                    >
                      <SendHorizontalIcon className="size-5" />
                    </button>
                  </form>
                  <p className="mt-1.5 text-center text-[11px] text-muted-foreground max-sm:hidden">{t.inputHint}</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Side panel (desktop) */}
        <aside className="hidden min-h-0 flex-col gap-4 overflow-y-auto border-l bg-background p-5 lg:flex">
          {debate && her && topic.sides && (
            <section className="rounded-2xl bg-sun-soft p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-semibold">
                <SwordsIcon className="size-4" />
                {t.score}
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-background p-2">
                  <p className="text-2xl font-semibold tabular-nums">{state.args}</p>
                  <p className="text-xs text-muted-foreground">{t.you}</p>
                  <p className="mt-0.5 truncate text-[11px] font-medium">{topic.sides[prefs.side].label.en}</p>
                </div>
                <div className="rounded-xl bg-background p-2">
                  <p className="text-2xl font-semibold tabular-nums">{state.ai}</p>
                  <p className="text-xs text-muted-foreground">{teacher.name}</p>
                  <p className="mt-0.5 truncate text-[11px] font-medium">{her.label.en}</p>
                </div>
              </div>
              <p className="mt-2 text-xs text-foreground/70">{t.scoreHint}</p>
            </section>
          )}

          <section>
            <h3 className="text-sm font-semibold">{t.phrases}</h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {CLUB_PHRASES[debate ? "debate" : "discuss"].map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setInput((v) => (v ? `${v.trimEnd()} ${p}` : p));
                    inputRef.current?.focus();
                  }}
                  className="rounded-full border px-2.5 py-1 text-sm hover:bg-muted"
                >
                  {p}
                </button>
              ))}
            </div>
          </section>

          {topic.words.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold">{t.words}</h3>
              <ul className="mt-2 divide-y text-sm">
                {topic.words.map((w) => (
                  <li key={w.en} className="flex items-center justify-between gap-2 py-1.5">
                    <span className="font-medium">
                      {wordsUsed.includes(w) && <CheckIcon className="mr-1 inline size-3.5 text-success" />}
                      {w.en}
                    </span>
                    <span className="text-right text-muted-foreground">{w[ex]}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-1 text-xs text-muted-foreground">{t.wordsHint}</p>
            </section>
          )}

          <section className="mt-auto grid grid-cols-2 gap-2 text-center">
            <Stat n={mine.length} label={t.stats.messages} />
            <Stat n={fixes.length} label={t.stats.fixes} />
          </section>
        </aside>
      </div>
    </div>
  );
}

function MiniBtn({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="inline-flex items-center gap-1 rounded-full px-2 py-1 hover:bg-muted hover:text-foreground disabled:opacity-60"
    >
      {children}
    </button>
  );
}

function Stat({ n, label }: { n: number | string; label: string }) {
  return (
    <div className="rounded-xl bg-muted/60 p-2.5">
      <p className="text-xl font-semibold tabular-nums">{n}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function CorrectionCard({
  check,
  t,
  ex,
  saved,
  onKeep,
  onRetry,
}: {
  check: Check;
  t: T;
  ex: Locale;
  saved: Set<string>;
  onKeep: (f: Fix) => void;
  onRetry: () => void;
}) {
  const allSaved = check.fixes.every((f) => saved.has(`${f.wrong}→${f.right}`));
  return (
    <div className="w-full max-w-md rounded-2xl border border-sun bg-sun-soft/60 px-4 py-3 text-sm">
      <p className="text-xs font-semibold tracking-wide text-foreground/60 uppercase">{t.correction}</p>
      <p className="mt-1 font-medium">{check.fixed}</p>
      <ul className="mt-2 space-y-1.5">
        {check.fixes.map((f) => (
          <li key={`${f.wrong}→${f.right}`}>
            <span className="text-destructive line-through">{f.wrong}</span> → <span className="font-medium text-success">{f.right}</span>
            <span className="block text-foreground/70">{f.why[ex]}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        <button onClick={onRetry} className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted">
          <PencilLineIcon className="size-3.5" />
          {t.retry}
        </button>
        <button
          onClick={() => check.fixes.forEach(onKeep)}
          disabled={allSaved}
          className="inline-flex items-center gap-1 rounded-full bg-background px-2.5 py-1 text-xs font-medium hover:bg-muted disabled:opacity-70"
        >
          {allSaved ? <BookmarkCheckIcon className="size-3.5 text-success" /> : <BookmarkPlusIcon className="size-3.5" />}
          {allSaved ? t.savedToMistakes : t.toMistakes}
        </button>
      </div>
    </div>
  );
}

export function Report({
  t,
  topic,
  lang,
  ex,
  teacher,
  stats,
  fixes,
  words,
  saved,
  onKeep,
  clubHref,
  homeHref,
  labels,
}: {
  t: T;
  topic: ClubTopic;
  lang: Locale;
  ex: Locale;
  teacher: { name: string; face: string };
  stats: { minutes: number; messages: number; words: number; fixes: number; args: number | null; strong: number };
  fixes: Fix[];
  words: { en: string; ru: string; kk: string; used: boolean }[];
  saved: Set<string>;
  onKeep: (f: Fix) => void;
  clubHref: string;
  homeHref: string;
  /** Voice club: «phrases» and «words spoken» instead of messages and words written. */
  labels?: { messages: string; words: string };
}) {
  // Same mistake twice → one row with a counter.
  const grouped = new Map<string, { f: Fix; n: number }>();
  for (const f of fixes) {
    const k = `${f.wrong.toLowerCase()}→${f.right.toLowerCase()}`;
    grouped.set(k, { f, n: (grouped.get(k)?.n ?? 0) + 1 });
  }
  const praise = stats.messages === 0 ? t.report.empty : stats.fixes === 0 ? t.report.perfect : t.report.good;

  return (
    <div className="min-h-dvh bg-page px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-16 rounded-full object-cover ring-4 ring-white" />
          <div>
            <p className="text-sm text-muted-foreground">
              {topic.emoji} {topic.title.en} · {topic.title[lang]}
            </p>
            <h1 className="text-2xl font-semibold">{t.report.title}</h1>
            <p className="text-foreground/75">{praise}</p>
          </div>
        </div>

        <div className={cn("mt-6 grid gap-2", stats.args !== null ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3")}>
          <Stat n={stats.minutes} label={t.stats.minutes} />
          <Stat n={stats.messages} label={labels?.messages ?? t.stats.messages} />
          <Stat n={stats.words} label={labels?.words ?? t.stats.words} />
          {stats.args !== null && <Stat n={stats.args} label={t.stats.args} />}
        </div>

        <section className="mt-6 rounded-3xl bg-background p-5 shadow-soft">
          <h2 className="font-semibold">{t.report.mistakes}</h2>
          {grouped.size === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">{t.report.noMistakes}</p>
          ) : (
            <ul className="mt-3 divide-y">
              {[...grouped.values()].map(({ f, n }) => {
                const isSaved = saved.has(`${f.wrong}→${f.right}`);
                return (
                  <li key={`${f.wrong}→${f.right}`} className="flex items-start justify-between gap-3 py-3 text-sm">
                    <div>
                      <p>
                        <span className="text-destructive line-through">{f.wrong}</span> →{" "}
                        <span className="font-medium text-success">{f.right}</span>
                        {n > 1 && <span className="ml-2 rounded-full bg-sun-soft px-1.5 text-xs font-semibold">×{n}</span>}
                      </p>
                      <p className="mt-0.5 text-muted-foreground">{f.why[ex]}</p>
                    </div>
                    <button
                      onClick={() => onKeep(f)}
                      disabled={isSaved}
                      aria-label={isSaved ? t.savedToMistakes : t.toMistakes}
                      title={isSaved ? t.savedToMistakes : t.toMistakes}
                      className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-muted"
                    >
                      {isSaved ? <BookmarkCheckIcon className="size-4 text-success" /> : <BookmarkPlusIcon className="size-4" />}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {words.length > 0 && (
          <section className="mt-4 rounded-3xl bg-background p-5 shadow-soft">
            <h2 className="font-semibold">{t.report.words}</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {words.map((w) => (
                <li key={w.en} className={cn("flex items-center gap-2 rounded-xl px-3 py-2 text-sm", w.used ? "bg-mint-soft" : "bg-muted/60")}>
                  {w.used ? <CheckIcon className="size-4 text-success" /> : <span className="size-4" />}
                  <span className="font-medium">{w.en}</span>
                  <span className="ml-auto text-muted-foreground">{w[ex]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">{t.report.wordsHint}</p>
          </section>
        )}

        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <Link href={clubHref} className={cn(buttonVariants({ size: "xl" }), "w-full")}>
            {t.report.newTopic}
          </Link>
          <button className={cn(buttonVariants({ variant: "outline", size: "xl" }), "w-full")} onClick={() => window.location.reload()}>
            {t.report.again}
          </button>
          <Link href={homeHref} className={cn(buttonVariants({ variant: "ghost", size: "xl" }), "w-full")}>
            {t.report.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
