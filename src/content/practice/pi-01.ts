import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const HOW = "How + прилагательное: How funny! || How + сын есім: How funny!";
const SO = "В прошлом: was / were. || Өткен шақта: was / were.";

/** Pre-Intermediate, topic 1 «Feelings and Stories». */
export const PI_01 = [
  lesson(
    "PI-01-01",
    "Сегодня вы научитесь рассказывать, что чувствовали: a bit nervous, extremely nervous, relieved, delighted. || Бүгін не сезгеніңізді айтуды үйренесіз: a bit nervous, extremely nervous, relieved, delighted.",
    [
      "Ну как прошло собеседование для Манчестера? || Манчестерге арналған сұхбат қалай өтті?",
      "Перед ним я ужасно нервничала. Руки были холодные! || Оның алдында қатты қобалжыдым. Қолдарым мұздап кетті!",
      "А во время собеседования? || Ал сұхбат кезінде ше?",
      "Сначала немного волновалась, но преподаватели были добрые. || Басында сәл уайымдадым, бірақ оқытушылар мейірімді болды.",
      "А что ты почувствовала, когда тебе позвонили? || Саған қоңырау шалғанда не сезіндің?",
      "Я была в восторге, что меня взяли! А мама почувствовала облегчение. || Мені қабылдағанда қатты қуандым! Ал анамның көңілі орнына түсті.",
    ],
    [
      "I was a bit nervous. :: Я немного нервничал(а). || Сәл қобалжыдым.",
      "I was delighted when I got the place. :: Я был(а) в восторге, когда меня взяли. || Мені қабылдағанда қатты қуандым.",
      "How did you feel? :: Что вы почувствовали? || Не сезіндіңіз?",
      "I felt relieved. :: Я почувствовал(а) облегчение. || Көңілім орнына түсті.",
      "Why were you upset? :: Почему вы расстроились? || Неге ренжідіңіз?",
    ],
    {
      understand: [
        q("How did Dana feel before the interview?", "Extremely nervous :: «I was extremely nervous before it.»", "Relaxed :: «My hands were cold!» — спокойной она не была. || «My hands were cold!» — сабырлы болған жоқ.", "Bored :: Она очень нервничала. || Ол қатты қобалжыды."),
        q("What were the teachers like?", "Kind :: «The teachers were kind.»", "Angry :: Наоборот, добрые. || Керісінше, мейірімді.", "Late :: Об этом Дана не говорит. || Дана бұл туралы айтпайды."),
        q("How did Dana's mum feel at the end?", "Relieved :: «And Mum felt relieved.»", "Upset :: relieved — «гора с плеч». || relieved — «иығынан жүк түскендей».", "Nervous :: Всё уже закончилось хорошо. || Бәрі жақсы аяқталды."),
      ],
      choose: [
        gap("Волнение совсем небольшое. || Қобалжу өте аз.", "I was ___ nervous.", "a bit :: a bit — немного. || a bit — сәл.", "extremely :: extremely — ужасно, очень сильно. || extremely — өте қатты.", "really :: really — по-настоящему сильно. || really — шынымен қатты."),
        gap("Экзамен позади, и всё хорошо. || Емтихан бітті, бәрі жақсы.", "I felt so ___!", "relieved :: relieved — облегчение после волнения. || relieved — уайымнан кейінгі жеңілдік.", "upset :: upset — расстроен(а). || upset — көңілі түскен.", "anxious :: anxious — тревожно. || anxious — мазасыз."),
        gap("Спросите друга о чувствах вчера. || Досыңыздан кеше не сезінгенін сұраңыз.", "How did you ___?", `feel :: ${W.did}`, `felt :: ${W.did}`, `feeling :: ${W.did}`),
        gap("Подруга вчера плакала. Спросите почему. || Құрбыңыз кеше жылады. Себебін сұраңыз.", "Why ___ upset?", `were you :: ${W.ask}`, `you were :: ${W.ask}`, "did you :: upset — прилагательное, нужно were. || upset — сын есім, were керек."),
      ],
      build: [
        build("Расскажите о первом дне на работе. || Жұмыстағы бірінші күніңіз туралы айтыңыз.", "I|was|extremely|nervous|on|my first|day.", "extremely стоит перед прилагательным. || extremely сын есімнің алдында тұрады.", { also: ["On my first day I was extremely nervous"] }),
        build("Вы получили подарок и обрадовались. || Сыйлық алып, қатты қуандыңыз.", "I|was|delighted|when|I|got|the present.", "Обе части в прошлом. || Екі бөлігі де өткен шақта.", { also: ["When I got the present I was delighted"], extra: ["get"] }),
        build("Спросите, почему он злился. || Неге ашуланғанын сұраңыз.", "Why|was|he|so|angry?", W.ask),
      ],
      fix: [
        fix("How did you felt?", ["How did you feel?"], /\bfelt\b/, "Измените последнее слово. || Соңғы сөзді өзгертіңіз.", W.did, "questions"),
        fix("I felt myself happy.", ["I felt happy."], /\bmyself\b/, "Одно слово лишнее. || Бір сөз артық.", "feel + прилагательное, без myself. || feel + сын есім, myself-сіз.", "pronouns"),
        fix("I was nervous a bit.", ["I was a bit nervous."], /\bnervous a bit\b/, "Куда поставить a bit? || a bit қайда тұруы керек?", "a bit, really, extremely — перед прилагательным. || a bit, really, extremely — сын есімнің алдында.", "word_order"),
      ],
      talk: [
        talk("When were you very nervous? What happened?", "I was really / extremely nervous before …", "I was extremely nervous before my driving test, but I passed it.", 8, /\bnervous\b|\banxious\b/, [rule(/\b(nervous|happy|sad|tired|angry) a bit\b/, "a bit $1", W.order, "word_order")]),
        talk("When did you last feel relieved?", "I felt relieved when …", "I felt relieved when my son called me from the train.", 7, /\brelieved\b/, [rule(/\bfelt myself\b/, "felt", "feel + прилагательное, без myself. || feel + сын есім, myself-сіз.", "pronouns")]),
        talk("What good news did you get this year? How did you feel?", "I was delighted when …", "I was delighted when my sister had a baby.", 7, /\b(delighted|happy|excited|glad)\b/, [rule(/\bI (delighted|happy|nervous|excited|relieved|upset)\b/, "I was $1", SO, "to_be")]),
      ],
    },
  ),
  lesson(
    "PI-01-02",
    "Сегодня вы перестанете путать I'm bored и I'm boring: чувства и вещи, которые их вызывают. || Бүгін I'm bored пен I'm boring дегенді шатастырмайтын боласыз: сезім және оны тудыратын нәрсе.",
    [
      "Дэвид, мне скучно. Этот зал скучный. || Дэвид, ішім пысты. Бұл зал қызықсыз.",
      "Скучный? Он потрясающий! Мне очень интересно древнее золото. || Қызықсыз? Бұл ғажап! Маған ежелгі алтын өте қызық.",
      "Тебе всё интересно. || Саған бәрі қызық.",
      "Мам, ты устала? || Анашым, шаршадыңыз ба?",
      "Немного. Перелёт был очень утомительный. || Сәл. Ұшу өте шаршатты.",
      "Но день был по-настоящему захватывающий! || Бірақ күн шынымен қызықты болды!",
    ],
    [
      "I'm bored. :: Мне скучно. || Ішім пысты.",
      "The film was boring. :: Фильм был скучный. || Фильм қызықсыз болды.",
      "I'm interested in history. :: Мне интересна история. || Мен тарихқа қызығамын.",
      "Are you interested in art? :: Вы интересуетесь искусством? || Өнерге қызығасыз ба?",
      "It was a really exciting match. :: Это был очень захватывающий матч. || Матч өте қызықты болды.",
    ],
    {
      understand: [
        q("How does Helen feel in the museum?", "Bored :: «David, I'm bored.»", "Excited :: Интересно Дэвиду, а не ей. || Қызық Дэвидке, оған емес.", "Angry :: Она говорит, что ей скучно. || Ол іші пысқанын айтады."),
        q("What is David interested in?", "Old gold :: «I'm really interested in old gold.»", "Flights :: О перелёте говорит Хелен. || Ұшу туралы Хелен айтады.", "Nothing :: «You're interested in everything.»"),
        q("Why is Helen tired?", "The flight was tiring :: «The flight was very tiring.»", "She didn't eat :: О еде никто не говорит. || Тамақ туралы ешкім айтпайды.", "She worked all day :: Она устала от перелёта. || Ол ұшудан шаршады."),
      ],
      choose: [
        gap("Что вы чувствуете на долгой лекции? || Ұзақ дәрісте не сезесіз?", "I'm ___. When can we go?", `bored :: ${W.ed}`, "boring :: Так вы скажете «я скучный человек»! || Бұлай «мен қызықсыз адаммын» деген болып шығады!", "bore :: Нужно прилагательное bored. || bored сын есімі керек."),
        gap("Какая была поездка? || Сапар қандай болды?", "The journey was really ___.", `tiring :: ${W.ing}`, "tired :: Поездка не чувствует усталости! || Сапар шаршамайды ғой!", "tire :: Нужно прилагательное tiring. || tiring сын есімі керек."),
        gap("Ваш интерес — космос. || Сізді ғарыш қызықтырады.", "I'm interested ___ space.", "in :: interested in. || interested сөзімен in.", "about :: После interested нужно in. || interested сөзінен кейін in керек.", "on :: После interested нужно in. || interested сөзінен кейін in керек."),
        gap("Дети ждут праздника. || Балалар мерекені күтіп жүр.", "The children are so ___!", `excited :: ${W.ed}`, "exciting :: exciting — о празднике, а о детях excited. || exciting — мереке туралы, ал балалар туралы excited.", "interesting :: Так вы опишете интересных детей. || Бұл — балалар қызықты деген сөз."),
      ],
      build: [
        build("Расскажите, чем интересуется ваш сын. || Ұлыңыз неге қызығатынын айтыңыз.", "My son|is|interested|in|old|cars.", "interested in + что. || interested in + не.", { extra: ["interesting"] }),
        build("Опишите вчерашнюю игру. || Кешегі ойынды сипаттаңыз.", "It|was|a|really|exciting|game.", "a + really + прилагательное + предмет. || a + really + сын есім + зат."),
        build("Спросите новых знакомых о музыке. || Жаңа таныстарыңыздан музыка туралы сұраңыз.", "Are|you|interested|in|music?", W.ask),
      ],
      fix: [
        fix("I'm boring in this class.", ["I'm bored in this class.", "I am bored in this class."], /\bboring\b/, "Вы хотите сказать, что вам скучно. || Сіз ішіңіз пысқанын айтқыңыз келеді.", W.ed, "vocabulary"),
        fix("I'm interesting in history.", ["I'm interested in history.", "I am interested in history."], /\binteresting\b/, "Что чувствуете вы: -ed или -ing? || Сіз не сезесіз: -ed пе, -ing бе?", W.ed, "vocabulary"),
        fix("The film was very bored.", ["The film was very boring."], /\bbored\b/, "Фильм не чувствует. Какой он? || Фильм сезбейді. Ол қандай?", W.ing, "vocabulary"),
      ],
      talk: [
        talk("What are you interested in?", "I'm interested in …", "I'm interested in history and I often watch films about it.", 6, /\binterested in\b/, [
          rule(/\bI(?:'m| am) (very |really |so )?interesting (in|about|to)\b/, "I'm $1interested in", W.ed, "vocabulary"),
          rule(/\binterested (?:about|on|to|for) (?!learn|know|hear|see|read)/, "interested in ", "interested in. || interested сөзімен in.", "prepositions"),
        ]),
        talk("What film or book was boring for you?", "… was boring because …", "The last film I saw was boring because nothing happened.", 7, /\bboring\b|\bbored\b/, [rule(/\b(film|book|movie|lesson|story|match|party|series) (was|is) (very |really |so |a bit )?bored\b/, "$1 $2 $3boring", W.ing, "vocabulary")]),
        talk("Tell me about an exciting or a tiring day.", "It was a really … day because …", "It was a really tiring day because we moved to a new flat.", 9, /\b\w+ing (day|trip|weekend|week|journey)\b|\bday\b/, [rule(/\bI (was|am) (very |really |so )?tiring\b/, "I $1 $2tired", W.ed, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-01-03",
    "Сегодня вы научитесь расспрашивать о поездке: куда, с кем, на сколько и как всё прошло. || Бүгін сапар туралы сұрауды үйренесіз: қайда, кіммен, қанша уақытқа және қалай өтті.",
    [
      "Куда ты ездил в прошлые выходные? || Өткен демалыста қайда бардың?",
      "Мы ездили в Бурабай. || Біз Бурабайға бардық.",
      "С кем ты ездил? || Кіммен бардың?",
      "С тремя друзьями с работы. || Жұмыстағы үш досыммен.",
      "Сколько вы там пробыли? || Онда қанша болдыңдар?",
      "Два дня. Мы спали в палатке. || Екі күн. Шатырда ұйықтадық.",
      "А погода какая была? || Ауа райы қандай болды?",
      "Холодно! Я почти не спал. || Суық! Мен көп ұйықтаған жоқпын.",
      "Тебе понравилось? || Саған ұнады ма?",
      "Да, понравилось. Было потрясающе. || Иә, ұнады. Керемет болды.",
    ],
    [
      "Where did you go last weekend? :: Куда вы ездили в прошлые выходные? || Өткен демалыста қайда бардыңыз?",
      "Who did you go with? :: С кем вы ездили? || Кіммен бардыңыз?",
      "How long did you stay there? :: Сколько вы там пробыли? || Онда қанша болдыңыз?",
      "How was the trip? :: Как прошла поездка? || Сапар қалай өтті?",
      "Did you enjoy it? :: Вам понравилось? || Сізге ұнады ма?",
      "I didn't sleep much. :: Я мало спал(а). || Көп ұйықтаған жоқпын.",
    ],
    {
      understand: [
        q("Who went to Burabay with Timur?", "Friends from work :: «With three friends from work.»", "His parents :: Он ездил с друзьями. || Ол достарымен барды.", "Dana :: Дана только расспрашивает. || Дана тек сұрап отыр."),
        q("Where did they sleep?", "In a tent :: «We slept in a tent.»", "In a hotel :: Они были в палатке. || Олар шатырда болды.", "In a car :: Они были в палатке. || Олар шатырда болды."),
        q("What was the problem?", "It was cold at night :: «Cold! I didn't sleep much.»", "The food was bad :: О еде Тимур не говорит. || Тимур тамақ туралы айтпайды.", "It was too short :: Он говорит о холоде. || Ол суық туралы айтады."),
      ],
      choose: [
        gap("Спросите о прошлом отпуске. || Өткен демалыс туралы сұраңыз.", "Where did you ___?", `go :: ${W.did}`, `went :: ${W.did}`, `going :: ${W.did}`),
        gap("Узнайте о погоде. || Ауа райын біліңіз.", "How ___ the weather?", "was :: С was вопрос без did: How was…? || was сөзімен сұрақ did-сіз: How was…?", "did :: did — для глаголов, а погода «была»: was. || did — етістікке, ал ауа райы «болды»: was.", "were :: Погода одна: was. || Ауа райы біреу: was."),
        gap("Вы не нашли отель. || Сіз қонақүйді таппадыңыз.", "We didn't ___ the hotel.", `find :: ${W.didnt}`, `found :: ${W.didnt}`, `finding :: ${W.didnt}`),
        gap("Спросите о компании в поездке. || Сапарда кіммен болғанын сұраңыз.", "Who did you travel ___?", "with :: with стоит в конце вопроса. || with сұрақтың соңында тұрады.", "– :: Без with непонятно: «кого ты путешествовал»? || with-сіз түсініксіз.", "by :: by — о транспорте: by train. || by — көлік туралы: by train."),
      ],
      build: [
        build("Спросите, сколько они пробыли у бабушки. || Әжелерінде қанша болғанын сұраңыз.", "How long|did|they|stay|with|their|grandma?", W.ask, { extra: ["stayed"] }),
        build("Спросите, с кем она ходила в кино. || Киноға кіммен барғанын сұраңыз.", "Who|did|she|go|to the cinema|with?", "with стоит в конце. || with соңында тұрады."),
        build("Скажите, что ничего не купили. || Ештеңе сатып алмағаныңызды айтыңыз.", "We|didn't|buy|anything|at|the market.", W.didnt, { also: ["At the market we didn't buy anything"] }),
      ],
      fix: [
        fix("Where you went last weekend?", ["Where did you go last weekend?"], /\byou went\b/, "Нужно did. Что тогда станет с went? || did керек. Сонда went қалай өзгереді?", W.ask, "questions"),
        fix("Did you enjoyed it?", ["Did you enjoy it?"], /\benjoyed\b/, "Прошедшее время уже есть в did. || Өткен шақ did сөзінде тұр.", W.did, "questions"),
        fix("How did the weather was?", ["How was the weather?", "What was the weather like?"], /\bdid the weather\b/, "С was слово did не нужно. || was сөзімен did керек емес.", "How was…? — без did. || How was…? — did-сіз.", "questions"),
      ],
      talk: [
        talk("Where did you go on your last trip? Who did you go with?", "I went to … with …", "I went to Turkistan with my parents and my little sister.", 7, /\bwent\b/, [rule(/\bI goed\b/, "I went", "go → went. || go сөзінің өткен шағы — went.", "tenses")]),
        talk("How long did you stay? How was it?", "We stayed there for … It was …", "We stayed there for three days. It was hot, but the city was beautiful.", 9, /\bstayed\b|\bwas\b|\bdays?\b/),
        talk("Now ask me two questions about my last weekend.", "Where did you …? Did you …?", "Where did you go last weekend? Did you have a good time?", 8, /\bdid you\b/, [
          rule(/(?:^|[.?!] )(where|what|how|who) you (went|did|saw|ate|bought|met|stayed)\b/i, "$1 did you …", W.ask, "questions"),
          rule(/\bdid you (enjoyed|liked|stayed|visited|watched|played|cooked|worked)\b/i, "did you …", W.did, "questions"),
        ]),
      ],
    },
  ),
  lesson(
    "PI-01-04",
    "Сегодня вы научитесь рассказывать о небольшой травме и спрашивать: What happened? Does it hurt? || Бүгін шағын жарақат туралы айтуды және сұрауды үйренесіз: What happened? Does it hurt?",
    [
      "Эрик! Что у тебя с рукой? || Эрик! Қолыңа не болды?",
      "Я упал с лошади на Алтае. || Алтайда аттан құлап қалдым.",
      "О нет! Болит? || Ойбай! Ауырып тұр ма?",
      "Ещё немного болит. Я повредил запястье. || Әлі сәл ауырады. Білегімді жарақаттап алдым.",
      "Ты был у врача? || Дәрігерге бардың ба?",
      "Да. Перелома нет. С лошадью тоже всё хорошо! || Иә. Сынбаған. Ат та аман!",
    ],
    [
      "What happened? :: Что случилось? || Не болды?",
      "I fell off my bike. :: Я упал(а) с велосипеда. || Велосипедтен құлап қалдым.",
      "I cut my finger. :: Я порезал(а) палец. || Саусағымды кесіп алдым.",
      "Does it hurt? :: Болит? || Ауырып тұр ма?",
      "It still hurts a bit. :: Ещё немного болит. || Әлі сәл ауырады.",
      "Did you go to the doctor? :: Вы были у врача? || Дәрігерге бардыңыз ба?",
    ],
    {
      understand: [
        q("What did Erik fall off?", "A horse :: «I fell off a horse in the Altai.»", "A bike :: Эрик упал с лошади. || Эрик аттан құлады.", "A chair :: Эрик упал с лошади. || Эрик аттан құлады."),
        q("What did he hurt?", "His wrist :: «I hurt my wrist.»", "His leg :: Дана спрашивает о руке. || Дана қолы туралы сұрайды.", "His head :: Он повредил запястье. || Ол білегін жарақаттады."),
        q("Is his hand broken?", "No :: «It isn't broken.»", "Yes, it is :: «It isn't broken» — не сломана. || «It isn't broken» — сынбаған.", "The doctor doesn't know :: Врач уже посмотрел. || Дәрігер қарап шықты."),
      ],
      choose: [
        gap("У друга повязка на ноге. Спросите. || Досыңыздың аяғы таңулы. Сұраңыз.", "What ___?", "happened :: Что случилось? Здесь без did. || Не болды? Мұнда did-сіз.", "did happen :: What — это и есть подлежащее, did не нужно. || What — бастауыштың өзі, did керек емес.", "was happened :: happen без was. || happen was-сыз."),
        gap("Вы упали с лестницы. || Баспалдақтан құладыңыз.", "I ___ off the ladder.", "fell :: fall → fell. || fall сөзінің өткен шағы — fell.", "falled :: fall — неправильный глагол: fell. || fall — бұрыс етістік: fell.", "felt :: felt — это «чувствовал» (feel). || felt — «сезіндім» (feel)."),
        gap("Вы готовили и обожглись. || Тамақ пісіріп жатып күйіп қалдыңыз.", "I burnt ___ hand.", "my :: О своём теле: my hand. || Өз денеміз туралы: my hand.", "the :: О своём теле говорят my. || Өз денеміз туралы my деп айтады.", "me :: Чей? — my. || Кімнің? — my."),
        gap("Спросите, болит ли. || Ауырып тұрғанын сұраңыз.", "___ it hurt?", "Does :: hurt — глагол, вопрос с does. || hurt — етістік, сұрақ does сөзімен.", "Is :: hurt — глагол, нужно Does. || hurt — етістік, Does керек.", "Do :: it → Does. || it сөзімен Does."),
      ],
      build: [
        build("Расскажите врачу, что случилось. || Дәрігерге не болғанын айтыңыз.", "I|fell|off|my|bike|yesterday.", "fall off — упасть с чего-то. || fall off — бір нәрседен құлау.", { also: ["Yesterday I fell off my bike"] }),
        build("Спросите, ходил ли он к врачу. || Дәрігерге барғанын сұраңыз.", "Did|you|go|to|the|doctor?", W.did, { extra: ["went"] }),
        build("Прошла неделя, но рука болит. || Бір апта өтті, бірақ қол әлі ауырады.", "My hand|still|hurts|a bit|in the morning.", "still стоит перед глаголом. || still етістіктің алдында тұрады.", { also: ["In the morning my hand still hurts a bit"] }),
      ],
      fix: [
        fix("What was happened?", ["What happened?"], /\bwas\b/, "Одно слово лишнее. || Бір сөз артық.", "What happened? — без was и did. || What happened? — was және did-сіз.", "questions"),
        fix("I falled from my bike.", ["I fell off my bike."], /\bfalled\b/, "Вспомните прошедшее время fall. И с велосипеда — off. || fall сөзінің өткен шағын еске түсіріңіз. Велосипедтен — off.", "fall → fell; fall off. || fall сөзінің өткен шағы — fell; fall off.", "tenses"),
        fix("Is it hurt?", ["Does it hurt?"], /^is it\b/, "hurt — глагол. С чего начать вопрос? || hurt — етістік. Сұрақ неден басталады?", "Does it hurt? — hurt это глагол. || Does it hurt? — hurt етістік.", "questions"),
      ],
      talk: [
        talk("Did you ever hurt yourself? What happened?", "I fell off … / I cut my …", "I fell off my bike when I was ten and hurt my knee.", 8, /\b(fell|cut|hurt|burnt|burned|broke)\b/, [
          rule(/\bfalled\b/, "fell", "fall → fell. || fall сөзінің өткен шағы — fell.", "tenses"),
          rule(/\b(cut|hurt|broke|burnt|burned) the (finger|hand|leg|arm|knee|foot|head|wrist|back)\b/, "$1 my $2", "О своём теле: my. || Өз денеміз туралы: my.", "articles"),
        ]),
        talk("Did you go to the doctor? What did they say?", "Yes, I did. / No, I didn't. …", "Yes, I did. The doctor said it wasn't broken.", 6, undefined, [rule(/\b(?:went|go) to doctor\b/, "went to the doctor", "go to the doctor — с the. || go to the doctor — the-пен.", "articles")]),
        talk("Your friend has a bandage on her hand. Ask her two questions.", "What happened? Does it …?", "What happened to your hand? Does it hurt?", 7, /\bwhat happened\b|\bdoes it hurt\b/, [rule(/\bis it hurts?\b/i, "does it hurt", "hurt — глагол: Does it hurt? || hurt — етістік: Does it hurt?", "questions")]),
      ],
    },
  ),
  lesson(
    "PI-01-05",
    "Сегодня вы научитесь слушать историю так, чтобы её хотелось продолжать: Really? How funny! What happened next? || Бүгін әңгімені қызыға тыңдауды үйренесіз: Really? How funny! What happened next?",
    [
      "Не поверишь! На лекции я подняла руку и сказала: «Мам, можно вопрос?» || Сенбейсің! Дәрісте қол көтеріп: «Анашым, сұрақ қойсам бола ма?» дедім.",
      "Нет! Как неловко! || Жоқ! Қандай ұят!",
      "Все засмеялись. || Бәрі күлді.",
      "И что ты сделала? || Сонда не істедің?",
      "Сказала: «Извините, профессор!» — и покраснела. || «Кешіріңіз, профессор!» дедім де, қызарып кеттім.",
      "Звучит ужасно! А что было дальше? || Сұмдық екен! Содан кейін не болды?",
      "В конце концов профессор тоже засмеялся. || Соңында профессор да күлді.",
    ],
    [
      "How embarrassing! :: Как неловко! || Қандай ұят!",
      "Really? What happened next? :: Правда? И что было дальше? || Шынымен бе? Содан кейін не болды?",
      "So what did you do? :: И что вы сделали? || Сонда не істедіңіз?",
      "That sounds scary. :: Звучит страшно. || Қорқынышты екен.",
      "In the end, everything was OK. :: В конце концов всё было хорошо. || Соңында бәрі жақсы болды.",
    ],
    {
      understand: [
        q("What did Madina call the professor?", "Mum :: «Mum, can I ask a question?»", "Dana :: Она сказала Mum. || Ол Mum деді.", "Sir :: Она сказала Mum. || Ол Mum деді."),
        q("What did the other students do?", "They laughed :: «Everyone laughed.»", "They left :: Все засмеялись. || Бәрі күлді.", "They were angry :: Все засмеялись. || Бәрі күлді."),
        q("Was the professor angry in the end?", "No, the professor laughed :: «In the end, the professor laughed too.»", "Yes, very angry :: Профессор тоже засмеялся. || Профессор да күлді.", "We don't know :: Мадина рассказывает об этом в конце. || Мадина мұны соңында айтады."),
      ],
      choose: [
        gap("Подруга уронила торт при гостях. || Құрбыңыз қонақтардың алдында тортты түсіріп алды.", "___ embarrassing!", `How :: ${HOW}`, `What :: ${HOW}`, `So what :: ${HOW}`),
        gap("Друг рассказывает о ночи в лесу. || Досыңыз ормандағы түн туралы айтып отыр.", "That sounds ___!", "scary :: sounds + прилагательное. || sounds + сын есім.", "like scary :: like — только перед предметом: like a nightmare. || like — тек зат есімнің алдында: like a nightmare.", "scared :: scared — о человеке, а история scary. || scared — адам туралы, ал оқиға scary."),
        gap("Закончите историю. || Әңгімені аяқтаңыз.", "___ the end, we found the keys.", "In :: in the end — в конце концов. || in the end — ақыр соңында.", "At :: at the end — в конце чего-то: at the end of the film. || at the end — бір нәрсенің соңында: at the end of the film.", "On :: Нужно in the end. || in the end керек."),
        gap("Вам интересно продолжение. || Жалғасы сізге қызық.", "Really? What ___ next?", "happened :: What happened? — без did. || What happened? — did-сіз.", "did happen :: Здесь без did. || Мұнда did-сіз.", "happen :: История в прошлом: happened. || Оқиға өткенде болған: happened."),
      ],
      build: [
        build("Спросите, что он сделал дальше. || Содан кейін не істегенін сұраңыз.", "So|what|did|you|do|then?", W.ask, { extra: ["did you"], also: ["So then what did you do"] }),
        build("Закончите историю о потерянной собаке. || Жоғалған ит туралы әңгімені аяқтаңыз.", "In the end,|the dog|came|home|alone.", "In the end стоит в начале. || In the end басында тұрады.", { also: ["The dog came home alone in the end"] }),
        build("Отзовитесь на рассказ о концерте. || Концерт туралы әңгімеге жауап беріңіз.", "That|sounds|like|a great|evening!", "sounds like + предмет. || sounds like + зат есім."),
      ],
      fix: [
        fix("What embarrassing!", ["How embarrassing!"], /^what\b/, "Измените первое слово. || Бірінші сөзді өзгертіңіз.", HOW, "vocabulary"),
        fix("So what you did?", ["So what did you do?", "What did you do?"], /\byou did\b/, "Поставьте did перед you. А в конце do. || did сөзін you алдына қойыңыз. Соңында do.", W.ask, "questions"),
        fix("It sounds like scary.", ["It sounds scary.", "That sounds scary."], /\blike scary\b/, "Одно слово лишнее. || Бір сөз артық.", "sounds + прилагательное; sounds like + предмет. || sounds + сын есім; sounds like + зат есім.", "vocabulary"),
      ],
      talk: [
        talk("I called my teacher “Mum” in front of the class! What do you say?", "How …! What happened next?", "How embarrassing! What did you do? What happened next?", 6, /\bhow \w+|\bwhat happened\b|\bsounds\b/, [rule(/\bwhat (embarrassing|funny|scary|awful|interesting|annoying)\b(?! \w)/i, "how $1", HOW, "vocabulary")]),
        talk("Tell me a funny or embarrassing story in two sentences.", "One day I … Everyone …", "One day I went to work in two different shoes. Everyone laughed at me.", 10, undefined, [rule(/\bI (was )?embarrassing\b/, "I was embarrassed", W.ed, "vocabulary")]),
        talk("How did your story end?", "In the end, …", "In the end, my friend gave me her shoes and we laughed.", 7, /\bin the end\b/, [rule(/\bat the end,/i, "in the end,", "in the end — в конце концов. || in the end — ақыр соңында.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-01-06",
    "Сегодня вы расскажете о худшем дне — и всё, что учили в этой теме, пригодится. || Бүгін ең сәтсіз күн туралы айтасыз — осы тақырыпта үйренгеннің бәрі керек болады.",
    [
      "Вчера был худший день в жизни. || Кеше өмірімдегі ең сәтсіз күн болды.",
      "Правда? Что случилось? || Шынымен бе? Не болды?",
      "Я опоздал на поезд в Караганду. Телефон разрядился, и будильника не было. || Қарағандыға баратын пойыздан қалып қойдым. Телефонымның заряды бітіп, оятқыш соқпады.",
      "Как обидно! И что ты сделал? || Қандай өкінішті! Сонда не істедің?",
      "Поехал на автобусе. Это была ужасно утомительная поездка. || Автобуспен кеттім. Өте шаршататын жол болды.",
      "А встреча? || Ал кездесу ше?",
      "Я опоздал на час. Мне было очень неловко. || Бір сағат кешіктім. Қатты ұялдым.",
      "Ты позвонил начальнику? || Бастығыңа қоңырау шалдың ба?",
      "С разряженным телефоном? Нет! В итоге встреча всё равно была онлайн. || Өшіп қалған телефонмен бе? Жоқ! Соңында кездесу бәрібір онлайн өтті.",
    ],
    [
      "Yesterday I missed my train. :: Вчера я опоздал(а) на поезд. || Кеше пойыздан қалып қойдым.",
      "I was really annoyed because my phone was dead. :: Я был(а) очень раздражён(а), потому что телефон разрядился. || Телефонымның заряды бітіп қалғандықтан, қатты ашуландым.",
      "It was an extremely tiring day. :: Это был ужасно утомительный день. || Өте шаршататын күн болды.",
      "Did you call anyone? :: Вы кому-нибудь позвонили? || Біреуге қоңырау шалдыңыз ба?",
      "In the end, I got home at midnight. :: В итоге я добрался (добралась) домой в полночь. || Соңында үйге түн ортасында жеттім.",
    ],
    {
      understand: [
        q("Why did Timur miss the train?", "There was no alarm :: «My phone was dead, so there was no alarm.»", "The train was early :: Проблема была с телефоном. || Мәселе телефонда болды.", "He lost his ticket :: О билете он не говорит. || Ол билет туралы айтпайды."),
        q("How did he get to Karaganda?", "By bus :: «I took a bus.»", "By taxi :: Он поехал на автобусе. || Ол автобуспен барды.", "He didn't go :: Он доехал, но опоздал на час. || Ол жетті, бірақ бір сағат кешікті."),
        q("What was funny in the end?", "The meeting was online :: «The meeting was online anyway.»", "The boss was late too :: Встреча была онлайн. || Кездесу онлайн өтті.", "It was Sunday :: Встреча была онлайн. || Кездесу онлайн өтті."),
      ],
      choose: [
        gap("Вы пришли на вокзал поздно. || Вокзалға кеш келдіңіз.", "I ___ my train.", "missed :: miss a train — опоздать на поезд. || miss a train — пойыздан қалу.", "lost :: lost — потерял вещь. || lost — зат жоғалттым.", "was late :: late to или late for, но не late my train. || late for болады, бірақ late my train емес."),
        gap("Какой был день? || Күн қандай болды?", "It was an extremely ___ day.", `tiring :: ${W.ing}`, `tired :: ${W.ing}`, "tire :: Нужно прилагательное tiring. || tiring сын есімі керек."),
        gap("Что вы почувствовали, когда опоздали? || Кешіккенде не сезіндіңіз?", "I was really ___.", `embarrassed :: ${W.ed}`, "embarrassing :: Неловкая ситуация — embarrassing, а вы embarrassed. || Ыңғайсыз жағдай — embarrassing, ал сіз embarrassed.", "embarrass :: Нужно прилагательное embarrassed. || embarrassed сын есімі керек."),
        gap("Посочувствуйте другу. || Досыңызға жанашырлық білдіріңіз.", "How ___!", "annoying :: How + прилагательное с -ing: о ситуации. || How + -ing сын есімі: жағдай туралы.", "annoyed :: О ситуации — annoying. || Жағдай туралы — annoying.", "annoy :: Нужно прилагательное annoying. || annoying сын есімі керек."),
      ],
      build: [
        build("Объясните, почему злились. || Неге ашуланғаныңызды түсіндіріңіз.", "I|was|annoyed|because|the bus|was|late.", "Сначала чувство, потом because и причина. || Алдымен сезім, содан кейін because және себебі.", { extra: ["annoying"] }),
        build("Спросите друга, позвонил ли он домой. || Досыңыз үйіне қоңырау шалды ма, соны сұраңыз.", "Did|you|call|your|family?", W.did),
        build("Закончите рассказ о трудном дне. || Қиын күн туралы әңгімені аяқтаңыз.", "In the end,|we|got|home|at|two|in the morning.", "In the end — и потом итог. || In the end — содан кейін қорытынды.", { also: ["We got home at two in the morning in the end"] }),
      ],
      fix: [
        fix("Yesterday I miss my bus.", ["Yesterday I missed my bus.", "I missed my bus yesterday."], /\bi miss my\b/, "Это было вчера. || Бұл кеше болды.", W.past, "tenses"),
        fix("I was annoying because my phone was dead.", ["I was annoyed because my phone was dead."], /\bannoying\b/, "Что вы чувствовали? || Сіз не сезіндіңіз?", W.ed, "vocabulary"),
        fix("Did you called anyone?", ["Did you call anyone?"], /\bcalled\b/, "Прошедшее время уже есть в did. || Өткен шақ did сөзінде тұр.", W.did, "questions"),
      ],
      talk: [
        talk("Tell me about a really bad day. What happened?", "Yesterday / Last week I …", "Last week I missed my bus and lost my umbrella.", 8, undefined, [rule(/\b(yesterday|last \w+) I (miss|lose|forget|go|get|wake|come|break)\b/i, "$1 I …", W.past, "tenses")]),
        talk("How did you feel? Why?", "I was really … because …", "I was really annoyed because I was an hour late for work.", 8, /\bbecause\b/, [rule(/\bI was (very |really |so |extremely )?(annoying|tiring|embarrassing|boring|exciting)\b/, "I was $1…", W.ed, "vocabulary")]),
        talk("So what did you do? How did it end?", "In the end, …", "I took a taxi. In the end, the meeting was very short.", 8, /\bin the end\b/),
      ],
    },
  ),
];
