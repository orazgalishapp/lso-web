"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenIcon,
  CheckIcon,
  EllipsisIcon,
  FlagIcon,
  HeadphonesIcon,
  MessageSquareIcon,
  MicIcon,
  MicOffIcon,
  MonitorUpIcon,
  PhoneOffIcon,
  SendIcon,
  SettingsIcon,
  ShieldAlertIcon,
  VideoIcon,
  VideoOffIcon,
  WifiIcon,
  XIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { STAGE_MIN, type LessonView } from "@/lib/live-lessons";
import { LangSwitch } from "@/components/site/lang-switch";
import { cn } from "@/lib/utils";
import { avatarColor, fmtClock, hideContacts, readRoomPrefs, useMounted } from "./helpers";

type T = Dictionary["app"]["room"];
type Msg = { id: number; from: "tutor" | "me"; text: string; hidden?: boolean };
type Props = {
  lesson: LessonView;
  t: T;
  lang: Locale;
  langLabel: string;
  leaveHref: string;
  checkHref: string;
};

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/**
 * Student's screen of a live lesson with a human tutor (spec: 05 Видеоурок — экран ученика).
 * Demo: the tutor's side is scripted (slides, words, chat). Real version: LiveKit room on our KZ servers.
 */
export function LiveRoom(props: Props) {
  const mounted = useMounted();
  // Preferences from the device check live in sessionStorage → render only in the browser.
  if (!mounted) return <div className="fixed inset-0 bg-[#121118]" />;
  return <Room {...props} />;
}

