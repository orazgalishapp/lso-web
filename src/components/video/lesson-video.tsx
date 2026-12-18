"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CaptionsIcon,
  CaptionsOffIcon,
  PauseIcon,
  PlayIcon,
  RotateCcwIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Character, LessonVideo, Step } from "@/content/videos/types";
import { cn } from "@/lib/utils";

/** Who speaks how (browser voice for the pilot; Асель's ElevenLabs voice can replace it later). */
const VOICE: Record<
  Character | "narrator",
  { pitch: number; color: string; initial: string }
> = {
  narrator: { pitch: 1, color: "bg-brand", initial: "A" },
  Assel: { pitch: 1.05, color: "bg-brand", initial: "A" },
  Dana: { pitch: 1.3, color: "bg-rose-500", initial: "D" },
  Sam: { pitch: 0.85, color: "bg-sky-600", initial: "S" },
  Timur: { pitch: 0.7, color: "bg-amber-600", initial: "T" },
  Saule: { pitch: 1.15, color: "bg-violet-500", initial: "S" },
};

const T = {
  ru: {
    play: "Смотреть",
    pause: "Пауза",
    replay: "Сначала",
    sound: "Звук",
    captions: "Перевод",
    yourTurn: "Ваша очередь",
    min: "мин",
  },
  kk: {
    play: "Көру",
    pause: "Кідірту",
    replay: "Басынан",
    sound: "Дыбыс",
    captions: "Аударма",
    yourTurn: "Сіздің кезегіңіз",
    min: "мин",
  },
};

/** "He live{s}" → React with the braces highlighted. */
function Marked({ text }: { text: string }) {
  const parts = text.split(/(\{[^}]+\})/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("{") ? (
          <mark key={i} className="rounded-md bg-amber-200 px-1 text-inherit">
            {p.slice(1, -1)}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}
const plain = (s: string) => s.replace(/[{}]/g, "");

/** What is read aloud for a step, and by whom. Translations are shown, not read (the narration is English). */
function speech(s: Step): { text: string; who: Character | "narrator" } | null {
  switch (s.kind) {
    case "title":
      return { text: plain(s.en), who: "narrator" };
    case "rule":
      return { text: s.say ?? plain(s.en), who: "narrator" };
    case "phrase":
    case "time":
    case "answer":
      return { text: plain(s.en), who: "narrator" };
    case "line":
      return { text: plain(s.en), who: s.who };
    case "ask":
      return s.say ? { text: s.say, who: "narrator" } : null;
  }
}

/** How long a step stays when nothing is read (muted, or no browser voice): enough to read it. */
function readTime(s: Step, lang: Locale) {
  const en = "en" in s ? plain(s.en) : "";
  const l1 = "l1" in s && s.l1 ? s.l1[lang] : "";
  const base = s.kind === "ask" ? 3500 : 1200;
  return base + en.split(/\s+/).length * 380 + l1.length * 30;
}

function englishVoice() {
  if (typeof window === "undefined" || !("speechSynthesis" in window))
    return null;
  const vs = window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.startsWith("en"));
  return (
    vs.find(
      (v) =>
        /en-GB/i.test(v.lang) &&
        /female|samantha|serena|google uk english female/i.test(v.name),
    ) ??
    vs.find((v) => /en-GB/i.test(v.lang)) ??
    vs[0] ??
    null
  );
}

/**
 * A short lesson video drawn by code: scenes reveal step by step in time with the narration (browser English voice),
 * captions in Russian or Kazakh. No video file: nothing to host, and every English word is exactly as written.
 */
