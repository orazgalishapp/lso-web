import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const MADE = "Материал: made of; страна: made in. || Материалы: made of; елі: made in.";
const USED = "used for + -ing. || used for сөзінен кейін -ing.";
const BY = "Кто сделал: by + человек. || Кім жасағаны: by + адам.";
const QBY = "Who was it invented by? — by в конце. || Who was it invented by? — by соңында тұрады.";
const BEEN = "has been + третья форма. || has been + үшінші форма.";
const DEP = "depend on, belong to, worried about, help with. || Тіркестер: depend on, belong to, worried about, help with.";
const KEEP = "keep + -ing — снова и снова. || keep + -ing — қайта-қайта.";
const LONG = "How long will it take? — о времени на дело. || How long will it take? — іске кететін уақыт туралы.";

/** Pre-Intermediate, topic 9 «Things and Technology», Reviews 4 and 5. */
export const PI_09 = [
  lesson(
    "PI-09-01",
    "Сегодня вы научитесь описывать вещи: из чего сделано, где и для чего. || Бүгін заттарды сипаттауды үйренесіз: неден жасалған, қайда және не үшін керек.",
    [
      "Что это? Похоже на маленький кирпич. || Бұл не? Кішкентай кірпішке ұқсайды.",
      "Это повербанк. Он сделан из металла и пластика. || Бұл — повербанк. Металл мен пластиктен жасалған.",
      "Для чего он? || Ол не үшін керек?",
      "Чтобы заряжать телефоны в горах. Он водонепроницаемый и лёгкий! || Тауда телефон зарядтау үшін. Су өткізбейді әрі жеңіл!",
      "А эта шапка? Из войлока, да? || Ал мына бөрік ше? Киізден бе?",
      "Да, настоящая казахская шапка. Её сделала в Казахстане тётя Эрика! || Иә, нағыз қазақ бөркі. Оны Қазақстанда Эриктің апайы жасаған!",
    ],
    [
      "It's made of plastic. :: Это сделано из пластика. || Бұл пластиктен жасалған.",
      "It's made in Kazakhstan. :: Это сделано в Казахстане. || Бұл Қазақстанда жасалған.",
      "What's it used for? :: Для чего это? || Бұл не үшін керек?",
      "It's used for charging phones. :: Этим заряжают телефоны. || Бұл телефон зарядтауға керек.",
      "It's waterproof and light. :: Он водонепроницаемый и лёгкий. || Ол су өткізбейді әрі жеңіл.",
    ],
    {
      understand: [
        q("What does Sam think the power bank looks like?", "A small brick :: «It looks like a small brick.»", "A phone :: Сэм сравнивает его с кирпичом. || Сэм оны кірпішке ұқсатады.", "A hat :: О шапке они говорят потом. || Бөрік туралы кейін айтады."),
        q("What is good about the power bank?", "Water isn't a problem and it isn't heavy :: «It's waterproof and light!»", "It's cheap :: О цене никто не говорит. || Бағасы туралы ешкім айтпайды.", "It's made of felt :: Из войлока шапка. || Киізден — бөрік."),
        q("Who made the hat?", "Erik's aunt :: «It's made in Kazakhstan, by Erik's aunt!»", "Timur :: Её сделала тётя Эрика. || Оны Эриктің апайы жасаған.", "A big company :: Её сделала тётя Эрика. || Оны Эриктің апайы жасаған."),
      ],
      choose: [
        gap("Из чего стол? || Үстел неден жасалған?", "The table is made ___ wood.", `of :: ${MADE}`, `in :: ${MADE}`, `by :: ${MADE}`),
        gap("Где сделали машину? || Көлік қайда жасалған?", "This car is ___ in Japan.", "made :: is + made. || is + made тіркесі.", "make :: Нужна третья форма: made. || Үшінші форма керек: made.", "making :: Нужна третья форма: made. || Үшінші форма керек: made."),
        gap("Для чего нож? || Пышақ не үшін керек?", "It's used for ___ bread.", `cutting :: ${USED}`, `cut :: ${USED}`, `to cut :: ${USED}`),
        gap("Спросите о незнакомом предмете. || Бейтаныс зат туралы сұраңыз.", "What's it used ___?", "for :: for стоит в конце вопроса. || for сұрақтың соңында тұрады.", "to :: Нужно for. || for керек.", "– :: Без for вопрос не закончен. || for-сыз сұрақ аяқталмаған."),
      ],
      build: [
        build("Опишите кольцо бабушки. || Әжеңіздің жүзігін сипаттаңыз.", "My grandma's|ring|is|made|of|silver.", MADE, { extra: ["from"] }),
        build("Спросите, где сделали этот ковёр. || Кілемнің қайда жасалғанын сұраңыз.", "Where|is|this|carpet|made?", "Where + is + предмет + made? || Where + is + зат + made?"),
        build("Объясните, для чего казан. || Қазанның не үшін керек екенін түсіндіріңіз.", "A kazan|is|used|for|cooking|plov.", USED),
      ],
      fix: [
        fix("It made in China.", ["It's made in China.", "It is made in China.", "It was made in China."], /\bit made\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", W.passive, "passive"),
        fix("For what it is used?", ["What's it used for?", "What is it used for?"], /^for what\b/, "Начните с What, а for — в конец. || What сөзінен бастаңыз, for соңына барады.", "What's it used for? — for в конце. || What's it used for? — for соңында.", "word_order"),
        fix("It's used for charge phones.", ["It's used for charging phones.", "It is used for charging phones."], /\bfor charge\b/, "Измените глагол. || Етістікті өзгертіңіз.", USED, "verb_form"),
      ],
      talk: [
        talk("Look around you. Take one thing and describe it: what is it made of?", "It's made of …", "This is my cup. It's made of glass and it's made in Turkey.", 7, /\bmade\b/, [
          rule(/(?:^|[.!,] |\band |\bbut )(?:it|this) made (of|in)\b/i, "it's made $1", W.passive, "passive"),
          rule(/\bmade (?:by|in) (plastic|wood|metal|glass|leather|cotton|wool|gold|silver|paper)\b/, "made of $1", MADE, "prepositions"),
        ]),
        talk("Describe a thing from your kitchen, but don't say its name. What's it used for?", "It's used for …ing …", "It's made of metal and it's used for cutting bread.", 7, /\bused for\b/, [rule(/\bused for (cut|cook|make|drink|eat|charge|clean|wash|open|boil|write|keep)\b/, "used for {$1:ing}", USED, "verb_form")]),
        talk("I'm showing you a strange thing. Ask me two questions about it.", "What's it …? Where …?", "What's it made of? What's it used for?", 5, /\b(made|used)\b/, [rule(/\bfor what (?:it is|is it|it's) used\b/i, "what's it used for", "for стоит в конце. || for соңында тұрады.", "word_order")]),
      ],
    },
  ),
  lesson(
    "PI-09-02",
    "Сегодня вы научитесь говорить, кем и когда что-то создано: It was designed by… || Бүгін бір нәрсені кім және қашан жасағанын айтуды үйренесіз: It was designed by…",
    [
      "Тимур, у нашей компании новое приложение для туристов! || Тимур, компаниямызда туристерге арналған жаңа қосымша шықты!",
      "Знаю: его разработала моя команда. || Білемін: оны менің командам жасаған.",
      "Правда? Когда его сделали? || Шынымен бе? Қашан жасалды?",
      "Прошлой весной. А логотип нарисовал Сэм! || Өткен көктемде. Ал логотипті Сэм салған!",
      "Эрик говорит, что карту в приложении делали не здесь. || Эрик қосымшадағы карта мұнда жасалмаған дейді.",
      "Здесь: её сделал сам Эрик, на Алтае! || Осында жасалған: оны Эриктің өзі Алтайда жасады!",
    ],
    [
      "The app was designed by Timur's team. :: Приложение разработала команда Тимура. || Қосымшаны Тимурдың командасы жасаған.",
      "Our school was built in the 1970s. :: Нашу школу построили в семидесятых. || Мектебіміз жетпісінші жылдары салынған.",
      "When was it made? :: Когда это сделали? || Бұл қашан жасалған?",
      "Who was it invented by? :: Кто это изобрёл? || Мұны кім ойлап тапқан?",
      "It wasn't made here. :: Это сделали не здесь. || Бұл мұнда жасалмаған.",
    ],
    {
      understand: [
        q("Who designed the app?", "Timur's team :: «It was designed by my team.»", "Dana's company :: Дана им пользуется. || Дана оны қолданады.", "Erik :: Эрик сделал карту. || Эрик картаны жасады."),
        q("What did Sam do?", "Drew the logo :: «The logo was drawn by Sam!»", "Made the map :: Карту сделал Эрик. || Картаны Эрик жасады.", "Bought the app :: Сэм нарисовал логотип. || Сэм логотип салды."),
        q("When was the app made?", "Last spring :: «Last spring.»", "This week :: Прошлой весной. || Өткен көктемде.", "In the 1970s :: Прошлой весной. || Өткен көктемде."),
      ],
      choose: [
        gap("Здание старое. || Ғимарат ескі.", "This theatre ___ in 1968.", `was built :: ${W.passive}`, "built :: Театр сам не строил! || Театр өзі салған жоқ!", "was build :: Нужна третья форма: built. || Үшінші форма керек: built."),
        gap("Назовите художника. || Суретшіні атаңыз.", "It was painted ___ a young artist.", `by :: ${BY}`, `from :: ${BY}`, `with :: ${BY}`),
        gap("Спросите о времени. || Уақытын сұраңыз.", "When ___ made?", `was it :: ${W.ask}`, `it was :: ${W.ask}`, "did it :: made — третья форма, нужно was. || made — үшінші форма, was керек."),
        gap("Книг было много. || Кітап көп болған.", "These books ___ written for children.", "were :: Их много: were. || Олар көп: were.", "was :: Их много: were. || Олар көп: were.", "did :: Нужно were + третья форма. || were + үшінші форма керек."),
      ],
      build: [
        build("Расскажите о песне. || Ән туралы айтыңыз.", "This|song|was|written|by|my|friend.", BY, { extra: ["wrote"] }),
        build("Спросите об авторе идеи телефона. || Телефонды кім ойлап тапқанын сұраңыз.", "Who|was|the phone|invented|by?", QBY),
        build("Расскажите о доме. || Үй туралы айтыңыз.", "Our|house|was|built|in|the 1980s.", W.passive),
      ],
      fix: [
        fix("The app was design by my team.", ["The app was designed by my team."], /\bdesign by\b/, "Нужна третья форма. || Үшінші форма керек.", W.passive, "passive"),
        fix("When it was made?", ["When was it made?"], /\bit was\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", W.ask, "word_order"),
        fix("The logo was drawn from Sam.", ["The logo was drawn by Sam."], /\bfrom sam\b/, "Измените предлог. || Предлогты өзгертіңіз.", BY, "prepositions"),
      ],
      talk: [
        talk("Tell me about an old building in your town. When was it built?", "It was built in …", "Our library was built in the 1960s. It's old but beautiful.", 8, /\b(was|were) \w+/, [
          rule(/\bwas (build|builded)\b/, "was built", "build → built. || build сөзінің үшінші формасы — built.", "passive"),
          rule(/\b(school|house|theatre|library|building|museum|mosque|station) built in\b(?! \w+ (?:is|was|has))/, "$1 was built in", W.passive, "passive"),
        ]),
        talk("What's your favourite song, book or picture? Who was it made by?", "It was written / painted by …", "My favourite book was written by a Kazakh writer.", 7, /\bby\b/, [rule(/(?<!\bdid )\bwas (write|wrote|paint|draw|drew|make|sing|sang)\b/, "was … (3)", W.third, "passive")]),
        talk("I say: “I've got a new watch!” Ask me two questions about it.", "Where was it …? Who was it … by?", "Where was it made? Who was it designed by?", 6, /\bwas it\b|\bmade\b/, [rule(/\b(when|where|who) it was (made|designed|built|invented)\b/i, "$1 was it $2", W.ask, "word_order")]),
      ],
    },
  ),
  lesson(
    "PI-09-03",
    "Сегодня вы расскажете новости о проекте: It has been downloaded… It will be launched… || Бүгін жоба жаңалықтарын айтасыз: It has been downloaded… It will be launched…",
    [
      "Отличная новость: приложение скачали десять тысяч раз! || Керемет жаңалық: қосымша он мың рет жүктелді!",
      "Ого! А казахская версия? || Мәссаған! Ал қазақша нұсқасы ше?",
      "Её запустят в следующем месяце. Сейчас её переводят. || Ол келесі айда іске қосылады. Қазір аударылып жатыр.",
      "А ошибку с картой уже исправили? || Картадағы қате түзетілді ме?",
      "Нет, ещё не исправили. Но новая версия выйдет весной. || Жоқ, әлі түзетілген жоқ. Бірақ жаңа нұсқасы көктемде шығады.",
      "Тогда давайте отпразднуем, только тихо! || Онда тойлайық, бірақ ақырын!",
    ],
    [
      "The app has been downloaded ten thousand times. :: Приложение скачали десять тысяч раз. || Қосымша он мың рет жүктелді.",
      "It will be launched next month. :: Его запустят в следующем месяце. || Ол келесі айда іске қосылады.",
      "Has it been tested yet? :: Его уже проверили? || Ол тексерілді ме?",
      "It hasn't been fixed yet. :: Это ещё не исправили. || Ол әлі түзетілген жоқ.",
      "A new version is going to be released. :: Скоро выйдет новая версия. || Жақында жаңа нұсқасы шығады.",
    ],
    {
      understand: [
        q("What's the good news?", "People downloaded the app 10,000 times :: «The app has been downloaded ten thousand times!»", "The map is ready :: В карте ещё ошибка. || Картада әлі қате бар.", "The Kazakh version is ready :: Её ещё переводят. || Ол әлі аударылып жатыр."),
        q("When can people use the Kazakh version?", "Next month :: «It will be launched next month.»", "Now :: «It's being translated now» — ещё переводят. || «It's being translated now» — әлі аударылуда.", "In spring :: Весной — новая версия приложения. || Көктемде — қосымшаның жаңа нұсқасы."),
        q("Why must they celebrate quietly?", "The map problem isn't fixed :: «It hasn't been fixed yet.»", "It's night :: О времени никто не говорит. || Уақыт туралы ешкім айтпайды.", "Sam is ill :: Работа ещё не закончена. || Жұмыс әлі біткен жоқ."),
      ],
      choose: [
        gap("Результат есть уже сейчас. || Нәтижесі қазір бар.", "The video has ___ watched a million times.", `been :: ${BEEN}`, "be :: После has — been. || has сөзінен кейін — been.", "– :: Видео само не смотрит: has been watched. || Видео өзі көрмейді: has been watched."),
        gap("Будущее. || Болашақ.", "The new school will ___ in May.", "be opened :: will be + третья форма. || will be + үшінші форма.", "opened :: Не хватает be. || be жетіспейді.", "been opened :: После will — be. || will сөзінен кейін — be."),
        gap("Спросите о машине в сервисе. || Сервистегі көлік туралы сұраңыз.", "___ it been fixed yet?", "Has :: it + has. || it сөзімен has.", "Is :: been бывает с has. || been сөзі has-пен.", "Have :: it + has. || it сөзімен has."),
        gap("Ещё не готово. || Әлі дайын емес.", "It ___ tested yet.", "hasn't been :: hasn't been + третья форма. || hasn't been + үшінші форма.", "hasn't :: Не хватает been. || been жетіспейді.", "isn't been :: been бывает с has. || been сөзі has-пен."),
      ],
      build: [
        build("Сообщите новость о дороге. || Жол туралы жаңалық айтыңыз.", "The|road|has|been|repaired.|You can|drive!", BEEN, { extra: ["be"] }),
        build("Расскажите о новом парке. || Жаңа саябақ туралы айтыңыз.", "A new park|will|be|opened|here|next|year.", "will be + третья форма. || will be + үшінші форма.", { also: ["Next year A new park will be opened here"] }),
        build("Письмо ещё не отправили. || Хат әлі жіберілген жоқ.", "The letter|hasn't|been|sent|yet.", BEEN),
      ],
      fix: [
        fix("The app has been download many times.", ["The app has been downloaded many times."], /\bdownload\b/, "Нужна третья форма. || Үшінші форма керек.", BEEN, "passive"),
        fix("It will launched next month.", ["It will be launched next month.", "It'll be launched next month.", "Next month it will be launched."], /\bwill launched\b/, "Не хватает be. || be жетіспейді.", "will be + третья форма. || will be + үшінші форма.", "passive"),
        fix("Has it fixed yet?", ["Has it been fixed yet?"], /\bit fixed\b/, "Телефон сам себя не чинит. Чего не хватает? || Телефон өзін-өзі жөндемейді. Не жетіспейді?", BEEN, "passive"),
      ],
      talk: [
        talk("What has been built or opened in your town in the last few years?", "… has been built / opened …", "A new school has been built and two cafés have been opened near my home.", 8, /\b(has|have) been \w+/, [
          rule(/\b(has|have) been (build|open|repair|close|make|fix)\b/, "$1 been … (3)", W.third, "passive"),
        ]),
        talk("What will be built or opened there soon, or what would you like to see?", "… will be …", "I think a new hospital will be built near the river.", 7, /\bwill be\b|\bgoing to be\b|\bwould like\b/, [rule(/\bwill (built|opened|made|launched|repaired)\b/, "will be $1", "will be + третья форма. || will be + үшінші форма.", "passive")]),
        talk("What at home hasn't been fixed or cleaned yet?", "… hasn't been … yet.", "The kitchen light hasn't been fixed yet, and the windows haven't been cleaned.", 7, /\b(has|have) not been\b/, [rule(/\bhasn't (fixed|cleaned|washed|repaired) yet\b/, "hasn't been $1 yet", BEEN, "passive")]),
      ],
    },
  ),
  lesson(
    "PI-09-04",
    "Сегодня вы запомните пары «глагол + предлог»: depend on, belong to, look for, worried about. || Бүгін «етістік + предлог» жұптарын есте сақтайсыз: depend on, belong to, look for, worried about.",
    [
      "Тимур, поможешь мне с новым телефоном? || Тимур, жаңа телефоныма көмектесесің бе?",
      "Конечно, Әже! В чём проблема? || Әрине, Әже! Не болды?",
      "Батарея так быстро садится. На сколько её хватает? || Батареясы тез бітеді. Қаншаға жетеді өзі?",
      "Зависит от приложений, которыми ты пользуешься. || Қолданатын қосымшаларыңа байланысты.",
      "А чья это чёрная зарядка? Я нашла её у себя в сумке. || Ал мына қара зарядтағыш кімдікі? Сөмкемнен тауып алдым.",
      "О, я её искал! И, Әже, не волнуйся о своих данных, просто никогда никому не говори коды. || О, мен оны іздеп жүр едім! Әже, деректерің үшін уайымдама, тек кодтарыңды ешқашан ешкімге айтпа.",
    ],
    [
      "It depends on the battery. :: Это зависит от батареи. || Бұл батареяға байланысты.",
      "Who does this charger belong to? :: Чья это зарядка? || Мына зарядтағыш кімдікі?",
      "I'm looking for a phone case. :: Я ищу чехол для телефона. || Телефонға қап іздеп жүрмін.",
      "Can you help me with my laptop? :: Поможете мне с ноутбуком? || Ноутбугыма көмектесесіз бе?",
      "I'm worried about my data. :: Я беспокоюсь о своих данных. || Деректерім үшін уайымдаймын.",
      "I've never heard of it. :: Я никогда об этом не слышал(а). || Ол туралы ешқашан естімегенмін.",
    ],
    {
      understand: [
        q("What's the problem with Gulnar's phone?", "The battery dies fast :: «The battery dies so fast.»", "The screen is broken :: Дело в батарее. || Мәселе батареяда.", "It's too old :: Телефон новый. || Телефон жаңа."),
        q("Who does the black charger belong to?", "Timur :: «Oh — I was looking for that!»", "Gulnar :: Она нашла её в сумке. || Ол оны сөмкесінен тапты.", "A shop :: Её искал Тимур. || Оны Тимур іздеп жүрген."),
        q("What must Gulnar never do?", "Tell people her codes :: «Just never tell anyone your codes.»", "Use apps :: Приложениями пользоваться можно. || Қосымшаларды қолдануға болады.", "Call Timur :: Речь о кодах. || Әңгіме кодтар туралы."),
      ],
      choose: [
        gap("От чего зависит цена? || Баға неге байланысты?", "The price depends ___ the size.", `on :: ${DEP}`, `from :: ${DEP}`, `of :: ${DEP}`),
        gap("Чей это зонт? || Бұл кімнің қолшатыры?", "This umbrella belongs ___ Anna.", `to :: ${DEP}`, `for :: ${DEP}`, `– :: ${DEP}`),
        gap("Ключи пропали. || Кілт жоғалды.", "I'm looking ___ my keys.", "for :: look for — искать. || look for — іздеу.", "at :: look at — смотреть на. || look at — қарау.", "after :: look after — заботиться. || look after — қамқорлық жасау."),
        gap("Завтра трудный экзамен. || Ертең қиын емтихан.", "I'm worried ___ my exam.", `about :: ${DEP}`, `for :: ${DEP}`, `of :: ${DEP}`),
      ],
      build: [
        build("Попросите помочь с домашним заданием. || Үй тапсырмасына көмек сұраңыз.", "Can|you|help|me|with|my|homework?", DEP, { extra: ["in"] }),
        build("Узнайте, чья машина стоит у двери. || Есік алдындағы көлік кімдікі екенін біліңіз.", "Who|does|this|car|belong|to?", "to стоит в конце. || to соңында тұрады."),
        build("Поедете ли вы в горы? Всё решит погода. || Тауға барасыз ба? Бәрін ауа райы шешеді.", "It|depends|on|the|weather.", DEP),
      ],
      fix: [
        fix("It depends from the weather.", ["It depends on the weather."], /\bfrom\b/, "Измените предлог. || Предлогты өзгертіңіз.", DEP, "prepositions"),
        fix("Can you help me in my laptop?", ["Can you help me with my laptop?"], /\bin my\b/, "Измените предлог. || Предлогты өзгертіңіз.", DEP, "prepositions"),
        fix("Whose belongs this bag?", ["Who does this bag belong to?", "Whose bag is this?", "Whose is this bag?"], /\bwhose belongs\b/, "Начните: Who does… || Былай бастаңыз: Who does…", "Who does it belong to? || Кімдікі: Who does it belong to?", "questions"),
      ],
      talk: [
        talk("How long does your phone battery work? What does it depend on?", "It depends on …", "It works for one day, but it depends on how many videos I watch.", 8, /\bdepends? on\b/, [rule(/\bdepends? (?:from|of|in|at)\b/, "depends on", DEP, "prepositions")]),
        talk("What are you worried about at the moment?", "I'm worried about …", "I'm worried about my exam because I haven't got enough time.", 6, /\bworr(?:y|ied)\b/, [rule(/\bworried (?:of|from) (my|the|this|our)\b/, "worried about $1", DEP, "prepositions")]),
        talk("Something isn't working and you need help. Ask me.", "Can you help me with …?", "Can you help me with my printer? I'm looking for the right button.", 7, /\bhelp me\b/, [rule(/\bhelp me (?:in|on|about) (?:my|the|this) (laptop|computer|phone|printer|homework|English|problem|exam|app)\b/, "help me with my $1", DEP, "prepositions")]),
      ],
    },
  ),
  lesson(
    "PI-09-05",
    "Сегодня вы научитесь сдавать технику в ремонт: There's a problem with… It keeps… || Бүгін техниканы жөндеуге беруді үйренесіз: There's a problem with… It keeps…",
    [
      "Здравствуйте. У меня проблема с ноутбуком. Он постоянно выключается. || Сәлеметсіз бе. Ноутбугымда ақау бар. Қайта-қайта өшіп қалады.",
      "Понятно. Когда вы его купили? || Түсінікті. Оны қашан сатып алдыңыз?",
      "Две недели назад. Он ещё на гарантии, вот чек. || Екі апта бұрын. Әлі кепілдікте, міне чегі.",
      "Хорошо. Сначала нужно его проверить. || Жарайды. Алдымен тексеруіміз керек.",
      "Можете починить его или дать новый? || Жөндей аласыз ба немесе жаңасын бересіз бе?",
      "Если починить нельзя, вы получите новый. || Жөндеуге келмесе, жаңасын аласыз.",
      "Сколько это займёт? || Қанша уақыт кетеді?",
      "Около трёх дней. || Шамамен үш күн.",
    ],
    [
      "There's a problem with my laptop. :: У меня проблема с ноутбуком. || Ноутбугымда ақау бар.",
      "It keeps switching off. :: Он постоянно выключается. || Ол қайта-қайта өшіп қалады.",
      "I bought it two weeks ago. :: Я купил(а) его две недели назад. || Оны екі апта бұрын сатып алдым.",
      "It's still under warranty. :: Он ещё на гарантии. || Ол әлі кепілдікте.",
      "Can you fix it or give me a new one? :: Можете починить его или дать новый? || Жөндей аласыз ба немесе жаңасын бересіз бе?",
      "How long will it take? :: Сколько это займёт? || Қанша уақыт кетеді?",
    ],
    {
      understand: [
        q("What's wrong with the laptop?", "It switches off again and again :: «It keeps switching off.»", "It's very slow :: Он выключается. || Ол өшіп қалады.", "It has no sound :: Он выключается. || Ол өшіп қалады."),
        q("When will Madina get a new laptop?", "If they can't fix the old one :: «If it can't be fixed, you'll get a new one.»", "Today :: Сначала его проверят. || Алдымен тексереді.", "Never :: Новый дадут, если не починят. || Жөндей алмаса, жаңасын береді."),
        q("How long will it take?", "About three days :: «About three days.»", "Two weeks :: Две недели назад она его купила. || Екі апта бұрын сатып алды.", "One hour :: Около трёх дней. || Шамамен үш күн."),
      ],
      choose: [
        gap("Начните жалобу. || Шағымды бастаңыз.", "There's a problem ___ my phone.", "with :: a problem with. || problem сөзімен with.", "in :: a problem with. || problem сөзімен with.", "of :: a problem with. || problem сөзімен with."),
        gap("Это повторяется снова и снова. || Бұл қайта-қайта болады.", "The screen keeps ___ black.", `going :: ${KEEP}`, `to go :: ${KEEP}`, `go :: ${KEEP}`),
        gap("Гарантия ещё год. || Кепілдік тағы бір жыл.", "It's still ___ warranty.", "under :: under warranty — на гарантии. || under warranty — кепілдікте.", "on :: Говорят under warranty. || under warranty деп айтады.", "in :: Говорят under warranty. || under warranty деп айтады."),
        gap("Спросите о сроке ремонта. || Жөндеу мерзімін сұраңыз.", "___ will it take?", `How long :: ${LONG}`, "How much time it :: Порядок: How long will it take? || Реті: How long will it take?", "How many :: О времени: How long. || Уақыт туралы: How long."),
      ],
      build: [
        build("Пожалуйтесь на машину. || Көлігіңізге шағымданыңыз.", "There's|a|problem|with|my|car.", "There's a problem with + что. || There's a problem with + не.", { extra: ["in"] }),
        build("Телефон сам звонит людям! || Телефон адамдарға өзі қоңырау шалады!", "My phone|keeps|calling|people|at|night.", KEEP, { also: ["At night My phone keeps calling people"] }),
        build("Скажите, когда купили часы. || Сағатты қашан алғаныңызды айтыңыз.", "I|bought|this watch|only|a|month|ago.", W.time, { also: ["I bought this watch a month ago only"] }),
      ],
      fix: [
        fix("It keeps to switch off.", ["It keeps switching off."], /\bto switch\b/, "Измените форму глагола. || Етістік формасын өзгертіңіз.", KEEP, "verb_form"),
        fix("How much time it will take?", ["How long will it take?", "How much time will it take?"], /\bit will\b/, "Проверьте порядок слов. || Сөздердің ретін тексеріңіз.", LONG, "word_order"),
        fix("I have bought it two weeks ago.", ["I bought it two weeks ago.", "Two weeks ago I bought it."], /\bhave bought\b/, "Сказано когда: two weeks ago. || Қашан екені айтылған: two weeks ago.", W.time, "tenses"),
      ],
      talk: [
        talk("You're at the repair shop. What's the problem with your phone or laptop?", "There's a problem with … It keeps …", "There's a problem with my phone. It keeps switching off when I call people.", 9, /\bproblem\b|\bkeeps?\b/, [
          rule(/\bkeeps to (\w+)/, "keeps {$1:ing}", KEEP, "verb_form"),
          rule(/\bproblem (?:in|of|on) my\b/, "problem with my", "a problem with. || problem сөзімен with.", "prepositions"),
        ]),
        talk("When did you buy it? Have you got the receipt?", "I bought it … It's still …", "I bought it three months ago. It's still under warranty, and here's the receipt.", 8, /\bbought\b|\bwarranty\b|\breceipt\b/, [rule(/\bI(?:'ve| have) bought (it|this) (.{0,20}ago|last \w+|yesterday)\b/, "I bought $1 $2", W.time, "tenses"), rule(/\bbuyed\b/, "bought", "buy → bought. || buy сөзінің өткен шағы — bought.", "tenses")]),
        talk("What do you want from the shop? And ask about the time.", "Can you …? How long …?", "Can you fix it or give me a new one? How long will it take?", 9, /\bcan you\b|\bcould you\b|\bhow long\b/, [rule(/\bhow (?:long|much time) it will take\b(?=\?)/i, "how long will it take", LONG, "word_order")]),
      ],
    },
  ),
  lesson(
    "PI-09-06",
    "Сегодня вы выберете лучшее изобретение и докажете, почему оно лучшее. || Бүгін ең керемет өнертабысты таңдап, неге үздік екенін дәлелдейсіз.",
    [
      "Итак, команда: лучшее изобретение в истории. Мадина? || Сонымен, команда: тарихтағы ең керемет өнертабыс. Мадина?",
      "По-моему, лучшее изобретение — холодильник. Им каждый день пользуются миллионы людей! || Менің ойымша, ең керемет өнертабыс — тоңазытқыш. Оны күн сайын миллиондаған адам қолданады!",
      "Интернет. Его изобрели давно, но с тех пор сильно улучшили. || Интернет. Ол баяғыда ойлап табылған, бірақ содан бері көп жетілдірілді.",
      "Велосипед. Он из металла и резины, и ему никогда не нужна зарядка! || Велосипед. Ол металл мен резеңкеден жасалған, зарядтағыш та керек емес!",
      "Если бы я мог изобрести что угодно, я бы изобрёл телефон, который никогда не садится. || Кез келген нәрсені ойлап таба алсам, заряды ешқашан бітпейтін телефон ойлап табар едім.",
      "Тогда его разработала бы моя команда! || Онда оны менің командам жасар еді!",
    ],
    [
      "In my opinion, the best invention is the phone. :: По-моему, лучшее изобретение — телефон. || Менің ойымша, ең керемет өнертабыс — телефон.",
      "It's used by millions of people every day. :: Им каждый день пользуются миллионы людей. || Оны күн сайын миллиондаған адам қолданады.",
      "It was invented a long time ago. :: Его изобрели давно. || Ол баяғыда ойлап табылған.",
      "It has been improved a lot. :: Его сильно улучшили. || Ол көп жетілдірілді.",
      "If I could invent anything, I'd invent a robot that cooks. :: Если бы я мог(ла) изобрести что угодно, я бы изобрёл (изобрела) робота, который готовит. || Кез келген нәрсені ойлап таба алсам, тамақ пісіретін робот ойлап табар едім.",
    ],
    {
      understand: [
        q("Why does Madina choose the fridge?", "Millions of people use it every day :: «It's used by millions of people every day!»", "It's cheap :: О цене она не говорит. || Ол бағасы туралы айтпайды.", "It was invented in Kazakhstan :: Об этом она не говорит. || Ол бұл туралы айтпайды."),
        q("What is good about the bike, in Erik's opinion?", "It doesn't need a charger :: «It never needs a charger!»", "It's fast :: Он говорит о зарядке. || Ол зарядтағыш туралы айтады.", "It's new :: Он говорит о зарядке. || Ол зарядтағыш туралы айтады."),
        q("What would Sam invent?", "A phone that never dies :: «I'd invent a phone that never dies.»", "A robot :: Сэм говорит о телефоне. || Сэм телефон туралы айтады.", "A better fridge :: Холодильник выбрала Мадина. || Тоңазытқышты Мадина таңдады."),
      ],
      choose: [
        gap("Им пользуются все. || Оны бәрі қолданады.", "It's ___ by everybody.", `used :: ${W.passive}`, "use :: Нужна третья форма: used. || Үшінші форма керек: used.", "using :: Нужна третья форма: used. || Үшінші форма керек: used."),
        gap("Это было давно. || Бұл баяғыда болған.", "The wheel ___ thousands of years ago.", `was invented :: ${W.time}`, `has been invented :: ${W.time}`, "invented :: Колесо само не изобретало! || Дөңгелек өзі ойлап тапқан жоқ!"),
        gap("Мечта. || Арман.", "If I ___ fly, I'd visit you every day.", "could :: Мечта: could. || Арман: could.", "can :: Это мечта: could. || Бұл арман: could.", `would can :: ${W.ifWould}`),
        gap("Робот, но какой? || Робот, бірақ қандай?", "I want a robot ___ cleans the house.", "that :: that — «который», о предмете. || that — затты сипаттайды.", "who :: who — о людях. || who — адамдар туралы.", "what :: По-английски that или which. || Ағылшынша that немесе which."),
      ],
      build: [
        build("Назовите лучшее изобретение. || Ең керемет өнертабысты атаңыз.", "In my opinion,|the|best|invention|is|the|washing machine.", "the best + предмет. || the best + зат.", { also: ["The washing machine is the best invention in my opinion"] }),
        build("Помечтайте о летающей машине. || Ұшатын көлік туралы армандаңыз.", "If|I|could,|I'd|invent|a flying|car.", "If I could…, I'd… || Арман: If I could…, I'd…", { also: ["I'd invent a flying car If I could"], extra: ["can"] }),
        build("Расскажите, как изменились телефоны. || Телефондар қалай өзгергенін айтыңыз.", "Phones|have|been|improved|a lot|since|2000.", BEEN),
      ],
      fix: [
        fix("It uses by millions of people.", ["It's used by millions of people.", "It is used by millions of people."], /\bit uses\b/, "Им пользуются, а не он пользуется. || Ол қолданбайды, оны қолданады.", W.passive, "passive"),
        fix("It has been invented a long time ago.", ["It was invented a long time ago."], /\bhas been\b/, "Сказано когда: a long time ago. || Қашан екені айтылған: a long time ago.", W.time, "tenses"),
        fix("If I can invent anything, I'd invent a robot cook.", ["If I could invent anything, I'd invent a robot cook.", "If I could invent anything, I would invent a robot cook."], /\bif i can\b/, "Это мечта: can → … || Бұл арман: can → …", "If I could…, I'd… || Арман: If I could…, I'd…", "conditionals"),
      ],
      talk: [
        talk("What is the best invention ever, in your opinion? Why?", "In my opinion, the best invention is … because …", "In my opinion, the best invention is the washing machine because it saves a lot of time.", 10, /\bbest\b|\binvention\b/, [rule(/\b(?:on|by) my opinion\b/i, "in my opinion", "in my opinion. || opinion сөзімен in.", "prepositions")]),
        talk("Tell me more: what is it made of, who uses it, when was it invented?", "It's made of … It's used by … It was invented …", "It's made of metal and plastic. It's used by millions of people every day.", 9, /\b(made|used|invented|improved)\b/, [
          rule(/(?:^|[.!,] |\band |\bbut )it (made|used|invented) (of|by|in)\b/i, "it's $1 $2", W.passive, "passive"),
          rule(/\bit has been invented (.{0,20}ago|in \d{4})\b/i, "it was invented $1", W.time, "tenses"),
        ]),
        talk("What would you invent if you could invent anything?", "If I could invent anything, I'd invent …", "If I could invent anything, I'd invent a bag that never gets heavy.", 9, /\bif i could\b|\bwould\b|\binvent\b/, [rule(/\bif I (?:can|would can|will can)\b/i, "if I could", "Мечта: If I could… || Арман: If I could…", "conditionals")]),
      ],
    },
  ),
  lesson(
    "PI-R4-01",
    "Сегодня вы нашли чужой телефон: повторите темы 7–9 и верните его хозяйке. || Бүгін бөтен телефон тауып алдыңыз: 7–9-тақырыптарды қайталап, оны иесіне қайтарасыз.",
    [
      "Алия, смотри, я нашла телефон. Его оставили на столе в кафе. || Әлия, қара, телефон тауып алдым. Кафедегі үстелде қалып қойыпты.",
      "Как он выглядит? || Ол қандай?",
      "Он металлический, и у него красный чехол. Потом он зазвонил: это была хозяйка! || Металдан жасалған, қызыл қабы бар. Содан кейін шырылдады: иесі екен!",
      "Что она сказала? || Ол не деді?",
      "Сказала, что забыла его там утром. Попросила принести его в кафе в шесть. || Таңертең сонда ұмытып кеткенін айтты. Сағат алтыда кафеге әкелуімді сұрады.",
      "И что? || Сосын?",
      "Я решила отдать его администратору и подождать. Если бы я потеряла телефон, я бы очень волновалась! || Оны әкімшіге беріп, күтуге шешім қабылдадым. Телефонымды жоғалтсам, қатты уайымдар едім!",
      "Ещё одна история для газеты! || Газетке тағы бір әңгіме!",
    ],
    [
      "I found a phone — it was left on a table. :: Я нашёл (нашла) телефон: его оставили на столе. || Телефон тауып алдым: үстелде қалып қойыпты.",
      "It's made of metal and it's got a red case. :: Он металлический, с красным чехлом. || Ол металдан жасалған, қызыл қабы бар.",
      "The owner said she had left it there in the morning. :: Хозяйка сказала, что забыла его там утром. || Иесі оны таңертең сонда ұмытып кеткенін айтты.",
      "She asked me to bring it to the café. :: Она попросила меня принести его в кафе. || Ол оны кафеге әкелуімді сұрады.",
      "I decided to give it to the manager. :: Я решил(а) отдать его администратору. || Оны әкімшіге беруге шешім қабылдадым.",
      "If I lost my phone, I'd be really worried. :: Если бы я потерял(а) телефон, я бы очень волновался (волновалась). || Телефонымды жоғалтсам, қатты уайымдар едім.",
    ],
    {
      understand: [
        q("Where did Madina find the phone?", "On a table in a café :: «It was left on a table in the café.»", "In the street :: Он лежал на столе в кафе. || Ол кафедегі үстелде жатты.", "In her bag :: Он лежал на столе в кафе. || Ол кафедегі үстелде жатты."),
        q("What did the owner ask Madina to do?", "Bring the phone to the café at six :: «She asked me to bring it to the café at six.»", "Call the police :: Хозяйка просила принести телефон. || Иесі телефонды әкелуін сұрады.", "Buy a new case :: Хозяйка просила принести телефон. || Иесі телефонды әкелуін сұрады."),
        q("Who has the phone now?", "The manager :: «I decided to give it to the manager.»", "Aliya :: Мадина отдала его администратору. || Мадина оны әкімшіге берді.", "The police :: Мадина отдала его администратору. || Мадина оны әкімшіге берді."),
      ],
      choose: [
        gap("Сумку кто-то забыл. || Біреу сөмкесін ұмытып кетіпті.", "This bag ___ in the taxi.", `was left :: ${W.passive}`, "was leave :: Нужна третья форма: left. || Үшінші форма керек: left.", "left :: Сумка сама не уходила! || Сөмке өзі кеткен жоқ!"),
        gap("Он: «I've lost my dog». Передайте. || Ол: «I've lost my dog». Жеткізіңіз.", "He said he ___ his dog.", `had lost :: ${W.back}`, `has lost :: ${W.back}`, "had lose :: Нужна третья форма: lost. || Үшінші форма керек: lost."),
        gap("Вы приняли решение. || Шешім қабылдадыңыз.", "I decided ___ the owner.", "to call :: decide + to + глагол. || decide + to + етістік.", "calling :: decide + to + глагол. || decide + to + етістік.", "call :: decide + to + глагол. || decide + to + етістік."),
        gap("Представьте. || Елестетіп көріңіз.", "If I ___ a wallet, I'd look for the owner.", `found :: ${W.ifWould}`, `would find :: ${W.ifWould}`, "founded :: find → found. || find сөзінің өткен шағы — found."),
      ],
      build: [
        build("Опишите свою потерянную сумку. || Жоғалған сөмкеңізді сипаттаңыз.", "It's|made|of|leather|and|it's got|two pockets.", MADE, { extra: ["from"], also: ["It's got two pockets and it's made of leather"] }),
        build("Хозяин: «Please wait». Передайте. || Иесі: «Please wait». Жеткізіңіз.", "The owner|asked|me|to|wait|there.", "asked + кого + to + глагол. || asked + кімнен + to + етістік."),
        build("Представьте, что потеряли паспорт. || Паспортыңызды жоғалттым деп елестетіңіз.", "If|I|lost|my passport,|I'd|call|the police.", W.ifWould, { also: ["I'd call the police If I lost my passport"] }),
      ],
      fix: [
        fix("The phone was leave on the table.", ["The phone was left on the table."], /\bleave\b/, "Нужна третья форма. || Үшінші форма керек.", W.passive, "passive"),
        fix("She said me she had lost it.", ["She told me she had lost it.", "She said she had lost it.", "She told me that she had lost it."], /\bsaid me\b/, "Есть «мне». Какой глагол? || «Маған» бар. Қай етістік?", "told me, но said без человека. || told me, бірақ said адамсыз.", "vocabulary"),
        fix("If I would lose my phone, I'd be worried.", ["If I lost my phone, I'd be worried.", "If I lost my phone, I would be worried."], /\bif i would\b/, "После if нет would. || if сөзінен кейін would жоқ.", W.ifWould, "conditionals"),
      ],
      talk: [
        talk("You've lost your bag. The café manager asks: “What does it look like?”", "It's made of … and it's got …", "It's a small black bag. It's made of leather and it's got a long strap.", 9, /\bit\b/, [rule(/(?:^|[.!,] |\band |\bbut )it made of\b/i, "it's made of", W.passive, "passive")]),
        talk("You found a phone and it rang. What did the owner say and ask?", "She said … She asked me to …", "She said she had left it in the café. She asked me to wait there.", 10, /\b(said|asked|told)\b/, [
          rule(/\bsaid me\b/, "told me", "told me, но said без человека. || told me, бірақ said адамсыз.", "vocabulary"),
          rule(/\basked me (wait|bring|give|come|take|send|help)\b/, "asked me to $1", "asked + кого + to + глагол. || asked + кімнен + to + етістік.", "reported_speech"),
        ]),
        talk("How would you feel if you lost your phone? What would you do?", "If I lost my phone, I'd …", "If I lost my phone, I'd be really worried and I'd call my number.", 9, /\bwould\b|\bif\b|\bi had\b/, [rule(/\bif I would (lose|lost|be)\b/i, "if I lost", W.ifWould, "conditionals")]),
      ],
    },
  ),
  lesson(
    "PI-R5-01",
    "Последний урок уровня! Вспомните, что было раньше, и расскажите, чему вы научились. || Деңгейдің соңғы сабағы! Бұрын қандай болғанын еске түсіріп, не үйренгеніңізді айтыңыз.",
    [
      "С возвращением, Дана! Как Манчестер? || Қош келдің, Дана! Манчестер қалай екен?",
      "Потрясающе. Вначале я совсем не понимала Элли: она говорила так быстро! || Керемет. Басында Эллиді мүлдем түсінбедім: ол тым жылдам сөйлейтін!",
      "Но за этот год я многому научилась. Теперь я намного увереннее, чем в прошлом году. || Бірақ осы жылы көп нәрсе үйрендім. Қазір былтырғыдан әлдеқайда сенімдімін.",
      "Твоя преподавательница английского в Манчестере что-то сказала, да? || Манчестердегі ағылшын мұғалімің бірдеңе деді ғой, иә?",
      "Она сказала, что моя речь намного улучшилась! Если продолжу заниматься, сдам экзамен в июне. || Ол сөйлеуім әлдеқайда жақсарғанын айтты! Жаттыға берсем, маусымда емтихан тапсырамын.",
      "А потом? || Содан кейін ше?",
      "Будь у меня больше времени, я бы каждый день смотрела фильмы без субтитров. Но сначала мамин бешбармак! || Уақытым көбірек болса, күн сайын субтитрсіз фильм көрер едім. Бірақ алдымен анамның бешбармағы!",
    ],
    [
      "When I started, I couldn't understand films. :: Вначале я не понимал(а) фильмы. || Басында фильмдерді түсінбейтінмін.",
      "I've learned a lot this year. :: За этот год я многому научился (научилась). || Осы жылы көп нәрсе үйрендім.",
      "Now I'm much more confident than last year. :: Теперь я намного увереннее, чем в прошлом году. || Қазір былтырғыдан әлдеқайда сенімдімін.",
      "My teacher told me my speaking had improved. :: Преподаватель сказал мне, что моя речь улучшилась. || Мұғалімім сөйлеуім жақсарғанын айтты.",
      "If I keep practising, I'll pass the exam. :: Если продолжу заниматься, сдам экзамен. || Жаттыға берсем, емтиханды тапсырамын.",
      "If I had more time, I'd watch films without subtitles. :: Будь у меня больше времени, я бы смотрел(а) фильмы без субтитров. || Уақытым көбірек болса, субтитрсіз фильм көрер едім.",
    ],
    {
      understand: [
        q("What was hard for Dana in the beginning?", "Ellie spoke too fast :: «I couldn't understand Ellie at all — she spoke so fast!»", "The food was bad :: О еде в Манчестере она не говорит. || Ол Манчестердегі тамақ туралы айтпайды.", "She had no friends :: Ей было трудно понимать речь. || Оған сөзді түсіну қиын болды."),
        q("What did Dana's teacher tell her?", "Her speaking was much better :: «She told me my speaking had improved a lot!»", "She must stop :: Наоборот, учительница её похвалила. || Керісінше, мұғалімі мақтады.", "The exam was today :: Экзамен в июне. || Емтихан маусымда."),
        q("What will Dana do first at home?", "Eat her mum's food :: «But first — Mum's beshbarmak!»", "Watch a film :: Сначала бешбармак. || Алдымен бешбармак.", "Take an exam :: Экзамен в июне. || Емтихан маусымда."),
      ],
      choose: [
        gap("Год назад не получалось. || Бір жыл бұрын қолыңыздан келмеді.", "A year ago I ___ speak English.", "couldn't :: В прошлом: couldn't. || Өткен шақта: couldn't.", "can't :: A year ago — это прошлое. || A year ago — бұл өткен шақ.", "didn't can :: can в прошлом — could. || can сөзінің өткен шағы — could."),
        gap("Год ещё не закончился. || Жыл әлі біткен жоқ.", "I ___ a lot of words this year.", "'ve learned :: this year ещё идёт: have learned. || this year әлі жүріп жатыр: have learned.", "have learn :: Нужна третья форма: learned. || Үшінші форма керек: learned.", "am learned :: Нужно have. || have керек."),
        gap("Сравните себя с прошлым годом. || Өзіңізді былтырғымен салыстырыңыз.", "I'm ___ more confident now.", "much :: much more — намного. || much more — әлдеқайда.", "very :: very confident, но much more confident. || very confident, бірақ much more confident.", "more :: Одного more достаточно. || Бір more жеткілікті."),
        gap("Реальный план. || Нақты жоспар.", "If I ___ every day, I'll speak well.", `practise :: ${W.ifWill}`, `will practise :: ${W.ifWill}`, "would practise :: Это реальный план, после if настоящее время. || Бұл нақты жоспар, if сөзінен кейін осы шақ."),
      ],
      build: [
        build("Вспомните первый урок. || Бірінші сабақты еске түсіріңіз.", "When|I|started,|I|couldn't|say|much.", "В прошлом: couldn't + глагол. || Өткен шақта: couldn't + етістік.", { also: ["I couldn't say much When I started"], extra: ["can't"] }),
        build("Преподаватель: «You've improved». Передайте. || Мұғалім: «You've improved». Жеткізіңіз.", "My teacher|told|me|I|had|improved.", W.back),
        build("Скажите, что английский теперь легче. || Ағылшын тілі енді оңайырақ екенін айтыңыз.", "English|is|much|easier|than|last year.", W.than),
      ],
      fix: [
        fix("When I started, I can't understand films.", ["When I started, I couldn't understand films.", "When I started, I could not understand films."], /\bcan not\b/, "Это было в прошлом. || Бұл өткен шақта болды.", "В прошлом: couldn't. || Өткен шақта: couldn't.", "tenses"),
        fix("I have learn a lot this year.", ["I have learned a lot this year.", "I've learned a lot this year.", "I have learnt a lot this year.", "I've learnt a lot this year."], /\bhave learn\b/, "Нужна третья форма. || Үшінші форма керек.", W.third, "verb_form"),
        fix("If I will keep practising, I'll pass the exam.", ["If I keep practising, I'll pass the exam.", "If I keep practising, I will pass the exam."], /\bif i will\b/, "Одно слово лишнее. || Бір сөз артық.", W.ifWill, "conditionals"),
      ],
      talk: [
        talk("What couldn't you do in English a year ago? And now?", "A year ago I couldn't …, but now I can …", "A year ago I couldn't talk about my work, but now I can tell stories.", 10, /\bcould not\b|\bnow\b|\bcan\b/, [rule(/\bcouldn't (understood|spoke|said|wrote|told|went)\b/, "couldn't …", "После couldn't глагол в начальной форме. || couldn't сөзінен кейін етістік бастапқы түрде.", "verb_form")]),
        talk("What have you learned this year? How are you different?", "I've learned … I'm much more …", "I've learned a lot of new words, and I'm much more confident than last year.", 9, /\blearn(ed|t)\b|\bmore\b|\bthan\b|\bbetter\b/, [
          rule(/\bI(?:'ve| have) (?:learn|improve) /, "I've learned …", W.third, "verb_form"),
          rule(/\b(more \w+|better|easier) then last\b/, "$1 than last", W.than, "comparison"),
        ]),
        talk("What will you do next? What would you do if you had more time?", "If I keep practising, I'll … If I had more time, I'd …", "If I keep practising, I'll pass my exam. If I had more time, I'd read books in English.", 12, /\bif\b/, [
          rule(/\bif I will (\w+)/i, "if I $1", W.ifWill, "conditionals"),
          rule(/\bif I would (\w+)/i, "if I …", W.ifWould, "conditionals"),
        ]),
      ],
    },
  ),
];
