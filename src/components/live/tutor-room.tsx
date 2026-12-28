"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangleIcon,
  BookOpenIcon,
  CheckIcon,
  CircleDotIcon,
  Gamepad2Icon,
  HeadphonesIcon,
  MicIcon,
  MicOffIcon,
  MonitorUpIcon,
  PlusIcon,
  PresentationIcon,
  ScanFaceIcon,
  PenLineIcon,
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
import { Ctl, RoomClosed, TutorTile, VideoTrackView } from "./live-room";
import { DeckArrows, PlanBoard, buildDeck, type DeckCard } from "./plan-board";
import { useLessonCall } from "./use-lesson-call";
import { Whiteboard, applyBoardOp, boardSyncOps, type BoardItem, type BoardOp } from "./whiteboard";
import { LessonGame } from "./lesson-game";
import { LessonPicker } from "./lesson-picker";
import { GAMES, canPlay, isChoice, isCorrect, makeRound, phrasesFrom, roundKey, type Answer, type GameKind, type Round } from "@/lib/lesson-games";
import { RecordingControl, useRecordingConsent, type Consent } from "./recording";
import { api, ApiError, type Booking, type LessonPlan } from "@/lib/api/client";
import { MISTAKE_TAGS, type LessonNote, type LessonNoteInput } from "@/lib/lesson-notes";

type T = Dictionary["app"]["tutorRoom"];
type Msg = { id: number; from: "student" | "me"; text: string; hidden?: boolean };
export type Mistake = { type: string; said: string; correct: string };
export type TutorSummary = { elapsed: number; mistakes: Mistake[]; words: { en: string; tr: string }[]; recorded: boolean };

const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));
export const summaryKey = (id: string) => `lso_tutor_summary_${id}`;

