import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const JUST = "have / has + just + третья форма: только что. || have / has + just + үшінші түр: жаңа ғана.";
const YET = "yet — «уже?» в вопросе и «ещё не» после not; стоит в конце. || yet — сұрақта «әлде қашан ба?», not сөзінен кейін «әлі жоқ»; соңында тұрады.";
const ALREADY = "already стоит между have и глаголом. || already — have мен етістіктің арасында.";
const WHEN = "Сказано когда — прошедшее без have: I bought it yesterday. || Қашан екені айтылса — have-сіз өткен шақ: I bought it yesterday.";
const ON = "get on / get off — поезд, автобус; on the train. || get on / get off — пойыз, автобус; on the train.";
const perfect = [
  E.pp,
  rule(/\b(I|we|you|they|I've|we've) (?:am|are|has) just (\w+)/, "$1 have just $2", W.have3, "present_perfect"),
  rule(/\b(I)(?: am|'m) just (arrived|come|finished|bought|had|made|got)\b/, "$1 have just $2", W.have3, "present_perfect"),
  rule(/\b(he|she|it|my \w+) have (just|already)\b/, "$1 has $2", "he / she / it — has. || he / she / it сөздерімен — has.", "present_perfect"),
  rule(/\b(have|has) (just|already) (buyed|maked|goed|leaved|haved|doed|seed|getted)\b/, "…", W.have3, "present_perfect"),
  rule(/(?:^|[.!?,] |\band )(?:I|we|he|she|they) (?:have|has) (?:just |already )?(?:\w+ed|bought|seen|done|made|had|gone|been|left)\b[^.!?]{0,30}\b(?:yesterday|ago|(?!since )\w+ last (?:night|week|month|year))\b/, "…", WHEN, "tenses"),
];
const by = [
  rule(/\bby the (train|bus|car|taxi|plane|bike)\b/, "by $1", "by train, by bus — без the. || by train, by bus — the-сыз.", "articles"),
  rule(/\bby foot\b/, "on foot", "Пешком — on foot. || Жаяу — on foot.", "prepositions"),
  rule(/\b(go|went|come|came|travel) (?:to (\w+) )?(?:on|with|in) (?:a )?(train|bus|car|taxi|plane)\b/, "…", "На чём — by train, by bus. || Немен — by train, by bus.", "prepositions"),
];

/** Elementary, topic 9 «On the road». */
export const EL_09 = [
  lesson(
    "EL-09-01",
    "Сегодня вы научитесь говорить, что только что произошло и на чём вы ездите: I have just arrived. By train. || Бүгін жаңа ғана не болғанын және немен жүретініңізді айтуды үйренесіз: I have just arrived. By train.",
    [
      "Мам? Привет! Мы только что приехали на вокзал. || Мама? Сәлем! Біз вокзалға жаңа ғана келдік.",
      "Уже? В Астане холодно? || Келіп қалдыңдар ма? Астанада суық па?",
      "Очень! Минус двадцать пять. Сэм только что купил еду в дорогу. || Өте! Минус жиырма бес. Сэм жаңа ғана жолға тамақ сатып алды.",
      "Хорошо. Сэм, а как ты ездишь на работу? На автобусе? || Жақсы. Сэм, жұмысқа немен барасың? Автобуспен бе?",
      "Нет, хожу пешком. А сейчас — поездом в Алматы! || Жоқ, жаяу барамын. Ал қазір — пойызбен Алматыға!",
      "Мам, поезд только что пришёл. Пока! || Мама, пойыз жаңа ғана келді. Сау бол!",
    ],
    [
      "I have just arrived. :: Я только что приехал(а). || Мен жаңа ғана келдім.",
      "The train has just left. :: Поезд только что ушёл. || Пойыз жаңа ғана кетті.",
      "I have just bought some food. :: Я только что купил(а) еду. || Жаңа ғана тамақ сатып алдым.",
      "I go to Almaty by train. :: Я езжу в Алматы на поезде. || Алматыға пойызбен барамын.",
      "I go to work on foot. :: Я хожу на работу пешком. || Жұмысқа жаяу барамын.",
    ],
    {
      understand: [
        q("Where are Timur and Sam?", "at the station :: «We have just arrived at the station.»", "in Almaty :: В Алматы они ещё едут. || Алматыға енді барады.", "at home :: Они на вокзале. || Олар вокзалда."),
        q("What has Sam just done?", "He has bought some food :: «Sam has just bought some food for the train.»", "He has just called Saule :: Звонит Тимур. || Қоңырау шалып тұрған — Тимур."),
        q("How does Sam go to work?", "on foot :: «No, I go on foot.»", "by bus :: Так спросила Сауле, но он ответил: No. || Сәуле солай сұрады, ол No деді.", "by train :: Поездом — сейчас, в Алматы. || Пойызбен — қазір, Алматыға."),
      ],
      choose: [
        gap("Вы вошли в дом минуту назад. || Үйге бір минут бұрын кірдіңіз.", "I ___ come home.", `have just :: ${JUST}`, "am just :: Нужно have. || have керек.", "just have :: just стоит после have. || just сөзі have-тен кейін тұрады."),
        gap("Вы опоздали на автобус на минуту. || Автобустан бір минутқа кешіктіңіз.", "The bus has just ___.", "left :: leave → left. || leave → left болып өзгереді.", "leave :: Нужна третья форма: left. || Үшінші түр керек: left.", "leaved :: У leave своя форма: left. || leave етістігінің өз түрі бар: left."),
        gap("Как вы ездите в горы? || Тауға немен барасыз?", "We go ___ bus.", "by :: На чём — by. || Немен — by.", "on the :: Способ — by bus. || Тәсілі — by bus.", "with :: На чём — by. || Немен — by."),
        gap("Вы ходите пешком. || Жаяу жүресіз.", "I go to work ___ foot.", "on :: Пешком — on foot. || Жаяу — on foot.", "by :: by — транспорт, а пешком — on foot. || by — көлік, ал жаяу — on foot.", "with :: Пешком — on foot. || Жаяу — on foot."),
      ],
      build: [
        build("Скажите, что только что приехали. || Жаңа ғана келгеніңізді айтыңыз.", "We|have|just|arrived|at the hotel.", JUST, { extra: ["are"] }),
        build("Скажите о поезде. || Пойыз туралы айтыңыз.", "The train|has|just|left.", JUST, { extra: ["have"] }),
        build("Скажите, на чём ездите на работу. || Жұмысқа немен баратыныңызды айтыңыз.", "I|go|to work|by|bus.", "Сначала куда, потом by + транспорт. || Алдымен қайда, содан кейін by + көлік.", { extra: ["the"] }),
      ],
      fix: [
        fix("I am just arrived.", ["I have just arrived.", "I just arrived."], /\bam just\b/, "Вместо am — другое слово. || am орнына басқа сөз керек.", JUST, "present_perfect"),
        fix("She have just called.", ["She has just called."], /\bshe have\b/, "Что идёт с she? || she сөзімен не айтылады?", "he / she / it — has. || he / she / it сөздерімен — has.", "present_perfect"),
        fix("I go to Astana by the train.", ["I go to Astana by train."], /\bby the\b/, "Одно слово лишнее. || Бір сөз артық.", "by train, by bus — без the. || by train, by bus — the-сыз.", "articles"),
      ],
      talk: [
        talk("What have you just done?", "I have just …", "I have just come home from work.", 5, /\bhave just\b/, perfect),
        talk("How do you go to work, to school or to the shop?", "I go to … by … / on foot", "I go to work by bus. I go to the shop on foot.", 6, /\bby\b|\bon foot\b|\bwalk\b|\bdrive\b/, [E.noAm, ...by]),
        talk("What have the people near you just done? A friend, your mum, a colleague?", "My … has just …", "My brother has just made some tea.", 6, /\bhas just\b/, perfect),
      ],
    },
  ),
  lesson(
    "EL-09-02",
    "Сегодня вы научитесь спрашивать, готово ли уже дело: Have you packed yet? — Yes, I have. || Бүгін істің біткен-бітпегенін сұрауды үйренесіз: Have you packed yet? — Yes, I have.",
    [
      "Тимур, ты уже собрал сумку? || Тимур, сөмкеңді жинап қойдың ба?",
      "Нет. Поезд в десять, а сейчас только семь! || Жоқ. Пойыз онда, ал қазір сағат жеті ғана!",
      "А билеты уже купил? || Ал билеттерді алып қойдың ба?",
      "Да. На телефоне. || Иә. Телефонымда.",
      "Мама уже звонила? || Анаң қоңырау шалды ма?",
      "Да. Три раза! || Иә. Үш рет!",
      "А я собрался три дня назад… || Ал мен заттарымды үш күн бұрын жинап қойдым…",
    ],
    [
      "Have you packed your bag yet? :: Вы уже собрали сумку? || Сөмкеңізді жинап қойдыңыз ба?",
      "Yes, I have. / No, I have not. :: Да. / Нет. || Иә. / Жоқ.",
      "Has he bought the tickets yet? — Yes, he has. :: Он уже купил билеты? — Да. || Ол билеттерді алып қойды ма? — Иә.",
      "Have you done your homework yet? :: Вы уже сделали домашнее задание? || Үй тапсырмасын орындап қойдыңыз ба?",
    ],
    {
      understand: [
        q("Has Timur packed his bag?", "No, he has not :: «No, I have not. The train is at ten.»", "Yes, he has :: Собрался Сэм, три дня назад. || Жинап қойған — Сэм, үш күн бұрын."),
        q("Where are the tickets?", "on Timur's phone :: «Yes, I have. On my phone.»", "in Sam's bag :: Билеты в телефоне Тимура. || Билеттер Тимурдың телефонында.", "at the station :: Билеты уже куплены. || Билеттер алынған."),
        q("How many times has Timur's mother called?", "three :: «Yes, she has. Three times!»", "ten :: В десять уходит поезд. || Онда пойыз кетеді.", "She has not called :: Она звонила три раза. || Ол үш рет қоңырау шалды."),
      ],
      choose: [
        gap("Поезд скоро. Спросите друга. || Пойыз жақында. Досыңыздан сұраңыз.", "Have you packed ___?", "yet :: yet — в конце вопроса. || yet — сұрақтың соңында.", "already yet :: Хватит одного слова. || Бір сөз жеткілікті.", "ago :: ago — «назад». || ago — «бұрын»."),
        gap("Have you called Mum yet? — Позвонили. || Have you called Mum yet? — Қоңырау шалдыңыз.", "Yes, I ___.", "have :: Вопрос с Have — ответ с have. || Have сұрағына — have жауабы.", "did :: Вопрос начинается с Have. || Сұрақ Have сөзінен басталады.", "called :: Короткий ответ: Yes, I have. || Қысқа жауап: Yes, I have."),
        gap("Спросите о ней. || Ол (әйел) туралы сұраңыз.", "___ she arrived yet?", "Has :: she — Has. || she сөзімен — Has.", "Have :: Have — I, you, we, they. || Have — I, you, we, they сөздерімен.", "Is :: arrived — третья форма: Has. || arrived — үшінші түр: Has."),
        gap("Уроки. || Сабақ.", "Have you ___ your homework yet?", "done :: do → did → done. || do → did → done болып өзгереді.", "did :: После have — done. || have сөзінен кейін — done.", "do :: После have — done. || have сөзінен кейін — done."),
      ],
      build: [
        build("Спросите о сумке. || Сөмке туралы сұраңыз.", "Have|you|packed|your bag|yet?", YET, { extra: ["did"] }),
        build("Спросите о билетах: он купил? || Билеттер туралы сұраңыз: ол алды ма?", "Has|he|bought|the tickets|yet?", YET, { extra: ["have"] }),
        build("Спросите о завтраке. || Таңғы ас туралы сұраңыз.", "Have|you|had|breakfast|yet?", YET, { extra: ["did"] }),
      ],
      fix: [
        fix("You have packed your bag yet?", ["Have you packed your bag yet?"], /^you have\b/, "Поменяйте местами два первых слова. || Алғашқы екі сөздің орнын ауыстырыңыз.", "В вопросе have впереди. || Сұрақта have алда тұрады.", "questions"),
        fix("Have he called yet?", ["Has he called yet?"], /\bhave he\b/, "Что идёт с he? || he сөзімен не айтылады?", "he / she / it — has. || he / she / it сөздерімен — has.", "present_perfect"),
        fix("Have you did your homework yet?", ["Have you done your homework yet?"], /\byou did\b/, "Нужна третья форма. || Үшінші түр керек.", "do → did → done. || do → did → done болып өзгереді.", "present_perfect"),
      ],
      talk: [
        talk("Have you had dinner yet?", "Yes, I have. / No, I have not. I …", "No, I have not. I am cooking it now.", 4, /\bi have\b/, [...perfect, rule(/^(yes|no),? I (?:did|do|did not|didn't)\b[.!,]? (?:I am cooking|not yet|yet|I (?:have|had) (?:dinner|it))/, "…", "Вопрос с Have — ответ с have. || Have сұрағына — have жауабы.", "questions"), rule(/^yes,? I had\b(?=[.!,]|$)/, "Yes, I have", "Короткий ответ: Yes, I have. || Қысқа жауап: Yes, I have.", "questions")]),
        talk("Your friend is going on a trip tomorrow. Ask him or her two questions.", "Have you … yet?", "Have you packed your bag yet? Have you bought the tickets yet?", 7, /\bhave you\b/, [rule(/(^|[.!?] )you have (\w+ed|bought|done|made) ([^.!?]*)\?/, "$1have you $2 $3?", "В вопросе have впереди. || Сұрақта have алда тұрады.", "questions"), rule(/\bhave you (?:did|do)\b/, "have you done", W.have3, "present_perfect"), rule(/\bhave you (pack|call|finish|clean|cook|buy|make|see|get|write|take|book)\b/, "have you {$1:pp}", W.have3, "present_perfect")]),
        talk("What have you done today?", "I have …", "I have cleaned my room and called my mother.", 6, /\bhave (\w+ )?\w+/, [...perfect, rule(/\bI have (did|do)\b/, "I have done", W.have3, "present_perfect"), rule(/\bI have (went|go)\b/, "I have been", W.have3, "present_perfect")]),
      ],
    },
  ),
  lesson(
    "EL-09-03",
    "Сегодня вы научитесь говорить, что уже сделано, а что ещё нет, и называть, когда: already, not … yet, yesterday. || Бүгін не істеліп қойғанын, не әлі істелмегенін және қашан екенін айтуды үйренесіз: already, not … yet, yesterday.",
    [
      "Так, мой список. Билеты я уже купил. || Сонымен, тізімім. Билеттерді алып қойдым.",
      "Когда? || Қашан?",
      "Вчера. Но вещи ещё не собрал. || Кеше. Бірақ заттарымды әлі жинаған жоқпын.",
      "А подарки семье? || Ал отбасыңа сыйлық ше?",
      "Мама уже приготовила баурсаки… Подарки я ещё не купил! || Анам бауырсақ пісіріп қойды… Сыйлықтарды әлі алған жоқпын!",
      "Тимур! || Тимур-ай!",
    ],
    [
      "I have already bought the tickets. :: Я уже купил(а) билеты. || Билеттерді алып қойдым.",
      "I have not packed yet. :: Я ещё не собрал(а) вещи. || Заттарымды әлі жинаған жоқпын.",
      "She has already left. :: Она уже ушла. || Ол кетіп қалды.",
      "I bought them yesterday. :: Я купил(а) их вчера. || Оларды кеше алдым.",
      "Have you had lunch yet? — Yes, I had it at one. :: Вы уже пообедали? — Да, в час. || Түскі ас іштіңіз бе? — Иә, сағат бірде іштім.",
    ],
    {
      understand: [
        q("What has Timur already done?", "He has bought the tickets :: «I have already bought the tickets.»", "He has packed :: «But I have not packed yet.»", "He has bought presents :: «I have not bought any presents yet!»"),
        q("When did he buy the tickets?", "yesterday :: «I bought them yesterday.»", "today :: Он сказал: yesterday. || Ол yesterday деді.", "three days ago :: Три дня назад собрался Сэм. || Үш күн бұрын Сэм жиналды."),
        q("Who has made baursaks?", "Timur's mum :: «Mum has already made baursaks…»", "Sam :: Сэм только спрашивает. || Сэм тек сұрап тұр."),
      ],
      choose: [
        gap("Дело сделано. || Іс бітті.", "I have ___ my room.", "already cleaned :: already — между have и глаголом. || already — have мен етістіктің арасында.", "cleaned already the :: already стоит раньше. || already ертерек тұрады.", "already clean :: Нужна третья форма: cleaned. || Үшінші түр керек: cleaned."),
        gap("Ещё не сделано. || Әлі істелмеді.", "I have not called him ___.", "yet :: Ещё не — not … yet. || Әлі жоқ — not … yet.", "already :: already — уже сделано. || already — істеліп қойды.", "just :: just — только что. || just — жаңа ғана."),
        gap("Вы называете время. || Уақытын айтасыз.", "I ___ it yesterday.", "bought :: Есть yesterday — без have. || yesterday бар — have-сіз.", "have bought :: С yesterday have не нужно. || yesterday сөзімен have керек емес.", "have already bought :: С yesterday have не нужно. || yesterday сөзімен have керек емес."),
        gap("Её уже нет. || Ол кетіп қалды.", "She ___ already left.", "has :: she — has. || she сөзімен — has.", "have :: have — I, you, we, they. || have — I, you, we, they сөздерімен.", "is :: left — третья форма: has. || left — үшінші түр: has."),
      ],
      build: [
        build("Скажите, что уже пообедали. || Түскі ас ішіп қойғаныңызды айтыңыз.", "I|have|already|had|lunch.", ALREADY, { extra: ["yet"] }),
        build("Скажите, что ещё не собрались. || Әлі жиналмағаныңызды айтыңыз.", "I|have|not|packed|yet.", YET, { extra: ["already"] }),
        build("Скажите, когда купили билет. || Билетті қашан алғаныңызды айтыңыз.", "I|bought|the ticket|two days|ago.", WHEN, { extra: ["have"], also: ["two days ago I bought the ticket"] }),
      ],
      fix: [
        fix("I have bought already the tickets.", ["I have already bought the tickets.", "I have bought the tickets already."], /\bbought already the\b/, "Переставьте одно слово. || Бір сөздің орнын ауыстырыңыз.", ALREADY, "word_order"),
        fix("I have bought them yesterday.", ["I bought them yesterday.", "Yesterday I bought them."], /\bhave bought\b/, "Названо время: yesterday. || Уақыты айтылған: yesterday.", WHEN, "tenses"),
        fix("I have already not packed.", ["I have not packed yet."], /\balready not\b/, "«Ещё не» — другое слово, в конце. || «Әлі жоқ» — басқа сөз, соңында.", YET, "present_perfect"),
      ],
      talk: [
        talk("What have you already done today?", "I have already …", "I have already had breakfast and washed the dishes.", 6, /\balready\b/, [...perfect, rule(/\bI already have (\w+ed|bought|done|made|had|seen)\b/, "I have already $1", ALREADY, "word_order")]),
        talk("What have you not done yet?", "I have not … yet", "I have not called my mother yet.", 6, /\bnot\b/, [...perfect, rule(/\b(?:haven't|have not) (call|cook|clean|finish|pack|buy|do|make|see|go|write)\b/, "have not {$1:pp}", W.have3, "present_perfect")]),
        talk("When did you last buy a ticket? Where did you go?", "I bought … ago / last …", "I bought a ticket last month. I went to Astana.", 7, /\bbought\b|\bwent\b/, [...perfect, E.wasGo, E.past, E.went, rule(/\bbuyed\b/, "bought", W.irregular, "past_simple")]),
      ],
    },
  ),
  lesson(
    "EL-09-04",
    "Сегодня вы научитесь говорить о погоде и о посадке в поезд: It is snowing. Get on the train! || Бүгін ауа райы туралы және пойызға міну туралы айтуды үйренесіз: It is snowing. Get on the train!",
    [
      "Сэм, садись в поезд, быстрее! Снег идёт! || Сэм, пойызға мін, тез! Қар жауып тұр!",
      "Я уже в поезде. Минус двадцать пять! || Мен пойыздамын. Минус жиырма бес!",
      "Какая погода в Астане? || Астанада ауа райы қандай?",
      "Очень холодно и ветрено. || Өте суық, жел соғып тұр.",
      "А в Алматы минус пять. И солнечно! || Ал Алматыда минус бес. Күн ашық!",
      "Доброе утро, мам! Мы только что вышли из поезда. Здесь тепло! || Қайырлы таң, мама! Біз пойыздан жаңа түстік. Мұнда жылы!",
    ],
    [
      "Get on the train! :: Садитесь в поезд! || Пойызға мініңіз!",
      "We got off the train in Almaty. :: Мы вышли из поезда в Алматы. || Біз Алматыда пойыздан түстік.",
      "I am on the train now. :: Я сейчас в поезде. || Мен қазір пойыздамын.",
      "What is the weather like in Almaty? :: Какая погода в Алматы? || Алматыда ауа райы қандай?",
      "It is snowing. It is minus twenty. :: Идёт снег. Минус двадцать. || Қар жауып тұр. Минус жиырма.",
    ],
    {
      understand: [
        q("What is the weather like in Astana?", "very cold and windy :: «It is very cold and windy.»", "sunny :: Солнечно в Алматы. || Күн ашық — Алматыда.", "warm :: Минус двадцать пять! || Минус жиырма бес!"),
        q("What is the temperature in Almaty?", "minus five :: «In Almaty it is minus five. And sunny!»", "minus twenty-five :: Это в Астане. || Бұл — Астанада.", "plus five :: minus — ниже нуля. || minus — нөлден төмен."),
        q("Where are they at the end?", "in Almaty :: «We have just got off the train. It is warm here!»", "on the train :: got off — вышли. || got off — түсті.", "in Astana :: Они уже приехали. || Олар келіп қойды."),
      ],
      choose: [
        gap("Поезд отходит! || Пойыз қозғалып барады!", "Quick, get ___ the train!", "on :: Сесть в поезд — get on. || Пойызға міну — get on.", "off :: get off — выйти. || get off — түсу.", "in :: С поездом — get on. || Пойызбен — get on."),
        gap("Вы звоните из вагона. || Вагоннан қоңырау шалып тұрсыз.", "I am ___ the train.", "on :: В поезде — on the train. || Пойызда — on the train.", "in :: in — a car, a taxi. || in — a car, a taxi сөздерімен.", "by :: by train — «поездом». || by train — «пойызбен»."),
        gap("За окном снег. || Терезе сыртында қар.", "It ___ now.", "is snowing :: Сейчас: is + -ing. || Қазір: is + -ing.", "snowing :: Не хватает is. || is жетіспейді.", "is snow :: Не хватает -ing. || -ing жетіспейді."),
        gap("Спросите о погоде. || Ауа райын сұраңыз.", "What is the weather ___?", "like :: What is … like? — какой? || What is … like? — қандай?", "how :: Или How is the weather? || Немесе How is the weather?", "look :: Готовый вопрос: What is … like? || Дайын сұрақ: What is … like?"),
      ],
      build: [
        build("Спросите о погоде в Шымкенте. || Шымкенттегі ауа райын сұраңыз.", "What|is|the weather|like|in Shymkent?", W.beAsk, { extra: ["does"] }),
        build("Скажите, где вышли. || Қай жерде түскеніңізді айтыңыз.", "We|got off|the bus|in|the city centre.", ON, { extra: ["got on"] }),
        build("Скажите о температуре. || Температураны айтыңыз.", "It|is|minus|ten|in Astana.", "О погоде всегда It is. || Ауа райы туралы әрқашан It is.", { extra: ["are"] }),
      ],
      fix: [
        fix("Is snowing today.", ["It is snowing today."], /^is snowing\b/, "Не хватает первого слова. || Бірінші сөз жетіспейді.", "О погоде: It is… || Ауа райы туралы: It is…", "to_be"),
        fix("I am in the train now.", ["I am on the train now.", "I am on the train."], /\bin the train\b/, "Одно слово нужно заменить. || Бір сөзді ауыстыру керек.", "on the train, on the bus; но in a car. || on the train, on the bus; бірақ in a car.", "prepositions"),
        fix("We went out from the train in Almaty.", ["We got off the train in Almaty."], /\bwent out\b/, "Для поезда есть готовое выражение. || Пойызға дайын тіркес бар.", ON, "vocabulary"),
      ],
      talk: [
        talk("What is the weather like in your city today?", "It is … and …", "It is cold and sunny. It is minus five.", 5, /\bit is\b/, [rule(/(^|[.!?] )(?:is|today) (cold|hot|warm|sunny|windy|snowing|raining|cloudy)\b/, "$1it is $2", "О погоде: It is… || Ауа райы туралы: It is…", "to_be"), rule(/\bit is (snow|rain)\b/, "it is $1ing", W.now, "present_continuous"), rule(/\bit (snowing|raining|cold|hot|warm|sunny|windy)\b/, "it is $1", W.needBe, "to_be")]),
        talk("What is the weather like there in winter and in summer?", "In winter it is … In summer it is …", "In winter it is very cold. In summer it is hot.", 8, /\b(winter|summer)\b/, [rule(/\bin (winter|summer|spring|autumn) (cold|hot|warm|very|sunny|windy)\b/, "in $1 it is $2", "О погоде: it is… || Ауа райы туралы: it is…", "to_be")]),
        talk("You are on a train or a bus. A friend calls: where are you?", "I am on the … I got on in …", "I am on the train. I got on in Astana.", 5, /\bon the\b/, [rule(/\bI(?: am|'m) in the (train|bus|plane)\b/, "I am on the $1", ON, "prepositions"), rule(/\bon (train|bus|plane)\b/, "on the $1", W.the, "articles")]),
      ],
    },
  ),
  lesson(
    "EL-09-05",
    "Сегодня вы научитесь покупать билет и узнавать время, платформу и сколько ехать. || Бүгін билет сатып алуды және уақытын, платформасын, қанша жүретінін сұрауды үйренесіз.",
    [
      "Здравствуйте. Билет до Бурабая и обратно, пожалуйста. || Сәлеметсіз бе. Бурабайға барып-қайтуға билет берсеңіз.",
      "На субботу? Шесть тысяч тенге. || Сенбіге ме? Алты мың теңге.",
      "Во сколько отправляется поезд? || Пойыз сағат нешеде жүреді?",
      "В семь утра. || Таңғы жетіде.",
      "С какой платформы? || Қай платформадан?",
      "Третья платформа. || Үшінші платформа.",
      "А сколько ехать? || Қанша уақыт жүреді?",
      "Около четырёх часов. || Шамамен төрт сағат.",
    ],
    [
      "A return ticket to Burabay, please. :: Билет до Бурабая и обратно, пожалуйста. || Бурабайға барып-қайтуға билет берсеңіз.",
      "A single ticket to Almaty, please. :: Билет до Алматы в одну сторону, пожалуйста. || Алматыға бір жаққа билет берсеңіз.",
      "What time does the train leave? — It leaves at ten. :: Во сколько отправляется поезд? — В десять. || Пойыз нешеде жүреді? — Онда жүреді.",
      "Which platform is it? :: Какая платформа? || Қай платформа?",
      "How long does it take? — It takes about four hours. :: Сколько ехать? — Около четырёх часов. || Қанша уақыт жүреді? — Шамамен төрт сағат.",
    ],
    {
      understand: [
        q("What ticket does Sam buy?", "a return ticket :: «A return ticket to Burabay, please.»", "a single ticket :: return — туда и обратно. || return — барып-қайту."),
        q("What time does the train leave?", "at 7 in the morning :: «It leaves at seven in the morning.»", "at 3 :: Три — номер платформы. || Үш — платформаның нөмірі.", "at 4 :: Четыре часа — время в пути. || Төрт сағат — жолдағы уақыт."),
        q("How long does it take?", "about four hours :: «It takes about four hours.»", "about seven hours :: В семь поезд отправляется. || Жетіде пойыз жүреді.", "six hours :: Шесть тысяч — цена. || Алты мың — бағасы."),
      ],
      choose: [
        gap("Нужен билет туда и обратно. || Барып-қайтуға билет керек.", "A ___ ticket to Astana, please.", "return :: return — туда и обратно. || return — барып-қайту.", "single :: single — в одну сторону. || single — бір жаққа.", "back :: Туда и обратно — return. || Барып-қайту — return."),
        gap("Билет до Алматы. || Алматыға билет.", "One ticket ___ Almaty, please.", "to :: Куда — to. || Қайда — to.", "on :: «На Алматы» — to Almaty. || «Алматыға» — to Almaty.", "in :: Куда — to. || Қайда — to."),
        gap("Узнайте время отправления. || Жүру уақытын біліңіз.", "What time ___ the train leave?", "does :: does + поезд + leave. || does + пойыз + leave ретімен.", "is :: leave — действие: does. || leave — іс-әрекет: does.", "do :: Поезд один: does. || Пойыз біреу: does."),
        gap("Узнайте время в пути. || Жолдағы уақытты біліңіз.", "How ___ does it take?", "long :: How long — сколько времени. || How long — қанша уақыт.", "many :: How many — сколько штук. || How many — неше дана.", "far :: How far — как далеко. || How far — қаншалықты алыс."),
      ],
      build: [
        build("Купите билет в одну сторону. || Бір жаққа билет алыңыз.", "A|single|ticket|to|Taraz,|please.", "single ticket + to + город. || single ticket + to + қала.", { extra: ["on"] }),
        build("Спросите об автобусе. || Автобус туралы сұраңыз.", "What time|does|the bus|leave?", W.does, { extra: ["leaves"] }),
        build("Скажите, сколько ехать. || Қанша жүретінін айтыңыз.", "It|takes|about|three|hours.", "It takes + время. || It takes + уақыт.", { extra: ["is"] }),
      ],
      fix: [
        fix("One ticket on Almaty, please.", ["One ticket to Almaty, please.", "A ticket to Almaty, please."], /\bon almaty\b/, "Одно слово нужно заменить. || Бір сөзді ауыстыру керек.", "Билет куда — a ticket to… || Қайда билет — a ticket to…", "prepositions"),
        fix("What time leaves the train?", ["What time does the train leave?"], /\btime leaves\b/, "Вопросу не хватает does. || Сұраққа does жетіспейді.", W.doAsk, "questions"),
        fix("How much time it goes?", ["How long does it take?"], /\bit goes\b/, "Есть готовый вопрос: How long… || Дайын сұрақ бар: How long…", "Сколько ехать? — How long does it take? || Қанша жүреді? — How long does it take?", "questions"),
      ],
      talk: [
        talk("Hello! This is the ticket office. How can I help you?", "A single / return ticket to …, please.", "Hello! A return ticket to Turkestan for Friday, please.", 5, /\bticket to\b/, [rule(/\bticket (?:on|in) (?!monday|tuesday|wednesday|thursday|friday|saturday|sunday)(\w+)/, "ticket to $1", "Билет куда — a ticket to… || Қайда билет — a ticket to…", "prepositions"), rule(/\b(two|three|four) ticket\b/, "$1 tickets", W.plural, "nouns")]),
        talk("OK. Any questions about the train?", "What time does …? Which platform …? How long …?", "What time does the train leave? Which platform is it?", 7, /\b(what time|which|how long|when)\b/, [rule(/\bwhat time (?:the )?(train|bus) leaves?\b/, "what time does the $1 leave", W.doAsk, "questions"), rule(/\bwhat time (leaves|goes)\b/, "…", W.doAsk, "questions"), rule(/\bhow much time (?:does )?it (?:goes?|takes?)\b/, "how long does it take", "How long does it take? — готовый вопрос. || How long does it take? — дайын сұрақ.", "questions")]),
        talk("How long does it take from your home to your work or school?", "It takes about …", "It takes about twenty minutes by bus.", 5, /\btakes\b/, [rule(/(^|[.!?,] )it take\b/, "$1it takes", W.s, "present_simple"), ...by]),
      ],
    },
  ),
  lesson(
    "EL-09-06",
    "Сегодня повторяем: вы приехали! Расскажете, как прошла дорога, что уже сделали и какая погода. || Бүгін қайталаймыз: сіз келдіңіз! Жолыңыз қалай болғанын, не істеп үлгергеніңізді және ауа райын айтасыз.",
    [
      "С приездом! Как поезд? || Қош келдіңіздер! Пойыз қалай болды?",
      "Долго! Мы выехали из Астаны вчера в десять вечера. Только что приехали. || Ұзақ! Астанадан кеше кешкі онда шықтық. Жаңа ғана келдік.",
      "Вы уже завтракали? || Таңғы ас іштіңдер ме?",
      "Нет. Зато я уже увидел горы. Вот это да! || Жоқ. Бірақ мен тауларды көріп үлгердім. Керемет!",
      "Я уже приготовила баурсаки. Заходите! || Мен бауырсақ пісіріп қойдым. Кіріңдер!",
      "Здесь солнце! А в Астане было минус двадцать пять. || Мұнда күн ашық! Ал Астанада минус жиырма бес болды.",
    ],
    [
      "We have just arrived in Almaty. :: Мы только что приехали в Алматы. || Алматыға жаңа ғана келдік.",
      "Have you had breakfast yet? :: Вы уже завтракали? || Таңғы ас іштіңіз бе?",
      "I have already seen the mountains. :: Я уже увидел(а) горы. || Тауларды көріп үлгердім.",
      "We left Astana last night. :: Мы выехали из Астаны вчера вечером. || Астанадан кеше кешке шықтық.",
      "We came by train. It is sunny here! :: Мы приехали на поезде. Здесь солнечно! || Пойызбен келдік. Мұнда күн ашық!",
    ],
    {
      understand: [
        q("When did they leave Astana?", "last night :: «We left Astana at ten last night.»", "this morning :: Утром они приехали. || Таңертең олар келді.", "two days ago :: Вчера вечером. || Кеше кешке."),
        q("Have they had breakfast?", "No, they have not :: «No, we have not.»", "Yes, they have :: Баурсаки их ещё ждут. || Бауырсақ әлі күтіп тұр."),
        q("What has Sam already seen?", "the mountains :: «But I have already seen the mountains — wow!»", "the lake :: Он увидел горы. || Ол тауларды көрді."),
      ],
      choose: [
        gap("Поезд был вчера. || Пойыз кеше болды.", "We ___ Astana last night.", "left :: Есть last night — без have. || last night бар — have-сіз.", "have left :: С last night have не нужно. || last night сөзімен have керек емес.", "leaved :: leave → left. || leave → left болып өзгереді."),
        gap("Вы вышли на перрон минуту назад. || Перронға бір минут бұрын шықтыңыз.", "We have ___ arrived.", "just :: Только что — just. || Жаңа ғана — just.", "yet :: yet — в конце, с вопросом или not. || yet — соңында, сұрақпен не not-пен.", "ago :: ago — «назад». || ago — «бұрын»."),
        gap("Горы вы уже видели. || Тауларды көріп қойдыңыз.", "I have already ___ the mountains.", "seen :: see → saw → seen. || see → saw → seen болып өзгереді.", "saw :: После have — seen. || have сөзінен кейін — seen.", "see :: После have — seen. || have сөзінен кейін — seen."),
        gap("На чём приехали? || Немен келдіңіздер?", "We came ___ train.", "by :: На чём — by. || Немен — by.", "with :: На чём — by. || Немен — by.", "on :: Способ — by train. || Тәсілі — by train."),
      ],
      build: [
        build("Скажите, что только приехали. || Жаңа келгеніңізді айтыңыз.", "We|have|just|arrived|in Almaty.", JUST, { extra: ["yet"] }),
        build("Спросите гостей о завтраке. || Қонақтардан таңғы ас туралы сұраңыз.", "Have|you|had|breakfast|yet?", YET, { extra: ["already"] }),
        build("Скажите, как прошла дорога. || Жол қалай болғанын айтыңыз.", "We|came|by|train|last night.", W.irregular, { extra: ["the"], also: ["last night we came by train"] }),
      ],
      fix: [
        fix("We have left Astana last night.", ["We left Astana last night.", "Last night we left Astana."], /\bhave left\b/, "Названо время: last night. || Уақыты айтылған: last night.", WHEN, "tenses"),
        fix("I have already see the mountains.", ["I have already seen the mountains."], /\balready see\b/, "Нужна третья форма. || Үшінші түр керек.", "see → saw → seen. || see → saw → seen болып өзгереді.", "present_perfect"),
        fix("Did you had breakfast yet?", ["Have you had breakfast yet?", "Did you have breakfast yet?"], /\bdid you had\b/, "Вопрос с yet начинается с Have. || yet сөзі бар сұрақ Have-тен басталады.", YET, "present_perfect"),
      ],
      talk: [
        talk("Welcome! How was your trip?", "It was … We left … We have just arrived.", "It was long. We left Astana last night. We have just arrived.", 8, /\b(was|left|came|arrived)\b/, [...perfect, E.wasGo, ...by]),
        talk("What have you already seen or done here?", "I have already …", "I have already seen the mountains and had some tea.", 7, /\bhave already\b/, perfect),
        talk("What is the weather like here? And in your city?", "It is … here. In … it is …", "It is sunny here. In Astana it is very cold.", 7, /\bit is\b/, [rule(/\bit (snowing|raining|cold|hot|warm|sunny|windy)\b/, "it is $1", W.needBe, "to_be"), rule(/\bhere (cold|hot|warm|sunny|windy)\b/, "it is $1 here", "О погоде: it is… || Ауа райы туралы: it is…", "to_be")]),
      ],
    },
  ),
];
