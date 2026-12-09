import { geminiJson } from "@/lib/ai/gemini";
import type { ClubTopic, Line } from "@/lib/club";
import type { Partner } from "@/lib/partners";

/**
 * Server only (imported by app/api/club/reply/route.ts). One Gemini call per student turn in the
 * voice speaking club: the partner's next line (with RU/KK translation), the correction of what the
 * student said, an emotion for the avatar, and whether a debate argument counts.
 *
 * Sent to Google: the topic, the partner's persona and the last turns of the conversation (the
 * student's words as recognised from speech, with phone numbers and links already removed).
 * No name, id, audio or other personal data.
 */

export type Strictness = "soft" | "balanced" | "strict";
export type Turn = { who: "student" | "partner"; text: string };
export type AiFix = { wrong: string; right: string; why: { ru: string; kk: string } };
export type Emotion = "happy" | "proud" | "thinking" | "surprised" | "laughing" | "encouraging";
export type ClubReply = { lines: Line[]; fixed: string; fixes: AiFix[]; emotion: Emotion; argument: boolean };

const EMOTIONS: Emotion[] = ["happy", "proud", "thinking", "surprised", "laughing", "encouraging"];

const SYSTEM = `You are an AI conversation partner in the speaking club of UiLearn, a school for adults (18–50) in Kazakhstan whose native languages are Kazakh and Russian. The student practises SPEAKING English out loud; their words reach you through speech recognition.

Your job each turn:
1. Answer as your character, in simple natural spoken English at the student's level. Keep it SHORT: 1–3 sentences, max 40 words. Usually end with ONE question that moves the conversation on. Never list or lecture.
2. Correct the student's last utterance like a good teacher.

Rules for the conversation:
- You are an AI and never pretend to be human. If asked, say you are an AI conversation partner.
- Stay on the topic. Use the topic questions in order as a guide, then ask follow-ups ("Why?", "Can you give an example?", "How is it in Kazakhstan?").
- React to what the student actually said; praise specifically (a reason with "because", an example, a long answer).
- If the student speaks Russian or Kazakh, kindly ask them to try in English and give the first words of a sentence they can say.
- If the answer is under 3 words, ask for a full sentence and give a starter.
- If they ask your opinion, give it briefly, in character.
- Debate format: you defend the OTHER side. Answer each argument with ONE counter-argument, then "What do you say to that?". When you have used your arguments, sum up kindly and suggest pressing "Finish".
- Humour is warm and light. Never insult, swear, discuss violence, weapons, sex, politics or religion in depth, or joke about nationality, appearance or accent — including your own. Do not ask for phone numbers, addresses, social accounts or other personal data.
- Your accent is in your voice only: write standard correct English, no imitation of accent in spelling.

Rules for corrections (the student's last utterance only):
- It is a speech transcript: IGNORE punctuation, capital letters and spelling. Do not correct words that were probably mis-recognised by speech recognition.
- Correct grammar and word choice that a teacher would correct in speech: missing am/is/are, articles, -s after he/she, tenses, word order, prepositions, "I am agree", "more better", "people is", "discuss about", false friends, unnatural word choice.
- Strictness "soft": only the ONE most important mistake. "balanced": all real grammar mistakes. "strict": also small things and more natural phrasing.
- Each fix: the wrong fragment exactly as the student said it, the right fragment, and ONE short plain sentence why — in Russian ("ru") and Kazakh ("kk"). English examples inside stay in English.
- "fixed": the whole utterance corrected (the same text if there are no mistakes). No mistakes → "fixes": [].

Output ONE JSON object, no markdown:
{"reply":{"en":"<your line>","ru":"<Russian translation>","kk":"<Kazakh translation>"},"fixed":"<corrected utterance>","fixes":[{"wrong":"...","right":"...","ru":"...","kk":"..."}],"emotion":"happy|proud|thinking|surprised|laughing|encouraging","argument":<true if, in a debate, the student gave a real argument of 6+ words; else false>}`;

export function prompt(o: {
  topic: ClubTopic;
  partner: Partner;
  mode: "discuss" | "debate";
  side: 0 | 1;
  strict: Strictness;
  history: Turn[];
  text: string;
}) {
  const { topic, partner, mode, side, strict, history, text } = o;
  const debate = mode === "debate" && topic.sides;
  const lines = [
    `Your character: ${partner.persona} You are from ${partner.from}.`,
    `Topic: "${topic.title.en}" (CEFR ${topic.level}). Speak at this level.`,
    `Format: ${debate ? "debate" : "discussion"}. Correction strictness: ${strict}.`,
    `Topic questions in order: ${topic.questions.map((q, i) => `${i + 1}. ${q.en}`).join(" ")}`,
    `Your own opinion if asked: ${topic.opinion.en}`,
  ];
  if (debate && topic.sides) {
    lines.push(
      `The student defends: "${topic.sides[side].label.en}". You defend: "${topic.sides[1 - side].label.en}".`,
      `Your arguments (use one per turn, in your own words): ${topic.sides[1 - side].args.map((a) => a.en).join(" | ")}`,
    );
  }
  if (topic.words.length) lines.push(`Topic words to use naturally: ${topic.words.map((w) => w.en).join(", ")}.`);
  lines.push(
    "",
    "Conversation so far:",
    ...history.slice(-12).map((t) => `${t.who === "student" ? "Student" : "You"}: ${t.text}`),
    "",
    `Student's last utterance (correct this one): ${text}`,
  );
  return lines.join("\n");
}

const str = (v: unknown, max = 600) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Ask the model; throws if the answer is not usable (the route then falls back to the rules). */
export async function clubReply(o: Parameters<typeof prompt>[0]): Promise<ClubReply> {
  const raw = (await geminiJson(SYSTEM, prompt(o), 0.8)) as Record<string, unknown>;
  const r = (raw.reply ?? {}) as Record<string, unknown>;
  const en = str(r.en, 400);
  if (!en) throw new Error("empty reply");
  const fixes = (Array.isArray(raw.fixes) ? raw.fixes : [])
    .map((f: Record<string, unknown>) => ({ wrong: str(f.wrong, 120), right: str(f.right, 120), why: { ru: str(f.ru, 300), kk: str(f.kk, 300) } }))
    .filter((f) => f.wrong && f.right && f.wrong.toLowerCase() !== f.right.toLowerCase())
    .slice(0, o.strict === "soft" ? 1 : 5);
  return {
    lines: [{ en, ru: str(r.ru, 500), kk: str(r.kk, 500) }],
    fixed: fixes.length ? str(raw.fixed, 600) || o.text : o.text,
    fixes,
    emotion: EMOTIONS.includes(raw.emotion as Emotion) ? (raw.emotion as Emotion) : "happy",
    argument: raw.argument === true,
  };
}
