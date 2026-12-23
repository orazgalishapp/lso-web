import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

/** Pre-Intermediate, topic 0 «Warm-up». */
export const PI_00 = [
  lesson(
    "PI-00-01",
    "Сегодня вы научитесь рассказывать, что делаете обычно, а что — именно сейчас, в этом месяце. || Бүгін әдетте не істейтініңізді және дәл қазір, осы айда не істеп жүргеніңізді айтуды үйренесіз.",
    [
      "Дана! Сто лет тебя не видел! Чем занимаешься в последнее время? || Дана! Сені көрмегелі қанша ай болды! Соңғы кезде немен айналысып жүрсің?",
      "Я работаю в турфирме, неполный день. Обычно утром я хожу в университет, но в этом месяце работаю каждый день. || Туристік компанияда жарты күн жұмыс істеймін. Әдетте таңертең университетке барамын, бірақ осы айда күн сайын жұмыс істеп жүрмін.",
      "Каждый день? Почему? || Күн сайын? Неге?",
      "Туристический сезон. И сейчас я многое узнаю об Алтае от своего коллеги Эрика. || Туристік маусым. Қазір әріптесім Эриктен Алтай туралы көп нәрсе біліп жүрмін.",
      "А Тимур? Он ведь обычно никуда пешком не ходит… || Ал Тимур ше? Ол әдетте ешқайда жаяу бармайды ғой…",
      "А сейчас он каждые выходные ходит в походы! || Ал қазір ол әр демалыста жорыққа шығып жүр!",
    ],
    [
      "I usually work in the office. :: Обычно я работаю в офисе. || Әдетте кеңседе жұмыс істеймін.",
      "But this month I'm working from home. :: Но в этом месяце я работаю из дома. || Бірақ осы айда үйден жұмыс істеп жүрмін.",
      "What are you doing these days? :: Чем вы сейчас занимаетесь? Что нового? || Қазір немен айналысып жүрсіз? Не жаңалық?",
      "At the moment she's learning English. :: Сейчас она учит английский. || Қазір ол ағылшын тілін үйреніп жүр.",
      "He doesn't usually cook, but today he's making plov. :: Обычно он не готовит, но сегодня делает плов. || Ол әдетте тамақ пісірмейді, бірақ бүгін палау жасап жатыр.",
    ],
    {
      understand: [
        q("Why is Dana working every day this month?", "It's tourist season :: «It's tourist season.»", "She needs money :: Дана не говорит о деньгах. || Дана ақша туралы айтпайды.", "University is closed :: Об этом Дана не говорит. || Дана бұл туралы айтпайды."),
        q("Who is teaching Dana about the Altai?", "Erik :: «I'm learning a lot about the Altai from my colleague, Erik.»", "Sam :: Сэм только задаёт вопросы. || Сэм тек сұрақ қояды.", "Timur :: Тимур сейчас ходит в походы. || Тимур қазір жорыққа шығып жүр."),
        q("What is new about Timur?", "He goes hiking every weekend now :: «These days he's going hiking every weekend!»", "He has a new job :: О работе Тимура здесь нет. || Мұнда Тимурдың жұмысы туралы айтылмаған.", "He never walks now :: Наоборот: раньше не ходил, а теперь ходит. || Керісінше: бұрын жүрмейтін, қазір жүреді."),
      ],
      choose: [
        gap("Так вы делаете каждый день. || Сіз күн сайын солай істейсіз.", "I usually ___ tea in the morning.", `drink :: ${W.simple}`, "am drinking :: Так говорят о том, что происходит прямо сейчас. || Дәл қазір болып жатқан іс туралы солай айтады.", `am drink :: ${W.noBe}`),
        gap("Только в этом месяце, потом всё будет как раньше. || Тек осы айда, кейін бәрі бұрынғыдай болады.", "This month my sister ___ with us.", `is living :: ${W.now}`, "lives :: Так говорят, если она живёт у вас постоянно. || Ол сіздермен үнемі тұрса, солай айтады.", `living :: ${W.needBe}`),
        gap("Вы давно не виделись. Спросите, что нового. || Көптен көріспедіңіздер. Не жаңалық бар екенін сұраңыз.", "What ___ these days?", "are you doing :: Чем занимаетесь сейчас, в это время. || Қазір, осы кезде немен айналысып жүрсіз.", "do you do :: What do you do? — это вопрос «Кем вы работаете?». || What do you do? — «Кім болып жұмыс істейсіз?» деген сұрақ.", `you are doing :: ${W.ask}`),
        gap("Обычно брат этого не делает. || Ағаңыз әдетте мұны істемейді.", "He ___ usually get up early.", "doesn't :: he + doesn't + глагол. || he + doesn't + етістік.", "isn't :: Дальше обычный глагол get up, поэтому doesn't. || Әрі қарай жай етістік get up тұр, сондықтан doesn't.", "don't :: don't — с I, you, we, they. || don't — I, you, we, they сөздерімен."),
      ],
      build: [
        build("Скажите, как обычно едете на работу. || Әдетте жұмысқа қалай баратыныңызды айтыңыз.", "I|usually|go|to work|by car.", "usually стоит перед глаголом. || usually етістіктің алдында тұрады.", { also: ["Usually I go to work by car"] }),
        build("А на этой неделе всё по-другому. || Ал осы аптада бәрі басқаша.", "This week|I'm|going|to work|by bike.", W.now, { also: ["I'm going to work by bike this week"], extra: ["go"] }),
        build("Спросите подругу, что она сейчас учит. || Құрбыңыздан қазір не үйреніп жүргенін сұраңыз.", "What|are|you|learning|at the moment?", W.ask, { also: ["At the moment what are you learning"] }),
      ],
      fix: [
        fix("I am usually work in the office.", ["I usually work in the office.", "Usually I work in the office."], /\bam usually work\b/, "Одно слово лишнее. || Бір сөз артық.", W.noBe, "present_simple"),
        fix("This month I work from home.", ["This month I'm working from home.", "I'm working from home this month."], /\bi work\b/, "Это только в этом месяце. Как изменится глагол? || Бұл тек осы айда. Етістік қалай өзгереді?", W.now, "present_continuous", "Обычно вы работаете в офисе. Исправьте предложение. || Әдетте сіз кеңседе жұмыс істейсіз. Сөйлемді түзетіңіз."),
        fix("Today he making plov.", ["Today he's making plov.", "Today he is making plov.", "He's making plov today.", "He is making plov today."], /\bhe making\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", W.needBe, "to_be"),
      ],
      talk: [
        talk("What are you doing these days?", "These days I'm …ing…", "These days I'm learning English and working a lot.", 6, /\bam \w+ing\b/, [rule(/\bI (learning|working|studying|looking|reading|living|doing)\b/, "I'm $1", W.needBe, "to_be")]),
        talk("What do you usually do in the morning? And today?", "I usually …, but today I'm …ing…", "I usually go to work by bus, but today I'm working from home.", 9, /\busually\b/, [rule(/\bI(?:'m| am) usually (go|work|get|drink|eat|have|make|read|watch|sleep|cook|run|start)\b/, "I usually $1", W.noBe, "present_simple")]),
        talk("Is someone in your family doing something new at the moment?", "At the moment my … is …ing…", "At the moment my brother is learning to drive.", 6, /\b(is|are) (\w+ )?\w+ing\b/, [rule(/\bmy (brother|sister|mother|mum|father|dad|son|daughter|husband|wife|cousin|friend) (learning|working|studying|looking|living|playing|building|making)\b/, "my $1 is $2", W.needBe, "to_be")]),
      ],
    },
  ),
  lesson(
    "PI-00-02",
    "Сегодня вы научитесь говорить о мыслях и желаниях: I know, I want, I think — и о планах: I'm thinking about… || Бүгін ой мен тілек туралы айтуды үйренесіз: I know, I want, I think — және жоспар туралы: I'm thinking about…",
    [
      "Думаю купить новый ноутбук. || Жаңа ноутбук алсам ба деп ойлап жүрмін.",
      "Зачем? По-моему, у тебя нормальный ноутбук. || Неге? Меніңше, ноутбугың жақсы.",
      "Ему три года! Хочу побыстрее. Он мне нужен для работы. || Оған үш жыл болды! Жылдамырағын қалаймын. Ол маған жұмысқа керек.",
      "Ты знаешь, сколько он стоит? || Оның қанша тұратынын білесің бе?",
      "Знаю, знаю… Очень дорого. || Білемін, білемін… Өте қымбат.",
      "Понимаю. Но, по-моему, отпуск тебе нужнее! || Түсінемін. Бірақ меніңше, саған демалыс көбірек керек!",
    ],
    [
      "I know what you mean. :: Я понимаю, о чём вы. || Не айтқыңыз келгенін түсінемін.",
      "I want a new phone. :: Я хочу новый телефон. || Жаңа телефон алғым келеді.",
      "I think it's a good idea. :: Думаю, это хорошая идея. || Меніңше, бұл жақсы идея.",
      "I'm thinking about changing my job. :: Подумываю сменить работу. || Жұмысымды ауыстырсам ба деп ойлап жүрмін.",
      "Do you believe him? :: Вы ему верите? || Сіз оған сенесіз бе?",
    ],
    {
      understand: [
        q("What is Timur's plan?", "To buy a new laptop :: «I'm thinking about buying a new laptop.»", "To sell his phone :: О телефоне никто не говорит. || Телефон туралы ешкім айтпайды.", "To find a new job :: Ноутбук нужен ему для этой работы. || Ноутбук оған осы жұмысқа керек."),
        q("Why does Timur want a new one?", "His laptop is slow and old :: «It's three years old! I want a faster one.»", "His laptop is lost :: Ноутбук у него есть. || Оның ноутбугы бар.", "It's cheap now :: Наоборот: «It's very expensive.» || Керісінше: «It's very expensive.»"),
        q("What does Sam think?", "Timur needs a holiday :: «I think you need a holiday more!»", "Timur needs two laptops :: Сэм шутит про отпуск. || Сэм демалыс туралы айтады.", "Timur must work more :: Наоборот, Сэм говорит об отдыхе. || Керісінше, Сэм демалыс туралы айтады."),
      ],
      choose: [
        gap("Друг объясняет, и вам всё ясно. || Досыңыз түсіндіріп жатыр, сізге бәрі түсінікті.", "OK, now I ___.", `understand :: ${W.state}`, `am understanding :: ${W.state}`, `understanding :: ${W.state}`),
        gap("Ваше мнение о фильме. || Фильм туралы пікіріңіз.", "I ___ it's a great film.", "think :: Мнение: I think, без -ing. || Пікір: I think, -ing-сіз.", "am thinking :: I'm thinking about… — это обдумывание плана, а не мнение. || I'm thinking about… — жоспар туралы ойлану, пікір емес.", "thinking :: Мнение: I think. || Пікір: I think."),
        gap("Вы ещё не решили, но обдумываете переезд. || Әлі шешкен жоқсыз, бірақ көшуді ойлап жүрсіз.", "I'm thinking about ___ to Astana.", "moving :: about + глагол с -ing. || about + -ing-пен етістік.", "move :: about + глагол с -ing. || about + -ing-пен етістік.", "to move :: about + глагол с -ing. || about + -ing-пен етістік."),
        gap("Спросите, помнит ли коллега Анну. || Әріптесіңізден Аннаны есіне түсіре ме, соны сұраңыз.", "___ you remember Anna?", "Do :: Вопрос с remember: Do you…? || remember сөзімен сұрақ: Do you…?", `Are :: ${W.noBe}`, "Does :: Does — с he, she, it. || Does — he, she, it сөздерімен."),
      ],
      build: [
        build("Вам нужен отдых. Скажите об этом. || Сізге демалыс керек. Осыны айтыңыз.", "I|really|need|a|holiday.", "really стоит перед глаголом. || really етістіктің алдында тұрады."),
        build("Вы обдумываете покупку машины. || Көлік алуды ойлап жүрсіз.", "I'm|thinking|about|buying|a car.", "thinking about + -ing. || thinking about + -ing тұлғасы.", { extra: ["buy"] }),
        build("Спросите, знает ли сосед пароль. || Көршіңіз құпиясөзді біле ме, соны сұраңыз.", "Do|you|know|the|password?", W.ask),
      ],
      fix: [
        fix("I'm knowing this song.", ["I know this song."], /\bknowing\b/, "Уберите -ing. || -ing-ті алып тастаңыз.", W.state, "present_continuous"),
        fix("I'm thinking it's too expensive.", ["I think it's too expensive.", "I think it is too expensive."], /\bam thinking it\b/, "Это мнение, а не план. || Бұл — пікір, жоспар емес.", "Мнение: I think… План: I'm thinking about + -ing. || Пікір: I think… Жоспар: I'm thinking about + -ing.", "present_continuous"),
        fix("Are you believing him?", ["Do you believe him?"], /\bbelieving\b/, "believe тоже без -ing. Как тогда начать вопрос? || believe де -ing-сіз. Онда сұрақ қалай басталады?", W.state, "questions"),
      ],
      talk: [
        talk("What do you want or need at the moment?", "I want … / I need …", "I need a new phone because my old one is very slow.", 7, /\b(want|need)\b/, [rule(/\bI(?:'m| am) (want|need|know|understand|like)(ing)?\b/, "I $1", W.state, "present_continuous")]),
        talk("What do you think about learning English online?", "I think it's …", "I think it's a good idea because I can study at home.", 7, /\bi (do not )?think\b/, [rule(/\bI(?:'m| am) think(ing)? (it|that|this|English)\b/, "I think $2", "Мнение: I think, без am и -ing. || Пікір: I think, am және -ing-сіз.", "present_continuous")]),
        talk("What change are you thinking about?", "I'm thinking about …ing…", "I'm thinking about changing my job next year.", 6, /\bthinking (about|of)\b/, [rule(/\bthinking about (?:to )?(change|move|buy|go|learn|find|start|study|travel|sell|open|get)\b/, "thinking about {$1:ing}", "about + глагол с -ing. || about + -ing-пен етістік.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-00-03",
    "Сегодня вы научитесь говорить, что вам очень нравится, а чего вы терпеть не можете. || Бүгін сізге не қатты ұнайтынын, ал неге шыдай алмайтыныңызды айтуды үйренесіз.",
    [
      "Дана, а ты любишь походы? || Дана, сен жорыққа шығуды ұнатасың ба?",
      "Я не против походов, но больше всего увлекаюсь плаванием. || Жорыққа қарсы емеспін, бірақ жүзуге қатты қызығамын.",
      "А фильмы? Сегодня вечером идёт ужастик. || Ал фильм ше? Бүгін кешке қорқынышты фильм болады.",
      "Ой нет, терпеть не могу ужастики! А как тебе комедии? || Жоқ, қорқынышты фильмдерге шыдай алмаймын! Комедия туралы не ойлайсың?",
      "Комедии я не очень люблю… Ладно, настольные игры? || Комедияны онша ұнатпаймын… Жарайды, үстел ойындары ше?",
      "Договорились! || Келістік!",
    ],
    [
      "I'm really keen on hiking. :: Я очень люблю походы. || Жорыққа шығуға қатты қызығамын.",
      "I don't mind cooking. :: Я не против готовить. || Тамақ пісіруге қарсы емеспін.",
      "I can't stand horror films. :: Терпеть не могу ужастики. || Қорқынышты фильмдерге шыдай алмаймын.",
      "I'm not very keen on maths. :: Я не очень люблю математику. || Математиканы онша ұнатпаймын.",
      "What do you think of board games? :: Как вам настольные игры? || Үстел ойындары туралы не ойлайсыз?",
    ],
    {
      understand: [
        q("What does Dana like most?", "Swimming :: «I'm really keen on swimming.»", "Hiking :: «I don't mind hiking» — нормально, но не больше. || «I don't mind hiking» — жаман емес, бірақ одан артық емес.", "Horror films :: «I can't stand horror films!»"),
        q("Does Erik like comedies?", "Not much :: «I'm not very keen on comedies…»", "He loves them :: «I'm not very keen» — не очень. || «I'm not very keen» — онша емес.", "He never watches films :: Он сам предложил фильм. || Фильмді өзі ұсынды."),
        q("What will they do?", "Play board games :: «OK — board games?» — «Deal!»", "Go swimming :: Они выбрали игры. || Олар ойынды таңдады.", "Watch a horror film :: Дана их терпеть не может. || Дана оларға шыдай алмайды."),
      ],
      choose: [
        gap("Вы обожаете фотографировать. || Сіз суретке түсіруді жақсы көресіз.", "I'm really keen ___ taking photos.", "on :: keen on + -ing. || keen on + -ing тұлғасы.", "of :: Предлог здесь on. || Мұнда on керек.", "about :: Предлог здесь on. || Мұнда on керек."),
        gap("Мыть посуду — нормально, вам не трудно. || Ыдыс жуу — қалыпты нәрсе, сізге қиын емес.", "I don't mind ___ the dishes.", `washing :: ${W.ingAfter}`, `to wash :: ${W.ingAfter}`, `wash :: ${W.ingAfter}`),
        gap("Пробки вас бесят. || Кептеліс ашуыңызды келтіреді.", "I ___ traffic jams!", "can't stand :: Терпеть не могу. || Шыдай алмаймын.", "don't mind :: Так вы скажете «я не против». || Бұл — «қарсы емеспін» деген сөз.", "am keen on :: Так вы скажете, что любите пробки! || Бұл — кептелісті ұнатамын деген сөз!"),
        gap("Спросите мнение о кафе. || Кафе туралы пікірін сұраңыз.", "What do you think ___ this café?", "of :: think of — о мнении. || think of — пікір туралы.", "on :: Нужно of или about. || of немесе about керек.", "for :: Нужно of или about. || of немесе about керек."),
      ],
      build: [
        build("Скажите, что терпеть не можете ждать. || Күтуге шыдай алмайтыныңызды айтыңыз.", "I|can't stand|waiting|for|buses.", "can't stand + -ing. || can't stand + -ing тұлғасы.", { extra: ["wait"] }),
        build("Вежливо скажите, что футбол не очень любите. || Футболды онша ұнатпайтыныңызды сыпайы айтыңыз.", "I'm|not|very|keen|on|football.", "not very keen on + слово. || not very keen on + сөз."),
        build("Спросите, как ему корейская кухня. || Одан корей тағамы туралы пікірін сұраңыз.", "What|do|you|think|of|Korean food?", W.ask),
      ],
      fix: [
        fix("I'm keen on swim.", ["I'm keen on swimming."], /\bon swim\b/, "Измените глагол после on. || on сөзінен кейінгі етістікті өзгертіңіз.", "keen on + -ing. || keen on + -ing тұлғасы.", "verb_form"),
        fix("I don't mind to cook.", ["I don't mind cooking."], /\bmind to\b/, "После mind нет to. || mind сөзінен кейін to жоқ.", W.ingAfter, "verb_form"),
        fix("I can't to stand loud music.", ["I can't stand loud music."], /\bnot to stand\b/, "Одно слово лишнее. || Бір сөз артық.", "После can't глагол без to. || can't сөзінен кейін етістік to-сыз.", "verb_form"),
      ],
      talk: [
        talk("What are you really keen on?", "I'm really keen on …ing…", "I'm really keen on cooking and watching old films.", 6, /\bkeen on\b/, [
          rule(/\bkeen (?:of|about|in) /, "keen on ", "keen on. || keen сөзімен on.", "prepositions"),
          rule(/\bkeen on (?:to )?(swim|cook|read|play|watch|hike|learn|sing|draw)\b/, "keen on {$1:ing}", "keen on + -ing. || keen on + -ing тұлғасы.", "verb_form"),
        ]),
        talk("What can't you stand?", "I can't stand …", "I can't stand getting up early in winter.", 6, /\bstand\b/, [rule(/\bstand to (\w+)/, "stand {$1:ing}", W.ingAfter, "verb_form")]),
        talk("What housework don't you mind? What don't you like?", "I don't mind …ing, but I'm not very keen on …", "I don't mind cooking, but I'm not very keen on washing the dishes.", 9, /\bmind\b/, [rule(/\bmind to (\w+)/, "mind {$1:ing}", W.ingAfter, "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-00-04",
    "Сегодня вы научитесь описывать людей: как выглядят и какой у них характер. || Бүгін адамдарды сипаттауды үйренесіз: сырт келбеті қандай және мінезі қандай.",
    [
      "Мои родители прилетают в пятницу. Можешь встретить их в аэропорту, Дана? Я на работе. || Ата-анам жұма күні ұшып келеді. Оларды әуежайдан қарсы ала аласың ба, Дана? Мен жұмыстамын.",
      "Конечно! Как они выглядят? || Әрине! Олардың сырт келбеті қандай?",
      "Мама невысокая, у неё короткие кудрявые седые волосы и очки. Папа высокий и худой, с бородой. || Анамның бойы аласа, шашы қысқа, бұйра, ақ, көзілдірік киеді. Әкемнің бойы ұзын, арық, сақалы бар.",
      "А какие они по характеру? || Ал мінездері қандай?",
      "Мама очень дружелюбная, много говорит. Папа немного стеснительный. || Анам өте ашық, көп сөйлейді. Әкем сәл ұялшақ.",
      "Хорошо. Я их найду! || Жарайды. Мен оларды табамын!",
    ],
    [
      "She's got long wavy dark hair. :: У неё длинные волнистые тёмные волосы. || Оның шашы ұзын, толқынды, қара.",
      "He's tall and slim. :: Он высокий и стройный. || Оның бойы ұзын, денесі сымбатты.",
      "He's got a beard and glasses. :: У него борода и очки. || Оның сақалы бар, көзілдірік киеді.",
      "What does she look like? :: Как она выглядит? || Оның сырт келбеті қандай?",
      "He's friendly but a bit chaotic. :: Он дружелюбный, но немного несобранный. || Ол ашық, бірақ сәл шашыраңқы.",
      "What's he like? :: Какой он по характеру? || Оның мінезі қандай?",
    ],
    {
      understand: [
        q("Who must Dana meet at the airport?", "Sam's parents :: «My parents are arriving on Friday.»", "Sam :: Сэм на работе. || Сэм жұмыста.", "Sam's boss :: Дана встретит родителей. || Дана ата-анасын қарсы алады."),
        q("Who has a beard?", "Sam's dad :: «My dad's tall and thin, with a beard.»", "Sam's mum :: У неё кудрявые волосы и очки. || Оның шашы бұйра, көзілдірігі бар.", "Sam :: О себе Сэм не рассказывает. || Сэм өзі туралы айтпайды."),
        q("Who talks a lot?", "Sam's mum :: «She talks a lot.»", "Sam's dad :: «Dad's a bit shy» — он стеснительный. || «Dad's a bit shy» — ол ұялшақ.", "Dana :: Речь о родителях Сэма. || Әңгіме Сэмнің ата-анасы туралы."),
      ],
      choose: [
        gap("Спросите о внешности нового коллеги. || Жаңа әріптестің сырт келбеті туралы сұраңыз.", "What does he ___?", "look like :: look like — о внешности. || look like — сырт келбет туралы.", "like :: Так вы спросите, что ему нравится. || Бұлай оған не ұнайтынын сұрайсыз.", "look :: Не хватает like. || like жетіспейді."),
        gap("Спросите о характере. || Мінезі туралы сұраңыз.", "What ___ he like?", "is :: What's he like? — какой он человек. || What's he like? — ол қандай адам.", "does :: What does he like? — что ему нравится. || What does he like? — оған не ұнайды.", "has :: Здесь is. || Мұнда is керек."),
        gap("Опишите волосы. || Шашын сипаттаңыз.", "She's got short ___.", "curly hair :: hair — всегда в единственном числе. || hair — әрқашан жекеше түрде.", "curly hairs :: hair без -s. || hair -s-сіз.", "hair curly :: Сначала какие, потом hair. || Алдымен қандай екені, содан кейін hair."),
        gap("Скажите о бороде. || Сақалы туралы айтыңыз.", "He ___ a beard.", "'s got :: He's got — коротко от he has got. || He's got — he has got дегеннің қысқасы.", "is :: Так вы скажете «он — борода». || Бұлай «ол — сақал» деген болып шығады.", "have got :: he + has got. || he сөзімен has got."),
      ],
      build: [
        build("Опишите волосы подруги. || Құрбыңыздың шашын сипаттаңыз.", "She's|got|long|straight|dark|hair.", "Порядок: длина, форма, цвет. || Реті: ұзындығы, пішіні, түсі."),
        build("Спросите, как выглядит её брат. || Оның ағасының сырт келбеті қандай екенін сұраңыз.", "What|does|her brother|look|like?", W.does, { extra: ["how"] }),
        build("Расскажите о характере друга. || Досыңыздың мінезі туралы айтыңыз.", "He's|very|kind|but|a bit|shy.", "a bit стоит перед словом shy. || a bit shy сөзінің алдында тұрады.", { also: ["He's a bit shy but very kind"] }),
      ],
      fix: [
        fix("How does she look like?", ["What does she look like?"], /^how\b/, "Измените первое слово. || Бірінші сөзді өзгертіңіз.", "What … look like? По-английски не how. || What … look like? Ағылшынша how емес.", "questions"),
        fix("She's got long hairs.", ["She's got long hair.", "She has got long hair.", "She has long hair."], /\bhairs\b/, "Одна буква лишняя. || Бір әріп артық.", "hair — в единственном числе. || hair — жекеше түрде.", "vocabulary"),
        fix("He has got a glasses.", ["He has got glasses.", "He's got glasses.", "He wears glasses.", "He has glasses."], /\ba glasses\b/, "Очков «две половины»: нужен ли артикль a? || Көзілдірік көпше түрде: a керек пе?", "glasses — множественное число, без a. || glasses — көпше түр, a-сыз.", "articles"),
      ],
      talk: [
        talk("What does someone in your family look like?", "My … is … and he's / she's got …", "My sister is tall and she's got long dark hair.", 8, /\b(has|have|got|hair|tall|short|slim|eyes)\b/, [rule(/\bhairs\b/, "hair", "hair — в единственном числе. || hair — жекеше түрде.", "vocabulary")]),
        talk("What's your best friend like?", "He's / She's … but a bit …", "She's very friendly and funny but a bit lazy.", 7, undefined, [rule(/\b(he|she) (friendly|kind|funny|shy|very|lazy|clever|quiet|honest)\b/i, "$1 is $2", W.needBe, "to_be")]),
        talk("You're meeting me at the airport. What do you look like?", "I'm … and I've got …", "I'm not very tall. I've got short dark hair and glasses.", 8, /\b(have|got|hair|tall|short|glasses|eyes|wearing)\b/, [rule(/\bhairs\b/, "hair", "hair — в единственном числе. || hair — жекеше түрде.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-00-05",
    "Сегодня вы разберётесь, когда говорить a, когда the, а когда ничего. || Бүгін a қашан, the қашан, ал қашан ештеңе айтылмайтынын түсінесіз.",
    [
      "У станции открылось новое кафе! || Станцияның жанында жаңа кафе ашылды!",
      "Хорошее? || Жақсы ма?",
      "Кофе там отличный. И музыка не слишком громкая. || Ондағы кофе керемет. Музыкасы да тым қатты емес.",
      "Я люблю кофе, но терпеть не могу громкую музыку. А кто там работает? || Мен кофені жақсы көремін, бірақ қатты музыкаға шыдай алмаймын. Онда кім жұмыс істейді?",
      "Менеджер — студентка, а по выходным архитектор… то есть учится на архитектора! || Менеджері — студент қыз, ал демалыста сәулетші… яғни сәулетші болуға оқып жүр!",
    ],
    [
      "There's a new café near the station. :: У станции есть новое кафе. || Станцияның жанында жаңа кафе бар.",
      "The coffee there is great. :: Кофе там отличный. || Ондағы кофе керемет.",
      "I love coffee, but I can't stand instant coffee. :: Я люблю кофе, но терпеть не могу растворимый. || Кофені жақсы көремін, бірақ ерітілетін кофеге шыдай алмаймын.",
      "She's a doctor and he's an engineer. :: Она врач, а он инженер. || Ол — дәрігер, ал анау — инженер.",
      "I go to work by bus. :: Я езжу на работу на автобусе. || Жұмысқа автобуспен барамын.",
    ],
    {
      understand: [
        q("What is new near the station?", "A café :: «There's a new café near the station!»", "A shop :: Мадина говорит о кафе. || Мадина кафе туралы айтады.", "A school :: Мадина говорит о кафе. || Мадина кафе туралы айтады."),
        q("What is the music like there?", "Not too loud :: «The music isn't too loud.»", "Very loud :: «isn't too loud» — не слишком громкая. || «isn't too loud» — тым қатты емес.", "There's no music :: Музыка есть. || Музыка бар."),
        q("What is the manager studying to be?", "An architect :: «She's studying to be an architect!»", "A doctor :: Мадина говорит об архитекторе. || Мадина сәулетші туралы айтады.", "A musician :: Мадина говорит об архитекторе. || Мадина сәулетші туралы айтады."),
      ],
      choose: [
        gap("Подруга ещё не знает об этом магазине. || Құрбыңыз бұл дүкен туралы әлі білмейді.", "There's ___ new shop in our street.", `a :: ${W.a}`, "the :: Она о нём ещё не слышала, поэтому a. || Ол бұл туралы әлі естімеген, сондықтан a.", "– :: Один предмет без артикля не говорят. || Бір зат артикльсіз айтылмайды."),
        gap("Вы вместе сидите в кафе и пробуете суп. || Кафеде бірге отырып, сорпаның дәмін татып отырсыздар.", "___ soup here is great!", `The :: ${W.the}`, "A :: Вы оба знаете, какой это суп: the. || Екеуіңіз де қай сорпа екенін білесіздер: the.", "– :: Это именно этот суп: the. || Бұл дәл осы сорпа: the."),
        gap("Вы любите музыку вообще. || Сіз жалпы музыканы жақсы көресіз.", "I love ___.", `music :: ${W.noArt}`, `the music :: ${W.noArt}`, "a music :: music не считают, a не нужно. || music саналмайды, a керек емес."),
        gap("Профессия брата. || Ағаңыздың мамандығы.", "My brother is ___ engineer.", "an :: Перед гласным звуком an. || Дауысты дыбыстың алдында an.", "a :: Перед гласным звуком an. || Дауысты дыбыстың алдында an.", `– :: ${W.job}`),
      ],
      build: [
        build("Расскажите о новом парке возле школы. || Мектеп жанындағы жаңа саябақ туралы айтыңыз.", "There's|a|new|park|near|the|school.", "a — новое для собеседника, the — уже известное. || a — тыңдаушыға жаңа, the — белгілі нәрсе."),
        build("Скажите, как добираетесь до работы. || Жұмысқа қалай баратыныңызды айтыңыз.", "I|go|to work|by|train.", "go to work, by train — без артиклей. || go to work, by train — артикльсіз.", { extra: ["the"] }),
        build("Назовите профессию сестры. || Әпкеңіздің мамандығын айтыңыз.", "My sister|is|a|nurse|in Almaty.", W.job),
      ],
      fix: [
        fix("She is doctor.", ["She is a doctor.", "She's a doctor."], /\bis doctor\b/, "Не хватает одной буквы. || Бір әріп жетіспейді.", W.job, "articles"),
        fix("I love the coffee.", ["I love coffee."], /\bthe coffee\b/, "Вы говорите о кофе вообще. || Сіз жалпы кофе туралы айтасыз.", W.noArt, "articles", "Вы любите любой кофе. Исправьте предложение. || Сіз кез келген кофені жақсы көресіз. Сөйлемді түзетіңіз."),
        fix("There is new café near station.", ["There is a new café near the station.", "There's a new café near the station."], /\bis new\b|\bnear station\b/, "Не хватает двух артиклей. || Екі артикль жетіспейді.", "a — новое, the — то, что оба знаем. || a — жаңа нәрсе, the — екеуміз де білетін нәрсе.", "articles"),
      ],
      talk: [
        talk("Is there a new or nice place near your home?", "There's a … near the …", "There's a small park near the school. The trees there are beautiful.", 9, /\bthere (is|are)\b/, [rule(/\bthere(?:'s| is) (new|small|big|nice|good|beautiful|great) (?!\w+s\b|food|music|coffee|water|weather|air|tea|fish|bread|nature|news)(\w+)\b/i, "there is a $1 $2", W.a, "articles")]),
        talk("What do people in your family do?", "My … is a / an …", "My mother is a teacher and my brother is an engineer.", 8, /\b(is|am) an? \w+/, [
          rule(/\b(is|am) (teacher|doctor|driver|nurse|student|manager|cook|lawyer|programmer|builder)\b/, "$1 a $2", W.job, "articles"),
          rule(/\b(is|am) (?:a )?(engineer|accountant|architect|artist)\b/, "$1 an $2", "Перед профессией a, а перед гласным звуком an. || Мамандықтың алдында a, ал дауысты дыбыстың алдында an.", "articles"),
        ]),
        talk("What food or drink do you love? What can't you stand?", "I love …, but I can't stand …", "I love tea, but I can't stand cold soup.", 7, /\b(love|like)\b/, [rule(/\bI (love|like) the (coffee|tea|music|chocolate|fish|meat|rice|bread|cheese)\b(?=[.,!]|$| and| but)/, "I $1 $2", W.noArt, "articles")]),
      ],
    },
  ),
  lesson(
    "PI-00-06",
    "Сегодня вы на вечеринке: повторите всё из разминки в живом разговоре. || Бүгін сіз кештесіз: қайталаудың бәрін нақты әңгімеде қолданасыз.",
    [
      "Сэм! Давно не виделись! Чем занимаешься? || Сэм! Көріспегелі қашан! Немен айналысып жүрсің?",
      "Учу казахский! Қалайсыз? А мои родители здесь на этой неделе. || Қазақ тілін үйреніп жүрмін! Қалайсыз? Ата-анам да осы аптада осында.",
      "Здорово! А кто это — тот высокий парень в кепке? || Керемет! Ал анау кім — кепкі киген ұзын бойлы жігіт?",
      "Это Эрик, твой коллега! Ты его знаешь! || Ол — Эрик, сенің әріптесің! Сен оны танисың!",
      "Ха, терпеть не могу этот свет, ничего не вижу! || Ха, мына жарыққа шыдай алмаймын, ештеңе көрмеймін!",
      "Привет! Я подумываю о поездке на Алтай летом. Кто со мной? || Сәлем! Жазда Алтайға барсам ба деп ойлап жүрмін. Кім барады?",
      "Я! Теперь я очень люблю походы. || Мен! Қазір жорыққа қатты қызығамын.",
    ],
    [
      "These days I'm working at a tour company. :: Сейчас я работаю в турфирме. || Қазір туристік компанияда жұмыс істеп жүрмін.",
      "I usually go hiking at weekends, but this month I'm working. :: Обычно по выходным я хожу в походы, но в этом месяце работаю. || Әдетте демалыста жорыққа шығамын, бірақ осы айда жұмыс істеп жүрмін.",
      "I'm thinking about going abroad. :: Подумываю поехать за границу. || Шетелге барсам ба деп ойлап жүрмін.",
      "I can't stand waiting, but I don't mind cooking. :: Терпеть не могу ждать, но готовить не против. || Күтуге шыдай алмаймын, бірақ тамақ пісіруге қарсы емеспін.",
      "He's the tall guy with a beard. :: Он тот высокий парень с бородой. || Ол — анау сақалы бар ұзын бойлы жігіт.",
    ],
    {
      understand: [
        q("What is Sam learning?", "Kazakh :: «I'm learning Kazakh!»", "English :: Английский для Сэма родной. || Ағылшын тілі — Сэмнің ана тілі.", "To drive :: Сэм учит язык. || Сэм тіл үйреніп жүр."),
        q("Why doesn't Dana see it's Erik?", "The light is bad for her eyes :: «I can't stand this light, I can't see anything!»", "She doesn't know him :: «You know him!» — он её коллега. || «You know him!» — ол оның әріптесі.", "He's too far away :: Дана говорит о свете. || Дана жарық туралы айтады."),
        q("What is Erik thinking about?", "A summer trip to the Altai :: «I'm thinking about a trip to the Altai in summer.»", "A new cap :: Кепка у него уже есть. || Оның кепкісі бар.", "Learning Kazakh :: Казахский учит Сэм. || Қазақ тілін Сэм үйреніп жүр."),
      ],
      choose: [
        gap("Временная работа, только летом. || Уақытша жұмыс, тек жазда.", "This summer I ___ in a café.", `'m working :: ${W.now}`, "work :: Так говорят о постоянной работе. || Тұрақты жұмыс туралы солай айтады.", `working :: ${W.needBe}`),
        gap("Покажите человека в толпе. || Көпшілік ішінен адамды көрсетіңіз.", "She's the girl ___ long dark hair.", "with :: with — у кого что есть. || with — кімде не бар екенін көрсетеді.", "in :: in — об одежде: in a red dress. || in — киім туралы: in a red dress.", "has :: Нужно with или who has. || with немесе who has керек."),
        gap("Вы обдумываете план. || Жоспар ойлап жүрсіз.", "I'm thinking about ___ a new course.", "starting :: about + -ing. || about + -ing тұлғасы.", "start :: about + -ing. || about + -ing тұлғасы.", "to start :: about + -ing. || about + -ing тұлғасы."),
        gap("Готовить — не проблема. || Тамақ пісіру — қиын емес.", "I ___ mind cooking for ten people.", "don't :: I don't mind — я не против. || I don't mind — қарсы емеспін.", "'m not :: mind — обычный глагол, нужно don't. || mind — жай етістік, don't керек.", "can't :: can't stand, но don't mind. || can't stand, бірақ don't mind."),
      ],
      build: [
        build("Покажите Эрика другу. || Досыңызға Эрикті көрсетіңіз.", "He's|the|tall|guy|with|glasses.", W.the),
        build("Обычно вы готовите, но сегодня заказываете пиццу. || Әдетте өзіңіз пісіресіз, бірақ бүгін пицца алдырып жатырсыз.", "I|usually|cook,|but|today|I'm|ordering|pizza.", "usually + глагол; today + I'm …ing. || usually + етістік; today + I'm …ing.", { extra: ["order"] }),
        build("Поздоровайтесь после долгой разлуки. || Көптен кейін көріскенде амандасыңыз.", "Hi!|What|are|you|doing|these|days?", W.ask),
      ],
      fix: [
        fix("These days I work at a hotel, only for the summer.", ["These days I'm working at a hotel, only for the summer.", "These days I am working at a hotel, only for the summer."], /\bi work\b/, "Это временно. || Бұл уақытша.", W.now, "present_continuous"),
        fix("I can't stand to wait.", ["I can't stand waiting."], /\bto wait\b/, "Измените глагол. || Етістікті өзгертіңіз.", W.ingAfter, "verb_form"),
        fix("He is tall guy with a beard.", ["He's the tall guy with a beard.", "He is the tall guy with a beard.", "He's a tall guy with a beard.", "He is a tall guy with a beard."], /\bis tall guy\b/, "Не хватает артикля. || Артикль жетіспейді.", W.the, "articles"),
      ],
      talk: [
        talk("Long time no see! What are you doing these days?", "These days I'm …ing…", "These days I'm working at a school and learning English in the evening.", 8, /\bam \w+ing\b/, [rule(/\bI (learning|working|studying|looking|reading|living|doing)\b/, "I'm $1", W.needBe, "to_be")]),
        talk("What are you thinking about doing this year?", "I'm thinking about …ing…", "I'm thinking about going to the sea with my family.", 7, /\bthinking (about|of)\b/, [rule(/\bthinking about (?:to )?(change|move|buy|go|learn|find|start|study|travel|sell|open|get)\b/, "thinking about {$1:ing}", "about + глагол с -ing. || about + -ing-пен етістік.", "verb_form")]),
        talk("Point to a friend at the party. Who is it?", "He's / She's the … with …", "She's the short girl with curly hair and a big smile.", 8, /\bwith\b/, [rule(/\bhairs\b/, "hair", "hair — в единственном числе. || hair — жекеше түрде.", "vocabulary")]),
      ],
    },
  ),
];