function Room({ lesson, t, lang, langLabel, leaveHref, checkHref }: Props) {
  const router = useRouter();
  const tutor = lesson.tutor.name;
  const [prefs] = useState(readRoomPrefs);
  const recording = prefs.record; // the tutor has agreed in the demo, so the student's answer decides

  const [mic, setMic] = useState(prefs.mic);
  const [cam, setCam] = useState(prefs.cam);
  const [audioOnly, setAudioOnly] = useState(prefs.audioOnly);
  const [sharing, setSharing] = useState(false);

  const [elapsed, setElapsed] = useState(0);
  const [stage, setStage] = useState(0);
  const [slide, setSlide] = useState<number | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [chat, setChat] = useState<Msg[]>([]);
  const [vocab, setVocab] = useState<LessonView["vocab"]>([]);
  const [panel, setPanel] = useState<"chat" | "vocab" | null>(null);
  const [seen, setSeen] = useState({ chat: 0, vocab: 0 });
  const [draft, setDraft] = useState("");
  const [dialog, setDialog] = useState<"leave" | "problem" | "more" | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selfRef = useRef<HTMLVideoElement>(null);
  const shareRef = useRef<HTMLVideoElement>(null);
  const shareStream = useRef<MediaStream | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const msgId = useRef(0);
  const replied = useRef(false);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };
  const tutorSays = (text: string) => setChat((c) => [...c, { id: ++msgId.current, from: "tutor", text }]);

  // Lesson clock.
  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Demo script for the tutor's side.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (sec: number, fn: () => void) => timers.push(setTimeout(fn, sec * 1000));
    const talk = (ms: number) => {
      setSpeaking(true);
      timers.push(setTimeout(() => setSpeaking(false), ms));
    };
    const slides = lesson.slides.length;
    const words = lesson.vocab;
    at(2, () => {
      talk(3500);
      tutorSays("Hi! Can you hear me well? 🙂");
    });
    at(8, () => talk(4500));
    if (slides) at(15, () => (setSlide(0), talk(5000)));
    at(24, () => {
      setStage(1);
      if (slides > 1) setSlide(1);
      talk(6000);
    });
    if (words.length)
      at(31, () => {
        setVocab(words.slice(0, 2));
        tutorSays("I added new words to your vocabulary 📖");
      });
    if (words.length > 2) at(40, () => (setVocab(words), talk(4000)));
    at(50, () => {
      setStage(2);
      if (slides > 2) setSlide(2);
      tutorSays("Your turn! Ask me a small-talk question 🙂");
      talk(4000);
    });
    at(75, () => (setSlide(null), talk(6000)));
    return () => timers.forEach(clearTimeout);
  }, [lesson]);

  // Own camera (real, if the student allowed it).
  const showCam = cam && !audioOnly;
  useEffect(() => {
    if (!showCam) return;
    let stream: MediaStream | null = null;
    let cancelled = false;
    navigator.mediaDevices
      .getUserMedia({ video: true })
      .then((s) => {
        if (cancelled) return s.getTracks().forEach((tr) => tr.stop());
        stream = s;
        if (selfRef.current) selfRef.current.srcObject = s;
      })
      .catch(() => {
        setCam(false);
        say(t.camError);
      });
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((tr) => tr.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCam]);

  // Screen sharing.
  useEffect(() => {
    if (sharing && shareRef.current) shareRef.current.srcObject = shareStream.current;
  }, [sharing]);
  useEffect(() => () => shareStream.current?.getTracks().forEach((tr) => tr.stop()), []);

  async function toggleShare() {
    if (sharing) {
      shareStream.current?.getTracks().forEach((tr) => tr.stop());
      shareStream.current = null;
      setSharing(false);
      return;
    }
    try {
      const s = await navigator.mediaDevices.getDisplayMedia({ video: true });
      shareStream.current = s;
      s.getVideoTracks()[0].onended = () => {
        shareStream.current = null;
        setSharing(false);
      };
      setSharing(true);
    } catch {
      say(t.shareError);
    }
  }

  // Chat scrolls to the newest message.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [chat.length, panel]);

  const tutorMsgs = chat.filter((m) => m.from === "tutor").length;
  const unread = {
    chat: panel === "chat" ? 0 : tutorMsgs - seen.chat,
    vocab: panel === "vocab" ? 0 : vocab.length - seen.vocab,
  };
  const openPanel = (p: "chat" | "vocab" | null) => {
    setSeen({ chat: tutorMsgs, vocab: vocab.length });
    setPanel((cur) => (cur === p ? null : p));
  };

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const res = hideContacts(text);
    setChat((c) => [...c, { id: ++msgId.current, from: "me", text: res.text, hidden: res.hidden }]);
    setDraft("");
    if (!replied.current) {
      replied.current = true;
      setTimeout(() => tutorSays("Nice! 👍 Let's talk about it."), 2500);
    }
  }

  function problem(i: number) {
    setDialog(null);
    if (i === 2) {
      setAudioOnly(true);
      say(t.tryAudio);
    } else say(t.problemSent);
  }

  const current = slide !== null ? lesson.slides[slide] : undefined;
  const total = lesson.durationMin;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#121118] text-white">
      {/* Top bar: topic, clock, stage, recording */}
      <header className="flex h-14 shrink-0 items-center gap-3 px-3 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm font-bold">L</span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-semibold">{lesson.topic}</p>
            <p className="truncate text-xs text-white/50">
              {tutor} · <span className="tabular-nums md:hidden">{fmtClock(elapsed)}</span>
              <span className="md:hidden"> · {t.stages[stage]}</span>
              <span className="hidden md:inline">LSO English</span>
            </p>
          </div>
        </div>

        <div className="mx-auto hidden items-center gap-4 md:flex">
          <span className="text-sm font-medium tabular-nums">
            {fmtClock(elapsed)} <span className="text-white/40">/ {total}:00</span>
          </span>
          <div className="flex flex-col gap-1">
            <div className="flex w-56 gap-0.5">
              {STAGE_MIN.map((m, i) => (
                <span
                  key={i}
                  style={{ flex: m }}
                  className={cn("h-1.5 rounded-full", i < stage ? "bg-white/40" : i === stage ? "bg-brand" : "bg-white/10")}
                />
              ))}
            </div>
            <span className="text-xs text-white/60">
              {fill(t.stageOf, { i: stage + 1, n: STAGE_MIN.length })} · <b className="font-medium text-white">{t.stages[stage]}</b>
            </span>
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          {recording && (
            <span className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-xs font-medium text-red-300">
              <i className="size-2 animate-pulse rounded-full bg-red-500" />
              <span className="hidden sm:inline">{t.recording}</span>
            </span>
          )}
          <span title={t.connection} className="hidden sm:block">
            <WifiIcon className="size-4 text-mint" />
          </span>
          <Suspense fallback={null}>
            <LangSwitch lang={lang} label={langLabel} />
          </Suspense>
        </div>
      </header>

      {/* Stage + side panel */}
      <div className="relative flex min-h-0 flex-1 gap-3 px-2 sm:px-3">
        <main className="relative min-w-0 flex-1 overflow-hidden rounded-2xl bg-[#1C1B24]">
          {sharing ? (
            <>
              <video ref={shareRef} autoPlay muted playsInline className="size-full bg-black object-contain" />
              <div className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-brand px-4 py-1.5 text-sm font-medium shadow-lg">
                {t.sharing}
                <button onClick={toggleShare} className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs hover:bg-white/30">
                  {t.stopShare}
                </button>
              </div>
            </>
          ) : current ? (
            <SlideView
              slide={current}
              caption={`${fill(t.slide, { i: slide! + 1, n: lesson.slides.length })} · ${fill(t.showsSlides, { name: tutor })}`}
            />
          ) : (
            <TutorTile name={tutor} speaking={speaking} big note={t.tutorVideo} />
          )}

          {(current || sharing) && (
            <div className="absolute top-3 right-3 h-24 w-36 overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10 sm:h-28 sm:w-44">
              <TutorTile name={tutor} speaking={speaking} />
            </div>
          )}

          {/* Own picture */}
          <div className="absolute right-3 bottom-3 h-24 w-36 overflow-hidden rounded-xl bg-[#2A2935] shadow-lg ring-1 ring-white/10 sm:h-28 sm:w-44">
            <video
              ref={selfRef}
              autoPlay
              playsInline
              muted
              className={cn("size-full scale-x-[-1] object-cover", !showCam && "hidden")}
            />
            {!showCam && (
              <div className="grid size-full place-items-center">
                <span className="grid size-12 place-items-center rounded-full bg-brand text-lg font-semibold">А</span>
              </div>
            )}
            <span className="absolute bottom-1.5 left-2 flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px]">
              {!mic && <MicOffIcon className="size-3 text-red-400" />}
              {t.you}
            </span>
          </div>

          {audioOnly && (
            <span className="absolute bottom-3 left-3 flex max-w-[55%] items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs">
              <HeadphonesIcon className="size-3.5 shrink-0" />
              {t.audioOnlyOn}
            </span>
          )}
        </main>

        {panel && (
          <aside className="flex flex-col overflow-hidden rounded-2xl bg-[#1C1B24] max-md:absolute max-md:inset-x-2 max-md:inset-y-0 max-md:z-30 max-md:shadow-2xl md:w-80">
            <div className="flex items-center gap-1 border-b border-white/10 p-2">
              {(["chat", "vocab"] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => openPanel(p)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium",
                    panel === p ? "bg-white/10 text-white" : "text-white/50 hover:text-white",
                  )}
                >
                  {p === "chat" ? t.chatTitle : t.vocabTitle}
                  {p === "vocab" && vocab.length > 0 && <span className="ml-1.5 text-white/50">{vocab.length}</span>}
                </button>
              ))}
              <button onClick={() => openPanel(null)} aria-label={t.close} className="ml-auto rounded-lg p-1.5 text-white/50 hover:text-white">
                <XIcon className="size-4" />
              </button>
            </div>

            {panel === "chat" ? (
              <>
                <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
                  <p className="mb-1 text-center text-xs text-white/40">{t.chatEmpty}</p>
                  {chat.map((m) => (
                    <div key={m.id} className={cn("max-w-[85%]", m.from === "me" ? "self-end" : "self-start")}>
                      {m.from === "tutor" && <p className="mb-0.5 text-[11px] text-white/50">{tutor}</p>}
                      <p
                        className={cn(
                          "rounded-2xl px-3 py-2 text-sm break-words",
                          m.from === "me" ? "rounded-br-md bg-brand" : "rounded-bl-md bg-white/10",
                        )}
                      >
                        {m.text}
                      </p>
                      {m.hidden && (
                        <p className="mt-1 flex gap-1 text-[11px] text-amber-300/90">
                          <ShieldAlertIcon className="size-3.5 shrink-0" />
                          {t.hidden}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
                <form onSubmit={send} className="flex gap-2 border-t border-white/10 p-2">
                  <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={t.chatPlaceholder}
                    className="h-10 min-w-0 flex-1 rounded-xl bg-white/10 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-brand"
                  />
                  <button type="submit" aria-label={t.send} className="grid size-10 place-items-center rounded-xl bg-brand hover:bg-brand-dark">
                    <SendIcon className="size-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex flex-1 flex-col overflow-y-auto p-3">
                {vocab.length === 0 ? (
                  <p className="m-auto max-w-56 text-center text-sm text-white/50">{t.vocabEmpty}</p>
                ) : (
                  <ul className="grid gap-2">
                    {vocab.map((w) => (
                      <li key={w.en} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">{w.en}</p>
                          <p className="text-sm text-white/60">{w.tr}</p>
                        </div>
                        <span className="flex items-center gap-1 text-[11px] text-mint">
                          <CheckIcon className="size-3.5" />
                          {t.vocabSaved}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-auto pt-3 text-center text-xs text-white/40">{t.vocabNote}</p>
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Controls */}
      <footer className="flex shrink-0 items-center justify-between gap-1 px-2 py-2.5 sm:justify-center sm:gap-2 sm:py-3">
        <Ctl label={t.controls.mic} off={!mic} onClick={() => setMic((m) => !m)}>
          {mic ? <MicIcon /> : <MicOffIcon />}
        </Ctl>
        <Ctl label={t.controls.cam} off={!showCam} onClick={() => (audioOnly ? (setAudioOnly(false), setCam(true)) : setCam((c) => !c))}>
          {showCam ? <VideoIcon /> : <VideoOffIcon />}
        </Ctl>
        <Ctl label={t.controls.screen} active={sharing} onClick={toggleShare} className="max-md:hidden">
          <MonitorUpIcon />
        </Ctl>
        <span className="mx-1 h-8 w-px shrink-0 bg-white/10 max-sm:hidden" />
        <Ctl label={t.controls.chat} active={panel === "chat"} badge={unread.chat} onClick={() => openPanel("chat")}>
          <MessageSquareIcon />
        </Ctl>
        <Ctl label={t.controls.vocab} active={panel === "vocab"} badge={unread.vocab} onClick={() => openPanel("vocab")}>
          <BookOpenIcon />
        </Ctl>
        <span className="mx-1 h-8 w-px shrink-0 bg-white/10 max-sm:hidden" />
        <Ctl label={t.controls.audio} className="max-sm:hidden" active={audioOnly} onClick={() => setAudioOnly((a) => !a)}>
          <HeadphonesIcon />
        </Ctl>
        <Ctl label={t.controls.devices} href={checkHref} className="max-sm:hidden">
          <SettingsIcon />
        </Ctl>
        <Ctl label={t.controls.problem} onClick={() => setDialog("problem")} className="max-sm:hidden">
          <FlagIcon />
        </Ctl>
        <Ctl label={t.more} onClick={() => setDialog("more")} className="sm:hidden">
          <EllipsisIcon />
        </Ctl>
        <button
          onClick={() => setDialog("leave")}
          className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-red-500 px-3.5 text-sm font-medium hover:bg-red-600 sm:ml-3 sm:px-5"
        >
          <PhoneOffIcon className="size-4" />
          <span className="max-sm:sr-only">{t.controls.leave}</span>
        </button>
      </footer>

      {dialog && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setDialog(null)}>
          <div className="w-full max-w-sm rounded-3xl bg-background p-6 text-foreground shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {dialog === "more" ? (
              <div className="grid gap-2">
                <button
                  onClick={() => (setAudioOnly((a) => !a), setDialog(null))}
                  className="flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium hover:bg-muted"
                >
                  <HeadphonesIcon className="size-4" />
                  {t.controls.audio}
                  {audioOnly && <CheckIcon className="ml-auto size-4 text-mint" />}
                </button>
                <Link href={checkHref} className="flex items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium hover:bg-muted">
                  <SettingsIcon className="size-4" />
                  {t.controls.devices}
                </Link>
                <button
                  onClick={() => setDialog("problem")}
                  className="flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-medium hover:bg-muted"
                >
                  <FlagIcon className="size-4" />
                  {t.controls.problem}
                </button>
              </div>
            ) : dialog === "leave" ? (
              <>
                <h2 className="text-lg font-semibold">{t.leaveTitle}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t.leaveText}</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button onClick={() => setDialog(null)} className="h-11 rounded-full border font-medium hover:bg-muted">
                    {t.stay}
                  </button>
                  <button onClick={() => router.push(leaveHref)} className="h-11 rounded-full bg-red-500 font-medium text-white hover:bg-red-600">
                    {t.leaveCta}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold">{t.problemTitle}</h2>
                <div className="mt-4 grid gap-2">
                  {t.problems.map((p, i) => (
                    <button key={p} onClick={() => problem(i)} className="rounded-xl border px-4 py-3 text-left text-sm font-medium hover:bg-muted">
                      {p}
                    </button>
                  ))}
                </div>
                <button onClick={() => setDialog(null)} className="mt-3 w-full py-2 text-sm text-muted-foreground hover:text-foreground">
                  {t.close}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-full bg-white px-4 py-2 text-center text-sm text-[#121118] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export function TutorTile({ name, speaking, big, note }: { name: string; speaking: boolean; big?: boolean; note?: string }) {
  return (
    <div className="relative grid size-full place-items-center bg-[radial-gradient(circle_at_30%_25%,#34315f,#1C1B24_70%)]">
      <span className="relative grid place-items-center">
        {speaking && (
          <span
            className="absolute inset-0 animate-ping rounded-full opacity-40"
            style={{ background: avatarColor(name) }}
          />
        )}
        <span
          className={cn(
            "relative grid place-items-center rounded-full font-semibold text-white transition",
            big ? "size-28 text-5xl sm:size-36 sm:text-6xl" : "size-11 text-lg",
            speaking && "ring-4 ring-mint/80",
          )}
          style={{ background: avatarColor(name) }}
        >
          {name[0]}
        </span>
      </span>
      <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-black/50 px-2 py-0.5 text-xs">
        {name}
        {speaking && (
          <span className="flex h-3 items-end gap-0.5">
            {[0, 1, 2].map((i) => (
              <i key={i} className="w-0.5 animate-pulse rounded-full bg-mint" style={{ height: `${6 + i * 3}px`, animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        )}
      </span>
      {note && <span className="absolute top-3 left-3 text-xs text-white/35">{note}</span>}
    </div>
  );
}

export function SlideView({ slide, caption }: { slide: LessonView["slides"][number]; caption: string }) {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-3 p-4 sm:p-8">
      <div className="flex aspect-video max-h-full w-full max-w-3xl flex-col justify-center rounded-2xl bg-white p-6 text-[#1d1b2e] shadow-2xl sm:p-12">
        <h2 className="text-2xl font-bold sm:text-4xl">{slide.title}</h2>
        <ul className="mt-4 grid gap-2 sm:mt-6 sm:gap-3">
          {slide.lines.map((l) => (
            <li key={l} className="flex items-baseline gap-3 text-base sm:text-2xl">
              <span className="size-2 shrink-0 translate-y-[-2px] rounded-full bg-brand sm:size-2.5" />
              {l}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-xs text-white/50">{caption}</p>
    </div>
  );
}

export function Ctl({
  label,
  children,
  onClick,
  href,
  off,
  active,
  badge,
  className,
}: {
  label: string;
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  off?: boolean;
  active?: boolean;
  badge?: number;
  className?: string;
}) {
  const inner = (
    <>
      <span
        className={cn(
          "relative grid size-11 place-items-center rounded-full transition [&_svg]:size-5",
          off ? "bg-red-500/90 hover:bg-red-500" : active ? "bg-brand hover:bg-brand-dark" : "bg-white/10 hover:bg-white/20",
        )}
      >
        {children}
        {!!badge && badge > 0 && (
          <span className="absolute -top-0.5 -right-0.5 grid size-5 place-items-center rounded-full bg-sun text-[11px] font-bold text-[#121118]">
            {badge}
          </span>
        )}
      </span>
      <span className="hidden text-[11px] text-white/60 sm:block">{label}</span>
    </>
  );
  const cls = cn("flex min-w-11 shrink-0 flex-col sm:min-w-14 items-center gap-1", className);
  return href ? (
    <Link href={href} aria-label={label} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" aria-label={label} aria-pressed={active ?? (off === undefined ? undefined : !off)} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
