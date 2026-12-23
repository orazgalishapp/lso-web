import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const EVER = "Опыт в жизни: Have you ever been to…? || Өмірлік тәжірибе: Have you ever been to…?";
const GONE = "has gone — уехал и ещё там; has been — съездил и вернулся. || has gone — кетті, әлі сонда; has been — барып келді.";
const WHEN = "When спрашивает о времени: When did you…? || When уақытты сұрайды: When did you…?";
const YET = "already — уже; yet — ещё, в конце с «не». || already — енді болды; yet — әлі, болымсыз сөйлемнің соңында.";
const LOVE = "Полная фраза: I'd love to! || Толық фраза: I'd love to!";
const MEAN = "What do you mean by…? или What does … mean? || What do you mean by…? немесе What does … mean?";

/** Pre-Intermediate, topic 6 «Dana in Manchester» and Review 3. */
export const PI_06 = [
  lesson(
    "PI-06-01",
    "Сегодня вы пройдёте весь аэропорт на английском: check-in, hand luggage, delayed. || Бүгін әуежайдан ағылшынша өтесіз: check-in, hand luggage, delayed.",
    [
      "Извините, где стойка регистрации на Стамбул? || Кешіріңіз, Стамбұлға тіркеу орны қайда?",
      "Вон там, стойка пять. Багаж есть? || Анау жерде, бесінші орын. Жүгіңіз бар ма?",
      "Одна сумка. Можно взять эту бутылку в ручную кладь? || Бір сөмке. Мына бөтелкені қол жүгіне алсам бола ма?",
      "Нет, извините, жидкости нельзя. У вас место у окна. Ваш рейс задерживается на тридцать минут. || Жоқ, кешіріңіз, сұйықтыққа болмайды. Орныңыз терезе жанында. Рейсіңіз отыз минутқа кешігеді.",
      "О нет, у меня в Стамбуле стыковка! || Ойбай, Стамбұлда ауысып мінуім керек!",
      "Не волнуйтесь, времени хватит. || Уайымдамаңыз, уақыт жетеді.",
      "Дамы и господа, пожалуйста, пристегните ремни. || Ханымдар мен мырзалар, белдіктеріңізді тағыңыздар.",
    ],
    [
      "Where's the check-in desk? :: Где стойка регистрации? || Тіркеу орны қайда?",
      "Can I take this bottle in my hand luggage? :: Можно взять эту бутылку в ручную кладь? || Мына бөтелкені қол жүгіне алсам бола ма?",
      "My flight is delayed. :: Мой рейс задерживается. || Рейсім кешігіп жатыр.",
      "I've got a window seat. :: У меня место у окна. || Орным терезе жанында.",
      "Please fasten your seat belt. :: Пожалуйста, пристегните ремень. || Белдігіңізді тағыңыз.",
    ],
    {
      understand: [
        q("Why can't Dana take the bottle?", "No liquids in hand luggage :: «No, sorry — no liquids.»", "It's too big :: Проблема в жидкости. || Мәселе сұйықтықта.", "It's glass :: Проблема в жидкости. || Мәселе сұйықтықта."),
        q("Why is Dana worried?", "Her first flight is late and she has another one :: «I've got a connecting flight in Istanbul!»", "She lost her passport :: О паспорте она не говорит. || Ол паспорт туралы айтпайды.", "She has no seat :: Место у неё есть, у окна. || Орны бар, терезе жанында."),
        q("Where is her seat?", "Next to the window :: «You've got a window seat.»", "Near the door :: У неё место у окна. || Орны терезе жанында.", "She doesn't know :: Ей сказали: window seat. || Оған window seat деді."),
      ],
      choose: [
        gap("Вы хотите сдать багаж. || Жүгіңізді тапсырғыңыз келеді.", "Where's the ___ desk?", "check-in :: check-in — регистрация на рейс. || check-in — рейске тіркелу.", "registration :: О рейсе говорят check-in. || Рейс туралы check-in деп айтады.", "gate :: gate — выход на посадку. || gate — ұшаққа шығатын жер."),
        gap("Сумка, которая летит с вами в салоне. || Өзіңізбен салонға алатын сөмке.", "This is my hand ___.", "luggage :: luggage не считают и без -s. || luggage саналмайды, -s-сіз.", "luggages :: luggage без -s. || luggage -s-сіз.", "bagage :: Такого слова нет: luggage. || Мұндай сөз жоқ: luggage."),
        gap("На табло новое время, на час позже. || Таблода жаңа уақыт, бір сағат кеш.", "The flight is ___.", "delayed :: delayed — задерживается. || delayed — кешігеді.", "cancelled :: cancelled — отменён. || cancelled — тоқтатылды.", "late by :: Нужно is delayed. || is delayed керек."),
        gap("Самолёт взлетает. || Ұшақ ұшуға дайын.", "Please ___ your seat belt.", "fasten :: fasten a seat belt — пристегнуть. || fasten a seat belt — белдік тағу.", "close :: О ремне говорят fasten. || Белдік туралы fasten деп айтады.", "do :: О ремне говорят fasten. || Белдік туралы fasten деп айтады."),
      ],
      build: [
        build("Попросите место у прохода. || Өткел жанындағы орынды сұраңыз.", "Can|I|have|an|aisle|seat,|please?", "Can I have… , please? — вежливая просьба. || Can I have… , please? — сыпайы өтініш."),
        build("Расскажите маме о рейсе. || Анаңызға рейс туралы айтыңыз.", "My|flight|is|delayed|by|two|hours.", "delayed by + сколько. || delayed by + қанша.", { extra: ["on"] }),
        build("Спросите о ноутбуке. || Ноутбук туралы сұраңыз.", "Can|I|take|my laptop|in my|hand|luggage?", "hand luggage — ручная кладь. || hand luggage — қол жүгі."),
      ],
      fix: [
        fix("Where is registration for Istanbul?", ["Where is the check-in desk for Istanbul?", "Where's the check-in desk for Istanbul?", "Where is check-in for Istanbul?", "Where's check-in for Istanbul?"], /\bregistration\b/, "В аэропорту это другое слово. || Әуежайда бұл басқа сөз.", "check-in desk — стойка регистрации. || check-in desk — тіркеу орны.", "vocabulary"),
        fix("I've got two hand luggages.", ["I've got two pieces of hand luggage.", "I've got two bags.", "I have got two pieces of hand luggage."], /\bluggages\b/, "luggage не считают. Попробуйте: two pieces of… || luggage саналмайды. Былай көріңіз: two pieces of…", "two pieces of luggage или two bags. || two pieces of luggage немесе two bags.", "quantity"),
        fix("Please close your belt.", ["Please fasten your seat belt.", "Please fasten your belt."], /\bclose\b/, "Измените глагол. || Етістікті өзгертіңіз.", "fasten your seat belt. || seat belt сөзімен fasten.", "vocabulary"),
      ],
      talk: [
        talk("You're at the airport in London and you can't find the check-in desk. What do you say?", "Excuse me, where's …?", "Excuse me, where's the check-in desk for Astana, please?", 6, /\bwhere\b|\bcheck-? ?in\b/, [rule(/\bwhere(?:'s| is) (check-in desk|toilet|exit|gate|bus stop)\b/i, "where's the $1", W.the, "articles")]),
        talk("What do you take in your hand luggage?", "I take … in my hand luggage.", "I take my laptop, a book and some snacks in my hand luggage.", 8, /\btake\b|\bluggage\b|\bbag\b/, [rule(/\bluggages\b/, "luggage", "luggage без -s. || luggage -s-сіз.", "quantity")]),
        talk("Your flight is delayed by five hours! What will you do?", "I'll …", "I'll call my family and have dinner at the airport.", 7, undefined, [rule(/\bI(?:'ll| will) to (\w+)/, "I'll $1", "После will глагол без to. || will сөзінен кейін етістік to-сыз.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-06-02",
    "Сегодня вы научитесь говорить об опыте: Have you ever been to…? — I've never… || Бүгін өмірлік тәжірибе туралы айтуды үйренесіз: Have you ever been to…? — I've never…",
    [
      "Ну что, ты раньше бывала в Англии? || Сонымен, бұрын Англияда болып көрдің бе?",
      "Нет! До этой поездки я никогда не летала одна. || Жоқ! Осы сапарға дейін жалғыз ұшып көрмегенмін.",
      "А ты когда-нибудь ела рыбу с картошкой? || Балық пен картоп жеп көрдің бе?",
      "Да, сегодня! Это лучшая рыба, которую я когда-либо ела. || Иә, бүгін! Бұл мен жеген ең дәмді балық.",
      "Ха! Мама спрашивает: Дана когда-нибудь видела столько дождя? || Ха! Анам сұрап жатыр: Дана мұнша жаңбыр көріп пе еді?",
      "Никогда! Но Манчестер красивый. || Ешқашан! Бірақ Манчестер әдемі.",
    ],
    [
      "Have you ever been to England? :: Вы когда-нибудь бывали в Англии? || Англияда болып көрдіңіз бе?",
      "Yes, I have. / No, I haven't. :: Да. / Нет. || Иә. / Жоқ.",
      "I've never flown alone. :: Я никогда не летал(а) один (одна). || Жалғыз ұшып көрмегенмін.",
      "Has Sam ever tried kurt? :: Сэм когда-нибудь пробовал курт? || Сэм құрт жеп көрді ме?",
      "It's the best city I've ever seen. :: Это лучший город, который я видел(а). || Бұл мен көрген ең керемет қала.",
    ],
    {
      understand: [
        q("Is it Dana's first time in England?", "Yes :: «Have you ever been to England before?» — «No, I haven't!»", "No, the second :: «No, I haven't!» — раньше не была. || «No, I haven't!» — бұрын болмаған.", "She isn't there :: Она уже в Манчестере. || Ол Манчестерде."),
        q("What does Dana think of the fish?", "It's the best ever :: «It's the best fish I've ever eaten.»", "It's bad :: Наоборот, лучшая. || Керісінше, ең дәмдісі.", "She hasn't tried it :: «Yes, today!»"),
        q("What is there a lot of in Manchester?", "Rain :: «Has Dana ever seen so much rain?» — «Never!»", "Snow :: Мама Сэма говорит о дожде. || Сэмнің анасы жаңбыр туралы айтады.", "Sun :: Мама Сэма говорит о дожде. || Сэмнің анасы жаңбыр туралы айтады."),
      ],
      choose: [
        gap("Опыт за всю жизнь. || Бүкіл өмірлік тәжірибе.", "Have you ever ___ a horse?", "ridden :: ride → rode → ridden. || ride сөзінің үшінші формасы — ridden.", `rode :: ${W.third}`, `ride :: ${W.third}`),
        gap("Спросите о стране. || Ел туралы сұраңыз.", "Have you ever been ___ Turkey?", `to :: ${EVER}`, `in :: ${EVER}`, `at :: ${EVER}`),
        gap("Такого в вашей жизни не было. || Өміріңізде ондай болмаған.", "I ___ eaten sushi.", `'ve never :: ${W.life}`, "never :: Не хватает have: I've never. || have жетіспейді: I've never.", "haven't never :: Одного «не» достаточно. || Бір болымсыздық жеткілікті."),
        gap("«Have you ever flown?» — ответьте «да». || «Have you ever flown?» — «иә» деп жауап беріңіз.", "Yes, I ___.", "have :: Have you…? — Yes, I have. || Have you…? сұрағына: Yes, I have.", "did :: Вопрос с Have, ответ тоже с have. || Сұрақ Have сөзімен, жауап та have сөзімен.", "have flown it :: Короткий ответ: Yes, I have. || Қысқа жауап: Yes, I have."),
      ],
      build: [
        build("Спросите о самой необычной еде. || Ерекше тағам туралы сұраңыз.", "Have|you|ever|eaten|horse|meat?", W.ask, { extra: ["ate"] }),
        build("Расскажите о лучшем фильме в жизни. || Өміріңіздегі ең жақсы фильм туралы айтыңыз.", "It's|the|best|film|I've|ever|seen.", "the best + предмет + I've ever + третья форма. || the best + зат + I've ever + үшінші форма."),
        build("Признайтесь, что не видели моря. || Теңіз көрмегеніңізді айтыңыз.", "I've|never|seen|the|sea.", W.life),
      ],
      fix: [
        fix("Were you ever in England?", ["Have you ever been to England?"], /^were\b/, "Опыт в жизни: начните с Have. || Өмірлік тәжірибе: Have сөзінен бастаңыз.", EVER, "present_perfect"),
        fix("I've never flew alone.", ["I've never flown alone.", "I have never flown alone."], /\bflew\b/, "Нужна третья форма: fly, flew, … || Үшінші форма керек: fly, flew, …", "fly → flew → flown. || fly сөзінің үшінші формасы — flown.", "verb_form"),
        fix("It's the best city I ever saw in my life.", ["It's the best city I've ever seen in my life.", "It's the best city I have ever seen in my life.", "It's the best city I've ever seen."], /\bever saw\b/, "После the best: I've ever + третья форма. || the best сөзінен кейін: I've ever + үшінші форма.", W.life, "present_perfect"),
      ],
      talk: [
        talk("Have you ever been to another country or a new city? Tell me.", "Yes, I've been to … / No, I've never been to …", "Yes, I've been to Turkey and Georgia, but I've never been to London.", 8, /\b(have|has) (never |ever |also )?been\b/, [
          rule(/\bI(?:'ve| have) (never )?been in (London|England|Turkey|Georgia|Russia|America|Japan|China|Dubai|Astana|Almaty|Moscow|Europe|Paris|Istanbul|Egypt|Thailand)\b(?!.{0,20}\b(?:for|since)\b)/, "I've …been to $2", EVER, "prepositions"),
          rule(/\bnever (went|saw|ate|flew|rode|drove|swam)\b(?=.* in my life)/, "never … (3)", W.third, "verb_form"),
        ]),
        talk("What have you never done in your life?", "I've never …", "I've never flown in a helicopter and I've never eaten snails.", 6, /\bhave never\b/, [
          rule(/\bI've never (flew|saw|ate|rode|drove|swam|went|did|wrote|spoke)\b/, "I've never … (3)", W.third, "verb_form"),
          rule(/\bI haven't never\b/, "I've never", "Одного «не» достаточно. || Бір болымсыздық жеткілікті.", "negation"),
        ]),
        talk("What's the best food you've ever eaten?", "It's the best … I've ever …", "My mum's beshbarmak is the best food I've ever eaten.", 7, /\bbest\b|\bever\b/, [rule(/\bever (ate|saw|did|drank)\b/, "ever … (3)", W.third, "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-06-03",
    "Сегодня вы научитесь различать «уехала» и «съездила»: She's gone to… — She's been to… || Бүгін «кетті» мен «барып келді» дегенді ажыратуды үйренесіз: She's gone to… — She's been to…",
    [
      "Мадина, Дана там? || Мадина, Дана сонда ма?",
      "Нет, она уехала в Манчестер! Она там на семестр. || Жоқ, ол Манчестерге кетті! Бір семестрге.",
      "Ах да, конечно. А Тимур? Он на этой неделе в Алматы. Он уехал домой? || Иә, рас. Ал Тимур ше? Ол осы аптада Алматыда. Үйіне кетті ме?",
      "Нет, он только что ходил в магазин и уже здесь, помогает мне с ноутбуком. || Жоқ, ол жаңа ғана дүкенге барып келді, осында, ноутбугыма көмектесіп отыр.",
      "Я много раз бывала в Астане, но в Англии — ни разу. || Мен Астанада көп рет болдым, бірақ Англияда болмадым.",
      "А родители Сэма уже дважды побывали в Казахстане! || Ал Сэмнің ата-анасы Қазақстанда екі рет болды!",
    ],
    [
      "Dana has gone to Manchester. :: Дана уехала в Манчестер (она там). || Дана Манчестерге кетті (қазір сонда).",
      "I've been to Manchester twice. :: Я дважды бывал(а) в Манчестере. || Манчестерде екі рет болдым.",
      "Has she gone home? :: Она ушла домой? || Ол үйіне кетті ме?",
      "No, she's just been to the shop. :: Нет, она только что ходила в магазин. || Жоқ, ол жаңа ғана дүкенге барып келді.",
      "How many times have you been to Almaty? :: Сколько раз вы бывали в Алматы? || Алматыда неше рет болдыңыз?",
    ],
    {
      understand: [
        q("Where is Dana now?", "In Manchester :: «She's gone to Manchester!»", "At home :: has gone — уехала и ещё там. || has gone — кетті, әлі сонда.", "At the shop :: В магазин ходил Тимур. || Дүкенге Тимур барды."),
        q("Where is Timur now?", "With Madina :: «He's here, helping me with my laptop.»", "At the shop :: «He's just been to the shop» — уже вернулся. || «He's just been to the shop» — қайтып келді.", "In England :: Он с Мадиной. || Ол Мадинамен бірге."),
        q("How many times has Saule been to England?", "Never :: «…but never to England.»", "Many times :: Много раз — в Астане. || Көп рет — Астанада.", "Twice :: Дважды родители Сэма были в Казахстане. || Сэмнің ата-анасы Қазақстанда екі рет болды."),
      ],
      choose: [
        gap("Коллега в отпуске, его стол пустой. || Әріптесіңіз демалыста, үстелі бос.", "He's ___ to Turkey. He'll be back on Monday.", `gone :: ${GONE}`, `been :: ${GONE}`, `went :: ${W.third}`),
        gap("Вы вернулись и рассказываете. || Қайтып келіп, айтып отырсыз.", "I've ___ to Turkey. It was great!", `been :: ${GONE}`, `gone :: ${GONE}`, `went :: ${W.third}`),
        gap("Спросите, сколько раз. || Неше рет екенін сұраңыз.", "How many times ___ to the sea?", "have you been :: Опыт: have you been. || Тәжірибе: have you been.", `you have been :: ${W.ask}`, "were you been :: С been нужно have. || been сөзімен have керек."),
        gap("Дома нет слова to. || home сөзінің алдында to жоқ.", "She's gone ___.", "home :: go home — без to. || go home — to-сыз.", "to home :: go home — без to. || go home — to-сыз.", "at home :: at home — где, а здесь куда. || at home — қайда тұр, ал мұнда қайда кетті."),
      ],
      build: [
        build("Объясните, почему офис пустой. || Кеңсе неге бос екенін түсіндіріңіз.", "Everybody|has|gone|to|the|canteen.", GONE, { extra: ["been"] }),
        build("Спросите о поездках в горы. || Тауға неше рет барғанын сұраңыз.", "How many times|have|you|been|to|the mountains?", W.ask),
        build("Вы вернулись из магазина с хлебом. || Дүкеннен нан әкелдіңіз.", "I've|just|been|to|the|shop.", GONE),
      ],
      fix: [
        fix("Dana isn't here. She has been to Manchester.", ["Dana isn't here. She has gone to Manchester.", "Dana isn't here. She's gone to Manchester.", "She has gone to Manchester.", "She's gone to Manchester."], /\bbeen\b/, "Она ещё там. || Ол әлі сонда.", GONE, "present_perfect"),
        fix("How many times you were in Almaty?", ["How many times have you been to Almaty?"], /\byou were\b/, "Опыт в жизни: have … been to. || Өмірлік тәжірибе: have … been to.", EVER, "present_perfect"),
        fix("Has she gone to home?", ["Has she gone home?"], /\bto home\b/, "Одно слово лишнее. || Бір сөз артық.", "go home — без to. || go home — to-сыз.", "prepositions"),
      ],
      talk: [
        talk("Which place have you been to many times?", "I've been to … many times.", "I've been to Burabay many times because my aunt lives there.", 7, /\bhave been\b/, [rule(/\bI(?:'ve| have) gone to (\w+) (once|twice|three times|many times|a lot)\b/, "I've been to $1 $2", GONE, "present_perfect")]),
        talk("Where has your best friend or your family gone today?", "He / She has gone to …", "My sister has gone to work and my brother has gone to school.", 6, /\b(has|have|is) (just )?(gone|been)\b/, [rule(/\b(has|have) went\b/, "$1 gone", "go → went → gone. || go сөзінің үшінші формасы — gone.", "verb_form"), rule(/\bgone to home\b/, "gone home", "go home — без to. || go home — to-сыз.", "prepositions")]),
        talk("Ask me about my trips to London.", "How many times have you …? Have you ever …?", "How many times have you been to London? Have you ever been to a football match there?", 8, /\bhave you\b/, [rule(/\bhow many times (?:did you be|were you|you were|you have been)\b/i, "how many times have you been", EVER, "present_perfect")]),
      ],
    },
  ),
  lesson(
    "PI-06-04",
    "Сегодня вы научитесь выбирать: I've been there — или I went there last year. || Бүгін дұрыс таңдауды үйренесіз: I've been there — немесе I went there last year.",
    [
      "Ты уже была на «Олд Траффорд»? || «Олд Траффордта» болдың ба?",
      "Да, была! Я ходила туда в прошлую субботу с соседками по квартире. || Иә, болдым! Өткен сенбіде пәтерлес қыздармен бардым.",
      "А когда ты ездила в Ливерпуль? || Ал Ливерпульге қашан бардың?",
      "В Ливерпуле я ещё не была. Стадион уже видела, а на лодке по каналу ещё не каталась. || Ливерпульде әлі болмадым. Стадионды көрдім, бірақ каналда қайықпен әлі жүзген жоқпын.",
      "Как тебе стадион? || Стадион қалай екен?",
      "Огромный! Я никогда не видела столько красных футболок. || Үлкен! Мұнша қызыл жейде көрмегенмін.",
    ],
    [
      "I've been to London. :: Я бывал(а) в Лондоне. || Мен Лондонда болғанмын.",
      "I went there last year. :: Я ездил(а) туда в прошлом году. || Онда былтыр бардым.",
      "When did you go there? :: Когда вы туда ездили? || Онда қашан бардыңыз?",
      "What did you think of it? :: Как вам там понравилось? || Сізге қалай әсер етті?",
      "I've already seen the stadium, but I haven't been on a canal boat yet. :: Стадион я уже видел(а), а на лодке по каналу ещё не катался (каталась). || Стадионды көріп қойдым, бірақ каналда қайықпен әлі жүзген жоқпын.",
    ],
    {
      understand: [
        q("When did Dana go to the stadium?", "Last Saturday :: «I went there last Saturday with my flatmates.»", "Yesterday :: «last Saturday» — в прошлую субботу. || «last Saturday» — өткен сенбіде.", "She hasn't been there :: «Yes, I've been there!»"),
        q("Has Dana been to Liverpool?", "Not yet :: «I haven't been to Liverpool yet.»", "Yes, last week :: «not … yet» — ещё нет. || «not … yet» — әлі жоқ.", "Yes, twice :: «not … yet» — ещё нет. || «not … yet» — әлі жоқ."),
        q("What surprised her at the stadium?", "So many red shirts :: «I've never seen so many red shirts.»", "The food :: О еде она не говорит. || Ол тамақ туралы айтпайды.", "The rain :: Она говорит о футболках. || Ол жейделер туралы айтады."),
      ],
      choose: [
        gap("Есть слова «в прошлом году». || «Былтыр» деген сөз бар.", "I ___ to Turkey last year.", `went :: ${W.time}`, `have been :: ${W.time}`, `have gone :: ${W.time}`),
        gap("Время не названо. || Уақыты айтылмаған.", "I ___ to Turkey three times.", `'ve been :: ${W.life}`, "'m been :: been бывает с have, а не с am. || been сөзі have-пен, am-мен емес.", `was been :: ${W.life}`),
        gap("Спросите о времени. || Уақытын сұраңыз.", "When ___ there?", `did you go :: ${WHEN}`, `have you been :: ${WHEN}`, `have you gone :: ${WHEN}`),
        gap("Вы ещё не обедали. || Әлі түскі ас ішкен жоқсыз.", "I haven't had lunch ___.", `yet :: ${YET}`, `already :: ${YET}`, "never :: Одного «не» достаточно. || Бір болымсыздық жеткілікті."),
      ],
      build: [
        build("Музей вы видели, а театр ещё нет. || Музейді көрдіңіз, театрды әлі жоқ.", "I've|already|seen|the museum,|but|not|the theatre.", YET),
        build("Расскажите, когда ездили в Туркестан. || Түркістанға қашан барғаныңызды айтыңыз.", "I|went|to Turkistan|two|years|ago.", W.time, { also: ["Two years ago I went to Turkistan"], extra: ["been"] }),
        build("Спросите о впечатлении. || Әсері туралы сұраңыз.", "What|did|you|think|of|the city?", W.did),
      ],
      fix: [
        fix("I have been in London last year.", ["I was in London last year.", "I went to London last year.", "Last year I went to London.", "Last year I was in London."], /\bhave been\b/, "Сказано когда: last year. || Қашан екені айтылған: last year.", W.time, "tenses"),
        fix("When have you been there?", ["When did you go there?", "When were you there?"], /\bhave you been\b/, "Вопрос о времени: какое прошедшее нужно? || Уақыт туралы сұрақ: қандай өткен шақ керек?", WHEN, "tenses"),
        fix("I haven't been to Liverpool already.", ["I haven't been to Liverpool yet."], /\balready\b/, "Измените последнее слово. || Соңғы сөзді өзгертіңіз.", YET, "vocabulary"),
      ],
      talk: [
        talk("Which interesting place have you been to? When did you go there?", "I've been to … I went there …", "I've been to Charyn Canyon. I went there two years ago with my class.", 10, /\bwent\b|\bhave been\b/, [rule(/\bI(?:'ve| have) (been|gone|seen|visited) ((?:(?!since |for |over |from )[^.!?,]){1,40}?) (last (?:year|week|month|summer|winter|spring|autumn)|yesterday|\w+ years? ago|in 20\d\d)\b/, "… $3 → past simple", W.time, "tenses")]),
        talk("What did you think of it?", "It was … I …", "It was amazing. I took a hundred photos and I want to go again.", 8, /\bwas\b|\bwere\b|\bliked\b|\bloved\b/),
        talk("What have you already done today, and what haven't you done yet?", "I've already …, but I haven't … yet.", "I've already had breakfast, but I haven't called my mum yet.", 8, /\b(already|yet)\b/, [rule(/\bhaven't already\b/, "haven't … yet", YET, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-06-05",
    "Сегодня вы научитесь принимать приглашения, вежливо отказываться и переспрашивать непонятное. || Бүгін шақыруды қабылдауды, сыпайы бас тартуды және түсінбегенді қайта сұрауды үйренесіз.",
    [
      "Хочешь поехать в субботу в Ливерпуль? || Сенбіде Ливерпульге барғың келе ме?",
      "С удовольствием! Как туда добраться? || Қуана барамын! Онда қалай жетеміз?",
      "На поезде: возьмём a day return, off-peak. || Пойызбен: a day return, off-peak аламыз.",
      "Извини, что значит a day return? || Кешір, a day return деген не?",
      "Билет туда и обратно в один день. || Бір күнде барып-қайтатын билет.",
      "Боюсь, я не смогу: в понедельник экзамен. || Өкінішке қарай, бара алмаймын: дүйсенбіде емтихан.",
      "Тогда в следующий раз! || Онда келесі жолы!",
    ],
    [
      "Would you like to go to Liverpool on Saturday? :: Хотите поехать в субботу в Ливерпуль? || Сенбіде Ливерпульге барғыңыз келе ме?",
      "I'd love to! :: С удовольствием! || Қуана барамын!",
      "I'm afraid I can't — I've got an exam. :: Боюсь, не смогу: у меня экзамен. || Өкінішке қарай, бара алмаймын: емтиханым бар.",
      "Sorry, what do you mean by a day return? :: Извините, что значит a day return? || Кешіріңіз, a day return деген не?",
      "Could you say that again, please? :: Повторите, пожалуйста. || Қайталап жіберіңізші.",
    ],
    {
      understand: [
        q("What is a day return?", "A ticket there and back in one day :: «A ticket there and back on the same day.»", "A one-way ticket :: return — туда и обратно. || return — барып-қайту.", "A train at night :: Это вид билета. || Бұл — билет түрі."),
        q("Why can't Tom go?", "He has an exam on Monday :: «I've got an exam on Monday.»", "He has no money :: О деньгах он не говорит. || Ол ақша туралы айтпайды.", "He doesn't like trains :: У него экзамен. || Оның емтиханы бар."),
        q("Does Dana want to go?", "Yes :: «I'd love to!»", "No :: «I'd love to!» — с удовольствием. || «I'd love to!» — қуана.", "She doesn't know :: Она сразу согласна. || Ол бірден келіседі."),
      ],
      choose: [
        gap("Пригласите вежливо. || Сыпайы шақырыңыз.", "Would you like ___ dinner with us?", "to have :: Would you like to + глагол? || Would you like to + етістік?", "have :: Не хватает to. || to жетіспейді.", "having :: После would like — to. || would like сөзінен кейін — to."),
        gap("Согласитесь с радостью. || Қуана келісіңіз.", "I'd ___!", `love to :: ${LOVE}`, `love :: ${LOVE}`, `love it to :: ${LOVE}`),
        gap("Вежливо откажитесь. || Сыпайы бас тартыңыз.", "I'm ___ I can't. I'm working.", "afraid :: I'm afraid I can't — вежливый отказ. || I'm afraid I can't — сыпайы бас тарту.", "scared :: scared — мне правда страшно. || scared — шынымен қорқамын.", "sorry to :: Нужно I'm sorry, I can't или I'm afraid I can't. || I'm sorry, I can't немесе I'm afraid I can't керек."),
        gap("Вы не поняли слово. || Сөзді түсінбедіңіз.", "What ___ “off-peak” mean?", `does :: ${MEAN}`, `is :: ${MEAN}`, `– :: ${MEAN}`),
      ],
      build: [
        build("Пригласите коллегу на чай. || Әріптесіңізді шайға шақырыңыз.", "Would|you|like|to|come|for tea|tomorrow?", "Would you like to + глагол? || Would you like to + етістік?", { extra: ["do"] }),
        build("Переспросите незнакомое слово. || Бейтаныс сөзді қайта сұраңыз.", "Sorry,|what|do|you|mean|by|that?", MEAN),
        build("Откажитесь и объясните почему. || Бас тартып, себебін айтыңыз.", "I'm|afraid|I|can't|because|I'm|working.", "Сначала отказ, потом причина. || Алдымен бас тарту, содан кейін себебі."),
      ],
      fix: [
        fix("What means a day return?", ["What does a day return mean?", "What do you mean by a day return?"], /\bwhat means\b/, "Нужен вопрос с does или do. || does немесе do сөзімен сұрақ керек.", MEAN, "questions"),
        fix("Would you like go to Liverpool?", ["Would you like to go to Liverpool?"], /\blike go\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "Would you like to + глагол? || Would you like to + етістік?", "verb_form"),
        fix("Yes, I'd love!", ["Yes, I'd love to!", "I'd love to!", "Yes, I would love to!"], /\blove$/, "Фраза не закончена. || Фраза аяқталмаған.", LOVE, "vocabulary"),
      ],
      talk: [
        talk("Invite me to do something this weekend.", "Would you like to …?", "Would you like to go to the cinema with us on Sunday?", 8, /\bwould you like to\b/, [rule(/\bwould you like (go|come|have|visit|see|play|watch|eat|drink|meet)\b(?! \w*ing)(?=[^?]*\?)/i, "would you like to $1", "Would you like to + глагол? || Would you like to + етістік?", "verb_form")]),
        talk("“Would you like to come to my birthday party on Friday?” You can't. Answer politely.", "I'd love to, but … / I'm afraid I can't …", "I'd love to, but I'm afraid I can't. I'm working on Friday.", 8, /\b(afraid|sorry|love to)\b/, [rule(/\bI'd love,? but\b/, "I'd love to, but", LOVE, "vocabulary")]),
        talk("I say: “Take an off-peak ticket, it's cheaper.” You don't know this word. What do you say?", "Sorry, what do you mean by …?", "Sorry, what do you mean by off-peak? Could you say that again, please?", 7, /\bmean\b|\bsay that again\b/, [rule(/\bwhat (?:is )?means? (?!by|that|it$)/i, "what does … mean", MEAN, "questions")]),
      ],
    },
  ),
  lesson(
    "PI-06-06",
    "Сегодня вы запишете голосовое сообщение родным: что видели, где были и по чему скучаете. || Бүгін жақындарыңызға дауыстық хабарлама жазасыз: не көрдіңіз, қайда болдыңыз.",
    [
      "Привет, мама, привет, папа! Я здесь уже месяц и никогда не видела столько дождя! || Сәлем, анашым, сәлем, әке! Мұнда болғаныма бір ай болды, мұнша жаңбыр көрмегенмін!",
      "В прошлые выходные мы с Элли ездили в Ливерпуль. Съездили туда и обратно за один день. || Өткен демалыста Эллимен Ливерпульге бардық. Бір күнде барып қайттық.",
      "Папа, ты когда-нибудь пробовал рыбу с картошкой? Обязательно попробуй, когда приедешь! || Әке, балық пен картоп жеп көрдің бе? Келгенде міндетті түрде жеп көр!",
      "Родители Сэма на неделю уехали в Шотландию, так что я готовлю сама. || Сэмнің ата-анасы бір аптаға Шотландияға кетті, сондықтан өзім тамақ пісіремін.",
      "Мама, я бы с удовольствием показала тебе город. Приезжайте в мае! || Анашым, саған қаланы көрсеткім келеді. Мамырда келіңдер!",
    ],
    [
      "I've never seen so much rain! :: Я никогда не видел(а) столько дождя! || Мұнша жаңбыр көрмегенмін!",
      "Last weekend I went to Liverpool. :: В прошлые выходные я ездил(а) в Ливерпуль. || Өткен демалыста Ливерпульге бардым.",
      "Have you ever tried fish and chips? :: Вы когда-нибудь пробовали рыбу с картошкой? || Балық пен картоп жеп көрдіңіз бе?",
      "Sam's parents have gone to Scotland for a week. :: Родители Сэма на неделю уехали в Шотландию. || Сэмнің ата-анасы бір аптаға Шотландияға кетті.",
      "I'd love to show you the city. :: Я бы с удовольствием показал(а) вам город. || Сізге қаланы көрсеткім келеді.",
    ],
    {
      understand: [
        q("How long has Dana been in Manchester?", "A month :: «I've been here for a month now.»", "A week :: На неделю уехали родители Сэма. || Бір аптаға Сэмнің ата-анасы кетті.", "A year :: «for a month» — месяц. || «for a month» — бір ай."),
        q("Why is Dana cooking alone?", "Sam's parents are in Scotland :: «Sam's parents have gone to Scotland for a week.»", "Ellie is ill :: Об этом Дана не говорит. || Дана бұл туралы айтпайды.", "She doesn't like fish :: Рыбу она советует попробовать. || Балықты жеп көруге кеңес береді."),
        q("What does she ask her parents to do?", "To come in May :: «Please come in May!»", "To send money :: Она зовёт их в гости. || Ол оларды қонаққа шақырады.", "To call Sam :: Она зовёт их в гости. || Ол оларды қонаққа шақырады."),
      ],
      choose: [
        gap("Такого снега ещё не было. || Мұндай қар болмаған.", "I've never seen ___ snow!", "so much :: snow не считают: so much. || snow саналмайды: so much.", "so many :: snow не считают: so much. || snow саналмайды: so much.", "such many :: Нужно so much. || so much керек."),
        gap("Сказано когда. || Қашан екені айтылған.", "Last month we ___ to the lake.", `went :: ${W.time}`, `have been :: ${W.time}`, `have gone :: ${W.time}`),
        gap("Соседи уехали, дом пустой. || Көршілер кетті, үйі бос.", "Our neighbours have ___ to the village.", `gone :: ${GONE}`, `been :: ${GONE}`, `went :: ${W.third}`),
        gap("Вы очень хотите показать город. || Қаланы қатты көрсеткіңіз келеді.", "I'd love ___ you my city.", "to show :: I'd love to + глагол. || I'd love to + етістік.", "show :: Не хватает to. || to жетіспейді.", "showing :: После I'd love — to. || I'd love сөзінен кейін — to."),
      ],
      build: [
        build("Спросите бабушку о суши. || Әжеңізден суши туралы сұраңыз.", "Have|you|ever|tried|sushi,|Grandma?", W.life, { extra: ["did"], also: ["Grandma have you ever tried sushi"] }),
        build("Расскажите о прошлой субботе. || Өткен сенбі туралы айтыңыз.", "Last Saturday|I|went|to|the zoo|with|friends.", W.time, { also: ["I went to the zoo with friends last Saturday"] }),
        build("Пригласите родителей. || Ата-анаңызды шақырыңыз.", "I'd|love|to|show|you|my|new flat.", LOVE),
      ],
      fix: [
        fix("I've never saw so much rain.", ["I've never seen so much rain.", "I have never seen so much rain."], /\bsaw\b/, "Нужна третья форма: see, saw, … || Үшінші форма керек: see, saw, …", "see → saw → seen. || see сөзінің үшінші формасы — seen.", "verb_form"),
        fix("Last weekend I have been to Liverpool.", ["Last weekend I went to Liverpool.", "I went to Liverpool last weekend.", "Last weekend I was in Liverpool."], /\bhave been\b/, "Сказано когда: last weekend. || Қашан екені айтылған: last weekend.", W.time, "tenses"),
        fix("My parents are not here. They have been to Scotland for a week.", ["My parents are not here. They have gone to Scotland for a week.", "My parents aren't here. They've gone to Scotland for a week.", "They have gone to Scotland for a week."], /\bhave been\b/, "Они ещё там. || Олар әлі сонда.", GONE, "present_perfect"),
      ],
      talk: [
        talk("Send a voice message home. What have you seen or tried there?", "I've never … before! / I've already …", "Hi, Mum! I've never seen so many old houses. I've already tried fish and chips.", 9, /\bhave (never|already|just|also)?\b/, [rule(/\b(?:I've|I have) (never |already )?(saw|ate|went|did|flew|drank)\b/, "I've … (3)", W.third, "verb_form")]),
        talk("What did you do last weekend?", "Last weekend I …", "Last weekend I went to a museum and had coffee with a friend.", 8, undefined, [rule(/\blast weekend I(?:'ve| have) (\w+)/i, "last weekend I … (past simple)", W.time, "tenses")]),
        talk("Invite your friend or family to visit you.", "I'd love to show you …", "I'd love to show you the old town. Please come in summer!", 8, /\blove to\b|\bwould you like to\b|\bcome\b/, [rule(/\bI'd love (show|see|take|cook|meet|invite)\b/, "I'd love to $1", LOVE, "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-R3-01",
    "Сегодня вы на собеседовании: повторите темы 5–6 и ответьте на настоящие вопросы. || Бүгін сіз сұхбаттасыз: 5–6-тақырыптарды қайталап, нақты сұрақтарға жауап бересіз.",
    [
      "Спасибо, что пришли, Айдос. Вы когда-нибудь работали с туристами? || Келгеніңізге рақмет, Айдос. Туристермен жұмыс істеп көрдіңіз бе?",
      "Да, я работал с туристами. Два года назад я работал в летнем лагере. || Иә, туристермен жұмыс істегенмін. Екі жыл бұрын жазғы лагерьде жұмыс істедім.",
      "Какие качества нужны хорошему гиду? || Жақсы гидке қандай қасиеттер керек?",
      "Хороший гид должен быть терпеливым. Думаю, я терпеливый и надёжный. || Жақсы гид шыдамды болуы керек. Мен шыдамды әрі сенімдімін деп ойлаймын.",
      "Что вы сделаете, если в день похода в горы пойдёт дождь? || Тауға шығатын күні жаңбыр жауса, не істейсіз?",
      "Если пойдёт дождь, поведу группу в музей. И точно буду приходить вовремя каждый день! || Жаңбыр жауса, топты музейге апарамын. Күн сайын анық уақытында келемін!",
      "Хорошо. Можете прислать мне a reference? || Жақсы. Маған a reference жібере аласыз ба?",
      "Извините, что значит a reference? || Кешіріңіз, a reference деген не?",
      "Письмо о вашей работе от прошлого начальника. || Бұрынғы бастығыңыздың жұмысыңыз туралы хаты.",
    ],
    [
      "I've worked with tourists before. :: Я уже работал(а) с туристами. || Туристермен бұрын жұмыс істегенмін.",
      "I worked at a summer camp two years ago. :: Два года назад я работал(а) в летнем лагере. || Екі жыл бұрын жазғы лагерьде жұмыс істедім.",
      "I think I'm patient and reliable. :: Думаю, я терпеливый и надёжный человек. || Мен шыдамды әрі сенімді адаммын деп ойлаймын.",
      "If it rains, I'll take the group to a museum. :: Если пойдёт дождь, я поведу группу в музей. || Жаңбыр жауса, топты музейге апарамын.",
      "I'll definitely be on time every day. :: Я точно буду приходить вовремя каждый день. || Күн сайын анық уақытында келемін.",
      "Sorry, what do you mean by a reference? :: Извините, что значит a reference? || Кешіріңіз, a reference деген не?",
    ],
    {
      understand: [
        q("Where did Aidos work two years ago?", "At a summer camp :: «I worked at a summer camp two years ago.»", "In a museum :: Музей — план на дождь. || Музей — жаңбырға арналған жоспар.", "In a hotel :: Он говорит о лагере. || Ол лагерь туралы айтады."),
        q("What will Aidos do on a rainy day?", "Take the group to a museum :: «If it rains, I'll take the group to a museum.»", "Go home :: Он поведёт группу в музей. || Ол топты музейге апарады.", "Go to the mountains :: В дождь — в музей. || Жаңбырда — музейге."),
        q("What is a reference?", "A letter from your old boss :: «A letter from your old boss about your work.»", "A plane ticket :: Это письмо. || Бұл — хат.", "A test :: Это письмо. || Бұл — хат."),
      ],
      choose: [
        gap("Опыт, время не названо. || Тәжірибе, уақыты айтылмаған.", "I ___ in a shop before.", `'ve worked :: ${W.life}`, "am worked :: Нужно have. || have керек.", "have work :: Нужна третья форма: worked. || Үшінші форма керек: worked."),
        gap("Сказано когда. || Қашан екені айтылған.", "I ___ in a bank in 2021.", `worked :: ${W.time}`, `have worked :: ${W.time}`, "work :: Это уже закончилось. || Бұл аяқталған."),
        gap("Работодатель спрашивает о проблеме. || Жұмыс беруші мәселе туралы сұрайды.", "If a tourist ___ lost, I'll call him.", `gets :: ${W.ifWill}`, `will get :: ${W.ifWill}`, "get :: a tourist = he, нужно -s. || a tourist = he, -s керек."),
        gap("Пообещайте. || Уәде беріңіз.", "I'll definitely ___ on time.", "be :: will + be. || will сөзінен кейін be.", "to be :: После will нет to. || will сөзінен кейін to жоқ.", "am :: После will — be. || will сөзінен кейін — be."),
      ],
      build: [
        build("Расскажите об опыте с детьми. || Балалармен тәжірибеңіз туралы айтыңыз.", "I've|worked|with|children|for|two|years.", W.life, { extra: ["work"] }),
        build("Скажите о своих качествах. || Қасиеттеріңіз туралы айтыңыз.", "I|think|I'm|reliable|and|hard-working.", "I think I'm… — скромно и вежливо. || I think I'm… — қарапайым әрі сыпайы.", { also: ["I think I'm hard-working and reliable"] }),
        build("Переспросите слово work shift. || work shift сөзін қайта сұраңыз.", "Sorry,|what|do|you|mean|by|“work shift”?", MEAN),
      ],
      fix: [
        fix("I have worked at a camp two years ago.", ["I worked at a camp two years ago.", "Two years ago I worked at a camp."], /\bhave worked\b/, "Сказано когда: two years ago. || Қашан екені айтылған: two years ago.", W.time, "tenses"),
        fix("If it will rain, I'll take them to a museum.", ["If it rains, I'll take them to a museum.", "If it rains, I will take them to a museum."], /\bit will rain\b/, "Уберите will и измените глагол. || will сөзін алып тастап, етістікті өзгертіңіз.", W.ifWill, "conditionals"),
        fix("What means a reference?", ["What does a reference mean?", "What do you mean by a reference?", "What does reference mean?"], /\bwhat means\b/, "Нужен вопрос с does или do. || does немесе do сөзімен сұрақ керек.", MEAN, "questions"),
      ],
      talk: [
        talk("Welcome to the interview! What experience have you got?", "I've worked … I worked … ago.", "I've worked with children before. I worked at a camp two years ago.", 9, /\bworked\b|\bexperience\b|\bhelped\b|\btaught\b/, [rule(/\bI(?:'ve| have) worked ((?:(?!since |for |over |from )[^.!?,]){1,40}?) (last (?:year|month|summer)|\w+ years? ago|in 20\d\d)\b/, "I worked … $2", W.time, "tenses")]),
        talk("Why are you a good person for this job?", "I think I'm … and …", "I think I'm patient and reliable, and I like working with people.", 8, /\bam\b|\bcan\b/, [rule(/\bI think I (patient|reliable|flexible|kind|honest|friendly|hard-working)\b/, "I think I'm $1", W.needBe, "to_be")]),
        talk("What will you do if a tourist is late every morning?", "If …, I'll …", "If a tourist is late, I'll talk to them and call them earlier.", 8, /\bif\b|\bwill\b/, [rule(/\bif (I|you|he|she|it|we|they|the tourist|a tourist|tourists|someone) will (\w+)\b/i, "if $1 … (will)", W.ifWill, "conditionals")]),
      ],
    },
  ),
];
