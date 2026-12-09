/**
 * Server only. One JSON call to Google Gemini (REST generateContent). Shared by games and stories.
 * Key in GEMINI_API_KEY, model in GEMINI_MODEL. Callers send only learning content (topic, level,
 * story settings) — never names, ids or other personal data (personal data stays in Kazakhstan).
 */

const MODEL = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const API = "https://generativelanguage.googleapis.com/v1beta/models";

export const aiEnabled = () => Boolean(process.env.GEMINI_API_KEY);

export async function geminiJson(system: string, user: string, temperature = 0.7): Promise<unknown> {
  const res = await fetch(`${API}/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY! },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: user }] }],
      generationConfig: { temperature, responseFormat: { text: { mimeType: "APPLICATION_JSON" } } },
    }),
    signal: AbortSignal.timeout(90_000),
  });
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const data = (await res.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] };
  const text = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
  // Models sometimes wrap JSON in ```json fences even in JSON mode.
  return JSON.parse(text.replace(/^\s*```(?:json)?\s*|\s*```\s*$/g, ""));
}
