import type { Locale } from "@/i18n/config";
import { sampleTutors, type SampleTutor } from "@/lib/tutors";
import type { Booking, BookingPayment, LessonPlan as ApiLessonPlan, LessonPlanContent, BookingStatus } from "@/lib/api/client";

/**
 * Lessons with a live (human) tutor — demo data until booking and video exist.
 * Times are relative to "now" so the demo always has a lesson that is about to start.
 * Real version: bookings from the backend, video via LiveKit on our servers in KZ.
 */

type L10n = Record<Locale, string>;

export type Slide = { title: string; lines: string[] };
export type VocabWord = { en: string; tr: L10n };

/** One stage of the tutor's lesson plan (spec: 08 Методика/Шаблон плана урока). */
export type PlanStage = { say: string[]; student: L10n; keys: string[] };

/** What the tutor sees about the student — no phone or e-mail (contact only through the platform). */
export type StudentCard = { name: string; level: string; goal: L10n; mistakes: L10n[]; typical: L10n[] };

export type LessonPlan = {
  stages: PlanStage[];
  student: StudentCard;
  checklist: L10n[];
  homework: L10n[];
  games: L10n[];
};

export type LiveLesson = {
  id: string;
  tutorId: string;
  topic: string;
  goal: L10n;
  durationMin: number;
  /** Upcoming: minutes from now. */
  startsInMin?: number;
  /** Past: days ago (lesson time is taken as 19:00). */
  daysAgo?: number;
  rating?: number;
  note?: L10n;
  homework?: L10n;
  mistakes?: { wrong: string; right: string }[];
  recording?: boolean;
  slides?: Slide[];
  vocab?: VocabWord[];
  plan?: LessonPlan;
};

/** Lesson stages (minutes) — same 5/10/20/10/5 plan the tutor sees. Labels are in dict.app.room.stages. */
export const STAGE_MIN = [5, 10, 20, 10, 5];

export const LESSON_PACKAGE = { total: 8, left: 6, validDays: 24 };

