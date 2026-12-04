"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangleIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CircleDotIcon,
  Gamepad2Icon,
  HeadphonesIcon,
  MicIcon,
  MicOffIcon,
  MonitorUpIcon,
  PlusIcon,
  PresentationIcon,
  SendIcon,
  ShieldAlertIcon,
  SkipForwardIcon,
  SquareIcon,
  VideoIcon,
  VideoOffIcon,
  WifiIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/ru";
import { STAGE_MIN, type TutorLessonView } from "@/lib/live-lessons";
import { LangSwitch } from "@/components/site/lang-switch";
import { cn } from "@/lib/utils";
import { fmtClock, hideContacts } from "./helpers";
import { Ctl, SlideView, TutorTile } from "./live-room";

type T = Dictionary["app"]["tutorRoom"];
type Msg = { id: number; from: "student" | "me"; text: string; hidden?: boolean };
export type Mistake = { type: string; said: string; correct: string };
export type TutorSummary = { elapsed: number; mistakes: Mistake[]; words: { en: string; tr: string }[]; recorded: boolean };

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
export const summaryKey = (id: string) => `lso_tutor_summary_${id}`;

/**
 * Tutor's screen of a live lesson (spec: 05 Видеоурок — экран преподавателя).
 * Left: student's video or the slide. Right: lesson plan, student card, chat · vocabulary · game.
 * Demo: the student's side is scripted. Real version: LiveKit room on our KZ servers.
 */
