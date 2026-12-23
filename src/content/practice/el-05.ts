import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const GOOD = "good → better → the best; bad → worse → the worst: их нужно запомнить. || good → better → the best; bad → worse → the worst: бұларды жаттап алу керек.";
const compare = [
  rule(/\bmore (big|small|old|young|cold|hot|warm|nice|cheap|fast|tall|long|short|high|quiet|clean)(?:er)?\b(?! \w+ (?:in|than))/, "…", W.er, "comparison"),
  rule(/\b(\w+er|better|worse|more \w+) then\b/, "$1 than", "При сравнении — than, а не then. || Салыстырғанда — then емес, than.", "comparison"),
  rule(/\bis (big|small|old|cold|hot|warm|nice|cheap|tall|high|quiet|beautiful|interesting|expensive) than\b/, "…", "Слово должно измениться: bigger than, more beautiful than. || Сөз өзгеруі керек: bigger than, more beautiful than.", "comparison"),
  rule(/\b(?:more good|gooder)\b(?! than harm)/, "better", GOOD, "comparison"),
  rule(/\b(?:more bad|badder)\b/, "worse", GOOD, "comparison"),
  rule(/\b(beautiful|interesting|expensive|comfortable|difficult)er\b/, "more $1", W.more, "comparison"),
];
const best = [
  rule(/\bthe most (big|high|old|small|cold|long|nice|tall|cheap)\b/, "…", W.est, "comparison"),
  rule(/\bthe most good\b/, "the best", GOOD, "comparison"),
  rule(/\bis (biggest|highest|oldest|smallest|coldest|longest|nicest|tallest|best(?= (?:time|place|city|month|season))|most (?:beautiful|interesting|famous|expensive))\b/, "is the $1", "«Самый» всегда с the. || «Ең» деген мағынада әрқашан the керек.", "articles"),
];
const wish = [E.wouldTo, rule(/\bwoulds? likes\b/, "would like", W.would, "verb_form"), rule(/\bwould like to (\w+)ing\b/, "would like to …", W.would, "verb_form")];

