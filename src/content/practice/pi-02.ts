import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const NEXT = "next to или near — без of. || next to немесе near — of-сыз.";
const LIKE = "What's it like? — просим описать. || What's it like? — сипаттауды сұраймыз.";
const BACK = "Долгий фон: was / were + -ing. Короткое событие: past simple. || Ұзақ көрініс: was / were + -ing. Қысқа оқиға: past simple.";
const WHY = "Предложение: Why don't we + глагол? || Ұсыныс: Why don't we + етістік?";
const HOWAB = "How about + -ing. || How about сөзінен кейін -ing.";

/** Pre-Intermediate, topic 2 «Out in Nature» and Review 1. */
export const PI_02 = [
  lesson(
    "PI-02-01",
    "Сегодня вы научитесь описывать природу: горы, скалы, долины и озёра. || Бүгін табиғатты сипаттауды үйренесіз: таулар, жартастар, алқаптар мен көлдер.",
    [
      "Смотри, это мои фото с Алтая. || Қара, бұл менің Алтайдағы суреттерім.",
      "Ух ты! А где вы ставили палатки? || Керемет! Шатырды қайда тіктіңдер?",
      "Вот здесь, рядом с озером. Вода была ледяная! || Міне, көлдің жанында. Суы мұздай еді!",
      "А это? Тропа выглядит очень крутой. || Ал мынау ше? Соқпақ өте тік көрінеді.",
      "Она была крутая и каменистая. С обеих сторон высокие скалы. || Тік әрі тасты болды. Екі жағында биік жартастар бар.",
      "А какая природа возле озера? || Көлдің маңындағы табиғат қандай?",
      "Там зелено и тихо. И очень много сурков! || Жасыл әрі тыныш. Суыр да көп!",
    ],
    [
      "We camped next to a lake. :: Мы поставили палатки рядом с озером. || Шатырды көлдің жанына тіктік.",
      "The path was very steep. :: Тропа была очень крутая. || Соқпақ өте тік болды.",
      "There are high cliffs on both sides. :: С обеих сторон высокие скалы. || Екі жағында биік жартастар бар.",
      "What's the landscape like in your region? :: Какая природа в вашем регионе? || Сіздің өңірде табиғат қандай?",
      "It's flat and dry. :: Там ровно и сухо. || Онда жазық әрі құрғақ.",
    ],
    {
      understand: [
        q("What was the water in the lake like?", "Very cold :: «The water was freezing!»", "Warm :: freezing — ледяная. || freezing — мұздай.", "Dirty :: Эрик говорит, что она была ледяная. || Эрик оның мұздай болғанын айтады."),
        q("What was the path like?", "Steep and rocky :: «It was steep and rocky.»", "Flat and easy :: Она была крутая. || Ол тік болды.", "Long and wet :: Эрик говорит: steep and rocky. || Эрик: steep and rocky дейді."),
        q("Which animals live near the lake?", "Marmots :: «There are lots of marmots!»", "Wolves :: Эрик видел сурков. || Эрик суырларды көрді.", "Horses :: Здесь речь о сурках. || Мұнда суырлар туралы айтылады."),
      ],
      choose: [
        gap("Ваш дом и река совсем близко. || Үйіңіз бен өзен тіпті жақын.", "Our house is ___ the river.", `next to :: ${NEXT}`, `near of :: ${NEXT}`, "next :: Не хватает to. || to жетіспейді."),
        gap("По ней идут пешком в горы. || Онымен тауға жаяу шығады.", "The ___ goes up to the lake.", "path :: path — тропа. || path — соқпақ.", "cliff :: cliff — скала, по ней не ходят. || cliff — жартас, онымен жүрмейді.", "valley :: valley — долина между горами. || valley — таулар арасындағы алқап."),
        gap("Спросите о природе. || Табиғаты туралы сұраңыз.", "___ the landscape like?", `What's :: ${LIKE}`, `How's :: ${LIKE}`, `Which is :: ${LIKE}`),
        gap("В степи нет гор. || Далада тау жоқ.", "The steppe is ___.", "flat :: flat — ровная. || flat — жазық.", "steep :: steep — крутая. || steep — тік.", "high :: high — высокая, о горах. || high — биік, таулар туралы."),
      ],
      build: [
        build("Расскажите, где вы ели на природе. || Табиғатта қай жерде тамақтанғаныңызды айтыңыз.", "We|had|lunch|next|to|a small|river.", NEXT, { extra: ["of"] }),
        build("Опишите дорогу между горами. || Таулар арасындағы жолды сипаттаңыз.", "There are|high|mountains|on|both|sides.", "on both sides — с обеих сторон. || on both sides — екі жағында.", { also: ["On both sides there are high mountains"] }),
        build("Спросите о природе в Шотландии. || Шотландия табиғаты туралы сұраңыз.", "What's|the landscape|like|in|Scotland?", LIKE),
      ],
      fix: [
        fix("We camped near of the lake.", ["We camped near the lake.", "We camped next to the lake."], /\bnear of\b/, "Одно слово лишнее. || Бір сөз артық.", NEXT, "prepositions"),
        fix("How is the landscape like?", ["What is the landscape like?", "What's the landscape like?"], /^how\b/, "Измените первое слово. || Бірінші сөзді өзгертіңіз.", LIKE, "questions"),
        fix("There is high cliffs on both sides.", ["There are high cliffs on both sides."], /\bthere is\b/, "Скал много. || Жартас көп.", "Много предметов: there are. || Зат көп болса: there are.", "to_be"),
      ],
      talk: [
        talk("What's the landscape like in your region?", "It's … and … There are …", "It's flat and dry, but there are beautiful lakes in the north.", 8, undefined, [rule(/\bthere is (many|a lot of|lots of|some|high|big|beautiful) (?!grass|glass|kumys)(\w+s)\b/i, "there are $1 $2", "Много предметов: there are. || Зат көп болса: there are.", "to_be")]),
        talk("Which place in nature do you love? What is there?", "There's a … next to …", "I love a small lake near my village. There's a forest next to it.", 9, /\bthere\b|\bnext to\b|\bnear\b/, [rule(/\bnear of\b/, "near", NEXT, "prepositions")]),
        talk("Did you ever sleep in a tent? Where was it? (If not: would you like to?)", "We camped next to … / I'd like to camp …", "We camped next to a river last summer. The water was freezing!", 7, /\b(camp|camped|camping|tent|slept)\b/, [rule(/\bnext (the|a|my|our) /, "next to $1 ", NEXT, "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-02-02",
    "Сегодня вы научитесь говорить, что делали в определённый момент: What were you doing at seven? || Бүгін белгілі бір сәтте не істеп жатқаныңызды айтуды үйренесіз: What were you doing at seven?",
    [
      "Тимур! Я трижды звонила тебе в семь! Что ты делал? || Тимур! Саған сағат жетіде үш рет қоңырау шалдым! Не істеп жатырдың?",
      "В семь мы поднимались к озеру. Связи не было. || Сағат жетіде көлге көтеріліп бара жатырмыз. Байланыс болмады.",
      "Вы спали в палатке? || Шатырда ұйықтап жаттыңдар ма?",
      "Нет, я не спал, было слишком холодно! Мы сидели у костра. || Жоқ, ұйықтаған жоқпын, тым суық болды! От басында отырдық.",
      "А Эрик? || Ал Эрик ше?",
      "Эрик весь вечер рассказывал истории! || Эрик кешкісін бойы әңгіме айтты!",
    ],
    [
      "At seven o'clock I was having breakfast. :: В семь часов я завтракал(а). || Сағат жетіде таңғы ас ішіп отырдым.",
      "They were climbing all morning. :: Они всё утро поднимались в гору. || Олар таңертең бойы тауға шықты.",
      "I wasn't sleeping. :: Я не спал(а). || Мен ұйықтап жатқан жоқпын.",
      "What were you doing at nine last night? :: Что вы делали вчера в девять вечера? || Кеше кешкі тоғызда не істеп жаттыңыз?",
      "Were you working at that time? :: Вы в это время работали? || Сол уақытта жұмыс істеп жаттыңыз ба?",
      "Yes, I was. / No, I wasn't. :: Да. / Нет. || Иә. / Жоқ.",
    ],
    {
      understand: [
        q("Why didn't Timur answer the phone?", "There was no signal :: «There was no signal.»", "He was sleeping :: «No, I wasn't sleeping.»", "He was angry with Dana :: Связи не было. || Байланыс болмады."),
        q("What were they doing at seven?", "Climbing to the lake :: «At seven o'clock we were climbing to the lake.»", "Having breakfast :: Они шли к озеру. || Олар көлге бара жатқан.", "Swimming :: Они шли к озеру. || Олар көлге бара жатқан."),
        q("What was Erik doing all evening?", "Telling stories :: «Erik was telling stories all evening!»", "Cooking :: Он рассказывал истории. || Ол әңгіме айтты.", "Looking for a signal :: Он рассказывал истории. || Ол әңгіме айтты."),
      ],
      choose: [
        gap("Вчера в восемь: ужин ещё шёл. || Кеше сағат сегізде: кешкі ас жүріп жатты.", "At eight we ___ dinner.", `were having :: ${W.wasIng}`, "was having :: С we — were. || we сөзімен — were.", "are having :: Это было вчера: were. || Бұл кеше болды: were."),
        gap("Позвонили ночью. Вы не спали. || Түнде қоңырау шалды. Сіз ұйықтамадыңыз.", "It's OK. I ___.", "wasn't sleeping :: wasn't + -ing. || wasn't сөзінен кейін -ing.", "didn't sleeping :: С -ing нужно wasn't, а не didn't. || -ing-пен wasn't керек, didn't емес.", "wasn't sleep :: После wasn't глагол с -ing. || wasn't сөзінен кейін -ing."),
        gap("Детектив спрашивает о моменте. || Детектив нақты сәт туралы сұрайды.", "What ___ at ten o'clock?", `were you doing :: ${W.wasIng}`, `you were doing :: ${W.ask}`, `did you doing :: ${W.wasIng}`),
        gap("«Were you working?» — ответьте «нет». || «Were you working?» — «жоқ» деп жауап беріңіз.", "No, I ___.", "wasn't :: Ответ на Were you…? — No, I wasn't. || Were you…? сұрағына жауап: No, I wasn't.", "didn't :: didn't отвечает на Did you…? || didn't — Did you…? сұрағына жауап.", "weren't :: С I — wasn't. || I сөзімен — wasn't."),
      ],
      build: [
        build("Расскажите, что делали все в девять вечера. || Кешкі тоғызда бәрі не істеп жатқанын айтыңыз.", "At nine|the children|were|sleeping|and|I|was|reading.", "children were, I was. || children сөзімен were, I сөзімен was.", { also: ["At nine I was reading and the children were sleeping", "At nine I was sleeping and the children were reading", "At nine the children were reading and I was sleeping"] }),
        build("Спросите соседа о вечере вторника. || Көршіңізден сейсенбі кеші туралы сұраңыз.", "What|were|you|doing|on|Tuesday|evening?", W.ask, { extra: ["did"] }),
        build("Весь день шёл дождь. || Күні бойы жаңбыр жауды.", "It|was|raining|all|day|yesterday.", W.wasIng, { also: ["Yesterday it was raining all day"] }),
      ],
      fix: [
        fix("They was climbing all morning.", ["They were climbing all morning."], /\bthey was\b/, "They — was или were? || They — was па, were ме?", "we, you, they — were. || we, you, they сөздерімен — were.", "to_be"),
        fix("At seven I was have breakfast.", ["At seven I was having breakfast.", "I was having breakfast at seven."], /\bwas have\b/, "Измените have. || have сөзін өзгертіңіз.", W.wasIng, "verb_form"),
        fix("I didn't sleeping.", ["I wasn't sleeping.", "I was not sleeping."], /\bdid not sleeping\b/, "С -ing нужно другое слово, не didn't. || -ing-пен басқа сөз керек, didn't емес.", "wasn't / weren't + -ing. || wasn't / weren't сөзінен кейін -ing.", "negation"),
      ],
      talk: [
        talk("What were you doing at nine last night?", "At nine I was …ing…", "At nine I was watching a film with my family.", 6, /\bwas \w+ing\b/, [rule(/\bI was (watch|sleep|work|cook|read|have|play|drive|clean|study|eat|talk|do)\b/, "I was {$1:ing}", W.wasIng, "verb_form")]),
        talk("What was everybody at home doing yesterday morning?", "My … was …ing and my … was …ing", "My mum was cooking and my brothers were playing football.", 8, /\b(was|were) \w+ing\b/, [rule(/(?:^|[.,!?] |\band )(?:my |the |all )?(brothers|sisters|parents|children|kids|friends) was\b/i, "$1 were", "Много людей: were. || Адам көп болса: were.", "to_be")]),
        talk("Your friend called three times, but you didn't answer. Explain.", "Sorry, I was …ing…", "Sorry, I was driving and my phone was in my bag.", 7, /\bwas\b/, [rule(/\bI didn't (\w+ing)\b/, "I wasn't $1", "wasn't + -ing. || wasn't сөзінен кейін -ing.", "negation")]),
      ],
    },
  ),
  lesson(
    "PI-02-03",
    "Сегодня вы научитесь рассказывать историю: что происходило и что вдруг случилось. || Бүгін оқиға айтуды үйренесіз: не болып жатқанын және кенет не болғанын.",
    [
      "Ну как Алтай? || Алтай қалай екен?",
      "Мокро! На второй день мы шли по долине, когда начался дождь. || Су-су! Екінші күні алқаппен келе жатқанда жаңбыр басталды.",
      "О нет! А что вы делали, когда началась буря? || Ойбай! Дауыл басталғанда не істеп жаттыңдар?",
      "Переходили реку! Пока мы её переходили, я уронил шапку. || Өзеннен өтіп бара жатқанбыз! Өтіп бара жатқанда бөркімді түсіріп алдым.",
      "И что потом? || Содан кейін ше?",
      "Вдруг появилась лошадь, а на ней фермер! Он нам помог. Когда дождь закончился, мы пили чай у него дома. || Кенет ат шыға келді, үстінде фермер! Ол бізге көмектесті. Жаңбыр тоқтағанда, оның үйінде шай іштік.",
    ],
    [
      "We were walking when it started to rain. :: Мы шли, когда начался дождь. || Келе жатқанда жаңбыр басталды.",
      "While we were climbing, Erik told a story. :: Пока мы поднимались, Эрик рассказал историю. || Тауға шығып бара жатқанда, Эрик әңгіме айтты.",
      "When the sun came out, we took photos. :: Когда вышло солнце, мы сделали фото. || Күн шыққанда, суретке түстік.",
      "What were you doing when it happened? :: Что вы делали, когда это случилось? || Бұл болғанда не істеп жаттыңыз?",
      "Suddenly, a horse appeared. :: Вдруг появилась лошадь. || Кенет ат шыға келді.",
    ],
    {
      understand: [
        q("Where were they when it started to rain?", "In a valley :: «We were walking along the valley when it started to rain.»", "At the farmer's house :: Это было потом, за чаем. || Бұл кейін, шай үстінде болды.", "In a tent :: Они шли по долине. || Олар алқаппен жүріп келе жатты."),
        q("What did Timur drop in the river?", "His hat :: «I dropped my hat.»", "His phone :: Он уронил шапку. || Ол бөркін түсіріп алды.", "His camera :: Он уронил шапку. || Ол бөркін түсіріп алды."),
        q("Who helped them?", "A farmer on a horse :: «A horse appeared — with a farmer on it! He helped us.»", "Erik's friend :: Это был фермер. || Бұл фермер еді.", "Nobody :: Фермер помог. || Фермер көмектесті."),
      ],
      choose: [
        gap("Долгий фон для события. || Оқиғаға дейінгі ұзақ көрініс.", "I ___ home when I saw a fox.", `was walking :: ${BACK}`, "walked :: Так получится два события по очереди. || Бұлай кезекпен болған екі оқиға болып шығады.", `was walk :: ${W.wasIng}`),
        gap("Короткое событие. || Қысқа оқиға.", "We were eating when the lights ___ out.", `went :: ${BACK}`, `were going :: ${BACK}`, "go :: История в прошлом: went. || Оқиға өткенде болды: went."),
        gap("Два действия по очереди. || Кезекпен болған екі іс.", "When the bus stopped, we ___.", "got off :: Сначала одно, потом другое: past simple. || Алдымен бірі, кейін екіншісі: past simple.", "were getting off :: Автобус остановился, и потом вы вышли: got off. || Автобус тоқтады, содан кейін түстіңіздер: got off.", "get off :: История в прошлом: got off. || Оқиға өткенде болды: got off."),
        gap("Неожиданный поворот. || Күтпеген оқиға.", "___, a dog ran into the room.", "Suddenly :: suddenly — вдруг. || suddenly — кенет.", "Usually :: usually — обычно. || usually — әдетте.", "While :: После while нужно ещё одно действие. || while сөзінен кейін тағы бір іс керек."),
      ],
      build: [
        build("Начните историю о телефоне. || Телефон туралы оқиғаны бастаңыз.", "I|was|cooking|when|my phone|rang.", BACK, { also: ["When my phone rang I was cooking"], extra: ["cooked"] }),
        build("Пока вы спали, брат съел торт. || Сіз ұйықтап жатқанда, ағаңыз тортты жеп қойды.", "While|I|was|sleeping,|my brother|ate|the cake.", "while + долгое действие. || while + ұзақ іс.", { also: ["My brother ate the cake while I was sleeping"] }),
        build("Спросите, что он делал, когда погас свет. || Жарық сөнгенде не істеп жатқанын сұраңыз.", "What|were|you|doing|when|the lights|went out?", W.ask),
      ],
      fix: [
        fix("I was walking home when I was seeing a fox.", ["I was walking home when I saw a fox."], /\bwas seeing\b/, "Увидеть — короткое событие. || Көру — қысқа оқиға.", BACK, "tenses"),
        fix("When it started to rain, we walked along the river, so we got wet.", ["When it started to rain, we were walking along the river, so we got wet."], /\bwe walked\b/, "Вы уже шли, когда начался дождь. || Жаңбыр басталғанда сіздер келе жатқансыздар.", BACK, "tenses"),
        fix("While we climbing, Erik told a story.", ["While we were climbing, Erik told a story."], /\bwe climbing\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.wasIng, "to_be"),
      ],
      talk: [
        talk("Something surprised you on the street. What were you doing when it happened?", "I was …ing when …", "I was walking to work when I saw a man with a big snake.", 9, /\bwas \w+ing\b/, [rule(/\bI was (walk|drive|sit|wait|go|run|cook|sleep|work|watch|read)\b/, "I was {$1:ing}", W.wasIng, "verb_form")]),
        talk("What happened suddenly?", "Suddenly, …", "Suddenly, the snake moved and everybody ran away.", 5, /\bsuddenly\b/),
        talk("What did other people do while it was happening?", "While …, …", "While the man was laughing, a girl took a photo.", 7, /\bwhile\b/, [rule(/\bwhile (I|he|she) (\w+ing)\b/i, "while $1 was $2", W.wasIng, "to_be"), rule(/\bwhile (we|they|you) (\w+ing)\b/i, "while $1 were $2", W.wasIng, "to_be")]),
      ],
    },
  ),
  lesson(
    "PI-02-04",
    "Сегодня вы научитесь описывать путь: вверх по холму, через реку, вдоль долины. || Бүгін жолды сипаттауды үйренесіз: төбеге өрлеп, өзеннен өтіп, алқапты бойлап.",
    [
      "Как вы добрались до озера? || Көлге қалай жеттіңдер?",
      "Сначала шли вверх по холму, потом вдоль долины. || Алдымен төбеге өрледік, содан кейін алқапты бойлап жүрдік.",
      "А река? || Ал өзен ше?",
      "Мы переправились через реку на лошадях. Потом через лес. || Өзеннен атпен өттік. Содан кейін орман арқылы.",
      "Это было опасно? || Қауіпті болды ма?",
      "Только возле скалы. Я всегда говорю: «Не подходите близко к краю!» Но озеро — очень спокойное место. || Тек жартастың маңында. Мен әрқашан: «Шетіне тым жақындамаңдар!» деймін. Ал көл — өте тыныш жер.",
    ],
    [
      "We walked up the hill. :: Мы поднялись на холм. || Төбеге көтерілдік.",
      "How did you get to the lake? :: Как вы добрались до озера? || Көлге қалай жеттіңіз?",
      "We went across the river on horses. :: Мы переправились через реку на лошадях. || Өзеннен атпен өттік.",
      "Don't go too close to the edge. :: Не подходите слишком близко к краю. || Шетіне тым жақындамаңыз.",
      "It was a peaceful place. :: Это было спокойное место. || Ол тыныш жер еді.",
    ],
    {
      understand: [
        q("How did they go across the river?", "On horses :: «We went across the river on horses.»", "By boat :: Они ехали на лошадях. || Олар атпен өтті.", "They swam :: Они ехали на лошадях. || Олар атпен өтті."),
        q("Where was it dangerous?", "Near the cliff :: «Only near the cliff.»", "In the forest :: Опасно было только у скалы. || Тек жартастың маңы қауіпті болды.", "At the lake :: Озеро — спокойное место. || Көл — тыныш жер."),
        q("What does Erik always tell people?", "Don't go near the edge :: «Don't go too close to the edge!»", "Don't take photos :: Он говорит о крае скалы. || Ол жартастың шеті туралы айтады.", "Don't swim :: Он говорит о крае скалы. || Ол жартастың шеті туралы айтады."),
      ],
      choose: [
        gap("Вы были внизу, а теперь на вершине. || Төменде едіңіз, енді төбедесіз.", "We walked ___ the hill.", "up :: up — вверх. || up — жоғары.", "down :: down — вниз. || down — төмен.", "across :: across — на другую сторону. || across — екінші жаққа."),
        gap("С одного берега на другой. || Бір жағадан екінші жағаға.", "We swam ___ the river.", "across :: across — на другую сторону. || across — екінші жаққа.", "along :: along — вдоль берега. || along — жағаны бойлап.", "up :: up — вверх, против течения. || up — жоғары, ағысқа қарсы."),
        gap("Спросите дорогу до музея. || Музейге баратын жолды сұраңыз.", "How did you ___ the museum?", "get to :: get to + место. || get to + орын.", "get :: Не хватает to. || to жетіспейді.", "go :: Не хватает to: go to. || to жетіспейді: go to."),
        gap("Какой это подъём? || Бұл қандай жол?", "It's a ___ road in winter.", "dangerous :: danger → dangerous: какая? || danger — қауіп, dangerous — қауіпті.", "danger :: danger — опасность, а дорога dangerous. || danger — қауіп, ал жол dangerous.", "dangerously :: Нужно прилагательное: dangerous. || Сын есім керек: dangerous."),
      ],
      build: [
        build("Опишите дорогу до деревни. || Ауылға баратын жолды сипаттаңыз.", "We|drove|through|a forest|and|along|the river.", "through — сквозь, along — вдоль. || through — арқылы, along — бойлап.", { also: ["We drove along the river and through a forest"] }),
        build("Предупредите ребёнка у воды. || Су жанындағы баланы ескертіңіз.", "Don't|go|too|close|to|the|water!", "close to — близко к. || close to — жақын.", { extra: ["of"] }),
        build("Спросите, как они добрались домой. || Үйге қалай жеткендерін сұраңыз.", "How|did|you|get|home|last night?", "get home — без to. || get home — to-сыз.", { also: ["Last night how did you get home"] }),
      ],
      fix: [
        fix("How did you get the lake?", ["How did you get to the lake?"], /\bget the\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "get to + место, но get home. || get to + орын, бірақ get home.", "prepositions"),
        fix("Don't go too close the edge.", ["Don't go too close to the edge."], /\bclose the\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "close to. || close сөзімен to.", "prepositions"),
        fix("It was a peace place.", ["It was a peaceful place."], /\bpeace place\b/, "Какое место? Добавьте окончание. || Қандай жер? Жалғау қосыңыз.", "peace → peaceful, beauty → beautiful. || peace — тыныштық, peaceful — тыныш.", "vocabulary"),
      ],
      talk: [
        talk("How do you get to your favourite place in nature?", "First you go …, then …", "First you drive along the river, then you walk up a small hill.", 9, /\b(up|down|along|across|through)\b/, [rule(/\bget the (lake|river|mountain|mountains|park|sea|village|forest|top|place)\b/, "get to the $1", "get to + место. || get to + орын.", "prepositions")]),
        talk("What is that place like? Is it dangerous?", "It's a peaceful / beautiful / dangerous place …", "It's a really peaceful place, and you can hear only birds.", 7, /\b(peaceful|beautiful|dangerous|quiet|safe|place)\b/, [rule(/\b(danger|peace|beauty) (place|river|lake|road|path)\b/, "… $2", "Нужно прилагательное: dangerous, peaceful, beautiful. || Сын есім керек: dangerous, peaceful, beautiful.", "vocabulary")]),
        talk("Give me one piece of advice for a walk in the mountains.", "Don't … / Always …", "Don't go too close to the edge and always take water.", 7, undefined, [rule(/\bclose (the|a) (edge|river|water|cliff|fire|animals)\b/, "close to $1 $2", "close to. || close сөзімен to.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-02-05",
    "Сегодня вы научитесь описывать фото и предлагать планы: Why don't we…? How about…? || Бүгін суретті сипаттауды және жоспар ұсынуды үйренесіз: Why don't we…? How about…?",
    [
      "Это твоё фото с Алтая? || Бұл сенің Алтайдағы суретің бе?",
      "Да. На этом фото мы стоим у озера. На заднем плане ледник. || Иә. Бұл суретте көлдің жанында тұрмыз. Артқы жағында мұздық.",
      "Как красиво! Почему бы нам всем не поехать туда летом? || Қандай әдемі! Жазда бәріміз сонда барсақ қайтеді?",
      "Отличная идея, но я в Манчестере до июня. || Керемет идея, бірақ мен маусымға дейін Манчестердемін.",
      "Тогда как насчёт июля? || Онда шілдеде барсақ ше?",
      "Идеально. И почему бы не попросить Эрика быть нашим гидом? || Тамаша. Эриктен гид болуын сұрасақ қайтеді?",
    ],
    [
      "In this photo, we're standing next to a lake. :: На этом фото мы стоим у озера. || Бұл суретте көлдің жанында тұрмыз.",
      "In the background, there's a mountain. :: На заднем плане гора. || Артқы жағында тау бар.",
      "Why don't we go camping? :: Почему бы нам не пойти в поход? || Шатырмен табиғатқа шықсақ қайтеді?",
      "How about going in June? :: Как насчёт июня? || Маусымда барсақ ше?",
      "That's a great idea, but it's too cold in May. :: Отличная идея, но в мае слишком холодно. || Керемет идея, бірақ мамырда тым суық.",
    ],
    {
      understand: [
        q("What can you see behind the people in the photo?", "A glacier :: «In the background, there's a glacier.»", "A town :: На заднем плане ледник. || Артқы жағында мұздық.", "A forest :: На заднем плане ледник. || Артқы жағында мұздық."),
        q("Why can't Dana go before June?", "She's in Manchester :: «I'm in Manchester until June.»", "She doesn't like mountains :: Идея ей нравится. || Идея оған ұнайды.", "She has no money :: Она не говорит о деньгах. || Ол ақша туралы айтпайды."),
        q("When do they want to go?", "In July :: «How about going in July, then?» — «Perfect.»", "In May :: Они выбрали июль. || Олар шілдені таңдады.", "In winter :: Они выбрали июль. || Олар шілдені таңдады."),
      ],
      choose: [
        gap("Опишите, что на фото. || Суретте не бар екенін сипаттаңыз.", "___ this photo, my son is swimming.", "In :: in this photo. || photo сөзімен in.", "On :: По-английски in the photo. || Ағылшынша in the photo.", "At :: По-английски in the photo. || Ағылшынша in the photo."),
        gap("Предложите заказать пиццу. || Пицца алдыруды ұсыныңыз.", "Why ___ order a pizza?", `don't we :: ${WHY}`, `we don't :: ${WHY}`, `not we :: ${WHY}`),
        gap("Предложите прогулку. || Серуенді ұсыныңыз.", "How about ___ for a walk?", `going :: ${HOWAB}`, `go :: ${HOWAB}`, `to go :: ${HOWAB}`),
        gap("Идея хорошая, но не получится. || Идея жақсы, бірақ болмайды.", "That's a great idea, ___ I'm working on Sunday.", "but :: Сначала похвалите, потом but и причина. || Алдымен мақтаңыз, кейін but және себебі.", "so :: so — поэтому. || so — сондықтан.", "because :: because — потому что. || because — себебі."),
      ],
      build: [
        build("Опишите фото своей семьи. || Отбасыңыздың суретін сипаттаңыз.", "In|this|photo,|we're|having|a picnic.", "На фото: am / is / are + -ing. || Суретте: am / is / are + -ing.", { also: ["We're having a picnic in this photo"], extra: ["on"] }),
        build("Предложите позвать Анну. || Аннаны шақыруды ұсыныңыз.", "Why|don't|we|invite|Anna|too?", WHY),
        build("Предложите встретиться в шесть. || Алтыда кездесуді ұсыныңыз.", "How|about|meeting|at|six|o'clock?", HOWAB),
      ],
      fix: [
        fix("Why we don't go camping?", ["Why don't we go camping?"], /\bwhy we\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", WHY, "word_order"),
        fix("How about go to the park?", ["How about going to the park?"], /\babout go\b/, "Измените глагол. || Етістікті өзгертіңіз.", HOWAB, "verb_form"),
        fix("On this photo, we stand next to a lake.", ["In this photo, we're standing next to a lake.", "In this photo, we are standing next to a lake."], /\bon this photo\b|\bwe stand\b/, "Две ошибки: первое слово и глагол. || Екі қате: бірінші сөз және етістік.", "in this photo; на фото — am / is / are + -ing. || in this photo; суретте — am / is / are + -ing.", "present_continuous"),
      ],
      talk: [
        talk("Think of a photo you like. What's happening in it?", "In this photo, … is / are …ing…", "In this photo, my friends are dancing at a wedding.", 7, /\b(is|are|am) (\w+ )?\w+ing\b/, [rule(/\bon (this|the|my) (photo|picture)\b/i, "in $1 $2", "in this photo. || photo сөзімен in.", "prepositions")]),
        talk("We have a free Saturday. What do you suggest?", "Why don't we …? / How about …ing?", "Why don't we go to the lake? How about taking some food?", 6, /\bwhy do not we\b|\bhow about\b|\blet's\b/, [
          rule(/\bwhy we don't\b/i, "why don't we", WHY, "word_order"),
          rule(/\bhow about (go|take|play|watch|have|visit|cook|eat|meet|make|swim)\b/i, "how about {$1:ing}", HOWAB, "verb_form"),
        ]),
        talk("I say: “Why don't we swim in the lake in December?” Answer politely.", "That's a great idea, but …", "That's a great idea, but it's too cold in December. How about the pool?", 8, /\bidea\b|\bbut\b/),
      ],
    },
  ),
  lesson(
    "PI-02-06",
    "Сегодня вы расскажете историю о прогулке в тумане — со всем, чему научились в этой теме. || Бүгін тұмандағы серуен туралы әңгіме айтасыз — осы тақырыпта үйренгеннің бәрімен.",
    [
      "В прошлом году у меня был странный день в горах. || Былтыр тауда оғаш бір күн болды.",
      "Правда? Что случилось? || Шынымен бе? Не болды?",
      "Мы шли по долине, когда опустился туман. Тропы не было видно. || Алқаппен келе жатқанда тұман түсті. Соқпақ көрінбеді.",
      "Страшно, наверное! || Қорқынышты екен!",
      "Одна туристка сказала: «Почему бы не вернуться?» А я сказал: «Почему бы не подождать здесь?» Пока я смотрел карту, группа заварила чай. || Бір турист: «Қайтсақ қайтеді?» деді. Ал мен: «Осы жерде күтсек қайтеді?» дедім. Картаға қарап отырғанымда, топ шай қайнатты.",
      "А потом? || Содан кейін ше?",
      "Через час туман ушёл. Мы медленно спустились по крутой тропе. В итоге к ужину были в лагере! || Бір сағаттан кейін тұман сейілді. Тік соқпақпен баяу түстік. Соңында кешкі асқа лагерьде болдық!",
    ],
    [
      "We were walking along the valley when the fog came down. :: Мы шли по долине, когда опустился туман. || Алқаппен келе жатқанда тұман түсті.",
      "While Erik was looking at the map, we made tea. :: Пока Эрик смотрел карту, мы заварили чай. || Эрик картаға қарап отырғанда, біз шай қайнаттық.",
      "We couldn't see the path. :: Мы не видели тропу. || Соқпақты көре алмадық.",
      "Why don't we wait here? :: Почему бы не подождать здесь? || Осы жерде күтсек қайтеді?",
      "We walked down the steep path slowly. :: Мы медленно спустились по крутой тропе. || Тік соқпақпен баяу түстік.",
    ],
    {
      understand: [
        q("What was the problem?", "Fog :: «The fog came down. We couldn't see the path.»", "Rain :: Это был туман. || Бұл тұман еді.", "A bear :: Это был туман. || Бұл тұман еді."),
        q("What did Erik want to do?", "Wait :: «Why don't we wait here?»", "Go back :: Так предложил турист. || Мұны турист ұсынды.", "Go faster :: Он предложил подождать. || Ол күтуді ұсынды."),
        q("Where were they at dinner time?", "At the camp :: «We were at the camp for dinner!»", "In the fog :: Туман ушёл через час. || Тұман бір сағаттан кейін сейілді.", "In hospital :: Всё закончилось хорошо. || Бәрі жақсы аяқталды."),
      ],
      choose: [
        gap("Было темно, и ничего не видно. || Қараңғы болды, ештеңе көрінбеді.", "We ___ see anything.", "couldn't :: В прошлом: couldn't. || Өткен шақта: couldn't.", "can't :: can't — сейчас, а история в прошлом. || can't — қазір, ал оқиға өткенде.", "didn't can :: can в прошлом — could. || can сөзінің өткен шағы — could."),
        gap("С вершины к лагерю. || Шыңнан лагерьге қарай.", "We walked ___ the mountain to the camp.", "down :: down — вниз. || down — төмен.", "up :: up — вверх. || up — жоғары.", "across :: across — через. || across — көлденең өту."),
        gap("Долгое действие в прошлом. || Өткендегі ұзақ іс.", "While she ___ dinner, we put up the tent.", `was cooking :: ${W.wasIng}`, `was cook :: ${W.wasIng}`, "is cooking :: История в прошлом: was. || Оқиға өткенде: was."),
        gap("Как вы шли по льду? || Мұзбен қалай жүрдіңіз?", "We walked very ___.", "slowly :: Как шли? — slowly. || Қалай жүрдік? — slowly.", "slow :: Как? — с -ly: slowly. || Қалай? — -ly-мен: slowly.", "slower :: Здесь нет сравнения. || Мұнда салыстыру жоқ."),
      ],
      build: [
        build("Начните историю о снеге. || Қар туралы оқиғаны бастаңыз.", "We|were|driving|home|when|it|started|to snow.", W.wasIng, { also: ["When it started to snow we were driving home"] }),
        build("Предложите вернуться. || Қайтуды ұсыныңыз.", "Why|don't|we|go|back|now?", WHY, { extra: ["going"] }),
        build("Вы не нашли ключ. || Кілтті таба алмадыңыз.", "I|couldn't|find|my key|in|the dark.", "couldn't + глагол. || couldn't + етістік.", { also: ["In the dark I couldn't find my key"] }),
      ],
      fix: [
        fix("We couldn't saw the path.", ["We couldn't see the path."], /\bsaw\b/, "После couldn't глагол в начальной форме. || couldn't сөзінен кейін етістік бастапқы түрде.", "couldn't + see. || couldn't сөзінен кейін see.", "verb_form"),
        fix("While Erik was look at the map, we made tea.", ["While Erik was looking at the map, we made tea."], /\bwas look\b/, "Измените look. || look сөзін өзгертіңіз.", W.wasIng, "verb_form"),
        fix("We walked slow down the path.", ["We walked slowly down the path.", "We walked down the path slowly."], /\bwalked slow down\b/, "Как шли? Добавьте две буквы. || Қалай жүрдіңіздер? Екі әріп қосыңыз.", "Как? — slowly, quickly, carefully. || Қалай? — slowly, quickly, carefully.", "vocabulary"),
      ],
      talk: [
        talk("Did you ever get lost or have a strange day? What were you doing?", "We were …ing when …", "We were driving to my uncle's village when the car stopped.", 9, /\b(was|were) \w+ing\b/, [rule(/\b(we|they) were (walk|drive|go|look|swim|ride|sit|wait|play)\b/i, "$1 were {$2:ing}", W.wasIng, "verb_form")]),
        talk("What couldn't you see, find or do?", "I / We couldn't …", "We couldn't call anyone because there was no signal.", 7, /\bcould not\b/, [rule(/\bcouldn't (saw|found|went|did|called|slept|opened)\b/, "couldn't …", "После couldn't глагол в начальной форме. || couldn't сөзінен кейін етістік бастапқы түрде.", "verb_form")]),
        talk("How did the story end?", "In the end, …", "In the end, a farmer helped us and we got there late.", 8, /\bin the end\b|\bfinally\b/),
      ],
    },
  ),
  lesson(
    "PI-R1-01",
    "Сегодня вы гость подкаста: повторите разминку и темы 1–2 в живом интервью. || Бүгін сіз подкаст қонағысыз: бастапқы сабақтар мен 1–2 тақырыпты сұхбатта қайталайсыз.",
    [
      "Добро пожаловать в наш подкаст о путешествиях! Сегодня у нас в гостях Сэм. Сэм, чем ты сейчас занимаешься? || Саяхат туралы подкастымызға қош келдіңіздер! Бүгінгі қонағымыз — Сэм. Сэм, қазір немен айналысып жүрсің?",
      "Обычно я работаю в офисе, но сейчас из дома: у меня гостят родители! || Әдетте кеңседе жұмыс істеймін, бірақ қазір үйден жұмыс істеп жүрмін: ата-анам қонаққа келді!",
      "Куда вы с ними ездили? || Олармен қайда бардыңдар?",
      "Мы ездили в Бурабай. Поездка была потрясающая, и мама была в полном восторге. || Бурабайға бардық. Сапар керемет болды, анам қатты қуанды.",
      "Что ты почувствовал, когда впервые приехал в Казахстан? || Қазақстанға алғаш келгенде не сезіндің?",
      "Немного волновался! Я совсем не знал казахского. || Сәл қобалжыдым! Қазақша мүлдем білмейтінмін.",
      "Есть забавная история? || Қызық оқиға бар ма?",
      "Однажды я шёл по Астане, когда пошёл снег — в мае! || Бірде Астанада келе жатқанымда қар жауды — мамырда!",
      "Почему бы нам не записать вторую часть на следующей неделе? || Екінші бөлімін келесі аптада жазсақ қайтеді?",
      "Отличная идея! || Керемет идея!",
    ],
    [
      "I usually work from nine to six, but these days I'm working from home. :: Обычно я работаю с девяти до шести, но сейчас — из дома. || Әдетте тоғыздан алтыға дейін жұмыс істеймін, бірақ қазір үйден жұмыс істеп жүрмін.",
      "I really want to visit the Altai. :: Я очень хочу побывать на Алтае. || Алтайға барғым келеді.",
      "How did you feel when you got there? :: Что вы почувствовали, когда добрались туда? || Онда жеткенде не сезіндіңіз?",
      "It was an amazing trip and I was really excited. :: Поездка была потрясающая, и я был(а) в восторге. || Сапар керемет болды, мен қатты қуандым.",
      "I was driving to work when I saw a fox. :: Я ехал(а) на работу, когда увидел(а) лису. || Жұмысқа бара жатқанда түлкі көрдім.",
      "Why don't we meet again next week? :: Почему бы нам не встретиться снова на следующей неделе? || Келесі аптада тағы кездессек қайтеді?",
    ],
    {
      understand: [
        q("Why is Sam working from home?", "His parents are staying with him :: «I'm working from home — my parents are here!»", "The office is closed :: К Сэму приехали родители. || Сэмге ата-анасы келді.", "Sam is ill :: К Сэму приехали родители. || Сэмге ата-анасы келді."),
        q("How did Sam feel when Sam first came to Kazakhstan?", "A bit nervous :: «A bit nervous! I didn't know any Kazakh.»", "Bored :: Сэм немного волновался. || Сэм сәл қобалжыды.", "Angry :: Сэм немного волновался. || Сэм сәл қобалжыды."),
        q("What was strange about the snow?", "It was in May :: «It started to snow — in May!»", "It was yellow :: Странно, что в мае. || Мамырда жауғаны таңқаларлық.", "It was very warm :: Странно, что в мае. || Мамырда жауғаны таңқаларлық."),
      ],
      choose: [
        gap("Временно, пока ремонт. || Уақытша, жөндеу бітпейінше.", "These days we ___ at my mum's.", `'re living :: ${W.now}`, "live :: Так говорят о постоянном доме. || Тұрақты үй туралы солай айтады.", `living :: ${W.needBe}`),
        gap("Какой был концерт? || Концерт қандай болды?", "The concert was ___!", `amazing :: ${W.ing}`, "amazed :: amazed — человек, а концерт amazing. || amazed — адам туралы, ал концерт amazing.", "amaze :: Нужно прилагательное amazing. || amazing сын есімі керек."),
        gap("Спросите о чувствах. || Сезімі туралы сұраңыз.", "How ___ when you saw the sea?", `did you feel :: ${W.ask}`, `you felt :: ${W.ask}`, `did you felt :: ${W.did}`),
        gap("Вы шли, и вдруг снег. || Келе жатқанда кенет қар жауды.", "I was walking home when it ___ to snow.", "started :: Короткое событие: past simple. || Қысқа оқиға: past simple.", "was starting :: Короткое событие: started. || Қысқа оқиға: started.", "starts :: История в прошлом. || Оқиға өткенде болды."),
      ],
      build: [
        build("Предложите записать видео. || Видео жазуды ұсыныңыз.", "Why|don't|we|make|a|short|video?", WHY),
        build("Расскажите о поездке в Туркестан. || Түркістанға сапар туралы айтыңыз.", "It|was|a tiring|trip,|but|I|was|excited.", "Поездка tiring, а я excited. || Сапар tiring, ал мен excited.", { extra: ["exciting"] }),
        build("Скажите, чего вы очень хотите. || Не қатты қалайтыныңызды айтыңыз.", "I|really|want|to|visit|the|Altai.", "want to + глагол. || want to + етістік."),
      ],
      fix: [
        fix("I'm really wanting to visit the Altai.", ["I really want to visit the Altai."], /\bwanting\b/, "Уберите -ing. || -ing-ті алып тастаңыз.", W.state, "present_continuous"),
        fix("It was an amazed trip.", ["It was an amazing trip."], /\bamazed\b/, "Поездка не чувствует. || Сапар сезбейді.", W.ing, "vocabulary"),
        fix("Why we don't meet next week?", ["Why don't we meet next week?"], /\bwhy we\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", WHY, "word_order"),
      ],
      talk: [
        talk("Welcome to the podcast! What are you doing these days?", "I usually …, but these days I'm …ing…", "I usually work in an office, but these days I'm looking after my little daughter.", 9, /\bthese days\b|\busually\b|\bam \w+ing\b/, [rule(/\bI (learning|working|studying|looking|living|doing)\b/, "I'm $1", W.needBe, "to_be")]),
        talk("Tell us about a trip. How was it, and how did you feel?", "It was … and I was …", "We went to Charyn last summer. It was amazing and I was really excited.", 10, /\bwas\b/, [rule(/\bI was (very |really |so )?(exciting|boring|tiring|interesting)\b/, "I was $1…", W.ed, "vocabulary")]),
        talk("Any funny story from the trip?", "I was …ing when …", "I was eating an apple when a horse took it from my hand!", 9, /\b(was|were) \w+ing\b/, [rule(/\bI was (walk|drive|sit|eat|wait|sleep|take|look|swim)\b/, "I was {$1:ing}", W.wasIng, "verb_form")]),
      ],
    },
  ),
];
