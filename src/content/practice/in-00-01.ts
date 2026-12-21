import type { LessonPracticeContent } from "./types";

/** «How Was Your Summer?» — the first lesson with written practice. Kazakh text is a draft (to check by a native speaker). */
export const IN_00_01: LessonPracticeContent = {
  lessonId: "IN-00-01",
  goal: {
    ru: "Сегодня вы научитесь рассказывать о лете: что делали, что запомнилось и чего не ожидали.",
    kk: "Бүгін жаз туралы айтып үйренесіз: не істедіңіз, не есте қалды және не күтпеген едіңіз.",
  },
  story: [
    { ru: "Дана! Ты вернулась! Ты делала что-нибудь интересное летом?", kk: "Дана! Қайтып келдің бе! Жазда қызықты бірдеңе істедің бе?" },
    { ru: "Я работала с туристами Эрика на Алтае. Каждое утро мы брали байдарки напрокат и плавали вокруг озера.", kk: "Мен Алтайда Эриктің туристерімен жұмыс істедім. Күн сайын таңертең байдарка жалға алып, көлді айналып жүздік." },
    { ru: "Звучит здорово. А что запомнилось больше всего?", kk: "Керемет екен. Ең есте қалғаны не болды?" },
    { ru: "Больше всего запомнился рассвет с вершины горы — мы встречали его с группой из Германии.", kk: "Ең есте қалғаны — Германиядан келген топпен тау басынан күннің шығуын көру." },
    { ru: "А ты?", kk: "Ал сен ше?" },
    { ru: "Если честно, ничего особенного — ночные смены в больнице. Было не так спокойно, как я ожидала!", kk: "Шынымды айтсам, ерекше ештеңе істемедім — ауруханада түнгі кезекшілік. Мен күткендей тыныш болмады!" },
  ],
  phrases: [
    { en: "Did you do anything exciting over the summer?", l1: { ru: "Ты делал что-нибудь интересное за лето?", kk: "Жазда қызықты бірдеңе істедің бе?" } },
    { en: "We hired a kayak and went round the lake.", l1: { ru: "Мы взяли байдарку напрокат и проплыли вокруг озера.", kk: "Біз байдарка жалға алып, көлді айналып шықтық." } },
    { en: "The highlight was watching the sunrise.", l1: { ru: "Самым ярким моментом был рассвет.", kk: "Ең есте қалған сәт — күннің шығуын көру." } },
    { en: "To be honest, I didn't get up to much.", l1: { ru: "Если честно, ничего особенного не делал.", kk: "Шынымды айтсам, ерекше ештеңе істемедім." } },
    { en: "It wasn't as relaxing as I'd expected.", l1: { ru: "Было не так спокойно, как я ожидал.", kk: "Мен күткендей тыныш болмады." } },
  ],
  steps: {
    understand: [
      {
        kind: "choice",
        ask: { ru: "Кто провёл лето без приключений?", kk: "Кім жазды оқиғасыз өткізді?" },
        options: [
          { text: "Dana", why: { ru: "Дана как раз была на Алтае: байдарки, горы, туристы.", kk: "Дана Алтайда болды: байдарка, тау, туристер." } },
          { text: "Madina", ok: true, why: { ru: "I didn't get up to much = ничего особенного не делала.", kk: "I didn't get up to much = ерекше ештеңе істемедім." } },
        ],
      },
      {
        kind: "choice",
        ask: { ru: "Что Дана делала каждое утро?", kk: "Дана күн сайын таңертең не істеді?" },
        options: [
          { text: { ru: "Встречала рассвет на вершине", kk: "Тау басында күннің шығуын көрді" }, why: { ru: "Рассвет был один раз — это её лучший момент (the highlight).", kk: "Бұл бір рет болды — оның ең жақсы сәті (the highlight)." } },
          { text: { ru: "Работала в больнице", kk: "Ауруханада жұмыс істеді" }, why: { ru: "В больнице работала Мадина.", kk: "Ауруханада Мадина жұмыс істеді." } },
          { text: { ru: "Плавала на байдарке вокруг озера", kk: "Байдаркамен көлді айналып жүзді" }, ok: true, why: { ru: "We hired kayaks and went round the lake every morning.", kk: "We hired kayaks and went round the lake every morning." } },
        ],
      },
      {
        kind: "choice",
        ask: { ru: "Мадина говорит: «It wasn't as relaxing as I'd expected». Что это значит?", kk: "Мадина: «It wasn't as relaxing as I'd expected» дейді. Бұл нені білдіреді?" },
        options: [
          { text: { ru: "Она ждала спокойное лето, а оно оказалось утомительным", kk: "Ол тыныш жаз күтті, бірақ шаршатты" }, ok: true, why: { ru: "wasn't as … as I'd expected = было меньше, чем я ждала.", kk: "wasn't as … as I'd expected = мен күткеннен аз болды." } },
          { text: { ru: "Лето было спокойнее, чем она ждала", kk: "Жаз ол күткеннен тыныш болды" }, why: { ru: "Наоборот. «Спокойнее» было бы: It was more relaxing than I'd expected.", kk: "Керісінше. «Тынышырақ» — It was more relaxing than I'd expected." } },
          { text: { ru: "Всё прошло, как она и думала", kk: "Бәрі ол ойлағандай болды" }, why: { ru: "Тогда без отрицания: It was as relaxing as I'd expected.", kk: "Онда болымсыз түрі болмас еді: It was as relaxing as I'd expected." } },
        ],
      },
    ],
    choose: [
      {
        kind: "choice",
        ask: { ru: "Вы ждали спокойный отдых, но везде было шумно. Что скажете?", kk: "Сіз тыныш демалыс күттіңіз, бірақ бәрі шулы болды. Не дейсіз?" },
        gap: "It wasn't as ___ as I'd expected.",
        options: [
          { text: "relaxing", ok: true, why: { ru: "Отдых был не таким спокойным, как вы ждали.", kk: "Демалыс сіз күткендей тыныш болмады." } },
          { text: "crowded", why: { ru: "Это значит, что людей было меньше, чем вы ждали.", kk: "Бұл адам сіз күткеннен аз болды дегенді білдіреді." } },
        ],
      },
      {
        kind: "choice",
        ask: { ru: "Вы всё лето были дома, ничего особенного. Друг спрашивает, как прошло лето.", kk: "Жаз бойы үйде болдыңыз, ерекше ештеңе жоқ. Досыңыз жаз қалай өтті деп сұрайды." },
        gap: "To be honest, I didn't ___ to much.",
        options: [
          { text: "wake up", why: { ru: "wake up — просыпаться. Вы бы сказали что-то про сон.", kk: "wake up — ояну. Бұл ұйқы туралы." } },
          { text: "get up", ok: true, why: { ru: "get up to something = чем-то заниматься. Утром тоже get up, но здесь смысл другой.", kk: "get up to something = бірдеңемен айналысу. Таңертең де get up, бірақ мұнда мағынасы басқа." } },
          { text: "grow up", why: { ru: "grow up — взрослеть.", kk: "grow up — есею." } },
        ],
      },
      {
        kind: "choice",
        ask: { ru: "Концерт запомнился вам больше всего.", kk: "Сізге концерт бәрінен де есте қалды." },
        gap: "The ___ of my summer was the concert.",
        options: [
          { text: "problem", why: { ru: "Так вы скажете, что концерт испортил лето.", kk: "Бұлай десеңіз, концерт жазды бүлдірді деген болады." } },
          { text: "plan", why: { ru: "План — это то, что вы собирались сделать, а не лучший момент.", kk: "Жоспар — істемек болған нәрсе, ең жақсы сәт емес." } },
          { text: "highlight", ok: true, why: { ru: "the highlight = самый яркий момент.", kk: "the highlight = ең жарқын сәт." } },
        ],
      },
      {
        kind: "choice",
        ask: { ru: "Вы взяли велосипеды на день, а вечером вернули.", kk: "Велосипедтерді бір күнге алып, кешке қайтардыңыз." },
        gap: "We ___ bikes for the day.",
        options: [
          { text: "hired", ok: true, why: { ru: "hire = взять напрокат. В США чаще говорят rent.", kk: "hire = жалға алу. АҚШ-та көбіне rent дейді." } },
          { text: "bought", why: { ru: "bought — купили. Тогда возвращать не нужно.", kk: "bought — сатып алдық. Онда қайтару керек емес." } },
          { text: "borrowed", why: { ru: "borrow — взять у знакомых бесплатно. За прокат платят, поэтому hired.", kk: "borrow — таныстан тегін алу. Жалға ақы төленеді, сондықтан hired." } },
        ],
      },
    ],
    build: [
      {
        kind: "build",
        ask: { ru: "Спросите друга, делал ли он летом что-нибудь интересное.", kk: "Досыңыздан жазда қызықты бірдеңе істеді ме деп сұраңыз." },
        tiles: ["over", "anything", "did", "the summer", "you", "exciting", "do"],
        answer: "Did you do anything exciting over the summer?",
        also: ["Over the summer did you do anything exciting?"],
        hint: { ru: "Вопрос начинается с did, потом кто и что делал: Did you do…", kk: "Сұрақ did сөзінен басталады, содан кейін кім және не істеді: Did you do…" },
        tag: "word_order",
      },
      {
        kind: "build",
        ask: { ru: "Расскажите: вы взяли байдарку напрокат и проплыли вокруг озера.", kk: "Айтыңыз: байдарка жалға алып, көлді айналып шықтыңыз." },
        tiles: ["went", "a kayak", "round", "we", "and", "the lake", "hired"],
        answer: "We hired a kayak and went round the lake.",
        hint: { ru: "Сначала взяли напрокат, потом поплыли: We hired… and went…", kk: "Алдымен жалға алдық, сосын жүздік: We hired… and went…" },
        tag: "word_order",
      },
      {
        kind: "build",
        ask: { ru: "Вы боялись жары, но было терпимо. Одно слово лишнее!", kk: "Ыстықтан қорықтыңыз, бірақ онша болмады. Бір сөз артық!" },
        tiles: ["as", "expected", "than", "it", "hot", "I'd", "wasn't", "as"],
        answer: "It wasn't as hot as I'd expected.",
        hint: { ru: "as стоит с двух сторон: as hot as. Слово than нужно только после hotter.", kk: "as екі жағында тұрады: as hot as. Than тек hotter сөзінен кейін керек." },
        tag: "word_order",
      },
    ],
    fix: [
      {
        kind: "fix",
        ask: { ru: "Так часто говорят те, кто думает по-русски. Исправьте.", kk: "Орысша не қазақша ойлайтындар жиі осылай айтады. Түзетіңіз." },
        wrong: "I didn't do nothing.",
        accept: ["I didn't do anything.", "I didn't do much.", "I did nothing.", "I didn't do anything special.", "I didn't get up to much.", "I didn't get up to anything."],
        still: "did not .*\\b(nothing|nobody|nowhere)\\b",
        hint: { ru: "didn't — это уже «не». Второе отрицание nothing лишнее.", kk: "didn't — бұл болымсыздық. Екінші болымсыз сөз nothing артық." },
        why: { ru: "В английском только одно отрицание: didn't … anything.", kk: "Ағылшын тілінде тек бір болымсыздық: didn't … anything." },
        tag: "negation",
      },
      {
        kind: "fix",
        ask: { ru: "«Взять в прокат» дословно не переводится. Исправьте.", kk: "«Жалға алу» сөзбе-сөз аударылмайды. Түзетіңіз." },
        wrong: "We took a kayak in rent.",
        accept: ["We hired a kayak.", "We rented a kayak.", "We hired the kayak.", "We rented the kayak."],
        still: "\\b(in|on|for) rent\\b",
        hint: { ru: "Нужен один глагол: h_____ или r_____.", kk: "Бір ғана етістік керек: h_____ немесе r_____." },
        why: { ru: "Взять напрокат = hire или rent, без took.", kk: "Жалға алу = hire немесе rent, took керек емес." },
        tag: "vocabulary",
      },
      {
        kind: "fix",
        ask: { ru: "Вы рассказываете о лучшем моменте. Исправьте одно слово.", kk: "Ең жақсы сәт туралы айтып тұрсыз. Бір сөзді түзетіңіз." },
        wrong: "The highlight was watch the sunrise.",
        accept: ["The highlight was watching the sunrise.", "The highlight was to watch the sunrise."],
        still: "\\bwas watch\\b",
        hint: { ru: "После was действие превращается в «дело»: добавьте -ing.", kk: "was сөзінен кейін әрекетке -ing қосылады." },
        why: { ru: "The highlight was + действие с -ing: watching, swimming, meeting.", kk: "The highlight was + -ing бар әрекет: watching, swimming, meeting." },
        tag: "verb_form",
      },
    ],
    talk: [
      {
        kind: "talk",
        question: "What was the highlight of your summer?",
        ask: { ru: "Теперь о вас! Если лето было тихим, вспомните любой отпуск или выходные.", kk: "Енді өзіңіз туралы! Жаз тыныш өтсе, кез келген демалысты еске алыңыз." },
        minWords: 4,
        target: "\\bhighlight\\b.*\\b(was|were|is)\\b",
        nudge: { ru: "Я вас понимаю. Попробуйте начать с фразы урока: The highlight was…", kk: "Түсініп тұрмын. Сабақ фразасынан бастап көріңіз: The highlight was…" },
        model: "The highlight was swimming in Lake Kaindy with my cousins.",
      },
      {
        kind: "talk",
        question: "Did you do anything else over the summer?",
        ask: { ru: "Напишите 2–3 предложения: где были, с кем, что делали.", kk: "2–3 сөйлем жазыңыз: қайда болдыңыз, кіммен, не істедіңіз." },
        minWords: 9,
        model: "Yes, we went to Burabay for a week. We hired bikes and went round the lake. In August I didn't get up to much.",
      },
      {
        kind: "talk",
        question: "Was it as relaxing as you'd expected?",
        ask: { ru: "Сравните с тем, чего вы ждали. Подойдёт любое слово: relaxing, hot, expensive, crowded…", kk: "Күткеніңізбен салыстырыңыз. Кез келген сөз жарайды: relaxing, hot, expensive, crowded…" },
        minWords: 5,
        target: "\\b(as|so) [a-z]+ as\\b|\\bthan\\b",
        nudge: { ru: "Хорошо. А теперь сравните: It wasn't as … as I'd expected.", kk: "Жақсы. Енді салыстырыңыз: It wasn't as … as I'd expected." },
        rules: [
          {
            find: "\\bas ([a-z]+) than\\b",
            fix: "as $1 as",
            why: { ru: "as … as — всегда парой. Than нужно после more или -er.", kk: "as … as әрқашан жұп. Than — more немесе -er сөзінен кейін." },
            tag: "word_order",
          },
        ],
        model: "It wasn't as relaxing as I'd expected, because the hotel was full of children.",
      },
    ],
  },
};
