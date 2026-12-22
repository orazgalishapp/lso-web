import { expect, test } from "@playwright/test";
import { checkTalk } from "../src/components/lesson-steps/check";
import { LESSON_PRACTICE } from "../src/content/practice/index";
import { falseAlarms, problems } from "../src/content/practice/problems";

const all = Object.values(LESSON_PRACTICE);

test("every written practice passes the real answer checks", () => {
  expect(all.length).toBeGreaterThanOrEqual(65);
  expect(all.flatMap(problems)).toEqual([]);
});

test("no correct sentence from the lessons is called a mistake", () => {
  expect(falseAlarms(all)).toEqual([]);
});

/** Typical wrong answers → the correction the student sees. */
for (const [id, i, wrong, right] of [
  ["IN-00-02", 2, "I'm thinking to move to Astana next year.", "I'm thinking about moving to Astana next year."],
  ["IN-00-04", 0, "I am teacher and my brother is engineer in Almaty.", "I am a teacher and my brother is engineer in Almaty."],
  ["IN-01-01", 0, "She was born in 1950 year in a small village.", "She was born in 1950 in a small village."],
  ["IN-01-04", 0, "I'm used to get up at five every day.", "I'm used to getting up at five every day."],
  ["IN-02-03", 0, "Hello! Give us a table by the window, please, and the menu.", "Hello! Could we have a table by the window, please, and the menu."],
  ["IN-02-04", 0, "I've been learning English since two years for my job.", "I've been learning English for two years for my job."],
  ["IN-03-04", 0, "This time tomorrow I'll sitting in a meeting.", "This time tomorrow I'll be sitting in a meeting."],
  ["IN-03-06", 2, "On the other hand, not everyone have time. To sum up, walking is good for people.", "On the other hand, not everyone has time. To sum up, walking is good for people."],
  ["IN-04-03", 1, "Are the bills included in the price? When I can see the flat?", "Are the bills included in the price? When can I see the flat?"],
  ["IN-05-01", 0, "My phone keeps to freeze every day at work.", "My phone keeps freezing every day at work."],
  ["IN-05-04", 0, "I missed my train because I should went home earlier.", "I missed my train because I should have gone home earlier."],
  ["IN-07-04", 0, "I had repaired my phone last week in the city.", "I had my phone repaired last week in the city."],
  ["IN-07-06", 2, "It is worth to see because the actors are great.", "It is worth seeing because the actors are great."],
  ["IN-08-02", 0, "My mum said me that dinner was ready.", "My mum told me that dinner was ready."],
  ["IN-08-04", 0, "My friend suggested me to take warm clothes for the trip.", "My friend suggested taking warm clothes for the trip."],
  ["IN-09-02", 0, "If I would have charged my phone, I wouldn't have got lost.", "If I had charged my phone, I wouldn't have got lost."],
  ["IN-09-04", 2, "Having see the city, we sat by the river.", "Having seen the city, we sat by the river."],
] as const)
  test(`${id}: «${wrong}» is corrected`, () => {
    const r = checkTalk(LESSON_PRACTICE[id]!.steps.talk[i]!, wrong, true);
    expect(r).toMatchObject({ kind: "mistake", right });
  });
