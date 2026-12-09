import { aiEnabled } from "@/lib/ai/gemini";
import { clubReply, type Strictness, type Turn } from "@/lib/ai/club";
import { getClubTopic } from "@/lib/club";
import { partners } from "@/lib/partners";

/**
 * POST /api/club/reply
 *   { topic, partner, mode: "discuss"|"debate", side: 0|1, strict, history: [{who, text}], text }
 * → { source: "ai", lines, fixed, fixes, emotion, argument }
 * → { source: "demo" | "ai_failed" } — the page answers with its built-in rules instead.
 */

const STRICT: Strictness[] = ["soft", "balanced", "strict"];

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  const topic = typeof body.topic === "string" ? getClubTopic(body.topic) : undefined;
  const partner = partners.find((p) => p.id === body.partner);
  const text = typeof body.text === "string" ? body.text.trim().slice(0, 600) : "";
  if (!topic || !partner || !text) return Response.json({ error: "bad_request" }, { status: 400 });

  if (!aiEnabled()) return Response.json({ source: "demo" });

  const history: Turn[] = (Array.isArray(body.history) ? body.history : [])
    .filter((t: Record<string, unknown>) => (t.who === "student" || t.who === "partner") && typeof t.text === "string")
    .slice(-12)
    .map((t: Record<string, unknown>) => ({ who: t.who as Turn["who"], text: (t.text as string).slice(0, 600) }));

  try {
    const r = await clubReply({
      topic,
      partner,
      mode: body.mode === "debate" && topic.sides ? "debate" : "discuss",
      side: body.side === 1 ? 1 : 0,
      strict: STRICT.includes(body.strict as Strictness) ? (body.strict as Strictness) : "balanced",
      history,
      text,
    });
    return Response.json({ source: "ai", ...r });
  } catch (e) {
    console.error("[club/reply] failed:", e);
    return Response.json({ source: "ai_failed" });
  }
}
