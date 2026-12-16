"use client";

import { useEffect, useState } from "react";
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
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import { TEMPLATES, TEMPLATE_BY_ID } from "@/lib/games/catalog";
import { SCENES, SCENE_IDS, type SceneId } from "@/lib/games/scenes";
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
import { GamePlayer } from "./player";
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
  const [level, setLevel] = useState<Cefr>("A2");
  const [template, setTemplate] = useState<TemplateId | "auto">("auto");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<GameResponse | null>(null);
  const [last, setLast] = useState<Ask | null>(null);
  const recent = useRecentResults();
  const { run } = useAiConsent();
  const urlTopic = useUrlTopic();
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- prefill from «Игра по ошибке»
    if (urlTopic) setRequest(urlTopic);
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
      {/* Hero + «Что вам непонятно?» */}
      <section className="rounded-3xl bg-ai-soft p-5 sm:p-7">
        <div className="flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={teacher.face} alt="" className="size-16 shrink-0 rounded-full object-cover ring-4 ring-white sm:size-20" />
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold sm:text-3xl">{t.title}</h1>
            <p className="mt-1 max-w-2xl text-foreground/75">{fmt(t.subtitle, { name: teacher.name })}</p>
          </div>
        </div>

        <form
          className="mt-5 rounded-3xl bg-background p-4 shadow-soft sm:p-5"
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
          {error && <p className="mt-1 text-sm text-destructive">{error}</p>}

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
        <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-ai">
          <SparklesIcon className="size-3.5" />
          {t.aiNotice}
        </p>
      </section>

      {/* Recent results (kept in this browser) */}
      {recent.length > 0 && (
        <section className="mt-8">
          <h2 className="text-lg font-semibold">{t.recent}</h2>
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
        </section>
      )}

      {/* Catalog of the 14 games */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold">{t.catalog}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((x) => {
            const Icon = GAME_ICONS[x.id];
            return (
              <article key={x.id} className="flex flex-col gap-3 rounded-3xl bg-background p-5 shadow-soft">
                <div className="flex items-start justify-between gap-2">
                  <span className={cn("grid size-11 place-items-center rounded-2xl", x.kind === "vocab" ? "bg-mint-soft text-mint" : x.kind === "both" ? "bg-sun-soft text-warning" : "bg-brand-soft text-brand-dark")}>
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-semibold">{t.kinds[x.kind]}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{x.name[lang]}</h3>
                  <p className="text-xs text-muted-foreground">{x.name.en}</p>
                  <p className="mt-2 text-sm text-foreground/80">{x.how[lang]}</p>
                </div>
                <p className="text-xs text-muted-foreground">{TEMPLATE_BY_ID[x.id].fits}</p>
                {x.id === "scene" && (
                  <div>
                    <p className="mb-1.5 text-xs font-semibold text-muted-foreground">{t.pictures}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {SCENE_IDS.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => void load({ request: "", level, template: "scene", scene: id })}
                          className="rounded-full bg-mint-soft px-3 py-1 text-sm font-medium transition hover:ring-2 hover:ring-mint/40"
                        >
                          {SCENES[id].name[lang]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="mt-auto flex gap-2">
                  <Button variant="secondary" size="lg" className="flex-1" onClick={() => void load({ request: "", level, template: x.id })}>
                    {t.play}
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    aria-label={`${t.create}: ${x.name[lang]}`}
                    onClick={() => {
                      setTemplate(x.id);
                      document.getElementById("ask")?.focus();
                    }}
                  >
                    <SparklesIcon className="text-ai" />
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
