"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, ChevronDownIcon, KeyboardIcon, MessageCircleIcon, MicIcon, ShuffleIcon, SwordsIcon } from "lucide-react";
import { href, type Locale } from "@/i18n/config";
import { api, type Schemas, type StudentPlan } from "@/lib/api/client";
import { kzTime } from "@/lib/kz-time";
import type { Dictionary } from "@/i18n/ru";
import type { ClubTopic } from "@/lib/club";
import { Button, buttonVariants } from "@/components/ui/button";
import { useSession } from "@/components/app/session";
import { cn } from "@/lib/utils";
import { clubPartners, surprisePartner } from "@/lib/partners";
import { saveClubPrefs, type Channel } from "./prefs";
import { focusesOf } from "./focus";
import { PartnerAvatar } from "./partner-avatar";
import { speakText, type SpeakText } from "./speak-text";
import type { Mode, Strictness } from "./engine";

type T = Dictionary["app"]["club"];
type Interest = Schemas["Interest"];
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
/** `?with=` values besides a partner's id. */
const SURPRISE = "surprise";
const CHAT = "chat";

/**
 * Club start, one choice per screen (owner's wish 2026-12-30: few words): who to talk to → the topic → what exactly
 * about it. The steps live in the address (?with=…&topic=…), so the phone's «back» goes one step back.
 */
