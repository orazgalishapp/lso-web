/**
 * Server only. Speech synthesis with ElevenLabs for the speaking club partners.
 * Key in ELEVENLABS_API_KEY. Only the partner's English line is sent — never the student's voice,
 * words or personal data.
 *
 * Model eleven_flash_v2_5: fast and the cheapest per character; it supports voice_settings.speed
 * (used for «Медленнее»). Library voices (all accents except Matilda, Alice, Charlie) need a paid
 * ElevenLabs plan and can be removed by their author — then the call fails and the screen falls back
 * to the browser voice.
 */

const API = "https://api.elevenlabs.io/v1/text-to-speech";
const MODEL = process.env.ELEVENLABS_MODEL || "eleven_flash_v2_5";

export const ttsEnabled = () => Boolean(process.env.ELEVENLABS_API_KEY);

/** Same line, same voice, same speed → served from memory: greetings and «Повторить» cost nothing. */
const cache = new Map<string, ArrayBuffer>();
const CACHE_MAX = 300;

export class TtsError extends Error {
  constructor(
    public status: number,
    detail: string,
  ) {
    super(`ElevenLabs ${status}: ${detail}`);
  }
}

export async function synthesize(voiceId: string, text: string, slow: boolean): Promise<ArrayBuffer> {
  const key = `${voiceId}|${slow ? 1 : 0}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const res = await fetch(`${API}/${voiceId}?output_format=mp3_44100_64`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY!, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: { speed: slow ? 0.8 : 1 } }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new TtsError(res.status, (await res.text()).slice(0, 300));
  const audio = await res.arrayBuffer();
  if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
  cache.set(key, audio);
  return audio;
}
