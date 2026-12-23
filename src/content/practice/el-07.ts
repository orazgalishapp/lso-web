import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const DIDNT = "did not + глагол в начальной форме: прошедшее уже есть в did. || did not + бастапқы түрдегі етістік: өткен шақ did сөзінде тұр.";
const past = [E.wasGo, E.past, E.went, rule(/\b(seed|buyed|maked|writed|winned|singed|meeted|haved|comed|getted|taked|eated|flied)\b/, "…", W.irregular, "past_simple")];
const born = [
  rule(/\b(I|he|she) born\b/, "$1 was born", "Родился — was born. || Туған — was born.", "to_be"),
  rule(/\b(I|he|she)(?: am|'m| is|'s) born\b/, "$1 was born", "Родился — was born: это прошлое. || Туған — was born: бұл өткен шақ.", "to_be"),
  rule(/\bin (\d{4}) year\b/, "in $1", "in 1982 — без слова year. || in 1982 — year сөзінсіз.", "vocabulary"),
];
const did = [E.didSaw, rule(/(?:^|[.?!] )(what|where|when|who) you (did|went|saw|had|made|bought)\b(?=[^.!]*\?)/, "…", W.didAsk, "questions")];

/** Elementary, topic 7 «People and stories». */
export const EL_07 = [
  lesson(
    "EL-07-01",
    "Сегодня вы научитесь рассказывать о прошлом с особыми формами: go → went, see → saw, sing → sang. || Бүгін өткен шақта ерекше формасы бар етістіктерді қолдануды үйренесіз: go → went, see → saw, sing → sang.",
    [
      "Дана, почему китайцы так любят Димаша? || Дана, қытайлар Димашты неге сонша жақсы көреді?",
      "В 2017 году он поехал в Китай. Пел в телешоу и стал очень знаменитым! || 2017 жылы ол Қытайға барды. Телешоуда ән айтып, өте танымал болды!",
      "Ого. Он победил? || О! Ол жеңді ме?",
      "Нет, но все его полюбили! Я посмотрела это шоу на YouTube десять раз. || Жоқ, бірақ бәрі оны жақсы көріп кетті! Мен ол шоуды YouTube-тан он рет көрдім.",
      "Десять раз?! || Он рет пе?!",
      "Ну ладно… двадцать. || Жарайды… жиырма.",
    ],
    [
      "Dimash went to China in 2017. :: В 2017 году Димаш поехал в Китай. || Димаш 2017 жылы Қытайға барды.",
      "He sang on a TV show. :: Он пел в телешоу. || Ол телешоуда ән айтты.",
      "I saw Dimash on TV. :: Я видел(а) Димаша по телевизору. || Димашты теледидардан көрдім.",
      "I went to Turkey last year. :: В прошлом году я ездил(а) в Турцию. || Былтыр Түркияға бардым.",
      "Chinese people love his songs. :: Китайцы любят его песни. || Қытайлар оның әндерін жақсы көреді.",
    ],
    {
      understand: [
        q("When did Dimash go to China?", "in 2017 :: «He went to China in 2017.»", "in 2007 :: Дана сказала: 2017. || Дана 2017 деді.", "last week :: Это было в 2017 году. || Бұл 2017 жылы болды."),
        q("Did he win the show?", "No, he did not :: «He did not win — but everybody loved him!»", "Yes, he did :: Он не победил, но стал знаменитым. || Ол жеңген жоқ, бірақ танымал болды."),
        q("How many times did Dana see the show?", "twenty :: «OK… twenty.»", "ten :: Сначала она сказала ten, а потом призналась. || Алдымен ten деді, кейін шынын айтты.", "two :: Дана призналась: двадцать. || Дана мойындады: жиырма."),
      ],
      choose: [
        gap("Прошлым летом. || Өткен жазда.", "We ___ to Turkestan last summer.", "went :: go → went. || go → went болып өзгереді.", "goed :: У go своя форма: went. || go етістігінің өз түрі бар: went.", "go :: Это было прошлым летом: went. || Бұл өткен жазда болды: went."),
        gap("Вчера на улице. || Кеше көшеде.", "I ___ my teacher in the park.", "saw :: see → saw. || see → saw болып өзгереді.", "seed :: У see своя форма: saw. || see етістігінің өз түрі бар: saw.", "see :: Это было вчера: saw. || Бұл кеше болды: saw."),
        gap("Назовите год. || Жылын айтыңыз.", "He went to China ___ 2017.", "in :: Год — in. || Жыл — in.", "on :: on — день или дата. || on — күн не дата.", "at :: at — время на часах. || at — сағаттағы уақыт."),
        gap("Жители Китая. || Қытай тұрғындары.", "___ people love Dimash.", "Chinese :: Китайский, китайцы — Chinese. || Қытай, қытайлық — Chinese.", "China :: China — страна. || China — ел.", "Chinas :: Нужно слово Chinese. || Chinese сөзі керек."),
      ],
      build: [
        build("Скажите о прошлогодней поездке. || Былтырғы сапар туралы айтыңыз.", "I|went|to|Turkey|last year.", W.irregular, { extra: ["was"], also: ["last year I went to Turkey"] }),
        build("Расскажите о певце. || Әнші туралы айтыңыз.", "He|sang|on|a TV show|in 2017.", W.irregular, { extra: ["sing"], also: ["in 2017 he sang on a TV show"] }),
        build("Скажите, кого видели. || Кімді көргеніңізді айтыңыз.", "I|saw|my friend|at the concert.", W.irregular, { extra: ["see"] }),
      ],
      fix: [
        fix("I goed to Astana last month.", ["I went to Astana last month.", "Last month I went to Astana."], /\bgoed\b/, "У go особая форма. || go етістігінің ерекше түрі бар.", W.irregular, "past_simple"),
        fix("Yesterday I see a good film.", ["Yesterday I saw a good film.", "I saw a good film yesterday."], /\bi see\b/, "Это было вчера. || Бұл кеше болды.", "see → saw. || see → saw болып өзгереді.", "past_simple"),
        fix("He was went to China.", ["He went to China."], /\bwas went\b/, "Одно слово лишнее. || Бір сөз артық.", "went уже прошедшее, was не нужно. || went — өткен шақ, was керек емес.", "past_simple"),
      ],
      talk: [
        talk("Where did you go last year?", "I went to …", "I went to Turkey last year with my family.", 5, /\b(went|was|were)\b/, [...past, rule(/\bwent in (\w+)(?= last|[.!,]| with)/, "went to $1", "Поехать куда — go to. || Бір жерге бару — go to.", "prepositions")]),
        talk("What did you see there? What did you eat?", "I saw … I ate / had …", "I saw the sea and old towns. I had fish every day.", 6, /\b(saw|ate|had|went)\b/, past),
        talk("Tell me about a famous singer or sportsperson. What did he or she do?", "He / She sang / won / went …", "Dimash sang on a TV show in China. He became famous.", 7, /\b(sang|won|went|became|was|had|made|wrote|saw|\w+ed)\b/, [...past, ...born]),
      ],
    },
  ),
  lesson(
    "EL-07-02",
    "Сегодня вы научитесь рассказывать о жизни человека: где и когда родился, кем стал, что выиграл. || Бүгін адамның өмірі туралы айтуды үйренесіз: қайда, қашан туған, кім болған, не жеңіп алған.",
    [
      "Вопрос первый: этот боксёр родился в Караганде в 1982 году. || Бірінші сұрақ: бұл боксшы 1982 жылы Қарағандыда туған.",
      "GGG! Геннадий Головкин! || GGG! Геннадий Головкин ғой!",
      "Да! Он начал заниматься боксом ещё мальчиком. || Иә! Ол боксты бала кезінен бастаған.",
      "И в 2004 году выиграл серебряную медаль на Олимпийских играх. || Әрі 2004 жылы Олимпиада ойындарында күміс медаль жеңіп алған.",
      "Вопрос второй: в 2012 году в Лондоне она выиграла золотую медаль. || Екінші сұрақ: 2012 жылы Лондонда ол алтын медаль жеңіп алған.",
      "Ольга Рыпакова! || Ольга Рыпакова ғой!",
    ],
    [
      "Golovkin was born in Karaganda in 1982. :: Головкин родился в Караганде в 1982 году. || Головкин 1982 жылы Қарағандыда туған.",
      "I was born in Shymkent. :: Я родился (родилась) в Шымкенте. || Мен Шымкентте тудым.",
      "He became a boxer when he was young. :: Он стал боксёром в молодости. || Ол жас кезінде боксшы болды.",
      "She won a gold medal in 2012. :: В 2012 году она выиграла золотую медаль. || Ол 2012 жылы алтын медаль жеңіп алды.",
    ],
    {
      understand: [
        q("Where was Golovkin born?", "in Karaganda :: «this boxer was born in Karaganda in 1982»", "in London :: В Лондоне победила Ольга Рыпакова. || Лондонда Ольга Рыпакова жеңді.", "in Athens :: Он родился в Караганде. || Ол Қарағандыда туған."),
        q("What medal did Golovkin win in 2004?", "silver :: «he won a silver medal at the Olympic Games in 2004»", "gold :: Золото — у Ольги Рыпаковой. || Алтын — Ольга Рыпакованікі."),
        q("Who won a gold medal in 2012?", "Olga Rypakova :: Дана отвечает: «Olga Rypakova!» || Дана «Olga Rypakova!» деп жауап берді.", "Dana :: Дана отвечает на вопрос. || Дана сұраққа жауап беріп тұр.", "Gennady Golovkin :: У него серебро 2004 года. || Оның 2004 жылғы күмісі бар."),
      ],
      choose: [
        gap("Говорим о месте рождения. || Туған жер туралы.", "She ___ born in Semey.", "was :: Родилась — was born. || Туған — was born.", "is :: Это прошлое: was born. || Бұл өткен шақ: was born.", "— :: Не хватает was. || was жетіспейді."),
        gap("Кем он стал? || Ол кім болды?", "He became ___.", "a boxer :: Профессия — с a. || Мамандық — a-мен.", "boxer :: Перед профессией нужен a. || Мамандықтың алдында a керек.", "the boxers :: Он один: a boxer. || Ол біреу: a boxer."),
        gap("Прошлый чемпионат. || Өткен чемпионат.", "Our team ___ the match.", "won :: win → won. || win → won болып өзгереді.", "winned :: У win своя форма: won. || win етістігінің өз түрі бар: won.", "win :: Это уже было: won. || Бұл болып кетті: won."),
        gap("Как прочитать 1982? || 1982 қалай оқылады?", "He was born in ___.", "nineteen eighty-two :: 19 и 82: по два числа. || 19 және 82: екі саннан.", "one thousand nine eighty-two :: Годы до 2000 читают парами. || 2000-ға дейінгі жылдарды жұппен оқиды.", "ninety eighty-two :: 19 — nineteen, а ninety — это 90. || 19 — nineteen, ал ninety — 90."),
      ],
      build: [
        build("Скажите, где родились. || Қайда туғаныңызды айтыңыз.", "I|was|born|in|Karaganda.", "was born — всегда вместе. || was born әрқашан бірге айтылады.", { extra: ["am"] }),
        build("Расскажите о спортсменке. || Спортшы әйел туралы айтыңыз.", "She|won|a|gold medal|in 2012.", W.irregular, { extra: ["win"], also: ["in 2012 she won a gold medal"] }),
        build("Расскажите о боксёре. || Боксшы туралы айтыңыз.", "He|became|a|boxer|when|he was|ten.", W.irregular, { extra: ["is"] }),
      ],
      fix: [
        fix("He born in Karaganda.", ["He was born in Karaganda."], /\bhe born\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", "Родился — was born. || Туған — was born.", "to_be"),
        fix("She became doctor.", ["She became a doctor."], /\bbecame doctor\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.job, "articles"),
        fix("He was born in 1982 year.", ["He was born in 1982."], /\byear\b/, "Одно слово лишнее. || Бір сөз артық.", "in 1982 — без слова year. || in 1982 — year сөзінсіз.", "vocabulary"),
      ],
      talk: [
        talk("Where were you born? You can say only the city.", "I was born in …", "I was born in Shymkent.", 5, /\bwas born\b/, born),
        talk("Tell me about a famous person from Kazakhstan. Where was he or she born? What did he or she do?", "He / She was born in … He / She …", "Golovkin was born in Karaganda. He won a silver medal in 2004.", 8, /\bwas born\b/, [...born, ...past, E.job]),
        talk("Tell me about your mother or father. What job did he or she do?", "He / She became a … / was a …", "My father became a driver when he was twenty.", 5, /\b(became|was|worked)\b/, [E.job, E.engineer, rule(/\bmy (father|mother|dad|mum) was (teacher|doctor|driver|nurse|manager|builder|cook)\b/, "my $1 was a $2", W.job, "articles")]),
      ],
    },
  ),
  lesson(
    "EL-07-03",
    "Сегодня вы научитесь говорить, чего не было, и исправлять ошибку: He did not win gold. He won silver. || Бүгін не болмағанын айтуды және қатені түзетуді үйренесіз: He did not win gold. He won silver.",
    [
      "Вопрос третий: в 2004 году Головкин выиграл золотую медаль. Правда или нет? || Үшінші сұрақ: 2004 жылы Головкин алтын медаль жеңіп алды. Рас па, өтірік пе?",
      "Неправда! Золото он не выиграл. Он выиграл серебро. || Өтірік! Ол алтын алған жоқ. Күміс алды.",
      "Вопрос четвёртый: Гагарин полетел в космос с Байконура в 1991 году. || Төртінші сұрақ: Гагарин 1991 жылы Байқоңырдан ғарышқа ұшты.",
      "Неправда! Он летал не в 1991-м. Он полетел в 1961-м. || Өтірік! Ол 1991 жылы ұшқан жоқ. 1961 жылы ұшты.",
      "В 1991 году в космос полетел Тохтар Аубакиров. Я видела это по телевизору! || 1991 жылы ғарышқа Тоқтар Әубәкіров ұшты. Мен оны теледидардан көрдім!",
    ],
    [
      "He did not win gold. He won silver. :: Он не выиграл золото. Он выиграл серебро. || Ол алтын алған жоқ. Күміс алды.",
      "I did not go to the party last night. :: Вчера вечером я не ходил(а) на вечеринку. || Кеше кешке мерекеге барған жоқпын.",
      "I did not have time, so I stayed at home. :: У меня не было времени, поэтому я остался (осталась) дома. || Уақытым болмады, сондықтан үйде қалдым.",
      "My grandmother did not speak English. :: Моя бабушка не говорила по-английски. || Әжем ағылшынша сөйлемейтін.",
    ],
    {
      understand: [
        q("Did Golovkin win gold in 2004?", "No, he won silver :: «He did not win gold. He won silver.»", "Yes, he did :: Тимур сказал: False! || Тимур False! деді."),
        q("When did Gagarin fly to space?", "in 1961 :: «He did not fly in 1991. He flew in 1961.»", "in 1991 :: В 1991-м летал Аубакиров. || 1991 жылы Әубәкіров ұшты."),
        q("What did Gulnar see on TV?", "Aubakirov's flight :: «In 1991 Tokhtar Aubakirov flew to space. I saw it on TV!»", "a boxing match :: Она говорит о космосе. || Ол ғарыш туралы айтады.", "Gagarin's flight :: Она видела полёт 1991 года. || Ол 1991 жылғы ұшуды көрді."),
      ],
      choose: [
        gap("Вчера вы остались дома. || Кеше үйде қалдыңыз.", "I did not ___ to the party.", "go :: После did not — go. || did not сөзінен кейін — go.", "went :: Прошедшее уже есть в did. || Өткен шақ did сөзінде тұр.", "going :: После did not — просто go. || did not сөзінен кейін — жай go."),
        gap("Скажите, что не видели матч. || Матчты көрмегеніңізді айтыңыз.", "I ___ see the match.", "did not :: Прошлое + не: did not. || Өткен шақ + болымсыз: did not.", "was not :: С действием — did not. || Іс-әрекетпен — did not.", "not :: Не хватает did. || did жетіспейді."),
        gap("Исправьте факт. || Деректі түзетіңіз.", "He did not win gold. He ___ silver.", "won :: Без did not нужна форма won. || did not болмаса, won түрі керек.", "win :: Утверждение о прошлом: won. || Өткен шақтағы болымды сөйлем: won.", "did won :: did здесь не нужно. || did мұнда керек емес."),
        gap("Причина и результат. || Себеп пен нәтиже.", "I did not have money, ___ I walked home.", "so :: so — поэтому. || so — сондықтан.", "because :: because — потому что. || because — себебі.", "but :: Здесь результат: so. || Мұнда нәтиже: so."),
      ],
      build: [
        build("Скажите, что вчера не готовили. || Кеше тамақ пісірмегеніңізді айтыңыз.", "I|did|not|cook|yesterday.", DIDNT, { extra: ["cooked"], also: ["yesterday I did not cook"] }),
        build("Скажите о нём: не победил. || Ол туралы: жеңген жоқ деңіз.", "He|did|not|win|the match.", DIDNT, { extra: ["won"] }),
        build("Скажите, почему остались дома. || Неге үйде қалғаныңызды айтыңыз.", "I|did not|have|time,|so|I stayed|at home.", DIDNT, { extra: ["had"] }),
      ],
      fix: [
        fix("He did not won gold.", ["He did not win gold."], /\bnot won\b/, "Проверьте глагол после did not. || did not сөзінен кейінгі етістікті тексеріңіз.", DIDNT, "past_simple"),
        fix("I not went to work yesterday.", ["I did not go to work yesterday.", "Yesterday I did not go to work."], /\bnot went\b/, "Нужно did not + глагол. || did not + етістік керек.", DIDNT, "past_simple"),
        fix("She was not go to the concert.", ["She did not go to the concert.", "She was not at the concert."], /\bwas not go\b/, "С действием не was. || Іс-әрекетпен was емес.", "Действие: did not go. Место: was not at… || Іс-әрекет: did not go. Орын: was not at…", "past_simple"),
      ],
      talk: [
        talk("What did you not do last weekend?", "I did not …", "I did not go to the gym. I did not cook.", 5, /\bdid not\b/, [...past, rule(/\bI not (went|go|saw|see|cooked|cook|worked|work|watched|watch|did|do)\b/, "I did not …", DIDNT, "past_simple"), rule(/\b(I|he|she) was not (go|cook|work|watch|play|see|do)\b/, "$1 did not $2", DIDNT, "past_simple")]),
        talk("Why did you not do it?", "I did not have …, so I …", "I did not have time, so I stayed at home.", 6, /\bdid not\b|\bso\b|\bbecause\b/, [...past, rule(/\b(?:did not|didn't) had\b/, "did not have", DIDNT, "past_simple")]),
        talk("True or false: Gagarin flew to space in 1991?", "False! He did not … He …", "False! He did not fly in 1991. He flew in 1961.", 5, /\b(false|did not|flew)\b/, [rule(/\b(?:did not|didn't) flew\b/, "did not fly", DIDNT, "past_simple"), ...past]),
      ],
    },
  ),
  lesson(
    "EL-07-04",
    "Сегодня вы научитесь спрашивать о прошлом: Did you see the match? — Yes, I did. No, I did not. || Бүгін өткен шақта сұрақ қоюды үйренесіз: Did you see the match? — Yes, I did. No, I did not.",
    [
      "Видел вчера бой? || Кеше жекпе-жекті көрдің бе?",
      "Нет. Головкин боксировал? || Жоқ. Головкин шықты ма?",
      "Нет, это был старый бой. Мы с папой смотрели его на YouTube. || Жоқ, ол ескі жекпе-жек еді. Әкем екеуміз YouTube-тан көрдік.",
      "Он победил? || Ол жеңді ме?",
      "Да! В третьем раунде. || Иә! Үшінші раундта.",
      "Ты был дома? || Үйде болдың ба?",
      "Да. Папа приехал в Астану на неделю. || Иә. Әкем Астанаға бір аптаға келді.",
    ],
    [
      "Did you see the match? — Yes, I did. / No, I did not. :: Вы видели матч? — Да. / Нет. || Матчты көрдіңіз бе? — Иә. / Жоқ.",
      "Did he win? :: Он победил? || Ол жеңді ме?",
      "Were you at home? — Yes, I was. :: Вы были дома? — Да. || Үйде болдыңыз ба? — Иә.",
      "Did you have a good weekend? :: Хорошо провели выходные? || Демалысыңыз жақсы өтті ме?",
    ],
    {
      understand: [
        q("Did Sam see the fight?", "No, he did not :: «No, I did not.»", "Yes, he did :: Смотрели Тимур и папа. || Тимур мен әкесі көрді."),
        q("When did Golovkin win?", "in the third round :: «Yes, he did! In the third round.»", "in the first round :: third — третий. || third — үшінші.", "He did not win :: Тимур сказал: Yes, he did! || Тимур Yes, he did! деді."),
        q("Who came to Astana?", "Timur's dad :: «Dad came to Astana for a week.»", "Golovkin :: Это был старый бой на YouTube. || Бұл YouTube-тағы ескі жекпе-жек еді.", "Sam's dad :: О папе говорит Тимур. || Әкесі туралы Тимур айтады."),
      ],
      choose: [
        gap("Спросите о вчерашнем фильме. || Кешегі фильм туралы сұраңыз.", "Did you ___ the film?", "see :: После Did — see. || Did сөзінен кейін — see.", "saw :: Прошедшее уже есть в Did. || Өткен шақ Did сөзінде тұр.", "seen :: После Did — see. || Did сөзінен кейін — see."),
        gap("Did he call you? — Звонил. || Did he call you? — Қоңырау шалды.", "Yes, he ___.", "did :: Вопрос с Did — ответ с did. || Did сұрағына — did жауабы.", "was :: Вопрос начинается с Did. || Сұрақ Did сөзінен басталады.", "called me did :: Короткий ответ: Yes, he did. || Қысқа жауап: Yes, he did."),
        gap("Спросите, где была подруга: дома? || Құрбыңыз үйде болды ма, сұраңыз.", "___ you at home?", "Were :: Перед местом — Were. || Орынның алдында — Were.", "Did :: Нет действия, поэтому Were. || Іс-әрекет жоқ, сондықтан Were.", "Was :: you — Were. || you сөзімен — Were."),
        gap("Понедельник, коллега вернулся. || Дүйсенбі, әріптесіңіз келді.", "Did you ___ a good weekend?", "have :: После Did — have. || Did сөзінен кейін — have.", "had :: Прошедшее уже есть в Did. || Өткен шақ Did сөзінде тұр.", "has :: После Did — have. || Did сөзінен кейін — have."),
      ],
      build: [
        build("Спросите о матче. || Матч туралы сұраңыз.", "Did|you|see|the match?", W.didAsk, { extra: ["saw"] }),
        build("Спросите о победе команды. || Команданың жеңісі туралы сұраңыз.", "Did|our team|win|yesterday?", W.didAsk, { extra: ["won"] }),
        build("Спросите о выходных. || Демалыс туралы сұраңыз.", "Did|you|have|a good|weekend?", W.didAsk, { extra: ["were"] }),
      ],
      fix: [
        fix("Did you saw the match?", ["Did you see the match?"], /\bsaw\b/, "Проверьте глагол после Did you. || Did you сөздерінен кейінгі етістікті тексеріңіз.", W.didAsk, "past_simple"),
        fix("Did you at home yesterday?", ["Were you at home yesterday?"], /\bdid you at\b/, "Здесь нет действия. || Мұнда іс-әрекет жоқ.", "Место или какой — Were. Действие — Did. || Орын не қандай — Were. Іс-әрекет — Did.", "questions"),
        fix("Did he win? — Yes, he was.", ["Did he win? — Yes, he did.", "Yes, he did."], /\byes he was\b/, "Вопрос начинался с Did. || Сұрақ Did сөзінен басталды.", "Did …? — did. Was …? — was. || Did …? — did. Was …? — was деп жауап береміз.", "questions"),
      ],
      talk: [
        talk("Did you watch a film or a match last week?", "Yes, I did. I watched … / No, I did not.", "Yes, I did. I watched a football match.", 4, /\bi did\b|\bi (watched|saw)\b/, [...past, rule(/^yes,? I was(?=[.,!]? I (?:watched|saw))/, "Yes, I did", "Вопрос с Did — ответ с did. || Did сұрағына — did жауабы.", "questions")]),
        talk("Did you have a good weekend?", "Yes, I did. I … / No, I did not. I …", "Yes, I did. I went to the mountains with my friends.", 7, /\bi did\b|\bi \w+/, past),
        talk("Now ask me about yesterday. Two questions!", "Did you …? Were you …?", "Did you work yesterday? Were you at home in the evening?", 7, /\b(did you|were you)\b/, [...did, rule(/\bdid you (at|in|happy|tired|busy|free)\b/, "were you $1", "Место или какой — Were. || Орын не қандай — Were.", "questions"), rule(/\bwas you\b/, "were you", W.was, "to_be"), rule(/\bwere you (go|see|watch|work|play|cook)\b/, "did you $1", W.didAsk, "questions")]),
      ],
    },
  ),
  lesson(
    "EL-07-05",
    "Сегодня вы научитесь расспрашивать о выходных и отвечать на новости: What did you do? Lucky you! Oh no! || Бүгін демалыс туралы сұрауды және жаңалыққа жауап беруді үйренесіз: What did you do? Lucky you! Oh no!",
    [
      "Привет, Сэм! Что делал в выходные? || Сәлем, Сэм! Демалыста не істедің?",
      "Ездил с Тимуром в Бурабай! Мы готовили плов у озера. || Тимурмен Бурабайға бардым! Көл жағасында палау пісірдік.",
      "Везёт! А я все выходные делала домашнее задание. И простудилась. || Бағың бар екен! Ал мен демалыс бойы үй тапсырмасын орындадым. Әрі суық тиіп қалды.",
      "О нет! Как жаль. Где ты простудилась? || Ойбай! Өкінішті. Суықты қайдан тигізіп алдың?",
      "Наверное, на концерте. Мы шли домой в полночь! || Концертте шығар. Үйге түн ортасында жаяу қайттық қой!",
    ],
    [
      "What did you do at the weekend? :: Что вы делали в выходные? || Демалыста не істедіңіз?",
      "Where did you go? :: Куда вы ездили? || Қайда бардыңыз?",
      "I made dinner and did my homework. :: Я приготовил(а) ужин и сделал(а) домашнее задание. || Кешкі ас пісіріп, үй тапсырмасын орындадым.",
      "Lucky you! That sounds great! :: Везёт вам! Звучит здорово! || Бағыңыз бар екен! Тамаша екен!",
      "Oh no! That is a shame. :: О нет! Как жаль. || Ойбай! Өкінішті.",
    ],
    {
      understand: [
        q("Where did Sam go?", "to Burabay :: «I went to Burabay with Timur!»", "to a concert :: На концерте была Мадина. || Концертте Мадина болды.", "to Almaty :: Он был в Бурабае. || Ол Бурабайда болды."),
        q("What did Madina do all weekend?", "her homework :: «I did my homework all weekend.»", "She made plov :: Плов готовили Сэм и Тимур. || Палауды Сэм мен Тимур пісірді.", "She slept :: Она занималась. || Ол сабақ оқыды."),
        q("Why does Sam say «That is a shame»?", "Madina had a cold :: «And I had a cold.» — «Oh no! That is a shame.»", "Madina went to Burabay :: Она была дома и простудилась. || Ол үйде болып, суық тигізіп алды."),
      ],
      choose: [
        gap("Подруга съездила на море. || Құрбыңыз теңізге барып келді.", "— I went to the sea! — ___", "Lucky you! :: Хорошая новость: Lucky you! || Жақсы жаңалық: Lucky you!", "That is a shame. :: Так говорят о плохом. || Жаман жаңалыққа солай айтады.", "Yes, please. :: Это ответ на предложение. || Бұл — ұсынысқа жауап."),
        gap("Вчера вы готовили. || Кеше тамақ пісірдіңіз.", "I ___ dinner for my family.", "made :: Еду — make: made dinner. || Тамақ — make: made dinner.", "did :: do — дела: did my homework. || do — істер: did my homework.", "maked :: make → made. || make → made болып өзгереді."),
        gap("Спросите о поездке. || Сапар туралы сұраңыз.", "Where did you ___?", "go :: После did — go. || did сөзінен кейін — go.", "went :: Прошедшее уже есть в did. || Өткен шақ did сөзінде тұр.", "goes :: После did — go. || did сөзінен кейін — go."),
        gap("Вечером — уроки. || Кешке — сабақ.", "I ___ my homework after dinner.", "did :: Домашнее задание — do: did. || Үй тапсырмасы — do: did.", "made :: make — готовить, создавать. || make — жасау, пісіру.", "was :: Это действие: did. || Бұл — іс-әрекет: did."),
      ],
      build: [
        build("Спросите о выходных. || Демалыс туралы сұраңыз.", "What|did|you|do|at the weekend?", W.didAsk, { extra: ["were"] }),
        build("Спросите, где он ужинал. || Оның қайда кешкі ас ішкенін сұраңыз.", "Where|did|he|have|dinner?", W.didAsk, { extra: ["had"] }),
        build("Расскажите о вечере. || Кеш туралы айтыңыз.", "I|made|a cake|and|did|my homework.", "make a cake, do homework. || make a cake, do homework деп айтамыз.", { extra: ["was"] }),
      ],
      fix: [
        fix("What you did yesterday?", ["What did you do yesterday?"], /\bwhat you did\b/, "Нужно: What did you + глагол. || Керегі: What did you + етістік.", W.didAsk, "questions"),
        fix("I made my homework.", ["I did my homework."], /\bmade my homework\b/, "Уроки «делают» другим словом. || Үй тапсырмасына басқа сөз айтылады.", "do homework, make dinner. || do homework, make dinner деп айтамыз.", "vocabulary"),
        fix("Where did you went?", ["Where did you go?"], /\bwent\b/, "Проверьте последнее слово. || Соңғы сөзді тексеріңіз.", W.didAsk, "past_simple"),
      ],
      talk: [
        talk("What did you do at the weekend?", "I went … I made … I did …", "I went to the park and made a cake for my family.", 7, /\b(went|made|did|had|saw|was|\w+ed)\b/, [...past, rule(/\bmade (?:my |the )?homework\b/, "did my homework", "do homework. || do homework дейміз.", "vocabulary"), rule(/\bdid (?:a )?(dinner|breakfast|lunch|cake|tea|plov)\b/, "made $1", "Еду — make. || Тамақ — make.", "vocabulary")]),
        talk("I went to the sea last week, but I had a cold. What do you say?", "Lucky you! / Oh no! That is a shame.", "Lucky you! Oh no, a cold? That is a shame.", 4, /\b(lucky|shame|great|sorry)\b/, [rule(/\bthat is shame\b/, "that is a shame", W.a, "articles"), rule(/\bit is pity\b/, "that is a shame", "Как жаль — That is a shame. || Өкінішті — That is a shame.", "vocabulary")]),
        talk("Ask me more about my trip. Two questions!", "Where did you …? What did you …?", "Where did you stay? What did you eat?", 6, /\bdid you\b/, did),
      ],
    },
  ),
  lesson(
    "EL-07-06",
    "Сегодня повторяем прошедшее время в викторине о знаменитых казахстанцах: Who wrote…? When did…? || Бүгін белгілі қазақстандықтар туралы викторинада өткен шақты қайталаймыз: Who wrote…? When did…?",
    [
      "Последний вопрос! Кто написал «Книгу слов»? || Соңғы сұрақ! «Қара сөздерді» кім жазды?",
      "Абай! Он родился в 1845 году. || Абай! Ол 1845 жылы туған.",
      "Верно! А когда Тохтар Аубакиров полетел в космос? || Дұрыс! Ал Тоқтар Әубәкіров ғарышқа қашан ұшты?",
      "В 1961-м! || 1961 жылы!",
      "Нет! Он летал не в 1961-м, это был Гагарин. Он полетел в 1991-м. || Жоқ! Ол 1961 жылы ұшқан жоқ, ол Гагарин болатын. Ол 1991 жылы ұшты.",
      "Команда Даны победила! || Дананың командасы жеңді!",
      "Я этого не знал… || Мен мұны білмедім…",
    ],
    [
      "Who wrote the Book of Words? :: Кто написал «Книгу слов»? || «Қара сөздерді» кім жазды?",
      "When did he fly to space? :: Когда он полетел в космос? || Ол ғарышқа қашан ұшты?",
      "Abai was born in 1845. :: Абай родился в 1845 году. || Абай 1845 жылы туған.",
      "He did not fly in 1961. He flew in 1991. :: Он летал не в 1961-м. Он полетел в 1991-м. || Ол 1961 жылы ұшқан жоқ. 1991 жылы ұшты.",
      "Did you know that? — No, I did not. :: Вы это знали? — Нет. || Мұны білдіңіз бе? — Жоқ.",
    ],
    {
      understand: [
        q("Who wrote the Book of Words?", "Abai :: «Abai! He was born in 1845.»", "Kurmangazy :: Дана ответила: Abai. || Дана Abai деп жауап берді.", "Gagarin :: Гагарин летал в космос. || Гагарин ғарышқа ұшты."),
        q("Who made a mistake about 1961?", "Timur :: Тимур сказал: In 1961! А это был Гагарин. || Тимур In 1961! деді. Ал ол Гагарин еді.", "Dana :: Дана его исправила. || Дана оны түзетті.", "Sam :: Сэм задаёт вопросы. || Сэм сұрақ қойып тұр."),
        q("Whose team won?", "Dana's :: «Dana's team wins!»", "Timur's :: Тимур не знал ответа. || Тимур жауабын білмеді."),
      ],
      choose: [
        gap("Вопрос об авторе песни. || Ән авторы туралы сұрақ.", "Who ___ this song?", "wrote :: Кто сделал? — сразу wrote, без did. || Кім істеді? — бірден wrote, did-сіз.", "did write :: Когда спрашиваем «кто», did не нужно. || «Кім» деп сұрағанда did керек емес.", "write :: Это было раньше: wrote. || Бұл бұрын болды: wrote."),
        gap("Вопрос о дате полёта. || Ұшу күні туралы сұрақ.", "When did he ___ to space?", "fly :: После did — fly. || did сөзінен кейін — fly.", "flew :: Прошедшее уже есть в did. || Өткен шақ did сөзінде тұр.", "flies :: После did — fly. || did сөзінен кейін — fly."),
        gap("Великий поэт. || Ұлы ақын.", "Abai ___ in 1845.", "was born :: Родился — was born. || Туған — was born.", "born :: Не хватает was. || was жетіспейді.", "is born :: Это прошлое: was born. || Бұл өткен шақ: was born."),
        gap("Did you know that? — Не знали. || Did you know that? — Білмедіңіз.", "No, I ___.", "did not :: Вопрос с Did — ответ с did not. || Did сұрағына — did not жауабы.", "was not :: Вопрос с Did. || Сұрақ Did сөзінен басталады.", "do not :: Вопрос о прошлом: did not. || Сұрақ өткен шақта: did not."),
      ],
      build: [
        build("Спросите об авторе книги. || Кітап авторы туралы сұраңыз.", "Who|wrote|this|book?", "Who + глагол в прошедшем, без did. || Who + өткен шақтағы етістік, did-сіз.", { extra: ["did"] }),
        build("Спросите, когда она победила. || Оның қашан жеңгенін сұраңыз.", "When|did|she|win|the medal?", W.didAsk, { extra: ["won"] }),
        build("Исправьте факт. || Деректі түзетіңіз.", "He|did not|fly|in 1961.", DIDNT, { extra: ["flew"] }),
      ],
      fix: [
        fix("Who did write this book?", ["Who wrote this book?"], /\bdid write\b/, "Когда спрашиваем «кто», did не нужно. || «Кім» деп сұрағанда did керек емес.", "Who wrote…? — кто написал? || Who wrote…? — кім жазды?", "questions"),
        fix("When he flew to space?", ["When did he fly to space?"], /\bwhen he flew\b/, "Не хватает did. || did жетіспейді.", W.didAsk, "questions"),
        fix("He didn't flew in 1961.", ["He didn't fly in 1961."], /\bnot flew\b/, "Проверьте глагол после didn't. || didn't сөзінен кейінгі етістікті тексеріңіз.", DIDNT, "past_simple"),
      ],
      talk: [
        talk("Ask me a quiz question about a famous person.", "Who wrote / won …? When did …?", "Who won a gold medal in London in 2012?", 5, /\b(who|when|where|what)\b/, [rule(/\bwho did (?:write|wrote)\b/, "who wrote", "Когда спрашиваем «кто», did не нужно. || «Кім» деп сұрағанда did керек емес.", "questions"), rule(/\bwho did (?:win|won)\b/, "who won", "Когда спрашиваем «кто», did не нужно. || «Кім» деп сұрағанда did керек емес.", "questions"), ...did]),
        talk("Tell me two facts about a famous person.", "He / She was born in … He / She …", "Abai was born in 1845. He wrote the Book of Words.", 8, /\b(was born|wrote|won|flew|sang|became|was|made)\b/, [...born, ...past]),
        talk("And you? Tell me about your school years.", "I went to school in … I …", "I went to school in Almaty. I liked history, but I did not like maths.", 8, /\b(went|was|liked|had|did|\w+ed)\b/, [...past, rule(/\bI go to school in (\w+) (?:when|in \d)/, "…", W.past, "past_simple")]),
      ],
    },
  ),
];