export function ClubPicker({ topics, free, t, lang, talkHref, speakHref }: { topics: ClubTopic[]; free: ClubTopic; t: T; lang: Locale; talkHref: string; speakHref: string }) {
  const s = speakText(lang);
  const { me } = useSession();
  const [at, setAt] = useState<{ who: string | null; topic: string | null }>({ who: null, topic: null });
  useEffect(() => {
    const read = () => {
      const q = new URLSearchParams(window.location.search);
      const who = q.get("with");
      const known = who === SURPRISE || who === CHAT || clubPartners.some((p) => p.id === who);
      setAt({ who: known ? who : null, topic: known ? q.get("topic") : null });
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);
  const go = (who: string | null, topic: string | null = null) => {
    setAt({ who, topic });
    const q = new URLSearchParams({ ...(who ? { with: who } : {}), ...(topic ? { topic } : {}) }).toString();
    window.history.pushState(null, "", q ? `?${q}` : window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  // Topics nearest to the student's level come first.
  const list = useMemo(() => {
    const mine = Math.max(0, LEVELS.indexOf(me.level ?? "A1"));
    const far = (x: ClubTopic) => Math.abs(LEVELS.indexOf(x.level) - mine);
    return [...[...topics].sort((a, b) => far(a) - far(b)), free];
  }, [topics, free, me.level]);
  const topic = list.find((x) => x.id === at.topic) ?? null;
  const partner = clubPartners.find((p) => p.id === at.who) ?? null;
  const step = !at.who ? 1 : !topic ? 2 : 3;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="flex min-h-11 items-center gap-3">
        {step > 1 && (
          <Button variant="ghost" size="icon-lg" aria-label={s.back} onClick={() => go(step === 3 ? at.who : null)}>
            <ArrowLeftIcon />
          </Button>
        )}
        <h1 className="flex-1 text-2xl font-semibold sm:text-3xl">{step === 1 ? s.stepWho : step === 2 ? s.stepTopic : s.stepFocus}</h1>
        {at.who === CHAT ? (
          <KeyboardIcon className="size-6 text-muted-foreground" aria-hidden />
        ) : at.who && partner ? (
          <PartnerAvatar partner={partner} size={44} />
        ) : at.who ? (
          <ShuffleIcon className="size-6 text-muted-foreground" aria-hidden />
        ) : null}
      </div>

      {step === 1 && (
        <>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {clubPartners.map((x) => (
              <button
                key={x.id}
                type="button"
                onClick={() => go(x.id)}
                className="flex flex-col items-center gap-3 rounded-3xl bg-background p-5 shadow-soft transition hover:-translate-y-0.5 hover:ring-2 hover:ring-brand/30"
              >
                <PartnerAvatar partner={x} size={112} />
                <span className="font-semibold">{x.name[lang]}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => go(SURPRISE)}
              className="flex flex-col items-center justify-between gap-3 rounded-3xl bg-sun-soft p-5 transition hover:-translate-y-0.5 hover:ring-2 hover:ring-sun"
            >
              <span className="grid size-28 place-items-center rounded-full bg-background/70">
                <ShuffleIcon className="size-9" />
              </span>
              <span className="font-semibold">{s.surprise}</span>
            </button>
          </div>
          <ClubPassNote s={s} lang={lang} />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              {t.aiNotice} · {s.mightErr}
            </p>
            <Button variant="ghost" size="lg" onClick={() => go(CHAT)}>
              <KeyboardIcon />
              {s.channel.chat}
            </Button>
          </div>
        </>
      )}

      {step === 2 && (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {list.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => go(at.who, x.id)}
              className="flex flex-col items-center gap-3 rounded-3xl bg-background p-5 text-center shadow-soft transition hover:-translate-y-0.5 hover:ring-2 hover:ring-brand/30"
            >
              <span className="text-5xl" aria-hidden>
                {x.emoji}
              </span>
              <span className="font-semibold leading-snug">{x.title[lang]}</span>
            </button>
          ))}
        </div>
      )}

      {topic && at.who && (
        <Focus
          key={topic.id}
          topic={topic}
          t={t}
          s={s}
          lang={lang}
          channel={at.who === CHAT ? "chat" : "voice"}
          partnerId={() => (at.who === CHAT ? "assel" : (partner ?? surprisePartner()).id)}
          href={at.who === CHAT ? talkHref : speakHref}
        />
      )}
    </div>
  );
}

/** Last step: what exactly to talk about (or which side to defend). Everything else is ready-made and folded. */
function Focus({ topic, t, s, lang, channel, partnerId, href }: { topic: ClubTopic; t: T; s: SpeakText; lang: Locale; channel: Channel; partnerId: () => string; href: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("discuss");
  const [side, setSide] = useState<0 | 1>(0);
  const [focus, setFocus] = useState(0);
  const [strict, setStrict] = useState<Strictness>("balanced");
  const [expl, setExpl] = useState<Locale>(lang);
  const [minutes, setMinutes] = useState(15);
  const [mine, setMine] = useState<Interest[]>([]);
  useEffect(() => {
    if (topic.id !== "free") return;
    api<Schemas["Onboarding"]>("/me/onboarding").then((o) => setMine(o.interests), () => undefined);
  }, [topic.id]);
  // The free topic offers what the student likes first; the number stays the same after sorting.
  const options = focusesOf(topic)
    .map((q, i) => ({ q, i }))
    .sort((a, b) => Number(mine.includes(b.q.id as Interest)) - Number(mine.includes(a.q.id as Interest)));
  const chosen = options.some((o) => o.i === focus) ? focus : 0;

  function start() {
    saveClubPrefs({ topic: topic.id, mode: topic.sides ? mode : "discuss", side, strict, expl, minutes, partner: partnerId(), focus: chosen });
    router.push(`${href}/${topic.id}`);
  }

  return (
    <div className="mt-6 rounded-3xl bg-background p-5 shadow-soft sm:p-6">
      <p className="flex items-center gap-3 text-lg font-semibold">
        <span className="text-4xl" aria-hidden>
          {topic.emoji}
        </span>
        {topic.title[lang]}
      </p>

      {topic.sides && (
        <div role="radiogroup" aria-label={t.format} className="mt-5 grid grid-cols-2 gap-2">
          {(["discuss", "debate"] as const).map((m) => (
            <Choice key={m} on={mode === m} onClick={() => setMode(m)}>
              <span className="flex items-center gap-1.5 font-semibold">
                {m === "discuss" ? <MessageCircleIcon className="size-4" /> : <SwordsIcon className="size-4" />}
                {t.modes[m]}
              </span>
            </Choice>
          ))}
        </div>
      )}

      {topic.sides && mode === "debate" ? (
        <Group label={t.yourSide}>
          <div className="grid gap-2 sm:grid-cols-2">
            {topic.sides.map((x, i) => (
              <Choice key={x.label.en} on={side === i} onClick={() => setSide(i as 0 | 1)}>
                <span className="font-semibold">{x.label[lang]}</span>
              </Choice>
            ))}
          </div>
        </Group>
      ) : (
        <div role="radiogroup" aria-label={s.stepFocus} className={cn("mt-5 grid gap-2", topic.id === "free" && "grid-cols-2 sm:grid-cols-3")}>
          {options.map(({ q, i }) => (
            <Choice key={i} on={chosen === i} onClick={() => setFocus(i)}>
              <span className="py-1 font-medium">{q.label[lang]}</span>
            </Choice>
          ))}
        </div>
      )}

      <details className="group mt-5">
        <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-muted-foreground [&::-webkit-details-marker]:hidden">
          <ChevronDownIcon className="size-4 transition group-open:rotate-180" />
          {s.settings}
        </summary>
        <Group label={t.strictness}>
          <div className="grid grid-cols-3 gap-2">
            {(["soft", "balanced", "strict"] as const).map((x) => (
              <Choice key={x} on={strict === x} onClick={() => setStrict(x)}>
                <span className="font-semibold">{t.strict[x]}</span>
              </Choice>
            ))}
          </div>
        </Group>
        <div className="grid gap-x-4 sm:grid-cols-2">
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
      </details>

      <button type="button" className={cn(buttonVariants({ size: "xl" }), "mt-6 w-full")} onClick={start}>
        {channel === "voice" ? <MicIcon className="size-4" /> : <KeyboardIcon className="size-4" />}
        {channel === "voice" ? s.startVoice : s.startChat}
      </button>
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
