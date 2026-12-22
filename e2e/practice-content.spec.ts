import { expect, test } from "@playwright/test";
import { checkTalk } from "../src/components/lesson-steps/check";
import { LESSON_PRACTICE } from "../src/content/practice/index";
import { falseAlarms, problems } from "../src/content/practice/problems";

const all = Object.values(LESSON_PRACTICE);

test("every written practice passes the real answer checks", () => {
  expect(all.length).toBeGreaterThanOrEqual(130);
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
  ["UP-00-01", 1, "My brother persuaded me go to the mountains with him.", "My brother persuaded me to go to the mountains with him."],
  ["UP-01-02", 0, "My aunt had been work on her book for ten years.", "My aunt had been working on her book for ten years."],
  ["UP-02-01", 0, "Long queues make me crazy, and my old phone gets on my nerves.", "Long queues drive me crazy, and my old phone gets on my nerves."],
  ["UP-02-04", 0, "I'd rather to stay at home because I want to sleep and read.", "I'd rather stay at home because I want to sleep and read."],
  ["UP-02-04", 2, "You'd better to take a holiday because you look very tired and pale.", "You'd better take a holiday because you look very tired and pale."],
  ["UP-03-05", 0, "I should have went home early, but I stayed until two in the morning.", "I should have gone home early, but I stayed until two in the morning."],
  ["UP-04-04", 0, "As soon as Dana calls and before we will leave, I'll check the weather and pack some food.", "As soon as Dana calls and before we leave, I'll check the weather and pack some food."],
  ["UP-04-04", 0, "I'll make some tea, and as soon as he will finish work, we'll go to the lake together.", "I'll make some tea, and as soon as he finishes work, we'll go to the lake together."],
  ["UP-05-01", 2, "She talked me into to join the choir, and now I love singing there.", "She talked me into joining the choir, and now I love singing there."],
  ["UP-05-02", 0, "Never I have seen so many stars in the sky.", "Never have I seen so many stars in the sky."],
  ["UP-05-03", 1, "I decided to don't buy a car this year because it's expensive.", "I decided not to buy a car this year because it's expensive."],
  ["UP-06-02", 0, "I was give a medal for the best result at my school.", "I was given a medal for the best result at my school."],
  ["UP-07-04", 0, "She accused me in taking her pen, but I denied it and went home.", "She accused me of taking her pen, but I denied it and went home."],
  ["UP-08-01", 2, "We could set up a small garden. It does a big difference to people and the street.", "We could set up a small garden. It makes a big difference to people and the street."],
  ["UP-08-02", 1, "Unless we don't plant trees, the air will be bad for our children.", "Unless we plant trees, the air will be bad for our children."],
  ["UP-08-06", 1, "A number of people suggested to open the library at weekends for students.", "A number of people suggested opening the library at weekends for students."],
  ["UP-09-04", 0, "Having save money for two years, I finally bought a car and drove home.", "Having saved money for two years, I finally bought a car and drove home."],
] as const)
  test(`${id}: «${wrong}» is corrected`, () => {
    const r = checkTalk(LESSON_PRACTICE[id]!.steps.talk[i]!, wrong, true);
    expect(r).toMatchObject({ kind: "mistake", right });
  });

/** Good answers a student may well write. They must never be called a mistake. */
for (const [id, i, answer] of [
  ["UP-01-01", 0, "I come across like a very serious person, but actually I laugh a lot with my friends."],
  ["UP-01-04", 0, "Every summer we would have a picnic by the river and swim until it got dark."],
  ["UP-02-04", 0, "I'd rather stay in, because it's better to sleep than to be tired at work."],
  ["UP-02-05", 0, "The kitchen is a bit of a mess, isn't it? What are we supposed to do about it?"],
  ["UP-02-05", 1, "I see what you mean, and I've made up my mind to help more. Would you mind waiting a day?"],
  ["UP-03-02", 2, "When are guests expected to leave? In my family, the young are expected to help."],
  ["UP-03-03", 1, "I will likely start a new job, but I'm unlikely to move to another city."],
  ["UP-03-05", 0, "I should have told him about my allergy before dinner, but I was too shy."],
  ["UP-04-03", 1, "We just had time to put our bags in the room when the lights went out."],
  ["UP-05-04", 1, "As a child I often felt like the oldest, because I had to help my mum a lot."],
  ["UP-05-05", 1, "The young greet the elders first, and they help the elderly on the bus every day."],
  ["UP-06-02", 1, "I've been asked to help with a concert, so I told work I was busy on Friday."],
  ["UP-06-04", 0, "I do the workout from a video every morning, and I walk to work."],
  ["UP-07-04", 1, "In the end I admitted to taking the last sweet, and my sister was not angry at all."],
  ["UP-08-01", 1, "I got involved at a school near my home, and I help the children to read."],
  ["UP-08-02", 0, "You can use everything, unless you don't want to clean it as well."],
  ["UP-08-02", 2, "Supposing I were rich for a day, I would buy a big garden for all my neighbours."],
  ["UP-08-06", 1, "A number of parents suggested to the director that the school should open earlier."],
  ["UP-R4-01", 0, "My cousin admitted to eating the cake after he had denied it for a week."],
] as const)
  test(`${id}: «${answer}» is not a mistake`, () => {
    const r = checkTalk(LESSON_PRACTICE[id]!.steps.talk[i]!, answer, true);
    expect(["ok", "compare"], JSON.stringify(r)).toContain(r.kind);
  });
