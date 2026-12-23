import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const MUCH = "Не считают по штукам — much. Считают — many. || Даналап санамаса — much. Санаса — many.";
const A_THE = "Впервые — a. Второй раз о том же — the. || Алғаш рет — a. Сол зат туралы екінші рет — the.";
const OF = "a cup of tea, two kilos of meat: нужно of. || a cup of tea, two kilos of meat: of керек.";
const food = [
  rule(/\b(breads|meats|milks|rices|butters|cheeses|(?:some|many|two|three) waters)\b/, "…", W.noCount, "nouns"),
  rule(/\ba (bread|meat|rice|milk|butter|water|salt|sugar|cheese|kumys|fruit)\b(?! (?:shop|bottle|cake|roll|dish|melon|pie|soup|salad|market|sandwich))/, "some $1", W.noCount, "articles"),
  rule(/\ba (apple|egg|orange|onion|omelette)\b/, "an $1", W.an, "articles"),
  rule(/\bthere (?:are|'re) (some|a lot of) (bread|meat|rice|milk|butter|water|salt|sugar|cheese|kumys|tea|coffee)\b/, "there is $1 $2", W.noCount, "to_be"),
  rule(/\bthere(?: is|'s) (some|a lot of|two|three) (eggs|apples|potatoes|onions|tomatoes|baursaks|vegetables|oranges|cakes)\b/, "there are $1 $2", W.isAre, "to_be"),
];
const order = [
  rule(/^(?:please,? )?give me (.+)$/, "Can I have $1", "Вежливо: Can I have…, please? || Сыпайы: Can I have…, please? деңіз.", "vocabulary"),
  rule(/\b(cup|bowl|plate|glass|bottle|piece) (tea|coffee|soup|manty|plov|water|juice|milk|cake|meat|bread|kumys|salad)\b/, "$1 of $2", OF, "prepositions"),
];

/** Elementary, topic 8 «Food». */
export const EL_08 = [
  lesson(
    "EL-08-01",
    "Сегодня вы научитесь говорить, что стоит на столе: some bread, some baursaks — и что вам нравится. || Бүгін дастарқанда не бар екенін және сізге не ұнайтынын айтуды үйренесіз: some bread, some baursaks.",
    [
      "Проходи, Сэм! Садись, пожалуйста. || Кір, Сэм! Отыр, өтінемін.",
      "Ого! Тут баурсаки… а это что? || О! Мұнда бауырсақ бар… ал мынау не?",
      "Это казы. А вот кумыс — попробуй! || Бұл — қазы. Мынау қымыз — ішіп көр!",
      "М-м, казы мне нравится. А это? || М-м, қазы маған ұнайды. Ал мынау ше?",
      "Это курт. Он очень солёный! || Бұл — құрт. Ол өте тұзды!",
      "Ой… Казы мне нравится, а курт — нет. || Ой… Қазы ұнайды, ал құрт ұнамайды.",
    ],
    [
      "There are some baursaks on the table. :: На столе баурсаки. || Үстелде бауырсақ бар.",
      "There is some kumys. :: Есть кумыс. || Қымыз бар.",
      "I would like some bread and an apple. :: Мне, пожалуйста, хлеба и яблоко. || Маған нан мен бір алма берсеңіз.",
      "There is a lot of meat in beshbarmak. :: В бешбармаке много мяса. || Бешбармақта ет көп.",
      "I like kazy, but I do not like kurt. :: Я люблю казы, но не люблю курт. || Қазыны жақсы көремін, бірақ құртты ұнатпаймын.",
    ],
    {
      understand: [
        q("Where is Sam?", "at Saule's home :: «Come in, Sam! Sit down, please.»", "in a restaurant :: Сауле встречает его дома. || Сәуле оны үйінде қарсы алады.", "in a shop :: Он в гостях. || Ол қонақта."),
        q("What does Sam like?", "kazy :: «I like kazy, but I do not like kurt.»", "kurt :: Курт ему не понравился. || Құрт оған ұнамады."),
        q("What is kurt like?", "salty :: «That is kurt. It is very salty!»", "sweet :: salty — солёный. || salty — тұзды.", "hot :: salty — солёный. || salty — тұзды."),
      ],
      choose: [
        gap("На столе хлеб. || Үстелде нан бар.", "There is ___ bread.", "some :: Хлеб не считают: some. || Нанды санамайды: some.", "a :: С bread нет a. || bread сөзімен a айтылмайды.", "two :: Хлеб по штукам не считают. || Нанды даналап санамайды."),
        gap("На тарелке баурсаки. || Тәрелкеде бауырсақтар.", "There ___ some baursaks.", "are :: Их несколько: are. || Олар бірнешеу: are.", "is :: is — один или то, что не считают. || is — біреу не саналмайтын нәрсе.", "have :: «Есть где-то» — there are. || «Бір жерде бар» — there are."),
        gap("Опишите бешбармак. || Бешбармақты сипаттаңыз.", "There is ___ meat in it.", "a lot of :: Много мяса: a lot of. || Ет көп: a lot of.", "many :: many — о том, что считают. || many — саналатын зат туралы.", "a lot :: Не хватает of. || of жетіспейді."),
        gap("Вкусы. || Талғам.", "I like tea, ___ I do not like coffee.", "but :: but — но. || but — бірақ.", "so :: so — поэтому. || so — сондықтан.", "because :: because — потому что. || because — себебі."),
      ],
      build: [
        build("Скажите о молоке в холодильнике. || Тоңазытқыштағы сүт туралы айтыңыз.", "There|is|some|milk|in the fridge.", W.noCount, { extra: ["are"] }),
        build("Скажите о яблоках. || Алмалар туралы айтыңыз.", "There|are|some|apples|on the table.", W.isAre, { extra: ["is"] }),
        build("Скажите о своих вкусах. || Талғамыңыз туралы айтыңыз.", "I|like|kazy,|but|I|do not|like kurt.", "Сначала «да», потом but и «нет». || Алдымен «иә», содан кейін but және «жоқ»."),
      ],
      fix: [
        fix("There is a bread on the table.", ["There is some bread on the table.", "There is bread on the table."], /\ba bread\b/, "bread не считают. || bread саналмайды.", W.noCount, "articles"),
        fix("There are some milk in the fridge.", ["There is some milk in the fridge."], /\bare some milk\b/, "milk — это is или are? || milk сөзімен is пе, are ме?", "milk, bread, meat — всегда is. || milk, bread, meat — әрқашан is.", "to_be"),
        fix("I would like a apple.", ["I would like an apple.", "I'd like an apple."], /\ba apple\b/, "apple начинается с гласного звука. || apple дауысты дыбыстан басталады.", W.an, "articles"),
      ],
      talk: [
        talk("What is there on your table or in your fridge?", "There is some … There are some …", "There is some milk in my fridge. There are some eggs.", 8, /\bthere (is|are)\b/, food),
        talk("What food do you like? What do you not like?", "I like …, but I do not like …", "I like plov, but I do not like fish.", 7, /\blike\b/, [E.not, E.very, E.noAm]),
        talk("What is there in beshbarmak or in your favourite dish?", "There is a lot of … There are some …", "There is a lot of meat in beshbarmak. There are some onions.", 8, /\bthere (is|are)\b/, [...food, rule(/\bmany (meat|rice|milk|butter|salt|sugar|cheese)\b/, "a lot of $1", MUCH, "quantity")]),
      ],
    },
  ),
  lesson(
    "EL-08-02",
    "Сегодня вы научитесь спрашивать, какие продукты есть, и составлять список покупок: Is there any milk? We need some rice. || Бүгін қандай азық бар екенін сұрауды және сатып алатын заттар тізімін жасауды үйренесіз: Is there any milk? We need some rice.",
    [
      "Сэм, молоко есть? || Сэм, сүт бар ма?",
      "Нет, молока нет. И хлеба нет. || Жоқ, сүт жоқ. Нан да жоқ.",
      "А яйца? || Жұмыртқа ше?",
      "Да, есть. Три. || Иә, бар. Үшеу.",
      "Ладно. Нам нужны молоко, хлеб и мясо. Пойдём в магазин! || Жарайды. Бізге сүт, нан және ет керек. Дүкенге барайық!",
    ],
    [
      "Is there any milk? :: Молоко есть? || Сүт бар ма?",
      "Are there any eggs? :: Яйца есть? || Жұмыртқа бар ма?",
      "There is not any bread. :: Хлеба нет. || Нан жоқ.",
      "There are not any potatoes. :: Картошки нет. || Картоп жоқ.",
      "We need some rice and some onions. :: Нам нужны рис и лук. || Бізге күріш пен пияз керек.",
    ],
    {
      understand: [
        q("What have they got?", "three eggs :: «Yes, there are some eggs. Three.»", "milk and bread :: «there is not any milk… there is not any bread»", "some meat :: Мясо нужно купить. || Ет сатып алу керек."),
        q("What do they need?", "milk, bread and meat :: «We need some milk, some bread and some meat.»", "only eggs :: Яйца уже есть. || Жұмыртқа бар."),
        q("What are they going to do?", "go shopping :: «Let's go shopping!»", "cook eggs :: Тимур зовёт в магазин. || Тимур дүкенге шақырады.", "go to a cafe :: Тимур зовёт в магазин. || Тимур дүкенге шақырады."),
      ],
      choose: [
        gap("Вы заглядываете в холодильник. || Тоңазытқышқа қарайсыз.", "Is there ___ milk?", "any :: Вопрос — any. || Сұрақ — any.", "a :: Молоко не считают. || Сүтті санамайды.", "many :: Молоко не считают. || Сүтті санамайды."),
        gap("Спросите о яйцах. || Жұмыртқа туралы сұраңыз.", "___ any eggs?", "Are there :: Яиц несколько: Are there. || Жұмыртқа бірнешеу: Are there.", "Is there :: Is there — о том, что не считают. || Is there — саналмайтын нәрсе туралы.", "There are :: Это не вопрос. || Бұл сұрақ емес."),
        gap("Хлеб закончился. || Нан таусылды.", "There is not ___ bread.", "any :: После not — any. || not сөзінен кейін — any.", "no :: Два «нет» подряд: одно лишнее. || Қатар екі «жоқ»: біреуі артық.", "some :: some — когда есть. || some — бар кезде."),
        gap("Список покупок. || Сатып алу тізімі.", "We need ___ rice.", "some :: Утверждение — some. || Болымды сөйлем — some.", "any :: any — вопрос и not. || any — сұрақ пен not.", "a :: Рис не считают. || Күрішті санамайды."),
      ],
      build: [
        build("Спросите о хлебе. || Нан туралы сұраңыз.", "Is|there|any|bread?", W.any, { extra: ["are"] }),
        build("Скажите, что картошки нет. || Картоп жоқ деңіз.", "There|are|not|any|potatoes.", W.any, { extra: ["some"] }),
        build("Скажите, что нужно купить. || Не алу керегін айтыңыз.", "We|need|some|meat|and|some onions.", W.some, { extra: ["are"] }),
      ],
      fix: [
        fix("There is milk in the fridge?", ["Is there any milk in the fridge?", "Is there milk in the fridge?"], /^there is\b/, "Поменяйте местами два первых слова. || Алғашқы екі сөздің орнын ауыстырыңыз.", W.beAsk, "questions"),
        fix("There is no any bread.", ["There is not any bread.", "There is no bread."], /\bno any\b/, "Здесь два «нет». || Мұнда екі «жоқ» бар.", "Или not any, или no. || Не not any, не no.", "negation"),
        fix("We are need some rice.", ["We need some rice."], /\bare need\b/, "Одно слово лишнее. || Бір сөз артық.", W.noBe, "present_simple"),
      ],
      talk: [
        talk("What do you need from the shop today?", "I need some … and some …", "I need some milk, some bread and some apples.", 6, /\bneed\b/, [...food, rule(/\b(I am|I'm|we are|we're) need\b/, "…", W.noBe, "present_simple"), rule(/\b(?:I|we) need any\b/, "I need some", W.some, "quantity")]),
        talk("What is there not in your kitchen now?", "There is not any … There are not any …", "There is not any milk. There are not any eggs.", 6, /\bnot any\b|\bno \w+/, [rule(/\bno any\b/, "not any", "Одно «нет»: not any. || Бір ғана «жоқ»: not any.", "negation"), rule(/\bnot some\b/, "not any", W.any, "quantity"), ...food]),
        talk("I am at the shop and you are at home. What do I ask you about the kitchen? Write two questions.", "Is there any …? Are there any …?", "Is there any butter? Are there any onions?", 6, /\b(is|are) there\b/, [rule(/\bis there any (eggs|apples|potatoes|onions|tomatoes|vegetables|oranges|baursaks)\b/, "are there any $1", W.isAre, "to_be"), rule(/\bare there any (milk|bread|meat|rice|butter|salt|sugar|cheese|tea|coffee|water)\b/, "is there any $1", W.noCount, "to_be")]),
      ],
    },
  ),
  lesson(
    "EL-08-03",
    "Сегодня вы научитесь спрашивать о количестве и объяснять простой рецепт: How much meat? How many onions? || Бүгін мөлшерін сұрауды және қарапайым рецепт түсіндіруді үйренесіз: How much meat? How many onions?",
    [
      "Сколько мяса нам нужно? || Бізге қанша ет керек?",
      "Два килограмма. Конина или баранина. || Екі келі. Жылқы еті немесе қой еті.",
      "А лука сколько? || Пияз қанша керек?",
      "Немного, три штуки. || Көп емес, үшеу.",
      "А соли? || Тұз ше?",
      "Чуть-чуть! Сначала вари мясо два часа. Потом сделай тесто для бешбармака. || Аз ғана! Алдымен етті екі сағат қайнат. Содан кейін қамырын жаса.",
      "Два часа?! Ладно… || Екі сағат па?! Жарайды…",
    ],
    [
      "How much meat do we need? :: Сколько мяса нам нужно? || Бізге қанша ет керек?",
      "How many onions do we need? :: Сколько луковиц нам нужно? || Бізге неше пияз керек?",
      "We need two kilos of meat. :: Нам нужно два килограмма мяса. || Бізге екі келі ет керек.",
      "Not much salt. Not many onions. :: Немного соли. Немного лука. || Тұз көп емес. Пияз көп емес.",
      "First, cook the meat for two hours. :: Сначала варите мясо два часа. || Алдымен етті екі сағат қайнатыңыз.",
    ],
    {
      understand: [
        q("How much meat do they need?", "two kilos :: «Two kilos of meat.»", "three kilos :: Три — это лук. || Үшеу — пияз.", "not much :: «Not much» — о соли. || «Not much» — тұз туралы."),
        q("How many onions do they need?", "three :: «Not many — three.»", "two :: Два — это килограммы мяса и часы. || Екі — еттің келісі мен сағат."),
        q("What does Sam do first?", "cook the meat :: «First, cook the meat for two hours.»", "make the noodles :: Это потом: Then. || Бұл кейін: Then."),
      ],
      choose: [
        gap("Спросите о яблоках. || Алма туралы сұраңыз.", "How ___ apples do we need?", "many :: Яблоки считают: many. || Алманы санайды: many.", "much :: much — о том, что не считают. || much — саналмайтын нәрсе туралы.", "any :: How + many или much. || How + many немесе much."),
        gap("Спросите о воде. || Су туралы сұраңыз.", "How ___ water do you drink?", "much :: Воду не считают: much. || Суды санамайды: much.", "many :: many — о том, что считают. || many — саналатын зат туралы.", "a lot :: How + many или much. || How + many немесе much."),
        gap("Покупаете мясо. || Ет сатып аласыз.", "Two kilos ___ lamb, please.", "of :: kilos of + продукт. || kilos of + азық.", "— :: Не хватает of. || of жетіспейді.", "with :: with — вместе с. || with — бірге."),
        gap("How much salt? — Совсем немного. || How much salt? — Аз ғана.", "Not ___.", "much :: Соль не считают: not much. || Тұзды санамайды: not much.", "many :: many — о том, что считают. || many — саналатын зат туралы.", "some :: Готовый ответ: Not much. || Дайын жауап: Not much."),
      ],
      build: [
        build("Спросите о рисе. || Күріш туралы сұраңыз.", "How|much|rice|do|we|need?", MUCH, { extra: ["many"] }),
        build("Спросите о помидорах. || Қызанақ туралы сұраңыз.", "How|many|tomatoes|do|you|need?", MUCH, { extra: ["much"] }),
        build("Объясните первый шаг рецепта. || Рецепттің бірінші қадамын түсіндіріңіз.", "First,|cook|the meat|for|two hours.", "First + глагол. Сколько времени — for. || First + етістік. Қанша уақыт — for.", { extra: ["ago"] }),
      ],
      fix: [
        fix("How many meat do we need?", ["How much meat do we need?"], /\bmany meat\b/, "Мясо не считают. || Етті санамайды.", MUCH, "quantity"),
        fix("How much onions do we need?", ["How many onions do we need?"], /\bmuch onions\b/, "Луковицы считают. || Пиязды санайды.", MUCH, "quantity"),
        fix("We need two kilos meat.", ["We need two kilos of meat."], /\bkilos meat\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", OF, "prepositions"),
      ],
      talk: [
        talk("You want to make plov for six people. What do you need?", "I need … kilos of … and … onions", "I need two kilos of rice, some meat and three onions.", 8, /\bneed\b/, [...food, rule(/\bkilos? (meat|rice|potatoes|onions|carrots|lamb|chicken|flour|sugar)\b/, "kilos of $1", OF, "prepositions"), rule(/\b(two|three|four|five) kilo\b/, "$1 kilos", W.plural, "nouns")]),
        talk("How do you make your favourite dish? Tell me two steps.", "First, … Then …", "First, cook the rice. Then cut the vegetables.", 7, /\b(first|then|after that)\b/, food),
        talk("I want to make beshbarmak. What do I ask you? Write two questions.", "How much …? How many …?", "How much meat do I need? How many onions?", 7, /\bhow (much|many)\b/, [rule(/\bhow many (meat|rice|milk|butter|salt|sugar|cheese|water|flour|oil)\b/, "how much $1", MUCH, "quantity"), rule(/\bhow much (onions|apples|potatoes|eggs|tomatoes|carrots|people|guests)\b/, "how many $1", MUCH, "quantity"), rule(/\bhow (much|many) (\w+) (?:you|I|we) need\b/, "how $1 $2 do … need", W.doAsk, "questions")]),
      ],
    },
  ),
  lesson(
    "EL-08-04",
    "Сегодня вы разберётесь, когда a, когда the, а когда артикль не нужен: I bought a melon. The melon was sweet. || Бүгін a қашан, the қашан, ал артикль қашан керек емес екенін білесіз: I bought a melon. The melon was sweet.",
    [
      "Вчера мы с Мадиной ходили на Зелёный базар. || Кеше Мадинамен Көк базарға бардық.",
      "Дана купила дыню и яблочный пирог. || Дана қауын мен алма бәлішін сатып алды.",
      "Дыня была очень сладкая! || Қауын өте тәтті болды!",
      "А пирог? Ну… нормальный. || Ал бәліш ше? Жаман емес…",
      "Я люблю дыни. На этом базаре дыни очень хорошие. || Мен қауынды жақсы көремін. Бұл базардың қауындары өте жақсы.",
    ],
    [
      "I bought a melon. The melon was sweet. :: Я купил(а) дыню. Дыня была сладкая. || Қауын сатып алдым. Қауын тәтті болды.",
      "I would like an egg and a banana. :: Мне, пожалуйста, яйцо и банан. || Маған бір жұмыртқа мен банан берсеңіз.",
      "I went to the Green Bazaar. :: Я ходил(а) на Зелёный базар. || Мен Көк базарға бардым.",
      "I like apples. :: Я люблю яблоки. (вообще) || Мен алманы жақсы көремін. (жалпы)",
      "How much is the melon? — It is two thousand tenge. :: Сколько стоит эта дыня? — Две тысячи тенге. || Мына қауын қанша тұрады? — Екі мың теңге.",
    ],
    {
      understand: [
        q("Where did Dana and Madina go?", "to the Green Bazaar :: «Yesterday I went to the Green Bazaar with Madina.»", "to a cafe :: Они были на базаре. || Олар базарда болды.", "to the mountains :: Они были на базаре. || Олар базарда болды."),
        q("What was sweet?", "the melon :: «The melon was very sweet!»", "the coffee :: О кофе не говорят. || Кофе туралы айтылмайды."),
        q("What does Madina think about the cake?", "It was OK :: «And the cake? It was… OK.»", "It was amazing :: Она сказала без восторга: OK. || Ол жай ғана OK деді.", "It was very sweet :: Сладкой была дыня. || Тәттісі — қауын."),
      ],
      choose: [
        gap("Говорите о покупке впервые. || Сатып алған зат туралы алғаш айтасыз.", "Yesterday I bought ___ bag.", "a :: Впервые, одна сумка: a. || Алғаш рет, бір сөмке: a.", "the :: the — когда уже понятно какая. || the — қайсысы екені белгілі болғанда.", "— :: Перед одним предметом нужен артикль. || Бір заттың алдында артикль керек."),
        gap("I bought a cake. — Теперь о том же торте. || I bought a cake. — Енді сол торт туралы.", "___ cake was very good.", "The :: Уже понятно какой: the. || Қайсысы екені белгілі: the.", "A :: Это тот же торт: the. || Бұл сол торт: the.", "— :: Нужен the. || the керек."),
        gap("Вы вообще любите яблоки. || Жалпы алманы жақсы көресіз.", "I like ___.", "apples :: Вообще — без артикля и с -s. || Жалпы — артикльсіз, -s-пен.", "the apples :: the — какие-то конкретные. || the — нақты алмалар.", "apple :: Вообще — apples. || Жалпы — apples."),
        gap("Попросите одно яблоко. || Бір алма сұраңыз.", "Can I have ___ apple, please?", "an :: Перед гласным звуком — an. || Дауысты дыбыстың алдында — an.", "a :: apple — с гласного: an. || apple — дауыстыдан: an.", "some :: some — несколько: some apples. || some — бірнеше: some apples."),
      ],
      build: [
        build("Скажите о своей покупке. || Сатып алғаныңызды айтыңыз.", "I|bought|a|melon|yesterday.", A_THE, { extra: ["an"], also: ["yesterday I bought a melon"] }),
        build("Скажите, какая она была. || Оның қандай болғанын айтыңыз.", "The|melon|was|very|sweet.", A_THE, { extra: ["a"] }),
        build("Спросите цену торта на витрине. || Сөредегі торттың бағасын сұраңыз.", "How much|is|the|cake?", W.the, { extra: ["does"] }),
      ],
      fix: [
        fix("I bought melon. It was sweet.", ["I bought a melon. It was sweet."], /\bbought melon\b/, "Одна дыня, впервые. || Бір қауын, алғаш рет.", W.a, "articles"),
        fix("I bought a cake. A cake was very good.", ["I bought a cake. The cake was very good.", "I bought a cake. It was very good."], /\ba cake was\b/, "Во втором предложении торт тот же самый. || Екінші сөйлемде сол торт.", A_THE, "articles"),
        fix("I like the apples. All apples!", ["I like apples. All apples!", "I like apples."], /\bthe apples\b/, "Вы говорите обо всех яблоках вообще. || Жалпы барлық алма туралы айтасыз.", W.noArt, "articles"),
      ],
      talk: [
        talk("What did you buy last week? What was it like?", "I bought a … The … was …", "I bought a bag. The bag was very expensive.", 8, /\bbought\b/, [...food, rule(/\bbuyed\b/, "bought", W.irregular, "past_simple"), rule(/\bbought (melon|bag|cake|book|phone|dress|jacket|shirt|cup|lamp|car|banana)\b/, "bought a $1", W.a, "articles"), rule(/\bbought (apple|umbrella|egg|orange)\b/, "bought an $1", W.an, "articles")]),
        talk("What fruit do you like?", "I like …s", "I like apples and bananas.", 4, /\blike\b/, [E.very, E.noAm, rule(/\blike (apple|banana|melon|orange|pear)\b/, "like $1s", "Вообще — во множественном: apples. || Жалпы айтқанда — көпше түр: apples.", "nouns")]),
        talk("You are at the bazaar and you see a good melon. What do you say?", "How much is the …?", "Hello! How much is the melon?", 5, /\bhow much\b/, [rule(/\bhow much (?:costs?|it costs?)\b/, "how much is", "How much is…? — сколько стоит? || How much is…? — қанша тұрады?", "questions"), rule(/\bhow much is (melon|cake|bag|watermelon|fish|kurt|cheese)\b/, "how much is the $1", W.the, "articles")]),
      ],
    },
  ),
  lesson(
    "EL-08-05",
    "Сегодня вы научитесь заказывать в кафе и просить счёт: Can I have a bowl of soup, please? || Бүгін кафеде тапсырыс беруді және есепшот сұрауды үйренесіз: Can I have a bowl of soup, please?",
    [
      "Готовы заказать? || Тапсырыс беруге дайынсыз ба?",
      "Можно мне тарелку супа и салат? В супе есть мясо? || Маған бір тәрелке сорпа мен салат берсеңіз. Сорпада ет бар ма?",
      "Нет. || Жоқ.",
      "А мне порцию мантов и чашку чая с молоком. || Ал маған бір тәрелке мәнті мен сүт қосқан шай.",
      "Что-нибудь ещё? || Тағы бірдеңе аласыз ба?",
      "Нет, спасибо. Это всё. || Жоқ, рахмет. Осымен болды.",
      "…Можно счёт, пожалуйста? || …Есепшотты әкеліп бересіз бе?",
    ],
    [
      "Can I have a bowl of soup, please? :: Можно мне тарелку супа? || Маған бір тәрелке сорпа берсеңіз.",
      "I would like a cup of tea with milk. :: Мне чашку чая с молоком. || Маған сүт қосқан бір кесе шай берсеңіз.",
      "Is there any meat in it? :: Там есть мясо? || Ішінде ет бар ма?",
      "Anything else? — No, thank you. That is all. :: Что-нибудь ещё? — Нет, спасибо. Это всё. || Тағы бірдеңе аласыз ба? — Жоқ, рахмет. Осымен болды.",
      "Can we have the bill, please? :: Можно счёт, пожалуйста? || Есепшотты бересіз бе?",
    ],
    {
      understand: [
        q("Is there any meat in the soup?", "No, there is not :: «No, there is not.»", "Yes, there is :: Официант ответил: No, there is not. || Даяшы No, there is not деді."),
        q("What does Sam drink?", "tea with milk :: «a cup of tea with milk»", "coffee :: Он заказал чай. || Ол шай алды.", "water :: Он заказал чай. || Ол шай алды."),
        q("What does Madina ask for at the end?", "the bill :: «Can we have the bill, please?»", "a cake :: bill — счёт. || bill — есепшот.", "the menu :: bill — счёт. || bill — есепшот."),
      ],
      choose: [
        gap("Закажите суп. || Сорпаға тапсырыс беріңіз.", "___ a bowl of soup, please?", "Can I have :: Вежливый заказ. || Сыпайы тапсырыс.", "Give me :: Звучит грубо. || Дөрекі естіледі.", "Can I having :: После Can I — have. || Can I сөздерінен кейін — have."),
        gap("Чай, пожалуйста. || Шай, өтінемін.", "I would like a cup ___ tea.", "of :: a cup of tea. || a cup of tea деп айтылады.", "with :: with — «с чем»: tea with milk. || with — «немен»: tea with milk.", "— :: Не хватает of. || of жетіспейді."),
        gap("Anything else? — Больше ничего. || Anything else? — Басқа ештеңе керек емес.", "No, thank you. That is ___.", "all :: That is all — это всё. || That is all — осымен болды.", "every :: every — каждый. || every — әр.", "finish :: Готовая фраза: That is all. || Дайын тіркес: That is all."),
        gap("Вы поели и уходите. || Тамақтанып болып, кетіп барасыз.", "Can we have ___, please?", "the bill :: Счёт понятно какой — наш: the. || Қай есепшот екені белгілі: the.", "a bill :: Это именно ваш счёт: the. || Бұл — дәл сіздің есепшот: the.", "the ticket :: ticket — билет, а не счёт. || ticket — билет, есепшот емес."),
      ],
      build: [
        build("Закажите салат. || Салатқа тапсырыс беріңіз.", "Can|I|have|a salad,|please?", "Can I have + что. || Can I have + не.", { extra: ["give"] }),
        build("Закажите чай с молоком. || Сүт қосқан шайға тапсырыс беріңіз.", "I|would like|a cup|of|tea|with milk.", OF, { extra: ["to"] }),
        build("Спросите о мясе в салате. || Салаттағы ет туралы сұраңыз.", "Is|there|any|meat|in the salad?", W.any, { extra: ["are"] }),
      ],
      fix: [
        fix("Give me soup.", ["Can I have soup, please?", "Can I have some soup, please?", "Can I have a bowl of soup, please?", "I would like some soup, please.", "I would like a bowl of soup, please.", "Can I have the soup, please?"], /\bgive me\b/, "Начните с Can I have… || Can I have… деп бастаңыз.", "Заказ: Can I have…, please? || Тапсырыс: Can I have…, please?", "vocabulary", "Скажите вежливо. || Сыпайы айтыңыз."),
        fix("I would like a cup tea.", ["I would like a cup of tea.", "I'd like a cup of tea."], /\bcup tea\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", OF, "prepositions"),
        fix("No, thank you. It is everything.", ["No, thank you. That is all.", "That is all."], /\beverything\b/, "Для «это всё» есть готовая фраза. || «Осымен болды» дегенге дайын тіркес бар.", "Это всё — That is all. || Осымен болды — That is all.", "vocabulary"),
      ],
      talk: [
        talk("Good evening! Are you ready to order?", "Can I have …, please? I would like …", "Can I have a bowl of soup and a salad, please?", 6, /\bcan i have\b|\b(would|had) like\b/, [...order, ...food]),
        talk("Of course. Anything to drink?", "I would like a cup of … / a glass of …", "I would like a cup of tea with lemon, please.", 5, /\bof\b|\bplease\b|\blike\b/, [...order, E.wouldTo]),
        talk("Anything else?", "No, thank you. That is all. Can I have the bill, please?", "No, thank you. That is all. Can I have the bill, please?", 5, /\b(all|bill|please|thank)\b/, [rule(/\ba bill\b/, "the bill", W.the, "articles"), rule(/\b(?:it is|it's|that is|that's) everything\b/, "that is all", "Это всё — That is all. || Осымен болды — That is all.", "vocabulary"), ...order]),
      ],
    },
  ),
  lesson(
    "EL-08-06",
    "Сегодня повторяем: вы принимаете гостей — угощаете, предлагаете чай и хвалите повара. || Бүгін қайталаймыз: қонақ күтесіз — дәм ұсынасыз, шай құясыз және аспазды мақтайсыз.",
    [
      "Дана, Мадина, Тимур! В субботу ужин у меня дома! || Дана, Мадина, Тимур! Сенбіде менің үйімде кешкі ас!",
      "А баурсаки будут? || Бауырсақ бар ма?",
      "Да! Я сам их приготовил. А вот кумыса нет. || Иә! Өзім пісірдім. Ал қымыз жоқ.",
      "Сколько гостей? || Неше қонақ бар?",
      "Четверо. Я купил большую курицу и торт. Торт очень сладкий! || Төртеу. Үлкен тауық пен торт сатып алдым. Торт өте тәтті!",
      "Можно мне чашку чая? || Маған бір кесе шай берсең.",
      "Конечно! Хочешь баурсаков? || Әрине! Бауырсақ жейсің бе?",
      "Да, пожалуйста. М-м, вкуснота! || Иә, рахмет. М-м, өте дәмді!",
    ],
    [
      "Are there any baursaks? :: Баурсаки есть? || Бауырсақ бар ма?",
      "How many guests are there? :: Сколько гостей? || Неше қонақ бар?",
      "I bought a cake. The cake is very sweet. :: Я купил(а) торт. Торт очень сладкий. || Торт сатып алдым. Торт өте тәтті.",
      "Would you like some tea? — Yes, please. :: Хотите чаю? — Да, пожалуйста. || Шай ішесіз бе? — Иә, рахмет.",
      "It is delicious! Thank you! :: Очень вкусно! Спасибо! || Өте дәмді! Рахмет!",
    ],
    {
      understand: [
        q("Who made the baursaks?", "Sam :: «Yes! I made them.»", "Madina :: Мадина их хвалит. || Мадина оларды мақтайды.", "Saule :: Сэм приготовил сам. || Сэм өзі пісірді."),
        q("What is there not at the dinner?", "kumys :: «But there is not any kumys.»", "tea :: Мадина пьёт чай. || Мадина шай ішеді.", "a cake :: Торт есть, и он сладкий. || Торт бар, ол тәтті."),
        q("What does Madina say about the baursaks?", "They are very good :: «Mm — it is delicious!»", "They are too sweet :: Сладкий — торт. || Тәттісі — торт."),
      ],
      choose: [
        gap("Предложите гостю чай. || Қонаққа шай ұсыныңыз.", "Would you like ___ tea?", "some :: Предлагаем — some. || Ұсынғанда — some.", "a :: Чай не считают. || Шайды санамайды.", "many :: Чай не считают. || Шайды санамайды."),
        gap("Спросите о гостях. || Қонақтар туралы сұраңыз.", "How ___ guests are there?", "many :: Гостей считают. || Қонақтарды санайды.", "much :: much — о том, что не считают. || much — саналмайтын нәрсе туралы.", "old :: How old — о возрасте. || How old — жас туралы."),
        gap("Вам очень вкусно. || Тамақ өте дәмді.", "It is ___! Thank you!", "delicious :: delicious — очень вкусно. || delicious — өте дәмді.", "hungry :: hungry — голодный. || hungry — қарны аш.", "full :: full — сытый, полный. || full — тоқ, толы."),
        gap("Чай закончился. || Шай таусылды.", "There is not ___ tea!", "any :: После not — any. || not сөзінен кейін — any.", "some :: some — когда есть. || some — бар кезде.", "no :: Два «нет»: одно лишнее. || Екі «жоқ»: біреуі артық."),
      ],
      build: [
        build("Предложите баурсаки. || Бауырсақ ұсыныңыз.", "Would|you|like|some|baursaks?", "Would you like some…? || Would you like some…? деп ұсынамыз.", { extra: ["do"] }),
        build("Попросите чай в гостях. || Қонақта шай сұраңыз.", "Can|I|have|a cup|of tea,|please?", OF, { extra: ["to"] }),
        build("Спросите, сколько нужно чая. || Қанша шай керегін сұраңыз.", "How|much|tea|do|we|need?", MUCH, { extra: ["many"] }),
      ],
      fix: [
        fix("How much guests are there?", ["How many guests are there?"], /\bmuch guests\b/, "Гостей считают. || Қонақтарды санайды.", MUCH, "quantity"),
        fix("Do you like some tea now?", ["Would you like some tea now?", "Would you like some tea?"], /^do you like\b/, "Вы предлагаете чай сейчас. || Қазір шай ұсынып тұрсыз.", "Would you like — предлагаем; Do you like — нравится ли вообще. || Would you like — ұсыну; Do you like — жалпы ұнай ма.", "questions"),
        fix("I bought a cake. Cake is very sweet.", ["I bought a cake. The cake is very sweet.", "I bought a cake. It is very sweet."], /\bcake cake\b/, "Не хватает маленького слова перед вторым Cake. || Екінші Cake алдында кішкентай сөз жетіспейді.", A_THE, "articles"),
      ],
      talk: [
        talk("Friends are coming to your home. What food is there?", "There is some … There are some …", "There is some plov and salad. There are some baursaks.", 8, /\bthere (is|are)\b|\bmade\b|\bbought\b/, food),
        talk("I am your guest! Offer me something.", "Would you like some …?", "Would you like some tea and baursaks?", 6, /\bwould you like\b/, [rule(/^(?:hello[,!.]? )?do you (?:like|want) some\b/, "Would you like some", "Предлагаем: Would you like… || Ұсынғанда: Would you like…", "questions"), rule(/\bwould you like a (tea|bread|meat|plov|soup|water|coffee) ?\?/, "would you like some $1?", W.noCount, "articles")]),
        talk("Now you are my guest. Do you like the food? What would you like?", "It is delicious! Can I have …, please?", "It is delicious! Can I have a cup of tea, please?", 7, /\b(delicious|good|great)\b|\bcan i have\b/, [...order, rule(/\bit is (?:very )?tasty\b/, "it is delicious", "Очень вкусно — delicious. || Өте дәмді — delicious.", "vocabulary")]),
      ],
    },
  ),
];
