import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const STRONG = "freezing и boiling уже значат «очень»: really freezing, не very. || freezing мен boiling «өте» дегенді білдіреді: really freezing, very емес.";
const TO = "До какой отметки: dropped to, rose to. || Қандай деңгейге дейін: dropped to, rose to.";
const EVID = "Есть признаки уже сейчас: going to. || Белгісі қазір көрініп тұр: going to.";
const ASAS = "Одинаково: as + прилагательное + as. || Бірдей болса: as + сын есім + as.";
const MUCH = "Большая разница: much / far + bigger. || Үлкен айырма: much / far + bigger.";
const MUSTNT = "mustn't — нельзя! Не обязательно — don't have to. || mustn't — болмайды! Міндетті емес — don't have to.";
const TOO = "too + прилагательное + to + глагол. || too + сын есім + to + етістік.";
const ENOUGH = "warm enough, но enough water. || warm enough, бірақ enough water.";
const CANT = "Точно да: must be. Точно нет: can't be. || Анық иә: must be. Анық жоқ: can't be.";
const OPIN = "In my opinion — и сразу мысль, без I think. || In my opinion — содан кейін бірден ой, I think-сіз.";

/** Pre-Intermediate, topic 4 «Weather and Our Planet» and Review 2. */
export const PI_04 = [
  lesson(
    "PI-04-01",
    "Сегодня вы научитесь говорить о погоде и прогнозе: freezing, boiling, the temperature dropped to… || Бүгін ауа райы мен болжам туралы айтуды үйренесіз: freezing, boiling, the temperature dropped to…",
    [
      "Сэм, ужасный мороз! Сколько градусов? || Сэм, аяз қандай! Температура қанша?",
      "Минус двадцать пять. На прошлой неделе опускалось до минус тридцати пяти. || Минус жиырма бес. Өткен аптада минус отыз беске дейін түсті.",
      "А какой прогноз на завтра? || Ертеңге болжам қандай?",
      "Будет сильный ветер, здесь его называют «буран». || Қатты жел болады, мұнда оны «боран» дейді.",
      "А в Манчестере сейчас тепло и дождливо. || Ал Манчестерде қазір жұмсақ әрі жаңбырлы.",
      "А лето здесь было очень жарким: плюс сорок в июле! || Ал мұнда жаз өте ыстық болды: шілдеде плюс қырық!",
    ],
    [
      "It's freezing today. :: Сегодня ужасный мороз. || Бүгін аяз қатты.",
      "The temperature dropped to minus thirty. :: Температура опустилась до минус тридцати. || Температура минус отызға дейін түсті.",
      "What's the forecast for tomorrow? :: Какой прогноз на завтра? || Ертеңге болжам қандай?",
      "There's going to be a storm. :: Будет буря. || Дауыл болады.",
      "We had a very dry summer last year. :: В прошлом году было очень сухое лето. || Былтыр жаз өте құрғақ болды.",
    ],
    {
      understand: [
        q("What's the temperature today?", "Minus twenty-five :: «Minus twenty-five.»", "Minus thirty-five :: Так было на прошлой неделе. || Өткен аптада солай болды.", "Plus forty :: Это было в июле. || Бұл шілдеде болды."),
        q("What's the forecast for tomorrow?", "Strong wind :: «There's going to be strong wind.»", "Rain :: Дождь — в Манчестере. || Жаңбыр — Манчестерде.", "Sun :: Будет сильный ветер. || Қатты жел болады."),
        q("What's the weather like in Manchester?", "Not cold, but wet :: «In Manchester it's mild and rainy now.»", "Freezing :: Мороз здесь, а не в Манчестере. || Аяз осында, Манчестерде емес.", "Very hot :: mild — мягкая погода. || mild — жұмсақ ауа райы."),
      ],
      choose: [
        gap("На улице минус тридцать. || Далада минус отыз.", "It's ___ freezing!", `really :: ${STRONG}`, `very :: ${STRONG}`, `much :: ${STRONG}`),
        gap("Ночью похолодало. || Түнде суытты.", "The temperature dropped ___ minus ten.", `to :: ${TO}`, `until :: ${TO}`, `before :: ${TO}`),
        gap("Спросите о выходных. || Демалыс күндері туралы сұраңыз.", "What's the forecast ___ the weekend?", "for :: the forecast for tomorrow. || the forecast for: қай күнге.", "on :: the forecast for + день. || the forecast for + күн.", "to :: the forecast for + день. || the forecast for + күн."),
        gap("Чёрные тучи прямо над вами. || Қара бұлт дәл төбеңізде тұр.", "There ___ a storm.", `'s going to be :: ${EVID}`, "'s going to :: Не хватает be. || be жетіспейді.", "going to be :: Не хватает is: there's. || is жетіспейді: there's."),
      ],
      build: [
        build("Расскажите о жарком дне. || Ыстық күн туралы айтыңыз.", "The temperature|rose|to|plus|forty|in July.", TO, { also: ["In July the temperature rose to plus forty"], extra: ["until"] }),
        build("Расскажите о прошлой зиме. || Өткен қыс туралы айтыңыз.", "We|had|a|very|cold|winter|last year.", "We had a cold winter — так говорят о погоде. || Ауа райы туралы солай айтады: We had a cold winter.", { also: ["Last year we had a very cold winter"] }),
        build("Предупредите о снеге. || Қар туралы ескертіңіз.", "There's|going|to|be|snow|tonight.", EVID, { also: ["Tonight there's going to be snow"] }),
      ],
      fix: [
        fix("It's very freezing today.", ["It's really freezing today.", "It's freezing today.", "It is freezing today.", "It is really freezing today."], /\bvery freezing\b/, "freezing уже значит «очень холодно». || freezing «өте суық» дегенді білдіреді.", STRONG, "vocabulary"),
        fix("The temperature dropped until minus thirty.", ["The temperature dropped to minus thirty."], /\buntil\b/, "Измените одно слово. || Бір сөзді өзгертіңіз.", TO, "prepositions"),
        fix("Last year was very dry summer.", ["We had a very dry summer last year.", "Last year we had a very dry summer.", "Last summer was very dry."], /\bwas very dry summer\b/, "Начните с We had… || We had… деп бастаңыз.", "We had a dry summer. || Ауа райы туралы: We had a dry summer.", "vocabulary"),
      ],
      talk: [
        talk("What's the weather like today where you are?", "It's … today.", "It's freezing today and there's a strong wind.", 6, undefined, [
          rule(/\bvery (freezing|boiling)\b/, "really $1", STRONG, "vocabulary"),
          rule(/\bIt (freezing|boiling|cold|hot|warm|windy|sunny|cloudy|rainy|snowy|mild)\b/i, "it's $1", W.needBe, "to_be"),
        ]),
        talk("What's the forecast for tomorrow?", "There's going to be … / It's going to be …", "It's going to be cloudy and there's going to be snow in the evening.", 7, /\bgoing to\b|\bwill\b/, [rule(/\bgoing to (sunny|cold|hot|warm|windy|cloudy|rainy|snowy|freezing|boiling)\b/, "going to be $1", "going to be + какая погода. || going to be + қандай ауа райы.", "to_be")]),
        talk("What was last winter or last summer like in your region?", "We had a … last …", "We had a very hot summer last year. The temperature rose to thirty-eight.", 8, /\bhad\b|\bwas\b/, [rule(/\btemperature (dropped|rose|fell) until\b/, "temperature $1 to", TO, "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-04-02",
    "Сегодня вы научитесь сравнивать: as big as, not as big as it was, much healthier than… || Бүгін салыстыруды үйренесіз: as big as, not as big as it was, much healthier than…",
    [
      "Сегодня в экоклубе я рассказывала об Аральском море. || Бүгін экоклубта Арал теңізі туралы айттым.",
      "Оно такое же большое, как озеро Балхаш? || Ол Балқаш көліндей үлкен бе?",
      "В шестидесятых оно было намного больше! Сейчас оно совсем не такое большое, как раньше. || Алпысыншы жылдары әлдеқайда үлкен болған! Қазір бұрынғыдан әлдеқайда кіші.",
      "Это грустно. || Өкінішті.",
      "Да, но Северный Арал намного здоровее, чем двадцать лет назад. Вода и рыба возвращаются. || Иә, бірақ Солтүстік Арал жиырма жыл бұрынғыдан әлдеқайда сау. Су мен балық қайтып келе жатыр.",
      "Хорошая новость! || Жақсы жаңалық екен!",
    ],
    [
      "The Aral Sea isn't as big as it was. :: Аральское море не такое большое, как раньше. || Арал теңізі бұрынғыдай үлкен емес.",
      "Astana is much colder than Almaty. :: В Астане намного холоднее, чем в Алматы. || Астана Алматыдан әлдеқайда суық.",
      "Is Shymkent as hot as Turkistan? :: В Шымкенте так же жарко, как в Туркестане? || Шымкент Түркістандай ыстық па?",
      "It's almost as hot. :: Почти так же жарко. || Сондай дерлік ыстық.",
      "This winter is a bit warmer than last winter. :: Эта зима немного теплее прошлой. || Бұл қыс былтырғыдан сәл жылырақ.",
    ],
    {
      understand: [
        q("Is the Aral Sea bigger now than in the 1960s?", "No, it's much smaller :: «Now it isn't nearly as big as it was.»", "Yes, much bigger :: Больше оно было раньше. || Ол бұрын үлкен болған.", "It's the same :: «isn't nearly as big» — совсем не такое. || «isn't nearly as big» — мүлдем ондай емес."),
        q("What is the good news?", "Water and fish are coming back :: «The water and the fish are coming back.»", "The sea is as big as before :: Нет, оно меньше. || Жоқ, ол кішірек.", "There is a new lake :: Речь о Северном Арале. || Әңгіме Солтүстік Арал туралы."),
        q("Where did Madina talk about the sea?", "At the eco club :: «Today at the eco club I talked about the Aral Sea.»", "At the hospital :: Это было в экоклубе. || Бұл экоклубта болды.", "On TV :: Это было в экоклубе. || Бұл экоклубта болды."),
      ],
      choose: [
        gap("Вы с братом одного роста. || Ағаңызбен бойыңыз бірдей.", "I'm ___ tall as my brother.", `as :: ${ASAS}`, `so :: ${ASAS}`, `like :: ${ASAS}`),
        gap("Разница очень большая. || Айырма өте үлкен.", "Winter in Astana is ___ colder.", `much :: ${MUCH}`, "very :: very cold, но much colder. || very cold, бірақ much colder.", `more :: ${W.noMore}`),
        gap("Сравните города. || Қалаларды салыстырыңыз.", "Almaty is warmer ___ Astana.", `than :: ${W.than}`, `then :: ${W.than}`, `as :: ${W.than}`),
        gap("Разница совсем маленькая. || Айырма өте аз.", "Today is ___ warmer than yesterday.", "a bit :: a bit — немного. || a bit — сәл.", "far :: far — намного. || far — әлдеқайда.", "a lot :: a lot — намного. || a lot — әлдеқайда."),
      ],
      build: [
        build("Ваш город меньше Алматы. Скажите это с as. || Қалаңыз Алматыдан кіші. Осыны as сөзімен айтыңыз.", "My town|isn't|as|big|as|Almaty.", ASAS, { extra: ["than"] }),
        build("Сравните цены. || Бағаларды салыстырыңыз.", "This phone|is|much|cheaper|than|that one.", MUCH),
        build("Спросите, такая ли холодная сегодня река. || Бүгін өзен сондай суық па, соны сұраңыз.", "Is|the river|as|cold|as|it was|yesterday?", ASAS),
      ],
      fix: [
        fix("It isn't so big like it was.", ["It isn't as big as it was.", "It is not as big as it was.", "It isn't so big as it was."], /\blike\b/, "Нужны два as. || Екі as керек.", ASAS, "comparison"),
        fix("Astana is more colder than Almaty.", ["Astana is colder than Almaty.", "Astana is much colder than Almaty."], /\bmore colder\b/, "colder — уже «холоднее». || colder — «суығырақ» дегеннің өзі.", W.noMore, "comparison"),
        fix("This lake is very bigger than that one.", ["This lake is much bigger than that one.", "This lake is far bigger than that one.", "This lake is a lot bigger than that one."], /\bvery bigger\b/, "Перед bigger нужно не very. || bigger сөзінің алдында very емес.", MUCH, "comparison"),
      ],
      talk: [
        talk("Compare your town and Almaty or Astana.", "… is much …er than … / isn't as … as …", "My town is much quieter than Almaty, but it isn't as beautiful.", 9, /\bthan\b|\bas \w+\b/, [
          rule(/\bmore (bigger|smaller|colder|hotter|warmer|cheaper|older|quieter|cleaner|better|nicer|newer)\b/, "$1", W.noMore, "comparison"),
          rule(/\bvery (bigger|smaller|colder|hotter|warmer|cheaper|older|quieter|cleaner|better|nicer|newer)\b/, "much $1", MUCH, "comparison"),
        ]),
        talk("What isn't as good as it was before? Or what is better now?", "… isn't as … as it was. / … is much better than …", "The river isn't as clean as it was ten years ago.", 8, /\bas \w+ as\b|\bthan\b|\bbetter\b/, [rule(/\b(?:so|as) (\w+) like it was\b/, "as $1 as it was", ASAS, "comparison")]),
        talk("Is this winter as cold as last winter?", "It's almost as … / It's a bit …er than …", "No, it's a bit warmer than last winter.", 5, /\bas \w+\b|\bthan\b|\w+er\b/, [rule(/\b(warmer|colder|better|worse) then last\b/, "$1 than last", W.than, "comparison")]),
      ],
    },
  ),
  lesson(
    "PI-04-03",
    "Сегодня вы научитесь говорить «слишком» и «достаточно»: too windy to swim, warm enough, too much rubbish. || Бүгін «тым» және «жеткілікті» деп айтуды үйренесіз: too windy to swim, warm enough, too much rubbish.",
    [
      "Вода достаточно тёплая, чтобы купаться! || Су шомылуға жеткілікті жылы!",
      "Не сегодня: слишком ветрено, чтобы купаться. Посмотри на волны. || Бүгін емес: шомылу үшін тым желді. Толқынға қара.",
      "Ладно. У нас хватит воды для туристов? || Жарайды. Туристерге су жете ме?",
      "Да. Но смотри: на пляже слишком много мусора. || Иә. Бірақ қара: жағажайда қоқыс тым көп.",
      "И слишком много пластиковых бутылок. Почему бы не попросить туристов помочь? || Пластик бөтелке де тым көп. Туристерден көмек сұрасақ қайтеді?",
      "Хорошая идея. Чистый пляж за бесплатное мороженое! || Жақсы идея. Таза жағажай үшін тегін балмұздақ!",
    ],
    [
      "It's too windy to swim. :: Слишком ветрено, чтобы купаться. || Шомылу үшін тым желді.",
      "The water isn't warm enough. :: Вода недостаточно тёплая. || Су жеткілікті жылы емес.",
      "We haven't got enough water. :: Нам не хватает воды. || Бізге су жетпейді.",
      "There are too many cars in the city. :: В городе слишком много машин. || Қалада көлік тым көп.",
      "There's too much rubbish on the beach. :: На пляже слишком много мусора. || Жағажайда қоқыс тым көп.",
    ],
    {
      understand: [
        q("Why can't they swim today?", "It's too windy :: «It's too windy to swim.»", "The water is cold :: Дана говорит, что вода тёплая. || Дана су жылы дейді.", "The beach is closed :: Дело в ветре. || Мәселе желде."),
        q("What's the problem on the beach?", "Rubbish and bottles :: «There's too much rubbish… And too many plastic bottles.»", "Too many tourists :: Они говорят о мусоре. || Олар қоқыс туралы айтады.", "No water :: Воды достаточно. || Су жеткілікті."),
        q("What will tourists get for their help?", "Free ice cream :: «A clean beach for a free ice cream!»", "Money :: Они получат мороженое. || Олар балмұздақ алады.", "A free tour :: Они получат мороженое. || Олар балмұздақ алады."),
      ],
      choose: [
        gap("Суп обжигает. || Сорпа ыстық, күйдіреді.", "It's ___ hot to eat.", `too :: ${TOO}`, "too much :: too much — перед предметом: too much salt. || too much — зат есімнің алдында: too much salt.", `enough :: ${ENOUGH}`),
        gap("Ребёнку четыре года, а в школу с шести. || Бала төрт жаста, ал мектепке алтыдан барады.", "He isn't ___ for school.", `old enough :: ${ENOUGH}`, `enough old :: ${ENOUGH}`, "too old :: Он маленький, а не старый. || Ол кішкентай, үлкен емес."),
        gap("Машины можно посчитать. || Көлікті санауға болады.", "There are too ___ cars here.", `many :: ${W.many}`, `much :: ${W.many}`, `lot :: ${W.many}`),
        gap("Соли переложили. || Тұз артық салынған.", "There's too ___ salt in the soup.", `much :: ${W.much}`, `many :: ${W.much}`, `few :: ${W.much}`),
      ],
      build: [
        build("Объясните, почему не идёте гулять. || Неге серуендемейтініңізді түсіндіріңіз.", "It's|too|cold|to|go|for a walk.", TOO, { extra: ["much"] }),
        build("Стульев не хватает. || Орындық жетпейді.", "We|haven't|got|enough|chairs|for everybody.", ENOUGH),
        build("Кофе остыл. || Кофе суып қалды.", "This|coffee|isn't|hot|enough.", ENOUGH),
      ],
      fix: [
        fix("The water isn't enough warm.", ["The water isn't warm enough.", "The water is not warm enough."], /\benough warm\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", ENOUGH, "word_order"),
        fix("It's too much windy to swim.", ["It's too windy to swim.", "It is too windy to swim."], /\btoo much windy\b/, "Одно слово лишнее. || Бір сөз артық.", TOO, "quantity"),
        fix("There are too much cars in the city.", ["There are too many cars in the city."], /\bmuch cars\b/, "Машины можно посчитать. || Көлікті санауға болады.", W.many, "quantity"),
      ],
      talk: [
        talk("What is there too much or too many of in your town?", "There's too much … / There are too many …", "There are too many cars and there's too much noise.", 7, /\btoo (much|many)\b|\benough\b/, [
          rule(/\btoo much (cars|people|shops|buildings|dogs|bags|bottles|cafes|buses)\b/, "too many $1", W.many, "quantity"),
          rule(/\btoo many (noise|rubbish|traffic|snow|dust|plastic|smoke|water)\b/, "too much $1", W.much, "quantity"),
        ]),
        talk("What haven't you got enough of?", "I haven't got enough …", "I haven't got enough time and I don't get enough sleep.", 5, /\benough\b/, [rule(/\b(time|money|sleep|water|space|books) enough\b/, "enough $1", ENOUGH, "word_order")]),
        talk("It's minus fifteen. Can we have a picnic today?", "No, it's too … to …", "No, it's too cold to sit outside. Let's have a picnic at home!", 7, /\btoo \w+ to\b|\benough\b/, [
          rule(/\btoo much (cold|hot|windy|far|late|dark|dangerous|wet)\b/, "too $1", TOO, "quantity"),
          rule(/\benough (warm|hot|good|old|big|tall|strong)\b/, "$1 enough", ENOUGH, "word_order"),
        ]),
      ],
    },
  ),
  lesson(
    "PI-04-04",
    "Сегодня вы научитесь делать выводы: It must be salty! — и It can't be true! || Бүгін болжам жасауды үйренесіз: It must be salty! — және It can't be true!",
    [
      "У этой воды странный вкус. Она наверняка солёная! || Бұл судың дәмі оғаш. Тұзды шығар, сірә!",
      "Здесь она не может быть солёной: это западная часть Балхаша. Здесь вода пресная. || Мұнда тұзды болуы мүмкін емес: бұл Балқаштың батыс бөлігі. Мұнда су тұщы.",
      "Пресная? Но ты говорила, что Балхаш солёный! || Тұщы? Бірақ сен Балқаш тұзды дедің ғой!",
      "Восточная часть солёная. Одно озеро — два вида воды. || Шығыс бөлігі тұзды. Бір көл — екі түрлі су.",
      "Ты, наверное, шутишь! || Қалжыңдап тұрған шығарсың!",
      "Нет. Спроси Эрика: в офисе точно есть книга об этом. || Жоқ. Эриктен сұра: кеңседе бұл туралы кітап бар шығар.",
    ],
    [
      "It must be salty. :: Она наверняка солёная. || Тұзды шығар, сірә.",
      "It can't be true. :: Не может быть, чтобы это была правда. || Бұл рас болуы мүмкін емес.",
      "You must be tired. :: Вы, наверное, устали. || Шаршаған шығарсыз.",
      "There must be a village near here. :: Здесь рядом наверняка есть деревня. || Осы маңда ауыл бар шығар.",
      "Why do you think so? :: Почему вы так думаете? || Неге олай ойлайсыз?",
    ],
    {
      understand: [
        q("Where are they?", "At the west part of Lake Balkhash :: «This is the west part of Lake Balkhash.»", "At the sea :: Это озеро Балхаш. || Бұл — Балқаш көлі.", "In the east :: Они в западной части. || Олар батыс бөлікте."),
        q("What is special about the lake?", "One part is fresh, one is salty :: «One lake — two kinds of water.»", "It has no fish :: О рыбе никто не говорит. || Балық туралы ешкім айтпайды.", "It is very small :: Они говорят о воде. || Олар су туралы айтады."),
        q("Does Sam believe Dana at first?", "No :: «You must be joking!»", "Yes, at once :: «You must be joking!» — Сэм не верит. || «You must be joking!» — Сэм сенбейді.", "Sam doesn't hear her :: Сэм слышит, но не верит. || Сэм естиді, бірақ сенбейді."),
      ],
      choose: [
        gap("Свет горит, музыка играет. || Жарық жанып тұр, музыка ойнап тұр.", "They ___ at home.", `must be :: ${CANT}`, `can't be :: ${CANT}`, "must :: Не хватает be. || be жетіспейді."),
        gap("Она только что пообедала. || Ол жаңа ғана тамақтанды.", "She ___ hungry!", `can't be :: ${CANT}`, "mustn't be :: mustn't — запрет. Вывод «точно нет» — can't be. || mustn't — тыйым. «Мүмкін емес» деген болжам — can't be.", `must be :: ${CANT}`),
        gap("Коллега работал всю ночь. || Әріптесіңіз түні бойы жұмыс істеді.", "You must ___ tired.", "be :: must be + какой. || must be + қандай.", "to be :: После must нет to. || must сөзінен кейін to жоқ.", "are :: После must — be. || must сөзінен кейін — be."),
        gap("Мимо проехал автобус. || Жаныңыздан автобус өтіп кетті.", "There ___ a bus stop near here.", "must be :: There must be — наверняка есть. || There must be — бар шығар, сірә.", "must have :: О наличии говорят there must be. || Бар екенін there must be деп айтады.", "can't be :: Автобус же едет, остановка есть. || Автобус жүріп тұр ғой, аялдама бар."),
      ],
      build: [
        build("Вы услышали невероятную новость. || Сенгісіз жаңалық естідіңіз.", "That|can't|be|true.|Are you|sure?", CANT, { extra: ["mustn't"], also: ["Are you sure That can't be true"] }),
        build("Посочувствуйте гостю с дороги. || Жолдан келген қонаққа жанашырлық білдіріңіз.", "You|must|be|hungry|after|your trip.", CANT, { also: ["After your trip you must be hungry"] }),
        build("Спросите о причине догадки. || Болжамның себебін сұраңыз.", "Why|do|you|think|so?", W.ask),
      ],
      fix: [
        fix("It mustn't be true!", ["It can't be true!", "That can't be true!"], /\bmust not\b/, "Это не запрет, а вывод. || Бұл тыйым емес, болжам.", CANT, "modals"),
        fix("You must to be tired.", ["You must be tired."], /\bmust to\b/, "Одно слово лишнее. || Бір сөз артық.", W.must, "modals"),
        fix("He must at home. The light is on.", ["He must be at home. The light is on."], /\bmust at\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "must be + где или какой. || must be + қайда немесе қандай.", "to_be"),
      ],
      talk: [
        talk("Your neighbour has five cats, and you hear music at night. What do you think about this person?", "He / She must be …", "She must be very kind, but she can't be a quiet person.", 6, /\b(must|can not) be\b/, [rule(/\bmust to be\b/, "must be", W.must, "modals"), rule(/\b(he|she) must (kind|lonely|happy|funny|young|old|crazy|a)\b/i, "$1 must be $2", "must be + какой. || must be + қандай.", "to_be")]),
        talk("I say: “I can speak twelve languages!” What do you say?", "That can't be … / You must be …", "That can't be true! You must be joking.", 6, /\b(must|can not) be\b/, [rule(/\bmustn't be (true|serious|real)\b/, "can't be $1", CANT, "modals")]),
        talk("Your friend isn't answering the phone. Where is your friend, do you think? Why?", "He / She must be … because …", "She must be at the gym because it's seven o'clock.", 7, /\bmust be\b|\bcan not be\b/, [rule(/\bmust (at|in|on) /, "must be $1 ", "must be + где. || must be + қайда.", "to_be")]),
      ],
    },
  ),
  lesson(
    "PI-04-05",
    "Сегодня вы научитесь вежливо спорить: In my opinion…, I see your point, but… || Бүгін сыпайы пікір таластыруды үйренесіз: In my opinion…, I see your point, but…",
    [
      "По-моему, нам стоит пользоваться пакетами поменьше. || Менің ойымша, пластик пакетті азырақ қолдануымыз керек.",
      "Понимаю тебя, но они очень удобные. || Түсінемін, бірақ олар өте ыңғайлы.",
      "Возьми многоразовую сумку! И давай выключать свет, когда выходим из комнаты. || Көп реттік сөмке ал! Бөлмеден шыққанда жарықты өшірейік.",
      "Хорошо, со светом полностью согласен. || Жарайды, жарық туралы толық келісемін.",
      "А машины? Нам стоит больше ходить пешком. || Ал көлік ше? Көбірек жаяу жүруіміз керек.",
      "Понимаю, но в Астане минус тридцать! || Түсінемін, бірақ Астанада минус отыз!",
    ],
    [
      "In my opinion, we should recycle more. :: По-моему, нам стоит больше сдавать на переработку. || Менің ойымша, қалдықты көбірек қайта өңдеуіміз керек.",
      "I see your point, but it's too expensive. :: Я вас понимаю, но это слишком дорого. || Түсінемін, бірақ бұл тым қымбат.",
      "I totally agree. :: Полностью согласен (согласна). || Толық келісемін.",
      "We should cut down on plastic bags. :: Нам стоит меньше пользоваться пакетами. || Пластик пакетті азырақ қолдануымыз керек.",
      "Let's turn off the lights when we leave. :: Давайте выключать свет, когда уходим. || Кеткенде жарықты өшірейік.",
    ],
    {
      understand: [
        q("What does Madina want to use less?", "Plastic bags :: «We should cut down on plastic bags.»", "Water :: Она говорит о пакетах. || Ол пакет туралы айтады.", "The phone :: Она говорит о пакетах. || Ол пакет туралы айтады."),
        q("What does Timur agree with?", "Turning off the lights :: «I totally agree with the lights.»", "Walking more :: «…but it's minus thirty in Astana!»", "No plastic bags :: «…but they're very useful.»"),
        q("Why doesn't Timur want to walk?", "It's too cold :: «It's minus thirty in Astana!»", "He has a new car :: О своей машине он не говорит. || Ол өз көлігі туралы айтпайды.", "He is tired :: Он говорит о морозе. || Ол аяз туралы айтады."),
      ],
      choose: [
        gap("Начните с мнения. || Пікірден бастаңыз.", "___ my opinion, buses should be free.", "In :: in my opinion. || opinion сөзімен in.", "On :: По-английски in my opinion. || Ағылшынша in my opinion.", "At :: По-английски in my opinion. || Ағылшынша in my opinion."),
        gap("Вы полностью за. || Сіз толық қолдайсыз.", "I ___.", `totally agree :: ${W.agree}`, `'m totally agree :: ${W.agree}`, `am agree :: ${W.agree}`),
        gap("Вежливо возразите. || Сыпайы қарсы пікір айтыңыз.", "I see your ___, but it's difficult.", "point :: I see your point — понимаю вашу мысль. || I see your point — ойыңызды түсінемін.", "opinion :: Фраза целиком: I see your point. || Толық фраза: I see your point.", "think :: Фраза целиком: I see your point. || Толық фраза: I see your point."),
        gap("Есть меньше сахара. || Қантты азырақ жеу.", "I want to cut down ___ sugar.", "on :: cut down on — сократить. || cut down on — азайту.", "of :: cut down on. || cut down сөзінен кейін on.", "from :: cut down on. || cut down сөзінен кейін on."),
      ],
      build: [
        build("Скажите своё мнение о парках. || Саябақтар туралы пікіріңізді айтыңыз.", "In my opinion,|we|should|plant|more|trees.", OPIN, { extra: ["to"], also: ["We should plant more trees in my opinion"] }),
        build("Предложите выключить компьютер. || Компьютерді өшіруді ұсыныңыз.", "Let's|turn|off|the|computer|at night.", "turn off — выключить. || turn off — өшіру.", { also: ["Let's turn the computer off at night", "At night let's turn off the computer", "At night let's turn the computer off"] }),
        build("Возразите вежливо. || Сыпайы қарсы болыңыз.", "I|see|your|point,|but|it takes|too much|time.", "Сначала понимание, потом but. || Алдымен түсінетініңіз, содан кейін but."),
      ],
      fix: [
        fix("On my opinion, we should walk more.", ["In my opinion, we should walk more."], /\bon my\b/, "Измените первое слово. || Бірінші сөзді өзгертіңіз.", "in my opinion. || opinion сөзімен in.", "prepositions"),
        fix("I am totally agree.", ["I totally agree."], /\bam totally\b/, "Одно слово лишнее. || Бір сөз артық.", W.agree, "vocabulary"),
        fix("We should to cut down on plastic.", ["We should cut down on plastic."], /\bshould to\b/, "Одно слово лишнее. || Бір сөз артық.", "После should глагол без to. || should сөзінен кейін етістік to-сыз.", "modals"),
      ],
      talk: [
        talk("What should people in your town do to help nature?", "In my opinion, we should …", "In my opinion, we should plant more trees and use the bus.", 8, /\bin my opinion\b|\bshould\b/, [
          rule(/\b(?:on|by|at) my opinion\b/i, "in my opinion", "in my opinion. || opinion сөзімен in.", "prepositions"),
          rule(/\bshould to (\w+)/, "should $1", "После should глагол без to. || should сөзінен кейін етістік to-сыз.", "modals"),
          rule(/\bin my opinion,? I think\b/i, "in my opinion,", OPIN, "vocabulary"),
        ]),
        talk("I say: “We should close all the roads for cars!” Answer politely.", "I see your point, but …", "I see your point, but some people live far from work.", 8, /\bsee your point\b|\bagree\b/, [rule(/\bI(?:'m| am) (totally |not |partly )?agree\b/, "I …agree", W.agree, "vocabulary")]),
        talk("What do you want to cut down on?", "I want to cut down on …", "I want to cut down on sugar and plastic bottles.", 6, /\bcut down on\b/, [rule(/\bcut down (?:of|from|about|the)\b/, "cut down on …", "cut down on. || cut down сөзінен кейін on.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-04-06",
    "Сегодня вы выйдете на субботник у реки и повторите всё о погоде и природе. || Бүгін өзен жағасындағы сенбілікке шығып, ауа райы мен табиғат туралы бәрін қайталайсыз.",
    [
      "Спасибо всем, что пришли! Наша река не такая чистая, как раньше. || Келгендеріңізге рақмет! Өзеніміз бұрынғыдай таза емес.",
      "Ого. Слишком много мусора и мало урн. || Мәссаған. Қоқыс тым көп, жәшік жетпейді.",
      "Посмотрите на эти бутылки. Птицам, наверное, тяжело. || Мына бөтелкелерге қараңдаршы. Құстарға қиын шығар.",
      "По-моему, нам стоит приходить каждый месяц. || Менің ойымша, ай сайын келуіміз керек.",
      "Понимаю тебя, но людям сначала нужны урны. || Түсінемін, бірақ адамдарға алдымен жәшік керек.",
      "Тогда потом напишем в акимат. А сейчас сначала соберём бутылки! || Онда әкімдікке кейін жазайық. Қазір алдымен бөтелкелерді жинайық!",
    ],
    [
      "Our river isn't as clean as it was. :: Наша река не такая чистая, как раньше. || Өзеніміз бұрынғыдай таза емес.",
      "There's too much rubbish and not enough bins. :: Слишком много мусора и мало урн. || Қоқыс тым көп, жәшік жетпейді.",
      "It must be hard for the birds. :: Птицам, наверное, тяжело. || Құстарға қиын шығар.",
      "In my opinion, we should come every month. :: По-моему, нам стоит приходить каждый месяц. || Менің ойымша, ай сайын келуіміз керек.",
      "Let's pick up the bottles first. :: Давайте сначала соберём бутылки. || Алдымен бөтелкелерді жинайық.",
    ],
    {
      understand: [
        q("What is wrong with the river?", "It isn't clean now :: «Our river isn't as clean as it was.»", "There's no water :: Речь о чистоте. || Әңгіме тазалық туралы.", "It's too cold :: Речь о чистоте. || Әңгіме тазалық туралы."),
        q("What do people need first, in Erik's opinion?", "Bins :: «People need bins first.»", "Birds :: О птицах говорит Дана. || Құстар туралы Дана айтады.", "Boats :: Эрик говорит об урнах. || Эрик жәшік туралы айтады."),
        q("What will they do now?", "Pick up the bottles :: «Now let's pick up the bottles first!»", "Write to the akimat :: Это потом: «later». || Бұл кейін: «later».", "Go home :: Сначала они соберут бутылки. || Алдымен олар бөтелке жинайды."),
      ],
      choose: [
        gap("Раньше воздух был чище. || Бұрын ауа тазарақ еді.", "The air isn't as clean ___ it was.", `as :: ${ASAS}`, `like :: ${ASAS}`, `than :: ${ASAS}`),
        gap("Урн мало. || Жәшік аз.", "There aren't ___ bins.", `enough :: ${ENOUGH}`, "too much :: Тогда урн было бы слишком много. || Онда жәшік тым көп болар еді.", "enough of :: enough + слово, без of. || enough + сөз, of-сыз."),
        gap("Вы догадываетесь о чувствах. || Сезімін болжайсыз.", "It ___ hard for old people.", `must be :: ${CANT}`, "must to be :: После must нет to. || must сөзінен кейін to жоқ.", "mustn't be :: mustn't — запрет. || mustn't — тыйым."),
        gap("Поднимите с земли. || Жерден көтеріп алыңыз.", "Let's pick ___ the paper.", "up :: pick up — поднять, собрать. || pick up — көтеріп алу, жинау.", "on :: pick up. || pick сөзімен up.", "off :: pick up — поднять с земли. || pick up — жерден көтеру."),
      ],
      build: [
        build("Опишите проблему в парке. || Саябақтағы мәселені сипаттаңыз.", "There's|too|much|rubbish|in|the park.", W.much, { extra: ["many"], also: ["In the park there's too much rubbish"] }),
        build("Предложите начать с пляжа. || Жағажайдан бастауды ұсыныңыз.", "Let's|clean|the beach|first|and|then|have lunch.", "first — сначала, then — потом. || first — алдымен, then — содан кейін.", { also: ["First let's clean the beach and then have lunch"] }),
        build("Скажите мнение о школах. || Мектептер туралы пікір айтыңыз.", "In my opinion,|schools|should|have|eco|clubs.", OPIN, { also: ["Schools should have eco clubs in my opinion"] }),
      ],
      fix: [
        fix("Our river isn't as clean like it was.", ["Our river isn't as clean as it was.", "Our river is not as clean as it was."], /\blike\b/, "Измените одно слово. || Бір сөзді өзгертіңіз.", ASAS, "comparison"),
        fix("There's too many rubbish here.", ["There's too much rubbish here.", "There is too much rubbish here."], /\bmany rubbish\b/, "Мусор не считают. || Қоқыс саналмайды.", W.much, "quantity"),
        fix("There aren't bins enough.", ["There aren't enough bins.", "There are not enough bins."], /\bbins enough\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", ENOUGH, "word_order"),
      ],
      talk: [
        talk("What place near you isn't as clean as it was? What's the problem?", "… isn't as … as it was. There's too much …", "The lake isn't as clean as it was. There's too much plastic.", 9, /\bas \w+ as\b|\btoo (much|many)\b/, [
          rule(/\btoo many (rubbish|plastic|noise|traffic|smoke|dust)\b/, "too much $1", W.much, "quantity"),
          rule(/\btoo much (bottles|bags|cars|people|cans)\b/, "too many $1", W.many, "quantity"),
        ]),
        talk("What should we do about it?", "In my opinion, we should …", "In my opinion, we should put more bins there and pick up the bottles.", 8, /\bshould\b/, [rule(/\bshould to (\w+)/, "should $1", "После should глагол без to. || should сөзінен кейін етістік to-сыз.", "modals")]),
        talk("I say: “It's not our job. We needn't clean the river.” What do you say?", "I see your point, but …", "I see your point, but it must be hard for the birds and fish.", 8, /\bsee your point\b|\bagree\b|\bbut\b/, [rule(/\bI(?:'m| am) (totally |not |partly )?(agree|disagree)\b/, "I …agree", W.agree, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-R2-01",
    "Сегодня вы выбираете план на субботу: кино или озеро? Повторите темы 3–4. || Бүгін сенбіге жоспар таңдайсыз: кино ма, көл ме? 3–4-тақырыптарды қайталайсыз.",
    [
      "Чем хочешь заняться в субботу: кино или озеро? || Сенбіде не істегің келеді: кино ма, көл ме?",
      "По прогнозу будет ужасная жара. Я бы лучше поехал на озеро. || Болжам бойынша аптап ыстық болады. Мен көлге барғанды қалар едім.",
      "Но это слишком далеко, чтобы съездить туда и обратно за день. || Бірақ бір күнде барып-қайту үшін тым алыс.",
      "В субботу возвращаться не обязательно, можем поставить палатку! || Сенбіде қайту міндетті емес, шатыр тігеміз!",
      "Правда, в субботу там наверняка людно. А новая фантастика? Осталось всего несколько мест, нужно бронировать сегодня. || Бірақ сенбіде адам көп шығар. Ал жаңа фантастика ше? Бірнеше орын ғана қалды, бүгін брондау керек.",
      "По-моему, фантастика немного нереалистична. Озеро! || Менің ойымша, фантастика сәл шындыққа жанаспайды. Көлге барайық!",
      "Ты шутишь! Прошлый фильм тебе очень понравился! || Қалжыңдап тұрсың ғой! Өткен фильм саған қатты ұнады!",
    ],
    [
      "The forecast says it's going to be boiling. :: По прогнозу будет ужасная жара. || Болжам бойынша аптап ыстық болады.",
      "It's too far to drive there and back in one day. :: Слишком далеко, чтобы съездить туда и обратно за день. || Бір күнде барып-қайту үшін тым алыс.",
      "We don't have to come back on Saturday. :: В субботу возвращаться не обязательно. || Сенбіде қайту міндетті емес.",
      "There are only a few seats left, so we must book today. :: Осталось всего несколько мест, нужно бронировать сегодня. || Бірнеше орын ғана қалды, бүгін брондау керек.",
      "It must be crowded on Saturday. :: В субботу там наверняка людно. || Сенбіде адам көп шығар.",
      "In my opinion, sci-fi films are a bit unrealistic. :: По-моему, фантастика немного нереалистична. || Менің ойымша, фантастика сәл шындыққа жанаспайды.",
    ],
    {
      understand: [
        q("Why does Timur want to go to the lake?", "It's going to be very hot :: «It's going to be boiling. I'd rather go to the lake.»", "The cinema is closed :: Кино работает. || Кинотеатр жұмыс істейді.", "It's near :: Озеро как раз далеко. || Көл керісінше алыс."),
        q("Do they have to come back on Saturday?", "No, they can camp :: «We don't have to come back on Saturday — we can camp!»", "Yes :: «We don't have to» — не обязательно. || «We don't have to» — міндетті емес.", "Yes, before six :: О времени они не говорят. || Уақыт туралы олар айтпайды."),
        q("Why must they book the cinema today?", "There aren't many seats left :: «There are only a few seats left.»", "It's cheaper today :: О цене никто не говорит. || Бағасы туралы ешкім айтпайды.", "It's the last day :: Дело в местах. || Мәселе орында."),
      ],
      choose: [
        gap("Мест осталось мало, но есть. || Орын аз, бірақ бар.", "There are only ___ tickets left.", `a few :: ${W.many}`, `a little :: ${W.many}`, `much :: ${W.many}`),
        gap("До озера 300 километров. || Көлге дейін 300 шақырым.", "It's ___ far to walk there.", `too :: ${TOO}`, `too much :: ${TOO}`, `enough :: ${ENOUGH}`),
        gap("В воскресенье вы не работаете. || Жексенбіде жұмыс істемейсіз.", "I ___ get up early on Sunday.", `don't have to :: ${MUSTNT}`, `mustn't :: ${MUSTNT}`, "must :: В воскресенье вы свободны. || Жексенбіде бос боласыз."),
        gap("Вчера было плюс сорок. || Кеше плюс қырық болды.", "It was ___ yesterday.", `really boiling :: ${STRONG}`, `very boiling :: ${STRONG}`, "freezing :: freezing — это мороз. || freezing — аяз."),
      ],
      build: [
        build("Предпочтите остаться в городе. || Қалада қалғанды жөн көріңіз.", "I'd|rather|stay|in the city|this|weekend.", "I'd rather + глагол без to. || I'd rather + to-сыз етістік.", { extra: ["to"], also: ["This weekend I'd rather stay in the city"] }),
        build("Скажите о прогнозе. || Болжам туралы айтыңыз.", "The forecast|says|it's|going|to|be|windy.", "going to be + какая погода. || going to be + қандай ауа райы."),
        build("Сделайте вывод о музее в праздник. || Мерекеде музей қандай болатынын болжаңыз.", "The museum|must|be|crowded|on|holidays.", CANT, { also: ["On holidays the museum must be crowded"] }),
      ],
      fix: [
        fix("The forecast says it will boiling.", ["The forecast says it's going to be boiling.", "The forecast says it will be boiling.", "The forecast says it is going to be boiling."], /\bwill boiling\b/, "Не хватает be. || be жетіспейді.", "going to be или will be + какая погода. || going to be немесе will be + қандай ауа райы.", "to_be"),
        fix("It's too much far to drive.", ["It's too far to drive.", "It is too far to drive."], /\btoo much far\b/, "Одно слово лишнее. || Бір сөз артық.", TOO, "quantity"),
        fix("There are only a little seats left.", ["There are only a few seats left."], /\blittle seats\b/, "Места можно посчитать. || Орындарды санауға болады.", W.many, "quantity"),
      ],
      talk: [
        talk("What do you fancy doing on Saturday — the cinema or the lake?", "I'd rather … because …", "I'd rather go to the lake because it's going to be hot.", 8, /\b(rather|fancy|feel like)\b/, [rule(/\brather to (\w+)/, "rather $1", "I'd rather + глагол без to. || I'd rather + to-сыз етістік.", "verb_form")]),
        talk("I say: “The lake is too far!” Answer me.", "I see your point, but we don't have to …", "I see your point, but we don't have to come back on Saturday.", 9, /\bsee your point\b|\bhave to\b|\bagree\b/, [rule(/\btoo much far\b/, "too far", TOO, "quantity")]),
        talk("What do you think of sci-fi films?", "In my opinion, …", "In my opinion, they're a bit unrealistic, but the music is always good.", 7, /\bin my opinion\b|\bi (do not )?think\b/, [rule(/\b(?:on|by|at) my opinion\b/i, "in my opinion", "in my opinion. || opinion сөзімен in.", "prepositions")]),
      ],
    },
  ),
];
