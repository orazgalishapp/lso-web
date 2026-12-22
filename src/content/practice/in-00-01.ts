import type { LessonPracticeContent } from "./types";

/** «How Was Your Summer?» — the first lesson with written practice. English only, like every lesson from Intermediate up. */
export const IN_00_01: LessonPracticeContent = {
  lessonId: "IN-00-01",
  goal: "Today you'll learn to talk about your summer: what you did, what you remember most and what you didn't expect.",
  phrases: [
    { en: "Did you do anything exciting over the summer?", l1: "A friendly question about someone's holidays." },
    { en: "We hired a kayak and went round the lake.", l1: "hire = pay to use something for a short time" },
    { en: "The highlight was watching the sunrise.", l1: "the highlight = the best or most exciting part" },
    { en: "To be honest, I didn't get up to much.", l1: "not get up to much = do nothing special" },
    { en: "It wasn't as relaxing as I'd expected.", l1: "I thought it would be more relaxing." },
  ],
  steps: {
    understand: [
      {
        kind: "choice",
        ask: "Who had a summer without any adventures?",
        options: [
          { text: "Dana", why: "Dana was in the Altai: kayaks, mountains and tourists." },
          { text: "Madina", ok: true, why: "I didn't get up to much = I did nothing special." },
        ],
      },
      {
        kind: "choice",
        ask: "What did Dana do every morning?",
        options: [
          { text: "She watched the sunrise from the top of a mountain", why: "She talks about the sunrise as one special moment: the highlight of her summer." },
          { text: "She worked at a hospital", why: "It was Madina who worked at a hospital." },
          { text: "She went round the lake in a kayak", ok: true, why: "We hired kayaks and went round the lake every morning." },
        ],
      },
      {
        kind: "choice",
        ask: "Madina says: “It wasn't as relaxing as I'd expected.” What does she mean?",
        options: [
          { text: "She expected a quiet summer, but it was tiring", ok: true, why: "wasn't as … as I'd expected = it was less … than I thought it would be." },
          { text: "The summer was quieter than she expected", why: "It's the opposite. For that, say: It was more relaxing than I'd expected." },
          { text: "Everything was just as she expected", why: "Then there is no “not”: It was as relaxing as I'd expected." },
        ],
      },
    ],
    choose: [
      {
        kind: "choice",
        ask: "You expected a quiet holiday, but it was noisy everywhere. What do you say?",
        gap: "It wasn't as ___ as I'd expected.",
        options: [
          { text: "relaxing", ok: true, why: "The holiday was less relaxing than you expected." },
          { text: "crowded", why: "This means there were fewer people than you expected." },
        ],
      },
      {
        kind: "choice",
        ask: "You stayed at home all summer and did nothing special. A friend asks about your summer.",
        gap: "To be honest, I didn't ___ to much.",
        options: [
          { text: "wake up", why: "wake up = stop sleeping. This would be about sleep." },
          { text: "get up", ok: true, why: "get up to something = do something. You also get up in the morning, but here the meaning is different." },
          { text: "grow up", why: "grow up = become an adult." },
        ],
      },
      {
        kind: "choice",
        ask: "The concert is the thing you remember most.",
        gap: "The ___ of my summer was the concert.",
        options: [
          { text: "problem", why: "This means the concert spoiled your summer." },
          { text: "plan", why: "A plan is something you wanted to do, not the best moment." },
          { text: "highlight", ok: true, why: "the highlight = the best or most exciting part." },
        ],
      },
      {
        kind: "choice",
        ask: "You paid for bikes for one day and gave them back in the evening.",
        gap: "We ___ bikes for the day.",
        options: [
          { text: "hired", ok: true, why: "hire = pay to use something for a short time. Americans usually say rent." },
          { text: "bought", why: "If you bought them, they are yours. You don't give them back." },
          { text: "borrowed", why: "You borrow from a friend for free. Here you paid, so you hired them." },
        ],
      },
    ],
    build: [
      {
        kind: "build",
        ask: "Ask a friend if their summer was exciting.",
        tiles: ["over", "anything", "did", "the summer", "you", "exciting", "do"],
        answer: "Did you do anything exciting over the summer?",
        also: ["Over the summer did you do anything exciting?"],
        hint: "The question starts with did, then who and the action: Did you do…",
        tag: "word_order",
      },
      {
        kind: "build",
        ask: "Tell a friend about your day on the lake.",
        tiles: ["went", "a kayak", "round", "we", "and", "the lake", "hired"],
        answer: "We hired a kayak and went round the lake.",
        hint: "First you got the kayak, then you used it: We hired… and went…",
        tag: "word_order",
      },
      {
        kind: "build",
        ask: "You were afraid of the heat, but it was OK. Careful: there is one extra word!",
        tiles: ["as", "expected", "than", "it", "hot", "I'd", "wasn't", "as"],
        answer: "It wasn't as hot as I'd expected.",
        hint: "Put as on both sides: as hot as. You need than only after hotter.",
        tag: "word_order",
      },
    ],
    fix: [
      {
        kind: "fix",
        ask: "Many learners say this. Correct the sentence.",
        wrong: "I didn't do nothing.",
        accept: ["I didn't do anything.", "I didn't do much.", "I did nothing.", "I didn't do anything special.", "I didn't get up to much.", "I didn't get up to anything."],
        still: "did not .*\\b(nothing|nobody|nowhere)\\b",
        hint: "didn't is already negative. You don't need a second negative word like nothing.",
        why: "English uses only one negative: didn't … anything.",
        tag: "negation",
      },
      {
        kind: "fix",
        ask: "There is one verb for “pay to use for a short time”. Correct the sentence.",
        wrong: "We took a kayak in rent.",
        accept: ["We hired a kayak.", "We rented a kayak.", "We hired the kayak.", "We rented the kayak."],
        still: "\\b(in|on|for) rent\\b",
        hint: "You need just one verb: h_____ or r_____.",
        why: "Use hire or rent, without took.",
        tag: "vocabulary",
      },
      {
        kind: "fix",
        ask: "You are talking about your best moment. Correct one word.",
        wrong: "The highlight was watch the sunrise.",
        accept: ["The highlight was watching the sunrise.", "The highlight was to watch the sunrise."],
        still: "\\bwas watch\\b",
        hint: "After was, add -ing to the action.",
        why: "The highlight was + action with -ing: watching, swimming, meeting.",
        tag: "verb_form",
      },
    ],
    talk: [
      {
        kind: "talk",
        question: "What was the highlight of your summer?",
        ask: "Now it's about you! If your summer was quiet, think of any holiday or weekend.",
        minWords: 4,
        target: "\\bhighlight\\b.*\\b(was|were|is)\\b",
        nudge: "I understand you. Try starting with the phrase from the lesson: The highlight was…",
        model: "The highlight was swimming in Lake Kaindy with my cousins.",
      },
      {
        kind: "talk",
        question: "Did you do anything else over the summer?",
        ask: "Write 2–3 sentences: where you were, who with and what you did.",
        minWords: 9,
        model: "Yes, we went to Burabay for a week. We hired bikes and went round the lake. In August I didn't get up to much.",
      },
      {
        kind: "talk",
        question: "Was it as relaxing as you'd expected?",
        ask: "Compare it with what you expected. Use any word: relaxing, hot, expensive, crowded…",
        minWords: 5,
        target: "\\b(as|so) [a-z]+ as\\b|\\bthan\\b",
        nudge: "Good. Now compare: It wasn't as … as I'd expected.",
        rules: [
          {
            find: "\\bas ([a-z]+) than\\b",
            fix: "as $1 as",
            why: "as … as always go together. Use than after more or -er.",
            tag: "word_order",
          },
        ],
        model: "It wasn't as relaxing as I'd expected, because the hotel was full of children.",
      },
    ],
  },
};
