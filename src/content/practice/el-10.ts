import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const TO = "will — решил сейчас или прогноз; going to — решил раньше. || will — қазір шешті не болжам; going to — бұрын шешіп қойған.";
const going = [
  E.goingAm,
  rule(/(^|[.!?,] |\band )(he|she|my \w+) going to\b/, "$1$2 is going to", W.needBe, "to_be"),
  rule(/\b(am|is|are|'m|'s|'re) go to (be|work|study|live|buy|start|apply|send|learn|help|travel|visit|cook)\b/, "$1 going to $2", W.going, "verb_form"),
  rule(/\bgoing to (doctor|teacher|manager|engineer|designer|programmer|nurse)\b/, "going to be a $1", "Стать кем-то — be a doctor. || Біреу болу — be a doctor.", "verb_form"),
  rule(/\bgoing (work|study|buy|start|learn|visit|travel)\b/, "going to $1", W.going, "verb_form"),
  rule(/\bI (?:do not|don't) going\b/, "I am not going", W.going, "to_be"),
  E.job,
  E.engineer,
];
const future = [
  E.will,
  rule(/\bwill (great|good|easy|difficult|nice|cold|hot|warm|happy|interesting|fun|long)\b/, "will be $1", "Перед great, easy нужно be: will be great. || great, easy алдында be керек: will be great.", "verb_form"),
  rule(/\bwill (get|be|go|have|work|come|meet|find|like|start|help|buy|live)(?:s|ing)\b/, "will $1", W.will, "modals"),
];
const advice = [
  E.should,
  rule(/\bshould (late|quiet|calm|polite|on time|ready|nervous|kind)\b/, "should be $1", "Перед late, polite нужно be. || late, polite алдында be керек.", "verb_form"),
  rule(/\byou (?:do not|don't) should\b/, "you should not", "Отрицание: should not, без do. || Болымсыз түрі: should not, do-сыз.", "modals"),
  rule(/\bmust to\b/, "should", W.should, "modals"),
];

/** Elementary, topic 10 «Work and future». */
export const EL_10 = [
  lesson(
    "EL-10-01",
    "Сегодня вы научитесь говорить о планах и профессиях: I am going to be a doctor. || Бүгін жоспарлар мен мамандықтар туралы айтуды үйренесіз: I am going to be a doctor.",
    [
      "Мадина, что ты собираешься делать после университета? || Мадина, университеттен кейін не істемексің?",
      "Собираюсь стать врачом, детским врачом. Буду работать в больнице в Таразе. || Дәрігер болмақпын, балалар дәрігері. Тараздағы ауруханада жұмыс істеймін.",
      "В Таразе? Не в Алматы? || Таразда ма? Алматыда емес пе?",
      "Там моя семья. А ты? || Отбасым сонда. Ал сен ше?",
      "Я не собираюсь работать в офисе. Буду работать с туристами! || Мен кеңседе жұмыс істемекші емеспін. Туристермен жұмыс істеймін!",
    ],
    [
      "I am going to be a doctor. :: Я собираюсь стать врачом. || Мен дәрігер болмақпын.",
      "She is going to work in a hospital. :: Она собирается работать в больнице. || Ол ауруханада жұмыс істемек.",
      "I am not going to work in an office. :: Я не собираюсь работать в офисе. || Мен кеңседе жұмыс істемекші емеспін.",
      "What are you going to do after university? :: Что вы собираетесь делать после университета? || Университеттен кейін не істемексіз?",
      "A driver drives. A teacher teaches. :: Водитель водит. Учитель учит. || Жүргізуші көлік жүргізеді. Мұғалім оқытады.",
    ],
    {
      understand: [
        q("What is Madina going to be?", "a children's doctor :: «I am going to be a doctor — a children's doctor.»", "a teacher :: Она учится на врача. || Ол дәрігерлікке оқиды.", "a tour guide :: С туристами хочет работать Дана. || Туристермен Дана жұмыс істегісі келеді."),
        q("Why is she going to work in Taraz?", "Her family is there :: «My family is there.»", "The money is good there :: О деньгах она не говорит. || Ол ақша туралы айтпайды."),
        q("What is Dana not going to do?", "work in an office :: «I am not going to work in an office.»", "work with tourists :: Как раз этого она хочет. || Ол дәл соны қалайды."),
      ],
      choose: [
        gap("План уже есть. || Жоспар дайын.", "I ___ to learn Spanish.", `am going :: ${W.going}`, "going :: Не хватает am. || am жетіспейді.", "am go :: Нужно going. || going керек."),
        gap("Кем станет ваш брат? || Ініңіз кім болады?", "He is going to be ___.", "an engineer :: engineer — с гласного: an. || engineer — дауыстыдан: an.", "engineer :: Перед профессией — a или an. || Мамандық алдында — a не an.", "a engineer :: engineer — с гласного: an. || engineer — дауыстыдан: an."),
        gap("Кто пишет статьи? || Мақаланы кім жазады?", "A ___ writes for a newspaper.", "journalist :: journalist — журналист. || journalist — журналист маман.", "driver :: driver — водитель. || driver — жүргізуші.", "dentist :: dentist — зубной врач. || dentist — тіс дәрігері."),
        gap("Спросите подругу о планах. || Құрбыңыздан жоспарын сұраңыз.", "What are you going ___ after university?", "to do :: going to + глагол. || going to + етістік.", "do :: Не хватает to. || to жетіспейді.", "doing :: going to do. || going to do болуы керек."),
      ],
      build: [
        build("Скажите, кем собираетесь стать. || Кім болмақ екеніңізді айтыңыз.", "I|am|going to|be|a|teacher.", W.going, { extra: ["do"] }),
        build("Спросите о планах на лето. || Жазғы жоспарды сұраңыз.", "What|are|you|going to|do|this summer?", W.beAsk, { extra: ["will"] }),
        build("Скажите, чего не собираетесь делать. || Не істемейтініңізді айтыңыз.", "I|am|not|going to|work|on Sunday.", W.going, { extra: ["do"] }),
      ],
      fix: [
        fix("I going to be a doctor.", ["I am going to be a doctor."], /\bi going\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.going, "to_be"),
        fix("She is going to be teacher.", ["She is going to be a teacher."], /\bbe teacher\b/, "Не хватает маленького слова перед teacher. || teacher алдында кішкентай сөз жетіспейді.", W.job, "articles"),
        fix("I do not going to work in an office.", ["I am not going to work in an office."], /\bdo not going\b/, "С going другое слово. || going сөзімен басқа сөз айтылады.", "am / is / are + not + going to. || am / is / are + not + going to ретімен.", "to_be"),
      ],
      talk: [
        talk("What are you going to do this year?", "I am going to …", "I am going to learn to drive and visit Turkey.", 6, /\bgoing to\b/, going),
        talk("What are you not going to do?", "I am not going to …", "I am not going to work at weekends.", 6, /\bnot going to\b/, going),
        talk("What is someone in your family going to do or to be?", "My … is going to …", "My sister is going to be a doctor.", 6, /\bgoing to\b/, going),
      ],
    },
  ),
  lesson(
    "EL-10-02",
    "Сегодня вы научитесь спрашивать о планах и рассказывать о работе: Are you going to apply? When are you going to start? || Бүгін жоспар туралы сұрауды және жұмыс туралы айтуды үйренесіз: Are you going to apply? When are you going to start?",
    [
      "Дана, я видел объявление: турфирме нужен помощник с английским. || Дана, хабарландыру көрдім: туристік компанияға ағылшынша білетін көмекші керек.",
      "Неполный день? Пришлёшь мне? || Жарты күн бе? Маған жібересің бе?",
      "Уже отправил. Будешь подавать заявку? || Жібердім. Өтініш бересің бе?",
      "Да! Но… где офис? || Иә! Бірақ… кеңсесі қайда?",
      "В центре города. Когда отправишь резюме? || Қала орталығында. Түйіндемеңді қашан жібересің?",
      "Сегодня вечером. Сэм мне поможет. || Бүгін кешке. Сэм көмектеседі.",
    ],
    [
      "Are you going to apply for the job? — Yes, I am. :: Вы будете подавать заявку на эту работу? — Да. || Бұл жұмысқа өтініш бересіз бе? — Иә.",
      "Where is she going to work? :: Где она собирается работать? || Ол қайда жұмыс істемек?",
      "She is going to work for a tour company. :: Она будет работать в турфирме. || Ол туристік компанияда жұмыс істемек.",
      "When are you going to start? :: Когда вы начинаете? || Қашан бастайсыз?",
      "I am going to send my CV tonight. :: Я отправлю резюме сегодня вечером. || Түйіндемемді бүгін кешке жіберемін.",
    ],
    {
      understand: [
        q("Who needs an assistant?", "a tour company :: «a tour company needs an assistant with English»", "a hospital :: Работа — в турфирме. || Жұмыс — туристік компанияда.", "a school :: Работа — в турфирме. || Жұмыс — туристік компанияда."),
        q("Is Dana going to apply?", "Yes, she is :: «Are you going to apply?» — «Yes, I am!»", "No, she is not :: Она ответила: Yes, I am! || Ол Yes, I am! деп жауап берді."),
        q("When is she going to send her CV?", "tonight :: «Tonight. Sam is going to help me.»", "tomorrow :: Она сказала: Tonight. || Ол Tonight деді.", "next week :: Она сказала: Tonight. || Ол Tonight деді."),
      ],
      choose: [
        gap("Спросите подругу о вакансии. || Құрбыңыздан бос орын туралы сұраңыз.", "___ going to apply?", "Are you :: В вопросе are впереди. || Сұрақта are алда тұрады.", "Do you :: С going — are. || going сөзімен — are.", "You are :: Это утверждение. || Бұл — хабарлы сөйлем."),
        gap("Are you going to call them? — Позвоните. || Are you going to call them? — Қоңырау шаласыз.", "Yes, I ___.", "am :: Вопрос с Are — ответ с am. || Are сұрағына — am жауабы.", "do :: Вопрос начинается с Are. || Сұрақ Are сөзінен басталады.", "going :: Короткий ответ: Yes, I am. || Қысқа жауап: Yes, I am."),
        gap("Спросите о её будущей работе. || Оның болашақ жұмысы туралы сұраңыз.", "Where ___ going to work?", "is she :: В вопросе is перед she. || Сұрақта is she алдында тұрады.", "she is :: Поменяйте местами. || Орнын ауыстырыңыз.", "does she :: С going — is. || going сөзімен — is."),
        gap("Начало работы — в мае. || Жұмыс мамырда басталады.", "I am going to start ___ May.", "in :: Месяц — in. || Ай — in.", "on :: on — день или дата. || on — күн не дата.", "at :: at — время на часах. || at — сағаттағы уақыт."),
      ],
      build: [
        build("Спросите, когда он начинает. || Оның қашан бастайтынын сұраңыз.", "When|is|he|going to|start?", W.beAsk, { extra: ["does"] }),
        build("Спросите подругу об отпуске. || Құрбыңыздан демалысы туралы сұраңыз.", "Are|you|going to|have|a holiday?", W.beAsk, { extra: ["do"] }),
        build("Скажите, что отправите резюме. || Түйіндеме жіберетініңізді айтыңыз.", "I|am|going to|send|my CV|tonight.", W.going, { extra: ["sending"], also: ["tonight I am going to send my CV"] }),
      ],
      fix: [
        fix("Do you going to apply for the job?", ["Are you going to apply for the job?"], /^do you going\b/, "С going другое первое слово. || going сөзімен басқа бірінші сөз.", "Are you going to…? || Are you going to…? деп сұраймыз.", "questions"),
        fix("Where she is going to work?", ["Where is she going to work?"], /\bwhere she is\b/, "Поменяйте местами два слова. || Екі сөздің орнын ауыстырыңыз.", W.beAsk, "questions"),
        fix("She is going to works in a bank.", ["She is going to work in a bank."], /\bto works\b/, "После to глагол не меняется. || to сөзінен кейін етістік өзгермейді.", "going to + глагол без -s. || going to + етістік -s-сіз.", "verb_form"),
      ],
      talk: [
        talk("Are you going to change your job or start a new course this year?", "Yes, I am. I am going to … / No, I am not.", "Yes, I am. I am going to start an English course in May.", 4, /\bi am\b/, [...going, E.inMonth, rule(/^yes,? I do(?=[.!,]? I(?: am|'m))/, "Yes, I am", "Вопрос с Are — ответ с am. || Are сұрағына — am жауабы.", "questions")]),
        talk("Your friend has a new job. Ask him or her two questions.", "Where are you going to …? When are you going to …?", "Where are you going to work? When are you going to start?", 7, /\bare you going to\b/, [rule(/\b(where|when|what) you are going\b/, "$1 are you going", W.beAsk, "questions"), rule(/\bdo you going\b/, "are you going", W.beAsk, "questions")]),
        talk("What are you going to do tonight?", "Tonight I am going to …", "Tonight I am going to cook dinner and call my sister.", 7, /\bgoing to\b/, going),
      ],
    },
  ),
  lesson(
    "EL-10-03",
    "Сегодня вы научитесь делать прогнозы, поддерживать и решать на ходу: It will be great! OK, I will take it! || Бүгін болжам жасауды, қолдау білдіруді және бірден шешуді үйренесіз: It will be great! OK, I will take it!",
    [
      "Собираюсь отправить резюме… но будет непросто. Другие очень хорошо говорят по-английски. || Түйіндемемді жібермекпін… бірақ оңай болмайды. Басқалар ағылшынша өте жақсы сөйлейді.",
      "Не волнуйся! Ты получишь эту работу. || Уайымдама! Бұл жұмысты аласың.",
      "Там будет трудно? || Қиын бола ма?",
      "Немного. Но, думаю, будет здорово: познакомишься с людьми со всего мира. || Аздап. Бірақ тамаша болады деп ойлаймын: бүкіл әлемнен келген адамдармен танысасың.",
      "Ладно… Отправлю прямо сейчас! || Жарайды… Дәл қазір жіберемін!",
    ],
    [
      "I think it will be great. :: Думаю, будет здорово. || Тамаша болады деп ойлаймын.",
      "You will get the job. :: Вы получите эту работу. || Бұл жұмысты аласыз.",
      "It will not be easy. :: Будет непросто. || Оңай болмайды.",
      "Will it be difficult? — No, it will not. :: Будет трудно? — Нет. || Қиын бола ма? — Жоқ.",
      "OK, I will take it! :: Хорошо, беру! || Жарайды, аламын!",
    ],
    {
      understand: [
        q("Why is Dana nervous?", "Other people speak English very well :: «Other people speak English very well.»", "She does not want the job :: Она хочет, но боится. || Ол қалайды, бірақ қорқады."),
        q("What does Sam think?", "Dana will get the job :: «You will get the job.»", "Dana will not like the job :: «I think it will be great.»", "Dana should wait :: Он её поддерживает. || Ол оны қолдайды."),
        q("When does Dana send the CV?", "now :: «OK… I will send it now!»", "tomorrow :: Она решила: now. || Ол now деп шешті."),
      ],
      choose: [
        gap("Подруга идёт на экзамен. Поддержите её! || Құрбыңыз емтиханға барады. Қолдаңыз!", "Don't worry! You will ___ well.", "do :: После will глагол не меняется. || will сөзінен кейін етістік өзгермейді.", "to do :: После will нет to. || will сөзінен кейін to жоқ.", "doing :: После will — do. || will сөзінен кейін — do."),
        gap("Прогноз на завтра. || Ертеңгі болжам.", "It ___ cold tomorrow.", "will be :: cold — какой: нужно be. || cold — қандай: be керек.", "will :: Не хватает be. || be жетіспейді.", "will is :: После will — be. || will сөзінен кейін — be."),
        gap("В магазине вы решились прямо сейчас. || Дүкенде дәл қазір шештіңіз.", "It is nice. I ___ it!", `will take :: ${TO}`, "take :: Решение сейчас — will. || Қазіргі шешім — will.", "will to take :: После will нет to. || will сөзінен кейін to жоқ."),
        gap("Will it be difficult? — Нет. || Will it be difficult? — Жоқ.", "No, it ___.", "will not :: Вопрос с Will — ответ с will. || Will сұрағына — will жауабы.", "is not :: Вопрос начинается с Will. || Сұрақ Will сөзінен басталады.", "does not :: Вопрос начинается с Will. || Сұрақ Will сөзінен басталады."),
      ],
      build: [
        build("Скажите, что будет здорово. || Тамаша болады деңіз.", "I|think|it|will|be|great.", W.will, { extra: ["is"] }),
        build("Скажите, что будет непросто. || Оңай болмайды деңіз.", "It|will|not|be|easy.", "will + not + be. || will + not + be ретімен.", { extra: ["is"] }),
        build("Спросите о погоде. || Ауа райы туралы сұраңыз.", "Will|it|be|cold|tomorrow?", "В вопросе Will впереди. || Сұрақта Will алда тұрады.", { extra: ["does"] }),
      ],
      fix: [
        fix("I think it will great.", ["I think it will be great."], /\bwill great\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", "will be + какой. || will be + қандай.", "verb_form"),
        fix("You will to get the job.", ["You will get the job."], /\bwill to\b/, "Одно слово лишнее. || Бір сөз артық.", W.will, "modals"),
        fix("It will be difficult?", ["Will it be difficult?"], /^it will\b/, "Поменяйте местами два первых слова. || Алғашқы екі сөздің орнын ауыстырыңыз.", "В вопросе Will впереди. || Сұрақта Will алда тұрады.", "questions"),
      ],
      talk: [
        talk("Your friend has an exam tomorrow and is very nervous. What do you say?", "Don't worry! You will … It will be …", "Don't worry! You will do well. It will be OK.", 6, /\bwill\b/, future),
        talk("What will your life be like in five years?", "I think I will … It will be …", "I think I will have a good job. I will speak English well.", 7, /\bwill\b/, future),
        talk("You are in a shop. The jacket is beautiful and not expensive. What do you say?", "It is … I will take it!", "It is very nice. I will take it!", 5, /\bwill\b/, [...future, rule(/\bI take it\b/, "I will take it", TO, "modals"), rule(/\bI(?: am|'m) going to take it\b/, "I will take it", TO, "modals")]),
      ],
    },
  ),
  lesson(
    "EL-10-04",
    "Сегодня вы научитесь давать советы и просить их: You should be on time. What should I wear? || Бүгін кеңес беруді және сұрауды үйренесіз: You should be on time. What should I wear?",
    [
      "Собеседование завтра! Что мне надеть? || Әңгімелесу ертең! Не киейін?",
      "Надень рубашку. Джинсы не стоит. || Жейде киген дұрыс. Джинсы кимеген жөн.",
      "Говорить по-английски? || Ағылшынша сөйлейін бе?",
      "Да, конечно: работа ведь с туристами! || Иә, әрине: туристермен жұмыс қой!",
      "И приходи вовремя. И не говори слишком много. || Әрі уақытында бар. Тым көп сөйлеме.",
      "Тимур, это ты слишком много говоришь! || Тимур, тым көп сөйлейтін өзің ғой!",
    ],
    [
      "You should be on time. :: Вам стоит прийти вовремя. || Уақытында келгеніңіз жөн.",
      "You should not talk too much. :: Не стоит говорить слишком много. || Тым көп сөйлемеген жөн.",
      "What should I do? :: Что мне делать? || Маған не істеу керек?",
      "I think you should ask Timur. :: Думаю, вам стоит спросить Тимура. || Меніңше, Тимурдан сұраған жөн.",
      "Should I wear a suit? — Yes, you should. :: Мне надеть костюм? — Да. || Костюм кисем бе? — Иә, киген жөн.",
    ],
    {
      understand: [
        q("What should Dana wear?", "a shirt :: «You should wear a shirt.»", "jeans :: «You should not wear jeans.»", "a uniform :: Тимур говорит о рубашке. || Тимур жейде туралы айтады."),
        q("Why should Dana speak English?", "It is a job with tourists :: «it is a job with tourists!»", "Sam does not speak Kazakh :: Дело в работе. || Себебі — жұмыс."),
        q("Who talks too much?", "Timur :: «Timur, you talk too much!»", "Dana :: Так говорит Тимур, а Дана шутит в ответ. || Бұл — Тимурдың сөзі, Дана қалжыңмен жауап берді."),
      ],
      choose: [
        gap("Друг устал. Дайте совет. || Досыңыз шаршады. Кеңес беріңіз.", "You should ___ more.", "sleep :: После should — просто глагол. || should сөзінен кейін жай етістік.", "to sleep :: После should нет to. || should сөзінен кейін to жоқ.", "sleeping :: После should — sleep. || should сөзінен кейін — sleep."),
        gap("Совет перед собеседованием. || Әңгімелесу алдындағы кеңес.", "You ___ late.", "should not be :: Не стоит опаздывать. || Кешікпеген жөн.", "should be :: Это «стоит опоздать». || Бұл — «кешіккен жөн».", "do not should be :: С should нет do. || should сөзімен do айтылмайды."),
        gap("Вы не знаете, что делать. || Не істерге білмейсіз.", "What ___ do?", "should I :: В вопросе should впереди. || Сұрақта should алда тұрады.", "I should :: Поменяйте местами. || Орнын ауыстырыңыз.", "do I should :: С should нет do. || should сөзімен do айтылмайды."),
        gap("Мягкий совет. || Жұмсақ кеңес.", "I think ___ call her.", "you should :: I think you should… || I think you should… деп кеңес береміз.", "should you :: Это порядок вопроса. || Бұл — сұрақтың реті.", "you should to :: После should нет to. || should сөзінен кейін to жоқ."),
      ],
      build: [
        build("Дайте совет о времени. || Уақыт туралы кеңес беріңіз.", "You|should|be|on|time.", "should + be + on time. || should + be + on time ретімен.", { extra: ["to"] }),
        build("Попросите совета об одежде. || Киім туралы кеңес сұраңыз.", "What|should|I|wear|tomorrow?", "Сначала should, потом I. || Алдымен should, содан кейін I.", { extra: ["do"] }),
        build("Скажите, чего делать не стоит. || Не істемеген жөн екенін айтыңыз.", "You|should|not|drink|coffee|at night.", "should + not + глагол. || should + not + етістік.", { extra: ["to"] }),
      ],
      fix: [
        fix("You should to sleep more.", ["You should sleep more."], /\bshould to\b/, "Одно слово лишнее. || Бір сөз артық.", W.should, "modals"),
        fix("What I should do?", ["What should I do?"], /\bwhat i should\b/, "Поменяйте местами два слова. || Екі сөздің орнын ауыстырыңыз.", "В вопросе should перед I. || Сұрақта should I алдында тұрады.", "questions"),
        fix("You don't should wear jeans.", ["You shouldn't wear jeans."], /\bdo not should\b/, "С should слово do не нужно. || should сөзімен do керек емес.", "should not, shouldn't — без do. || should not, shouldn't — do-сыз.", "modals"),
      ],
      talk: [
        talk("I have a job interview tomorrow. What should I do?", "You should … You should not …", "You should be on time. You should not talk too much.", 8, /\bshould\b/, advice),
        talk("I am always tired. Give me some advice.", "I think you should …", "I think you should sleep more and go for a walk.", 6, /\bshould\b/, advice),
        talk("Now ask me for advice. What do you want to know?", "What should I …? Should I …?", "What should I cook for my guests? Should I buy a cake?", 5, /\bshould i\b/, [E.should, rule(/\b(what|where|when|how) I should\b/, "$1 should I", "В вопросе should перед I. || Сұрақта should I алдында тұрады.", "questions"), rule(/\bdo I should\b/, "should I", "С should нет do. || should сөзімен do айтылмайды.", "questions")]),
      ],
    },
  ),
  lesson(
    "EL-10-05",
    "Сегодня вы научитесь рассказывать о себе на собеседовании: I am good at… I can… I would like this job because… || Бүгін жұмысқа әңгімелесуде өзіңіз туралы айтуды үйренесіз: I am good at… I can… I would like this job because…",
    [
      "Расскажите о себе, Дана. || Өзіңіз туралы айтып беріңіз, Дана.",
      "Я студентка университета. Хорошо умею общаться с людьми и говорю на трёх языках: казахском, русском и английском. || Мен университет студентімін. Адамдармен жақсы тіл табысамын, үш тілде сөйлеймін: қазақша, орысша, ағылшынша.",
      "Почему вам интересна эта работа? || Бұл жұмыс сізді неге қызықтырады?",
      "Мне хотелось бы её получить, потому что я люблю знакомиться с людьми из других стран. || Бұл жұмысты алғым келеді, себебі басқа елден келген адамдармен танысқанды жақсы көремін.",
      "Когда вы можете начать? || Қашан бастай аласыз?",
      "С понедельника. А во сколько начинается работа? || Дүйсенбіден. Жұмыс сағат нешеде басталады?",
      "В девять. Мы вам позвоним! || Тоғызда. Сізге қоңырау шаламыз!",
    ],
    [
      "I am a student at university. :: Я студент(ка) университета. || Мен университет студентімін.",
      "I am good at talking to people. :: Я хорошо умею общаться с людьми. || Мен адамдармен жақсы тіл табысамын.",
      "I can speak three languages. :: Я говорю на трёх языках. || Мен үш тілде сөйлей аламын.",
      "I would like this job because I love meeting people. :: Мне хотелось бы эту работу, потому что я люблю знакомиться с людьми. || Бұл жұмысты қалаймын, себебі адамдармен танысқанды жақсы көремін.",
      "I can start on Monday. :: Я могу начать в понедельник. || Дүйсенбіде бастай аламын.",
      "What time does the work start? :: Во сколько начинается работа? || Жұмыс сағат нешеде басталады?",
    ],
    {
      understand: [
        q("What is Dana good at?", "talking to people :: «I am good at talking to people»", "cooking :: Она говорит об общении. || Ол тіл табысу туралы айтады.", "driving :: Она говорит об общении. || Ол тіл табысу туралы айтады."),
        q("Why does she want this job?", "She loves meeting people :: «because I love meeting people from other countries»", "The money is good :: О деньгах она не говорит. || Ол ақша туралы айтпайды."),
        q("What does Dana ask the manager?", "What time does the work start? :: «sorry — what time does the work start?»", "How much is the money? :: Она спрашивает о времени. || Ол уақыт туралы сұрайды.", "When can I start? :: Это спросил менеджер. || Мұны менеджер сұрады."),
      ],
      choose: [
        gap("Ваша сильная сторона — компьютеры. || Сіздің мықты жағыңыз — компьютер.", "I am good ___ computers.", "at :: good at — хорошо умею. || good at — жақсы білемін.", "in :: Готовое сочетание: good at. || Дайын тіркес: good at.", "with the :: Нужно good at. || good at керек."),
        gap("Что у вас получается? || Не қолыңыздан келеді?", "I am good at ___.", "cooking :: После at — глагол с -ing. || at сөзінен кейін — -ing.", "cook :: Не хватает -ing. || -ing жетіспейді.", "to cook :: После at — cooking. || at сөзінен кейін — cooking."),
        gap("Объясните причину. || Себебін түсіндіріңіз.", "I would like this job ___ I love children.", "because :: Причина: because. || Себеп: because.", "so :: so — поэтому: результат. || so — сондықтан: нәтиже.", "because of :: because of + слово, а не предложение. || because of + сөз, сөйлем емес."),
        gap("Представьтесь: вы учитель. || Өзіңізді таныстырыңыз: мұғалімсіз.", "I am ___.", "a teacher :: Профессия — с a. || Мамандық — a-мен.", "teacher :: Не хватает a. || a жетіспейді.", "the teacher :: Одна из многих: a. || Көптің бірі: a."),
      ],
      build: [
        build("Скажите, что вы хорошо умеете. || Нені жақсы білетініңізді айтыңыз.", "I|am|good|at|working|with children.", "good at + -ing. || good at + -ing ретімен.", { extra: ["in"] }),
        build("Скажите, когда можете начать. || Қашан бастай алатыныңызды айтыңыз.", "I|can|start|on|Monday.", W.can, { extra: ["to"] }),
        build("Объясните, почему хотите эту работу. || Бұл жұмысты неге қалайтыныңызды түсіндіріңіз.", "I|would like|this job|because|I|love|travelling.", "because + предложение. || because + сөйлем.", { extra: ["because of"] }),
      ],
      fix: [
        fix("I am good in English.", ["I am good at English."], /\bgood in\b/, "Одно слово нужно заменить. || Бір сөзді ауыстыру керек.", "Готовое сочетание: good at. || Дайын тіркес: good at.", "prepositions"),
        fix("I am good at cook.", ["I am good at cooking."], /\bat cook\b/, "Проверьте последнее слово. || Соңғы сөзді тексеріңіз.", "good at + -ing. || good at + -ing ретімен.", "verb_form"),
        fix("I want this job because of I love children.", ["I want this job because I love children."], /\bbecause of\b/, "Одно слово лишнее. || Бір сөз артық.", "because + предложение, без of. || because + сөйлем, of-сыз.", "word_order"),
      ],
      talk: [
        talk("Tell me about yourself.", "I am a … I am good at …", "I am a student. I am good at talking to people.", 8, /\bi am\b/, [E.job, E.engineer, E.noAm, rule(/\bgood in\b/, "good at", "Готовое сочетание: good at. || Дайын тіркес: good at.", "prepositions"), rule(/\bgood at (cook|talk|work|write|draw|sing|dance|drive|teach|speak|plan)\b/, "good at {$1:ing}", "good at + -ing. || good at + -ing ретімен.", "verb_form")]),
        talk("What can you do? Why would you like this job?", "I can … I would like this job because …", "I can speak three languages. I would like this job because I love travelling.", 9, /\bcan\b|\bbecause\b/, [E.can, E.wouldTo, rule(/\bbecause of (I|we|it is|my \w+ is)\b/, "because $1", "because + предложение, без of. || because + сөйлем, of-сыз.", "word_order")]),
        talk("When can you start? Do you have any questions?", "I can start on … What time does …?", "I can start on Monday. What time does the work start?", 7, /\bstart\b/, [E.can, E.on, rule(/\bwhat time (?:the )?(work|day|job) (starts?|finish(?:es)?)\b/, "what time does the $1 …", W.doAsk, "questions")]),
      ],
    },
  ),
  lesson(
    "EL-10-06",
    "Сегодня последний урок уровня: планы, прогнозы, советы и рассказ о первом дне. Вы молодец! || Бүгін деңгейдің соңғы сабағы: жоспар, болжам, кеңес және бірінші күн туралы әңгіме. Жарайсыз!",
    [
      "(утром) Сегодня я встречаю своих первых туристов — из Британии! Думаю, день будет долгим. || (таңертең) Бүгін алғашқы туристерімді қарсы аламын — Британиядан! Ұзақ күн болады деп ойлаймын.",
      "С туристами говори медленно. Удачи! || Туристермен баяу сөйле. Сәттілік!",
      "(вечером) Я уже познакомилась с коллегами и только что пришла домой. || (кешке) Ұжыммен танысып үлгердім, үйге жаңа ғана келдім.",
      "Ну как всё прошло? || Қалай өтті?",
      "Это был мой первый день, и он был потрясающий! Один человек из Манчестера спросил о тебе, Сэм! || Бұл менің бірінші күнім болды, керемет өтті! Манчестерден келген бір кісі сені сұрады, Сэм!",
      "Ха! Ну конечно. || Ха! Әрине.",
    ],
    [
      "Today I am going to meet my first tourists. :: Сегодня я встречаю своих первых туристов. || Бүгін алғашқы туристерімді қарсы аламын.",
      "I think it will be a long day. :: Думаю, день будет долгим. || Ұзақ күн болады деп ойлаймын.",
      "You should speak slowly. :: Вам стоит говорить медленно. || Баяу сөйлеген жөн.",
      "I have already met the team. :: Я уже познакомился (познакомилась) с коллегами. || Ұжыммен танысып үлгердім.",
      "It was my first day, and it was amazing! :: Это был мой первый день, и он был потрясающий! || Бұл менің бірінші күнім болды, керемет өтті!",
    ],
    {
      understand: [
        q("Where are the tourists from?", "Britain :: «my first tourists — from Britain!»", "China :: Они из Британии. || Олар Британиядан.", "Kazakhstan :: Они из Британии. || Олар Британиядан."),
        q("What does Sam say about tourists?", "Speak slowly :: «You should speak slowly with tourists.»", "Speak Russian :: Он советует говорить медленно. || Ол баяу сөйлеуге кеңес береді.", "Do not speak :: Он советует говорить медленно. || Ол баяу сөйлеуге кеңес береді."),
        q("How was Dana's first day?", "amazing :: «It was my first day, and it was amazing!»", "boring :: Она в восторге. || Ол өте риза.", "short :: Она думала, что день будет долгим. || Ол күн ұзақ болады деп ойлады."),
      ],
      choose: [
        gap("План на сегодня готов. || Бүгінгі жоспар дайын.", "Today I am going ___ my new team.", "to meet :: going to + глагол. || going to + етістік.", "meet :: Не хватает to. || to жетіспейді.", "meeting :: going to meet. || going to meet болуы керек."),
        gap("Ваш прогноз. || Сіздің болжамыңыз.", "I think it ___ a good day.", "will be :: Прогноз: will be. || Болжам: will be.", "will :: Не хватает be. || be жетіспейді.", "was :: was — о прошлом. || was — өткен туралы."),
        gap("Дело уже сделано. || Іс істеліп қойды.", "I have ___ met the team.", "already :: already — уже. || already — әлдеқашан.", "yet :: yet стоит в конце, в вопросе или с not. || yet соңында тұрады, сұрақта не not-пен.", "yesterday :: С have время не называют. || have сөзімен уақыт аталмайды."),
        gap("Дайте совет новичку. || Жаңа келген адамға кеңес беріңіз.", "You should ___ questions.", "ask :: После should — просто глагол. || should сөзінен кейін жай етістік.", "to ask :: После should нет to. || should сөзінен кейін to жоқ.", "asks :: После should нет -s. || should сөзінен кейін -s жоқ."),
      ],
      build: [
        build("Скажите прогноз на день. || Күнге болжам айтыңыз.", "I|think|it|will|be|a long day.", W.will, { extra: ["was"] }),
        build("Скажите, что только что пришли домой. || Үйге жаңа ғана келгеніңізді айтыңыз.", "I|have|just|come|home.", W.have3, { extra: ["to"] }),
        build("Подведите итог первого дня. || Бірінші күнді қорытындылаңыз.", "It|was|my|first day,|and|it was|amazing!", W.was, { extra: ["were"] }),
      ],
      fix: [
        fix("Today I going to meet my team.", ["Today I am going to meet my team.", "I am going to meet my team today."], /\bi going\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.going, "to_be"),
        fix("You should to speak slowly.", ["You should speak slowly."], /\bshould to\b/, "Одно слово лишнее. || Бір сөз артық.", W.should, "modals"),
        fix("I have already meet the team.", ["I have already met the team."], /\balready meet\b/, "Нужна третья форма. || Үшінші түр керек.", "meet → met → met. || meet → met → met болып өзгереді.", "present_perfect"),
      ],
      talk: [
        talk("What are you going to do tomorrow? How will the day be?", "I am going to … I think it will be …", "I am going to work and visit my mother. I think it will be a good day.", 10, /\bgoing to\b|\bwill\b/, [...going, ...future]),
        talk("A friend starts a new job on Monday. What is your advice?", "You should … You will …", "You should ask questions. You will like your new team.", 7, /\bshould\b/, [...advice, ...future]),
        talk("You have finished Elementary! What have you already learned? How was it?", "I have already … It was …", "I have already learned a lot of words. It was great!", 8, /\b(have|was)\b/, [E.pp, rule(/\bI have already learn\b/, "I have already learned", W.have3, "present_perfect"), rule(/(^|[.!?] )was (great|good|fun|interesting|difficult|amazing)\b/, "$1it was $2", "В английском нужен it. || Ағылшын тілінде it керек.", "to_be")]),
      ],
    },
  ),
];