export function TutorRoom({
  lesson,
  t,
  lang,
  langLabel,
  afterHref,
  controls,
  demoAction,
}: {
  lesson: TutorLessonView;
  t: T;
  controls: Dictionary["app"]["room"]["controls"];
  demoAction: string;
  lang: Locale;
  langLabel: string;
  afterHref: string;
}) {
  const router = useRouter();
  const student = lesson.student?.name ?? t.student;
  const consent = true; // demo: the student agreed on the device-check screen

  const [elapsed, setElapsed] = useState(0);
  const [stage, setStage] = useState(0);
  const [stageStart, setStageStart] = useState(0);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(false);
  const [audioOnly, setAudioOnly] = useState(false);
  const [recording, setRecording] = useState(false);
  const [slide, setSlide] = useState(0);
  const [showSlide, setShowSlide] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [tab, setTab] = useState<"chat" | "vocab" | "game">("chat");
  const [chat, setChat] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [words, setWords] = useState<{ en: string; tr: string }[]>([]);
  const [wordEn, setWordEn] = useState("");
  const [wordTr, setWordTr] = useState("");
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [dialog, setDialog] = useState<"mistake" | "end" | null>(null);
  const [mType, setMType] = useState(0);
  const [mSaid, setMSaid] = useState("");
  const [mCorrect, setMCorrect] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const selfRef = useRef<HTMLVideoElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const msgId = useRef(0);
  const thanked = useRef(false);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };
  const studentSays = (text: string) => setChat((c) => [...c, { id: ++msgId.current, from: "student", text }]);

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Demo: the student talks now and then and writes in the chat.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => studentSays("Hello! Yes, I can hear you 🙂"), 4000));
    const talk = setInterval(() => {
      setSpeaking(true);
      timers.push(setTimeout(() => setSpeaking(false), 2600));
    }, 9000);
    return () => {
      clearInterval(talk);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Own camera (real, only when the tutor turns it on).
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
      .catch(() => setCam(false));
    return () => {
      cancelled = true;
      stream?.getTracks().forEach((tr) => tr.stop());
    };
  }, [showCam]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [chat.length, tab]);

  const st = lesson.stages[stage];
  const stageSec = elapsed - stageStart;
  const overtime = stageSec > STAGE_MIN[stage] * 60;
  const isLast = stage === STAGE_MIN.length - 1;
  const current = showSlide ? lesson.slides[slide] : undefined;

  function nextStage() {
    if (isLast) return;
    setStage((s) => s + 1);
    setStageStart(elapsed);
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const res = hideContacts(text);
    setChat((c) => [...c, { id: ++msgId.current, from: "me", text: res.text, hidden: res.hidden }]);
    setDraft("");
    if (!thanked.current) {
      thanked.current = true;
      setTimeout(() => studentSays("Thank you! 👍"), 2500);
    }
  }

  function addWord(en: string, tr: string) {
    if (!en.trim() || words.some((w) => w.en.toLowerCase() === en.trim().toLowerCase())) return;
    setWords((ws) => [...ws, { en: en.trim(), tr: tr.trim() }]);
    say(`+ ${en.trim()}`);
  }

  function saveMistake() {
    if (!mSaid.trim()) return;
    setMistakes((m) => [...m, { type: t.mistakeTypes[mType], said: mSaid.trim(), correct: mCorrect.trim() }]);
    setMSaid("");
    setMCorrect("");
    setDialog(null);
    say(t.saved);
  }

  function end() {
    const summary: TutorSummary = { elapsed, mistakes, words, recorded: recording };
    sessionStorage.setItem(summaryKey(lesson.id), JSON.stringify(summary));
    router.push(afterHref);
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#121118] text-white">
      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center gap-3 px-3 sm:px-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm font-bold">L</span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">{lesson.topic}</p>
          <p className="truncate text-xs text-white/50">
            {t.student}: {student}
            {lesson.student && ` · ${lesson.student.level}`}
          </p>
        </div>
        <span className="mx-auto text-sm font-medium tabular-nums">
          {fmtClock(elapsed)} <span className="text-white/40 max-sm:hidden">/ {lesson.durationMin}:00</span>
        </span>
        <div className="flex shrink-0 items-center gap-2">
          {recording && (
            <span className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-xs font-medium text-red-300">
              <i className="size-2 animate-pulse rounded-full bg-red-500" />
              <span className="hidden sm:inline">{t.recordOn}</span>
            </span>
          )}
          <WifiIcon className="hidden size-4 text-mint sm:block" />
          <Suspense fallback={null}>
            <LangSwitch lang={lang} label={langLabel} />
          </Suspense>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-2 sm:px-3 lg:flex-row lg:overflow-hidden">
        {/* Video / slide */}
        <main className="relative h-[42vh] shrink-0 overflow-hidden rounded-2xl bg-[#1C1B24] lg:h-auto lg:min-w-0 lg:flex-[3]">
          {current ? (
            <SlideView slide={current} caption={`${t.slides} ${slide + 1} / ${lesson.slides.length}`} />
          ) : (
            <TutorTile name={student} speaking={speaking} big note={t.studentVideo} />
          )}
          {current && (
            <div className="absolute top-3 right-3 h-24 w-36 overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10 sm:h-28 sm:w-44">
              <TutorTile name={student} speaking={speaking} />
            </div>
          )}
          <div className="absolute right-3 bottom-3 h-20 w-32 overflow-hidden rounded-xl bg-[#2A2935] shadow-lg ring-1 ring-white/10 sm:h-28 sm:w-44">
            <video ref={selfRef} autoPlay playsInline muted className={cn("size-full scale-x-[-1] object-cover", !showCam && "hidden")} />
            {!showCam && (
              <div className="grid size-full place-items-center">
                <span className="grid size-10 place-items-center rounded-full bg-[#2FA67A] font-semibold sm:size-12 sm:text-lg">
                  {lesson.tutor.name[0]}
                </span>
              </div>
            )}
            <span className="absolute bottom-1.5 left-2 flex items-center gap-1 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px]">
              {!mic && <MicOffIcon className="size-3 text-red-400" />}
              {t.you}
            </span>
          </div>

          {lesson.slides.length > 0 && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/60 p-1 text-sm backdrop-blur">
              <button
                aria-label="◀"
                disabled={slide === 0}
                onClick={() => (setSlide((s) => s - 1), setShowSlide(true))}
                className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30"
              >
                <ChevronLeftIcon className="size-4" />
              </button>
              <span className="px-1 text-xs tabular-nums">
                {slide + 1}/{lesson.slides.length}
              </span>
              <button
                aria-label="▶"
                disabled={slide === lesson.slides.length - 1}
                onClick={() => (setSlide((s) => s + 1), setShowSlide(true))}
                className="grid size-8 place-items-center rounded-full hover:bg-white/15 disabled:opacity-30"
              >
                <ChevronRightIcon className="size-4" />
              </button>
              <button
                onClick={() => setShowSlide((v) => !v)}
                className={cn(
                  "flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium",
                  showSlide ? "bg-white/15" : "bg-brand",
                )}
              >
                <PresentationIcon className="size-3.5" />
                {showSlide ? t.hideSlide : t.showSlide}
              </button>
            </div>
          )}
        </main>

        {/* Plan panel */}
        <aside className="flex shrink-0 flex-col overflow-hidden rounded-2xl bg-[#1C1B24] lg:w-[40%] lg:max-w-[540px] lg:min-w-[380px]">
          {/* Stage ribbon */}
          <div className="border-b border-white/10 p-3">
            <div className="flex gap-0.5">
              {STAGE_MIN.map((m, i) => (
                <span key={i} style={{ flex: m }} className="flex flex-col gap-1">
                  <span className={cn("h-1.5 rounded-full", i < stage ? "bg-white/40" : i === stage ? "bg-brand" : "bg-white/10")} />
                  <span className={cn("truncate text-[10px]", i === stage ? "text-white" : "text-white/40")}>
                    {t.stages[i]} {m}
                  </span>
                </span>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className={cn("text-xs tabular-nums", overtime ? "text-amber-300" : "text-white/60")}>
                {fill(t.stageTime, { time: fmtClock(stageSec), min: STAGE_MIN[stage] })}
              </span>
              <button
                onClick={() => setDialog("mistake")}
                className="ml-auto flex h-8 items-center gap-1.5 rounded-full bg-amber-400 px-3 text-xs font-semibold text-[#121118] hover:bg-amber-300"
              >
                <CheckIcon className="size-3.5" />
                {t.markMistake}
              </button>
              <button
                onClick={nextStage}
                disabled={isLast}
                className="flex h-8 items-center gap-1.5 rounded-full bg-brand px-3 text-xs font-semibold hover:bg-brand-dark disabled:opacity-40"
              >
                <SkipForwardIcon className="size-3.5" />
                {isLast ? t.lastStage : t.nextStage}
              </button>
            </div>
            {overtime && !isLast && (
              <p className="mt-2 flex items-start gap-1.5 rounded-lg bg-amber-400/10 px-2.5 py-1.5 text-xs text-amber-200">
                <AlertTriangleIcon className="mt-px size-3.5 shrink-0" />
                {fill(t.overtime, { stage: t.stages[stage], min: Math.floor(stageSec / 60) })}
              </p>
            )}
          </div>

          {/* Plan + student */}
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 text-sm lg:min-h-40">
            {st ? (
              <>
                <section>
                  <h3 className="text-xs font-semibold tracking-wide text-white/50 uppercase">{t.say}</h3>
                  <ul className="mt-1.5 grid gap-1.5">
                    {st.say.map((p) => (
                      <li key={p} className="rounded-lg border-l-2 border-brand bg-white/5 px-2.5 py-1.5">
                        {p}
                      </li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="text-xs font-semibold tracking-wide text-white/50 uppercase">{t.doing}</h3>
                  <p className="mt-1 text-white/80">{st.student}</p>
                </section>
                {st.keys.length > 0 && (
                  <section>
                    <h3 className="text-xs font-semibold tracking-wide text-white/50 uppercase">{t.keys}</h3>
                    <ul className="mt-1.5 grid gap-1 text-white/80">
                      {st.keys.map((k) => (
                        <li key={k} className="flex gap-2">
                          <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-mint" />
                          {k}
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </>
            ) : (
              <p className="text-white/50">{t.noPlan}</p>
            )}

            {lesson.student && (
              <section className="rounded-xl bg-white/5 p-3">
                <h3 className="font-semibold">
                  {t.card}: {lesson.student.name}{" "}
                  <span className="font-normal text-white/50">
                    · {t.level} {lesson.student.level}
                  </span>
                </h3>
                <p className="mt-1 text-white/70">
                  <span className="text-white/50">{t.goal}:</span> {lesson.student.goal}
                </p>
                <p className="mt-3 text-xs font-semibold text-white/50">{t.frequent}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {lesson.student.mistakes.map((m) => (
                    <span key={m} className="rounded-full bg-red-400/15 px-2.5 py-1 text-xs text-red-200">
                      {m}
                    </span>
                  ))}
                </div>
                <p className="mt-3 text-xs font-semibold text-white/50">{t.typical}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-white/70">
                  {lesson.student.typical.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </section>
            )}

            {mistakes.length > 0 && (
              <section>
                <h3 className="text-xs font-semibold tracking-wide text-white/50 uppercase">
                  {t.marked} · {mistakes.length}
                </h3>
                <ul className="mt-1.5 grid gap-1.5">
                  {mistakes.map((m, i) => (
                    <li key={i} className="rounded-lg bg-amber-400/10 px-2.5 py-1.5 text-xs">
                      <span className="mr-2 rounded bg-amber-400/20 px-1.5 py-0.5 text-amber-200">{m.type}</span>
                      <s className="text-white/60">{m.said}</s>
                      {m.correct && <b className="ml-1.5 font-medium text-mint">→ {m.correct}</b>}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Chat · vocabulary · game */}
          <div className="flex h-72 shrink-0 flex-col border-t border-white/10 lg:h-[42%] lg:min-h-44">
            <div className="flex gap-1 p-2">
              {(["chat", "vocab", "game"] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium",
                    tab === k ? "bg-white/10 text-white" : "text-white/50 hover:text-white",
                  )}
                >
                  {t.tabs[k]}
                  {k === "vocab" && words.length > 0 && <span className="ml-1.5 text-white/50">{words.length}</span>}
                </button>
              ))}
            </div>

            {tab === "chat" && (
              <>
                <div ref={listRef} className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-2">
                  {chat.map((m) => (
                    <div key={m.id} className={cn("max-w-[85%]", m.from === "me" ? "self-end" : "self-start")}>
                      {m.from === "student" && <p className="mb-0.5 text-[11px] text-white/50">{student}</p>}
                      <p
                        className={cn(
                          "rounded-2xl px-3 py-1.5 text-sm break-words",
                          m.from === "me" ? "rounded-br-md bg-brand" : "rounded-bl-md bg-white/10",
                        )}
                      >
                        {m.text}
                      </p>
                      {m.hidden && (
                        <p className="mt-1 flex gap-1 text-[11px] text-amber-300/90">
                          <ShieldAlertIcon className="size-3.5 shrink-0" />
                          {t.chatNote}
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
                    className="h-9 min-w-0 flex-1 rounded-xl bg-white/10 px-3 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-brand"
                  />
                  <button type="submit" aria-label="Send" className="grid size-9 place-items-center rounded-xl bg-brand hover:bg-brand-dark">
                    <SendIcon className="size-4" />
                  </button>
                </form>
              </>
            )}

            {tab === "vocab" && (
              <div className="flex flex-1 flex-col overflow-y-auto px-3 pb-3">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    addWord(wordEn, wordTr);
                    setWordEn("");
                    setWordTr("");
                  }}
                  className="flex gap-1.5"
                >
                  <input
                    value={wordEn}
                    onChange={(e) => setWordEn(e.target.value)}
                    placeholder={t.wordEn}
                    className="h-9 min-w-0 flex-1 rounded-lg bg-white/10 px-2.5 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-brand"
                  />
                  <input
                    value={wordTr}
                    onChange={(e) => setWordTr(e.target.value)}
                    placeholder={t.wordTr}
                    className="h-9 min-w-0 flex-1 rounded-lg bg-white/10 px-2.5 text-sm outline-none placeholder:text-white/40 focus:ring-2 focus:ring-brand"
                  />
                  <button type="submit" aria-label={t.add} className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand hover:bg-brand-dark">
                    <PlusIcon className="size-4" />
                  </button>
                </form>
                {lesson.vocab.some((v) => !words.some((w) => w.en === v.en)) && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {lesson.vocab
                      .filter((v) => !words.some((w) => w.en === v.en))
                      .map((v) => (
                        <button
                          key={v.en}
                          onClick={() => addWord(v.en, v.tr)}
                          className="flex items-center gap-1 rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/80 hover:bg-white/10"
                        >
                          <PlusIcon className="size-3" />
                          {v.en}
                        </button>
                      ))}
                  </div>
                )}
                <ul className="mt-3 grid gap-1.5">
                  {words.map((w) => (
                    <li key={w.en} className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5 text-sm">
                      <b className="font-medium">{w.en}</b>
                      <span className="text-white/60">{w.tr}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-2 text-center text-xs text-white/40">{words.length ? t.wordsNote : t.noWords}</p>
              </div>
            )}

            {tab === "game" && (
              <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3">
                <p className="text-xs text-white/50">{t.gameText}</p>
                {lesson.games.map((g) => (
                  <div key={g} className="flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5">
                    <Gamepad2Icon className="size-5 shrink-0 text-ai" />
                    <span className="min-w-0 flex-1 text-sm">{g}</span>
                    <button
                      onClick={() => say(fill(t.gameOn, { name: g }))}
                      className="rounded-full bg-brand px-3 py-1 text-xs font-semibold hover:bg-brand-dark"
                    >
                      {t.launch}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Controls */}
      <footer className="flex shrink-0 items-center justify-between gap-1 px-2 py-2.5 sm:justify-center sm:gap-2 sm:py-3">
        <Ctl label={controls.mic} off={!mic} onClick={() => setMic((m) => !m)}>
          {mic ? <MicIcon /> : <MicOffIcon />}
        </Ctl>
        <Ctl label={controls.cam} off={!showCam} onClick={() => (audioOnly ? (setAudioOnly(false), setCam(true)) : setCam((c) => !c))}>
          {showCam ? <VideoIcon /> : <VideoOffIcon />}
        </Ctl>
        <Ctl label={controls.screen} className="max-md:hidden" onClick={() => say(demoAction)}>
          <MonitorUpIcon />
        </Ctl>
        <Ctl label={controls.audio} active={audioOnly} onClick={() => setAudioOnly((a) => !a)}>
          <HeadphonesIcon />
        </Ctl>
        <span className="mx-1 h-8 w-px shrink-0 bg-white/10 max-sm:hidden" />
        <Ctl
          label={t.record}
          active={recording}
          onClick={() => (consent ? (setRecording((r) => !r), say(recording ? t.saved : t.recordConsent)) : say(t.recordNoConsent))}
        >
          {recording ? <SquareIcon /> : <CircleDotIcon />}
        </Ctl>
        <button
          onClick={() => setDialog("end")}
          className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-red-500 px-3.5 text-sm font-medium hover:bg-red-600 sm:ml-3 sm:px-5"
        >
          <SquareIcon className="size-4 fill-current" />
          <span className="max-sm:sr-only">{t.end}</span>
        </button>
      </footer>

      {dialog && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => setDialog(null)}>
          <div className="w-full max-w-md rounded-3xl bg-background p-6 text-foreground shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {dialog === "mistake" ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  saveMistake();
                }}
              >
                <h2 className="text-lg font-semibold">{t.mistakeTitle}</h2>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {t.mistakeTypes.map((m, i) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setMType(i)}
                      aria-pressed={mType === i}
                      className={cn(
                        "rounded-full border px-3 py-1 text-sm",
                        mType === i ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <label className="mt-4 grid gap-1 text-sm">
                  <span className="text-muted-foreground">{t.said}</span>
                  <input
                    autoFocus
                    value={mSaid}
                    onChange={(e) => setMSaid(e.target.value)}
                    placeholder="I busy today"
                    className="h-10 rounded-xl border px-3 outline-none focus:ring-2 focus:ring-brand/40"
                  />
                </label>
                <label className="mt-3 grid gap-1 text-sm">
                  <span className="text-muted-foreground">{t.correct}</span>
                  <input
                    value={mCorrect}
                    onChange={(e) => setMCorrect(e.target.value)}
                    placeholder="I am busy today"
                    className="h-10 rounded-xl border px-3 outline-none focus:ring-2 focus:ring-brand/40"
                  />
                </label>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setDialog(null)} className="h-11 rounded-full border font-medium hover:bg-muted">
                    {t.cancel}
                  </button>
                  <button type="submit" disabled={!mSaid.trim()} className="h-11 rounded-full bg-brand font-medium text-white hover:bg-brand-dark disabled:opacity-40">
                    {t.save}
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h2 className="text-lg font-semibold">{t.endTitle}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{t.endText}</p>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button onClick={() => setDialog(null)} className="h-11 rounded-full border font-medium hover:bg-muted">
                    {t.stay}
                  </button>
                  <button onClick={end} className="h-11 rounded-full bg-red-500 font-medium text-white hover:bg-red-600">
                    {t.endCta}
                  </button>
                </div>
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
