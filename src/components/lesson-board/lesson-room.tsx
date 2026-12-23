"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon, Loader2Icon, PresentationIcon, SendIcon, SparklesIcon, Volume2Icon, VolumeXIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import type { Lesson } from "@/lib/lessons";
import { lessonLang } from "@/lib/lesson-lang";
import { api } from "@/lib/api/client";
import { errorText } from "@/lib/api/messages";
import { asselSays, useTeacherVoice } from "@/lib/voice";
import { useAiConsent } from "@/components/app/ai-consent";
import { Button } from "@/components/ui/button";
import { LessonBoard, type Teacher } from "./lesson-board";
import { LessonSteps } from "@/components/lesson-steps/lesson-steps";
import type { LessonPracticeContent } from "@/content/practice/types";
import { LessonVideoPlayer } from "@/components/video/lesson-video";
import type { LessonVideo } from "@/content/videos/types";

const T = {
  ru: {
    choose: "Как пройти урок?",
    video: "Сначала посмотрите короткое видео к уроку",
    start: "Начать урок",
    withAi: "Урок с {name}",
    withAiHint: "ИИ-учитель ведёт урок в чате: объясняет, просит сказать фразы и исправляет ошибки.",
    board: "Доска урока",
    boardHint: "Урок по шагам без ИИ: фразы, примеры и проверка ответов.",
    steps: "Урок по шагам",
    stepsHint: "Без ИИ: история, выбор по смыслу, сборка фраз, исправление ошибок и рассказ о себе.",
    ai: "ИИ",
    placeholder: "Напишите ответ…",
    send: "Отправить",
    listen: "Послушать",
    sound: "Голос учителя",
    toBoard: "Открыть доску",
    back: "К курсу",
    topic: "Тема от преподавателя: {t}",
    done: "Урок пройден — он отмечен в вашем курсе.",
    stopped: "Урок остановлен. Можно вернуться к нему позже.",
    declined: "Без согласия на ИИ урок пройдёт на доске.",
    limit: "Урок с ИИ сейчас недоступен — продолжим на доске.",
    failed: "ИИ сейчас не ответил. Попробуйте ещё раз или откройте доску.",
    retry: "Ещё раз",
    remaining: "Сегодня осталось уроков с ИИ: {n}",
    inSet: "Уроков в вашем наборе: {n}",
    getSet: "Уроки с Асель на паузе — выбрать набор",
    again: "Этот урок уже открыт",
    legal: "{name} — ИИ, не человек. Текст урока не сохраняется на сервере.",
  },
  kk: {
    choose: "Сабақты қалай өтесіз?",
    video: "Алдымен сабаққа арналған қысқа бейнені көріңіз",
    start: "Сабақты бастау",
    withAi: "{name}мен сабақ",
    withAiHint: "ЖИ-мұғалім сабақты чатта жүргізеді: түсіндіреді, фразаларды айтқызады және қатені түзейді.",
    board: "Сабақ тақтасы",
    boardHint: "ЖИ-сіз қадамдық сабақ: фразалар, мысалдар және жауап тексеру.",
    steps: "Қадамдық сабақ",
    stepsHint: "ЖИ-сіз: оқиға, мағынасына қарай таңдау, сөйлем құрау, қатені түзету және өзіңіз туралы айту.",
    ai: "ЖИ",
    placeholder: "Жауабыңызды жазыңыз…",
    send: "Жіберу",
    listen: "Тыңдау",
    sound: "Мұғалімнің дауысы",
    toBoard: "Тақтаны ашу",
    back: "Курсқа",
    topic: "Мұғалім тақырыбы: {t}",
    done: "Сабақ өтті — курсыңызда белгіленді.",
    stopped: "Сабақ тоқтатылды. Кейін қайта оралуға болады.",
    declined: "ЖИ-ге келісімсіз сабақ тақтада өтеді.",
    limit: "ЖИ сабағы қазір қолжетімсіз — тақтада жалғастырамыз.",
    failed: "ЖИ қазір жауап бермеді. Қайталап көріңіз немесе тақтаны ашыңыз.",
    retry: "Қайталау",
    remaining: "Бүгін ЖИ сабақтары қалды: {n}",
    inSet: "Жинағыңыздағы сабақ саны: {n}",
    getSet: "Әсельмен сабақтар тоқтап тұр — жинақ таңдау",
    again: "Бұл сабақ ашылған",
    legal: "{name} — ЖИ, адам емес. Сабақ мәтіні серверде сақталмайды.",
  },
  en: {
    choose: "How would you like to do the lesson?",
    video: "First watch a short video for this lesson",
    start: "Start the lesson",
    withAi: "Lesson with {name}",
    withAiHint: "The AI teacher runs the lesson in a chat: she explains, asks you to say the phrases and corrects mistakes.",
    board: "Lesson board",
    boardHint: "A step-by-step lesson without AI: phrases, examples and answer checks.",
    steps: "Step-by-step lesson",
    stepsHint: "Without AI: a story, choosing by meaning, building sentences, fixing mistakes and talking about yourself.",
    ai: "AI",
    placeholder: "Write your answer…",
    send: "Send",
    listen: "Listen",
    sound: "Teacher's voice",
    toBoard: "Open the board",
    back: "Back to the course",
    topic: "Topic from your teacher: {t}",
    done: "Lesson complete — it is marked in your course.",
    stopped: "The lesson has stopped. You can come back to it later.",
    declined: "Without consent to AI, the lesson takes place on the board.",
    limit: "The AI lesson is not available right now, so let's continue on the board.",
    failed: "The AI didn't answer. Try again or open the board.",
    retry: "Try again",
    remaining: "AI lessons left today: {n}",
    inSet: "Lessons left in your set: {n}",
    getSet: "Lessons with Assel are paused — choose a set",
    again: "This lesson is already open",
    legal: "{name} is an AI, not a human. The lesson text is not saved on the server.",
  },
};
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

