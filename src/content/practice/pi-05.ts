import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const HAS = "has to + be + какой. || has to + be + қандай.";
const HARD = "Прилагательное: hard-working. || Сын есім: hard-working.";
const LOOK = "look for — искать. || look for — іздеу.";
const PROB = "will probably, но probably won't. || will probably, бірақ probably won't.";
const EVID = "Признаки видны уже сейчас: going to. || Белгісі қазір көрініп тұр: going to.";
const FWD = "look forward to + -ing: здесь to — предлог. || look forward to + -ing: мұнда to — предлог.";
const EXP = "experience in + -ing. || experience in сөзінен кейін -ing.";
const APPLY = "Начало письма: I'm writing to apply for… || Хаттың басы: I'm writing to apply for…";

/** Pre-Intermediate, topic 5 «Work and the Future». */
export const PI_05 = [
  lesson(
    "PI-05-01",
    "Сегодня вы научитесь говорить о профессиях: какие качества нужны и что человек делает на работе. || Бүгін мамандықтар туралы айтуды үйренесіз: қандай қасиеттер керек және адам жұмыста не істейді.",
    [
      "Эрик, компании нужен новый гид на лето. Какие качества нужны хорошему гиду? || Эрик, компанияға жазға жаңа гид керек. Жақсы гидке қандай қасиеттер керек?",
      "Хороший гид должен быть терпеливым. Туристы задают один и тот же вопрос десять раз! || Жақсы гид шыдамды болуы керек. Туристер бір сұрақты он рет қояды!",
      "А гибким? || Ал икемді ше?",
      "Да: в горах планы меняются каждый день. И честным: если погода плохая, так и говоришь. || Иә: тауда жоспар күнде өзгереді. Адал да болуы керек: ауа райы жаман болса, солай айтасың.",
      "Что гид делает вечером? || Гид кешке не істейді?",
      "Гид показывает туристам лагерь, готовит и рассказывает истории. Я хочу работать с людьми, поэтому и люблю эту работу. || Гид туристерге лагерьді көрсетеді, тамақ пісіреді, әңгіме айтады. Мен адамдармен жұмыс істегім келеді, сондықтан бұл жұмысты жақсы көремін.",
    ],
    [
      "A good guide has to be patient. :: Хороший гид должен быть терпеливым. || Жақсы гид шыдамды болуы керек.",
      "I'm flexible and hard-working. :: Я гибкий (гибкая) и трудолюбивый (трудолюбивая). || Мен икемді әрі еңбекқормын.",
      "I'd like to work with people. :: Я хотел(а) бы работать с людьми. || Адамдармен жұмыс істегім келеді.",
      "What does a guide do? :: Чем занимается гид? || Гид не істейді?",
      "A guide shows tourists around. :: Гид показывает туристам местность. || Гид туристерге жер көрсетеді.",
    ],
    {
      understand: [
        q("Why does a guide have to be patient?", "Tourists ask the same question many times :: «Tourists ask the same question ten times!»", "The mountains are high :: Эрик говорит о вопросах туристов. || Эрик туристердің сұрақтары туралы айтады.", "The work starts early :: Об этом Эрик не говорит. || Эрик бұл туралы айтпайды."),
        q("Why is it important to be flexible?", "Plans often change :: «Plans change every day in the mountains.»", "The pay is low :: О зарплате никто не говорит. || Жалақы туралы ешкім айтпайды.", "Tourists are angry :: Дело в планах. || Мәселе жоспарда."),
        q("What does a guide do in the evening?", "Cooks and tells stories :: «…cooks, and tells stories.»", "Goes home :: Гид остаётся в лагере. || Гид лагерьде қалады.", "Writes reports :: Гид готовит и рассказывает истории. || Гид тамақ пісіреді, әңгіме айтады."),
      ],
      choose: [
        gap("Назовите качество врача. || Дәрігердің қасиетін айтыңыз.", "A doctor has to ___ calm.", `be :: ${HAS}`, `– :: ${HAS}`, `is :: ${HAS}`),
        gap("Вы много и хорошо работаете. || Сіз көп әрі жақсы жұмыс істейсіз.", "I'm ___.", `hard-working :: ${HARD}`, `hard-work :: ${HARD}`, "hardworker :: Два слова и артикль: a hard worker. || Екі сөз және артикль: a hard worker."),
        gap("Спросите о профессии. || Мамандық туралы сұраңыз.", "What does an accountant ___?", `do :: ${W.does}`, `does :: ${W.does}`, "doing :: После does глагол в начальной форме. || does сөзінен кейін етістік бастапқы түрде."),
        gap("Вы любите общаться. || Сіз қарым-қатынасты ұнатасыз.", "I'd like to work with ___.", "people :: people — уже «люди», без -s. || people — «адамдар» дегеннің өзі, -s-сіз.", "peoples :: people без -s. || people -s-сіз.", "a people :: people — много людей, без a. || people — көп адам, a-сыз."),
      ],
      build: [
        build("Назовите качество хорошего водителя. || Жақсы жүргізушінің қасиетін айтыңыз.", "A|good|driver|has|to|be|careful.", HAS),
        build("Спросите, чем занимается менеджер. || Менеджер не істейтінін сұраңыз.", "What|does|a|manager|do|every day?", W.does, { extra: ["is"] }),
        build("Расскажите о себе на собеседовании. || Сұхбатта өзіңіз туралы айтыңыз.", "I'm|patient|and|I'd|like|to work|with children.", "I'd like to — я хотел(а) бы. || I'd like to — қалар едім."),
      ],
      fix: [
        fix("A good guide has to patient.", ["A good guide has to be patient."], /\bto patient\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", HAS, "to_be"),
        fix("What does a guide does?", ["What does a guide do?"], /\bguide does\b/, "Измените последнее слово. || Соңғы сөзді өзгертіңіз.", W.does, "questions"),
        fix("A guide show tourists around.", ["A guide shows tourists around."], /\bguide show\b/, "Гид — это he или she. || Гид — he немесе she.", W.s, "present_simple"),
      ],
      talk: [
        talk("What's your job, or what job would you like? What do you do there?", "I'm a … I …", "I'm a nurse. I help doctors and talk to patients every day.", 8, undefined, [
          rule(/\bI(?:'m| am) (nurse|doctor|teacher|driver|manager|student|cook|guide|lawyer|programmer)\b/, "I'm a $1", W.job, "articles"),
          rule(/\bwith peoples\b/, "with people", "people без -s. || people -s-сіз.", "vocabulary"),
        ]),
        talk("What qualities does a good teacher need?", "A good teacher has to be …", "A good teacher has to be patient, kind and a bit funny.", 8, /\b(has|have) to be\b|\bneeds?\b/, [rule(/\b(has|have) to (patient|kind|honest|flexible|calm|friendly|clever|smart|funny|strong|careful)\b/, "$1 to be $2", HAS, "to_be")]),
        talk("What are you like at work or at school?", "I'm … and …", "I'm hard-working and flexible, but I'm not very patient.", 6, undefined, [rule(/\bI(?:'m| am) (?:a )?(hard-?work|hardworker|hard work)\b/, "I'm hard-working", HARD, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-05-02",
    "Сегодня вы научитесь говорить об условиях работы: long hours, well-paid, part-time, a day off. || Бүгін жұмыс жағдайы туралы айтуды үйренесіз: long hours, well-paid, part-time, a day off.",
    [
      "Тимур, у тебя усталый вид. || Тимур, шаршаған көрінесің.",
      "В этом месяце я работаю допоздна: сдача проекта на следующей неделе. || Осы айда ұзақ жұмыс істеймін: жобаны тапсыру келесі аптада.",
      "Хотя бы хорошо платят? || Ең болмаса, жақсы төлей ме?",
      "Платят хорошо, но работа нервная. || Жақсы төлейді, бірақ жүйкеге тиеді.",
      "Возьми выходной! Сходи в поход. || Бір күн демалыс ал! Жорыққа бар.",
      "Ладно. В пятницу возьму выходной. А Дана ищет подработку, есть идеи? || Жарайды. Жұмада демалыс аламын. Ал Дана жарты күндік жұмыс іздеп жүр, идея бар ма?",
    ],
    [
      "I'm going to take a day off on Friday. :: В пятницу я возьму выходной. || Жұмада бір күн демалыс аламын.",
      "She works long hours. :: Она работает допоздна. || Ол ұзақ жұмыс істейді.",
      "Is it well-paid? :: Там хорошо платят? || Онда жақсы төлей ме?",
      "It's well-paid, but it's stressful. :: Платят хорошо, но работа нервная. || Жақсы төлейді, бірақ жүйкеге тиеді.",
      "I'm looking for a part-time job. :: Я ищу работу на неполный день. || Жарты күндік жұмыс іздеп жүрмін.",
    ],
    {
      understand: [
        q("Why does Timur work long hours this month?", "The project must be ready next week :: «The project deadline is next week.»", "His boss is ill :: О начальнике он не говорит. || Ол бастығы туралы айтпайды.", "He wants more money :: Дело в сроке проекта. || Мәселе жоба мерзімінде."),
        q("What is bad about his job?", "It's stressful :: «It's well-paid, but it's stressful.»", "It's badly paid :: Наоборот: well-paid. || Керісінше: well-paid.", "It's boring :: Он говорит о стрессе. || Ол стресс туралы айтады."),
        q("What is Dana looking for?", "A part-time job :: «Dana is looking for a part-time job.»", "A new flat :: Она ищет работу. || Ол жұмыс іздеп жүр.", "Her phone :: Она ищет работу. || Ол жұмыс іздеп жүр."),
      ],
      choose: [
        gap("Завтра вы отдыхаете. || Ертең демаласыз.", "I'm going to ___ a day off.", "take :: take a day off. || day off сөзімен take.", "make :: Говорят take a day off. || take a day off деп айтады.", "do :: Говорят take a day off. || take a day off деп айтады."),
        gap("Она на работе по 11 часов. || Ол жұмыста 11 сағат болады.", "She works ___ hours.", "long :: work long hours. || Тұрақты тіркес: work long hours.", "much :: hours можно посчитать, а фраза — long hours. || hours саналады, ал тіркес — long hours.", "big :: Говорят long hours. || long hours деп айтады."),
        gap("Вам нужна работа. || Сізге жұмыс керек.", "I'm looking ___ a job.", `for :: ${LOOK}`, "at :: look at — смотреть на. || look at — қарау.", `– :: ${LOOK}`),
        gap("Только по утрам, четыре часа. || Тек таңертең, төрт сағат.", "It's a ___ job.", "part-time :: part-time — неполный день. || part-time — жарты күн.", "full-time :: full-time — полный день. || full-time — толық күн.", "half-time :: half-time — перерыв в матче. || half-time — матчтағы үзіліс."),
      ],
      build: [
        build("Скажите начальнику о понедельнике. || Бастығыңызға дүйсенбі туралы айтыңыз.", "Can|I|take|a|day|off|on Monday?", "take a day off. || day off сөзімен take.", { extra: ["make"] }),
        build("Расскажите о работе сестры. || Әпкеңіздің жұмысы туралы айтыңыз.", "Her job|is|well-paid,|but|she|works|long hours.", "Сначала плюс, потом but и минус. || Алдымен жақсы жағы, содан кейін but.", { also: ["She works long hours but her job is well-paid"] }),
        build("Спросите друга, ищет ли он работу. || Досыңыз жұмыс іздеп жүр ме, соны сұраңыз.", "Are|you|looking|for|a|new|job?", LOOK),
      ],
      fix: [
        fix("I'm looking a job.", ["I'm looking for a job.", "I am looking for a job."], /\blooking a\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", LOOK, "prepositions"),
        fix("I want to make a day off.", ["I want to take a day off."], /\bmake a day\b/, "Измените глагол. || Етістікті өзгертіңіз.", "take a day off. || day off сөзімен take.", "vocabulary"),
        fix("She works much hours.", ["She works long hours."], /\bmuch hours\b/, "Какие часы? Измените одно слово. || Қандай сағат? Бір сөзді өзгертіңіз.", "work long hours. || Тұрақты тіркес: work long hours.", "vocabulary"),
      ],
      talk: [
        talk("Is your job, or your friend's job, stressful? Why?", "It's … but it's …", "It's interesting, but it's stressful because I work long hours.", 7, /\b(stressful|well-?paid|long hours|full-?time|part-?time|interesting|easy|hard|difficult)\b/, [rule(/\b(much|big) hours\b/, "long hours", "work long hours. || Тұрақты тіркес: work long hours.", "vocabulary")]),
        talk("When are you going to take a day off? What will you do?", "I'm going to take a day off on …", "I'm going to take a day off on Friday and sleep until ten.", 9, /\bday off\b/, [rule(/\b(make|do) a day off on\b/, "take a day off on", "take a day off. || day off сөзімен take.", "vocabulary")]),
        talk("What kind of job would you never look for?", "I'd never look for …", "I'd never look for a job in a big office with long hours.", 7, /\blook(ing)? for\b/, [rule(/\blooking a (\w+)/, "looking for a $1", LOOK, "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-05-03",
    "Сегодня вы научитесь делать прогнозы: I'll probably…, she definitely won't…, it's going to rain. || Бүгін болжам айтуды үйренесіз: I'll probably…, she definitely won't…, it's going to rain.",
    [
      "Как думаешь, меня возьмут на стажировку в Манчестере? || Қалай ойлайсың, мені Манчестердегі тағылымдамаға ала ма?",
      "Конечно! У тебя отличный английский. || Әлбетте! Ағылшының керемет.",
      "Не думаю. Заявки подали пятьдесят студентов. || Алмайды деп ойлаймын. Елу студент өтініш берді.",
      "Хорошо, вероятно, возьмут. И на собеседование ты точно не опоздаешь: ты никогда не опаздываешь! || Жарайды, алатын шығар. Сұхбатқа да анық кешікпейсің: сен ешқашан кешікпейсің ғой!",
      "Посмотри на небо, сейчас пойдёт дождь. Плохая примета! || Аспанға қара, жаңбыр жауайын деп тұр. Жаман ырым!",
      "Через десять лет роботы будут делать много работы. Но не твою: туристы любят людей! || Он жылдан кейін көп жұмысты роботтар істейді. Бірақ сенікін емес: туристер адамдарды жақсы көреді!",
    ],
    [
      "I'll probably stay at home. :: Я, вероятно, останусь дома. || Үйде қалатын шығармын.",
      "She definitely won't be late. :: Она точно не опоздает. || Ол анық кешікпейді.",
      "Look at the sky — it's going to rain. :: Посмотрите на небо: сейчас пойдёт дождь. || Аспанға қараңызшы: жаңбыр жауайын деп тұр.",
      "Do you think Dana will get the job? :: Как вы думаете, Дану возьмут на работу? || Қалай ойлайсыз, Дананы жұмысқа ала ма?",
      "I don't think she will. :: Не думаю. || Олай ойламаймын.",
      "In ten years, robots will do a lot of jobs. :: Через десять лет роботы будут делать много работы. || Он жылдан кейін көп жұмысты роботтар істейді.",
    ],
    {
      understand: [
        q("Why isn't Dana sure about the internship?", "Fifty students applied :: «Fifty students applied.»", "Her English is bad :: «Your English is great.»", "She was late :: «You're never late!»"),
        q("What does Dana see in the sky?", "It's going to rain :: «Look at the sky — it's going to rain.»", "A plane :: Она говорит о дожде. || Ол жаңбыр туралы айтады.", "The sun :: Она говорит о дожде. || Ол жаңбыр туралы айтады."),
        q("Will robots do Dana's job, in Erik's opinion?", "No, tourists like people :: «But not yours — tourists like people!»", "Yes, in ten years :: «But not yours» — не твою. || «But not yours» — сенікін емес.", "Yes, next year :: Эрик думает, что нет. || Эрик олай ойламайды."),
      ],
      choose: [
        gap("Вы почти уверены. || Сіз сенімді дерліксіз.", "I'll probably ___ tonight.", "cook :: will + глагол без to. || will + to-сыз етістік.", "to cook :: После will нет to. || will сөзінен кейін to жоқ.", "cooking :: После will глагол в начальной форме. || will сөзінен кейін етістік бастапқы түрде."),
        gap("Вы уверены, что он не придёт. || Оның келмейтініне сенімдісіз.", "He ___ come.", "definitely won't :: definitely стоит перед won't. || definitely won't алдында тұрады.", "won't definitely :: Сначала definitely. || Алдымен definitely.", "definitely won't to :: После won't нет to. || won't сөзінен кейін to жоқ."),
        gap("Ребёнок лезет на высокий забор! || Бала биік дуалға өрмелеп барады!", "Careful! You ___!", `'re going to fall :: ${EVID}`, `fall :: ${EVID}`, `going to fall :: ${W.needBe}`),
        gap("Спросите мнение о матче. || Матч туралы пікір сұраңыз.", "Do you think ___ win?", "we will :: После Do you think порядок обычный. || Do you think сөзінен кейін сөз тәртібі қалыпты.", "will we :: После Do you think порядок обычный. || Do you think сөзінен кейін сөз тәртібі қалыпты.", "we :: Не хватает will. || will жетіспейді."),
      ],
      build: [
        build("Скажите о планах на вечер, вы почти уверены. || Кешкі жоспар туралы айтыңыз, сенімді дерліксіз.", "I'll|probably|go|to bed|early|tonight.", PROB, { also: ["Tonight I'll probably go to bed early"], extra: ["to"] }),
        build("Подруга никогда не забывает. Успокойте всех. || Құрбыңыз ешқашан ұмытпайды. Бәрін жайландырыңыз.", "She|definitely|won't|forget|about|the party.", PROB),
        build("Представьте дома будущего. || Болашақ үйлерін елестетіңіз.", "In twenty years,|people|will|live|in|smart|houses.", "Прогноз о будущем: will. || Болашақ болжамы: will.", { also: ["People will live in smart houses in twenty years"] }),
      ],
      fix: [
        fix("I'll probably to stay at home.", ["I'll probably stay at home.", "I will probably stay at home."], /\bprobably to\b/, "Одно слово лишнее. || Бір сөз артық.", "После will глагол без to. || will сөзінен кейін етістік to-сыз.", "verb_form"),
        fix("Do you think will she get the job?", ["Do you think she will get the job?", "Do you think she'll get the job?"], /\bwill she\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", "Do you think + she will…? || Реті: Do you think + she will…?", "word_order"),
        fix("She won't definitely be late.", ["She definitely won't be late."], /\bwill not definitely\b/, "Переставьте одно слово. || Бір сөздің орнын ауыстырыңыз.", PROB, "word_order"),
      ],
      talk: [
        talk("What will you do this weekend? Are you sure?", "I'll probably … / I definitely won't …", "I'll probably visit my parents, but I definitely won't work.", 7, /\b(probably|definitely)\b/, [rule(/\b(probably|definitely) to (\w+)/, "$1 $2", "После will глагол без to. || will сөзінен кейін етістік to-сыз.", "verb_form")]),
        talk("What will life be like in twenty years?", "In twenty years, … will …", "In twenty years, robots will clean our houses and drive our cars.", 8, /\bwill\b/, [rule(/\bwill to (\w+)/, "will $1", "После will глагол без to. || will сөзінен кейін етістік to-сыз.", "verb_form")]),
        talk("Do you think Kazakhstan will win a big football match soon?", "I think they will … / I don't think they will …", "I don't think they will, but they'll definitely play better.", 7, /\bthink\b|\bwill\b/, [rule(/\bthink will (I|he|she|they|we|it)\b/, "think $1 will", W.order, "word_order")]),
      ],
    },
  ),
  lesson(
    "PI-05-04",
    "Сегодня вы научитесь говорить «если…, то…»: If I get the job, I'll… || Бүгін «егер…, онда…» деп айтуды үйренесіз: If I get the job, I'll…",
    [
      "Что будешь делать, если тебя возьмут на стажировку? || Тағылымдамаға алса, не істейсің?",
      "Если возьмут, останусь в Манчестере и на лето! || Алса, жазда да Манчестерде қаламын!",
      "А если не возьмут? || Ал алмаса ше?",
      "Если не возьмут, попробую снова в следующем году. И буду работать у Эрика на Алтае. || Алмаса, келесі жылы тағы көремін. Алтайда Эрикке жұмыс істеймін.",
      "Если поедешь на Алтай, я поеду с тобой! || Алтайға барсаң, мен де сенімен барамын!",
      "Договорились. Но если не поторопишься с экзаменами, у тебя не будет времени! || Келістік. Бірақ емтихандарыңды тездетпесең, уақытың болмайды!",
    ],
    [
      "If I get the job, I'll buy a car. :: Если меня возьмут на работу, я куплю машину. || Жұмысқа тұрсам, көлік аламын.",
      "If it rains tomorrow, we won't go hiking. :: Если завтра будет дождь, мы не пойдём в поход. || Ертең жаңбыр жауса, жорыққа бармаймыз.",
      "What will you do if you don't get it? :: Что вы будете делать, если не получится? || Болмай қалса, не істейсіз?",
      "I'll try again if I don't get it. :: Если не получится, попробую ещё раз. || Болмай қалса, тағы көремін.",
      "If you don't hurry, you'll miss the bus. :: Если не поторопитесь, опоздаете на автобус. || Асықпасаңыз, автобустан қаласыз.",
    ],
    {
      understand: [
        q("What will Dana do if she gets the internship?", "Stay in Manchester for the summer :: «If I get it, I'll stay in Manchester for the summer too!»", "Go to the Altai :: Это если не возьмут. || Бұл алмаған жағдайда.", "Buy a car :: О машине она не говорит. || Ол көлік туралы айтпайды."),
        q("What will Madina do if Dana goes to the Altai?", "Go with her :: «I'll come with you!»", "Stay in Astana :: Она поедет вместе с Даной. || Ол Данамен бірге барады.", "Work in a hospital :: Она поедет вместе с Даной. || Ол Данамен бірге барады."),
        q("What must Madina do quickly?", "Her exams :: «If you don't hurry with your exams, you won't have time!»", "Her packing :: Дана говорит об экзаменах. || Дана емтихан туралы айтады.", "Her letter :: Дана говорит об экзаменах. || Дана емтихан туралы айтады."),
      ],
      choose: [
        gap("Завтра возможен снег. || Ертең қар жаууы мүмкін.", "If it ___, we'll stay at home.", `snows :: ${W.ifWill}`, `will snow :: ${W.ifWill}`, "snow :: it + глагол с -s. || it сөзімен етістікке -s."),
        gap("Результат — в будущем. || Нәтижесі — болашақта.", "If you study, you ___ the exam.", "'ll pass :: Во второй части will. || Екінші бөлігінде will.", "will to pass :: После will нет to. || will сөзінен кейін to жоқ.", "passed :: Это будущее, а не прошлое. || Бұл өткен емес, болашақ."),
        gap("Спросите о плане Б. || Екінші жоспар туралы сұраңыз.", "What will you do if you ___ the bus?", `miss :: ${W.ifWill}`, `will miss :: ${W.ifWill}`, "missed :: О реальном будущем: miss. || Шын болашақ туралы: miss."),
        gap("Условие с «не». || Болымсыз шарт.", "If she ___ call, I'll write to her.", "doesn't :: she + doesn't. || she сөзімен doesn't.", "won't :: После if нет will и won't. || if сөзінен кейін will мен won't жоқ.", "don't :: she + doesn't. || she сөзімен doesn't."),
      ],
      build: [
        build("Пообещайте помочь с условием. || Шартпен көмектесуге уәде беріңіз.", "If|I|finish|early,|I'll|help|you.", W.ifWill, { also: ["I'll help you If I finish early"], extra: ["will"] }),
        build("Предупредите сына о телефоне. || Ұлыңызға телефон туралы ескертіңіз.", "If|you|don't|sleep,|you'll|be|tired|tomorrow.", W.ifWill, { also: ["You'll be tired tomorrow If you don't sleep"] }),
        build("Спросите, что будет, если магазин закрыт. || Дүкен жабық болса, не болатынын сұраңыз.", "What|will|we|do|if|the shop|is closed?", W.ifWill, { also: ["If the shop is closed what will we do"] }),
      ],
      fix: [
        fix("If I will get the job, I'll buy a car.", ["If I get the job, I'll buy a car.", "If I get the job, I will buy a car."], /\bif i will\b/, "Одно слово лишнее. || Бір сөз артық.", W.ifWill, "conditionals"),
        fix("If it will rain, we won't go hiking.", ["If it rains, we won't go hiking.", "If it rains, we will not go hiking."], /\bit will rain\b/, "Уберите will и измените глагол. || will сөзін алып тастап, етістікті өзгертіңіз.", W.ifWill, "conditionals"),
        fix("What you will do if you don't get it?", ["What will you do if you don't get it?"], /\bwhat you will\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", W.ask, "word_order"),
      ],
      talk: [
        talk("What will you do if the weather is good at the weekend?", "If the weather is good, I'll …", "If the weather is good, I'll go to the mountains with my friends.", 9, /\bif\b/, [rule(/\bif (I|he|she|it|we|they|you|the weather) will (\w+)/i, "if $1 … (will)", W.ifWill, "conditionals")]),
        talk("And what will you do if it rains?", "If it rains, …", "If it rains, I'll stay at home and cook something nice.", 7, /\bif\b/, [rule(/\bif it (rain|snow)\b/i, "if it $1s", W.s, "present_simple"), rule(/\bif it will (rain|snow)\b/i, "if it $1s", W.ifWill, "conditionals")]),
        talk("What will happen if you speak English every day?", "If I speak English every day, …", "If I speak English every day, I'll understand films without subtitles.", 9, /\bif\b/, [rule(/\bif I will (\w+)/i, "if I $1", W.ifWill, "conditionals")]),
      ],
    },
  ),
  lesson(
    "PI-05-05",
    "Сегодня вы напишете письмо о работе: I'm writing to apply for… — и правильно его закончите. || Бүгін жұмысқа өтініш хат жазасыз: I'm writing to apply for… — және оны дұрыс аяқтайсыз.",
    [
      "Есть две работы на лето: лагерь возле Бурабая и кафе в Алматы. || Жазғы екі жұмыс бар: Бурабай маңындағы лагерь және Алматыдағы кафе.",
      "Какую бы ты выбрала? || Қайсысын таңдар едің?",
      "Я бы выбрала лагерь, потому что люблю детей. Поможешь с письмом? || Лагерьді таңдар едім, себебі балаларды жақсы көремін. Хатқа көмектесесің бе?",
      "Конечно. Начни так: «Уважаемые господа, пишу, чтобы подать заявку на место помощника в лагере». || Әрине. Былай баста: «Құрметті мырзалар мен ханымдар, лагерь көмекшісі орнына өтініш беру үшін жазып отырмын».",
      "«У меня есть опыт работы с детьми: я волонтёр в детской больнице». || «Балалармен жұмыс істеу тәжірибем бар: балалар ауруханасында еріктімін».",
      "Отлично! «Могу начать с июня. Буду рада получить ваш ответ». || Жақсы! «Маусымнан бастап боспын. Жауабыңызды асыға күтемін».",
    ],
    [
      "I'd choose the job in Almaty because it's closer to home. :: Я бы выбрал(а) работу в Алматы, потому что она ближе к дому. || Алматыдағы жұмысты таңдар едім, себебі үйге жақынырақ.",
      "I'm writing to apply for the job of camp assistant. :: Пишу, чтобы подать заявку на место помощника в лагере. || Лагерь көмекшісі орнына өтініш беру үшін жазып отырмын.",
      "I have experience in working with children. :: У меня есть опыт работы с детьми. || Балалармен жұмыс істеу тәжірибем бар.",
      "I'm available from June. :: Я могу начать с июня. || Маусымнан бастап боспын.",
      "I look forward to hearing from you. :: Буду рад(а) получить ваш ответ. || Жауабыңызды асыға күтемін.",
    ],
    {
      understand: [
        q("Which job does Madina choose?", "The camp :: «I'd choose the camp because I love children.»", "The café :: Кафе в Алматы она не выбирает. || Алматыдағы кафені ол таңдамайды.", "Both jobs :: Она выбирает одну. || Ол біреуін таңдайды."),
        q("Where did Madina work with children?", "At a children's hospital :: «I volunteer at a children's hospital.»", "At a school :: Она волонтёр в больнице. || Ол ауруханада ерікті.", "At a café :: Она волонтёр в больнице. || Ол ауруханада ерікті."),
        q("When can she start?", "In June :: «I'm available from June.»", "Tomorrow :: from June — с июня. || from June — маусымнан бастап.", "In September :: from June — с июня. || from June — маусымнан бастап."),
      ],
      choose: [
        gap("Начало официального письма. || Ресми хаттың басы.", "I'm writing ___ apply for the job.", `to :: ${APPLY}`, `for :: ${APPLY}`, `that :: ${APPLY}`),
        gap("Расскажите об опыте. || Тәжірибеңіз туралы айтыңыз.", "I have experience in ___ websites.", `making :: ${EXP}`, `make :: ${EXP}`, `to make :: ${EXP}`),
        gap("Последняя строка письма. || Хаттың соңғы жолы.", "I look forward to ___ from you.", `hearing :: ${FWD}`, `hear :: ${FWD}`, `heard :: ${FWD}`),
        gap("Вы не знаете имени адресата. || Адресаттың атын білмейсіз.", "Dear ___,", "Sir or Madam :: Так начинают, когда не знают имени. || Атын білмегенде солай бастайды.", "Friend :: Так пишут друзьям. || Достарға солай жазады.", "Boss :: В официальном письме так не пишут. || Ресми хатта олай жазбайды."),
      ],
      build: [
        build("Начните письмо в гостиницу. || Қонақүйге хатты бастаңыз.", "I'm|writing|to|apply|for|the job|of receptionist.", APPLY, { extra: ["write"] }),
        build("Скажите, когда вы свободны. || Қашан бос екеніңізді айтыңыз.", "I'm|available|from|Monday|to|Friday.", "from … to … — с … по … || from … to … — … бастап … дейін."),
        build("Выберите одну из двух работ. || Екі жұмыстың бірін таңдаңыз.", "I'd|choose|the café|because|it's|near|my home.", "I'd choose … because … || Таңдау және себебі: I'd choose … because …"),
      ],
      fix: [
        fix("I look forward to hear from you.", ["I look forward to hearing from you."], /\bto hear\b/, "Измените hear. || hear сөзін өзгертіңіз.", FWD, "verb_form"),
        fix("I write for apply for the job.", ["I'm writing to apply for the job.", "I am writing to apply for the job."], /\bi write\b|\bfor apply\b/, "Вы пишете сейчас и с целью: to + глагол. || Сіз қазір және мақсатпен жазып отырсыз: to + етістік.", APPLY, "verb_form"),
        fix("I have experience in work with children.", ["I have experience in working with children."], /\bin work\b/, "Измените work. || work сөзін өзгертіңіз.", EXP, "verb_form"),
      ],
      talk: [
        talk("A café or a children's camp: which summer job would you choose? Why?", "I'd choose … because …", "I'd choose the camp because I like working with children.", 8, /\bwould choose\b|\bhad choose\b|\bbecause\b/, [rule(/\bI(?:'d| would) choose to the\b/, "I'd choose the", "choose — без to. || choose — to-сыз.", "prepositions")]),
        talk("Write the first line of a letter: what job do you want?", "I'm writing to apply for …", "I'm writing to apply for the job of shop assistant.", 8, /\bapply for\b/, [
          rule(/\bI(?:'m| am) writing for apply\b/, "I'm writing to apply", APPLY, "verb_form"),
          rule(/\bapply (to|on|at) the job\b/, "apply for the job", "apply for a job. || apply сөзімен for.", "prepositions"),
        ]),
        talk("What experience have you got? When are you available?", "I have experience in …ing … I'm available from …", "I have experience in teaching maths. I'm available from June.", 9, /\bexperience\b|\bavailable\b/, [rule(/\bexperience in (work|teach|sell|cook|help|drive|write)\b/, "experience in {$1:ing}", EXP, "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-05-06",
    "Сегодня вы расскажете о мечтах: кем станете через пять лет и что сделаете, если… || Бүгін арман туралы айтасыз: бес жылдан кейін кім боласыз және егер… не істейсіз.",
    [
      "Итак, через пять лет. Мадина? || Сонымен, бес жылдан кейін. Мадина?",
      "Я, вероятно, буду врачом в детской больнице. Хороший врач должен быть терпеливым, я учусь! || Балалар ауруханасында дәрігер болатын шығармын. Жақсы дәрігер шыдамды болуы керек, үйреніп жүрмін!",
      "Если накоплю достаточно денег, у меня будет своя IT-компания. || Жеткілікті ақша жинасам, өз IT-компаниям болады.",
      "Я точно не буду работать в офисе. Если возьмут на стажировку, год поработаю в туризме за границей. || Мен анық кеңседе жұмыс істемеймін. Тағылымдамаға алса, шетелде туризмде бір жыл жұмыс істеймін.",
      "А я в следующем году пойду на курсы: первая помощь в горах. || Ал мен келесі жылы курсқа барамын: таудағы алғашқы көмек.",
      "А Сэм? || Ал Сэм ше?",
      "Наверное, всё ещё буду в Казахстане и буду идеально говорить по-казахски! || Әлі Қазақстанда болатын шығармын, қазақша мінсіз сөйлеп!",
    ],
    [
      "I'll probably be a doctor in five years. :: Через пять лет я, вероятно, буду врачом. || Бес жылдан кейін дәрігер болатын шығармын.",
      "If I pass my exams, I'll move to Astana. :: Если сдам экзамены, перееду в Астану. || Емтихандарымды тапсырсам, Астанаға көшемін.",
      "A good nurse has to be patient. :: Хорошая медсестра должна быть терпеливой. || Жақсы медбике шыдамды болуы керек.",
      "I'm going to take a course next year. :: В следующем году я пойду на курсы. || Келесі жылы курсқа барамын.",
      "I definitely won't work in an office. :: Я точно не буду работать в офисе. || Мен анық кеңседе жұмыс істемеймін.",
    ],
    {
      understand: [
        q("What does Timur want to have?", "His own company :: «I'll have my own IT company.»", "A children's hospital :: О больнице говорит Мадина. || Аурухана туралы Мадина айтады.", "A mountain house :: Он хочет компанию. || Ол компания қалайды."),
        q("What will Erik learn next year?", "First aid :: «I'm going to take a course next year — first aid in the mountains.»", "Kazakh :: О казахском говорит Сэм. || Қазақ тілі туралы Сэм айтады.", "Cooking :: Эрик говорит о первой помощи. || Эрик алғашқы көмек туралы айтады."),
        q("Where will Sam be in five years?", "Probably still in Kazakhstan :: «I'll probably still be in Kazakhstan.»", "In Manchester :: Сэм хочет остаться. || Сэм қалғысы келеді.", "In the Altai :: Сэм говорит: in Kazakhstan. || Сэм: in Kazakhstan дейді."),
      ],
      choose: [
        gap("Прогноз на пять лет. || Бес жылдық болжам.", "I'll probably ___ a teacher.", "be :: will + be + кто. || will + be + кім.", "to be :: После will нет to. || will сөзінен кейін to жоқ.", "am :: После will — be. || will сөзінен кейін — be."),
        gap("Условие. || Шарт.", "If I ___ enough money, I'll buy a house.", `save :: ${W.ifWill}`, `will save :: ${W.ifWill}`, "saved :: О реальном плане: save. || Шын жоспар туралы: save."),
        gap("Вы точно решили: нет. || Анық шештіңіз: жоқ.", "I definitely ___ move to another country.", "won't :: definitely won't. || definitely won't тіркесі.", "don't :: О будущем: won't. || Болашақ туралы: won't.", "not :: Не хватает will: won't. || will жетіспейді: won't."),
        gap("Вы уже решили и записались. || Шешіп, жазылып қойдыңыз.", "I'm ___ a driving course in May.", "going to take :: План: going to + глагол. || Жоспар: going to + етістік.", "going take :: Не хватает to. || to жетіспейді.", "go to take :: Нужно I'm going to. || I'm going to керек."),
      ],
      build: [
        build("Расскажите о мечте открыть кафе. || Кафе ашу арманы туралы айтыңыз.", "If|I|save|money,|I'll|open|a small|café.", W.ifWill, { also: ["I'll open a small café If I save money"], extra: ["will"] }),
        build("Скажите, где будете жить через десять лет. || Он жылдан кейін қайда тұратыныңызды айтыңыз.", "I'll|probably|live|near|the|sea.", PROB),
        build("Назовите качество хорошего врача. || Жақсы дәрігердің қасиетін айтыңыз.", "A|good|doctor|has|to|be|kind.", HAS),
      ],
      fix: [
        fix("If I will pass my exams, I'll move to Astana.", ["If I pass my exams, I'll move to Astana.", "If I pass my exams, I will move to Astana."], /\bif i will\b/, "Одно слово лишнее. || Бір сөз артық.", W.ifWill, "conditionals"),
        fix("In five years I'll a doctor.", ["In five years I'll be a doctor.", "I'll be a doctor in five years.", "In five years I will be a doctor."], /\bwill a doctor\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "will + be + кто. || will + be + кім.", "to_be"),
        fix("I going to take a course next year.", ["I'm going to take a course next year.", "I am going to take a course next year."], /\bi going\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", W.needBe, "to_be"),
      ],
      talk: [
        talk("Where will you be in five years? What will you do?", "In five years, I'll probably …", "In five years, I'll probably be a manager and live in Almaty.", 9, /\bwill\b/, [
          rule(/\bI(?:'ll| will) (?:probably )?(a|an) (\w+)/, "I'll be $1 $2", "will + be + кто. || will + be + кім.", "to_be"),
          rule(/\bwill (?:probably )?to (\w+)/, "will $1", "После will глагол без to. || will сөзінен кейін етістік to-сыз.", "verb_form"),
        ]),
        talk("What will you do if you save a lot of money?", "If I save …, I'll …", "If I save enough money, I'll travel to Japan with my sister.", 9, /\bif\b/, [rule(/\bif I will (\w+)/i, "if I $1", W.ifWill, "conditionals")]),
        talk("What won't you do in the future?", "I definitely won't …", "I definitely won't work at night or live in a noisy city.", 7, /\bwill not\b/, [rule(/\bwon't definitely\b/, "definitely won't", PROB, "word_order")]),
      ],
    },
  ),
];
