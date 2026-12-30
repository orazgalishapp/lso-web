"use client";

import { useEffect, useRef, useState } from "react";
import {
  CalendarClockIcon,
  CheckCheckIcon,
  Columns3Icon,
  FootprintsIcon,
  LayoutGridIcon,
  LinkIcon,
  ListOrderedIcon,
  MapPinIcon,
  NewspaperIcon,
  SearchCheckIcon,
  ScanSearchIcon,
  ShuffleIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  SpellCheckIcon,
  WandSparklesIcon,
  type LucideIcon,
  Gamepad2Icon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  HistoryIcon,
  PlayIcon,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { TEMPLATES, TEMPLATE_BY_ID } from "@/lib/games/catalog";
import { SCENE_IDS, type SceneId } from "@/lib/games/scenes";
import { QUICK_TOPICS } from "@/lib/games/topics";
import { useUrlTopic } from "@/lib/url-topic";
import { CEFR, type Cefr, type GameResponse, type TemplateId } from "@/lib/games/types";
import { SAMPLES, SCENE_SAMPLES } from "@/lib/games/samples";
import { matchScene } from "@/lib/games/scenes";
import { matchTemplate } from "@/lib/games/topics";
import { api, ApiError } from "@/lib/api/client";
import { AiConsentDeclined, useAiConsent } from "@/components/app/ai-consent";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fmt, type GT } from "./kit";
import { GameArt } from "./game-art";
import { GamePlayer } from "./player";
import { useSession } from "@/components/app/session";
import { useRecentResults } from "./store";

export const GAME_ICONS: Record<TemplateId, LucideIcon> = {
  builder: ShuffleIcon,
  timeline: ListOrderedIcon,
  detective: SearchCheckIcon,
  pairs: LayoutGridIcon,
  truefalse: CheckCheckIcon,
  sort: Columns3Icon,
  spell: SpellCheckIcon,
  machine: SlidersHorizontalIcon,
  headline: NewspaperIcon,
  domino: LinkIcon,
  where: MapPinIcon,
  ruler: CalendarClockIcon,
  ladder: FootprintsIcon,
  scene: ScanSearchIcon,
};

type Ask = { request: string; level: Cefr; template: TemplateId | "auto"; scene?: SceneId };

