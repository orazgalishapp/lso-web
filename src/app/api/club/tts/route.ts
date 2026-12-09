import { synthesize, ttsEnabled, TtsError } from "@/lib/ai/elevenlabs";
import { partners } from "@/lib/partners";

/**
 * POST /api/club/tts  { partner: string, text: string, slow?: boolean } → audio/mpeg
 * The partner's voice for the speaking club. The voice is looked up here by partner id, so the page
 * cannot ask for any other voice. 204 + «x-tts-fallback» → the page uses the browser voice
 * (no key, no voice picked for this partner yet, or ElevenLabs refused).
 */

const fallback = (reason: string) => new Response(null, { status: 204, headers: { "x-tts-fallback": reason } });

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "bad_json" }, { status: 400 });
  }
  const partner = partners.find((p) => p.id === body.partner);
  const text = typeof body.text === "string" ? body.text.replace(/…/g, "").replace(/\s+/g, " ").trim() : "";
  if (!partner || !text || text.length > 600) return Response.json({ error: "bad_request" }, { status: 400 });

  if (!ttsEnabled()) return fallback("no_key");
  if (!partner.voiceId) return fallback("no_voice");

  try {
    const audio = await synthesize(partner.voiceId, text, body.slow === true);
    return new Response(audio, { headers: { "Content-Type": "audio/mpeg", "Cache-Control": "private, max-age=3600" } });
  } catch (e) {
    // 401/402/403: key or plan problem (library voices need a paid plan); 404: the author removed the voice.
    console.error(`[club/tts] ${partner.id}:`, e instanceof TtsError ? e.message : e);
    return fallback(e instanceof TtsError ? `el_${e.status}` : "el_failed");
  }
}