export const liveLessons: LiveLesson[] = [
  {
    id: "L-1041",
    tutorId: "aigerim",
    topic: "Small talk at work",
    goal: {
      ru: "Научиться начинать короткий разговор с коллегой и поддерживать его.",
      kk: "Әріптеспен қысқа әңгіме бастап, оны жалғастыруды үйрену.",
    },
    durationMin: 50,
    startsInMin: 6,
    slides: [
      { title: "Small talk at work", lines: ["How was your weekend?", "Busy day today?", "Any plans for the evening?"] },
      { title: "Useful answers", lines: ["Not bad, thanks. And you?", "Pretty busy, actually.", "Nothing special — just resting."] },
      { title: "Your turn", lines: ["Ask me 3 small-talk questions", "Answer with a full sentence", "Keep the talk going: “And you?”"] },
    ],
    vocab: [
      { en: "weekend", tr: { ru: "выходные", kk: "демалыс күндері" } },
      { en: "busy", tr: { ru: "занятой", kk: "бос емес" } },
      { en: "actually", tr: { ru: "на самом деле", kk: "шын мәнінде" } },
      { en: "plans", tr: { ru: "планы", kk: "жоспарлар" } },
    ],
    plan: {
      stages: [
        {
          say: ["Hi Aliya! How are you today?", "How was your weekend?", "What did you do on Saturday?"],
          student: { ru: "Отвечает короткими фразами, разогревается.", kk: "Қысқа сөйлемдермен жауап береді, жаттығады." },
          keys: [],
        },
        {
          say: [
            "Small talk is a short, friendly talk with colleagues.",
            "Look at the slide: three easy questions.",
            "Repeat after me: How was your weekend?",
          ],
          student: { ru: "Повторяет вопросы, читает слайд вслух.", kk: "Сұрақтарды қайталайды, слайдты дауыстап оқиды." },
          keys: ["How was your weekend? — Not bad, thanks. And you?", "Busy day today? — Pretty busy, actually."],
        },
        {
          say: ["Now you ask me. Use the slide.", "Answer with a full sentence, please.", "Keep it going: “And you?”"],
          student: {
            ru: "Задаёт 3 вопроса и отвечает полными предложениями.",
            kk: "3 сұрақ қояды және толық сөйлемдермен жауап береді.",
          },
          keys: [
            "Any plans for the evening? — Nothing special, just resting.",
            "I busy → I am busy",
            "How was you weekend? → How was your weekend?",
          ],
        },
        {
          say: ["Role-play: Monday morning, the office kitchen. I start.", "Now you meet your manager in the lift. You start."],
          student: { ru: "Ролевая игра: разговор у кофемашины и в лифте.", kk: "Рөлдік ойын: кофе машинасы мен лифттегі әңгіме." },
          keys: [],
        },
        {
          say: ["What new phrases did you learn today?", "Here is your homework.", "Great job today! See you on Friday."],
          student: { ru: "Называет 3 новые фразы.", kk: "3 жаңа тіркесті атайды." },
          keys: [],
        },
      ],
      student: {
        name: "Алия",
        level: "A1+",
        goal: {
          ru: "Свободно общаться с коллегами в международной компании.",
          kk: "Халықаралық компаниядағы әріптестермен еркін сөйлесу.",
        },
        mistakes: [
          { ru: "Пропускает am / is / are", kk: "am / is / are түсіріп кетеді" },
          { ru: "Who вместо What", kk: "What орнына Who" },
          { ru: "Без артикля: «in bank»", kk: "Артиклсіз: «in bank»" },
        ],
        typical: [
          { ru: "«I busy» — в русском и казахском нет связки am", kk: "«I busy» — орыс және қазақ тілінде am байланысы жоқ" },
          { ru: "«How was you weekend» — you / your", kk: "«How was you weekend» — you / your" },
        ],
      },
      checklist: [
        { ru: "Ученик задал 3 вопроса small talk", kk: "Оқушы 3 small talk сұрағын қойды" },
        { ru: "Отвечал полными предложениями", kk: "Толық сөйлемдермен жауап берді" },
        { ru: "Продержал разговор 2 минуты и больше", kk: "Әңгімені 2 минут және одан да көп жүргізді" },
      ],
      homework: [
        { ru: "Урок 6 «What Time Is It?» с ИИ-учителем", kk: "ЖИ-мұғаліммен 6-сабақ «What Time Is It?»" },
        { ru: "Игра «Small talk: собери вопрос»", kk: "«Small talk: сұрақ құрастыр» ойыны" },
        { ru: "История «Monday at the office»", kk: "«Monday at the office» әңгімесі" },
      ],
      games: [
        { ru: "Собери вопрос из слов", kk: "Сөздерден сұрақ құрастыр" },
        { ru: "Ответь за 10 секунд", kk: "10 секундта жауап бер" },
      ],
    },
  },
  {
    id: "L-1042",
    tutorId: "daniyar",
    topic: "Job interview: tell me about yourself",
    goal: {
      ru: "Рассказать о себе на собеседовании за 1 минуту.",
      kk: "Сұхбатта өзіңіз туралы 1 минутта айтып беру.",
    },
    durationMin: 50,
    startsInMin: 60 * 24 * 2 + 180,
  },
  {
    id: "L-1036",
    tutorId: "aigerim",
    topic: "Introducing yourself",
    goal: { ru: "Представиться и рассказать о работе.", kk: "Өзіңізді таныстырып, жұмысыңыз туралы айту." },
    durationMin: 50,
    daysAgo: 3,
    rating: 5,
    note: {
      ru: "Хорошо держите разговор! Следите за am / is / are — часто пропускаете. В следующий раз — small talk.",
      kk: "Әңгімені жақсы жүргізесіз! am / is / are-ға назар аударыңыз — жиі түсіріп кетесіз. Келесі жолы — small talk.",
    },
    homework: { ru: "Пройти урок 4 «What Is This?» с ИИ-учителем.", kk: "ЖИ-мұғаліммен 4-сабақ «What Is This?» өту." },
    mistakes: [
      { wrong: "I work in bank.", right: "I work in a bank." },
      { wrong: "I from Almaty.", right: "I am from Almaty." },
      { wrong: "Who is your job?", right: "What is your job?" },
    ],
    recording: true,
  },
  {
    id: "L-1029",
    tutorId: "aigerim",
    topic: "Daily routine",
    goal: { ru: "Рассказать о своём обычном дне.", kk: "Әдеттегі күніңіз туралы айту." },
    durationMin: 50,
    daysAgo: 10,
    note: {
      ru: "Present Simple уже уверенно. Добавляйте слова often / usually.",
      kk: "Present Simple сенімді. often / usually сөздерін қосыңыз.",
    },
    homework: { ru: "Написать 5 предложений о своём дне.", kk: "Өз күніңіз туралы 5 сөйлем жазу." },
    mistakes: [
      { wrong: "She work in office.", right: "She works in an office." },
      { wrong: "I go to work at 9 o'clock morning.", right: "I go to work at 9 in the morning." },
      { wrong: "I usually am tired.", right: "I am usually tired." },
    ],
    recording: false,
  },
];

export const getLiveLesson = (id: string) => liveLessons.find((l) => l.id === id);

export const getTutor = (id: string): SampleTutor | undefined => sampleTutors.find((t) => t.id === id);

/** What a client component needs about a lesson (plain data, already in the student's language). */
export function lessonView(l: LiveLesson, lang: Locale) {
  const tutor = getTutor(l.tutorId);
  return {
    id: l.id,
    topic: l.topic,
    goal: l.goal[lang],
    durationMin: l.durationMin,
    startsInMin: l.startsInMin ?? null,
    daysAgo: l.daysAgo ?? null,
    rating: l.rating ?? null,
    note: l.note?.[lang] ?? null,
    homework: l.homework?.[lang] ?? null,
    mistakes: l.mistakes ?? [],
    recording: l.recording ?? false,
    slides: l.slides ?? [],
    vocab: (l.vocab ?? []).map((v) => ({ en: v.en, tr: v.tr[lang] })),
    tutor: { id: l.tutorId, name: tutor?.name ?? "—" },
    /** Real lessons only (from the API): exact start time and whether I am the student or the tutor. */
    startsAt: null as string | null,
    myRole: "student" as "student" | "tutor",
    /** Real lessons: the plan the tutor picked (null = none yet). */
    plan: null as { id: string; title: string; courseLessonId?: string | null } | null,
    /** Real lessons: price and how the student pays the tutor (directly, via Kaspi). */
    payment: null as BookingPayment | null,
    status: null as BookingStatus | null,
    lateCancel: false,
    /** Real lessons: the student's rating (both see it) and whether the student may still rate. */
    ratingFull: null as Booking["rating"] | null,
    canRate: false,
    quiz: null as Booking["quiz"] | null,
  };
}