/** /app/games — «Что вам непонятно?» → a game on exactly that topic, or any of the 14 ready games. */
export function GamesHub({ t, lang, teacher }: { t: GT; lang: Locale; teacher: { name: string; face: string } }) {
  const [request, setRequest] = useState("");
  const { me } = useSession();
  const [level, setLevel] = useState<Cefr>(() => CEFR.find((l) => l === me.level) ?? "A2");
  /** «Игра по моей теме» is unfolded. */
  const [own, setOwn] = useState(false);
  const [template, setTemplate] = useState<TemplateId | "auto">("auto");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GameResponse | null>(null);
  const [last, setLast] = useState<Ask | null>(null);
  const recent = useRecentResults();
  const { run } = useAiConsent();
  const urlTopic = useUrlTopic();
  useEffect(() => {
    if (!urlTopic) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill from «Игра по ошибке»
    setRequest(urlTopic);
    setOwn(true);
  }, [urlTopic]);

  /**
   * POST /v1/games (lso-api: saved library → AI through the gateway → built-in sample).
   * `askConsent`: the student pressed «Разрешить ИИ» — the consent window opens, then the call repeats.
   * If the API is unreachable, the built-in game opens right here (note: offline).
   */
  async function load(ask: Ask, fresh = false, askConsent = false) {
    setLoading(true);
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const call = () => api<GameResponse>("/games", { body: { ...ask, fresh, ...(askConsent ? { askConsent: true } : {}) } });
    try {
      const json = askConsent ? await run(call) : await call();
      setData(json);
      setLast(ask.request ? ask : null);
    } catch (e) {
      if (e instanceof AiConsentDeclined) setError(t.consentDeclined);
      else if (e instanceof ApiError && e.code === "off_topic") setError(t.offTopic);
      else if (e instanceof ApiError && e.code === "limit_reached") setError(fmt(t.limitReached, { max: Number(e.params.max ?? 0) }));
      else if (e instanceof ApiError && (e.status === 0 || e.code === "service_unavailable")) {
        const tpl = ask.template !== "auto" ? ask.template : (matchTemplate(ask.request) ?? "truefalse");
        const game = tpl === "scene" ? SCENE_SAMPLES[ask.scene ?? matchScene(ask.request) ?? "street"] : SAMPLES[tpl];
        setData({ game, source: "sample", note: ask.request ? "offline" : undefined });
        setLast(null);
      } else setError(t.error);
    } finally {
      setLoading(false);
    }
  }

  /** «Сменить шаблон»: the same topic and level in another game of the same kind (grammar / words). */
  const changeTemplate = () => {
    if (!data) return;
    const now = data.game.template;
    const kind = TEMPLATE_BY_ID[now].kind;
    const others = TEMPLATES.filter((x) => x.id !== now && x.id !== "scene" && (x.kind === kind || x.kind === "both" || kind === "both"));
    const next = others[Math.floor(Math.random() * others.length)];
    if (!next) return;
    const request = last?.request || data.game.topic;
    setData(null);
    void load({ request, level: data.game.level as Cefr, template: next.id });
  };

  const regenerate = (dir: -1 | 0 | 1) => {
    if (!last) return;
    const i = Math.max(0, Math.min(CEFR.length - 1, CEFR.indexOf(last.level) + dir));
    setData(null);
    void load({ ...last, level: CEFR[i] }, true);
  };

  if (loading) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-20 text-center">
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-24 rounded-full object-cover ring-4 ring-ai-soft" />
          <span className="absolute -right-1 -bottom-1 grid size-9 animate-pulse place-items-center rounded-full bg-ai text-white">
            <WandSparklesIcon className="size-4" />
          </span>
        </div>
        <p className="text-xl font-semibold">{fmt(t.creating, { name: teacher.name })}</p>
        <p className="text-muted-foreground">{t.creatingHint}</p>
        <div className="mt-2 grid w-full gap-2" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-10 animate-pulse rounded-2xl bg-muted" style={{ animationDelay: `${i * 150}ms` }} />
          ))}
        </div>
      </div>
    );
  }

  if (data) {
    const allow = data.note === "consent_required" ? last : null;
    return (
      <>
        {allow && (
          <div className="mx-auto mb-4 flex max-w-xl flex-wrap items-center justify-between gap-3 rounded-3xl bg-ai-soft p-4">
            <p className="flex-1 text-sm">{t.notes.consent_required}</p>
            <Button variant="ai" size="lg" onClick={() => void load(allow, false, true)}>
              <SparklesIcon />
              {t.allowAi}
            </Button>
          </div>
        )}
        <GamePlayer
          key={JSON.stringify([data.game.topic, data.game.level, data.source])}
          data={data}
          lang={lang}
          t={t}
          teacher={teacher}
          onExit={() => setData(null)}
          onRegenerate={last ? regenerate : undefined}
          onChangeTemplate={data.game.template !== "scene" ? changeTemplate : undefined}
        />
      </>
    );
  }

  const create = () => {
    if (!request.trim() && template === "auto") return setError(t.askEmpty);
    void load({ request: request.trim(), level, template });
  };

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
      {error && (
        <p role="alert" className="mt-3 rounded-2xl bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <GameCards t={t} lang={lang} onPlay={(id) => void load({ request: "", level, template: id, ...(id === "scene" ? { scene: SCENE_IDS[Math.floor(Math.random() * SCENE_IDS.length)] } : {}) })} />

      {/* Everything that is not a game is folded (owner's wish 2026-12-30). */}
      <Fold title={t.own} icon={<SparklesIcon className="size-5 text-ai" />} open={own} onToggle={setOwn}>
        <form
          className="mt-4"
          onSubmit={(e) => {
            e.preventDefault();
            create();
          }}
        >
          <label htmlFor="ask" className="font-semibold">
            {t.askLabel}
          </label>
          <textarea
            id="ask"
            rows={2}
            maxLength={300}
            value={request}
            onChange={(e) => {
              setRequest(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                create();
              }
            }}
            placeholder={t.askPlaceholder}
            className="mt-2 w-full resize-none rounded-2xl border border-input bg-page px-4 py-3 text-lg outline-none focus:border-brand focus:ring-3 focus:ring-brand/20"
          />

          <div className="mt-3 flex flex-wrap items-end gap-3">
            <div>
              <p className="mb-1 text-xs font-semibold text-muted-foreground">{t.level}</p>
              <div role="radiogroup" aria-label={t.level} className="flex gap-1 rounded-full bg-muted p-1">
                {CEFR.map((l) => (
                  <button
                    key={l}
                    type="button"
                    role="radio"
                    aria-checked={level === l}
                    onClick={() => setLevel(l)}
                    className={cn("rounded-full px-3 py-1 text-sm font-medium transition", level === l ? "bg-background shadow-soft" : "text-muted-foreground hover:text-foreground")}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
            <label className="min-w-48 flex-1">
              <span className="mb-1 block text-xs font-semibold text-muted-foreground">{t.gameType}</span>
              <select
                value={template}
                onChange={(e) => setTemplate(e.target.value as TemplateId | "auto")}
                className="h-9 w-full rounded-full border border-input bg-background px-3 text-sm"
              >
                <option value="auto">✨ {t.auto}</option>
                {TEMPLATES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.name[lang]}
                  </option>
                ))}
              </select>
            </label>
            <Button type="submit" variant="ai" size="xl" className="w-full sm:w-auto">
              <SparklesIcon />
              {t.create}
            </Button>
          </div>
        </form>

        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold">{t.quick}</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_TOPICS.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  setRequest(q.label[lang]);
                  void load({ request: q.label[lang], level, template: q.template });
                }}
                className="rounded-full bg-background/80 px-3 py-1.5 text-sm font-medium shadow-soft transition hover:bg-background hover:ring-2 hover:ring-ai/30"
              >
                {q.label[lang]}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">{t.aiNotice}</p>
      </Fold>

      {recent.length > 0 && (
        <Fold title={t.recent} icon={<HistoryIcon className="size-5 text-brand" />}>
          <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
            {recent.slice(0, 6).map((r) => {
              const Icon = GAME_ICONS[r.template] ?? Gamepad2Icon;
              return (
                <div key={r.at} className="flex min-w-56 items-center gap-3 rounded-2xl bg-background p-3 shadow-soft">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand-dark">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{r.topic}</p>
                    <p className="text-xs text-muted-foreground">
                      {r.level} · {r.correct}/{r.totalQuestions} · {r.score} {t.points}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Fold>
      )}
    </div>
  );
}

/** A folded section: only its name is seen until it is pressed. */
function Fold({ title, icon, open, onToggle, children }: { title: string; icon: React.ReactNode; open?: boolean; onToggle?: (open: boolean) => void; children: React.ReactNode }) {
  return (
    <details open={open} onToggle={(e) => onToggle?.(e.currentTarget.open)} className="group mt-3 rounded-3xl bg-background px-5 py-4 shadow-soft">
      <summary className="flex min-h-9 cursor-pointer list-none items-center gap-3 font-semibold [&::-webkit-details-marker]:hidden">
        {icon}
        {title}
        <ChevronDownIcon className="ml-auto size-5 text-muted-foreground transition group-open:rotate-180" />
      </summary>
      {children}
    </details>
  );
}

const TINT = { grammar: "bg-brand-soft", vocab: "bg-mint-soft", both: "bg-sun-soft" };

/** The ready games: one row of moving pictures to swipe (arrows for a mouse). A press on the card starts the game. */
function GameCards({ t, lang, onPlay }: { t: GT; lang: Locale; onPlay: (id: TemplateId) => void }) {
  const row = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const cards = () => [...(row.current?.children ?? [])] as HTMLElement[];
  const go = (i: number) => {
    const ul = row.current;
    const card = cards()[Math.max(0, Math.min(TEMPLATES.length - 1, i))];
    if (ul && card) ul.scrollTo({ left: card.offsetLeft - (ul.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };
  const onScroll = () => {
    const ul = row.current;
    if (!ul) return;
    const mid = ul.scrollLeft + ul.clientWidth / 2;
    const near = cards().map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid));
    setAt(near.indexOf(Math.min(...near)));
  };
  return (
    <section aria-label={t.catalog} className="mt-5">
      <ul ref={row} onScroll={onScroll} className="relative -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] py-2 [scrollbar-width:none] sm:mx-0 sm:px-[calc(50%-10rem)] [&::-webkit-scrollbar]:hidden">
        {TEMPLATES.map((x, i) => (
          <li key={x.id} className="w-[78vw] max-w-80 shrink-0 snap-center">
            <button
              type="button"
              aria-label={`${t.play}: ${x.name[lang]}`}
              onFocus={() => go(i)}
              onClick={() => onPlay(x.id)}
              className={cn("group flex w-full flex-col overflow-hidden rounded-3xl bg-background shadow-soft transition duration-300 hover:ring-2 hover:ring-brand/30", i !== at && "scale-95 opacity-70")}
            >
              <span className={cn("block p-4", TINT[x.kind])}>
                <GameArt id={x.id} className="h-auto w-full" />
              </span>
              <span className="flex items-center justify-between gap-3 p-4">
                <span className="text-left text-lg font-semibold leading-tight">{x.name[lang]}</span>
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:scale-105">
                  <PlayIcon className="size-5 fill-current" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex items-center justify-center gap-4">
        <Button variant="outline" size="icon-lg" aria-label={t.prev} disabled={at === 0} onClick={() => go(at - 1)} className="max-sm:hidden">
          <ChevronLeftIcon />
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums">
          {at + 1} / {TEMPLATES.length}
        </span>
        <Button variant="outline" size="icon-lg" aria-label={t.nextGame} disabled={at === TEMPLATES.length - 1} onClick={() => go(at + 1)} className="max-sm:hidden">
          <ChevronRightIcon />
        </Button>
      </div>
    </section>
  );
}
