import { aiEnabled } from "@/lib/ai/gemini";
import { GameError, generateGame } from "@/lib/games/ai";
import { SAMPLES, SCENE_SAMPLES } from "@/lib/games/samples";
import { matchScene, SCENE_IDS, type SceneId } from "@/lib/games/scenes";
import { matchTemplate } from "@/lib/games/topics";
import { CEFR, TEMPLATE_IDS, type AnyGame, type Cefr, type GameResponse, type TemplateId } from "@/lib/games/types";

/**
 * POST /api/games  { request: string, level: "A1".."B2", template: TemplateId | "auto", scene?: SceneId, fresh?: boolean }
 * → GameResponse. «Сделай игру из того, что мне непонятно».
 *
 * - No GEMINI_API_KEY (demo) or empty request → the built-in game for the matching template.
 * - Same template + level + request → served from cache (instant, no AI cost); fresh=true makes a new variation.
 * Cache is in memory for now; it moves to PostgreSQL together with the backend (table generated_games),
 * where the methodologist can also pin checked games to the library.
 */

const cache = new Map<string, AnyGame>();
const CACHE_MAX = 500;
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }

  const request = typeof body.request === "string" ? body.request.trim().slice(0, 300) : "";
  const level = (CEFR as readonly unknown[]).includes(body.level) ? (body.level as Cefr) : "A2";
  const asked = (TEMPLATE_IDS as readonly unknown[]).includes(body.template) ? (body.template as TemplateId) : null;
  const template = asked ?? (request ? matchTemplate(request) : null);
  const scene = (SCENE_IDS as readonly unknown[]).includes(body.scene) ? (body.scene as SceneId) : null;

  // «Find it in the picture» has a built-in game per picture: «кухня» opens the kitchen one.
  const builtIn = (): AnyGame => (template === "scene" ? SCENE_SAMPLES[scene ?? matchScene(request) ?? "street"] : SAMPLES[template ?? "truefalse"]);
  const sample = (note?: string): Response => Response.json({ game: builtIn(), source: "sample", note } satisfies GameResponse);

  if (!request || !aiEnabled()) return sample(request ? "demo" : undefined);

  const key = `${asked ?? "auto"}|${level}|${norm(request)}`;
  const hit = cache.get(key);
  if (hit && body.fresh !== true) return Response.json({ game: hit, source: "cache" } satisfies GameResponse);

  try {
    // When the student left «пусть ИИ выберет», the keyword match is only a hint — the model picks the game.
    const { game, dropped } = await generateGame(request, level, asked);
    if (dropped.length) console.info("[games] dropped rounds:", dropped);
    if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
    cache.set(key, game);
    return Response.json({ game, source: "ai" } satisfies GameResponse);
  } catch (e) {
    if (e instanceof GameError && e.message === "off_topic") return Response.json({ error: "off_topic" }, { status: 422 });
    console.error("[games] generation failed:", e);
    return sample("ai_failed");
  }
}
