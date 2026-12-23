import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const DIS = "disappear — исчезнуть. Has disappeared, без been. || disappear — жоғалып кету. Has disappeared, been-сіз.";
const ANY = "anything / something + какой. || anything / something + қандай.";
const OFME = "It was careless of me to + глагол. || It was careless of me to + етістік.";
const TELL = "tell + кому: told me. say — без человека: said. || tell + кімге: told me. say — адамсыз: said.";
const ASKTO = "asked / told + кого + to + глагол. || asked / told + кімге + to + етістік.";
const NOTTO = "Не делать: not to + глагол. || Істемеу: not to + етістік.";
const ACC = "According to — о чужих словах. О себе: In my opinion. || According to — басқаның сөзі. Өз пікіріңіз: In my opinion.";
const SEQ = "First, then, after that, in the end. || Реті: First, then, after that, in the end.";

/** Pre-Intermediate, topic 8 «The Cake Mystery». */
export const PI_08 = [
  lesson(
    "PI-08-01",
    "Сегодня начинается детектив: пропал торт! Вы научитесь описывать загадочное: unusual, mysterious, careless. || Бүгін детектив басталады: торт жоғалды! Жұмбақ нәрсені сипаттауды үйренесіз: unusual, mysterious, careless.",
    [
      "Алия! Мой торт на день рождения исчез! Тимур купил его вчера. || Әлия! Туған күніме алған тортым жоғалып кетті! Тимур оны кеше сатып алған.",
      "Из холодильника на кухне? Когда ты видела его в последний раз? || Асүйдегі тоңазытқыштан ба? Оны соңғы рет қашан көрдің?",
      "Вчера вечером, в десять. Неосторожно было оставлять его там. || Кеше кешке, сағат онда. Оны сонда қалдырғаным абайсыздық болды.",
      "Ты заметила утром что-нибудь необычное? || Таңертең әдеттен тыс бірдеңе байқадың ба?",
      "На кухне было очень чисто. Слишком чисто! Немного загадочно. || Асүй өте таза болды. Тым таза! Сәл жұмбақ.",
      "Настоящая загадка! Обожаю детективы. Береги свои вещи, а торт я найду! || Нағыз жұмбақ! Детективтерді жақсы көремін. Заттарыңа абай бол, ал тортты мен табамын!",
    ],
    [
      "My cake has disappeared! :: Мой торт исчез! || Тортым жоғалып кетті!",
      "Did you see anything unusual? :: Вы заметили что-нибудь необычное? || Әдеттен тыс бірдеңе байқадыңыз ба?",
      "It's a bit mysterious. :: Это немного загадочно. || Бұл сәл жұмбақ.",
      "It was careless of me to leave it there. :: Неосторожно было с моей стороны оставить его там. || Оны сонда қалдырғаным абайсыздық болды.",
      "Be careful with your things. :: Берегите свои вещи. || Заттарыңызға абай болыңыз.",
      "When did you last see it? :: Когда вы видели его в последний раз? || Оны соңғы рет қашан көрдіңіз?",
    ],
    {
      understand: [
        q("When did Madina last see the cake?", "Last night at ten :: «Last night, at ten.»", "This morning :: Утром торта уже не было. || Таңертең торт жоқ болатын.", "Two days ago :: Тимур купил его только вчера. || Тимур оны кеше ғана алды."),
        q("What was unusual about the kitchen?", "It was too clean :: «The kitchen was very clean. Too clean!»", "The window was open :: Мадина говорит о чистоте. || Мадина тазалық туралы айтады.", "The fridge was broken :: Мадина говорит о чистоте. || Мадина тазалық туралы айтады."),
        q("What will Aliya do?", "Look for the cake :: «I'll find the cake!»", "Buy a new cake :: Она будет искать. || Ол іздейді.", "Call the police :: Она сама всё расследует. || Ол өзі тергейді."),
      ],
      choose: [
        gap("Сумки нет на месте. || Сөмке орнында жоқ.", "My bag ___!", `has disappeared :: ${DIS}`, `was disappeared :: ${DIS}`, `is disappeared :: ${DIS}`),
        gap("Вы забыли закрыть окно. Признайтесь. || Терезені жабуды ұмыттыңыз. Мойындаңыз.", "It was careless ___ me.", `of :: ${OFME}`, `from :: ${OFME}`, `by :: ${OFME}`),
        gap("Стекло! Предупредите. || Шыны! Ескертіңіз.", "Be ___ with that glass!", "careful :: -ful — «с чем-то»: осторожный. || -ful — «бар» дегенді білдіреді: абай.", "careless :: -less — «без»: неосторожный. || -less — «жоқ» дегенді білдіреді: абайсыз.", "care :: Нужно прилагательное careful. || careful сын есімі керек."),
        gap("Детектив спрашивает о странном. || Детектив оғаш нәрсе туралы сұрайды.", "Did you hear ___?", `anything unusual :: ${ANY}`, `unusual anything :: ${ANY}`, `anything of unusual :: ${ANY}`),
      ],
      build: [
        build("Спросите о потерянном телефоне. || Жоғалған телефон туралы сұраңыз.", "When|did|you|last|see|your|phone?", W.ask, { extra: ["saw"] }),
        build("Признайтесь в ошибке. || Қатеңізді мойындаңыз.", "It|was|careless|of|me|to|forget|the keys.", OFME),
        build("Опишите странный дом. || Оғаш үйді сипаттаңыз.", "The old|house|looks|a bit|mysterious|at night.", "mystery → mysterious. || mystery — жұмбақ (зат есім), mysterious — жұмбақ (сын есім).", { also: ["At night the old house looks a bit mysterious"] }),
      ],
      fix: [
        fix("My cake was disappeared.", ["My cake has disappeared.", "My cake disappeared."], /\bwas disappeared\b/, "was здесь не нужно. || Мұнда was керек емес.", DIS, "vocabulary"),
        fix("It was careless from me.", ["It was careless of me."], /\bfrom me\b/, "Измените предлог. || Предлогты өзгертіңіз.", OFME, "prepositions"),
        fix("When you saw it last time?", ["When did you last see it?", "When did you see it last?", "When did you see it for the last time?"], /\byou saw\b/, "Нужно did. А saw? || did керек. Ал saw ше?", W.ask, "questions"),
      ],
      talk: [
        talk("Did something of yours ever disappear? What was it?", "My … has disappeared / disappeared …", "My umbrella disappeared last year. I last saw it on the bus.", 8, /\bdisappear\w*\b|\blost\b|\bnever\b/, [rule(/\b(was|is|were|are) disappeared\b/, "disappeared", DIS, "vocabulary")]),
        talk("Have you ever done something careless? What was it?", "It was careless of me to …", "It was careless of me to leave my phone in a taxi.", 7, /\bcareless\b/, [rule(/\bcareless (?:from|by|for) (me|him|her)\b/, "careless of $1", OFME, "prepositions")]),
        talk("You're the detective. Ask me two questions about the cake.", "When did you last …? Did you see anything …?", "When did you last see the cake? Did you see anything unusual in the kitchen?", 9, /\bdid you\b/, [rule(/(?:^|[.?!] )when you (?:last )?saw\b/i, "when did you last see", W.ask, "questions")]),
      ],
    },
  ),
  lesson(
    "PI-08-02",
    "Сегодня вы опросите свидетелей и научитесь передавать их слова: He said he was tired. || Бүгін куәгерлерден сұрап, олардың сөзін жеткізуді үйренесіз: He said he was tired.",
    [
      "Так, я поговорила с тремя соседями. || Сонымен, үш көршімен сөйлестім.",
      "Аскар из двенадцатой комнаты сказал, что весь вечер был в спортзале. || Он екінші бөлмедегі Асқар кеш бойы спортзалда болғанын айтты.",
      "Жанна сказала, что ничего не знает ни о каком торте, но при этом улыбнулась! || Жанна торт туралы ештеңе білмейтінін айтты, бірақ жымиып қойды!",
      "А уборщица сказала, что видела на кухне высокого мужчину в семь утра. || Ал тазалаушы таңғы жетіде асүйде ұзын бойлы ер адамды көргенін айтты.",
      "Высокого мужчину? Как он выглядел? || Ұзын бойлы ер адам? Сырт келбеті қандай екен?",
      "Она сказала, что завтра расскажет больше. Тимур высокий… || Ертең толығырақ айтатынын айтты. Тимурдың бойы ұзын ғой…",
    ],
    [
      "He said he was tired. :: Он сказал, что устал. || Ол шаршағанын айтты.",
      "She said she didn't know anything. :: Она сказала, что ничего не знает. || Ол ештеңе білмейтінін айтты.",
      "She said she had seen a man in the kitchen. :: Она сказала, что видела на кухне мужчину. || Ол асүйде бір ер адамды көргенін айтты.",
      "They said they would call me. :: Они сказали, что позвонят мне. || Олар маған қоңырау шалатынын айтты.",
      "What did he say? :: Что он сказал? || Ол не деді?",
    ],
    {
      understand: [
        q("Where was Askar in the evening?", "At the gym :: «He was at the gym all evening.»", "In the kitchen :: На кухне был высокий мужчина. || Асүйде ұзын бойлы ер адам болды.", "In his room :: Он был в спортзале. || Ол спортзалда болды."),
        q("Why is Zhanna a bit strange?", "She smiled :: «…but she smiled!»", "She cried :: Она улыбнулась. || Ол жымиды.", "She ate a cake :: Она сказала, что ничего не знает. || Ол ештеңе білмейтінін айтты."),
        q("What did the cleaner see?", "A tall man in the kitchen :: «She had seen a tall man in the kitchen at seven in the morning.»", "A cake in the bin :: Она видела мужчину. || Ол ер адамды көрді.", "Timur with a cake :: Имя она не назвала. || Ол атын айтқан жоқ."),
      ],
      choose: [
        gap("Он: «I'm busy». Передайте. || Ол: «I'm busy». Жеткізіңіз.", "He said he ___ busy.", `was :: ${W.back}`, `is :: ${W.back}`, `will be :: ${W.back}`),
        gap("Она: «I'll come». Передайте. || Ол: «I'll come». Жеткізіңіз.", "She said she ___ come.", `would :: ${W.back}`, `will :: ${W.back}`, `did :: ${W.back}`),
        gap("Она: «I don't like fish». Передайте. || Ол: «I don't like fish». Жеткізіңіз.", "She said she ___ like fish.", `didn't :: ${W.back}`, `doesn't :: ${W.back}`, `wasn't :: ${W.didnt}`),
        gap("Он: «I've lost my key». Передайте. || Ол: «I've lost my key». Жеткізіңіз.", "He said he ___ his key.", "had lost :: have → had. || have сөзі had болады.", "has lost :: На шаг в прошлое: had. || Бір саты артқа: had.", "had lose :: Нужна третья форма: lost. || Үшінші форма керек: lost."),
      ],
      build: [
        build("Анна: «I'm at home». Передайте. || Анна: «I'm at home». Жеткізіңіз.", "Anna|said|she|was|at|home.", W.back, { keep: true, extra: ["is"] }),
        build("Они: «We'll help you». Передайте. || Олар: «We'll help you». Жеткізіңіз.", "They|said|they|would|help|me.", W.back),
        build("Спросите, что сказал врач. || Дәрігер не дегенін сұраңыз.", "What|did|the|doctor|say|yesterday?", W.did, { also: ["Yesterday what did the doctor say"] }),
      ],
      fix: [
        fix("What he said?", ["What did he say?"], /\bhe said\b/, "Нужно did. А said? || did керек. Ал said ше?", W.ask, "questions"),
        fix("She said she will call me yesterday, but she didn't.", ["She said she would call me yesterday, but she didn't."], /\bwill\b/, "На шаг в прошлое: will → … || Бір саты артқа: will → …", W.back, "reported_speech"),
        fix("He said he is tired, so he went to bed.", ["He said he was tired, so he went to bed."], /\bhe is\b/, "На шаг в прошлое: is → … || Бір саты артқа: is → …", W.back, "reported_speech"),
      ],
      talk: [
        talk("What did a friend or someone in your family say to you yesterday?", "He / She said (that) …", "My mum said she was tired and she wanted to stay at home.", 8, /\bsaid\b/, [
          rule(/\bsaid me\b/, "told me", TELL, "vocabulary"),
        ]),
        talk("What did your teacher or boss promise? “I will …”", "He / She said he / she would …", "My boss said he would give me a day off next week.", 8, /\bwould\b/, [rule(/\bsaid (?:that )?(he|she|they|we) will (.{1,30}) yesterday\b/, "said $1 would …", W.back, "reported_speech")]),
        talk("You talked to a neighbour about the cake. What did they say?", "He / She said …", "She said she hadn't eaten any cake, but she had heard a noise at night.", 8, /\bsaid\b|\btold\b/, [rule(/\bsaid me\b/, "told me", TELL, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-08-03",
    "Сегодня вы перестанете путать say и tell: He said… — He told me… || Бүгін say мен tell сөздерін шатастырмайтын боласыз: He said… — He told me…",
    [
      "Я позвонила Эрику. Он сказал мне, что всё утро был занят. || Эрикке қоңырау шалдым. Ол маған таңертең бойы бос болмағанын айтты.",
      "А Тимур? || Ал Тимур ше?",
      "Тимур сказал, что это не он. Сказал, что сегодня в общежитии не был. || Тимур бұл мен емес деді. Бүгін жатақханада болмағанын айтты.",
      "Но уборщица сказала мне, что видела высокого мужчину… Скажи правду: Тимур высокий? || Бірақ тазалаушы маған ұзын бойлы ер адамды көргенін айтты… Шыныңды айт: Тимурдың бойы ұзын ба?",
      "Очень высокий. Но он мне ничего не сказал! || Өте ұзын. Бірақ ол маған ештеңе айтқан жоқ!",
      "…Да, всё идёт хорошо. Никому не говори! || …Иә, бәрі жақсы келе жатыр. Ешкімге айтпа!",
    ],
    [
      "Erik told me he was busy. :: Эрик сказал мне, что он занят. || Эрик маған бос емес екенін айтты.",
      "Timur said it wasn't him. :: Тимур сказал, что это не он. || Тимур бұл мен емес деді.",
      "Tell me what happened. :: Расскажите мне, что случилось. || Не болғанын айтып беріңізші.",
      "Don't tell anyone! :: Никому не говорите! || Ешкімге айтпаңыз!",
      "He didn't tell me the truth. :: Он не сказал мне правду. || Ол маған шындықты айтпады.",
    ],
    {
      understand: [
        q("What did Erik tell Madina?", "He was busy all morning :: «He told me he was busy all morning.»", "He ate the cake :: О торте он не говорил. || Ол торт туралы айтқан жоқ.", "He was at the gym :: В спортзале был Аскар. || Спортзалда Асқар болды."),
        q("Was Timur in the dormitory today, in his words?", "No :: «He said he hadn't been in the dormitory today.»", "Yes, at seven :: Он сказал, что не был. || Ол болмағанын айтты.", "Yes, all day :: Он сказал, что не был. || Ол болмағанын айтты."),
        q("What is strange at the end?", "Aliya has a secret :: «Don't tell anyone!»", "Aliya is angry :: Она шепчет, что всё идёт хорошо. || Ол бәрі жақсы деп сыбырлайды.", "Aliya found the cake :: Об этом она не говорит. || Ол бұл туралы айтпайды."),
      ],
      choose: [
        gap("Есть слово «мне». || «Маған» деген сөз бар.", "She ___ me the news.", `told :: ${TELL}`, `said :: ${TELL}`, "told to :: told me — без to. || told me — to-сыз."),
        gap("Кому — не сказано. || Кімге екені айтылмаған.", "He ___ it was cold.", `said :: ${TELL}`, `told :: ${TELL}`, "spoke :: speak — говорить на языке или с кем-то. || speak — тілде немесе біреумен сөйлеу."),
        gap("Попросите рассказать. || Айтып беруін сұраңыз.", "___ me about your trip!", `Tell :: ${TELL}`, `Say :: ${TELL}`, "Speak :: speak to me, но tell me about… || speak to me, бірақ tell me about…"),
        gap("Он соврал. || Ол өтірік айтты.", "He didn't ___ the truth.", "tell :: tell the truth, tell a story. || Тұрақты тіркес: tell the truth, tell a story.", "say :: Устойчиво: tell the truth. || Тұрақты тіркес: tell the truth.", `told :: ${W.didnt}`),
      ],
      build: [
        build("Попросите рассказать историю. || Әңгіме айтуын сұраңыз.", "Tell|me|a|story|about|your|grandpa.", TELL, { extra: ["say"] }),
        build("Передайте слова сестры о вечере. || Әпкеңіздің кеш туралы сөзін жеткізіңіз.", "My sister|told|me|she|was|busy|tonight.", TELL),
        build("Это секрет! || Бұл құпия!", "Don't|tell|anyone|about|the|surprise!", "Не надо: Don't tell anyone. || Тыйым: Don't tell anyone."),
      ],
      fix: [
        fix("He said me he was busy.", ["He told me he was busy.", "He told me that he was busy.", "He said he was busy.", "He said to me he was busy."], /\bsaid me\b/, "Есть «мне». Какой глагол? || «Маған» бар. Қай етістік?", TELL, "vocabulary"),
        fix("She told that she was ill.", ["She said that she was ill.", "She told me that she was ill.", "She said she was ill."], /\btold that\b/, "Кому сказала — неизвестно. || Кімге айтқаны белгісіз.", TELL, "vocabulary"),
        fix("Say me the truth!", ["Tell me the truth!"], /\bsay me\b/, "Измените первое слово. || Бірінші сөзді өзгертіңіз.", TELL, "vocabulary"),
      ],
      talk: [
        talk("What interesting thing did someone tell you this week?", "… told me (that) …", "My colleague told me she was moving to Almaty.", 7, /\btold me\b|\bsaid\b/, [rule(/\bsaid (me|us|him)\b/, "told $1", TELL, "vocabulary"), rule(/\btold that\b/, "said that", TELL, "vocabulary")]),
        talk("Ask me to tell you about something.", "Tell me about …", "Tell me about your best holiday, please.", 5, /\btell me\b/, [rule(/\bsay me\b/i, "tell me", TELL, "vocabulary")]),
        talk("Did anyone ever not tell you the truth? What happened?", "… didn't tell me the truth. He / She said …", "My brother didn't tell me the truth. He said he hadn't eaten my chocolate.", 9, /\b(tell|told|said)\b/, [rule(/\bsa(?:y|id) (?:me )?the truth\b/, "tell the truth", "Устойчиво: tell the truth. || Тұрақты тіркес: tell the truth.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-08-04",
    "Сегодня вы научитесь передавать просьбы: He asked me to wait. She told me not to open it. || Бүгін өтінішті жеткізуді үйренесіз: He asked me to wait. She told me not to open it.",
    [
      "Происходит что-то странное. Управляющий попросил меня подождать в комнате до шести. || Бір оғаш нәрсе болып жатыр. Меңгеруші сағат алтыға дейін бөлмемде күтуімді сұрады.",
      "Правда? Почему? || Шынымен бе? Неге?",
      "Не знаю! А Жанна сказала мне не заходить на кухню. || Білмеймін! Ал Жанна асүйге кірме деді.",
      "Хм. Можешь попросить Эрика мне позвонить? У меня к нему вопрос. || Хм. Эриктен маған қоңырау шалуын сұрай аласың ба? Оған сұрағым бар.",
      "Почему они все сказали мне не входить? || Неге бәрі маған кірме деді?",
      "Может, вор ещё там! Надень красивое платье… для безопасности. || Мүмкін, торт ұрысы әлі сонда шығар! Әдемі көйлегіңді ки… қауіпсіздік үшін.",
    ],
    [
      "The manager asked me to wait in my room. :: Управляющий попросил меня подождать в комнате. || Меңгеруші бөлмемде күтуімді сұрады.",
      "She told me not to open the fridge. :: Она сказала мне не открывать холодильник. || Ол маған тоңазытқышты ашпа деді.",
      "Could you ask him to call me? :: Можете попросить его мне позвонить? || Одан маған қоңырау шалуын сұрай аласыз ба?",
      "Why did she tell you to stay out? :: Почему она сказала вам не входить? || Ол сізге неге кірме деді?",
      "He said sorry. :: Он извинился. || Ол кешірім сұрады.",
    ],
    {
      understand: [
        q("What did the manager ask Madina to do?", "Wait in her room until six :: «The manager asked me to wait in my room until six.»", "Clean the kitchen :: На кухню ей нельзя. || Оған асүйге кіруге болмайды.", "Call Erik :: Об этом просит Алия. || Мұны Әлия сұрайды."),
        q("Where mustn't Madina go?", "Into the kitchen :: «Zhanna told me not to go into the kitchen.»", "Into her room :: В комнате она должна ждать. || Бөлмесінде күтуі керек.", "To the university :: Речь о кухне. || Әңгіме асүй туралы."),
        q("Why does Aliya talk about a nice dress?", "She knows a secret :: Алия шутит и что-то скрывает: праздник уже близко. || Әлия қалжыңдап, бірдеңені жасырып тұр: мереке жақын.", "It's cold :: О холоде она не говорит. || Ол суық туралы айтпайды.", "Madina's dress is dirty :: О грязном платье она не говорит. || Ол кір көйлек туралы айтпайды."),
      ],
      choose: [
        gap("Мама: «Please buy bread». Передайте. || Анам: «Please buy bread». Жеткізіңіз.", "Mum asked me ___ bread.", `to buy :: ${ASKTO}`, `buy :: ${ASKTO}`, `that I buy :: ${ASKTO}`),
        gap("Врач: «Don't run». Передайте. || Дәрігер: «Don't run». Жеткізіңіз.", "The doctor told me ___.", `not to run :: ${NOTTO}`, `don't run :: ${NOTTO}`, `to don't run :: ${NOTTO}`),
        gap("Попросите через друга. || Досыңыз арқылы сұраңыз.", "Could you ask Anna ___ me?", `to help :: ${ASKTO}`, `help :: ${ASKTO}`, `helping :: ${ASKTO}`),
        gap("Он извинился. || Ол кешірім сұрады.", "He ___ sorry.", "said :: Устойчиво: say sorry. || Тұрақты тіркес: say sorry.", "told :: Устойчиво: say sorry. || Тұрақты тіркес: say sorry.", "asked :: say sorry — извиниться. || say sorry — кешірім сұрау."),
      ],
      build: [
        build("Начальник: «Please come early». Передайте. || Бастық: «Please come early». Жеткізіңіз.", "My boss|asked|me|to|come|early.", ASKTO, { extra: ["said"] }),
        build("Бабушка: «Don't worry». Передайте. || Әже: «Don't worry». Жеткізіңіз.", "My grandma|told|me|not|to|worry.", NOTTO),
        build("Попросите передать Сэму о встрече. || Сэмге кездесу туралы айтуын сұраңыз.", "Could|you|ask|Sam|to|come|at|six?", ASKTO),
      ],
      fix: [
        fix("He asked me wait in my room.", ["He asked me to wait in my room."], /\bme wait\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", ASKTO, "reported_speech"),
        fix("She told me don't open the fridge.", ["She told me not to open the fridge."], /\bdo not open\b/, "Вместо don't нужно два слова. || don't орнына екі сөз керек.", NOTTO, "reported_speech"),
        fix("Mum asked that I buy milk.", ["Mum asked me to buy milk."], /\bthat i\b/, "Попросила кого? И to. || Кімнен сұрады? Және to.", ASKTO, "reported_speech"),
      ],
      talk: [
        talk("What did someone ask you to do this week?", "… asked me to …", "My neighbour asked me to help him with his computer.", 7, /\basked (me|us)\b|\btold (me|us)\b/, [
          rule(/\basked me (help|buy|call|come|wait|bring|take|cook|clean|send|give|open|make|go)\b/, "asked me to $1", ASKTO, "reported_speech"),
          rule(/\basked (?:me )?that I\b/, "asked me to", ASKTO, "reported_speech"),
        ]),
        talk("What did your parents tell you not to do when you were a child?", "They told me not to …", "They told me not to play near the road and not to eat snow.", 8, /\bnot to\b/, [rule(/\btold me (?:to )?don't (\w+)/, "told me not to $1", NOTTO, "reported_speech")]),
        talk("You can't find Timur's number, but I'm his friend. Ask me for help.", "Could you ask him to …?", "Could you ask Timur to call me this evening, please?", 7, /\bask \w+ to\b/, [rule(/\bask (him|her|Timur|them) (call|write|come|help|send|text)\b/, "ask $1 to $2", ASKTO, "reported_speech")]),
      ],
    },
  ),
  lesson(
    "PI-08-05",
    "Сегодня вы научитесь рассказывать историю по порядку: First… Then… After that… In the end… || Бүгін әңгімені ретімен айтуды үйренесіз: First… Then… After that… In the end…",
    [
      "Сначала торт исчез из холодильника на кухне. || Алдымен торт асүйдегі тоңазытқыштан жоғалып кетті.",
      "Потом я поговорила с соседями. По словам уборщицы, вор высокий. || Содан кейін көршілермен сөйлестім. Тазалаушының айтуынша, ұрының бойы ұзын.",
      "После этого управляющий попросил Мадину подождать в комнате до шести. || Одан кейін меңгеруші Мадинадан сағат алтыға дейін бөлмесінде күтуін сұрады.",
      "Все говорили ей не заходить на кухню. Странно, правда? || Бәрі оған асүйге кірме деді. Оғаш, солай ма?",
      "А в конце концов… узнаете в следующем выпуске! || Ал соңында… келесі шығарылымда білесіздер!",
    ],
    [
      "First, the cake disappeared. :: Сначала торт исчез. || Алдымен торт жоғалып кетті.",
      "Then Aliya talked to the neighbours. :: Потом Алия поговорила с соседями. || Содан кейін Әлия көршілермен сөйлесті.",
      "After that, the manager asked Madina to wait. :: После этого управляющий попросил Мадину подождать. || Одан кейін меңгеруші Мадинадан күтуін сұрады.",
      "According to Aliya, the thief was tall. :: По словам Алии, вор был высоким. || Әлияның айтуынша, ұрының бойы ұзын болған.",
      "In the end, we found it. :: В конце концов мы его нашли. || Соңында біз оны таптық.",
    ],
    {
      understand: [
        q("What does Aliya do with the story?", "She records it for a newspaper :: «Aliya (recording for the university newspaper)»", "She sings it :: Она записывает репортаж. || Ол репортаж жазып отыр.", "She tells the police :: Это для университетской газеты. || Бұл — университет газетіне."),
        q("Who said the thief was tall?", "The cleaner :: «According to the cleaner, the thief was tall.»", "Madina :: Это слова уборщицы. || Бұл — тазалаушының сөзі.", "The manager :: Он попросил Мадину подождать. || Ол Мадинадан күтуін сұрады."),
        q("Do we know the end of the story?", "Not yet :: «You'll find out in the next episode!»", "Yes, Timur is the thief :: Алия этого не говорит. || Әлия мұны айтпайды.", "Yes, the cake is back :: Конец — в следующем выпуске. || Соңы — келесі шығарылымда."),
      ],
      choose: [
        gap("Первый шаг. || Бірінші қадам.", "___, wash the vegetables.", `First :: ${SEQ}`, "At first :: at first — поначалу, а потом всё изменилось. || at first — басында, кейін бәрі өзгерді.", "In the end :: Это последний шаг. || Бұл — соңғы қадам."),
        gap("Следующий шаг. || Келесі қадам.", "___, we went to a café.", "After that :: after that — после этого. || after that — одан кейін.", "After :: Одного after мало: after that. || Жалғыз after жеткіліксіз: after that.", "After it that :: Нужно after that. || after that керек."),
        gap("Вы передаёте прогноз погоды. || Ауа райы болжамын жеткізесіз.", "___ the forecast, it will snow.", `According to :: ${ACC}`, "According :: Не хватает to. || to жетіспейді.", "In the opinion :: О прогнозе: according to. || Болжам туралы: according to."),
        gap("Своё мнение. || Өз пікіріңіз.", "___, the thief is Timur.", `In my opinion :: ${ACC}`, `According to me :: ${ACC}`, "In my words :: О мнении: in my opinion. || Пікір туралы: in my opinion."),
      ],
      build: [
        build("Как прошло утро? Первый шаг. || Таңыңыз қалай өтті? Бірінші қадам.", "First,|I|had|breakfast|with|my family.", SEQ),
        build("Передайте слова газеты. || Газет сөзін жеткізіңіз.", "According|to|the newspaper,|the museum|is|closed.", ACC, { also: ["The museum is closed according to the newspaper"], extra: ["of"] }),
        build("Закончите историю о потерянном коте. || Жоғалған мысық туралы әңгімені аяқтаңыз.", "In the end,|we|found|the cat|under|the bed.", SEQ, { also: ["We found the cat under the bed in the end"] }),
      ],
      fix: [
        fix("After it, we went home.", ["After that, we went home.", "Then we went home."], /\bafter it\b/, "Измените одно слово. || Бір сөзді өзгертіңіз.", "after that — после этого. || after that — одан кейін.", "vocabulary"),
        fix("According to me, it's a good film.", ["In my opinion, it's a good film.", "I think it's a good film.", "In my opinion, it is a good film."], /\baccording to me\b/, "О своём мнении говорят иначе. || Өз пікірі туралы басқаша айтады.", ACC, "vocabulary"),
        fix("According the cleaner, he was tall.", ["According to the cleaner, he was tall."], /\baccording the\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", "according to. || according сөзімен to.", "prepositions"),
      ],
      talk: [
        talk("How do you make tea or your favourite dish? Tell me step by step.", "First, … Then … After that, …", "First, I boil the water. Then I put tea in the pot. After that, I add milk.", 12, /\b(first|then|after that)\b/, [rule(/(?:^|[.] )after it,/i, "after that,", "after that — после этого. || after that — одан кейін.", "vocabulary")]),
        talk("What did you do yesterday? Tell me in order.", "First, I … Then I … In the end, …", "First, I went to work. Then I met a friend. In the end, we watched a film.", 12, /\b(first|then|after that|in the end)\b/, [rule(/\bat the end,/i, "in the end,", "in the end — в конце концов. || in the end — ақыр соңында.", "prepositions")]),
        talk("Tell me something from the news or from a friend.", "According to …, …", "According to my friend, there's a new café near the station.", 8, /\baccording to\b/, [rule(/\baccording (?!to\b)\w+/i, "according to …", "according to. || according сөзімен to.", "prepositions"), rule(/\baccording to me\b/i, "in my opinion", ACC, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-08-06",
    "Сегодня загадка раскрыта! Вы перескажете всю историю своими словами. || Бүгін жұмбақ шешілді! Бүкіл оқиғаны өз сөзіңізбен айтып бересіз.",
    [
      "Мадина открывает дверь кухни в шесть: «СЮРПРИЗ!» || Мадина сағат алтыда асүйдің есігін ашады: «ТОСЫНСЫЙ!»",
      "Итак, Тимур сказал, что его здесь не было, а он был! Он и есть тот высокий мужчина в семь утра. || Сонымен, Тимур мұнда болмадым деді, ал болған екен! Таңғы жетідегі ұзын бойлы ер адам — сол.",
      "А Эрик сказал мне, что занят, и теперь я знаю почему: он покупал шары! || Ал Эрик маған бос емеспін деді, енді себебін білемін: ол шар сатып алып жүріпті!",
      "Они попросили управляющего не выпускать тебя из комнаты. А я сказала Жанне ничего не говорить. || Олар меңгерушіден сені бөлмеңде ұстауын сұрады. Ал мен Жаннаға ештеңе айтпа дедім.",
      "Значит, это была не кража, а вечеринка-сюрприз! А торт? || Демек, бұл ұрлық емес, тосын кеш екен! Ал торт ше?",
      "Вот он, с двадцатью свечами! || Міне, жиырма шамымен!",
      "В конце концов все смеялись. А у меня есть первая история для газеты! || Соңында бәрі күлді. Ал менің газетке алғашқы әңгімем дайын!",
    ],
    [
      "Timur said he hadn't been there, but he had! :: Тимур сказал, что не был там, а он был! || Тимур онда болмадым деді, ал болған екен!",
      "Erik told me he was busy — and now I know why. :: Эрик сказал мне, что занят, и теперь я знаю почему. || Эрик маған бос емеспін деді, енді себебін білемін.",
      "They asked the manager to keep Madina in her room. :: Они попросили управляющего не выпускать Мадину из комнаты. || Олар меңгерушіден Мадинаны бөлмесінде ұстауын сұрады.",
      "It wasn't a theft — it was a surprise party. :: Это была не кража, а вечеринка-сюрприз. || Бұл ұрлық емес, тосын кеш екен.",
      "In the end, everybody laughed. :: В конце концов все смеялись. || Соңында бәрі күлді.",
    ],
    {
      understand: [
        q("Who was the tall man?", "Timur :: «He was the tall man at seven in the morning.»", "Erik :: Эрик покупал шары. || Эрик шар сатып алып жүрді.", "The manager :: Это был Тимур. || Бұл Тимур еді."),
        q("Why was Erik busy?", "He was buying balloons :: «He was buying balloons!»", "He was working :: Теперь Мадина знает правду. || Енді Мадина шындықты біледі.", "He was sleeping :: Он покупал шары. || Ол шар сатып алып жүрді."),
        q("How old is Madina today?", "Twenty :: «With twenty candles!»", "Seven :: Семь — это время утром. || Жеті — таңғы уақыт.", "We don't know :: На торте двадцать свечей. || Тортта жиырма шам бар."),
      ],
      choose: [
        gap("Он: «I haven't seen it». Передайте. || Ол: «I haven't seen it». Жеткізіңіз.", "He said he ___ it.", "hadn't seen :: haven't → hadn't. || haven't сөзі hadn't болады.", "hasn't seen :: На шаг в прошлое: hadn't. || Бір саты артқа: hadn't.", "hadn't saw :: Нужна третья форма: seen. || Үшінші форма керек: seen."),
        gap("Кому — сказано. || Кімге екені айтылған.", "Zhanna ___ me nothing!", `told :: ${TELL}`, `said :: ${TELL}`, "told to :: told me — без to. || told me — to-сыз."),
        gap("Просьба к Тимуру. || Тимурға өтініш.", "We asked Timur ___ the cake.", `to bring :: ${ASKTO}`, `bring :: ${ASKTO}`, `bringing :: ${ASKTO}`),
        gap("Не одно, а другое. || Бірі емес, екіншісі.", "It ___ a ghost — it was a cat!", "wasn't :: It wasn't… — it was… || Қарсы қою: It wasn't… — it was…", "didn't :: С предметом нужно wasn't. || Зат есіммен wasn't керек.", "isn't :: История в прошлом: wasn't. || Оқиға өткенде: wasn't."),
      ],
      build: [
        build("Соседка: «Don't go in». Передайте. || Көрші: «Don't go in». Жеткізіңіз.", "She|told|me|not|to|go|in.", NOTTO, { extra: ["don't"] }),
        build("Загадка решена: это не вор. || Жұмбақ шешілді: ұры емес.", "It|wasn't|a|thief|— it was|my|brother!", "It wasn't… — it was… || Қарсы қою: It wasn't… — it was…"),
        build("Передайте слова Даны о самолёте. || Дананың ұшақ туралы сөзін жеткізіңіз.", "Dana|said|she|had|missed|her|plane.", W.back, { keep: true }),
      ],
      fix: [
        fix("Erik said me he was busy.", ["Erik told me he was busy.", "Erik said he was busy.", "Erik told me that he was busy."], /\bsaid me\b/, "Есть «мне». Какой глагол? || «Маған» бар. Қай етістік?", TELL, "vocabulary"),
        fix("They asked the manager keep the secret.", ["They asked the manager to keep the secret."], /\bmanager keep\b/, "Не хватает маленького слова. || Кішкентай бір сөз жетіспейді.", ASKTO, "reported_speech"),
        fix("Yesterday Timur said he hasn't been there.", ["Yesterday Timur said he hadn't been there.", "Timur said yesterday he hadn't been there."], /\bhas not\b/, "На шаг в прошлое: hasn't → … || Бір саты артқа: hasn't → …", W.back, "reported_speech"),
      ],
      talk: [
        talk("Tell the cake story in three sentences.", "First, … Then … In the end, …", "First, Madina's cake disappeared. Then Aliya talked to the neighbours. In the end, it was a surprise party.", 13, /\b(first|then|in the end|after that)\b/, [
          rule(/\bcake (?:was|is) disappeared\b/, "cake disappeared", DIS, "vocabulary"),
          rule(/\bsaid (me|him) /, "told $1 ", TELL, "vocabulary"),
        ]),
        talk("What did Timur and Erik say to Madina? Was it true?", "Timur said … Erik told her …", "Timur said he hadn't been there, but it wasn't true. Erik told her he was busy.", 10, /\b(said|told)\b/, [rule(/\bsaid (me|him) /, "told $1 ", TELL, "vocabulary")]),
        talk("Have you ever had or made a surprise for someone? What happened?", "We asked … to … In the end, …", "We asked my dad to come home late. In the end, he was really happy.", 10, undefined, [rule(/\basked (my \w+|him|her|them) (come|wait|go|stay|help|buy|bring)\b/, "asked $1 to $2", ASKTO, "reported_speech")]),
      ],
    },
  ),
];
