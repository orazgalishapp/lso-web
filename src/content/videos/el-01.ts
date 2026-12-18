import type { LessonVideo } from "./types";

/**
 * Pilot videos for Elementary block 1 «Мои люди» (EL-01-01 … EL-01-06), written 2026-12-18.
 * The story lines come from the lessons themselves. Kazakh captions are a draft (to check by a native speaker).
 */
export const EL_01_VIDEOS: LessonVideo[] = [
  {
    lessonId: "EL-01-01",
    title: "Who Is She?",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "Who Is She?", l1: { ru: "Говорим о родственниках и о том, чей это человек", kk: "Туыстар туралы және бұл кімнің адамы екенін айтамыз" } }] },
      {
        heading: { ru: "Кто это?", kk: "Бұл кім?" },
        steps: [
          { kind: "rule", en: "{She} is my aunt.", l1: { ru: "Она — моя тётя. Женщина → she", kk: "Ол — менің апайым. Әйел → she" } },
          { kind: "rule", en: "{He} is my uncle.", l1: { ru: "Он — мой дядя. Мужчина → he", kk: "Ол — менің ағам. Ер адам → he" } },
          { kind: "rule", en: "Dana{'s} brother", l1: { ru: "'s = «чей»: брат Даны", kk: "'s = «кімнің»: Дананың ағасы" }, say: "Dana's brother" },
          { kind: "rule", en: "my mother{'s} sister = my aunt", l1: { ru: "сестра моей мамы = моя тётя", kk: "анамның апасы = менің апайым" }, say: "my mother's sister is my aunt" },
        ],
      },
      {
        heading: { ru: "Фразы урока", kk: "Сабақ фразалары" },
        steps: [
          { kind: "phrase", en: "Who is {Aliya}?", l1: { ru: "Кто такая Алия?", kk: "Әлия кім?" } },
          { kind: "phrase", en: "Dana is {Timur's} sister.", l1: { ru: "Дана — сестра Тимура.", kk: "Дана — Тимурдың қарындасы." } },
          { kind: "phrase", en: "I have got {two cousins}.", l1: { ru: "У меня двое двоюродных братьев/сестёр.", kk: "Менің екі немере туысым бар." } },
        ],
      },
      {
        heading: { ru: "История: в гостях у Даны", kk: "Оқиға: Дананың үйінде" },
        steps: [
          { kind: "line", who: "Sam", en: "Who is Aliya?", l1: { ru: "Кто такая Алия?", kk: "Әлия кім?" } },
          { kind: "line", who: "Dana", en: "She is my aunt. My mother's sister is my aunt.", l1: { ru: "Она моя тётя. Сестра мамы — моя тётя.", kk: "Ол менің апайым. Анамның апасы — менің апайым." } },
          { kind: "line", who: "Sam", en: "And who is Arman?", l1: { ru: "А кто такой Арман?", kk: "Ал Арман кім?" } },
          { kind: "line", who: "Dana", en: "He is my cousin. He is Aliya's son.", l1: { ru: "Он мой двоюродный брат. Он сын Алии.", kk: "Ол менің немере ағам. Ол — Әлияның ұлы." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Скажите по-английски: «Он — мой дядя».", kk: "Ағылшынша айтыңыз: «Ол — менің ағам»." } },
          { kind: "answer", en: "He is my uncle." },
          { kind: "ask", l1: { ru: "А теперь: «Тимур — брат Даны».", kk: "Енді: «Тимур — Дананың ағасы»." } },
          { kind: "answer", en: "Timur is Dana's brother." },
        ],
      },
    ],
  },
  {
    lessonId: "EL-01-02",
    title: "Timur Works in Astana",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "Timur Works in Astana", l1: { ru: "Где кто живёт и работает. Главное правило: he и she → глагол + s", kk: "Кім қайда тұрады және жұмыс істейді. Басты ереже: he мен she → етістік + s" } }] },
      {
        heading: { ru: "Главное правило", kk: "Басты ереже" },
        steps: [
          { kind: "rule", en: "I live in Almaty.", l1: { ru: "Я живу в Алматы.", kk: "Мен Алматыда тұрамын." } },
          { kind: "rule", en: "He live{s} in Astana.", l1: { ru: "he / she → добавляем s", kk: "he / she → s қосамыз" }, say: "He lives in Astana." },
          { kind: "rule", en: "I work → She work{s}", l1: { ru: "работаю → работает", kk: "жұмыс істеймін → жұмыс істейді" }, say: "I work. She works." },
          { kind: "rule", en: "I watch → She watch{es}", l1: { ru: "после ch, sh → es", kk: "ch, sh-тан кейін → es" }, say: "I watch. She watches." },
        ],
      },
      {
        heading: { ru: "Фразы урока", kk: "Сабақ фразалары" },
        steps: [
          { kind: "phrase", en: "I work in {an office}.", l1: { ru: "Я работаю в офисе.", kk: "Мен кеңседе жұмыс істеймін." } },
          { kind: "phrase", en: "She works in {a school}.", l1: { ru: "Она работает в школе.", kk: "Ол мектепте жұмыс істейді." } },
          { kind: "phrase", en: "He likes {coffee}.", l1: { ru: "Он любит кофе.", kk: "Ол кофені жақсы көреді." } },
        ],
      },
      {
        heading: { ru: "История: семья Даны", kk: "Оқиға: Дананың отбасы" },
        steps: [
          { kind: "line", who: "Sam", en: "Your family lives in Almaty, right?", l1: { ru: "Твоя семья живёт в Алматы, да?", kk: "Сенің отбасың Алматыда тұрады, иә?" } },
          { kind: "line", who: "Dana", en: "Yes. My mother works in a school.", l1: { ru: "Да. Мама работает в школе.", kk: "Иә. Анам мектепте жұмыс істейді." } },
          { kind: "line", who: "Sam", en: "And Timur lives in Astana.", l1: { ru: "А Тимур живёт в Астане.", kk: "Ал Тимур Астанада тұрады." } },
          { kind: "line", who: "Dana", en: "He likes coffee a lot.", l1: { ru: "Он очень любит кофе.", kk: "Ол кофені қатты жақсы көреді." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Скажите: «Она живёт в Шымкенте».", kk: "Айтыңыз: «Ол Шымкентте тұрады»." } },
          { kind: "answer", en: "She live{s} in Shymkent." },
          { kind: "ask", l1: { ru: "А теперь: «Он смотрит телевизор».", kk: "Енді: «Ол теледидар көреді»." } },
          { kind: "answer", en: "He watch{es} TV." },
        ],
      },
    ],
  },
  {
    lessonId: "EL-01-03",
    title: "My Day",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "My Day", l1: { ru: "Рассказываем о своём дне: когда встаём, идём на работу, приходим домой", kk: "Күнімізді айтамыз: қашан тұрамыз, жұмысқа барамыз, үйге келеміз" } }] },
      {
        heading: { ru: "Мой день", kk: "Менің күнім" },
        steps: [
          { kind: "time", at: "7:00", en: "I get up at seven.", l1: { ru: "Я встаю в семь.", kk: "Мен жетіде тұрамын." } },
          { kind: "time", at: "7:30", en: "I have breakfast.", l1: { ru: "Я завтракаю.", kk: "Мен таңғы ас ішемін." } },
          { kind: "time", at: "8:30", en: "I go to work.", l1: { ru: "Я иду на работу.", kk: "Мен жұмысқа барамын." } },
          { kind: "time", at: "18:00", en: "I come home at six.", l1: { ru: "Я прихожу домой в шесть.", kk: "Мен үйге алтыда келемін." } },
        ],
      },
      {
        heading: { ru: "Время: at + число", kk: "Уақыт: at + сан" },
        steps: [
          { kind: "rule", en: "I get up {at} seven.", l1: { ru: "«в семь» = at seven", kk: "«жетіде» = at seven" } },
          { kind: "rule", en: "{In the evening} I cook dinner.", l1: { ru: "вечером = in the evening", kk: "кешке = in the evening" } },
          { kind: "rule", en: "She get{s} up at six.", l1: { ru: "she → gets (правило с прошлого урока)", kk: "she → gets (өткен сабақтың ережесі)" }, say: "She gets up at six." },
        ],
      },
      {
        heading: { ru: "История: чей день раньше?", kk: "Оқиға: кімнің күні ерте?" },
        steps: [
          { kind: "line", who: "Sam", en: "Timur gets up at seven. He goes to work at nine.", l1: { ru: "Тимур встаёт в семь. Он идёт на работу в девять.", kk: "Тимур жетіде тұрады. Ол жұмысқа тоғызда барады." } },
          { kind: "line", who: "Dana", en: "My mother gets up at six!", l1: { ru: "Моя мама встаёт в шесть!", kk: "Анам алтыда тұрады!" } },
          { kind: "line", who: "Sam", en: "And you?", l1: { ru: "А ты?", kk: "Ал сен ше?" } },
          { kind: "line", who: "Dana", en: "I get up at eight. In the evening I do my homework.", l1: { ru: "Я встаю в восемь. Вечером делаю домашку.", kk: "Мен сегізде тұрамын. Кешке үй жұмысын істеймін." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Скажите, во сколько вы встаёте. Например, в шесть.", kk: "Нешеде тұратыныңызды айтыңыз. Мысалы, алтыда." } },
          { kind: "answer", en: "I get up {at six}." },
          { kind: "ask", l1: { ru: "А теперь: «Вечером я смотрю телевизор».", kk: "Енді: «Кешке мен теледидар көремін»." } },
          { kind: "answer", en: "In the evening I watch TV." },
        ],
      },
    ],
  },
  {
    lessonId: "EL-01-04",
    title: "Sam Does Not Speak Kazakh",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "Sam Does Not Speak Kazakh", l1: { ru: "Говорим, чего человек не делает: do not / does not", kk: "Адам не істемейтінін айтамыз: do not / does not" } }] },
      {
        heading: { ru: "Отрицание", kk: "Болымсыз түр" },
        steps: [
          { kind: "rule", en: "I {do not} cook.", l1: { ru: "I / you / we / they → do not", kk: "I / you / we / they → do not" } },
          { kind: "rule", en: "He {does not} speak Kazakh.", l1: { ru: "he / she → does not", kk: "he / she → does not" } },
          { kind: "rule", en: "He does not {speak}.", l1: { ru: "после does not глагол без s: speak, а не speaks", kk: "does not-тан кейін етістік s-сіз: speaks емес, speak" }, say: "He does not speak. No s after does not." },
          { kind: "rule", en: "I {am not} from Astana.", l1: { ru: "а с am / is / are → просто not", kk: "ал am / is / are-мен → тек not" } },
        ],
      },
      {
        heading: { ru: "Фразы урока", kk: "Сабақ фразалары" },
        steps: [
          { kind: "phrase", en: "She does not speak {English}.", l1: { ru: "Она не говорит по-английски.", kk: "Ол ағылшынша сөйлемейді." } },
          { kind: "phrase", en: "We do not live {in Astana}.", l1: { ru: "Мы не живём в Астане.", kk: "Біз Астанада тұрмаймыз." } },
          { kind: "phrase", en: "He likes football, {but} he does not speak Kazakh.", l1: { ru: "Он любит футбол, но не говорит по-казахски.", kk: "Ол футболды жақсы көреді, бірақ қазақша сөйлемейді." } },
        ],
      },
      {
        heading: { ru: "История: правда или нет?", kk: "Оқиға: рас па, жоқ па?" },
        steps: [
          { kind: "line", who: "Dana", en: "Sam, you do not speak Kazakh, right?", l1: { ru: "Сэм, ты не говоришь по-казахски, да?", kk: "Сэм, сен қазақша сөйлемейсің, иә?" } },
          { kind: "line", who: "Sam", en: "No. I do not speak Kazakh. I speak a little Russian.", l1: { ru: "Нет. По-казахски не говорю. Немного говорю по-русски.", kk: "Жоқ. Қазақша сөйлемеймін. Орысша сәл сөйлеймін." } },
          { kind: "line", who: "Dana", en: "Timur does not cook. He buys food!", l1: { ru: "Тимур не готовит. Он покупает еду!", kk: "Тимур тамақ пісірмейді. Ол тамақ сатып алады!" } },
          { kind: "line", who: "Sam", en: "I am not from London. I am from Manchester.", l1: { ru: "Я не из Лондона. Я из Манчестера.", kk: "Мен Лондоннан емеспін. Мен Манчестерденмін." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Скажите: «Она не готовит».", kk: "Айтыңыз: «Ол тамақ пісірмейді»." } },
          { kind: "answer", en: "She {does not} cook." },
          { kind: "ask", l1: { ru: "А теперь: «Я не из Алматы».", kk: "Енді: «Мен Алматыдан емеспін»." } },
          { kind: "answer", en: "I {am not} from Almaty." },
        ],
      },
    ],
  },
  {
    lessonId: "EL-01-05",
    title: "Mum, This Is Sam",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "Mum, This Is Sam", l1: { ru: "Знакомим людей, спрашиваем «как дела?» и прощаемся", kk: "Адамдарды таныстырамыз, «қалайсыз?» деп сұраймыз және қоштасамыз" } }] },
      {
        heading: { ru: "Как знакомить", kk: "Қалай таныстыру керек" },
        steps: [
          { kind: "rule", en: "Mum, {this is} Sam.", l1: { ru: "Мама, это Сэм. (не «he is Sam»)", kk: "Апа, бұл — Сэм. («he is Sam» емес)" } },
          { kind: "rule", en: "He is my {colleague}.", l1: { ru: "Он мой коллега.", kk: "Ол менің әріптесім." } },
          { kind: "rule", en: "Nice to meet you. — Nice to meet you {too}.", l1: { ru: "Приятно познакомиться. — Мне тоже.", kk: "Танысқаныма қуаныштымын. — Мен де." } },
        ],
      },
      {
        heading: { ru: "Как дела?", kk: "Қалайсыз?" },
        steps: [
          { kind: "phrase", en: "How are you?", l1: { ru: "Как дела?", kk: "Қалайсыз?" } },
          { kind: "phrase", en: "Fine, thanks. {And you?}", l1: { ru: "Хорошо, спасибо. А у вас?", kk: "Жақсы, рақмет. Өзіңіз ше?" } },
          { kind: "phrase", en: "See you later!", l1: { ru: "Увидимся!", kk: "Кейін көрісеміз!" } },
        ],
      },
      {
        heading: { ru: "История: Тимур привёл гостя", kk: "Оқиға: Тимур қонақ әкелді" },
        steps: [
          { kind: "line", who: "Timur", en: "Hi, Mum! How are you?", l1: { ru: "Привет, мам! Как ты?", kk: "Сәлем, апа! Қалайсыз?" } },
          { kind: "line", who: "Saule", en: "Fine, thanks. And you?", l1: { ru: "Хорошо, спасибо. А ты?", kk: "Жақсы, рақмет. Өзің ше?" } },
          { kind: "line", who: "Timur", en: "Good! Mum, this is Sam. He is my colleague.", l1: { ru: "Хорошо! Мама, это Сэм. Он мой коллега.", kk: "Жақсы! Апа, бұл — Сэм. Ол менің әріптесім." } },
          { kind: "line", who: "Saule", en: "Hello, Sam. Nice to meet you.", l1: { ru: "Здравствуй, Сэм. Приятно познакомиться.", kk: "Сәлем, Сэм. Танысқаныма қуаныштымын." } },
          { kind: "line", who: "Sam", en: "Nice to meet you too.", l1: { ru: "Мне тоже приятно.", kk: "Мен де қуаныштымын." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Познакомьте друга Армана с мамой.", kk: "Досыңыз Арманды анаңызбен таныстырыңыз." } },
          { kind: "answer", en: "Mum, this is Arman. He is my friend." },
          { kind: "ask", l1: { ru: "Вам говорят «Nice to meet you». Ответьте.", kk: "Сізге «Nice to meet you» дейді. Жауап беріңіз." } },
          { kind: "answer", en: "Nice to meet you {too}." },
        ],
      },
    ],
  },
  {
    lessonId: "EL-01-06",
    title: "My Birthday Is on the Fifteenth",
    scenes: [
      { heading: { ru: "Урок", kk: "Сабақ" }, steps: [{ kind: "title", en: "My Birthday Is on the Fifteenth", l1: { ru: "Даты: «пятое мая», «двадцать второе марта» и праздники", kk: "Күндер: «бесінші мамыр», «жиырма екінші наурыз» және мерекелер" } }] },
      {
        heading: { ru: "Порядковые числа", kk: "Реттік сандар" },
        steps: [
          { kind: "rule", en: "1 → fir{st} · 2 → seco{nd} · 3 → thi{rd}", l1: { ru: "первое, второе, третье — особые", kk: "бірінші, екінші, үшінші — ерекше" }, say: "first, second, third" },
          { kind: "rule", en: "5 → fif{th} · 8 → eigh{th} · 15 → fifteen{th}", l1: { ru: "остальные → th", kk: "қалғандары → th" }, say: "fifth, eighth, fifteenth" },
          { kind: "rule", en: "22 → twenty-seco{nd}", l1: { ru: "двадцать второе", kk: "жиырма екінші" }, say: "twenty-second" },
        ],
      },
      {
        heading: { ru: "Как сказать дату", kk: "Күнді қалай айтамыз" },
        steps: [
          { kind: "phrase", en: "It is {the} fifth {of} May.", l1: { ru: "Сегодня пятое мая. (the … of …)", kk: "Бүгін бесінші мамыр. (the … of …)" } },
          { kind: "phrase", en: "My birthday is {on} the fifteenth of September.", l1: { ru: "Мой день рождения — пятнадцатого сентября. (on + дата)", kk: "Менің туған күнім — он бесінші қыркүйек. (on + күн)" } },
          { kind: "phrase", en: "When is Nauryz?", l1: { ru: "Когда Наурыз?", kk: "Наурыз қашан?" } },
        ],
      },
      {
        heading: { ru: "История: скоро Наурыз", kk: "Оқиға: Наурыз жақында" },
        steps: [
          { kind: "line", who: "Sam", en: "What is the date today?", l1: { ru: "Какое сегодня число?", kk: "Бүгін нешесі?" } },
          { kind: "line", who: "Dana", en: "It is the twentieth of March. Nauryz is soon!", l1: { ru: "Двадцатое марта. Скоро Наурыз!", kk: "Жиырмасыншы наурыз. Наурыз жақында!" } },
          { kind: "line", who: "Sam", en: "When is Nauryz?", l1: { ru: "Когда Наурыз?", kk: "Наурыз қашан?" } },
          { kind: "line", who: "Dana", en: "It is on the twenty-second of March.", l1: { ru: "Двадцать второго марта.", kk: "Жиырма екінші наурызда." } },
        ],
      },
      {
        heading: { ru: "Ваша очередь", kk: "Сіздің кезегіңіз" },
        steps: [
          { kind: "ask", l1: { ru: "Скажите: «Мой день рождения — восьмого марта».", kk: "Айтыңыз: «Менің туған күнім — сегізінші наурыз»." } },
          { kind: "answer", en: "My birthday is on the eighth of March." },
          { kind: "ask", l1: { ru: "Спросите, какое сегодня число.", kk: "Бүгін нешесі екенін сұраңыз." } },
          { kind: "answer", en: "What is the date today?" },
        ],
      },
    ],
  },
];

export const LESSON_VIDEOS: Record<string, (typeof EL_01_VIDEOS)[number]> = Object.fromEntries(EL_01_VIDEOS.map((v) => [v.lessonId, v]));
