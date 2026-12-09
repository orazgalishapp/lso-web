"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  CameraIcon,
  CameraOffIcon,
  CircleHelpIcon,
  HeadphonesIcon,
  MicIcon,
  Volume2Icon,
  WifiIcon,
} from "lucide-react";
import type { Dictionary } from "@/i18n/ru";
import type { Locale } from "@/i18n/config";
import type { LessonView } from "@/lib/live-lessons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Avatar } from "./my-lessons";
import { ConsentNote, useRecordingConsent, type Consent } from "./recording";
import { fmtClock, saveRoomPrefs, useMounted, useNow } from "./helpers";

type T = Dictionary["app"]["check"];
const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(v[k] ?? ""));

/** Before the lesson: camera preview, microphone level, device choice, internet, recording consent. */
export function DeviceCheck({
  lesson,
  t,
  roomHref,
  backHref,
  live,
}: {
  lesson: LessonView;
  t: T;
  roomHref: string;
  backHref: string;
  /** A real lesson: the yes / no is saved to the API at once (and shown to the other person). */
  live?: { bookingId: string; recording: Consent; lang: Locale };
}) {
  const router = useRouter();
  const mounted = useMounted();
  const videoRef = useRef<HTMLVideoElement>(null);
  const meterRef = useRef<HTMLDivElement>(null);
  const media = useRef<{ stream?: MediaStream; ctx?: AudioContext; raf?: number }>({});

  const [status, setStatus] = useState<"idle" | "on" | "denied">("idle");
  const [camOn, setCamOn] = useState(false);
  const [cams, setCams] = useState<MediaDeviceInfo[]>([]);
  const [mics, setMics] = useState<MediaDeviceInfo[]>([]);
  const [camId, setCamId] = useState("");
  const [micId, setMicId] = useState("");
  const rec = useRecordingConsent(live?.bookingId ?? null, live?.recording ?? null, live?.lang ?? "ru");
  const saved = rec.consent?.mine;
  const [picked, setConsent] = useState<"yes" | "no" | null>(null);
  const consent = picked ?? (saved === true ? "yes" : saved === false ? "no" : null);
  const [help, setHelp] = useState(false);

  // Countdown from the moment the page was opened (demo timing).
  const now = useNow(1000);
  const [opened, setOpened] = useState<number | null>(null);
  if (opened === null && now !== null) setOpened(now);
  const left = now === null || opened === null ? null : (lesson.startsInMin ?? 0) * 60 - (now - opened) / 1000;

  const stop = () => {
    const m = media.current;
    m.stream?.getTracks().forEach((tr) => tr.stop());
    if (m.raf) cancelAnimationFrame(m.raf);
    m.ctx?.close().catch(() => {});
    media.current = {};
  };
  useEffect(() => stop, []);

  async function start(cam = camId, mic = micId, withVideo = true) {
    stop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: withVideo ? (cam ? { deviceId: { exact: cam } } : true) : false,
        audio: mic ? { deviceId: { exact: mic } } : true,
      });
      media.current.stream = stream;
      if (videoRef.current) videoRef.current.srcObject = withVideo ? stream : null;

      // Microphone level → width of the bar (no React re-render per frame).
      const ctx = new AudioContext();
      const an = ctx.createAnalyser();
      an.fftSize = 512;
      ctx.createMediaStreamSource(stream).connect(an);
      const buf = new Uint8Array(an.fftSize);
      const tick = () => {
        an.getByteTimeDomainData(buf);
        let peak = 0;
        for (const v of buf) peak = Math.max(peak, Math.abs(v - 128));
        if (meterRef.current) meterRef.current.style.width = `${Math.min(100, (peak / 60) * 100)}%`;
        media.current.raf = requestAnimationFrame(tick);
      };
      tick();
      media.current.ctx = ctx;

      const all = await navigator.mediaDevices.enumerateDevices();
      setCams(all.filter((d) => d.kind === "videoinput"));
      setMics(all.filter((d) => d.kind === "audioinput"));
      setStatus("on");
      setCamOn(withVideo);
    } catch {
      setStatus("denied");
      setCamOn(false);
    }
  }

  function beep() {
    const ctx = new AudioContext();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 660;
    g.gain.setValueAtTime(0.15, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.6);
    o.onended = () => ctx.close();
  }

  function enter(audioOnly: boolean) {
    saveRoomPrefs({ cam: camOn && !audioOnly, mic: true, audioOnly, record: consent === "yes" });
    stop();
    router.push(roomHref);
  }

  // Network Information API (Chrome / Android). Safari has none → «не удалось измерить».
  const downlink = mounted
    ? (navigator as Navigator & { connection?: { downlink?: number } }).connection?.downlink
    : undefined;
  const slow = downlink !== undefined && downlink < 1;

  return (
    <div className="min-h-dvh bg-page px-4 py-6 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href={backHref} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeftIcon className="size-4" />
          {t.back}
        </Link>
        <h1 className="mt-3 text-2xl font-semibold sm:text-3xl">{t.title}</h1>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          {/* Camera + microphone */}
          <section className="rounded-3xl bg-background p-4 shadow-soft sm:p-5">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#1C1B24]">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={cn("size-full scale-x-[-1] object-cover", !camOn && "hidden")}
              />
              {!camOn && (
                <div className="absolute inset-0 grid place-items-center text-white/70">
                  <div className="flex flex-col items-center gap-3 text-center">
                    <CameraOffIcon className="size-8" />
                    <span className="text-sm">{t.camOff}</span>
                    {status !== "on" && (
                      <button className={cn(buttonVariants({ size: "lg" }), "mt-1 h-11 px-5")} onClick={() => start()}>
                        <CameraIcon className="size-4" />
                        {t.test}
                      </button>
                    )}
                  </div>
                </div>
              )}
              {status === "on" && (
                <button
                  onClick={() => (camOn ? start(camId, micId, false) : start(camId, micId, true))}
                  className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-full bg-black/50 text-white backdrop-blur hover:bg-black/70"
                  aria-label={t.camera}
                >
                  {camOn ? <CameraIcon className="size-5" /> : <CameraOffIcon className="size-5" />}
                </button>
              )}
            </div>

            {status === "denied" && <p className="mt-3 rounded-xl bg-sun-soft px-3 py-2 text-sm">{t.denied}</p>}

            <div className="mt-4 flex items-center gap-3">
              <MicIcon className="size-4 shrink-0 text-muted-foreground" />
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div ref={meterRef} className="h-full w-0 rounded-full bg-mint transition-[width] duration-75" />
              </div>
              <button className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8 px-3")} onClick={beep}>
                <Volume2Icon className="size-3.5" />
                {t.testSound}
              </button>
            </div>
            {status === "on" && <p className="mt-1.5 pl-7 text-xs text-muted-foreground">{t.micHint}</p>}

            {status === "on" && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <DeviceSelect
                  label={t.camera}
                  devices={cams}
                  value={camId}
                  onChange={(id) => {
                    setCamId(id);
                    start(id, micId, true);
                  }}
                />
                <DeviceSelect
                  label={t.mic}
                  devices={mics}
                  value={micId}
                  onChange={(id) => {
                    setMicId(id);
                    start(camId, id, camOn);
                  }}
                />
              </div>
            )}

            <button
              onClick={() => setHelp((h) => !h)}
              className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
              aria-expanded={help}
            >
              <CircleHelpIcon className="size-4" />
              {t.help}
            </button>
            {help && (
              <ol className="mt-2 list-decimal space-y-1 pl-9 text-sm text-muted-foreground">
                {t.helpItems.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ol>
            )}
          </section>

          {/* Lesson + internet + consent + enter */}
          <section className="flex flex-col gap-4">
            <div className="rounded-3xl bg-background p-5 shadow-soft">
              <div className="flex items-center gap-3">
                <Avatar name={lesson.tutor.name} className="size-11 text-base" />
                <div className="min-w-0">
                  <h2 className="font-semibold">{lesson.topic}</h2>
                  <p className="text-sm text-muted-foreground">{fill(t.with, { name: lesson.tutor.name })}</p>
                </div>
              </div>
              <p className="mt-4 rounded-2xl bg-brand-soft px-4 py-3 text-center font-medium text-brand-dark tabular-nums">
                {left === null ? "…" : left > 0 ? fill(t.startsIn, { time: fmtClock(left) }) : t.started}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-3xl bg-background p-5 shadow-soft">
              <WifiIcon className={cn("size-5 shrink-0", slow ? "text-warning" : "text-mint")} />
              <div className="text-sm">
                <p className="font-medium">
                  {t.internet}
                  {downlink !== undefined && <span className="ml-2 font-normal text-muted-foreground">{fill(t.speed, { n: downlink })}</span>}
                </p>
                <p className="text-muted-foreground">{downlink === undefined ? t.speedUnknown : slow ? t.speedLow : t.speedGood}</p>
              </div>
            </div>

            <fieldset className="rounded-3xl bg-background p-5 shadow-soft">
              <legend className="float-left w-full font-medium">{t.consentTitle}</legend>
              <p className="mt-1 text-sm text-muted-foreground">{t.consentText}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(["yes", "no"] as const).map((v) => (
                  <button
                    key={v}
                    role="radio"
                    aria-checked={consent === v}
                    onClick={() => {
                      setConsent(v);
                      if (live) void rec.save(v === "yes");
                    }}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-sm font-medium transition",
                      consent === v ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
                    )}
                  >
                    {v === "yes" ? t.consentYes : t.consentNo}
                  </button>
                ))}
              </div>
              {live && <ConsentNote consent={rec.consent} other={lesson.tutor.name} lang={live.lang} error={rec.error} />}
            </fieldset>

            <div className="grid gap-2">
              <button className={cn(buttonVariants({ size: "xl" }), "w-full")} onClick={() => enter(slow)}>
                {t.enter}
              </button>
              <button className={cn(buttonVariants({ variant: "outline", size: "xl" }), "w-full")} onClick={() => enter(true)}>
                <HeadphonesIcon className="size-4" />
                {t.audioOnly}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function DeviceSelect({
  label,
  devices,
  value,
  onChange,
}: {
  label: string;
  devices: MediaDeviceInfo[];
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 rounded-xl border bg-background px-3 text-sm"
      >
        {devices.map((d, i) => (
          <option key={d.deviceId || i} value={d.deviceId}>
            {d.label || `${label} ${i + 1}`}
          </option>
        ))}
      </select>
    </label>
  );
}