/** Elementary, topic 5 «Kazakhstan and trips». */
export const EL_05 = [
  lesson(
    "EL-05-01",
    "Сегодня вы научитесь сравнивать города: Almaty is bigger than Shymkent. || Бүгін қалаларды салыстыруды үйренесіз: Almaty is bigger than Shymkent.",
    [
      "Алматы больше Астаны? || Алматы Астанадан үлкен бе?",
      "Да. Алматы больше и старше Астаны. || Иә. Алматы Астанадан үлкен әрі көне.",
      "А в Астане холоднее, чем в Алматы? || Ал Астана Алматыдан суық па?",
      "Да! Зимой в Астане холоднее, чем в Алматы. И холоднее, чем в Манчестере! || Иә! Қыста Астана Алматыдан суық. Манчестерден де суық!",
      "Это я знаю! А Шымкент? || Оны білемін! Ал Шымкент ше?",
      "Шымкент меньше Алматы, зато летом там жарче. || Шымкент Алматыдан кіші, бірақ жазда ыстығырақ.",
    ],
    [
      "Almaty is bigger than Shymkent. :: Алматы больше Шымкента. || Алматы Шымкенттен үлкен.",
      "Astana is colder than Almaty in winter. :: Зимой в Астане холоднее, чем в Алматы. || Қыста Астана Алматыдан суық.",
      "My city is smaller than Astana. :: Мой город меньше Астаны. || Менің қалам Астанадан кіші.",
      "Is Almaty older than Astana? — Yes, it is. :: Алматы старше Астаны? — Да. || Алматы Астанадан көне ме? — Иә.",
      "Shymkent is hotter in summer. :: Летом в Шымкенте жарче. || Жазда Шымкент ыстығырақ.",
    ],
    {
      understand: [
        q("Which city is older?", "Almaty :: «Almaty is bigger and older than Astana.»", "Astana :: Астана меньше и моложе. || Астана кіші әрі жас."),
        q("Where is it colder in winter?", "in Astana :: «Astana is colder than Almaty in winter.»", "in Almaty :: В Астане холоднее. || Астана суығырақ.", "in Manchester :: «It is colder than Manchester too!»"),
        q("What is Shymkent like?", "smaller than Almaty, but hotter :: «smaller than Almaty, but it is hotter in summer»", "bigger than Almaty :: Шымкент меньше. || Шымкент кіші.", "colder than Astana :: Летом там жарко. || Жазда онда ыстық."),
      ],
      choose: [
        gap("Сравните два города. || Екі қаланы салыстырыңыз.", "Almaty is ___ than Taraz.", "bigger :: big → bigger, две g. || big → bigger, екі g.", "more big :: big — короткое слово: bigger. || big — қысқа сөз: bigger.", "big :: Не хватает -er. || -er жетіспейді."),
        gap("Зима: Астана и Алматы. || Қыс: Астана мен Алматы.", "Astana is colder ___ Almaty.", "than :: Сравнение — than. || Салыстыру — than.", "then :: then — «потом». || then — «содан кейін».", "that :: that — «что, тот». || that — «анау»."),
        gap("Летом в Шымкенте +40. || Жазда Шымкентте +40.", "Shymkent is ___ than Astana in summer.", "hotter :: hot → hotter. || hot → hotter болып өзгереді.", "hoter :: Здесь две t: hotter. || Мұнда екі t: hotter.", "colder :: +40 — это жарко. || +40 — ыстық."),
        gap("Спросите, старше ли этот город. || Бұл қала көнерек пе, сұраңыз.", "___ Taraz older than Almaty?", "Is :: older — какой: Is. || older — қандай: Is.", "Does :: older — не действие. || older — іс-әрекет емес.", "Are :: Город один. || Қала біреу."),
      ],
      build: [
        build("Сравните Алматы и Шымкент. || Алматы мен Шымкентті салыстырыңыз.", "Almaty|is|bigger|than|Shymkent.", W.er, { keep: true, extra: ["more"] }),
        build("Спросите о погоде зимой. || Қысқы ауа райы туралы сұраңыз.", "Is|Astana|colder|than|Almaty|in winter?", W.beAsk, { extra: ["does"] }),
        build("Скажите о своём городе. || Өз қалаңыз туралы айтыңыз.", "My city|is|smaller|than|Astana.", W.er, { extra: ["then"] }),
      ],
      fix: [
        fix("Almaty is more big than Taraz.", ["Almaty is bigger than Taraz."], /\bmore big\b/, "big — короткое слово. || big — қысқа сөз.", W.er, "comparison"),
        fix("Astana is cold than Almaty.", ["Astana is colder than Almaty."], /\bcold than\b/, "Слову cold чего-то не хватает. || cold сөзіне бірдеңе жетіспейді.", W.er, "comparison"),
        fix("My city is smaller then Astana.", ["My city is smaller than Astana."], /\bthen\b/, "Проверьте слово после smaller. || smaller сөзінен кейінгі сөзді тексеріңіз.", "than — «чем», then — «потом». || than — «-дан/-ден», then — «содан кейін».", "comparison"),
      ],
      talk: [
        talk("Compare your city with another city.", "… is …er than …", "My city is smaller than Almaty, but it is older.", 7, /\bthan\b/, compare),
        talk("Where is it colder in winter and hotter in summer?", "… is colder than … in winter", "Astana is colder than Almaty in winter. Shymkent is hotter in summer.", 8, /\b(colder|hotter|warmer)\b/, compare),
        talk("Compare two people: you and a friend, or two people in your family.", "My … is taller / older / younger than …", "My brother is taller than my father. I am younger than my brother.", 7, /\w+er than\b/, [...compare]),
      ],
    },
  ),
  lesson(
    "EL-05-02",
    "Сегодня вы научитесь сравнивать с длинными словами и говорить своё мнение: more beautiful, better, worse. || Бүгін ұзын сөздермен салыстыруды және пікір айтуды үйренесіз: more beautiful, better, worse.",
    [
      "По-моему, горы красивее степи. || Меніңше, таулар даладан әдемі.",
      "Нет! Степь интереснее. А Бурабай лучше Алматы. || Жоқ! Дала қызығырақ. Ал Бурабай Алматыдан жақсы.",
      "Зато в горах воздух лучше. || Бірақ тауда ауа жақсырақ.",
      "А пробки в Алматы хуже, это правда! || Ал Алматыда кептеліс нашар, бұл рас!",
      "А по-моему, чай лучше кофе. || Ал меніңше, шай кофеден жақсы.",
      "Нет, Сэм! || Жоқ, Сэм!",
    ],
    [
      "The mountains are more beautiful than the steppe. :: Горы красивее степи. || Таулар даладан әдемі.",
      "A taxi is more expensive than a bus. :: Такси дороже автобуса. || Такси автобустан қымбат.",
      "Summer is better than winter. :: Лето лучше зимы. || Жаз қыстан жақсы.",
      "The traffic is worse in Almaty. :: В Алматы пробки хуже. || Алматыда кептеліс нашар.",
      "I think tea is better than coffee. :: По-моему, чай лучше кофе. || Меніңше, шай кофеден жақсы.",
    ],
    {
      understand: [
        q("What does Dana like more?", "the mountains :: «I think the mountains are more beautiful than the steppe.»", "the steppe :: Степь нравится Тимуру. || Дала Тимурға ұнайды."),
        q("What is worse in Almaty?", "the traffic :: «The traffic is worse in Almaty.»", "the food :: О еде не говорят. || Тамақ туралы айтылмайды.", "the mountains :: Горы как раз красивые. || Таулар керісінше әдемі."),
        q("Do Dana and Timur like Sam's idea about tea?", "No, they do not :: «No, Sam!»", "Yes, they do :: Они вместе ответили: No, Sam! || Екеуі бірге No, Sam! деді."),
      ],
      choose: [
        gap("Билет на самолёт и на поезд. || Ұшақ пен пойыз билеті.", "The plane is ___ than the train.", "more expensive :: Длинное слово — more. || Ұзын сөз — more.", "expensiver :: К длинному слову -er не добавляют. || Ұзын сөзге -er жалғанбайды.", "expensive :: Не хватает more. || more жетіспейді."),
        gap("Вы любите лето больше зимы. || Жазды қыстан артық көресіз.", "Summer is ___ than winter.", "better :: good → better. || good → better болып өзгереді.", "gooder :: good меняется целиком: better. || good толық өзгереді: better.", "more better :: better уже «лучше», more лишнее. || better — «жақсырақ», more артық."),
        gap("Пробки сегодня ужасные. || Бүгін кептеліс сұмдық.", "The traffic is ___ than yesterday.", "worse :: bad → worse. || bad → worse болып өзгереді.", "badder :: bad меняется целиком: worse. || bad толық өзгереді: worse.", "better :: better — лучше. || better — жақсырақ."),
        gap("Начните с «по-моему». || «Меніңше» деп бастаңыз.", "___ Burabay is beautiful.", "I think :: I think — по-моему. || I think — меніңше.", "I am think :: am здесь лишнее. || am мұнда артық.", "I thinking :: Просто I think. || Жай I think."),
      ],
      build: [
        build("Сравните горы и степь. || Таулар мен даланы салыстырыңыз.", "The mountains|are|more|beautiful|than|the steppe.", W.more),
        build("Скажите, что чай лучше. || Шай жақсырақ деңіз.", "I|think|tea|is|better|than coffee.", GOOD, { extra: ["more"] }),
        build("Сравните такси и автобус. || Такси мен автобусты салыстырыңыз.", "A taxi|is|more|expensive|than|a bus.", W.more, { extra: ["the most"] }),
      ],
      fix: [
        fix("Burabay is beautifuler than Almaty.", ["Burabay is more beautiful than Almaty."], /\bbeautifuler\b/, "beautiful — длинное слово. || beautiful — ұзын сөз.", W.more, "comparison"),
        fix("Tea is more good than coffee.", ["Tea is better than coffee."], /\bmore good\b/, "У good своя форма. || good сөзінің өз түрі бар.", GOOD, "comparison"),
        fix("The weather is more bad today.", ["The weather is worse today."], /\bmore bad\b/, "У bad своя форма. || bad сөзінің өз түрі бар.", GOOD, "comparison"),
      ],
      talk: [
        talk("The mountains or the sea? What do you think?", "I think … more beautiful / better than …", "I think the mountains are more beautiful than the sea.", 7, /\bthan\b|\bbetter\b|\bmore \w+/, [...compare, rule(/\bI(?: am|'m) think\b/, "I think", W.noBe, "present_simple")]),
        talk("Tea or coffee? Why?", "… is better than … because …", "Tea is better than coffee because I can sleep well.", 7, /\bbetter\b|\bmore\b/, compare),
        talk("What is worse in a big city?", "The … is worse in …", "The traffic is worse in Almaty, and the flats are more expensive.", 5, /\bworse\b|\bmore\b/, compare),
      ],
    },
  ),
  lesson(
    "EL-05-03",
    "Сегодня вы научитесь говорить «самый»: the highest mountain, the most beautiful place, the best time. || Бүгін «ең» дегенді айтуды үйренесіз: the highest mountain, the most beautiful place, the best time.",
    [
      "Какая гора в Казахстане самая высокая? || Қазақстандағы ең биік тау қайсы?",
      "Хан-Тенгри! Это самая высокая гора в Казахстане. || Хан Тәңірі! Бұл — Қазақстандағы ең биік тау.",
      "А какое место самое красивое? || Ал ең әдемі жер қайсы?",
      "Бурабай! Это самое красивое место в Казахстане. || Бурабай! Бұл — Қазақстандағы ең әдемі жер.",
      "Нет, самое красивое — Большое Алматинское озеро! || Жоқ, ең әдемісі — Үлкен Алматы көлі!",
      "Когда лучше всего приезжать? || Қай кезде барған ең жақсы?",
      "Лучшее время — лето. || Ең жақсы уақыт — жаз.",
    ],
    [
      "Khan Tengri is the highest mountain in Kazakhstan. :: Хан-Тенгри — самая высокая гора в Казахстане. || Хан Тәңірі — Қазақстандағы ең биік тау.",
      "Burabay is the most beautiful place in Kazakhstan. :: Бурабай — самое красивое место в Казахстане. || Бурабай — Қазақстандағы ең әдемі жер.",
      "Summer is the best time to visit. :: Лето — лучшее время для поездки. || Жаз — барудың ең жақсы уақыты.",
      "What is the biggest city in Kazakhstan? :: Какой город в Казахстане самый большой? || Қазақстандағы ең үлкен қала қайсы?",
    ],
    {
      understand: [
        q("What is Khan Tengri?", "a mountain :: «It is the highest mountain in Kazakhstan.»", "a lake :: Озеро — Big Almaty Lake. || Көл — Big Almaty Lake.", "a city :: Это гора. || Бұл — тау."),
        q("What is the most beautiful place for Dana?", "Big Almaty Lake :: «No — Big Almaty Lake is the most beautiful!»", "Burabay :: Бурабай — любимое место Тимура. || Бурабай — Тимурдың сүйікті жері."),
        q("When is the best time to visit?", "in summer :: «Summer is the best time.»", "in winter :: Тимур советует лето. || Тимур жазды айтады."),
      ],
      choose: [
        gap("Выше горы в стране нет. || Елде бұдан биік тау жоқ.", "It is the ___ mountain in Kazakhstan.", "highest :: Самая высокая: high → the highest. || Ең биік: high → the highest.", "higher :: higher — выше, чем одна другая. || higher — басқасынан биігірек.", "most high :: high — короткое слово: highest. || high — қысқа сөз: highest."),
        gap("Для вас нет места красивее. || Сіз үшін бұдан әдемі жер жоқ.", "It is ___ place in Kazakhstan.", "the most beautiful :: Длинное слово — the most. || Ұзын сөз — the most.", "the beautifulest :: К длинному слову -est не добавляют. || Ұзын сөзге -est жалғанбайды.", "more beautiful :: more — «красивее», а нужно «самое». || more — «әдемірек», ал бізге «ең» керек."),
        gap("Когда ехать? Конечно, в мае! || Қашан бару керек? Әрине, мамырда!", "May is the ___ time to visit.", "best :: good → the best. || good → the best болып өзгереді.", "goodest :: good меняется целиком: best. || good толық өзгереді: best.", "better :: Самое лучшее — best. || Ең жақсысы — best."),
        gap("Вопрос для викторины. || Викторина сұрағы.", "What is ___ biggest lake in Kazakhstan?", "the :: «Самый» всегда с the. || «Ең» мағынасында әрқашан the.", "a :: Самое большое озеро одно: the. || Ең үлкен көл біреу: the.", "— :: Не хватает the. || the жетіспейді."),
      ],
      build: [
        build("Скажите о Хан-Тенгри. || Хан Тәңірі туралы айтыңыз.", "It|is|the|highest|mountain|in Kazakhstan.", W.est, { extra: ["most"] }),
        build("Скажите о любимом месте. || Сүйікті жеріңіз туралы айтыңыз.", "Burabay|is|the most|beautiful|place.", W.est, { keep: true, extra: ["more"] }),
        build("Спросите о городе. || Қала туралы сұраңыз.", "What|is|the biggest|city|in Kazakhstan?", W.beAsk, { extra: ["does"] }),
      ],
      fix: [
        fix("Almaty is biggest city in Kazakhstan.", ["Almaty is the biggest city in Kazakhstan."], /\bis biggest\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", "«Самый» всегда с the. || «Ең» мағынасында әрқашан the керек.", "articles"),
        fix("It is the most high mountain.", ["It is the highest mountain."], /\bmost high\b/, "high — короткое слово. || high — қысқа сөз.", W.est, "comparison"),
        fix("Summer is the most good time.", ["Summer is the best time."], /\bmost good\b/, "У good своя форма. || good сөзінің өз түрі бар.", GOOD, "comparison"),
      ],
      talk: [
        talk("What is the most beautiful place in Kazakhstan for you?", "… is the most beautiful place …", "Kolsai is the most beautiful place in Kazakhstan.", 6, /\bthe (most|best)\b/, best),
        talk("When is the best time to visit your city?", "… is the best time to visit …", "Spring is the best time to visit my city.", 6, /\bthe best\b/, best),
        talk("Tell me about your family. Who is the oldest, the tallest or the funniest?", "… is the …est", "My grandmother is the oldest in my family. My uncle is the funniest.", 7, /\bthe (\w+est|most|best)\b/, [...best, rule(/\bis (tallest|youngest|funniest|smartest|kindest)\b/, "is the $1", "«Самый» всегда с the. || «Ең» мағынасында әрқашан the керек.", "articles")]),
      ],
    },
  ),
  lesson(
    "EL-05-04",
    "Сегодня вы научитесь говорить, что вам хотелось бы, и вежливо предлагать: I would like to go. Would you like some tea? || Бүгін нені қалайтыныңызды айтуды және сыпайы ұсынуды үйренесіз: I would like to go. Would you like some tea?",
    [
      "Сэм, хочешь этим летом поехать в Бурабай? || Сэм, осы жазда Бурабайға барғың келе ме?",
      "Да, с удовольствием! Хочу увидеть озёра. И снежного барса. || Иә, қуана-қуана! Көлдерді көргім келеді. Барысты да көргім келеді.",
      "Ха! Снежный барс живёт в горах, а не в Бурабае. || Ха! Барыс Бурабайда емес, тауда тұрады.",
      "Сэм, хочешь чаю? || Сэм, шай ішесің бе?",
      "Да, пожалуйста. С молоком! || Иә, рахмет. Сүтпен!",
      "Конечно. Вот, пожалуйста. || Әрине. Міне, ал.",
    ],
    [
      "I would like to go to Burabay. :: Я хотел(а) бы поехать в Бурабай. || Бурабайға барғым келеді.",
      "I would like a cup of tea. :: Мне, пожалуйста, чашку чая. || Маған бір кесе шай берсеңіз.",
      "Would you like some tea? :: Хотите чаю? || Шай ішесіз бе?",
      "Yes, please. / No, thank you. :: Да, пожалуйста. / Нет, спасибо. || Иә, өтінемін. / Жоқ, рахмет.",
      "He would like to see a snow leopard. :: Он хотел бы увидеть снежного барса. || Ол барысты көргісі келеді.",
    ],
    {
      understand: [
        q("What would Sam like to see?", "the lakes and a snow leopard :: «I would like to see the lakes… a snow leopard.»", "only the city :: Он говорит об озёрах и барсе. || Ол көлдер мен барыс туралы айтады."),
        q("Where does the snow leopard live?", "in the mountains :: «The snow leopard lives in the mountains, not in Burabay.»", "in Burabay :: Тимур объясняет: not in Burabay. || Тимур түсіндіреді: not in Burabay.", "in the steppe :: Он живёт в горах. || Ол тауда тұрады."),
        q("How does Sam drink his tea?", "with milk :: «Yes, please. With milk!»", "with sugar :: О сахаре он не говорит. || Қант туралы айтпайды.", "He does not drink tea :: Он ответил: Yes, please. || Ол Yes, please деді."),
      ],
      choose: [
        gap("Вы мечтаете о поездке. || Сапар туралы армандайсыз.", "I would like ___ to Georgia.", "to go :: would like + to + глагол. || would like + to + етістік.", "go :: Не хватает to. || to жетіспейді.", "going :: После would like — to go. || would like сөзінен кейін — to go."),
        gap("У вас гость. || Үйіңізде қонақ бар.", "___ some coffee?", "Would you like :: Предлагаем: Would you like. || Ұсынғанда: Would you like.", "Do you like :: Do you like — нравится ли вообще. || Do you like — жалпы ұнай ма.", "Are you like :: Так не говорят. || Бұлай айтпайды."),
        gap("Would you like some cake? — Хотите. || Would you like some cake? — Қалайсыз.", "Yes, ___.", "please :: Предлагают — отвечаем Yes, please. || Ұсынса, Yes, please дейміз.", "I like :: Это о том, что нравится вообще. || Бұл — жалпы не ұнайтыны туралы.", "I do :: Вопрос был с Would, а не с Do. || Сұрақ Do емес, Would сөзінен басталды."),
        gap("Ваш брат мечтает о машине. || Ағаңыз көлік армандайды.", "He ___ to buy a car.", "would like :: would like не меняется. || would like өзгермейді.", "would likes :: -s не нужно. || -s керек емес.", "woulds like :: would никогда не меняется. || would ешқашан өзгермейді."),
      ],
      build: [
        build("Скажите о мечте. || Арманыңызды айтыңыз.", "I|would like|to|see|the lakes.", W.would, { extra: ["seeing"] }),
        build("Предложите чай. || Шай ұсыныңыз.", "Would|you|like|some|tea?", "Would you like some…? || Would you like some…? деп ұсынамыз.", { extra: ["do"] }),
        build("Скажите о Сэме. || Сэм туралы айтыңыз.", "Sam|would like|to|visit|Almaty.", W.would, { keep: true, extra: ["visits"] }),
      ],
      fix: [
        fix("I would like go to the mountains.", ["I would like to go to the mountains.", "I'd like to go to the mountains."], /\blike go\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.would, "verb_form"),
        fix("Do you would like some tea?", ["Would you like some tea?"], /\bdo you would\b/, "Вопрос начинается с Would. || Сұрақ Would сөзінен басталады.", "Would you like…? — без do. || Would you like…? — do-сыз.", "questions"),
        fix("She would likes a coffee.", ["She would like a coffee."], /\blikes\b/, "Проверьте глагол после would. || would сөзінен кейінгі етістікті тексеріңіз.", "would like не меняется. || would like өзгермейді.", "verb_form"),
      ],
      talk: [
        talk("Where would you like to go this summer?", "I would like to go to …", "I would like to go to Burabay with my family.", 7, /\b(would|had) like\b/, wish),
        talk("Would you like some tea and baursaks?", "Yes, please. I would like … / No, thank you.", "Yes, please. I would like a cup of tea with milk.", 3, /\b(please|thank you|thanks)\b/, [...wish, rule(/^yes,? I would like[.!]?$/, "Yes, please", "Короткий ответ: Yes, please. || Қысқа жауап: Yes, please.", "vocabulary")]),
        talk("What would your friend or your mum like to do?", "He / She would like to …", "My mum would like to visit Turkey.", 6, /\bwould like\b/, wish),
      ],
    },
  ),
  lesson(
    "EL-05-05",
    "Сегодня вы научитесь узнавать цену, время и бронировать: How much is a ticket? What time does it open? || Бүгін бағасын, уақытын сұрауды және брондауды үйренесіз: How much is a ticket? What time does it open?",
    [
      "Здравствуйте, расскажите, пожалуйста, о прогулке на лодке по озеру. || Сәлеметсіз бе, көлдегі қайықпен серуен туралы айтып берсеңіз.",
      "Конечно. Прогулка в десять и в два. || Әрине. Серуен онда және екіде.",
      "Сколько стоит билет? || Билет қанша тұрады?",
      "Пять тысяч тенге с человека. || Бір адамға бес мың теңге.",
      "Можно забронировать два билета на субботу? || Сенбіге екі билет брондауға бола ма?",
      "Да, конечно. || Иә, әрине.",
      "Спасибо за помощь! || Көмегіңізге рахмет!",
    ],
    [
      "I would like some information about the park. :: Я хотел(а) бы узнать о парке. || Саябақ туралы білгім келеді.",
      "How much is a ticket? :: Сколько стоит билет? || Билет қанша тұрады?",
      "It is five thousand tenge. :: Пять тысяч тенге. || Бес мың теңге.",
      "What time does it open? :: Во сколько открывается? || Сағат нешеде ашылады?",
      "Can I book a room for two people? :: Можно забронировать номер на двоих? || Екі адамға бөлме брондауға бола ма?",
      "Thank you for your help! :: Спасибо за помощь! || Көмегіңізге рахмет!",
    ],
    {
      understand: [
        q("What does Sam ask about?", "a boat trip :: «information about the boat trip on the lake»", "a hotel room :: Он спрашивает о лодке. || Ол қайық туралы сұрайды.", "a train :: Он спрашивает о лодке. || Ол қайық туралы сұрайды."),
        q("How much are two tickets?", "10,000 tenge :: Один — 5 000, а он берёт два. || Біреуі — 5 000, ал ол екеуін алады.", "5,000 tenge :: Это цена на одного: per person. || Бұл — бір адамға: per person.", "2,000 tenge :: «At two» — это время. || «At two» — бұл уақыт."),
        q("When is Sam's boat trip?", "on Saturday :: «Can I book two tickets for Saturday?»", "today :: Билеты на субботу. || Билет сенбіге.", "on Sunday :: Билеты на субботу. || Билет сенбіге."),
      ],
      choose: [
        gap("Узнайте цену. || Бағасын сұраңыз.", "How ___ is a ticket?", "much :: О цене — How much. || Баға туралы — How much.", "many :: How many — сколько штук. || How many — неше дана.", "cost :: How much is…? || How much is…? деп сұраймыз."),
        gap("Вы на стойке информации. || Ақпарат үстеліндесіз.", "I would like some ___.", "information :: information — без -s. || information — -s-сіз.", "informations :: Это слово без -s. || Бұл сөз -s-сіз.", "an information :: Это слово без an. || Бұл сөз an-сыз."),
        gap("Спросите о музее. || Музей туралы сұраңыз.", "What time ___ it open?", "does :: does + it + open. || does + it + open ретімен.", "is :: open здесь — действие. || open мұнда — іс-әрекет.", "do :: it — does. || it сөзімен — does."),
        gap("Вход стоит 3 000. || Кіру 3 000 тұрады.", "It is three ___ tenge.", "thousand :: После числа thousand без -s. || Саннан кейін thousand -s-сіз.", "thousands :: После числа — без -s. || Саннан кейін — -s-сіз.", "thousand of :: of не нужно. || of керек емес."),
      ],
      build: [
        build("Спросите цену комнаты. || Бөлменің бағасын сұраңыз.", "How much|is|a room|for|two people?", W.beAsk, { extra: ["does"] }),
        build("Спросите, когда откроется парк. || Саябақ қашан ашылатынын сұраңыз.", "What time|does|the park|open?", W.does, { extra: ["opens"] }),
        build("Забронируйте билеты. || Билет брондаңыз.", "Can|I|book|two|tickets?", "Can I + глагол. || Can I + етістік.", { extra: ["to"] }),
      ],
      fix: [
        fix("How much costs a ticket?", ["How much is a ticket?", "How much does a ticket cost?"], /\bmuch costs\b/, "Проще: How much is… || Оңайы: How much is…", "How much is…? — сколько стоит? || How much is…? — қанша тұрады?", "questions"),
        fix("I would like some informations.", ["I would like some information.", "I'd like some information."], /\binformations\b/, "Проверьте последнее слово. || Соңғы сөзді тексеріңіз.", W.noCount, "nouns"),
        fix("What time opens the museum?", ["What time does the museum open?"], /\btime opens\b/, "Вопросу не хватает does. || Сұраққа does жетіспейді.", W.doAsk, "questions"),
      ],
      talk: [
        talk("Hello! This is the lake tourist centre. How can I help you?", "Hello, I would like some information about …", "Hello, I would like some information about the boat trip.", 7, /\binformation\b|\bhow much\b/, [...wish, rule(/\b(?:an information|informations)\b/, "information", W.noCount, "nouns")]),
        talk("The boat trip is on Saturday and Sunday. What do you want to ask?", "How much is …? What time does it …?", "How much is a ticket? What time does it start?", 7, /\bhow much\b|\bwhat time\b|\bwhen\b/, [rule(/\bhow much (?:costs?|it costs?)\b/, "how much is", "How much is…? — сколько стоит? || How much is…? — қанша тұрады?", "questions"), rule(/(?:\bwhat time|(?:^|[.!?] )what time it) (?:open|start|close|leave|finish)s\b/, "…", W.doAsk, "questions")]),
        talk("A ticket is five thousand tenge. Would you like to book?", "Can I book …? Thank you for …", "Can I book two tickets for Sunday? Thank you for your help!", 6, /\bbook\b/, [rule(/\b(two|three|four|five) ticket\b/, "$1 tickets", W.plural, "nouns"), rule(/\bcan I to\b/, "can I", W.can, "modals"), rule(/\b(two|three|four|five|ten) thousands\b/, "$1 thousand", "После числа thousand без -s. || Саннан кейін thousand -s-сіз.", "nouns")]),
      ],
    },
  ),
  lesson(
    "EL-05-06",
    "Сегодня повторяем: вы спланируете поездку — сравните места, скажете, чего хотите, и узнаете цены. || Бүгін қайталаймыз: сапар жоспарлайсыз — жерлерді салыстырасыз, не қалайтыныңызды айтасыз, бағасын білесіз.",
    [
      "Летом в Бурабае лучше, чем в Алматы. Это самое красивое место в Казахстане! || Жазда Бурабай Алматыдан жақсы. Бұл — Қазақстандағы ең әдемі жер!",
      "Ладно, ладно! Я хочу поплавать в озере. || Жарайды, жарайды! Мен көлде жүзгім келеді.",
      "А я хочу покататься на лошади. Сколько это стоит? || Ал мен атқа мінгім келеді. Ол қанша тұрады?",
      "По-моему, пять тысяч тенге. || Меніңше, бес мың теңге.",
      "Мадина, хочешь поехать с нами? || Мадина, бізбен бірге барғың келе ме?",
      "Да, с удовольствием! || Иә, қуана-қуана!",
      "Отлично! В июле едем в Бурабай. || Тамаша! Шілдеде Бурабайға барамыз.",
    ],
    [
      "Burabay is nicer than Almaty in summer. :: Летом в Бурабае приятнее, чем в Алматы. || Жазда Бурабай Алматыдан жақсырақ.",
      "It is the most beautiful place in Kazakhstan. :: Это самое красивое место в Казахстане. || Бұл — Қазақстандағы ең әдемі жер.",
      "I would like to ride a horse. :: Я хотел(а) бы покататься на лошади. || Атқа мінгім келеді.",
      "Would you like to come with us? :: Хотите поехать с нами? || Бізбен бірге барғыңыз келе ме?",
      "We are going to Burabay in July. :: В июле мы едем в Бурабай. || Шілдеде Бурабайға барамыз.",
    ],
    {
      understand: [
        q("What would Dana like to do?", "swim in the lake :: «I would like to swim in the lake.»", "ride a horse :: На лошади хочет Сэм. || Атқа Сэм мінгісі келеді.", "stay at home :: Она едет. || Ол барады."),
        q("How much is a horse ride?", "5,000 tenge :: «I think it is five thousand tenge.»", "15,000 tenge :: five — это пять. || five — бес.", "It is free :: Это стоит пять тысяч. || Ол бес мың тұрады."),
        q("When are they going?", "in July :: «We are going to Burabay in July.»", "in June :: July — июль. || July — шілде.", "tomorrow :: Поездка в июле. || Сапар шілдеде."),
      ],
      choose: [
        gap("Сравните море и озеро. || Теңіз бен көлді салыстырыңыз.", "The sea is ___ than the lake.", "warmer :: warm → warmer. || warm → warmer болып өзгереді.", "more warm :: Короткое слово: warmer. || Қысқа сөз: warmer.", "warmest :: Сравниваем два: warmer. || Екеуін салыстырамыз: warmer."),
        gap("Позовите подругу в поездку. || Құрбыңызды сапарға шақырыңыз.", "Would you like ___ with us?", "to come :: would like + to + глагол. || would like + to + етістік.", "come :: Не хватает to. || to жетіспейді.", "coming :: После would like — to come. || would like сөзінен кейін — to come."),
        gap("Поездка летом. || Сапар жазда.", "We are going to Turkey ___ August.", "in :: Месяц — in. || Ай — in.", "on :: on — день или дата. || on — күн не дата.", "at :: at — время на часах. || at — сағаттағы уақыт."),
        gap("Лучшего отеля в городе нет. || Қалада бұдан жақсы қонақүй жоқ.", "It is ___ hotel in the city.", "the best :: good → the best. || good → the best болып өзгереді.", "best :: Не хватает the. || the жетіспейді.", "the better :: Самый хороший — the best. || Ең жақсысы — the best."),
      ],
      build: [
        build("Скажите, что хотите поплавать. || Жүзгіңіз келетінін айтыңыз.", "I|would like|to|swim|in the lake.", W.would, { extra: ["swimming"] }),
        build("Узнайте цену номера. || Бөлменің бағасын біліңіз.", "How|much|is|a room?", W.beAsk, { extra: ["many"] }),
        build("Расскажите о плане. || Жоспарыңызды айтыңыз.", "We|are|going|to Burabay|in July.", W.needBe, { extra: ["on"], also: ["in July we are going to Burabay"] }),
      ],
      fix: [
        fix("Burabay is more nice than Almaty.", ["Burabay is nicer than Almaty."], /\bmore nice\b/, "nice — короткое слово. || nice — қысқа сөз.", W.er, "comparison"),
        fix("I would like ride a horse.", ["I would like to ride a horse.", "I'd like to ride a horse."], /\blike ride\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.would, "verb_form"),
        fix("We going to the lake in July.", ["We are going to the lake in July.", "In July we are going to the lake."], /\bwe going\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.needBe, "present_continuous"),
      ],
      talk: [
        talk("Plan a trip! Where would you like to go and why?", "I would like to go to … It is the most …", "I would like to go to Turkestan. It is the most interesting city in Kazakhstan.", 9, /\b(would|had) like\b/, [...wish, ...best]),
        talk("Compare that place with your city.", "… is …er / more … than …", "Turkestan is smaller than Almaty, but it is more interesting.", 7, /\bthan\b/, compare),
        talk("Invite me! When are you going?", "Would you like to come with us? We are going in …", "Would you like to come with us? We are going in May.", 8, /\bwould you like\b|\bgoing\b/, [...wish, E.inMonth, rule(/\bwe going\b/, "we are going", W.needBe, "to_be"), rule(/\bdo you would like\b/, "would you like", "Would you like…? — без do. || Would you like…? — do-сыз.", "questions")]),
      ],
    },
  ),
];