export function LessonVideoPlayer({
  video,
  lang,
  className,
}: {
  video: LessonVideo;
  lang: Locale;
  className?: string;
}) {
  const t = T[lang];
  const flat = video.scenes.flatMap((sc, si) =>
    sc.steps.map((_, i) => ({ si, i })),
  );
  const [pos, setPos] = useState(-1); // index in `flat`; -1 = cover
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(true);
  const [captions, setCaptions] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const run = useRef(0); // bumps on every pause/seek so late callbacks are ignored
  const playRef = useRef<(p: number) => void>(() => {});

  const stop = useCallback(() => {
    run.current++;
    if (timer.current) clearTimeout(timer.current);
    if (typeof window !== "undefined" && "speechSynthesis" in window)
      window.speechSynthesis.cancel();
  }, []);
  useEffect(() => stop, [stop]);

  const playFrom = useCallback(
    (p: number) => {
      stop();
      const id = run.current;
      setPos(p);
      setPlaying(true);
      const at = flat[p];
      if (!at) return;
      const step = video.scenes[at.si]!.steps[at.i]!;
      const next = (wait: number) => {
        timer.current = setTimeout(() => {
          if (run.current !== id) return;
          if (p + 1 < flat.length) playRef.current(p + 1);
          else setPlaying(false);
        }, wait);
      };
      const sp = speech(step);
      const voice = sound ? englishVoice() : null;
      if (!sp || !voice) return next(readTime(step, lang));
      const u = new SpeechSynthesisUtterance(sp.text);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.85;
      u.pitch = VOICE[sp.who].pitch;
      let done = false;
      const finish = () => {
        if (done || run.current !== id) return;
        done = true;
        // The pause after a line: longer before «your turn» answers and at the end of a scene.
        const last = at.i === video.scenes[at.si]!.steps.length - 1;
        next(step.kind === "ask" ? 3000 : last ? 1400 : 700);
      };
      u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
      // Safety net: some browsers never fire onend.
      timer.current = setTimeout(finish, 2000 + sp.text.length * 120);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [video, sound, lang, stop],
  );
  useEffect(() => {
    playRef.current = playFrom;
  }, [playFrom]);

  const toggle = () => {
    if (playing) {
      stop();
      setPlaying(false);
    } else playFrom(pos < 0 || pos >= flat.length - 1 ? 0 : pos);
  };

  const at = flat[Math.max(0, pos)]!;
  const scene = video.scenes[at.si]!;
  const shown = pos < 0 ? [] : scene.steps.slice(0, at.i + 1);
  const progress = pos < 0 ? 0 : ((pos + 1) / flat.length) * 100;
  const total =
    Math.round(
      flat.reduce(
        (n, f) => n + readTime(video.scenes[f.si]!.steps[f.i]!, lang),
        0,
      ) / 60000,
    ) || 1;

  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl bg-slate-900 text-white shadow-soft",
        className,
      )}
    >
      <div className="relative aspect-[4/3] select-none sm:aspect-video bg-gradient-to-br from-slate-50 to-sky-50 text-slate-900">
        {pos < 0 ? (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 grid place-items-center text-center"
            aria-label={t.play}
          >
            <span className="grid justify-items-center gap-3 px-6">
              <span className="grid size-16 place-items-center rounded-full bg-brand text-white shadow-lg">
                <PlayIcon className="ml-1 size-8" />
              </span>
              <span className="text-xl font-semibold sm:text-2xl">
                {video.title}
              </span>
              <span className="text-sm text-slate-500">
                ~{total} {t.min}
              </span>
            </span>
          </button>
        ) : (
          <SceneView
            heading={scene.heading[lang]}
            steps={shown}
            lang={lang}
            captions={captions}
            yourTurn={t.yourTurn}
          />
        )}
      </div>
      <div className="flex items-center gap-1 px-2 py-1.5">
        <IconButton label={playing ? t.pause : t.play} onClick={toggle}>
          {playing ? (
            <PauseIcon className="size-4" />
          ) : (
            <PlayIcon className="size-4" />
          )}
        </IconButton>
        <IconButton label={t.replay} onClick={() => playFrom(0)}>
          <RotateCcwIcon className="size-4" />
        </IconButton>
        <div
          className="mx-2 h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/20"
          role="slider"
          aria-label="progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const p = Math.min(
              flat.length - 1,
              Math.floor(((e.clientX - r.left) / r.width) * flat.length),
            );
            // Seek to the start of that scene, so the picture builds up properly.
            const si = flat[p]!.si;
            playFrom(flat.findIndex((f) => f.si === si));
          }}
        >
          <div
            className="h-full bg-brand transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <IconButton label={t.captions} onClick={() => setCaptions(!captions)}>
          {captions ? (
            <CaptionsIcon className="size-4" />
          ) : (
            <CaptionsOffIcon className="size-4" />
          )}
        </IconButton>
        <IconButton label={t.sound} onClick={() => setSound(!sound)}>
          {sound ? (
            <Volume2Icon className="size-4" />
          ) : (
            <VolumeXIcon className="size-4" />
          )}
        </IconButton>
      </div>
    </div>
  );
}

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="grid size-8 place-items-center rounded-full hover:bg-white/15"
    >
      {children}
    </button>
  );
}