type Status = { ai: "fake" | "consent_required" | "ready"; remaining: { used: number; max: number | null }; set: { lessonsLeft: number | null; openLessonIds: string[] } };
type Fix = { wrong: string; right: string; why: string };
type Turn =
  | { source: "ai"; say: string; fixes: Fix[]; stage: string; done: boolean; endReason: "none" | "completed" | "user_requested"; topic: { text: string } | null }
  | { source: "demo"; note: "demo" | "consent_required" | "limit_reached" | "ai_failed" };
type Line = { who: "assel" | "student"; text: string; fixes?: Fix[] };

type BoardProps = React.ComponentProps<typeof LessonBoard> & { video?: LessonVideo | null; practice?: LessonPracticeContent | null };

/**
 * The lesson page: when real AI is on, the student chooses the AI lesson with Асель (text chat) or the scripted board;
 * otherwise straight to the board, as before. The chat transcript lives only in this page.
 */
export function LessonRoom({ video = null, practice = null, ...props }: BoardProps) {
  const { lang, lesson, courseHref } = props;
  // Intermediate and higher: the whole lesson is in English, whatever language the site is in.
  const ui = lessonLang(lesson.lso_course, lang);
  const t = T[ui];
  const teacher = ui === "en" ? { ...props.teacher, name: "Assel" } : props.teacher;
  const [status, setStatus] = useState<Status | null>(null);
  const [mode, setMode] = useState<"choose" | "chat" | "board">("choose");
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    api<Status>("/course/me/lesson-chat")
      .then(setStatus)
      .catch(() => setMode("board"));
  }, []);

  const ai = status !== null && status.ai !== "fake";
  if (mode === "board" || (status?.ai === "fake" && !video))
    return practice ? <LessonSteps practice={practice} lesson={lesson} lang={ui} teacher={teacher} courseHref={courseHref} /> : <LessonBoard {...props} teacher={teacher} />;
  if (!status) return <div className="fixed inset-0 grid place-items-center bg-[#F5F5F5]"><Loader2Icon className="size-6 animate-spin text-muted-foreground" /></div>;
  if (mode === "chat") return <LessonChat lang={lang} lesson={lesson} teacher={teacher} courseHref={courseHref} onBoard={(n) => (setNote(n), setMode("board"))} />;

  // A set of lessons decides when there is one; a lesson that is already paid for opens again for free.
  const inSet = status.set.lessonsLeft;
  const again = status.set.openLessonIds.includes(lesson.lso_lesson);
  const left = again ? null : inSet !== null ? inSet : status.remaining.max === null ? null : Math.max(0, status.remaining.max - status.remaining.used);
  return (
    <div className="fixed inset-0 overflow-auto bg-[#F5F5F5] p-4" lang={ui}>
      <div className="mx-auto grid max-w-xl gap-4 py-10">
        <Link href={courseHref} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline">
          <ArrowLeftIcon className="size-4" /> {t.back}
        </Link>
        <p className="text-sm text-muted-foreground">{lesson.lso_lesson}</p>
        <h1 className="text-2xl font-semibold tracking-tight">{lesson.title_en}</h1>
        {video && (
          <>
            <p className="mt-2 text-sm text-muted-foreground">{t.video}</p>
            <LessonVideoPlayer video={video} lang={lang} />
          </>
        )}
        <h2 className="mt-2 font-semibold">{ai ? t.choose : t.start}</h2>
        {note && <p className="rounded-2xl bg-muted p-3 text-sm">{note}</p>}
        {ai && <button type="button" disabled={left === 0} onClick={() => setMode("chat")} className="flex items-start gap-3 rounded-3xl border-2 border-brand bg-background p-4 text-left hover:bg-brand-soft disabled:opacity-50">
          <img src={teacher.face} alt="" className="size-12 rounded-full object-cover" />
          <span>
            <span className="flex items-center gap-1.5 font-semibold">
              {fill(t.withAi, { name: teacher.name })} <SparklesIcon className="size-4 text-brand" />
            </span>
            <span className="text-sm text-muted-foreground">{t.withAiHint}</span>
            {left !== null && <span className="mt-1 block text-xs text-muted-foreground">{fill(inSet !== null ? t.inSet : t.remaining, { n: left })}</span>}
            {again && <span className="mt-1 block text-xs text-muted-foreground">{t.again}</span>}
          </span>
        </button>}
        {ai && left === 0 && (
          <Link href={href(lang, "/app/billing")} className="-mt-2 text-sm font-medium text-brand hover:underline">
            {t.getSet}
          </Link>
        )}
        <button type="button" onClick={() => setMode("board")} className="flex items-start gap-3 rounded-3xl border bg-background p-4 text-left hover:bg-muted">
          <PresentationIcon className="mt-1 size-6 text-muted-foreground" />
          <span>
            <span className="font-semibold">{practice ? t.steps : t.board}</span>
            <span className="block text-sm text-muted-foreground">{practice ? t.stepsHint : t.boardHint}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

function LessonChat({ lang, lesson, teacher, courseHref, onBoard }: { lang: Locale; lesson: Lesson; teacher: Teacher; courseHref: string; onBoard: (note: string | null) => void }) {
  const ui = lessonLang(lesson.lso_course, lang);
  const t = T[ui];
  const { ask } = useAiConsent();
  const [lines, setLines] = useState<Line[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [topic, setTopic] = useState<string | null>(null);
  const [end, setEnd] = useState<"completed" | "user_requested" | null>(null);
  const started = useRef(false);
  const bottom = useRef<HTMLDivElement>(null);
  const lastLine = lines.at(-1);
  const voice = useTeacherVoice(lastLine?.who === "assel" ? lastLine.text : null, ui);

  async function send(history: Line[], message: string, consentAsked = false): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      const r = await api<Turn>(`/course/me/lessons/${encodeURIComponent(lesson.lso_lesson)}/turn`, {
        method: "POST",
        body: { history: history.map((l) => ({ who: l.who, text: l.text })), text: message },
      });
      if (r.source === "demo") {
        if (r.note === "consent_required" && !consentAsked) {
          if (await ask().catch(() => false)) return send(history, message, true);
          return onBoard(t.declined);
        }
        if (r.note === "ai_failed") return setError(t.failed);
        return onBoard(r.note === "limit_reached" ? t.limit : null);
      }
      setTopic(r.topic?.text ?? null);
      const mine = message ? [{ who: "student" as const, text: message, fixes: r.fixes }] : [];
      setLines([...history, ...mine, { who: "assel", text: r.say }]);
      if (message) setText("");
      if (r.done) setEnd(r.endReason === "completed" ? "completed" : "user_requested");
    } catch (err) {
      setError(ui === "en" ? t.failed : errorText(err, lang));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void send([], "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    void bottom.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines, busy]);

  const submit = () => {
    const m = text.trim();
    if (m && !busy && !end) void send(lines, m.slice(0, 800));
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-[#F5F5F5]" lang={ui}>
      <header className="flex items-center gap-3 border-b bg-background px-4 py-3">
        <Link href={courseHref} aria-label={t.back} className="rounded-full p-1 hover:bg-muted">
          <ArrowLeftIcon className="size-5" />
        </Link>
        <img src={teacher.face} alt="" className="size-9 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">
            {teacher.name} <span className="text-xs font-normal text-muted-foreground">· {t.ai}</span>
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {lesson.lso_lesson} · {lesson.title_en}
            {topic && ` · ${fill(t.topic, { t: topic })}`}
          </p>
        </div>
        <Button variant="outline" size="icon-sm" aria-label={t.sound} title={t.sound} aria-pressed={voice.sound} onClick={voice.toggle}>
          {voice.sound ? <Volume2Icon className="size-4" /> : <VolumeXIcon className="size-4" />}
        </Button>
        <Button variant="outline" size="sm" onClick={() => onBoard(null)}>
          <PresentationIcon className="size-4" /> {t.toBoard}
        </Button>
      </header>

      <div className="flex-1 overflow-auto px-4 py-4" aria-live="polite">
        <div className="mx-auto grid max-w-2xl gap-3">
          {lines.map((l, i) =>
            l.who === "assel" ? (
              <div key={i} className="flex items-end gap-2">
                <img src={teacher.face} alt="" className="size-7 rounded-full object-cover" />
                <p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-bl-md bg-background px-4 py-2.5 shadow-soft">{l.text}</p>
                <button type="button" aria-label={t.listen} onClick={() => asselSays(l.text, ui)} className="grid size-9 shrink-0 place-items-center rounded-full text-brand hover:bg-brand-soft">
                  <Volume2Icon className="size-4" />
                </button>
              </div>
            ) : (
              <div key={i} className="grid justify-items-end gap-1">
                <p className="max-w-[85%] whitespace-pre-wrap rounded-3xl rounded-br-md bg-brand px-4 py-2.5 text-white">{l.text}</p>
                {l.fixes?.map((f) => (
                  <p key={f.wrong + f.right} className="max-w-[85%] text-right text-xs">
                    <s className="text-destructive/80">{f.wrong}</s> → <b className="text-mint">{f.right}</b>
                    {f.why && <span className="text-muted-foreground"> · {f.why}</span>}
                  </p>
                ))}
              </div>
            ),
          )}
          {busy && <Loader2Icon className="size-5 animate-spin text-muted-foreground" />}
          {error && (
            <p className="rounded-2xl bg-muted p-3 text-sm">
              {error}{" "}
              <button type="button" className="font-semibold underline" onClick={() => send(lines, lines.length ? text.trim() : "")}>
                {t.retry}
              </button>
            </p>
          )}
          {end && (
            <p className="rounded-2xl bg-brand-soft p-3 text-sm font-medium">
              {end === "completed" ? t.done : t.stopped}{" "}
              <Link href={courseHref} className="underline">
                {t.back}
              </Link>
            </p>
          )}
          <div ref={bottom} />
        </div>
      </div>

      <form
        className="border-t bg-background px-4 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div className="mx-auto flex max-w-2xl gap-2">
          <textarea
            value={text}
            rows={1}
            maxLength={800}
            disabled={!!end}
            placeholder={t.placeholder}
            aria-label={t.placeholder}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            className="max-h-32 min-h-11 flex-1 resize-none rounded-2xl border bg-background px-3 py-2.5 text-base"
          />
          <Button type="submit" size="icon" className="size-11 rounded-2xl" disabled={busy || !text.trim() || !!end} aria-label={t.send}>
            <SendIcon className="size-5" />
          </Button>
        </div>
        <p className="mx-auto mt-1 max-w-2xl text-xs text-muted-foreground">{fill(t.legal, { name: teacher.name })}</p>
      </form>
    </div>
  );
}
