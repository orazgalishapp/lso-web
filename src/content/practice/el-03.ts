import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const PLACE = "on — на, in — в, under — под, next to — рядом. || on — үстінде, in — ішінде, under — астында, next to — жанында.";
const there = [
  rule(/\bthere(?: is|'s) (two|three|four|five|many|some (?=shops|cafes|parks|chairs|books|people|trees|lamps|tables|beds))\b/, "there are $1", W.isAre, "to_be"),
  rule(/\bthere are (a|an|one)\b(?! (?:few|lot|number|couple))/, "there is $1", W.isAre, "to_be"),
  rule(/\bin my (room|flat|house|kitchen|city|town|street) (is|are) (a|an|two|three|some)\b/, "in my $1 there $2 $3", W.there, "word_order"),
  rule(/\bthere(?: is|'s) (bed|desk|table|window|lamp|fridge|sofa|chair|wardrobe|kitchen|gym|park|shop|cafe|library|canteen|lift|balcony)\b/, "there is a $1", W.a, "articles"),
];

/** Elementary, topic 3 «Home and places». */
export const EL_03 = [
  lesson(
    "EL-03-01",
    "Сегодня вы научитесь описывать свою комнату: There is a desk. There are two beds. || Бүгін бөлмеңізді сипаттауды үйренесіз: There is a desk. There are two beds.",
    [
      "Привет, Дана! Это твоя комната? || Сәлем, Дана! Бұл сенің бөлмең бе?",
      "Да. Она маленькая. Здесь две кровати, одна — Мадины. || Иә. Ол кішкентай. Мұнда екі төсек бар, біреуі — Мадинанікі.",
      "Какое большое окно! || Терезе үлкен екен!",
      "Да, и есть маленький холодильник. А телевизора нет. || Иә, кішкентай тоңазытқыш та бар. Бірақ теледидар жоқ.",
      "А где твой стол? || Үстелің қайда?",
      "Мой стол здесь. На нём не очень аккуратно! || Үстелім мына жерде. Үсті онша жинақы емес!",
    ],
    [
      "There is a desk in my room. :: В моей комнате есть письменный стол. || Менің бөлмемде жазу үстелі бар.",
      "There are two beds. :: Там две кровати. || Онда екі төсек бар.",
      "There is not a TV. :: Телевизора нет. || Теледидар жоқ.",
      "I live in a flat. :: Я живу в квартире. || Мен пәтерде тұрамын.",
      "My room is small. It has got a big window. :: Моя комната маленькая. В ней большое окно. || Бөлмем кішкентай. Терезесі үлкен.",
    ],
    {
      understand: [
        q("How many beds are there?", "two :: «There are two beds — one is Madina's.»", "one :: Одна кровать — Мадины, вторая — Даны. || Бір төсек — Мадинанікі, екіншісі — Дананікі."),
        q("What is not in the room?", "a TV :: «But there is not a TV.»", "a fridge :: «There is a small fridge.»", "a window :: «There is a big window!»"),
        q("Whose desk is not tidy?", "Dana's :: «My desk is here. It is not very tidy!»", "Madina's :: Дана говорит о своём столе. || Дана өз үстелі туралы айтады.", "Sam's :: Сэм в гостях. || Сэм қонақта."),
      ],
      choose: [
        gap("В комнате два стула. || Бөлмеде екі орындық бар.", "There ___ two chairs.", "are :: Два — are. || Екеу — are.", "is :: is — один предмет. || is — бір зат.", "have :: «Есть где-то» — there are. || «Бір жерде бар» — there are."),
        gap("Опишите кухню. || Ас үйді сипаттаңыз.", "___ a big table in the kitchen.", "There is :: Где-то есть один предмет. || Бір жерде бір зат бар.", "It is :: «Это стол» — а нужно «там есть стол». || «Бұл — үстел», ал бізге «үстел бар» керек.", "There are :: Стол один. || Үстел біреу."),
        gap("Вы живёте не в доме. || Сіз жер үйде тұрмайсыз.", "I live in ___ flat.", "a :: Одна квартира: a flat. || Бір пәтер: a flat.", "an :: an — перед гласным. || an — дауыстының алдында.", "— :: Нужен артикль: a flat. || Артикль керек: a flat."),
        gap("Комната и балкон. || Бөлме мен балкон.", "My room ___ got a balcony.", "has :: Комната — it: has got. || Бөлме — it: has got.", "have :: have got — I, you, we, they. || have got — I, you, we, they сөздерімен.", "is :: С got — has. || got сөзімен — has."),
      ],
      build: [
        build("Скажите, что в комнате есть стол. || Бөлмеде үстел бар екенін айтыңыз.", "There|is|a desk|in|my room.", W.there, { also: ["in my room there is a desk"] }),
        build("Скажите о трёх окнах. || Үш терезе туралы айтыңыз.", "There|are|three|windows.", W.isAre, { extra: ["is"] }),
        build("Скажите, что телевизора нет. || Теледидар жоқ екенін айтыңыз.", "There|is|not|a TV.", "there is + not. || there is + not ретімен.", { extra: ["do"] }),
      ],
      fix: [
        fix("In my room is a desk.", ["There is a desk in my room.", "In my room there is a desk."], /\broom is a\b/, "Не хватает слова there. || there сөзі жетіспейді.", W.there, "word_order"),
        fix("There is two beds.", ["There are two beds."], /\bis two\b/, "Кроватей две. || Төсек екеу.", W.isAre, "to_be"),
        fix("I live in flat.", ["I live in a flat."], /\bin flat\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.a, "articles"),
      ],
      talk: [
        talk("What is there in your room? Tell me two or three things.", "There is a … There are …", "There is a bed and a desk. There are two windows.", 8, /\bthere (is|are)\b/, [...there, E.two]),
        talk("What is your room or flat like?", "My room is … It has got …", "My room is small. It has got a big window.", 7, /\bis\b/, [rule(/\bmy (room|flat|house) (small|big|nice|old|new|tidy|warm)\b/, "my $1 is $2", W.needBe, "to_be"), rule(/\bit have\b/, "it has", W.got, "present_simple"), ...there]),
        talk("What is not in your kitchen?", "There is not a …", "There is not a TV in my kitchen.", 5, /\bnot\b/, [rule(/\bthere not\b/, "there is not", W.needBe, "to_be"), rule(/\bin my kitchen (?:not|is not|no) a\b/, "in my kitchen there is not a", W.there, "word_order")]),
      ],
    },
  ),
  lesson(
    "EL-03-02",
    "Сегодня вы научитесь спрашивать, что есть в здании или районе: Is there a gym? Are there any shops? || Бүгін ғимаратта не ауданда не бар екенін сұрауды үйренесіз: Is there a gym? Are there any shops?",
    [
      "В вашем общежитии есть спортзал? || Жатақханаңызда спортзал бар ма?",
      "Нет. Но рядом с университетом есть бассейн. || Жоқ. Бірақ университеттің жанында бассейн бар.",
      "А кафе есть? || Кафелер бар ма?",
      "Да, несколько. И столовая есть. || Иә, бірнешеуі бар. Асхана да бар.",
      "А кухня есть? || Ас үй бар ма?",
      "Да, кухня на каждом этаже. || Иә, әр қабатта ас үй бар.",
    ],
    [
      "Is there a gym? :: Здесь есть спортзал? || Мұнда спортзал бар ма?",
      "Yes, there is. / No, there is not. :: Да, есть. / Нет. || Иә, бар. / Жоқ.",
      "Are there any shops? :: Здесь есть магазины? || Мұнда дүкендер бар ма?",
      "There are some cafes. :: Есть несколько кафе. || Бірнеше кафе бар.",
      "There are not any parks. :: Парков нет. || Саябақтар жоқ.",
    ],
    {
      understand: [
        q("Is there a gym in the dormitory?", "No, there is not :: «No, there is not.»", "Yes, there is :: Есть бассейн, и он около университета. || Бассейн бар, ол университеттің жанында."),
        q("Where is the swimming pool?", "near the university :: «a swimming pool near the university»", "in the dormitory :: В общежитии кухни и столовая. || Жатақханада ас үйлер мен асхана бар.", "in the canteen :: Столовая — это место, где едят. || Асхана — тамақ ішетін жер."),
        q("Where are the kitchens?", "on every floor :: «There is a kitchen on every floor.»", "only on the first floor :: every floor — каждый этаж. || every floor — әр қабат."),
      ],
      choose: [
        gap("Спросите об одном банкомате. || Бір банкомат туралы сұраңыз.", "___ a cash machine here?", "Is there :: Вопрос: Is there. || Сұрақ: Is there.", "There is :: Это утверждение. || Бұл — хабарлы сөйлем.", "Are there :: Банкомат один. || Банкомат біреу."),
        gap("Спросите о магазинах. || Дүкендер туралы сұраңыз.", "Are there ___ shops?", "any :: В вопросе — any. || Сұрақта — any.", "a :: a — один предмет, а shops — несколько. || a — бір зат, ал shops — бірнешеу.", "much :: Магазины можно посчитать. || Дүкендерді санауға болады."),
        gap("В районе три-четыре кафе. || Ауданда үш-төрт кафе бар.", "There are ___ cafes.", "some :: some — несколько, в утверждении. || some — бірнеше, болымды сөйлемде.", "any :: any — для вопроса и not. || any — сұрақ пен not үшін.", "a :: Кафе несколько. || Кафе бірнешеу."),
        gap("Is there a lift? — Лифта нет. || Is there a lift? — Лифт жоқ.", "No, there ___.", "is not :: Короткий ответ: No, there is not. || Қысқа жауап: No, there is not.", "not :: Не хватает is. || is жетіспейді.", "does not :: Вопрос с Is — ответ с is. || Is сұрағына — is жауабы."),
      ],
      build: [
        build("Спросите о спортзале. || Спортзал туралы сұраңыз.", "Is|there|a|gym?", W.beAsk, { extra: ["any"] }),
        build("Спросите о кафе рядом. || Жақын маңдағы кафелер туралы сұраңыз.", "Are|there|any|cafes|near here?", W.any, { extra: ["is"] }),
        build("Скажите, что парков нет. || Саябақ жоқ екенін айтыңыз.", "There|are|not|any|parks.", W.any, { extra: ["some"] }),
      ],
      fix: [
        fix("There is a gym?", ["Is there a gym?"], /^there is\b/, "Поменяйте местами два первых слова. || Алғашқы екі сөздің орнын ауыстырыңыз.", W.beAsk, "questions"),
        fix("Is there any shops?", ["Are there any shops?"], /\bis there any shops\b/, "Магазинов несколько. || Дүкен бірнешеу.", W.isAre, "to_be"),
        fix("There are no any parks.", ["There are not any parks.", "There are no parks."], /\bno any\b/, "Здесь два «нет». || Мұнда екі «жоқ» бар.", "Или not any, или no. || Не not any, не no.", "negation"),
      ],
      talk: [
        talk("What is there near your home? Shops, cafes, a park?", "There is a … There are some …", "There is a park near my home. There are some shops too.", 9, /\bthere (is|are)\b/, there),
        talk("Is there a swimming pool near your home?", "Yes, there is. / No, there is not. There is …", "No, there is not. There is a gym near my home.", 5, /\bthere is\b/, [rule(/\bno,? there not\b/, "No, there is not", W.needBe, "to_be"), rule(/\byes,? is\b/, "Yes, there is", "Короткий ответ: Yes, there is. || Қысқа жауап: Yes, there is.", "questions"), ...there]),
        talk("I am new in your city. What do I ask about the area? Write two questions for me.", "Is there a …? Are there any …?", "Is there a library? Are there any cafes?", 6, /\b(is|are) there\b/, [rule(/\bis there any (\w+s)\b(?!ness)/, "are there any $1", W.isAre, "to_be"), rule(/(^|[.!?] )there (is|are) ([^.!?]*)\?/, "$1$2 there $3?", W.beAsk, "questions")]),
      ],
    },
  ),
  lesson(
    "EL-03-03",
    "Сегодня вы научитесь говорить, где что лежит: on, in, under, next to, behind, between. || Бүгін заттың қайда тұрғанын айтуды үйренесіз: on, in, under, next to, behind, between.",
    [
      "Дана, где мой телефон? || Дана, телефоным қайда?",
      "Не знаю. Он у тебя на столе? || Білмеймін. Үстеліңде ме?",
      "Нет. На моём столе чисто! || Жоқ. Менің үстелім тап-таза!",
      "Он под подушкой? Он всегда у тебя под подушкой. || Жастықтың астында ма? Ол әрқашан жастығыңның астында болады.",
      "Да! Вот он! А где мои ключи? || Иә! Міне! Ал кілттерім қайда?",
      "На холодильнике, рядом с моим кофе. || Тоңазытқыштың үстінде, кофемнің жанында.",
    ],
    [
      "Where is my phone? — It is on the bed. :: Где мой телефон? — Он на кровати. || Телефоным қайда? — Төсектің үстінде.",
      "Where are my keys? — They are under the pillow. :: Где мои ключи? — Под подушкой. || Кілттерім қайда? — Жастықтың астында.",
      "It is next to the lamp. :: Он рядом с лампой. || Ол шамның жанында.",
      "It is between the desk and the window. :: Он между столом и окном. || Ол үстел мен терезенің арасында.",
      "It is behind the door. :: Он за дверью. || Ол есіктің артында.",
      "It is in front of the door. :: Он перед дверью. || Ол есіктің алдында.",
    ],
    {
      understand: [
        q("Where is Madina's phone?", "under the pillow :: «Is it under your pillow?» — «Yes! Here it is!»", "on her desk :: «No, it is not. My desk is clean!»", "on the fridge :: На холодильнике ключи. || Тоңазытқыш үстінде — кілттер."),
        q("Where are the keys?", "on the fridge :: «They are on the fridge, next to my coffee.»", "in the bag :: О сумке не говорят. || Сөмке туралы айтылмайды.", "under the bed :: Ключи на холодильнике. || Кілттер тоңазытқыштың үстінде."),
        q("What is next to the keys?", "Dana's coffee :: «next to my coffee»", "Madina's phone :: Телефон под подушкой. || Телефон жастықтың астында."),
      ],
      choose: [
        gap("Книга лежит на столе. || Кітап үстелдің үстінде жатыр.", "The book is ___ the table.", "on :: on — на поверхности. || on — бетінде.", "in :: in — внутри. || in — ішінде.", "under :: under — под. || under — астында."),
        gap("Ключи в сумке. || Кілттер сөмкеде.", "The keys are ___ my bag.", "in :: in — внутри. || in — ішінде.", "on :: on — сверху. || on — үстінде.", "between :: between — между двумя вещами. || between — екі заттың арасында."),
        gap("Вы ищете очки. || Көзілдірігіңізді іздеп жүрсіз.", "Where ___ my glasses?", "are :: glasses — всегда are. || glasses сөзімен әрқашан are.", "is :: glasses оканчивается на -s: are. || glasses — көпше түр: are.", "do :: «Где находятся» — are. || «Қайда жатыр» — are."),
        gap("Машина стоит перед домом. || Көлік үйдің алдында тұр.", "The car is in front ___ the house.", "of :: Готовое сочетание: in front of. || Дайын тіркес: in front of.", "to :: next to, но in front of. || next to, бірақ in front of.", "— :: Не хватает of. || of жетіспейді."),
      ],
      build: [
        build("Скажите: телефон под подушкой. || Телефон жастықтың астында деңіз.", "My phone|is|under|the pillow.", PLACE),
        build("Скажите: лампа рядом с кроватью. || Шам төсектің жанында деңіз.", "The lamp|is|next to|the bed.", PLACE, { extra: ["of"] }),
        build("Скажите, где стол. || Үстелдің қайда екенін айтыңыз.", "The desk|is|between|the bed|and|the window.", "between … and … — между двумя вещами. || between … and … — екі заттың арасында.", { extra: ["or"], also: ["the desk is between the window and the bed", "the bed is between the desk and the window", "the bed is between the window and the desk", "the window is between the desk and the bed", "the window is between the bed and the desk"] }),
      ],
      fix: [
        fix("Where is my keys?", ["Where are my keys?"], /\bis my keys\b/, "Ключей несколько. || Кілт бірнешеу.", W.isAre, "to_be"),
        fix("It is on bed.", ["It is on the bed."], /\bon bed\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", "on the bed, in the bag: нужен the. || on the bed, in the bag: the керек.", "articles"),
        fix("The chair is near with the desk.", ["The chair is next to the desk.", "The chair is near the desk."], /\bnear with\b/, "Рядом с — это не near with. || Жанында — near with емес.", "Рядом: next to или near. || Жанында: next to не near.", "prepositions"),
      ],
      talk: [
        talk("Where is your phone now?", "It is on / in / next to the …", "It is on the table, next to my cup.", 5, /\bis (on|in|next|under|near|behind|here|between)\b/, [rule(/\b(on|under|behind|next to|near|in(?= bag| fridge| box)) (table|desk|bed|bag|chair|sofa|pillow|window|shelf|fridge|box)\b/, "$1 the $2", "Здесь нужен the. || Мұнда the керек.", "articles"), rule(/\bnear with\b/, "next to", PLACE, "prepositions"), rule(/(^|[.!?] )(my phone|it) (on|in|under|next)\b/, "$1$2 is $3", W.needBe, "to_be")]),
        talk("Where are your keys or your glasses?", "They are …", "My keys are in my bag.", 5, /\bare\b/, [rule(/\bmy (keys|glasses|headphones|shoes|books) is\b/, "my $1 are", W.isAre, "to_be"), rule(/\b(on|under|behind|next to|near|in(?= bag| fridge| box)) (table|desk|bed|bag|chair|sofa|pillow|shelf|fridge|box)\b/, "$1 the $2", "Здесь нужен the. || Мұнда the керек.", "articles")]),
        talk("Look at your room. Where is the bed, the table or the lamp?", "The … is next to / between / behind …", "The table is next to the window. The lamp is on the table.", 8, /\b(next to|between|behind|in front of|under|on|near|in)\b/, [rule(/\bin front the\b/, "in front of the", "Готовое сочетание: in front of. || Дайын тіркес: in front of.", "prepositions"), rule(/\bnext (?:of|the)\b/, "next to the", PLACE, "prepositions"), rule(/\bnear with\b/, "next to", PLACE, "prepositions")]),
      ],
    },
  ),
  lesson(
    "EL-03-04",
    "Сегодня вы научитесь спрашивать дорогу и объяснять, как пройти: Go straight on and turn left. || Бүгін жол сұрауды және қалай бару керегін түсіндіруді үйренесіз: Go straight on and turn left.",
    [
      "Извините, где библиотека? || Кешіріңіз, кітапхана қайда?",
      "Идите прямо и поверните налево. Она справа, рядом со столовой. || Тура жүріп, солға бұрылыңыз. Ол оң жақта, асхананың жанында.",
      "Спасибо! А где кабинет 205? || Рахмет! Ал 205-кабинет қайда?",
      "Сэм! Привет! Кабинет 205 на втором этаже, напротив лифта. || Сэм! Сәлем! 205-кабинет екінші қабатта, лифтінің қарсысында.",
      "А кафе есть? || Кафе бар ма?",
      "Да. В главном корпусе. Пойдём, я проголодалась! || Иә. Бас ғимаратта. Жүр, қарным ашты!",
    ],
    [
      "Excuse me, where is the library? :: Извините, где библиотека? || Кешіріңіз, кітапхана қайда?",
      "Go straight on. :: Идите прямо. || Тура жүріңіз.",
      "Turn left. / Turn right. :: Поверните налево. / Поверните направо. || Солға бұрылыңыз. / Оңға бұрылыңыз.",
      "It is on the left. :: Это слева. || Ол сол жақта.",
      "It is opposite the canteen. :: Это напротив столовой. || Ол асхананың қарсысында.",
    ],
    {
      understand: [
        q("Where is the library?", "next to the canteen :: «It is on the right, next to the canteen.»", "opposite the lift :: Напротив лифта кабинет 205. || Лифтінің қарсысында 205-кабинет.", "on the second floor :: На втором этаже кабинет 205. || Екінші қабатта 205-кабинет."),
        q("How does Sam go to the library?", "straight on, then left :: «Go straight on and turn left.»", "straight on, then right :: Справа будет сама библиотека, а повернуть нужно налево. || Кітапхананың өзі оң жақта, ал бұрылу керегі — солға."),
        q("Why does Dana say «Come on»?", "She is hungry :: «Come on, I am hungry!»", "She is late :: Она хочет есть. || Оның қарны ашты.", "She is tired :: Она хочет есть. || Оның қарны ашты."),
      ],
      choose: [
        gap("Вы останавливаете прохожего. || Көшедегі адамды тоқтатасыз.", "___, where is the station?", "Excuse me :: Чтобы обратиться — Excuse me. || Сөз бастағанда — Excuse me.", "Sorry :: Sorry — когда вы виноваты. || Sorry — кінәлі болғанда.", "Please :: please — «пожалуйста» в просьбе. || please — өтінішпен айтылады."),
        gap("Покажите поворот. || Бұрылысты көрсетіңіз.", "Turn ___ at the bank.", "left :: turn left — без to и the. || turn left — to-сыз, the-сыз.", "to left :: После turn нет to. || turn сөзінен кейін to жоқ.", "on the left :: on the left — где стоит, а не куда повернуть. || on the left — қай жақта тұрғаны, қайда бұрылу емес."),
        gap("Аптека слева. || Дәріхана сол жақта.", "It is ___ left.", "on the :: Где? — on the left. || Қайда? — on the left.", "at :: Нужно on the. || on the керек.", "to :: Где? — on the left. || Қайда? — on the left."),
        gap("Кафе через дорогу от банка. || Кафе банктің қарсысында.", "The cafe is opposite ___.", "the bank :: opposite — без to и of. || opposite — to-сыз, of-сыз.", "to the bank :: После opposite нет to. || opposite сөзінен кейін to жоқ.", "of the bank :: После opposite нет of. || opposite сөзінен кейін of жоқ."),
      ],
      build: [
        build("Спросите о библиотеке. || Кітапхана туралы сұраңыз.", "Excuse me,|where|is|the|library?", W.beAsk),
        build("Объясните дорогу. || Жолды түсіндіріңіз.", "Go|straight on|and|turn|left.", "Сначала прямо, потом поворот. || Алдымен тура, содан кейін бұрылу.", { extra: ["to"] }),
        build("Скажите, где лифт. || Лифтінің қайда екенін айтыңыз.", "It|is|on|the right.", "Где? — on the right. || Қайда? — on the right.", { extra: ["turn"] }),
      ],
      fix: [
        fix("Turn to left.", ["Turn left."], /\bto left\b/, "Одно слово лишнее. || Бір сөз артық.", "Turn left, turn right — без to. || Turn left, turn right — to-сыз.", "prepositions"),
        fix("Excuse me, where library?", ["Excuse me, where is the library?", "Where is the library?"], /\bwhere library\b/, "Не хватает двух слов. || Екі сөз жетіспейді.", "Where is + the + место. || Where is + the + орын.", "to_be"),
        fix("The gym is opposite of the canteen.", ["The gym is opposite the canteen."], /\bopposite (of|to)\b/, "Одно слово лишнее. || Бір сөз артық.", "opposite + место, без of. || opposite + орын, of-сыз.", "prepositions"),
      ],
      talk: [
        talk("You are in a new building. Ask me about a room or a place.", "Excuse me, where is the …?", "Excuse me, where is the lift?", 5, /\bwhere is\b|\bwhere are\b/, [rule(/\bwhere (?!is\b|are\b|do\b|can\b)(?:the )?(\w+)\?/, "where is the $1?", W.needBe, "to_be"), rule(/\bwhere is (library|lift|canteen|station|bank|cafe|toilet|gym|office)\b/, "where is the $1", W.the, "articles")]),
        talk("How do I go from your home to the shop?", "Go straight on. Turn left / right. It is …", "Go straight on and turn right. It is on the left.", 7, /\b(go|turn)\b/, [rule(/\bturn (?:to|on) (?:the )?(left|right)\b/, "turn $1", "turn left — без to. || turn left — to-сыз.", "prepositions"), rule(/\bit is (left|right)\b/, "it is on the $1", "Где? — on the left. || Қайда? — on the left.", "prepositions")]),
        talk("What is opposite your home? What is next to it?", "There is a … opposite my home.", "There is a school opposite my home. It is next to the park.", 7, /\b(opposite|next to)\b/, [rule(/\bopposite (?:of|to) /, "opposite ", "opposite — без of и to. || opposite — of-сыз, to-сыз.", "prepositions"), ...there]),
      ],
    },
  ),
  lesson(
    "EL-03-05",
    "Сегодня вы научитесь говорить о правилах и обязанностях: I have to get up early. She does not have to cook. || Бүгін ереже мен міндет туралы айтуды үйренесіз: I have to get up early. She does not have to cook.",
    [
      "Тебе нужно рано возвращаться домой, Дана? || Үйге ерте қайтуың керек пе, Дана?",
      "Да. Нужно быть дома к одиннадцати. Такое правило общежития! || Иә. Он бірге дейін үйде болуым керек. Жатақхананың ережесі солай!",
      "А Мадине? || Ал Мадинаға ше?",
      "Ей приходится много учиться: она учится на врача. И вставать в шесть. || Оған көп оқу керек: ол медицинаны оқиды. Әрі алтыда тұруы керек.",
      "А комнату убирать нужно? || Бөлмені жинауың керек пе?",
      "Да, по субботам. А готовить не нужно: есть столовая! || Иә, сенбіде. Ал тамақ пісіру міндетті емес: асхана бар!",
    ],
    [
      "I have to study a lot. :: Мне нужно много учиться. || Маған көп оқу керек.",
      "She has to be home by eleven. :: Ей нужно быть дома к одиннадцати. || Ол он бірге дейін үйде болуы керек.",
      "I do not have to work on Saturdays. :: По субботам мне не нужно работать. || Сенбіде маған жұмыс істеу міндетті емес.",
      "Do you have to wear a uniform? — Yes, I do. :: Вам нужно носить форму? — Да. || Форма киюіңіз керек пе? — Иә.",
      "Does she have to cook? — No, she does not. :: Ей нужно готовить? — Нет. || Ол тамақ пісіруі керек пе? — Жоқ.",
    ],
    {
      understand: [
        q("What is the dormitory rule?", "Be home by eleven :: «I have to be home by eleven. It is a dormitory rule!»", "Get up at six :: Это нужно только Мадине. || Бұл тек Мадинаға керек.", "Do not eat in the canteen :: Столовая как раз есть. || Асхана керісінше бар."),
        q("Why does Madina study a lot?", "She studies medicine :: «She has to study a lot — she studies medicine.»", "She is a teacher :: Она студентка. || Ол — студент."),
        q("Why does Dana not have to cook?", "There is a canteen :: «I do not have to cook — there is a canteen!»", "Madina cooks :: Об этом Дана не говорит. || Дана ол туралы айтпайды.", "There is not a kitchen :: Дело в столовой. || Себебі — асхана."),
      ],
      choose: [
        gap("Завтра ранний поезд. || Ертең ерте пойыз бар.", "I ___ get up at five.", "have to :: have to + глагол. || have to + етістік.", "have :: Не хватает to. || to жетіспейді.", "am have to :: am здесь лишнее. || am мұнда артық."),
        gap("Ваша сестра — медсестра. || Әпкеңіз — медбике.", "She ___ wear a uniform.", "has to :: she — has to. || she сөзімен — has to.", "have to :: С she — has to. || she сөзімен — has to.", "has :: Не хватает to. || to жетіспейді."),
        gap("Сегодня выходной, но поработать можно. || Бүгін демалыс, бірақ жұмыс істеуге болады.", "I ___ work today.", "do not have to :: Не обязательно, но можно. || Міндетті емес, бірақ болады.", "must not :: must not — запрещено. || must not — тыйым салынған.", "have not to :: Нужно do not have to. || do not have to керек."),
        gap("Do you have to wear a uniform? — Нужно. || Do you have to wear a uniform? — Керек.", "Yes, I ___.", "do :: Вопрос с Do — ответ с do. || Do сұрағына — do жауабы.", "have :: Вопрос начинается с Do. || Сұрақ Do сөзінен басталады.", "am :: Вопрос начинается с Do. || Сұрақ Do сөзінен басталады."),
      ],
      build: [
        build("Скажите, что нужно рано вставать. || Ерте тұру керегін айтыңыз.", "I|have to|get up|early.", W.haveTo, { extra: ["am"] }),
        build("Скажите, что ему не нужно готовить. || Оған тамақ пісіру міндетті емес деңіз.", "He|does not|have to|cook.", W.does, { extra: ["has to"] }),
        build("Спросите о субботе. || Сенбі туралы сұраңыз.", "Do|you|have to|work|on Saturday?", W.doAsk, { extra: ["are"] }),
      ],
      fix: [
        fix("She have to study a lot.", ["She has to study a lot."], /\bshe have\b/, "Как меняется have с she? || she сөзімен have қалай өзгереді?", W.haveTo, "present_simple"),
        fix("I have get up early.", ["I have to get up early."], /\bhave get\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.haveTo, "verb_form"),
        fix("Does he has to work on Sundays?", ["Does he have to work on Sundays?"], /\bhas to\b/, "Окончание уже есть в Does. || Жалғау Does сөзінде бар.", W.does, "present_simple"),
      ],
      talk: [
        talk("What do you have to do every day?", "I have to …", "I have to get up at seven and go to work.", 6, /\bhave to\b/, [rule(/\bI have (get|go|work|study|cook|wake|clean|do|be|take)\b/, "I have to $1", W.haveTo, "verb_form"), rule(/\bI must to (\w+)/, "I have to $1", "После must нет to. Проще: have to. || must сөзінен кейін to жоқ. Оңайы: have to.", "modals"), E.home]),
        talk("What do you not have to do at the weekend?", "I do not have to …", "I do not have to get up early on Sundays.", 6, /\bnot have to\b/, [rule(/\bI (?:have not|haven't) to (\w+)/, "I do not have to $1", W.doNot, "present_simple"), rule(/\bI not have to\b/, "I do not have to", W.doNot, "present_simple"), E.on]),
        talk("Tell me about a person in your family. What does he or she have to do?", "He / She has to …", "My brother has to wear a uniform.", 6, /\bhas to\b/, [rule(/(^|[.!?] )(he|she|my (?:brother|sister|mother|father|mum|dad|son|daughter|husband|wife|friend)) have to\b/, "$1$2 has to", W.haveTo, "present_simple"), rule(/\bhas to (\w+)s (?=a |the |early|to |in |at |up)/, "has to $1 ", "После has to глагол без -s. || has to сөзінен кейін етістік -s-сіз.", "present_simple")]),
      ],
    },
  ),
  lesson(
    "EL-03-06",
    "Сегодня повторяем: вы проведёте экскурсию по своему дому или офису — что где находится и какие там правила. || Бүгін қайталаймыз: үйіңізді не кеңсеңізді аралатып көрсетесіз — не қайда және қандай ережелер бар.",
    [
      "Привет! Добро пожаловать в наше общежитие! Я Дана, а это Мадина. || Сәлем! Жатақханамызға қош келдіңіз! Мен Данамын, ал бұл — Мадина.",
      "На первом этаже есть кафе. Прачечная в подвале. || Бірінші қабатта кафе бар. Кір жуатын бөлме жертөледе.",
      "На каждом этаже есть кухня. Наша комната на четвёртом этаже. || Әр қабатта ас үй бар. Біздің бөлме төртінші қабатта.",
      "Нужно быть дома к одиннадцати. И по субботам убирать комнату. || Он бірге дейін үйде болу керек. Сенбіде бөлмені жинау керек.",
      "Готовить не обязательно: столовая рядом с главным корпусом. || Тамақ пісіру міндетті емес: асхана бас ғимараттың жанында.",
      "Вопросы есть? || Сұрақтарыңыз бар ма?",
    ],
    [
      "Welcome to our dormitory! :: Добро пожаловать в наше общежитие! || Жатақханамызға қош келдіңіз!",
      "On the first floor there is a cafe. :: На первом этаже есть кафе. || Бірінші қабатта кафе бар.",
      "The laundry is in the basement. :: Прачечная в подвале. || Кір жуатын бөлме жертөледе.",
      "You have to be home by eleven. :: Нужно быть дома к одиннадцати. || Он бірге дейін үйде болуыңыз керек.",
      "Where is the kitchen? :: Где кухня? || Ас үй қайда?",
    ],
    {
      understand: [
        q("Where is the laundry?", "in the basement :: «The laundry is in the basement.»", "on the first floor :: На первом этаже кафе. || Бірінші қабатта — кафе.", "on the fourth floor :: Там комната Даны и Мадины. || Онда Дана мен Мадинаның бөлмесі."),
        q("What do they have to do on Saturdays?", "clean the room :: «You have to clean your room on Saturdays.»", "cook :: «You do not have to cook.»", "be home by five :: К одиннадцати, и каждый день. || Он бірге дейін, әр күні."),
        q("What is next to the main building?", "the canteen :: «The canteen is next to the main building.»", "the laundry :: Прачечная в подвале. || Кір жуатын бөлме жертөледе.", "the kitchen :: Кухни на каждом этаже. || Ас үй әр қабатта бар."),
      ],
      choose: [
        gap("Гости пришли в ваш офис. || Кеңсеңізге қонақтар келді.", "Welcome ___ our office!", "to :: Welcome to… || Welcome to… деп айтылады.", "in :: Не «в», а to. || in емес, to.", "at :: Нужно to. || to керек."),
        gap("Кухня этажом выше. || Ас үй бір қабат жоғары.", "On the second floor ___ a kitchen.", "there is :: Где-то есть — there is. || Бір жерде бар — there is.", "is :: Не хватает there. || there жетіспейді.", "has :: «Там есть» — there is. || «Онда бар» — there is."),
        gap("В доме два лифта. || Үйде екі лифт бар.", "There ___ two lifts.", "are :: Два — are. || Екеу — are.", "is :: is — один. || is — біреу.", "have :: Нужно there are. || there are керек."),
        gap("Расскажите о правиле. || Ереже туралы айтыңыз.", "You ___ be quiet after eleven.", "have to :: Правило: have to + глагол. || Ереже: have to + етістік.", "has to :: you — have to. || you сөзімен — have to.", "have :: Не хватает to. || to жетіспейді."),
      ],
      build: [
        build("Встретьте гостей дома. || Қонақтарды үйде қарсы алыңыз.", "Welcome|to|our|home!", "Welcome to + место. || Welcome to + орын.", { extra: ["in"] }),
        build("Скажите о кафе на первом этаже. || Бірінші қабаттағы кафе туралы айтыңыз.", "On|the first floor|there|is|a cafe.", W.there, { extra: ["are"], also: ["there is a cafe on the first floor"] }),
        build("Скажите, что готовить не нужно. || Тамақ пісіру міндетті емес деңіз.", "You|do not|have to|cook.", W.haveTo, { extra: ["are"] }),
      ],
      fix: [
        fix("Welcome in our house!", ["Welcome to our house!"], /\bwelcome in\b/, "Одно слово нужно заменить. || Бір сөзді ауыстыру керек.", "Welcome to — добро пожаловать в. || Welcome to — қош келдіңіз.", "prepositions"),
        fix("On the second floor is a gym.", ["On the second floor there is a gym.", "There is a gym on the second floor."], /\bfloor is a\b/, "Не хватает слова there. || there сөзі жетіспейді.", W.there, "word_order"),
        fix("Kitchen is next to the lift.", ["The kitchen is next to the lift."], /^kitchen\b/, "Понятно, о какой кухне речь. || Қай ас үй екені белгілі.", W.the, "articles"),
      ],
      talk: [
        talk("Welcome me to your home or office! What is there?", "Welcome to … There is a …", "Welcome to my home! There is a big kitchen and a balcony.", 9, /\bwelcome\b|\bthere (is|are)\b/, [rule(/\bwelcome (?:in|at) (my|our|the)\b/, "welcome to $1", "Welcome to… || Welcome to… деп айтылады.", "prepositions"), ...there]),
        talk("Where is the kitchen or the bathroom?", "The kitchen is next to / opposite …", "The kitchen is on the left, next to the bathroom.", 6, /\b(next to|opposite|on the|between|near|in)\b/, [rule(/(^|[.!?] )(kitchen|bathroom|bedroom|toilet|lift) is\b/, "$1the $2 is", W.the, "articles"), rule(/\bopposite (?:of|to) /, "opposite ", "opposite — без of и to. || opposite — of-сыз, to-сыз.", "prepositions")]),
        talk("What are the rules in your home or office?", "You have to … You do not have to …", "You have to be quiet after ten. You do not have to cook.", 8, /\bhave to\b/, [rule(/\byou must to (\w+)/, "you have to $1", W.haveTo, "modals"), rule(/\byou have (be|clean|go|come|wear|take|work)\b/, "you have to $1", W.haveTo, "verb_form")]),
      ],
    },
  ),
];