const enter = "animate-in fade-in slide-in-from-bottom-2 duration-500";

function SceneView({
  heading,
  steps,
  lang,
  captions,
  yourTurn,
}: {
  heading: string;
  steps: Step[];
  lang: Locale;
  captions: boolean;
  yourTurn: string;
}) {
  const cap = (l1?: { ru: string; kk: string }) =>
    captions && l1 ? (
      <span className="block text-[0.7em] font-normal text-slate-500">
        {l1[lang]}
      </span>
    ) : null;
  const first = steps[0];
  if (first?.kind === "title") {
    return (
      <div
        className={cn(
          "absolute inset-0 grid place-items-center p-6 text-center",
          enter,
        )}
      >
        <div>
          <p className="text-2xl font-bold tracking-tight sm:text-4xl">
            <Marked text={first.en} />
          </p>
          {captions && (
            <p className="mx-auto mt-3 max-w-lg text-sm text-slate-600 sm:text-base">
              {first.l1[lang]}
            </p>
          )}
        </div>
      </div>
    );
  }
  const timeline = steps.some((s) => s.kind === "time");
  return (
    <div className="absolute inset-0 flex flex-col p-4 sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-wide text-brand sm:text-sm">
        {heading}
      </p>
      <div
        className={cn(
          "mt-2 flex flex-1 flex-col justify-end gap-1.5 overflow-hidden sm:justify-center sm:gap-2.5",
          timeline && "sm:flex-row sm:items-start sm:justify-between sm:gap-2",
        )}
      >
        {steps.map((s, i) => {
          // On a phone only the newest 2 steps fit; older ones step out at the top.
          if (i < steps.length - 2)
            return (
              <div key={i} className="hidden sm:contents">
                {stepView(s, i)}
              </div>
            );
          return stepView(s, i);
        })}
      </div>
    </div>
  );

  function stepView(s: Step, i: number) {
    switch (s.kind) {
      case "rule":
        return (
          <p key={i} className={cn("text-lg font-semibold sm:text-3xl", enter)}>
            <Marked text={s.en} />
            {cap(s.l1)}
          </p>
        );
      case "phrase":
        return (
          <p
            key={i}
            className={cn(
              "rounded-2xl bg-white px-3 py-1.5 text-base font-medium shadow-sm sm:text-2xl",
              enter,
            )}
          >
            <Marked text={s.en} />
            {cap(s.l1)}
          </p>
        );
      case "line": {
        const v = VOICE[s.who];
        const right = s.who === "Sam" || s.who === "Saule";
        return (
          <div
            key={i}
            className={cn(
              "flex items-end gap-2",
              right && "flex-row-reverse",
              enter,
            )}
          >
            <span
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white sm:size-11 sm:text-base",
                v.color,
              )}
              title={s.who}
            >
              {v.initial}
            </span>
            <p
              className={cn(
                "max-w-[80%] rounded-2xl bg-white px-3 py-1.5 text-sm shadow-sm sm:text-xl",
                right ? "rounded-br-sm text-right" : "rounded-bl-sm",
              )}
            >
              <span className="block text-[0.65em] font-semibold text-slate-400">
                {s.who}
              </span>
              <Marked text={s.en} />
              {cap(s.l1)}
            </p>
          </div>
        );
      }
      case "time":
        return (
          <div
            key={i}
            className={cn(
              "flex items-center gap-2 sm:flex-1 sm:flex-col sm:text-center",
              enter,
            )}
          >
            <span className="rounded-full bg-brand px-2.5 py-1 text-sm font-bold text-white sm:text-lg">
              {s.at}
            </span>
            <p className="text-sm font-medium sm:text-lg">
              <Marked text={s.en} />
              {cap(s.l1)}
            </p>
          </div>
        );
      case "ask":
        return (
          <p
            key={i}
            className={cn(
              "mt-1 rounded-2xl border-2 border-dashed border-brand/50 px-3 py-2 text-sm sm:text-xl",
              enter,
            )}
          >
            <span className="mr-1 font-semibold text-brand">{yourTurn}:</span>{" "}
            {s.l1[lang]}
          </p>
        );
      case "answer":
        return (
          <p
            key={i}
            className={cn(
              "rounded-2xl bg-mint-soft px-3 py-1.5 text-base font-semibold sm:text-2xl",
              enter,
            )}
          >
            ✓ <Marked text={s.en} />
          </p>
        );
      default:
        return null;
    }
  }
}
