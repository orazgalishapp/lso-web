/**
 * Sample tutor cards for the public showcase. Fictional people, shown with a
 * «Пример» label until real tutors pass selection. No photos, no contacts.
 */
export type SampleTutor = {
  id: string;
  name: string;
  english: "C1" | "C2";
  rating: number;
  lessons: number;
  price: number;
  langs: ("ru" | "kk")[];
  goals: number[]; // indexes into dict.tutors.goals
  tags: { ru: string[]; kk: string[] };
};

export const sampleTutors: SampleTutor[] = [
  { id: "aigerim", name: "Айгерим", english: "C1", rating: 4.9, lessons: 312, price: 4000, langs: ["kk", "ru"], goals: [0, 3], tags: { ru: ["Собеседования", "IELTS"], kk: ["Сұхбат", "IELTS"] } },
  { id: "daniyar", name: "Данияр", english: "C2", rating: 4.8, lessons: 540, price: 5000, langs: ["kk", "ru"], goals: [0, 2], tags: { ru: ["Бизнес", "Переезд"], kk: ["Бизнес", "Көшу"] } },
  { id: "elena", name: "Елена", english: "C1", rating: 4.9, lessons: 198, price: 3500, langs: ["ru"], goals: [1], tags: { ru: ["С нуля", "Путешествия"], kk: ["Нөлден", "Саяхат"] } },
  { id: "aruzhan", name: "Аружан", english: "C1", rating: 5.0, lessons: 87, price: 3000, langs: ["kk"], goals: [1, 0], tags: { ru: ["С нуля", "Разговорный"], kk: ["Нөлден", "Ауызекі"] } },
  { id: "timur", name: "Тимур", english: "C1", rating: 4.7, lessons: 265, price: 3500, langs: ["ru", "kk"], goals: [3], tags: { ru: ["Грамматика", "Экзамены"], kk: ["Грамматика", "Емтихан"] } },
  { id: "madina", name: "Мадина", english: "C2", rating: 4.9, lessons: 421, price: 5000, langs: ["ru"], goals: [2, 0], tags: { ru: ["Переезд", "Произношение"], kk: ["Көшу", "Айтылым"] } },
];
