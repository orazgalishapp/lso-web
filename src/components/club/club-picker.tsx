"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { KeyboardIcon, MessageCircleIcon, MicIcon, ShuffleIcon, SparklesIcon, SwordsIcon, XIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type StudentPlan } from "@/lib/api/client";
import { kzTime } from "@/lib/kz-time";
import type { Dictionary } from "@/i18n/ru";
import type { ClubTopic } from "@/lib/club";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { clubPartners, surprisePartner, type Partner } from "@/lib/partners";
import { readChannel, saveChannel, saveClubPrefs, type Channel, type ClubPrefs } from "./prefs";
import { PartnerAvatar } from "./partner-avatar";
import { speakText, type SpeakText } from "./speak-text";
import type { Mode, Strictness } from "./engine";

type T = Dictionary["app"]["club"];
const LEVELS = ["A1", "A2", "B1", "B2"] as const;
const noSubscribe = () => () => {};

/**
 * Club start. Two ways to practise: «Говорить» (voice speaking club, the default) and «Писать в чате»
 * (the chat club). Pick a topic, then the partner (voice only), format, strictness, language and length.
 */
export function ClubPicker({
  topics,
  free,
  t,
  lang,
  talkHref,
  speakHref,
  face,
  teacherName,
}: {
  topics: ClubTopic[];
  free: ClubTopic;
  t: T;
  lang: Locale;
  talkHref: string;
  speakHref: string;
  face: string;
  teacherName: string;
}) {
  const s = speakText(lang);
  // Speak or chat: remembered on this device (read after hydration; the server renders «speak»).
  const stored = useSyncExternalStore(noSubscribe, readChannel, () => "voice" as Channel);
  const [picked, setChannel] = useState<Channel | null>(null);
  const channel = picked ?? stored;
  const voice = channel === "voice";
  const [level, setLevel] = useState<(typeof LEVELS)[number] | "all">("all");
  const [open, setOpen] = useState<ClubTopic | null>(null);
  const shown = topics.filter((x) => level === "all" || x.level === level);

  return (
    <div className="mx-auto max-w-5xl">
      {/* Hero */}
      <section className="flex flex-col gap-5 rounded-3xl bg-ai-soft p-5 sm:flex-row sm:items-center sm:p-7">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={face} alt="" className="size-20 shrink-0 rounded-full object-cover ring-4 ring-white sm:size-24" />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-semibold sm:text-3xl">{voice ? s.titleVoice : s.titleChat}</h1>
          <p className="mt-1.5 max-w-2xl text-foreground/75">{voice ? s.subtitleVoice : t.subtitle.replace("{name}", teacherName)}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-ai">
            <SparklesIcon className="size-3.5" />
            {t.aiNotice} · {s.mightErr}
          </p>
        </div>
      </section>

      {/* Speak or chat */}
      <div role="radiogroup" aria-label={s.titleVoice} className="mt-5 grid grid-cols-2 gap-2 rounded-3xl bg-muted p-1.5 sm:max-w-xl">
        {(["voice", "chat"] as const).map((c) => (
          <button
            key={c}
            role="radio"
            aria-checked={channel === c}
            onClick={() => {
              setChannel(c);
              saveChannel(c);
            }}
            className={cn(
              "flex items-center justify-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-semibold transition",
              channel === c ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {c === "voice" ? <MicIcon className="size-4" /> : <KeyboardIcon className="size-4" />}
            {s.channel[c]}
          </button>
        ))}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{s.channelHint[channel]}</p>

      {voice && <ClubPassNote s={s} lang={lang} />}

      {/* How it works */}
      <ol className="mt-5 grid gap-3 sm:grid-cols-3">
        {(voice ? s.howVoice : t.how).map((h, i) => (
          <li key={h} className="flex items-center gap-3 rounded-2xl bg-background px-4 py-3 text-sm shadow-soft">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-soft font-semibold text-brand-dark">{i + 1}</span>
            {h}
          </li>
        ))}
      </ol>

      {voice && <PartnerStrip s={s} lang={lang} />}

      {/* Level filter */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{t.topics}</h2>
        <div role="radiogroup" aria-label={t.level} className="flex gap-1 rounded-full bg-muted p-1">
          {(["all", ...LEVELS] as const).map((l) => (
            <button
              key={l}
              role="radio"
              aria-checked={level === l}
              onClick={() => setLevel(l)}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition",
                level === l ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l === "all" ? t.allLevels : l}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...shown, free].map((x) => (
          <button
            key={x.id}
            onClick={() => setOpen(x)}
            className={cn(
              "group flex flex-col gap-3 rounded-3xl bg-background p-5 text-left shadow-soft transition hover:-translate-y-0.5 hover:ring-2 hover:ring-brand/30",
              x.id === "my-mistakes" && "ring-2 ring-ai/30",
              x.id === "free" && "border-2 border-dashed border-border bg-transparent shadow-none",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-3xl" aria-hidden>
                {x.emoji}
              </span>
              {x.id !== "free" && <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold">{x.level}</span>}
            </div>
            <div>
              <p className="font-semibold leading-snug">{x.title.en}</p>
              <p className="text-sm text-muted-foreground">{x.title[lang]}</p>
            </div>
            <div className="mt-auto flex flex-wrap gap-1.5 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-mint-soft px-2 py-0.5">
                <MessageCircleIcon className="size-3" />
                {t.modes.discuss}
              </span>
              {x.sides && (
                <span className="inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-0.5">
                  <SwordsIcon className="size-3" />
                  {t.modes.debate}
                </span>
              )}
              {x.id === "my-mistakes" && <span className="rounded-full bg-ai-soft px-2 py-0.5 text-ai">{t.forYou}</span>}
            </div>
          </button>
        ))}
      </div>

      {open && (
        <Setup topic={open} t={t} s={s} lang={lang} channel={channel} href={voice ? speakHref : talkHref} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}

function PartnerStrip({ s, lang }: { s: SpeakText; lang: Locale }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold">{s.partners}</h2>
      <p className="text-sm text-muted-foreground">{s.partnersHint}</p>
      <ul className="-mx-1 mt-3 flex gap-3 overflow-x-auto px-1 pb-2">
        {clubPartners.map((x) => (
          <li key={x.id} className="flex w-24 shrink-0 flex-col items-center gap-1 text-center">
            <span className="relative">
              <PartnerAvatar partner={x} size={64} />
              <span className="absolute -right-1 -bottom-1 text-lg leading-none">{x.flag}</span>
            </span>
            <span className="text-sm font-medium leading-tight">{x.name[lang]}</span>
            <span className="text-[11px] leading-tight text-muted-foreground">{x.tag[lang]}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Setup({
  topic,
  t,
  s,
  lang,
  channel,
  href,
  onClose,
}: {
  topic: ClubTopic;
  t: T;
  s: SpeakText;
  lang: Locale;
  channel: Channel;
  href: string;
  onClose: () => void;
}) {
  const router = useRouter();
  /** null = «Удиви меня»: the partner is drawn when the talk starts. */
  const [partner, setPartner] = useState<Partner | null>(clubPartners[0]);
  const [mode, setMode] = useState<Mode>("discuss");
  const [side, setSide] = useState<0 | 1>(0);
  const [strict, setStrict] = useState<Strictness>("balanced");
  const [expl, setExpl] = useState<Locale>(lang);
  const [minutes, setMinutes] = useState(15);

  function start() {
    const prefs: ClubPrefs = {
      topic: topic.id,
      mode: topic.sides ? mode : "discuss",
      side,
      strict,
      expl,
      minutes,
      partner: channel === "voice" ? (partner ?? surprisePartner()).id : "assel",
    };
    saveClubPrefs(prefs);
    router.push(`${href}/${topic.id}`);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal
        aria-labelledby="club-setup-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-background p-5 shadow-xl sm:rounded-3xl sm:p-6"
      >
        <div className="flex items-start gap-3">
          <span className="text-3xl" aria-hidden>
            {topic.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 id="club-setup-title" className="text-lg font-semibold leading-snug">
              {topic.title.en}
            </h2>
            <p className="text-sm text-muted-foreground">{topic.title[lang]}</p>
          </div>
          <button onClick={onClose} aria-label={t.close} className="grid size-9 place-items-center rounded-full hover:bg-muted">
            <XIcon className="size-4" />
          </button>
        </div>

        {channel === "voice" && (
          <Group label={s.partner}>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              <button
                type="button"
                role="radio"
                aria-checked={!partner}
                onClick={() => setPartner(null)}
                className={cn(
                  "flex w-20 shrink-0 flex-col items-center gap-1 rounded-2xl border p-2 text-center transition",
                  !partner ? "border-brand bg-brand-soft" : "hover:bg-muted",
                )}
              >
                <span className="grid size-11 place-items-center rounded-full bg-sun-soft">
                  <ShuffleIcon className="size-5" />
                </span>
                <span className="text-xs font-medium leading-tight">{s.surprise}</span>
              </button>
              {clubPartners.map((x) => (
                <button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={partner?.id === x.id}
                  onClick={() => setPartner(x)}
                  className={cn(
                    "flex w-20 shrink-0 flex-col items-center gap-1 rounded-2xl border p-2 text-center transition",
                    partner?.id === x.id ? "border-brand bg-brand-soft" : "hover:bg-muted",
                  )}
                >
                  <span className="relative">
                    <PartnerAvatar partner={x} size={44} />
                    <span className="absolute -right-1 -bottom-1 text-sm leading-none">{x.flag}</span>
                  </span>
                  <span className="text-xs font-medium leading-tight">{x.name[lang]}</span>
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {partner ? (
                <>
                  <span className="font-medium text-foreground">{partner.tag[lang]}</span> · {partner.about[lang]}
                </>
              ) : (
                s.surpriseHint
              )}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{s.partnerHint}</p>
          </Group>
        )}

        {topic.sides && (
          <Group label={t.format}>
            <div className="grid grid-cols-2 gap-2">
              {(["discuss", "debate"] as const).map((m) => (
                <Choice key={m} on={mode === m} onClick={() => setMode(m)}>
                  <span className="flex items-center gap-1.5 font-semibold">
                    {m === "discuss" ? <MessageCircleIcon className="size-4" /> : <SwordsIcon className="size-4" />}
                    {t.modes[m]}
                  </span>
                  <span className="text-xs font-normal text-muted-foreground">{(channel === "voice" ? s.modeHints : t.modeHints)[m]}</span>
                </Choice>
              ))}
            </div>
          </Group>
        )}

        {topic.sides && mode === "debate" && (
          <Group label={t.yourSide}>
            <div className="grid grid-cols-2 gap-2">
              {topic.sides.map((s, i) => (
                <Choice key={s.label.en} on={side === i} onClick={() => setSide(i as 0 | 1)}>
                  <span className="font-semibold">{s.label.en}</span>
                  <span className="text-xs font-normal text-muted-foreground">{s.label[lang]}</span>
                </Choice>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{t.sideHint}</p>
          </Group>
        )}

        <Group label={t.strictness}>
          <div className="grid grid-cols-3 gap-2">
            {(["soft", "balanced", "strict"] as const).map((s) => (
              <Choice key={s} on={strict === s} onClick={() => setStrict(s)}>
                <span className="font-semibold">{t.strict[s]}</span>
              </Choice>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{t.strictHints[strict]}</p>
        </Group>

        <div className="grid grid-cols-2 gap-4">
          <Group label={t.explain}>
            <div className="grid grid-cols-2 gap-2">
              {(["ru", "kk"] as const).map((l) => (
                <Choice key={l} on={expl === l} onClick={() => setExpl(l)}>
                  <span className="font-semibold">{l === "ru" ? "Русский" : "Қазақша"}</span>
                </Choice>
              ))}
            </div>
          </Group>
          <Group label={t.length}>
            <div className="grid grid-cols-3 gap-2">
              {[10, 15, 20].map((m) => (
                <Choice key={m} on={minutes === m} onClick={() => setMinutes(m)}>
                  <span className="font-semibold tabular-nums">{m}</span>
                </Choice>
              ))}
            </div>
          </Group>
        </div>

        <button className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")} onClick={start}>
          {channel === "voice" ? <MicIcon className="size-4" /> : <KeyboardIcon className="size-4" />}
          {channel === "voice" ? s.startVoice : s.startChat}
        </button>
      </div>
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <fieldset className="mt-5 min-w-0">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {children}
    </fieldset>
  );
}

function Choice({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-0.5 rounded-xl border px-3 py-2 text-left text-sm transition",
        on ? "border-brand bg-brand-soft text-brand-dark" : "hover:bg-muted",
      )}
    >
      {children}
    </button>
  );
}

/** While the lesson sets are on sale: how many club passes are left, before the talk takes one. Nothing during the trial. */
function ClubPassNote({ s, lang }: { s: SpeakText; lang: Locale }) {
  const [plan, setPlan] = useState<StudentPlan | null>(null);
  useEffect(() => {
    api<StudentPlan>("/me/plan")
      .then(setPlan)
      .catch(() => undefined);
  }, []);
  if (!plan?.enabled || plan.status === "trial") return null;
  const text = plan.clubPassUntil ? s.passOn.replace("{time}", kzTime(plan.clubPassUntil, lang)) : plan.clubPassesLeft > 0 ? s.passLeft.replace("{n}", String(plan.clubPassesLeft)) : s.passNone;
  return (
    <p className="mt-4 rounded-2xl bg-sun-soft px-4 py-3 text-sm">
      {text}{" "}
      {!plan.clubPassUntil && plan.clubPassesLeft === 0 && (
        <Link href={href(lang, "/app/billing")} className="font-medium underline">
          {s.passGet}
        </Link>
      )}
    </p>
  );
}