export type LessonView = ReturnType<typeof lessonView>;

/** The demo lesson — also the starting point for "start from an example" in the plan builder. */
export const SAMPLE_PLAN_LESSON = liveLessons[0];

/** Topic shown for a real lesson whose tutor has not picked a plan yet. */
const NO_PLAN_TOPIC = { ru: "Урок с преподавателем", kk: "Мұғаліммен сабақ" };

/** A real booking from the API. `tutor` is the other person in the lesson. Slides and words come with the plan. */
export function bookingLessonView(b: Booking, lang: Locale, now = Date.now()): LessonView {
  const base = lessonView(SAMPLE_PLAN_LESSON, lang);
  const start = new Date(b.startsAt).getTime();
  const ended = !["booked", "in_progress"].includes(b.status) || now > new Date(b.room.closesAt).getTime();
  return {
    ...base,
    id: b.id,
    topic: b.plan?.title ?? NO_PLAN_TOPIC[lang],
    goal: "",
    slides: [],
    vocab: [],
    durationMin: Math.round((new Date(b.endsAt).getTime() - start) / 60_000),
    startsInMin: ended ? null : Math.ceil((start - now) / 60_000),
    daysAgo: ended ? Math.max(0, Math.floor((now - start) / 86_400_000)) : null,
    rating: b.rating?.stars ?? null,
    note: null,
    homework: null,
    mistakes: [],
    recording: b.recording.allowed,
    tutor: { id: b.counterpart.id, name: b.counterpart.displayName || "—" },
    startsAt: b.startsAt,
    myRole: b.myRole,
    plan: b.plan,
    payment: b.payment,
    status: b.status,
    lateCancel: b.lateCancel,
    ratingFull: b.rating,
    canRate: b.canRate,
    quiz: b.quiz,
  };
}

/** Puts a plan's title, goal, slides and words into a lesson view. */
export function withPlan(v: LessonView, plan: ApiLessonPlan | null): LessonView {
  if (!plan) return v;
  const c = plan.content;
  return { ...v, topic: plan.title, goal: c.goal, slides: c.slides, vocab: c.vocab };
}

/** The demo plan in one language, as plan-builder content ("start from an example"). */
export function samplePlanContent(lang: Locale): { title: string; content: LessonPlanContent } {
  const l = SAMPLE_PLAN_LESSON;
  const p = l.plan!;
  return {
    title: l.topic,
    content: {
      goal: l.goal[lang],
      stages: p.stages.map((s) => ({ say: [...s.say], student: s.student[lang], keys: [...s.keys] })),
      slides: (l.slides ?? []).map((s) => ({ title: s.title, lines: [...s.lines] })),
      vocab: (l.vocab ?? []).map((v) => ({ en: v.en, tr: v.tr[lang] })),
      checklist: p.checklist.map((c) => c[lang]),
      homework: p.homework.map((c) => c[lang]),
    },
  };
}

/** An empty plan body: 5 empty stages. */
export const emptyPlanContent = (): LessonPlanContent => ({
  goal: "",
  stages: Array.from({ length: 5 }, () => ({ say: [], student: "", keys: [] })),
  slides: [],
  vocab: [],
  checklist: [],
  homework: [],
});

/** Tutor's view of a lesson: the plan and the student card in the tutor's language. */
export function tutorView(l: LiveLesson, lang: Locale) {
  const p = l.plan;
  return {
    ...lessonView(l, lang),
    stages: (p?.stages ?? []).map((s) => ({ say: s.say, student: s.student[lang], keys: s.keys })),
    student: p
      ? {
          name: p.student.name,
          level: p.student.level,
          goal: p.student.goal[lang],
          mistakes: p.student.mistakes.map((m) => m[lang]),
          typical: p.student.typical.map((m) => m[lang]),
        }
      : null,
    checklist: (p?.checklist ?? []).map((c) => c[lang]),
    homework: (p?.homework ?? []).map((c) => c[lang]),
    games: (p?.games ?? []).map((c) => c[lang]),
    /** From AI-made plans (API 0.18.0): shown to the tutor at «new topic» and «practice». */
    grammar: null as LessonPlanContent["grammar"] | null,
    exercises: [] as NonNullable<LessonPlanContent["exercises"]>,
  };
}

export type TutorLessonView = ReturnType<typeof tutorView>;
