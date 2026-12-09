import { geminiJson as gemini } from "@/lib/ai/gemini";
import { TEMPLATES, TEMPLATE_BY_ID } from "./catalog";
import { SAMPLES } from "./samples";
import type { AnyGame, Cefr, TemplateId } from "./types";
import { validateGame } from "./validate";

/**
 * Server only (imported by app/api/games/route.ts). Two AI calls per new game:
 *   1. generate — the model fills one of the 14 game formats with content for the student's topic;
 *   2. check — a second pass marks rounds whose answer is wrong or ambiguous; those rounds are dropped.
 * Provider: Gemini via lib/ai/gemini.ts.
 * Only the topic text and the level are sent — no name, id or other personal data.
 */

const GENERATOR = `You are an expert ESL/EFL curriculum designer for UiLearn, a school for adults in Kazakhstan whose native languages are Kazakh and Russian. You write the CONTENT of short interactive grammar and vocabulary games. You never write code: the game screens already exist, you only return JSON in the exact format given.

Pedagogy:
- Target exactly the topic the student asked about, at their CEFR level. Use simple, natural, everyday English for adults (work, family, city life, travel, Kazakhstan: Almaty, Astana, tenge, common Kazakh names like Aidos, Dana, Aliya, Nurlan).
- Every game has EXACTLY 4 stages, each 30–60 seconds:
  1. Pattern recognition — clear, easy examples of the rule.
  2. Guided mechanics — the student builds or sorts the structure.
  3. Trap & nuance — contrast the rule with typical mistakes of Kazakh and Russian speakers (missing am/is/are, missing articles, no -s after he/she, do in questions, false friends, wrong tense with since/for/ago, wrong prepositions).
  4. Boss challenge — a real-life mini-scenario, slightly harder, played on a timer.
- 2–3 rounds per stage (stage 4: 3–4), except "pairs" and "sort" which have 1 round per stage.
- Every round has "tip": ONE short plain sentence that explains why a wrong answer is wrong, in Russian ("ru") and in Kazakh ("kk"). English examples inside the tip stay in English.
- "rule": the rule in 1–2 short lines, in Russian and Kazakh.
- Every answer must be 100% correct standard English and the ONLY correct option. No ambiguous rounds. Wrong options must be clearly wrong.

Safety: if the request is not about learning English (or is offensive), return {"error":"off_topic"}.

Output: ONE JSON object, no markdown:
{"template": <id>, "topic": <short English topic name, max 60 chars>, "level": <A1|A2|B1|B2>, "rule": {"ru","kk"}, "stages": [{"rounds":[...]}, {"rounds":[...]}, {"rounds":[...]}, {"rounds":[...]}]}`;

const CHECKER = `You are a strict senior English teacher checking an interactive grammar game for adult learners before students see it. For EVERY round check: is the marked answer correct standard English; is it the ONLY correct answer (no other option or order is also acceptable); are wrong options clearly wrong; is the tip true. Ignore style. Return JSON only: {"bad":[{"stage":<1-4>,"round":<1-based>,"reason":"<short>"}]} — an empty list if everything is correct.`;

const spec = (t: TemplateId) => `"${t}" (${TEMPLATE_BY_ID[t].name.en}) — fits: ${TEMPLATE_BY_ID[t].fits}. Round format: ${TEMPLATE_BY_ID[t].spec}`;

function userPrompt(request: string, level: Cefr, template: TemplateId | null) {
  const example = SAMPLES[template ?? "builder"];
  const choose = template
    ? `Game: ${spec(template)}`
    : `Choose the ONE game that fits the topic best:\n${TEMPLATES.map((t) => `- ${spec(t.id)}`).join("\n")}`;
  return `Student's request (may be in Kazakh, Russian or English): """${request.slice(0, 300)}"""
Student's level: ${level}

${choose}

Example of a finished game (format only — do NOT copy its topic):
${JSON.stringify({ ...example, stages: example.stages.map((s) => ({ rounds: s.rounds.slice(0, 1) })) })}`;
}

export class GameError extends Error {}

/** Generate + check. Throws GameError if the model refuses or the result can't be made valid. */
export async function generateGame(request: string, level: Cefr, template: TemplateId | null): Promise<{ game: AnyGame; dropped: string[] }> {
  let lastError = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    const raw = await gemini(GENERATOR, userPrompt(request, level, template));
    if (raw && typeof raw === "object" && "error" in raw) throw new GameError(String((raw as { error: unknown }).error));
    const first = validateGame(raw, template ?? undefined);
    if (!first.ok) {
      lastError = first.error;
      continue;
    }
    if (process.env.GAMES_VERIFY === "0") return first;

    const verdict = (await gemini(CHECKER, JSON.stringify(first.game))) as { bad?: { stage?: number; round?: number; reason?: string }[] };
    const seen = new Set<string>();
    const bad = (Array.isArray(verdict?.bad) ? verdict.bad : []).filter((b) => {
      const k = `${b.stage}:${b.round}`;
      return !seen.has(k) && seen.add(k);
    });
    const game = structuredClone(first.game);
    const dropped = [...first.dropped];
    for (const b of [...bad].sort((x, y) => (y.round ?? 0) - (x.round ?? 0))) {
      const s = game.stages[(b.stage ?? 0) - 1];
      const i = (b.round ?? 0) - 1;
      if (s && i >= 0 && i < s.rounds.length) {
        (s.rounds as unknown[]).splice(i, 1);
        dropped.push(`checker: stage ${b.stage} round ${b.round}: ${b.reason ?? ""}`);
      }
    }
    if (game.stages.every((s) => s.rounds.length > 0)) return { game, dropped };
    lastError = "checker removed a whole stage";
  }
  throw new GameError(lastError || "invalid game");
}
