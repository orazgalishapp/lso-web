import type { ClubQuestion, ClubTopic, Line } from "@/lib/club";

/** What the student can pick on the last step of the club start: the talk opens with this question. */
export type Focus = { id: string; label: { ru: string; kk: string }; question: ClubQuestion };

/** The free topic: things to talk about, with the ids of the questionnaire's interests. The first one is open. */
const FREE: Array<{ id: string } & Line> = [
  { id: "football", en: "football", ru: "Футбол", kk: "Футбол" },
  { id: "sport", en: "sport", ru: "Спорт", kk: "Спорт" },
  { id: "music", en: "music", ru: "Музыка", kk: "Музыка" },
  { id: "films", en: "films and TV series", ru: "Фильмы и сериалы", kk: "Фильмдер мен сериалдар" },
  { id: "games", en: "video games", ru: "Игры", kk: "Ойындар" },
  { id: "cooking", en: "cooking", ru: "Кулинария", kk: "Ас әзірлеу" },
  { id: "travel", en: "travelling", ru: "Путешествия", kk: "Саяхат" },
  { id: "tech", en: "technology", ru: "Технологии", kk: "Технология" },
  { id: "business", en: "business", ru: "Бизнес", kk: "Бизнес" },
  { id: "fashion", en: "fashion", ru: "Мода", kk: "Сән" },
  { id: "books", en: "books", ru: "Книги", kk: "Кітаптар" },
  { id: "science", en: "science", ru: "Наука", kk: "Ғылым" },
];

export function focusesOf(topic: ClubTopic): Focus[] {
  const own = topic.questions.map((question, i) => ({ id: `q${i}`, label: { ru: question.ru, kk: question.kk }, question }));
  if (topic.id !== "free") return own;
  const { question } = own[0];
  return [
    { id: "any", label: { ru: "Скажу сам(а)", kk: "Өзім айтамын" }, question },
    ...FREE.map(({ id, en, ru, kk }) => ({
      id,
      label: { ru, kk },
      question: {
        en: `Let's talk about ${en}. What do you like most about it?`,
        ru: `Тема: ${ru.toLowerCase()}. Что вам нравится больше всего?`,
        kk: `Тақырып: ${kk.toLowerCase()}. Сізге не көбірек ұнайды?`,
        starter: "I like it because …",
      },
    })),
  ];
}

/** The topic as the talk uses it: the picked question first, the others after it. */
export function withFocus(topic: ClubTopic, focus: number): ClubTopic {
  const first = focusesOf(topic)[focus]?.question;
  if (!first || first === topic.questions[0]) return topic;
  const rest = topic.id === "free" ? topic.questions.slice(1) : topic.questions.filter((q) => q !== first);
  return { ...topic, questions: [first, ...rest] };
}