/**
 * Tutor's screen of a live lesson (spec: 05 Видеоурок — экран преподавателя).
 * Left: the lesson on the board (or the student's video). Right: lesson plan, student card, chat · vocabulary · game.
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
  live,
  onLesson,
}: {
  lesson: TutorLessonView;
  t: T;
  controls: Dictionary["app"]["room"]["controls"];
  demoAction: string;
  lang: Locale;
  langLabel: string;
  afterHref: string;
  /** A real lesson: connect to its video room (the scripted student is off). */
  live?: { bookingId: string; recording: Consent };
  /** Real lesson: the tutor picked another lesson inside the call (already saved on the booking). */
  onLesson?: (booking: Booking, plan: LessonPlan) => void;
}) {
  const router = useRouter();
  const student = lesson.student?.name ?? t.student;
  const consent = !live; // demo: the student agreed on the device-check screen
  // Real lesson: both answers from the API; the server records only while both say yes.
  const rec = useRecordingConsent(live?.bookingId ?? null, live?.recording ?? null, lang);

  const [elapsed, setElapsed] = useState(0);
  const [stage, setStage] = useState(0);
  const [stageStart, setStageStart] = useState(0);
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(Boolean(live));
  const [audioOnly, setAudioOnly] = useState(false);
  const [recording, setRecording] = useState(false);
  // The lesson on the board: `at` = the current card; the tutor may show the student's video big instead.
  const [pos, setPos] = useState<{ deck: string; at: number } | null>(null);
  const [bigVideo, setBigVideo] = useState(false);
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
  const [picking, setPicking] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  // Whiteboard: shown on both screens while open; each board is saved to the lesson notes («Конспект»).
  const [boardOpen, setBoardOpen] = useState(false);
  const [boardNo, setBoardNo] = useState(0);
  const [board, setBoard] = useState<BoardItem[]>([]);
  const boardSaved = useRef(new Set<number>());

  const selfRef = useRef<HTMLVideoElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const msgId = useRef(0);
  const thanked = useRef(false);

  const say = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };
  /** Real lesson, the record button: my "yes" ↔ "no" (recording runs only while the student also says yes). */
  async function toggleMyConsent() {
    const granted = rec.consent?.mine !== true;
    const r = await rec.save(granted);
    if (!r) return;
    call.send({ type: "consent", granted });
    say(!granted ? (lang === "kk" ? "Жазба тоқтатылды" : "Запись остановлена") : r.allowed ? t.recordConsent : lang === "kk" ? `${student} келісімін күтеміз` : `Ждём согласия: ${student}`);
  }
  const studentSays = (text: string) => setChat((c) => [...c, { id: ++msgId.current, from: "student", text }]);

  // Real lesson: video room; the student's chat and game answers come back here.
  const [game, setGame] = useState<{ round: Round; answer: Answer | null } | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const recent = useRef<string[]>([]);
  const demoAnswer = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** The student answered (once per round): show it and count it. */
  // Kept in step with `game` wherever it changes (answers arrive from a callback).
  const gameRef = useRef<typeof game>(null);
  function gotAnswer(answer: Answer) {
    const g = gameRef.current;
    if (!g || g.answer !== null) return;
    const next = { ...g, answer };
    gameRef.current = next;
    setGame(next);
    const ok = isCorrect(g.round, answer);
    setScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
    void note({ kind: "game", game: g.round.kind, prompt: roundKey(g.round).slice(0, 300), correct: ok });
  }
  // Real lesson: everything the tutor marks is saved with its moment → the student's «Конспект урока».
  const wordNotes = useRef(new Map<string, string>());
  async function note(body: LessonNoteInput): Promise<LessonNote | null> {
    if (!live) return null;
    try {
      return await api<LessonNote>(`/bookings/${live.bookingId}/notes`, { body });
    } catch {
      say(lang === "kk" ? "Конспектіге сақталмады — интернетті тексеріңіз" : "Не сохранилось в конспект — проверьте интернет");
      return null;
    }
  }
  const call = useLessonCall(live?.bookingId ?? null, { mic: true, cam: true }, (m) => {
    if (m.type === "chat") studentSays(m.text);
    else if (m.type === "consent") rec.setTheirs(m.granted);
    else if (m.type === "game:answer") gotAnswer(m.answer);
  });
  const studentSpeaking = live ? call.otherSpeaking : speaking;
  const studentTrack = live ? call.otherVideo : null;
  const waiting = !live
    ? t.studentVideo
    : !call.other
      ? lang === "kk" ? `${student} күтілуде…` : `Ждём: ${student}…`
      : lang === "kk" ? `${student} · камера өшірулі` : `${student} · камера выключена`;

  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);

  // Demo: the student talks now and then and writes in the chat.
  useEffect(() => {
    if (live) return;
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
  }, [live]);

  // Own camera (real, only when the tutor turns it on).
  const showCam = cam && !audioOnly;
  useEffect(() => {
    if (!showCam || live) return;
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
  }, [showCam, live]);

  // Real lesson: camera, microphone and own picture go through the video room.
  useEffect(() => {
    if (!live || call.status !== "connected") return;
    call.setCam(showCam).then((ok) => !ok && showCam && setCam(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCam, call.status]);
  useEffect(() => {
    if (live && call.status === "connected") call.setMic(mic);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mic, call.status]);
  useEffect(() => {
    const el = selfRef.current;
    if (!live || !el || !call.localVideo) return;
    call.localVideo.attach(el);
    return () => void call.localVideo?.detach(el);
  }, [live, call.localVideo]);

  // The plan's cards; rebuilt only when the plan itself changes (the lesson object is new on every render).
  const deckKey = JSON.stringify([lesson.topic, lesson.goal, lesson.slides, lesson.grammar, lesson.exercises, lesson.vocab, lesson.checklist, lesson.homework, lesson.stages.length]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const deck = useMemo(() => buildDeck(lesson), [deckKey]);
  const hasDeck = deck.cards.length > 0;
  // Another plan: its board starts at the current stage's first card.
  const at = pos?.deck === deckKey ? pos.at : Math.max(0, deck.slots.findIndex((x) => x.stage === stage));
  const setAt = (i: number) => setPos({ deck: deckKey, at: i });
  const card: DeckCard | undefined = deck.cards[at];
  const showDeck = hasDeck && !bigVideo;
  // Real lesson: the student gets the board's layout, then each card when the tutor first reaches it.
  const sentCards = useRef(new Set<string>());
  const sentDeck = useRef<typeof deck | null>(null);
  const sendDeck = () => {
    call.send({ type: "deck", slots: deck.slots });
    deck.cards.filter((c) => sentCards.current.has(c.id)).forEach((c) => call.send({ type: "deck:card", card: c }));
    call.send({ type: "deck:at", id: card?.id ?? null });
  };
  useEffect(() => {
    if (!live || !card) return;
    if (sentDeck.current !== deck) {
      sentDeck.current = deck;
      sentCards.current = new Set();
      call.send({ type: "deck", slots: deck.slots });
    }
    if (!sentCards.current.has(card.id)) {
      sentCards.current.add(card.id);
      call.send({ type: "deck:card", card });
    }
    call.send({ type: "deck:at", id: card.id });
    if (card.kind === "slide") void note({ kind: "slide", index: Number(card.id.slice(6)), title: card.title.slice(0, 120) || card.id });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [card?.id, deck]);
  /** Go to a card; its stage becomes the current stage (the stage timer starts again). */
  function goTo(i: number) {
    const slot = deck.slots[i];
    if (!slot) return;
    setAt(i);
    setBigVideo(false);
    if (slot.stage !== stage) {
      setStage(slot.stage);
      setStageStart(elapsed);
    }
  }
  function goStage(s: number) {
    const i = deck.slots.findIndex((x) => x.stage === s);
    if (i >= 0) return goTo(i);
    setStage(s);
    setStageStart(elapsed);
  }
  /** Another lesson: its board starts at the current stage; stage, timer, words, chat and drawing board stay. */
  function lessonPicked(booking: Booking, plan: LessonPlan) {
    setPicking(false);
    onLesson?.(booking, plan);
    call.send({ type: "topic", topic: plan.title });
    say(lang === "kk" ? "Сабақ таңдалды" : "Урок выбран");
  }
  useEffect(() => {
    if (!live) return;
    call.send({ type: "stage", index: stage });
    if (stage > 0) void note({ kind: "stage", index: stage });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);
  // Real lesson: after a page refresh, the words and mistakes already marked come back from the API.
  useEffect(() => {
    if (!live) return;
    let off = false;
    api<{ items: LessonNote[] }>(`/bookings/${live.bookingId}/notes`)
      .then((r) => {
        if (off) return;
        // The last board drawn comes back (closed): the tutor opens it again with «Доска».
        const boards = r.items.flatMap((n) => (n.kind === "board" ? [n] : []));
        boards.forEach((b) => boardSaved.current.add(b.board));
        const last = boards.sort((a, b) => a.board - b.board).at(-1);
        if (last) {
          setBoardNo(last.board);
          setBoard(last.items);
        }
        const ws = r.items.flatMap((n) => (n.kind === "word" ? [n] : []));
        ws.forEach((w) => wordNotes.current.set(w.en.toLowerCase(), w.id));
        setWords((cur) => [...ws.map((w) => ({ en: w.en, tr: w.tr })), ...cur.filter((c) => !wordNotes.current.has(c.en.toLowerCase()))]);
        setMistakes((cur) => [
          ...r.items.flatMap((n) => (n.kind === "mistake" ? [{ type: t.mistakeTypes[Math.max(0, MISTAKE_TAGS.indexOf(n.tag as (typeof MISTAKE_TAGS)[number]))] ?? n.tag, said: n.wrong, correct: n.right }] : [])),
          ...cur,
        ]);
      })
      .catch(() => undefined);
    return () => {
      off = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live?.bookingId]);
  useEffect(() => {
    if (live) call.send({ type: "vocab", words });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words]);
  // When the student (re)joins, send the whole picture again.
  const otherId = call.other?.identity;
  useEffect(() => {
    if (!live || !otherId) return;
    const id = setTimeout(() => {
      call.send({ type: "stage", index: stage });
      call.send({ type: "topic", topic: lesson.topic });
      sendDeck();
      call.send({ type: "vocab", words });
      if (game && game.answer === null) call.send({ type: "game:start", round: game.round });
      call.send({ type: "board", open: boardOpen, n: boardNo });
      boardSyncOps(board).forEach((op) => call.send({ type: "board:op", op }));
    }, 600);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otherId]);

  /** Save this board to the lesson notes now (empty boards only if they were saved before). */
  async function saveBoard(n = boardNo, items = board) {
    if (!live || (!items.length && !boardSaved.current.has(n))) return;
    boardSaved.current.add(n);
    await note({ kind: "board", board: n, items });
  }
  // Autosave a moment after the last change.
  useEffect(() => {
    if (!live) return;
    const id = setTimeout(() => void saveBoard(), 2500);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, boardNo]);
  function boardOp(op: BoardOp) {
    setBoard((b) => applyBoardOp(b, op));
    if (live) call.send({ type: "board:op", op });
  }
  function showBoard(open: boolean) {
    setBoardOpen(open);
    if (live) call.send({ type: "board", open, n: boardNo });
    if (!open) void saveBoard();
  }
  // B opens and closes the board (not while typing).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const arrow = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!arrow && e.key.toLowerCase() !== "b" && e.key.toLowerCase() !== "и") return;
      if (picking || e.metaKey || e.ctrlKey || e.altKey || (e.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return;
      if (arrow && !showDeck) return;
      e.preventDefault();
      if (arrow) return goTo(at + arrow);
      showBoard(!boardOpen);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [boardOpen, boardNo, board, picking, showDeck, at, deck, stage, elapsed]);
  function newBoard() {
    if (!board.length) return;
    void saveBoard();
    const n = Math.min(19, boardNo + 1);
    setBoardNo(n);
    setBoard([]);
    if (live) {
      call.send({ type: "board", open: true, n });
      call.send({ type: "board:op", op: { op: "set", items: [] } });
    }
  }

  // Games use this lesson's words (added during the lesson, else the plan's) and the tutor's English lines.
  const gameWords = words.length >= 2 ? words : lesson.vocab;
  const gamePhrases = phrasesFrom([...lesson.stages.flatMap((s) => s.say), ...lesson.slides.flatMap((s) => [s.title, ...s.lines])]);
  function launchGame(kind: GameKind) {
    const round = makeRound(kind, gameWords, gamePhrases, Math.random, recent.current);
    if (!round) return say(lang === "kk" ? "Бұл ойынға сабақта материал жеткіліксіз" : "Для этой игры в уроке мало материала");
    recent.current = [roundKey(round), ...recent.current].slice(0, 6);
    if (demoAnswer.current) clearTimeout(demoAnswer.current);
    gameRef.current = { round, answer: null };
    setGame(gameRef.current);
    if (live) return call.send({ type: "game:start", round });
    // Demo: the pretend student answers after a moment, right most of the time.
    demoAnswer.current = setTimeout(() => gotAnswer(demoReply(round, Math.random() < 0.7)), round.kind === "pairs" || round.kind === "sentence" ? 4000 : 2500);
  }
  function stopGame() {
    if (demoAnswer.current) clearTimeout(demoAnswer.current);
    gameRef.current = null;
    setGame(null);
    if (live) call.send({ type: "game:stop" });
  }
  async function toggleScreen() {
    if (!live) return say(demoAction);
    const on = !call.localScreen;
    const ok = await call.setScreen(on);
    if (on) say(ok ? (lang === "kk" ? "Экран оқушыға көрсетілуде" : "Экран показан ученику") : lang === "kk" ? "Экранды көрсету мүмкін болмады" : "Не удалось показать экран");
  }

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [chat.length, tab]);

  const st = lesson.stages[stage];
  const stageSec = elapsed - stageStart;
  const overtime = stageSec > STAGE_MIN[stage] * 60;
  const isLast = stage === STAGE_MIN.length - 1;

  function nextStage() {
    if (!isLast) goStage(stage + 1);
  }

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const res = hideContacts(text);
    setChat((c) => [...c, { id: ++msgId.current, from: "me", text: res.text, hidden: res.hidden }]);
    setDraft("");
    if (live) return call.send({ type: "chat", text: res.text });
    if (!thanked.current) {
      thanked.current = true;
      setTimeout(() => studentSays("Thank you! 👍"), 2500);
    }
  }

  function addWord(en: string, tr: string) {
    if (!en.trim() || words.some((w) => w.en.toLowerCase() === en.trim().toLowerCase())) return;
    // Real lesson: the student's word list needs a translation.
    if (live && !tr.trim()) return say(lang === "kk" ? "Аудармасын жазыңыз" : "Впишите перевод");
    setWords((ws) => [...ws, { en: en.trim(), tr: tr.trim() }]);
    say(`+ ${en.trim()}`);
    void note({ kind: "word", en: en.trim().slice(0, 60), tr: tr.trim().slice(0, 80) }).then((n) => n && wordNotes.current.set(en.trim().toLowerCase(), n.id));
  }
  /** Real lesson: take a word back (added by mistake) — also from the student's words. */
  function removeWord(en: string) {
    const id = wordNotes.current.get(en.toLowerCase());
    setWords((ws) => ws.filter((w) => w.en !== en));
    if (!live || !id) return;
    wordNotes.current.delete(en.toLowerCase());
    void api(`/bookings/${live.bookingId}/notes/${id}`, { method: "DELETE" }).catch(() => undefined);
  }

  function saveMistake() {
    if (!mSaid.trim()) return;
    if (live && !mCorrect.trim()) return;
    void note({ kind: "mistake", wrong: mSaid.trim().slice(0, 300), right: mCorrect.trim().slice(0, 300), tag: MISTAKE_TAGS[mType] ?? "other" });
    setMistakes((m) => [...m, { type: t.mistakeTypes[mType], said: mSaid.trim(), correct: mCorrect.trim() }]);
    setMSaid("");
    setMCorrect("");
    setDialog(null);
    say(t.saved);
  }

  async function end() {
    const summary: TutorSummary = { elapsed, mistakes, words, recorded: live ? Boolean(rec.consent?.allowed) : recording };
    sessionStorage.setItem(summaryKey(lesson.id), JSON.stringify(summary));
    if (live) {
      await saveBoard();
      // The API decides the outcome and closes the room; the student's screen goes to the rating.
      try {
        call.send({ type: "end" });
        await api(`/bookings/${live.bookingId}/finish`, { body: {} });
      } catch (err) {
        if (err instanceof ApiError && err.code === "too_early_to_finish") {
          const at = new Date(String(err.params.waitUntil ?? "")).toLocaleTimeString(lang === "kk" ? "kk-KZ" : "ru-RU", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Almaty" });
          setDialog(null);
          return say(fill(t.tooEarlyToEnd, { time: at }));
        }
        // Already ended (e.g. the other tab) → just go on to the summary.
        if (!(err instanceof ApiError && err.code === "lesson_finished")) {
          setDialog(null);
          return say(t.endFailed);
        }
      }
    }
    await call.leave();
    router.push(afterHref);
  }

  if (live && call.status === "error") return <RoomClosed error={call.error} params={call.errorParams} lang={lang} backHref={afterHref} />;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#121118] text-white">
      {/* Top bar */}
      <header className="flex h-14 shrink-0 items-center gap-3 px-3 sm:px-4">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand text-sm font-bold">L</span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm font-semibold">{lesson.topic}</p>
          <p className="truncate text-xs text-white/50">
            {t.student}: {student}
            {lesson.student?.level && ` · ${lesson.student.level}`}
          </p>
        </div>
        <span className="mx-auto text-sm font-medium tabular-nums">
          {fmtClock(elapsed)} <span className="text-white/40 max-sm:hidden">/ {lesson.durationMin}:00</span>
        </span>
        <div className="flex shrink-0 items-center gap-2">
          {live ? (
            <RecordingControl lang={lang} other={student} isRecording={call.recording} rec={rec} onChanged={(granted) => call.send({ type: "consent", granted })} />
          ) : (
            recording && (
              <span className="flex items-center gap-1.5 rounded-full bg-red-500/15 px-2.5 py-1 text-xs font-medium text-red-300">
                <i className="size-2 animate-pulse rounded-full bg-red-500" />
                <span className="hidden sm:inline">{t.recordOn}</span>
              </span>
            )
          )}
          <WifiIcon className={cn("hidden size-4 sm:block", live && call.status !== "connected" ? "animate-pulse text-amber-300" : "text-mint")} />
          <Suspense fallback={null}>
            <LangSwitch lang={lang} label={langLabel} />
          </Suspense>
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-2 sm:px-3 lg:flex-row lg:overflow-hidden">
        {/* Video / slide */}
        <main className="relative h-[42vh] shrink-0 overflow-hidden rounded-2xl bg-[#1C1B24] lg:h-auto lg:min-w-0 lg:flex-[3]">
          {live && call.otherScreen ? (
            <VideoTrackView track={call.otherScreen} contain className="size-full bg-black" />
          ) : boardOpen ? (
            <>
              {/* The AI teacher's dotted canvas fills the stage; the board sits on it as a frame. */}
              <div className="absolute inset-0 bg-board-canvas" />
              <div className="absolute inset-x-2 top-[5.25rem] bottom-2 xl:top-2 xl:right-[12.25rem]">
              <Whiteboard
                items={board}
                onOp={boardOp}
                onLive={(item) => live && call.send({ type: "board:live", item })}
                onNew={newBoard}
                onClose={() => showBoard(false)}
                boardNo={boardNo}
                lang={lang}
              />
            </div>
            </>
          ) : showDeck ? (
            <PlanBoard
              slots={deck.slots}
              cards={deck.cards}
              current={card?.id ?? null}
              stageNames={t.stages}
              lang={lang}
              role="tutor"
              onPick={(id) => goTo(deck.slots.findIndex((x) => x.id === id))}
              dock={
                <>
                  <button type="button" onClick={() => showBoard(true)} className="pb-btn">
                    <PenLineIcon className="size-4" />
                    {lang === "kk" ? "Тақта" : "Доска"}
                    <kbd className="hidden rounded bg-black/10 px-1 text-[10px] font-medium sm:inline">B</kbd>
                  </button>
                  <DeckArrows at={at} total={deck.cards.length} onGo={goTo} lang={lang} />
                  <button type="button" onClick={() => setBigVideo(true)} className="pb-btn">
                    <ScanFaceIcon className="size-4" />
                    {lang === "kk" ? "Видеоны үлкейту" : "Видео крупно"}
                  </button>
                </>
              }
            />
          ) : (
            <TutorTile name={student} speaking={studentSpeaking} big note={waiting} track={studentTrack} />
          )}
          {(showDeck || boardOpen || (live && call.otherScreen)) && (
            <div className={cn("overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10", boardOpen ? "absolute top-2 right-2 h-[4.5rem] w-28 overflow-hidden rounded-xl shadow-lg ring-1 ring-white/10 xl:top-3 xl:right-3 xl:h-28 xl:w-44" : "absolute top-3 right-3 h-24 w-36 sm:h-28 sm:w-44")}>
              <TutorTile name={student} speaking={studentSpeaking} track={studentTrack} />
            </div>
          )}
          {game && (
            <>
              <LessonGame
                round={game.round}
                answer={game.answer}
                lang={lang}
                readOnly
                score={score}
                footer={
                  <>
                    <button onClick={() => launchGame(game.round.kind)} className="rounded-xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark">
                      {game.answer === null ? (lang === "kk" ? "Басқа раунд" : "Другой раунд") : lang === "kk" ? "Келесі раунд" : "Следующий раунд"}
                    </button>
                    <button onClick={stopGame} className="rounded-xl bg-[#f4f3f7] px-4 py-2 text-sm font-semibold hover:bg-[#ebe9f0]">
                      {lang === "kk" ? "Ойынды жабу" : "Закрыть игру"}
                    </button>
                  </>
                }
              />
            </>
          )}
          <div className={cn("overflow-hidden rounded-xl bg-[#2A2935] shadow-lg ring-1 ring-white/10", boardOpen ? "absolute top-2 right-[8rem] h-[4.5rem] w-28 xl:top-auto xl:right-3 xl:bottom-3 xl:h-28 xl:w-44" : "absolute right-3 bottom-3 h-20 w-32 sm:h-28 sm:w-44")}>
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

          {!boardOpen && !showDeck && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-black/60 p-1 text-sm backdrop-blur">
              <button
                onClick={() => showBoard(true)}
                className="flex h-8 items-center gap-1.5 rounded-full bg-white px-3 text-xs font-semibold text-[#121118] hover:bg-white/90"
              >
                <PenLineIcon className="size-3.5" />
                {lang === "kk" ? "Тақта" : "Доска"}
                <kbd className="hidden rounded bg-black/10 px-1 text-[10px] font-medium sm:inline">B</kbd>
              </button>
              {hasDeck && (
                <button
                  onClick={() => setBigVideo(false)}
                  className="flex h-8 items-center gap-1.5 rounded-full bg-brand px-3 text-xs font-medium"
                >
                  <PresentationIcon className="size-3.5" />
                  {lang === "kk" ? "Тақтадағы сабақ" : "Урок на доске"}
                </button>
              )}
            </div>
          )}
        </main>

        {/* Plan panel */}
        <aside className="flex shrink-0 flex-col overflow-hidden rounded-2xl bg-[#1C1B24] lg:w-[40%] lg:max-w-[540px] lg:min-w-[380px]">
          {/* Stage ribbon */}
          <div className="border-b border-white/10 p-3">
            <div className="flex gap-0.5">
              {STAGE_MIN.map((m, i) => (
                <button
                  key={i}
                  type="button"
                  style={{ flex: m }}
                  onClick={() => goStage(i)}
                  aria-current={i === stage ? "step" : undefined}
                  title={lang === "kk" ? "Осы кезеңге өту" : "Перейти к этому этапу"}
                  className="group flex min-w-0 flex-col gap-1 rounded py-1 text-left"
                >
                  <span className={cn("h-1.5 rounded-full transition group-hover:h-2", i < stage ? "bg-white/40" : i === stage ? "bg-brand" : "bg-white/10 group-hover:bg-white/25")} />
                  <span className={cn("truncate text-[10px] group-hover:text-white", i === stage ? "text-white" : "text-white/40")}>
                    {t.stages[i]} {m}
                  </span>
                </button>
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
            {live && onLesson && (
              <div className="flex items-center gap-2 rounded-xl bg-white/5 p-2 pl-3">
                <BookOpenIcon className="size-4 shrink-0 text-white/50" />
                <p className="line-clamp-2 min-w-0 flex-1 text-white/80">{lesson.plan ? lesson.topic : t.noPlan}</p>
                <button
                  onClick={() => setPicking(true)}
                  className={cn("h-9 shrink-0 rounded-full px-3 text-xs font-semibold", lesson.plan ? "bg-white/10 hover:bg-white/20" : "bg-brand hover:bg-brand-dark")}
                >
                  {lesson.plan ? (lang === "kk" ? "Сабақты ауыстыру" : "Сменить урок") : lang === "kk" ? "Сабақты таңдау" : "Выбрать урок"}
                </button>
              </div>
            )}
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
                {stage === 1 && lesson.grammar && (
                  <section className="rounded-xl bg-ai/15 p-3">
                    <h3 className="text-xs font-semibold tracking-wide text-white/50 uppercase">{lesson.grammar.title}</h3>
                    {lesson.grammar.explain?.[lang] && <p className="mt-1 text-white/80">{lesson.grammar.explain[lang]}</p>}
                    {(lesson.grammar.examples ?? []).length > 0 && (
                      <ul lang="en" className="mt-1.5 grid gap-1 text-white/80">
                        {lesson.grammar.examples!.map((x) => (
                          <li key={x}>• {x}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                )}
                {stage === 2 && lesson.exercises.length > 0 && (
                  <section className="rounded-xl bg-ai/15 p-3">
                    {lesson.exercises.map((ex, i) => (
                      <div key={i} className="mt-1 first:mt-0">
                        <p className="font-medium text-white/90">{ex.instruction}</p>
                        <ul lang="en" className="mt-1 grid gap-0.5 text-white/70">
                          {(ex.items ?? []).map((it, j) => (
                            <li key={j}>
                              {it.prompt}
                              {it.answer && <span className="text-mint"> → {it.answer}</span>}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </section>
                )}
              </>
            ) : (
              !(live && onLesson) && <p className="text-white/50">{t.noPlan}</p>
            )}

            {lesson.student && (
              <section className="rounded-xl bg-white/5 p-3">
                <h3 className="font-semibold">
                  {t.card}: {lesson.student.name}{" "}
                  {lesson.student.level && (
                    <span className="font-normal text-white/50">
                      · {t.level} {lesson.student.level}
                    </span>
                  )}
                </h3>
                {lesson.student.goal && (
                  <p className="mt-1 text-white/70">
                    <span className="text-white/50">{t.goal}:</span> {lesson.student.goal}
                  </p>
                )}
                {lesson.student.mistakes.length > 0 && (
                  <>
                    <p className="mt-3 text-xs font-semibold text-white/50">{t.frequent}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {lesson.student.mistakes.map((m) => (
                        <span key={m} className="rounded-full bg-red-400/15 px-2.5 py-1 text-xs text-red-200">
                          {m}
                        </span>
                      ))}
                    </div>
                  </>
                )}
                {lesson.student.typical.length > 0 && (
                  <>
                    <p className="mt-3 text-xs font-semibold text-white/50">{t.typical}</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-white/70">
                      {lesson.student.typical.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </>
                )}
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
                    <li key={w.en} className="flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-sm">
                      <b className="font-medium">{w.en}</b>
                      <span className="ml-auto text-white/60">{w.tr}</span>
                      {live && (
                        <button onClick={() => removeWord(w.en)} aria-label={lang === "kk" ? "Өшіру" : "Убрать"} className="-mr-1 rounded px-1 text-white/40 hover:bg-white/10 hover:text-white">
                          ×
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-2 text-center text-xs text-white/40">{words.length ? t.wordsNote : t.noWords}</p>
              </div>
            )}

            {tab === "game" && (
              <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3">
                <p className="text-xs text-white/50">{t.gameText}</p>
                {score.total > 0 && (
                  <p className="text-xs text-white/70">
                    {lang === "kk" ? "Ойындардағы есеп" : "Счёт в играх"}: <b className="tabular-nums">{score.right} / {score.total}</b>
                  </p>
                )}
                {GAMES.map((g) => {
                  const ok = canPlay(g.kind, gameWords, gamePhrases);
                  return (
                    <div key={g.kind} className={cn("flex items-center gap-3 rounded-xl bg-white/5 px-3 py-2.5", !ok && "opacity-50")}>
                      <Gamepad2Icon className="size-5 shrink-0 text-ai" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm">{g.name[lang]}</span>
                        <span className="block text-xs text-white/50">
                          {ok ? g.about[lang] : g.kind === "sentence" ? (lang === "kk" ? "Жоспарда ағылшынша сөйлемдер жоқ" : "В плане нет английских фраз") : lang === "kk" ? "Алдымен сөздер қосыңыз" : "Сначала добавьте слова"}
                        </span>
                      </span>
                      <button
                        disabled={!ok}
                        onClick={() => launchGame(g.kind)}
                        className="rounded-full bg-brand px-3 py-1 text-xs font-semibold enabled:hover:bg-brand-dark disabled:opacity-60"
                      >
                        {t.launch}
                      </button>
                    </div>
                  );
                })}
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
        <Ctl label={controls.screen} className="max-md:hidden" active={Boolean(call.localScreen)} onClick={toggleScreen}>
          <MonitorUpIcon />
        </Ctl>
        <Ctl label={controls.audio} active={audioOnly} onClick={() => setAudioOnly((a) => !a)}>
          <HeadphonesIcon />
        </Ctl>
        <span className="mx-1 h-8 w-px shrink-0 bg-white/10 max-sm:hidden" />
        <Ctl
          label={t.record}
          active={live ? call.recording : recording}
          onClick={live ? toggleMyConsent : () => (consent ? (setRecording((r) => !r), say(recording ? t.saved : t.recordConsent)) : say(t.recordNoConsent))}
        >
          {(live ? call.recording : recording) ? <SquareIcon /> : <CircleDotIcon />}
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
                  <button type="submit" disabled={!mSaid.trim() || (Boolean(live) && !mCorrect.trim())} className="h-11 rounded-full bg-brand font-medium text-white hover:bg-brand-dark disabled:opacity-40">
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
                  <button onClick={() => void end()} className="h-11 rounded-full bg-red-500 font-medium text-white hover:bg-red-600">
                    {t.endCta}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {picking && live && (
        <LessonPicker bookingId={live.bookingId} currentId={lesson.plan?.id ?? null} lang={lang} onPicked={lessonPicked} onClose={() => setPicking(false)} />
      )}

      {toast && (
        <div className="fixed bottom-24 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-full bg-white px-4 py-2 text-center text-sm text-[#121118] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

/** Demo lesson: what the pretend student "answers" — the right answer, or a plausible wrong one. */
function demoReply(r: Round, right: boolean): Answer {
  if (r.kind === "pairs") return right ? r.solution : [...r.solution.slice(1), r.solution[0]!];
  if (isChoice(r)) return right ? r.right : (r.right + 1) % r.options.length;
  return right ? r.answer : r.pieces;
}
