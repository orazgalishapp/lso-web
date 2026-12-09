import { aiEnabled } from "@/lib/ai/gemini";
import { CEFR } from "@/lib/games/types";
import { StoryError, writeStory } from "@/lib/stories/ai";
import { CITY_OPTIONS, MINUTE_OPTIONS, pickFormat } from "@/lib/stories/formats";
import { STORY_SAMPLES } from "@/lib/stories/samples";
import type { Answers, Story, StoryResponse } from "@/lib/stories/types";
import { validateStory } from "@/lib/stories/validate";

/**
 * POST /api/stories  { answers: Answers, continueFrom?: Story }  → StoryResponse
 *
 * The format is always chosen by pickFormat() from the questionnaire (a continued book keeps its format).
 * - No GEMINI_API_KEY (demo): the built-in story of that format. Continuing a book needs the AI → 503.
 * - Same answers → served from cache. Cache is in memory for now; moves to PostgreSQL with the backend.
 */

const cache = new Map<string, Story>();
const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();

function readAnswers(v: unknown): Answers | null {
  if (typeof v !== "object" || v === null) return null;
  const a = v as Record<string, unknown>;
  const topic = typeof a.topic === "string" ? a.topic.trim().slice(0, 200) : "";
  if (!topic) return null;
  const pick = <T,>(list: readonly T[], x: unknown, d: T) => (list.includes(x as T) ? (x as T) : d);
  return {
    topic,
    learn: pick(["read", "explain", "choose", "solve"] as const, a.learn, "read"),
    mood: pick(["real", "fairy", "chat", "mystery", "scifi"] as const, a.mood, "real"),
    hero: pick(["me", "character"] as const, a.hero, "character"),
    city: pick(CITY_OPTIONS, a.city, "any"),
    minutes: pick(MINUTE_OPTIONS, a.minutes, 3),
    level: pick(CEFR, a.level, "A2"),
  };
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  const answers = readAnswers(body.answers);
  if (!answers) return Response.json({ error: "no_topic" }, { status: 400 });

  const prevCheck = body.continueFrom ? validateStory(body.continueFrom) : null;
  if (prevCheck && !prevCheck.ok) return Response.json({ error: "bad_book" }, { status: 400 });
  const prev = prevCheck?.ok ? prevCheck.story : undefined;
  const format = prev?.format ?? pickFormat(answers);

  if (!aiEnabled()) {
    if (prev) return Response.json({ error: "continue_needs_ai" }, { status: 503 });
    return Response.json({ story: STORY_SAMPLES[format], source: "sample", note: "demo" } satisfies StoryResponse);
  }

  const key = prev ? null : [format, answers.level, answers.minutes, answers.mood, answers.hero, answers.city, norm(answers.topic)].join("|");
  const hit = key ? cache.get(key) : undefined;
  if (hit && body.fresh !== true) return Response.json({ story: hit, source: "cache" } satisfies StoryResponse);

  try {
    const { story, changes } = await writeStory(answers, format, prev);
    if (changes.length) console.info("[stories] checker:", changes);
    if (key) {
      if (cache.size >= 300) cache.delete(cache.keys().next().value!);
      cache.set(key, story);
    }
    return Response.json({ story, source: "ai" } satisfies StoryResponse);
  } catch (e) {
    if (e instanceof StoryError && e.message === "off_topic") return Response.json({ error: "off_topic" }, { status: 422 });
    console.error("[stories] writing failed:", e);
    if (prev) return Response.json({ error: "ai_failed" }, { status: 502 });
    return Response.json({ story: STORY_SAMPLES[format], source: "sample", note: "ai_failed" } satisfies StoryResponse);
  }
}

