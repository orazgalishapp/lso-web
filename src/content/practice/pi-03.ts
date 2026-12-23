import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const KIND = "What kind of + предмет + do you…? || What kind of + зат + do you…?";
const SET = "О месте и времени фильма: It's set in… || Фильмнің орны мен уақыты: It's set in…";
const MUSTNT = "mustn't — нельзя! Не обязательно — don't have to. || mustn't — болмайды! Міндетті емес — don't have to.";
const RATHER = "I'd rather + глагол без to. || I'd rather + to-сыз етістік.";
const FANCY = "fancy + -ing. || fancy сөзінен кейін -ing.";
const FEEL = "feel like + -ing или предмет. || feel like + -ing немесе зат есім.";

/** Pre-Intermediate, topic 3 «Film Night». */
export const PI_03 = [
  lesson(
    "PI-03-01",
    "Сегодня вы научитесь говорить о фильмах: какие любите, о чём они и кто в них играет. || Бүгін фильмдер туралы айтуды үйренесіз: қандайын ұнатасыз, не туралы және кім ойнайды.",
    [
      "Какие фильмы ты смотришь, Дана? || Қандай фильмдер көресің, Дана?",
      "Обычно комедии. И казахстанские сериалы — есть отличные новые. || Әдетте комедия көремін. Қазақ сериалдарын да — керемет жаңалары бар.",
      "А твой любимый о чём? || Сүйікті сериалың не туралы?",
      "Это сериал о семье из Алматы. Действие происходит в девяностых. || Алматыдағы бір отбасы туралы сериал. Оқиға тоқсаныншы жылдары өтеді.",
      "Кто там играет? || Онда кім ойнайды?",
      "Там играет молодой актёр из Шымкента. Он очень смешной. Почему бы нам не посмотреть с субтитрами? || Шымкенттен шыққан жас актёр ойнайды. Ол өте күлкілі. Субтитрмен көрсек қайтеді?",
    ],
    [
      "What kind of films do you watch? :: Какие фильмы вы смотрите? || Қандай фильмдер көресіз?",
      "I usually watch comedies. :: Обычно я смотрю комедии. || Әдетте комедия көремін.",
      "It's a film about two friends. :: Это фильм о двух друзьях. || Бұл екі дос туралы фильм.",
      "It's set in Almaty. :: Действие происходит в Алматы. || Оқиға Алматыда өтеді.",
      "Who's in it? :: Кто в нём играет? || Онда кім ойнайды?",
      "A young actor from Shymkent is in it. :: В нём играет молодой актёр из Шымкента. || Онда Шымкенттен шыққан жас актёр ойнайды.",
    ],
    {
      understand: [
        q("What does Dana usually watch?", "Comedies and Kazakh series :: «I usually watch comedies. And Kazakh series.»", "Horror films :: Их Дана терпеть не может. || Дана оларға шыдай алмайды.", "Football :: Она говорит о комедиях. || Ол комедия туралы айтады."),
        q("When does the story in the series happen?", "In the 1990s :: «It's set in the 1990s.»", "Today :: Действие в девяностых. || Оқиға тоқсаныншы жылдары өтеді.", "In the future :: Действие в девяностых. || Оқиға тоқсаныншы жылдары өтеді."),
        q("How does Dana want to watch it with Sam?", "With subtitles :: «Why don't we watch it with subtitles?»", "At the cinema :: О кинотеатре она не говорит. || Ол кинотеатр туралы айтпайды.", "Without sound :: Она предлагает субтитры. || Ол субтитр ұсынады."),
      ],
      choose: [
        gap("Спросите о музыке, которую слушает друг. || Досыңыз қандай музыка тыңдайтынын сұраңыз.", "What ___ music do you like?", `kind of :: ${KIND}`, "kind :: Не хватает of. || of жетіспейді.", "kinds :: Нужно kind of. || kind of керек."),
        gap("Вы любите этот жанр. || Сіз бұл жанрды ұнатасыз.", "I love ___.", "thrillers :: О жанре вообще — множественное число. || Жалпы жанр туралы — көпше түр.", "thriller :: О жанре вообще: thrillers. || Жалпы жанр туралы: thrillers.", `the thriller :: ${W.noArt}`),
        gap("Где происходит действие? || Оқиға қайда өтеді?", "The film is ___ in Paris.", `set :: ${SET}`, `happened :: ${SET}`, "going :: Так говорят о поездке. || Сапар туралы солай айтады."),
        gap("О чём книга? || Кітап не туралы?", "It's a book ___ a brave girl.", "about :: about — о чём. || about — не туралы.", "about of :: Достаточно about. || about жеткілікті.", "for :: for — для кого: a book for children. || for — кімге арналған: a book for children."),
      ],
      build: [
        build("Спросите о любимых книгах подруги. || Құрбыңыздан қандай кітап оқитынын сұраңыз.", "What|kind|of|books|do|you|read?", KIND),
        build("Расскажите, о чём фильм. || Фильм не туралы екенін айтыңыз.", "It's|a film|about|a family|in a small|village.", "a film about + о ком. || a film about + кім туралы.", { extra: ["which"] }),
        build("Скажите, какой актёр играет. || Қай актёр ойнайтынын айтыңыз.", "My|favourite|actor|is|in|it.", "Сначала актёр, потом is in it. || Алдымен актёр, содан кейін is in it."),
      ],
      fix: [
        fix("What films kind do you watch?", ["What kind of films do you watch?"], /\bfilms kind\b/, "Порядок другой, и не хватает of. || Реті басқа, of жетіспейді.", KIND, "word_order"),
        fix("In it plays a young actor.", ["A young actor is in it."], /^in it\b/, "Начните с актёра. || Актёрден бастаңыз.", "A young actor is in it. || Алдымен кім: A young actor is in it.", "word_order"),
        fix("The action happens in Almaty.", ["It's set in Almaty.", "It is set in Almaty.", "The film is set in Almaty."], /\bhappens\b/, "О фильме говорят словом set. || Фильм туралы set сөзімен айтады.", SET, "vocabulary"),
      ],
      talk: [
        talk("What kind of films or series do you watch?", "I usually watch …", "I usually watch comedies and Turkish series with my mum.", 6, /\bwatch\b/, [rule(/\bI (?:usually |often |really )?(watch|like|love) (thriller|cartoon|documentary|horror film|action film)\b(?! \w)/, "… $1 $2s", "О жанре вообще — множественное число: thrillers. || Жалпы жанр туралы — көпше түр: thrillers.", "vocabulary")]),
        talk("Tell me about your favourite film. What's it about? Where is it set?", "It's a film about … It's set in …", "It's a film about two brothers. It's set in London.", 9, /\babout\b|\bset in\b/, [rule(/\babout of\b/, "about", "about — без of. || about — of-сыз.", "prepositions")]),
        talk("Who's in it? Do you like the actors?", "… is in it.", "A famous Kazakh actor is in it and he's very funny.", 7, /\bin it\b|\bactors?\b|\bactress\b/),
      ],
    },
  ),
  lesson(
    "PI-03-02",
    "Сегодня вы разберётесь с количеством: a few snacks, a little time, much, many, a lot of. || Бүгін мөлшерді айтуды үйренесіз: a few snacks, a little time, much, many, a lot of.",
    [
      "Давай сегодня посмотрим новый сериал! Сколько там серий? || Бүгін жаңа сериалды көрейік! Онда қанша бөлім бар?",
      "Десять. Но времени у нас немного: завтра у меня экзамен. || Он. Бірақ уақытымыз аз: ертең емтиханым бар.",
      "Ладно, только несколько серий. Сколько у нас попкорна? || Жарайды, бірнеше бөлім ғана. Попкорн қанша бар?",
      "Попкорна осталось совсем немного. Зато есть немного печенья. || Попкорн аз-ақ қалды. Бірақ бірнеше печенье бар.",
      "Отлично! Я мало смотрю телевизор, но этот сериал классный. || Жақсы! Мен теледидарды көп көрмеймін, бірақ бұл сериал керемет.",
      "В этом году много хороших сериалов. || Биыл жақсы сериал көп.",
    ],
    [
      "There are a lot of ads on TV. :: По телевизору много рекламы. || Теледидарда жарнама көп.",
      "We've got a few snacks. :: У нас есть немного закусок. || Бізде біраз тіскебасар бар.",
      "There's only a little popcorn left. :: Попкорна осталось совсем немного. || Попкорн аз-ақ қалды.",
      "I don't watch much TV. :: Я мало смотрю телевизор. || Теледидарды көп көрмеймін.",
      "How many episodes are there? :: Сколько там серий? || Онда қанша бөлім бар?",
      "How much time have we got? :: Сколько у нас времени? || Қанша уақытымыз бар?",
    ],
    {
      understand: [
        q("How many episodes are there?", "Ten :: «How many episodes are there?» — «Ten.»", "Two :: Серий десять. || Он бөлім бар.", "We don't know :: Дана отвечает: Ten. || Дана: Ten деп жауап береді."),
        q("Why can't they watch for a long time?", "Dana has an exam tomorrow :: «I have an exam tomorrow.»", "Madina is tired :: Экзамен у Даны. || Дананың емтиханы бар.", "The TV is broken :: Дело в экзамене. || Мәселе емтиханда."),
        q("What food have they got?", "A few biscuits and some popcorn :: «There's only a little popcorn left. But we've got a few biscuits.»", "Only pizza :: О пицце никто не говорит. || Пицца туралы ешкім айтпайды.", "No food :: Есть печенье и попкорн. || Печенье мен попкорн бар."),
      ],
      choose: [
        gap("У вас есть друзья в этом городе, не очень много. || Бұл қалада достарыңыз бар, көп емес.", "I've got ___ friends here.", `a few :: ${W.many}`, `a little :: ${W.many}`, `much :: ${W.many}`),
        gap("В бутылке почти пусто. || Бөтелке бос дерлік.", "There's only ___ water left.", `a little :: ${W.much}`, `a few :: ${W.much}`, `many :: ${W.much}`),
        gap("Спросите о деньгах. || Ақша туралы сұраңыз.", "How ___ money do we need?", `much :: ${W.much}`, `many :: ${W.much}`, `a lot :: ${W.much}`),
        gap("Утвердительно: много людей. || Болымды сөйлем: адам көп.", "There are ___ people in the park.", "a lot of :: a lot of подходит ко всему. || a lot of бәріне жарайды.", `much :: ${W.many}`, "a lot :: Перед словом нужно of. || Сөздің алдында of керек."),
      ],
      build: [
        build("Спросите, сколько гостей придёт. || Қанша қонақ келетінін сұраңыз.", "How|many|guests|are|coming|tonight?", W.many, { extra: ["much"] }),
        build("Скажите, что пьёте мало кофе. || Кофені көп ішпейтініңізді айтыңыз.", "I|don't|drink|much|coffee.", "С «не» лучше much: I don't drink much… || Болымсыз сөйлемде much: I don't drink much…"),
        build("Есть немного сыра и несколько яиц. || Аздап ірімшік және бірнеше жұмыртқа бар.", "We've got|a little|cheese|and|a few|eggs.", "cheese — a little, eggs — a few. || cheese сөзімен a little, eggs сөзімен a few.", { also: ["We've got a few eggs and a little cheese"] }),
      ],
      fix: [
        fix("How much episodes are there?", ["How many episodes are there?"], /\bmuch episodes\b/, "Серии можно посчитать. || Бөлімдерді санауға болады.", W.many, "quantity"),
        fix("We've got a little snacks.", ["We've got a few snacks.", "We have got a few snacks."], /\blittle snacks\b/, "snacks можно посчитать. || snacks санауға болады.", W.many, "quantity"),
        fix("There are much people here.", ["There are a lot of people here.", "There are many people here.", "There are lots of people here."], /\bmuch people\b/, "Людей можно посчитать. || Адамды санауға болады.", W.many, "quantity"),
      ],
      talk: [
        talk("What have you got in the fridge?", "There's a little … and a few …", "There's a little cheese and a few eggs, but there isn't much milk.", 8, /\b(a few|a little|a lot of|lots of|much|many|some)\b/, [
          rule(/\ba little (eggs|apples|tomatoes|vegetables|potatoes|bananas|onions|carrots|friends|snacks|biscuits)\b/, "a few $1", W.many, "quantity"),
          rule(/\ba few (milk|cheese|water|bread|butter|juice|meat|rice|popcorn|money|time)\b/, "a little $1", W.much, "quantity"),
        ]),
        talk("How much TV do you watch? How much free time have you got?", "I don't watch much … I've got …", "I don't watch much TV because I've only got a little free time.", 8, /\b(much|a lot|a little)\b/, [rule(/\bmany (time|money|water|work|coffee|TV|food)\b/, "much $1", W.much, "quantity")]),
        talk("What is there a lot of in your town?", "There are a lot of …", "There are a lot of cafés, but there aren't many parks.", 6, /\b(a lot of|lots of|many)\b/, [
          rule(/\bthere (is|are) much (people|cars|shops|cafes|parks|houses|schools|buildings|trees)\b/i, "there are a lot of $2", W.many, "quantity"),
          rule(/\ba lot (people|cars|shops|cafes|parks|houses|schools|buildings|trees|snow)\b/, "a lot of $1", "Перед словом нужно of. || Сөздің алдында of керек.", "quantity"),
        ]),
      ],
    },
  ),
  lesson(
    "PI-03-03",
    "Сегодня вы научитесь говорить о правилах и не путать «нельзя» с «не обязательно». || Бүгін ереже туралы айтуды және «болмайды» мен «міндетті емес» дегенді шатастырмауды үйренесіз.",
    [
      "Сэм, мы здесь впервые в кино! Нужно бронировать места? || Сэм, біз мұнда киноға алғаш келдік! Орын брондау керек пе?",
      "Да, я сделал это онлайн. Билеты можно не печатать, они у меня в телефоне. || Иә, онлайн брондап қойдым. Билетті басып шығару міндетті емес, телефонымда тұр.",
      "Обязательно выключать телефон? || Телефонды өшіру керек пе?",
      "Да, телефон нужно выключить. И, пап, во время фильма нельзя разговаривать! || Иә, телефонды өшіру керек. Әке, фильм кезінде сөйлеуге болмайды!",
      "Я никогда не разговариваю! || Мен ешқашан сөйлемеймін!",
      "Ха! Не волнуйся, Сэм. Я за ним присмотрю. || Ха! Уайымдама, Сэм. Мен оны қадағалаймын.",
    ],
    [
      "You must switch off your phone. :: Нужно выключить телефон. || Телефонды өшіру керек.",
      "You mustn't talk during the film. :: Во время фильма нельзя разговаривать. || Фильм кезінде сөйлеуге болмайды.",
      "You don't have to come early. :: Не обязательно приходить рано. || Ерте келу міндетті емес.",
      "Do we have to book seats? :: Нужно бронировать места? || Орын брондау керек пе?",
      "You needn't bring anything. :: Можно ничего не приносить. || Ештеңе әкелмей-ақ қойыңыз.",
    ],
    {
      understand: [
        q("Where are the tickets?", "On Sam's phone :: «They're on my phone.»", "In Helen's bag :: Они у Сэма в телефоне. || Олар Сэмнің телефонында.", "They have no tickets :: Сэм всё забронировал онлайн. || Сэм бәрін онлайн брондаған."),
        q("What must everybody do?", "Switch off their phones :: «You must switch off your phone.»", "Print the tickets :: «You don't have to print the tickets.»", "Come early :: Об этом Сэм не говорит. || Сэм бұл туралы айтпайды."),
        q("What mustn't David do?", "Talk during the film :: «You mustn't talk during the film!»", "Eat popcorn :: О попкорне Сэм не говорит. || Сэм попкорн туралы айтпайды.", "Sit near Helen :: Сэм говорит о разговорах. || Сэм сөйлеу туралы айтады."),
      ],
      choose: [
        gap("Здесь это запрещено! || Мұнда тыйым салынған!", "You ___ smoke here.", `mustn't :: ${MUSTNT}`, `don't have to :: ${MUSTNT}`, "must :: Так вы скажете, что курить обязательно! || Бұл — темекі шегу міндетті деген сөз!"),
        gap("Вход свободный, билет не нужен. || Кіру тегін, билет керек емес.", "You ___ buy a ticket. It's free.", `don't have to :: ${MUSTNT}`, `mustn't :: ${MUSTNT}`, "must :: Вход бесплатный, билет не нужен. || Кіру тегін, билет керек емес."),
        gap("Важное правило. || Маңызды ереже.", "You must ___ your seat belt.", `wear :: ${W.must}`, `to wear :: ${W.must}`, `wearing :: ${W.must}`),
        gap("Спросите о правилах в офисе. || Кеңседегі ереже туралы сұраңыз.", "___ to wear a suit?", "Do we have :: Вопрос о правиле: Do we have to…? || Ереже туралы сұрақ: Do we have to…?", "Have we :: Вопрос с do: Do we have to…? || Сұрақ do сөзімен: Do we have to…?", "Must we :: После must нет to. || must сөзінен кейін to жоқ."),
      ],
      build: [
        build("Успокойте гостя: подарок не нужен. || Қонақты жайландырыңыз: сыйлық керек емес.", "You|don't|have|to|bring|a present.", MUSTNT, { extra: ["must"] }),
        build("Скажите ребёнку о правиле в музее. || Балаға музейдегі ережені айтыңыз.", "You|mustn't|touch|the|old|things.", MUSTNT),
        build("Спросите, нужно ли платить сейчас. || Қазір төлеу керек пе, соны сұраңыз.", "Do|we|have|to|pay|now?", "Do we have to + глагол? || Do we have to + етістік?"),
      ],
      fix: [
        fix("You must to switch off your phone.", ["You must switch off your phone."], /\bmust to\b/, "Одно слово лишнее. || Бір сөз артық.", W.must, "modals"),
        fix("You mustn't come early. The film starts at nine.", ["You don't have to come early. The film starts at nine.", "You needn't come early. The film starts at nine."], /\bmust not\b/, "Приходить рано можно, просто не обязательно. || Ерте келуге болады, бірақ міндетті емес.", MUSTNT, "modals"),
        fix("Have we to book seats?", ["Do we have to book seats?"], /^have we\b/, "Начните вопрос с do. || Сұрақты do сөзінен бастаңыз.", "Do we have to…? || Сұрақ do сөзімен: Do we have to…?", "questions"),
      ],
      talk: [
        talk("What are the rules at your work or school?", "We must … / We mustn't …", "We must be on time and we mustn't use our phones.", 7, /\b(must|have to|has to)\b/, [
          rule(/\bmust to (\w+)/, "must $1", W.must, "modals"),
          rule(/\bmustn't to (\w+)/, "mustn't $1", W.must, "modals"),
        ]),
        talk("What don't you have to do at weekends?", "I don't have to …", "I don't have to get up early or go to work.", 7, /\bnot have to\b/, [rule(/\bI haven't to\b/, "I don't have to", MUSTNT, "modals")]),
        talk("A friend is coming to your home. What must they do? What don't they have to do?", "You must … You don't have to …", "You must take off your shoes, but you don't have to bring anything.", 9, /\b(must|have to)\b/),
      ],
    },
  ),
  lesson(
    "PI-03-04",
    "Сегодня вы научитесь спорить о фильме: unexpected, unrealistic, dishonest — и I disagree. || Бүгін фильм туралы пікір таластыруды үйренесіз: unexpected, unrealistic, dishonest — және I disagree.",
    [
      "Отличная была фантастика! Концовка неожиданная. || Керемет фантастика екен! Соңы күтпегендей болды.",
      "Неожиданная? Не согласен. Она была немного предсказуемой. || Күтпеген? Келіспеймін. Сәл болжамды болды.",
      "Но главный герой! Он с самого начала был нечестным, и никто не знал! || Ал басты кейіпкер ше? Ол басынан-ақ адал болған жоқ, оны ешкім білмеді!",
      "Я знал! И сюжет нереалистичный. Космический корабль с Байконура до Марса за неделю? Невозможно! || Мен білдім! Оқиғасы да шындыққа жанаспайды. Байқоңырдан Марсқа ғарыш кемесі бір аптада? Мүмкін емес!",
      "Это же кино, Эрик! || Бұл кино ғой, Эрик!",
      "Ладно, ладно. Отчасти согласен: музыка была потрясающая. || Жарайды, жарайды. Ішінара келісемін: музыкасы ғажап болды.",
    ],
    [
      "The ending was unexpected. :: Концовка была неожиданной. || Соңы күтпегендей болды.",
      "The main character is dishonest. :: Главный герой нечестный. || Басты кейіпкер адал емес.",
      "I disagree with you. :: Я с вами не согласен (не согласна). || Сізбен келіспеймін.",
      "Was the story realistic? :: Сюжет был реалистичным? || Оқиғасы шынайы болды ма?",
      "No, it was a bit unrealistic. :: Нет, немного нереалистичным. || Жоқ, сәл шындыққа жанаспады.",
    ],
    {
      understand: [
        q("What does Erik think about the ending?", "It was predictable :: «It was a bit predictable.»", "It was unexpected :: Так думает Тимур. || Тимур солай ойлайды.", "It was sad :: О грусти никто не говорит. || Мұң туралы ешкім айтпайды."),
        q("What was unrealistic?", "To get to Mars in a week :: «To Mars in a week? Impossible!»", "The music :: Музыка Эрику понравилась. || Музыка Эрикке ұнады.", "The actors :: Он говорит о полёте на Марс. || Ол Марсқа ұшу туралы айтады."),
        q("What do they both like?", "The music :: «I partly agree — the music was amazing.»", "The ending :: О концовке они спорят. || Соңы туралы олар дауласады.", "The main character :: Он оказался нечестным. || Оның адал емес екені белгілі болды."),
      ],
      choose: [
        gap("Никто такого не ждал. || Мұны ешкім күтпеген.", "The news was ___.", "unexpected :: Приставка un- меняет смысл на обратный. || un- қосымшасы мағынаны қарама-қарсы етеді.", "disexpected :: Приставка здесь un-. || Мұнда un- жалғанады.", "not expecting :: Нужно прилагательное unexpected. || unexpected сын есімі керек."),
        gap("Он не умеет ждать. || Ол күте алмайды.", "My son is very ___.", "impatient :: Перед p — im-: impatient, impossible. || p әрпінің алдында im-: impatient, impossible.", "unpatient :: Перед p — im-. || p әрпінің алдында im-.", "dispatient :: Перед p — im-. || p әрпінің алдында im-."),
        gap("У вас другое мнение. || Сіздің пікіріңіз басқа.", "I ___ with you.", `disagree :: ${W.agree}`, `am disagree :: ${W.agree}`, "unagree :: Приставка здесь dis-. || Мұнда dis- жалғанады."),
        gap("Он врёт друзьям. || Ол достарына өтірік айтады.", "He's ___.", "dishonest :: honest → dishonest. || honest сөзінің қарсысы — dishonest.", "unhonest :: Приставка здесь dis-. || Мұнда dis- жалғанады.", "honest :: Честный не врёт. || Адал адам өтірік айтпайды."),
      ],
      build: [
        build("Мягко не согласитесь с другом. || Досыңызбен сыпайы келіспеңіз.", "I|disagree.|The story|was|a bit|unrealistic.", "a bit делает мнение мягче. || a bit пікірді жұмсартады."),
        build("Спросите о фильме. || Фильм туралы сұраңыз.", "Was|the|ending|sad|or|happy?", W.ask),
        build("Согласитесь лишь отчасти. || Ішінара ғана келісіңіз.", "I|partly|agree|with|you.", W.agree, { extra: ["am"] }),
      ],
      fix: [
        fix("I am disagree with you.", ["I disagree with you."], /\bam disagree\b/, "Одно слово лишнее. || Бір сөз артық.", W.agree, "vocabulary"),
        fix("The main character is unhonest.", ["The main character is dishonest."], /\bunhonest\b/, "Измените приставку. || Сөз басындағы қосымшаны өзгертіңіз.", "honest → dishonest. || honest сөзінің қарсысы — dishonest.", "vocabulary"),
        fix("He was very unpatient.", ["He was very impatient."], /\bunpatient\b/, "Какая приставка перед p? || p әрпінің алдында қандай қосымша?", "Перед p — im-: impatient, impolite, impossible. || p әрпінің алдында im-: impatient, impolite, impossible.", "vocabulary"),
      ],
      talk: [
        talk("Think of the last film you saw. How was the ending?", "The ending was …", "The ending was unexpected and a bit sad, but I liked it.", 7, /\bending\b|\bend\b/, [rule(/\bwas (?:non|not|dis)-?expected\b/, "was unexpected", "un- + expected = unexpected. || Қарсы мағына: un- + expected.", "vocabulary")]),
        talk("“Horror films are the best films!” Do you agree?", "I agree / I disagree because …", "I disagree because horror films are unrealistic and too loud.", 7, /\b(agree|disagree)\b/, [rule(/\bI(?:'m| am) (not )?(agree|disagree)\b/, "I …agree", W.agree, "vocabulary")]),
        talk("Describe a bad character from a film or a book.", "He's / She's …", "He's dishonest and impatient, and he's impolite to everybody.", 7, undefined, [
          rule(/\bunhonest\b/, "dishonest", "honest → dishonest. || honest сөзінің қарсысы — dishonest.", "vocabulary"),
          rule(/\bun(patient|polite|possible)\b/, "im$1", "Перед p — im-. || p әрпінің алдында im-.", "vocabulary"),
        ]),
      ],
    },
  ),
  lesson(
    "PI-03-05",
    "Сегодня вы научитесь вместе выбирать, что смотреть: I'd rather…, I don't feel like… || Бүгін не көретінді бірге таңдауды үйренесіз: I'd rather…, I don't feel like…",
    [
      "Ну, что хотите посмотреть сегодня? || Сонымен, бүгін не көргілерің келеді?",
      "Я бы лучше посмотрела комедию. День был долгий. || Мен комедия көргенді қалар едім. Күн ұзақ болды.",
      "Есть новый ужастик… || Жаңа қорқынышты фильм бар…",
      "Мне не очень хочется ужастик. Извини! || Қорқынышты фильм көргім келмей тұр. Кешір!",
      "Посмотрим первую серию того казахстанского сериала? || Анау қазақ сериалының бірінші бөлімін көрейік пе?",
      "Хорошо, выбираем сериал! || Жарайды, сериалды таңдайық!",
    ],
    [
      "What do you fancy watching? :: Что вам хочется посмотреть? || Не көргіңіз келеді?",
      "I'd rather watch a comedy. :: Я бы лучше посмотрел(а) комедию. || Мен комедия көргенді қалар едім.",
      "I don't really feel like a horror film. :: Мне не очень хочется ужастик. || Қорқынышты фильм көргім келмей тұр.",
      "Shall we watch the first episode? :: Посмотрим первую серию? || Бірінші бөлімін көрейік пе?",
      "OK, let's go for the comedy. :: Хорошо, выбираем комедию. || Жарайды, комедияны таңдайық.",
    ],
    {
      understand: [
        q("Why does Madina want a comedy?", "She had a long day :: «It was a long day.»", "She loves the actor :: Она говорит о долгом дне. || Ол ұзақ күн туралы айтады.", "It's short :: Она говорит о долгом дне. || Ол ұзақ күн туралы айтады."),
        q("What film does Dana talk about first?", "A horror film :: «There's a new horror film…»", "A comedy :: Комедию хочет Мадина. || Комедияны Мадина қалайды.", "A sci-fi film :: Дана говорит об ужастике. || Дана қорқынышты фильм туралы айтады."),
        q("What do they choose?", "A Kazakh series :: «OK, let's go for the series!»", "The horror film :: Мадина его не хочет. || Мадина оны қаламайды.", "Nothing :: Они выбрали сериал. || Олар сериалды таңдады."),
      ],
      choose: [
        gap("Вы предпочитаете остаться дома. || Сіз үйде қалғанды жөн көресіз.", "I'd rather ___ at home.", `stay :: ${RATHER}`, `to stay :: ${RATHER}`, `staying :: ${RATHER}`),
        gap("Спросите, чего хочется другу. || Досыңыздың не қалайтынын сұраңыз.", "What do you fancy ___ tonight?", `doing :: ${FANCY}`, `to do :: ${FANCY}`, `do :: ${FANCY}`),
        gap("Сегодня не хочется готовить. || Бүгін тамақ пісіргіңіз келмейді.", "I don't feel like ___.", `cooking :: ${FEEL}`, `to cook :: ${FEEL}`, `cook :: ${FEEL}`),
        gap("Предложите начать. || Бастауды ұсыныңыз.", "___ we start the film?", "Shall :: Shall we…? — предложение. || Shall we…? — ұсыныс.", "Do :: Так вы спросите о привычке. || Бұлай әдет туралы сұрайсыз.", "Are :: start — глагол, а предлагают со Shall. || start — етістік, ұсыныс Shall сөзімен."),
      ],
      build: [
        build("Вы хотите чай, а не кофе. || Кофе емес, шай қалайсыз.", "I'd|rather|have|tea|than|coffee.", "I'd rather … than … || Салыстыру: I'd rather … than …", { extra: ["to"] }),
        build("Вежливо откажитесь от бега. || Жүгіруден сыпайы бас тартыңыз.", "I|don't|really|feel|like|running.", FEEL),
        build("Предложите заказать еду. || Тамақ алдыруды ұсыныңыз.", "Shall|we|order|some|food?", "Shall we + глагол? || Shall we + етістік?"),
      ],
      fix: [
        fix("I'd rather to watch a comedy.", ["I'd rather watch a comedy.", "I would rather watch a comedy."], /\brather to\b/, "Одно слово лишнее. || Бір сөз артық.", RATHER, "verb_form"),
        fix("What do you fancy to watch?", ["What do you fancy watching?"], /\bfancy to\b/, "После fancy нужна форма с -ing. || fancy сөзінен кейін -ing керек.", FANCY, "verb_form"),
        fix("I don't feel like to go out.", ["I don't feel like going out."], /\blike to go\b/, "После feel like нужна форма с -ing. || feel like сөзінен кейін -ing керек.", FEEL, "verb_form"),
      ],
      talk: [
        talk("It's Friday evening. What do you fancy doing?", "I fancy …ing / I'd rather …", "I fancy watching a comedy with my friends.", 5, /\b(fancy|rather|feel like)\b/, [
          rule(/\bfancy to (\w+)/, "fancy {$1:ing}", FANCY, "verb_form"),
          rule(/\brather to (\w+)/, "rather $1", RATHER, "verb_form"),
        ]),
        talk("“Let's watch a horror film!” You don't want to. What do you say?", "I don't really feel like … I'd rather …", "I don't really feel like a horror film. I'd rather watch a comedy.", 9, /\b(feel like|rather)\b/, [
          rule(/\bfeel like to (\w+)/, "feel like {$1:ing}", FEEL, "verb_form"),
          rule(/\brather to (\w+)/, "rather $1", RATHER, "verb_form"),
        ]),
        talk("Make a suggestion for tonight.", "Shall we …? / Let's go for …", "Shall we watch the first episode and order some food?", 5, /\b(shall we|let's|why do not we|how about)\b/, [rule(/\bshall we to\b/i, "shall we", "Shall we + глагол без to. || Shall we + to-сыз етістік.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-03-06",
    "Сегодня вы устроите киновечер: пригласите, договоритесь о еде и обсудите фильм. || Бүгін кино кешін өткізесіз: шақырасыз, тамақ туралы келісесіз және фильмді талқылайсыз.",
    [
      "В пятницу у меня киновечер! Приносить ничего не нужно. || Жұма күні менде кино кеші! Ештеңе әкелу міндетті емес.",
      "Сколько человек придёт? || Қанша адам келеді?",
      "Шесть. Сока у нас совсем мало, зато закусок много. || Алты. Шырын аз ғана, бірақ тіскебасар көп.",
      "Что смотрим? || Не көреміз?",
      "Дана хочет триллер, но я бы лучше посмотрела что-нибудь смешное. || Дана триллер қалайды, бірақ мен күлкілі бірдеңе көргенді қалар едім.",
      "Концовка была неожиданная! || Соңы күтпегендей болды!",
      "Согласна. Но насчёт музыки не согласна: слишком громкая. || Келісемін. Бірақ музыкасы туралы келіспеймін: тым қатты болды.",
    ],
    [
      "How many people are coming? :: Сколько человек придёт? || Қанша адам келеді?",
      "We've only got a little juice, but a lot of snacks. :: Сока у нас мало, зато закусок много. || Шырын аз ғана, бірақ тіскебасар көп.",
      "You don't have to bring anything. :: Приносить ничего не нужно. || Ештеңе әкелу міндетті емес.",
      "I'd rather watch something funny. :: Я бы лучше посмотрел(а) что-нибудь смешное. || Күлкілі бірдеңе көргенді қалар едім.",
      "The ending was unexpected, but I disagree about the music. :: Концовка была неожиданной, но насчёт музыки я не согласен (не согласна). || Соңы күтпегендей болды, бірақ музыкасы туралы келіспеймін.",
    ],
    {
      understand: [
        q("What must the guests bring?", "Nothing :: «You don't have to bring anything.»", "Snacks :: Закусок у Мадины много. || Мадинада тіскебасар көп.", "A film :: Приносить ничего не нужно. || Ештеңе әкелу керек емес."),
        q("What haven't they got much of?", "Juice :: «We've only got a little juice.»", "Snacks :: «…but a lot of snacks.»", "Chairs :: О стульях никто не говорит. || Орындық туралы ешкім айтпайды."),
        q("What didn't Dana like?", "The loud music :: «It was too loud.»", "The ending :: С этим она согласна. || Бұған ол келіседі.", "The snacks :: Она говорит о музыке. || Ол музыка туралы айтады."),
      ],
      choose: [
        gap("Подруга спрашивает, что принести. Ничего не нужно. || Құрбыңыз не әкелейін деп сұрайды. Ештеңе керек емес.", "You ___ bring anything.", `don't have to :: ${MUSTNT}`, `mustn't :: ${MUSTNT}`, "have to :: Так вы скажете, что нужно. || Бұл — керек деген сөз."),
        gap("Хотите что-то смешное. || Күлкілі бірдеңе қалайсыз.", "I'd rather watch ___.", "something funny :: something + какое. || something + қандай.", "funny something :: Сначала something. || Алдымен something.", "something fun of :: of не нужно. || of керек емес."),
        gap("Мороженое почти закончилось. || Балмұздақ бітуге жақын.", "There's only ___ ice cream left.", `a little :: ${W.much}`, `a few :: ${W.much}`, `many :: ${W.much}`),
        gap("У вас другое мнение об актёре. || Актёр туралы пікіріңіз басқа.", "I ___ about the actor.", `disagree :: ${W.agree}`, `'m disagree :: ${W.agree}`, `'m not agree :: ${W.agree}`),
      ],
      build: [
        build("Спросите, сколько пицц заказать. || Қанша пицца алдыру керек екенін сұраңыз.", "How|many|pizzas|do|we|need?", W.many, { extra: ["much"] }),
        build("Скажите, что лучше пойдёте домой. || Үйге қайтқанды жөн көретініңізді айтыңыз.", "I'm tired.|I'd|rather|go|home|now.", RATHER),
        build("Оцените фильм. || Фильмге баға беріңіз.", "The film|was|good,|but|the ending|was|unrealistic.", "Сначала плюс, потом but и минус. || Алдымен жақсы жағы, содан кейін but және кемшілігі.", { also: ["The ending was unrealistic but the film was good", "The film was unrealistic but the ending was good", "The ending was good but the film was unrealistic"] }),
      ],
      fix: [
        fix("You mustn't bring food. We've got a lot.", ["You don't have to bring food. We've got a lot.", "You needn't bring food. We've got a lot.", "You don't have to bring food. We have got a lot."], /\bmust not\b/, "Приносить можно, просто не нужно. || Әкелуге болады, бірақ керек емес.", MUSTNT, "modals"),
        fix("How many juice have we got?", ["How much juice have we got?"], /\bmany juice\b/, "Сок не считают. || Шырын саналмайды.", W.much, "quantity"),
        fix("I'm not agree about the music.", ["I don't agree about the music.", "I disagree about the music."], /\bam not agree\b/, "agree — глагол. Какое «не» ему нужно? || agree — етістік. Оған қандай болымсыздық керек?", W.agree, "vocabulary"),
      ],
      talk: [
        talk("Invite me to a movie night. When is it? What must I bring?", "I'm having a movie night on … You don't have to …", "I'm having a movie night on Saturday. You don't have to bring anything.", 10, /\bmovie night\b|\bhave to\b/, [rule(/\bmust to (\w+)/, "must $1", W.must, "modals")]),
        talk("What food and drinks have you got?", "We've got a lot of … and a little …", "We've got a lot of popcorn and a few biscuits, but only a little juice.", 9, /\b(a lot of|a few|a little|much|many|some)\b/, [
          rule(/\ba little (snacks|biscuits|apples|sandwiches|pizzas|nuts|sweets)\b/, "a few $1", W.many, "quantity"),
          rule(/\ba few (juice|tea|water|popcorn|cheese|cola|ice cream)\b/, "a little $1", W.much, "quantity"),
        ]),
        talk("The film is over. What did you think of it? Do you agree with me: it was too long?", "I agree, but … / I disagree …", "I agree, but the ending was unexpected and the actors were great.", 8, /\b(agree|disagree)\b/, [rule(/\bI(?:'m| am) (not )?(agree|disagree)\b/, "I …agree", W.agree, "vocabulary")]),
      ],
    },
  ),
];
