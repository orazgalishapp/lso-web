/**
 * The speaking club's built-in replies: does the partner notice «I don't understand», a question and another topic?
 * Run: npx tsx scripts/check-club.ts   (add -v to read the conversations)
 */
import { clubTopics } from "../src/lib/club";
import { initialState, reply, type EngineState, type Mode } from "../src/components/club/engine";

type Kind = "help" | "stay" | "other" | "word" | "unknown" | "opinion" | "next" | "short";
const kindOf = (en: string, moved: boolean): Kind =>
  /Let me help you|take it slowly/.test(en) ? "help"
  : /changing the topic/.test(en) ? "other"
  : /in the translation/.test(en) ? "word"
  : /not sure how to answer/.test(en) ? "unknown"
  : /And you\?/.test(en) ? "opinion"
  : /say a bit more/.test(en) ? "short"
  : moved ? "next" : "stay";

const cases: [topic: string, text: string, want: Kind][] = [
  ["remote-office", "I don't understand", "help"],
  ["remote-office", "what are you talking about", "help"],
  ["remote-office", "Sorry I didn't understand your question", "help"],
  ["remote-office", "what do you mean", "help"],
  ["remote-office", "can you repeat please", "help"],
  ["remote-office", "what", "help"],
  ["remote-office", "я не понимаю", "help"],
  ["remote-office", "түсінбедім", "help"],
  ["remote-office", "I don't understand people who work at night because it is bad for health", "next"],
  ["remote-office", "I don't get up early when I work at home", "next"],
  ["remote-office", "My boss can explain everything to our team", "next"],
  ["food", "I want to talk about sport", "other"],
  ["food", "let's talk about football", "other"],
  ["food", "can we change the topic", "other"],
  ["food", "I like football very much", "other"],
  ["food", "let's discuss politics please", "other"],
  ["food", "I like to talk about food with my mother", "next"],
  ["food", "I want to talk about beshbarmak because I love it", "next"],
  ["food", "I eat a lot of meat before football", "next"],
  ["food", "My favourite dish is plov because my mother cooks it", "next"],
  ["food", "what does dish mean", "word"],
  ["food", "what about you", "opinion"],
  ["food", "what is your favourite dish", "opinion"],
  ["my-mistakes", "I am fine and you", "next"],
  ["food", "My favourite dish is plov what about you", "next"],
  ["food", "how old are you", "unknown"],
  ["food", "where are you from", "unknown"],
  ["food", "yes", "short"],
  ["weekend", "I play football with my friends on Saturday", "next"],
  ["weekend", "What I like is a long walk in the park", "next"],
  ["weekend", "When I was a child I went to the village", "next"],
  ["almaty-astana", "I like to talk about Almaty because it is green", "next"],
  ["three-languages", "Do you like football", "other"],
];

let bad = 0;
const verbose = process.argv.includes("-v");
for (const [id, text, want] of cases) {
  const topic = clubTopics.find((t) => t.id === id)!;
  const r = reply(topic, "discuss", 0, initialState, text, false);
  const got = kindOf(r.lines.map((l) => l.en).join(" "), r.state.qi !== 0);
  // Nothing but a real answer moves the talk on; the question is repeated.
  const repeats = ["help", "other", "word", "unknown", "opinion"].includes(want) ? r.lines.some((l) => l.en === topic.questions[0].en) : true;
  if (got !== want || !repeats) console.log(`✗ [${id}] ${text} → ${got}, expected ${want}${repeats ? "" : " (question not repeated)"}`, ++bad && "");
  if (verbose) console.log(`\n[${id}] ${text}\n   → ${r.lines.map((l) => l.en).join(" ")}`);
}

// A long talk with a lost student: every reply is about the latest question, in both formats, and it still ends.
for (const topic of clubTopics)
  for (const mode of ["discuss", "debate"] as Mode[]) {
    let s: EngineState = initialState;
    for (let i = 0; i < 12; i++) {
      const said = reply(topic, mode, 0, s, "I think it is good because people have more time for example my family", false);
      s = said.state;
      if (s.closed) continue;
      const lost = reply(topic, mode, 0, s, "Sorry, I don't understand", false);
      const last = said.lines.map((l) => l.en);
      if (!lost.lines.some((l) => last.includes(l.en))) console.log(`✗ ${topic.id} ${mode} turn ${i}: the question was not repeated`, ++bad && "");
    }
    if (!s.closed) console.log(`✗ ${topic.id} ${mode}: never ends`, ++bad && "");
  }
console.log(bad ? `${bad} problems` : `${cases.length} phrases and ${clubTopics.length * 2} long talks: no problems`);
process.exit(bad ? 1 : 0);
