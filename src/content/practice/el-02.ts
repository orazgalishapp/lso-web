import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const PLAY = "play — игры: football, chess. || play — ойындар: football, chess.";
const GO = "go — занятия на -ing: go swimming. || go — -ing-пен аяқталатын істер: go swimming.";
const DO = "do — упражнения и единоборства: do yoga, do boxing. || do — жаттығу мен жекпе-жек: do yoga, do boxing.";
const OFTEN = "always, usually, often, never — перед действием, но после am / is / are. || always, usually, often, never — іс-әрекеттің алдында, бірақ am / is / are сөздерінен кейін.";

const sport = [
  rule(/\bplay (swimming|running|skiing|cycling|shopping)\b/, "go $1", GO, "vocabulary"),
  rule(/\bplay (yoga|boxing|karate|judo)\b/, "do $1", DO, "vocabulary"),
  rule(/\b(?:do|go) (football|chess|tennis|basketball|volleyball)\b/, "play $1", PLAY, "vocabulary"),
  rule(/\bgo to (swimming|running|skiing|shopping)\b/, "go $1", "go swimming — без to. || go swimming — to-сыз.", "prepositions"),
];

/** Elementary, topic 2 «Free time». */
export const EL_02 = [
  lesson(
    "EL-02-01",
    "Сегодня вы научитесь рассказывать о хобби и спорте: что любите, что терпеть не можете — и выбирать play, go или do. || Бүгін хобби мен спорт туралы айтуды үйренесіз: нені жақсы көресіз, нені жек көресіз — және play, go, do сөздерінің қайсысы керек.",
    [
      "Какой спорт ты любишь, Тимур? || Қандай спортты жақсы көресің, Тимур?",
      "Очень люблю бокс. Занимаюсь боксом в спортзале. || Боксты қатты жақсы көремін. Спортзалда бокспен айналысамын.",
      "А я играю в футбол каждую субботу. А ты, Дана? || Мен әр сенбіде футбол ойнаймын. Ал сен ше, Дана?",
      "Я хожу плавать. И очень люблю музыку. || Мен жүзуге барамын. Музыканы да қатты жақсы көремін.",
      "А покупки любишь, Сэм? || Дүкен аралағанды ұнатасың ба, Сэм?",
      "Нет! Терпеть не могу ходить по магазинам. || Жоқ! Дүкен аралағанды жек көремін.",
    ],
    [
      "I really like boxing. :: Я очень люблю бокс. || Мен боксты қатты жақсы көремін.",
      "I quite like chess. :: Мне довольно нравятся шахматы. || Маған шахмат біршама ұнайды.",
      "I hate shopping. :: Терпеть не могу ходить по магазинам. || Дүкен аралағанды жек көремін.",
      "I play football. :: Я играю в футбол. || Мен футбол ойнаймын.",
      "I go swimming. :: Я хожу плавать. || Мен жүзуге барамын.",
      "I do yoga. :: Я занимаюсь йогой. || Мен йогамен айналысамын.",
    ],
    {
      understand: [
        q("Где Тимур занимается боксом? || Тимур бокспен қайда айналысады?", "at the gym :: «I do boxing at the gym.»", "at home :: Тимур сказал: at the gym. || Тимур at the gym деді.", "at university :: В университете учится Дана. || Университетте Дана оқиды."),
        q("Что делает Дана? || Дана немен айналысады?", "She goes swimming :: «I go swimming.»", "She plays football :: В футбол играет Сэм. || Футболды Сэм ойнайды.", "She does boxing :: Боксом занимается Тимур. || Бокспен Тимур айналысады."),
        q("Что Сэм терпеть не может? || Сэм нені жек көреді?", "shopping :: «I hate shopping.»", "football :: Он играет каждую субботу. || Ол әр сенбіде ойнайды.", "music :: О музыке говорит Дана. || Музыка туралы Дана айтады."),
      ],
      choose: [
        gap("Вы ходите в бассейн. || Сіз бассейнге барасыз.", "I ___ swimming on Sundays.", `go :: ${GO}`, `play :: ${PLAY}`, `do :: ${DO}`),
        gap("Шахматы — ваша игра. || Шахмат — сіздің ойыныңыз.", "I ___ chess with my dad.", `play :: ${PLAY}`, `go :: ${GO}`, `do :: ${DO}`),
        gap("Вы очень любите музыку. || Сіз музыканы қатты жақсы көресіз.", "I ___ like music.", "really :: Очень люблю — really like. || Қатты жақсы көремін — really like.", "very :: С like слово very не ставят. || like сөзінің алдына very қойылмайды.", "much :: much стоит в конце: I like it very much. || much соңында тұрады: I like it very much."),
        gap("По утрам — йога. || Таңертең — йога.", "She ___ yoga every morning.", "does :: do yoga, а с she — does. || do yoga, ал she сөзімен — does.", "plays :: Йога — не игра. || Йога — ойын емес.", "makes :: make — делать вещь или еду. || make — зат не тамақ жасау."),
      ],
      build: [
        build("Скажите, что очень любите бокс. || Боксты қатты жақсы көретініңізді айтыңыз.", "I|really|like|boxing.", "really стоит перед like. || really like сөзінің алдында тұрады.", { extra: ["very"] }),
        build("Скажите о субботах. || Сенбі күндері туралы айтыңыз.", "I|play|football|every|Saturday.", "Когда — в конце. || Қашан екені соңында айтылады.", { also: ["every Saturday I play football"] }),
        build("Скажите, что не любите бегать. || Жүгіргенді ұнатпайтыныңызды айтыңыз.", "I|do|not|like|running.", W.doNot, { extra: ["am"] }),
      ],
      fix: [
        fix("I very like boxing.", ["I really like boxing.", "I like boxing very much.", "I like boxing a lot."], /\bvery like\b/, "Одно слово нужно заменить. || Бір сөзді ауыстыру керек.", "Перед like — really. || like сөзінің алдында — really.", "word_order"),
        fix("I go to swimming on Mondays.", ["I go swimming on Mondays.", "On Mondays I go swimming."], /\bto swimming\b/, "Одно слово лишнее. || Бір сөз артық.", GO, "prepositions"),
        fix("He plays yoga.", ["He does yoga."], /\bplays? yoga\b/, "Йога — не игра. || Йога — ойын емес.", DO, "vocabulary"),
      ],
      talk: [
        talk("What sport or hobby do you really like?", "I really like … I play / go / do …", "I really like tennis. I play tennis on Sundays.", 6, /\b(like|love)\b/, [E.very, E.noAm, E.on, ...sport]),
        talk("What do you not like?", "I do not like … / I hate …", "I do not like running. I hate shopping.", 4, /\b(not like|hate|not love)\b/, [E.not, E.very]),
        talk("What sport or hobby does your friend like?", "He / She likes … He / She plays / goes / does …", "My friend likes chess. He plays chess every evening.", 7, /\b(likes|loves|plays|goes|does)\b/, [E.noIs, E.s]),
      ],
    },
  ),
  lesson(
    "EL-02-02",
    "Сегодня вы научитесь задавать вопросы с do и does и коротко отвечать: Yes, I do. No, he does not. || Бүгін do және does арқылы сұрақ қоюды және қысқа жауап беруді үйренесіз: Yes, I do. No, he does not.",
    [
      "Сэм, ты любишь футбол? || Сэм, футболды жақсы көресің бе?",
      "Да! Играю каждую субботу. || Иә! Әр сенбіде ойнаймын.",
      "А Тимур играет в футбол? || Ал Тимур футбол ойнай ма?",
      "Нет. Он занимается боксом. || Жоқ. Ол бокспен айналысады.",
      "А в шахматы ты играешь? || Ал шахмат ойнайсың ба?",
      "Да. Играю с Тимуром. || Иә. Тимурмен ойнаймын.",
      "Ему нравится? || Оған ұнай ма?",
      "Да! || Иә, ұнайды!",
    ],
    [
      "Do you like football? :: Вы любите футбол? || Футболды жақсы көресіз бе?",
      "Yes, I do. / No, I do not. :: Да. / Нет. (о себе) || Иә. / Жоқ. (өзі туралы)",
      "Does he play chess? :: Он играет в шахматы? || Ол шахмат ойнай ма?",
      "Yes, he does. / No, he does not. :: Да. / Нет. (о нём) || Иә. / Жоқ. (ол туралы)",
      "Does she work at the weekend? :: Она работает в выходные? || Ол демалыста жұмыс істей ме?",
    ],
    {
      understand: [
        q("Тимур играет в футбол? || Тимур футбол ойнай ма?", "No, he does not :: «No, he does not. He does boxing.»", "Yes, he does :: В футбол играет Сэм. || Футболды Сэм ойнайды."),
        q("С кем Сэм играет в шахматы? || Сэм кіммен шахмат ойнайды?", "with Timur :: «I play chess with Timur.»", "with Dana :: Дана только спрашивает. || Дана тек сұрап тұр.", "alone :: Он играет с Тимуром. || Ол Тимурмен ойнайды."),
        q("Нравятся ли шахматы Тимуру? || Тимурға шахмат ұнай ма?", "Yes, he does :: «Does he like it?» — «Yes, he does!»", "No, he does not :: Сэм ответил: Yes, he does! || Сэм Yes, he does! деп жауап берді."),
      ],
      choose: [
        gap("Спросите новую знакомую о кофе. || Жаңа танысыңыздан кофе туралы сұраңыз.", "___ you like coffee?", "Do :: you — Do. || you сөзімен — Do.", "Are :: like — действие, нужно Do. || like — етістік, Do керек.", "Does :: Does — о нём или о ней. || Does — ол туралы."),
        gap("Спросите о брате подруги. || Құрбыңыздың ағасы туралы сұраңыз.", "Does he ___ English?", "speak :: Окончание -s уже в Does. || -s жалғауы Does сөзінде тұр.", "speaks :: Второе -s лишнее. || Екінші -s артық.", "speaking :: После Does — просто speak. || Does сөзінен кейін жай speak."),
        gap("Do you play chess? — Вы играете. || Do you play chess? — Сіз ойнайсыз.", "Yes, I ___.", "do :: Вопрос с Do — ответ с do. || Do сұрағына — do жауабы.", "am :: В вопросе не было Are. || Сұрақта Are болған жоқ.", "play it :: Короткий ответ: Yes, I do. || Қысқа жауап: Yes, I do."),
        gap("Does your sister work? — Она не работает. || Does your sister work? — Ол жұмыс істемейді.", "No, she ___.", "does not :: Вопрос с Does — ответ с does. || Does сұрағына — does жауабы.", "do not :: she — does not. || she сөзімен — does not.", "is not :: В вопросе не было Is. || Сұрақта Is болған жоқ."),
      ],
      build: [
        build("Спросите о футболе. || Футбол туралы сұраңыз.", "Do|you|like|football?", W.doAsk, { extra: ["are"] }),
        build("Спросите, играет ли он в шахматы. || Оның шахмат ойнайтынын сұраңыз.", "Does|he|play|chess?", W.does, { extra: ["plays"] }),
        build("Спросите о её работе. || Оның жұмысы туралы сұраңыз.", "Does|she|work|on|Saturdays?", W.doAsk, { extra: ["do"] }),
      ],
      fix: [
        fix("Does he plays chess?", ["Does he play chess?"], /\bplays\b/, "Окончание -s здесь одно. || Мұнда -s жалғауы біреу-ақ.", W.does, "present_simple"),
        fix("You like tea?", ["Do you like tea?"], /^you like\b/, "Вопросу нужно маленькое слово в начале. || Сұрақтың басында кішкентай сөз керек.", W.doAsk, "questions"),
        fix("Do you like music? — Yes, I am.", ["Do you like music? — Yes, I do.", "Yes, I do.", "Yes, I like it."], /\byes i am\b/, "В вопросе было Do. || Сұрақта Do болды.", "Do …? — Yes, I do. Are …? — Yes, I am. || Do …? — Yes, I do. Are …? — Yes, I am деп жауап береміз.", "questions"),
      ],
      talk: [
        talk("Do you like football?", "Yes, I do. I … / No, I do not. I …", "No, I do not. I like tennis.", 5, /\bi do\b|\bi (like|love|play|watch)\b/, [E.not, E.very, rule(/^yes,? I am(?=[.,!]? I (?:like|love|play|watch))/, "Yes, I do", "Вопрос с Do — ответ с do. || Do сұрағына — do жауабы.", "questions"), rule(/^no,? I am not(?=[.,!]? I (?:like|love|play|watch|hate|do not))/, "No, I do not", "Вопрос с Do — ответ с do. || Do сұрағына — do жауабы.", "questions"), rule(/\bno,? I not\b/, "No, I do not", W.doNot, "present_simple")]),
        talk("Does your best friend play chess or speak English?", "Yes, he / she does. / No, he / she does not. He / She …", "Yes, she does. She speaks English and plays chess.", 6, /\bdoes\b/, [E.does, E.heDont, E.s, rule(/\byes,? (he|she) do\b/, "Yes, $1 does", W.doNot, "present_simple")]),
        talk("Now ask me two questions about my free time.", "Do you …? Do you …?", "Do you like music? Do you play chess?", 5, /\bdo you\b/, [rule(/\bare you (like|play|go|watch|read|speak|work|live|cook)\b/, "do you $1", W.doAsk, "questions"), rule(/(^|[.!?] )you (like|play|go|watch|read|speak|work|live|cook) ([^.!?]*)\?/, "$1do you $2 $3?", W.doAsk, "questions")]),
      ],
    },
  ),
  lesson(
    "EL-02-03",
    "Сегодня вы научитесь задавать вопросы where, what, when, who: Where do you live? What do you do at the weekend? || Бүгін where, what, when, who сөздерімен сұрақ қоюды үйренесіз: Where do you live? What do you do at the weekend?",
    [
      "Где ты живёшь, Сэм? || Қайда тұрасың, Сэм?",
      "Я живу в Астане. || Астанада тұрамын.",
      "С кем ты живёшь? || Кіммен тұрасың?",
      "Я живу один. Тимур живёт с другом. || Жалғыз тұрамын. Тимур досымен тұрады.",
      "Что ты делаешь в выходные? || Демалыс күндері не істейсің?",
      "По субботам играю в футбол. || Сенбі сайын футбол ойнаймын.",
      "Когда Тимур ходит в спортзал? || Тимур спортзалға қашан барады?",
      "По понедельникам, средам и пятницам. || Дүйсенбі, сәрсенбі және жұма күндері.",
    ],
    [
      "Where do you live? :: Где вы живёте? || Қайда тұрасыз?",
      "Who do you live with? :: С кем вы живёте? || Кіммен тұрасыз?",
      "I live with my parents. :: Я живу с родителями. || Мен ата-анаммен тұрамын.",
      "What do you do at the weekend? :: Что вы делаете в выходные? || Демалыс күндері не істейсіз?",
      "When does he go to the gym? :: Когда он ходит в спортзал? || Ол спортзалға қашан барады?",
      "He goes to the gym on Mondays. :: Он ходит в спортзал по понедельникам. || Ол спортзалға дүйсенбі сайын барады.",
    ],
    {
      understand: [
        q("С кем живёт Сэм? || Сэм кіммен тұрады?", "alone :: «I live alone.»", "with Timur :: Тимур живёт с другом, не с Сэмом. || Тимур досымен тұрады, Сэммен емес.", "with his parents :: Сэм сказал: alone, один. || Сэм alone, жалғыз деді."),
        q("Когда Сэм играет в футбол? || Сэм футболды қашан ойнайды?", "on Saturdays :: «I play football on Saturdays.»", "on Mondays :: По понедельникам Тимур ходит в спортзал. || Дүйсенбіде Тимур спортзалға барады.", "every day :: Только по субботам. || Тек сенбі күндері."),
        q("Сколько раз в неделю Тимур ходит в спортзал? || Тимур спортзалға аптасына неше рет барады?", "three :: Понедельник, среда и пятница — три дня. || Дүйсенбі, сәрсенбі, жұма — үш күн.", "one :: Он назвал три дня. || Үш күн аталды.", "five :: Он назвал три дня. || Үш күн аталды."),
      ],
      choose: [
        gap("Спросите коллегу о доме. || Әріптесіңізден үйі туралы сұраңыз.", "Where ___ live?", "do you :: Where + do + you + глагол. || Where + do + you + етістік.", "you :: Не хватает do. || do жетіспейді.", "are you :: live — действие, нужно do. || live — етістік, do керек."),
        gap("Вы хотите узнать время. || Уақытын білгіңіз келеді.", "___ do you get up? — At seven.", "When :: Когда? — в семь. || Қашан? — жетіде.", "Where :: Where — где. || Where — қайда.", "Who :: Who — кто. || Who — кім."),
        gap("Спортзал — каждую среду. || Спортзал — әр сәрсенбіде.", "He goes to the gym ___ Wednesdays.", "on :: День — on. || Күн — on.", "in :: in — месяц. || in — ай.", "at :: at — время на часах. || at — сағаттағы уақыт."),
        gap("Спросите, с кем он живёт. || Оның кіммен тұратынын сұраңыз.", "Who does he live ___?", "with :: В английском with уходит в конец. || Ағылшын тілінде with соңына кетеді.", "— :: Не хватает слова «с»: with. || «-мен» дегенді білдіретін with жетіспейді.", "at :: «С кем» — with. || «Кіммен» — with."),
      ],
      build: [
        build("Спросите о выходных. || Демалыс туралы сұраңыз.", "What|do|you|do|at the weekend?", "Первое do — для вопроса, второе — «делать». || Бірінші do — сұрақ үшін, екіншісі — «істеу»."),
        build("Спросите, когда она работает. || Оның қашан жұмыс істейтінін сұраңыз.", "When|does|she|work?", W.does, { extra: ["works"] }),
        build("Скажите, с кем живёте. || Кіммен тұратыныңызды айтыңыз.", "I|live|with|my parents.", "Сначала with, потом люди. || Алдымен with, содан кейін адамдар.", { extra: ["am"] }),
      ],
      fix: [
        fix("Where you live?", ["Where do you live?"], /\bwhere you live\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.doAsk, "questions"),
        fix("When does he goes to the gym?", ["When does he go to the gym?"], /\bgoes\b/, "Проверьте глагол после does he. || does he сөздерінен кейінгі етістікті тексеріңіз.", W.does, "present_simple"),
        fix("He goes to the gym in Monday.", ["He goes to the gym on Monday.", "He goes to the gym on Mondays."], /\bin monday\b/, "Какое слово идёт с днём недели? || Апта күнімен қандай сөз айтылады?", W.day, "prepositions"),
      ],
      talk: [
        talk("Where do you live? Who do you live with? You can say only the city.", "I live in … I live with … / I live alone.", "I live in Almaty. I live with my parents.", 6, /\bi live\b/, [E.noAm, rule(/\bI live (my \w+) with\b/, "I live with $1", "Сначала with, потом люди. || Алдымен with, содан кейін адамдар.", "word_order")]),
        talk("What do you do at the weekend?", "On Saturdays I … At the weekend I …", "On Saturdays I play football. On Sundays I visit my grandmother.", 7, /\bi \w+/, [E.noAm, E.on, E.home, ...sport]),
        talk("Now ask me about my week. Use where, what or when.", "What do you do …? When do you …?", "What do you do on Sundays? When do you get up?", 7, /\b(what|where|when|who) do you\b/, [rule(/\b(what|where|when) you (do|live|go|work|get up|play)\b/, "$1 do you $2", W.doAsk, "questions"), rule(/\b(what|where|when) are you (live|go|work|get up|play|do)\b/, "$1 do you $2", W.doAsk, "questions"), E.on]),
      ],
    },
  ),
  lesson(
    "EL-02-04",
    "Сегодня вы научитесь говорить, как часто что-то делаете: always, usually, often, sometimes, never. || Бүгін бір нәрсені қаншалықты жиі істейтініңізді айтуды үйренесіз: always, usually, often, sometimes, never.",
    [
      "Как часто ты ходишь в спортзал, Тимур? || Спортзалға қаншалықты жиі барасың, Тимур?",
      "Три раза в неделю. По понедельникам — всегда. || Аптасына үш рет. Дүйсенбіде әрқашан барамын.",
      "Я никогда не хожу в спортзал. Я играю в футбол. || Мен спортзалға ешқашан бармаймын. Футбол ойнаймын.",
      "А моя бабушка всегда встаёт в пять! || Ал әжем әрқашан бесте тұрады!",
      "Правда? А я по понедельникам часто опаздываю. || Шынымен бе? Ал мен дүйсенбіде жиі кешігемін.",
      "А Дана по воскресеньям обычно ходит плавать. || Ал Дана жексенбіде әдетте жүзуге барады.",
    ],
    [
      "I always drink tea in the morning. :: Утром я всегда пью чай. || Таңертең әрқашан шай ішемін.",
      "I usually go to work at nine. :: Обычно я иду на работу в девять. || Әдетте жұмысқа тоғызда барамын.",
      "I sometimes play chess. :: Иногда я играю в шахматы. || Кейде шахмат ойнаймын.",
      "I never get up early. :: Я никогда не встаю рано. || Мен ешқашан ерте тұрмаймын.",
      "I am often tired. :: Я часто устаю. || Мен жиі шаршаймын.",
      "How often do you go to the gym? :: Как часто вы ходите в спортзал? || Спортзалға қаншалықты жиі барасыз?",
    ],
    {
      understand: [
        q("Как часто Тимур ходит в спортзал? || Тимур спортзалға қаншалықты жиі барады?", "three times a week :: «Three times a week.»", "every day :: Только три раза в неделю. || Аптасына тек үш рет.", "never :: Никогда не ходит Сэм. || Ешқашан бармайтын — Сэм."),
        q("Кто всегда встаёт в пять? || Кім әрқашан бесте тұрады?", "Timur's grandmother :: «My grandmother always gets up at five!»", "Sam :: Сэм по понедельникам опаздывает. || Сэм дүйсенбіде кешігеді.", "Dana :: Дана по воскресеньям плавает. || Дана жексенбіде жүзеді."),
        q("Что бывает у Сэма по понедельникам? || Сэм дүйсенбіде не істейді?", "He is often late :: «I am often late on Mondays.»", "He goes to the gym :: Он туда никогда не ходит. || Ол онда ешқашан бармайды.", "He goes swimming :: Плавает Дана. || Жүзетін — Дана."),
      ],
      choose: [
        gap("Вы каждый день пьёте чай. || Күн сайын шай ішесіз.", "I ___ tea in the morning.", "always drink :: always — перед действием. || always — іс-әрекеттің алдында.", "drink always :: always стоит раньше глагола. || always етістіктен бұрын тұрады.", "am always drink :: am здесь лишнее. || am мұнда артық."),
        gap("Вы вообще не пьёте кофе. || Сіз кофе мүлде ішпейсіз.", "I ___ coffee.", "never drink :: never уже значит «не». || never сөзінде «емес» мағынасы бар.", "do not never drink :: Два отрицания: одно лишнее. || Екі болымсыздық: біреуі артық.", "never do not drink :: Два отрицания: одно лишнее. || Екі болымсыздық: біреуі артық."),
        gap("Вы часто заняты. || Сіз жиі бос болмайсыз.", "I ___ busy.", "am often :: often — после am. || often — am сөзінен кейін.", "often am :: С am порядок другой: am often. || am сөзімен рет басқа: am often.", "often :: Не хватает am. || am жетіспейді."),
        gap("Спросите, как часто она готовит. || Оның қаншалықты жиі тамақ пісіретінін сұраңыз.", "How ___ does she cook?", "often :: How often — как часто. || How often — қаншалықты жиі.", "many :: How many — сколько предметов. || How many — неше зат.", "old :: How old — о возрасте. || How old — жас туралы."),
      ],
      build: [
        build("Скажите, что обычно встаёте в семь. || Әдетте жетіде тұратыныңызды айтыңыз.", "I|usually|get up|at seven.", OFTEN, { also: ["usually I get up at seven"] }),
        build("Скажите, что никогда не опаздываете. || Ешқашан кешікпейтініңізді айтыңыз.", "I|am|never|late.", OFTEN, { extra: ["not"] }),
        build("Спросите о спортзале. || Спортзал туралы сұраңыз.", "How often|do|you|go|to the gym?", W.doAsk, { extra: ["are"] }),
      ],
      fix: [
        fix("I drink always tea.", ["I always drink tea."], /\bdrink always\b/, "Переставьте одно слово. || Бір сөздің орнын ауыстырыңыз.", OFTEN, "word_order"),
        fix("I never don't get up early.", ["I never get up early.", "I do not get up early."], /\bnever do not\b/, "Здесь два «не». || Мұнда екі «емес» бар.", "never уже значит «никогда не». || never — «ешқашан …майды» деген сөз.", "negation"),
        fix("I often am tired.", ["I am often tired."], /\boften am\b/, "С am порядок другой. || am сөзімен рет басқа.", OFTEN, "word_order"),
      ],
      talk: [
        talk("What do you always or usually do in the morning?", "I always … I usually …", "I always drink tea. I usually go to work by bus.", 7, /\b(always|usually|often|sometimes|never)\b/, [E.noAm, rule(/\bI (drink|eat|go|get up|read|watch|cook|run|work) (always|usually|often|never)\b/, "I $2 $1", OFTEN, "word_order"), rule(/\b(always|usually|often) am\b/, "am $1", OFTEN, "word_order")]),
        talk("What do you never do?", "I never …", "I never drink coffee in the evening.", 4, /\bnever\b/, [rule(/\bnever (?:do not|don't|not) (\w+)/, "never $1", "never уже значит «не». || never сөзінде «емес» мағынасы бар.", "negation"), rule(/\b(?:do not|don't) never (\w+)/, "never $1", "never уже значит «не». || never сөзінде «емес» мағынасы бар.", "negation"), E.noAm]),
        talk("How often do you play sport, cook or visit your family?", "I … once / twice / three times a week.", "I cook twice a week. I visit my parents every Sunday.", 7, /\b(once|twice|times|every|often|usually|always|sometimes|never)\b/, [E.noAm, rule(/\b(two|three|four|five) times in (?:a |the )?(week|month|year)\b/, "$1 times a $2", "Три раза в неделю — three times a week, без in. || Аптасына үш рет — three times a week, in-сіз.", "prepositions"), rule(/\bone time (?:in |a )(?:a |the )?(week|month|year)\b/, "once a $1", "Один раз — once. || Бір рет — once.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "EL-02-05",
    "Сегодня вы научитесь высказывать мнение о людях и вещах: I love him, I cannot stand it — и говорить him, her, it, them. || Бүгін адамдар мен заттар туралы пікір айтуды үйренесіз: I love him, I cannot stand it — және him, her, it, them сөздерін қолданасыз.",
    [
      "Кто твой любимый певец, Дана? || Сүйікті әншің кім, Дана?",
      "Димаш! Я его обожаю. Он потрясающий. || Димаш! Оны қатты жақсы көремін. Ол керемет.",
      "А что ты думаешь о футболе? || Ал футбол туралы не ойлайсың?",
      "Терпеть его не могу! А Тимур любит… ой, нет, не любит! || Оны жек көремін! Ал Тимур жақсы көреді… ой, жоқ, ұнатпайды!",
      "Ха! Тимур любит бокс. Мне он тоже нравится. || Ха! Тимур боксты жақсы көреді. Ол маған да ұнайды.",
      "А компьютерные игры? || Ал компьютер ойындары ше?",
      "По-моему, нормальные. || Меніңше, жаман емес.",
    ],
    [
      "What do you think of Dimash? :: Что вы думаете о Димаше? || Димаш туралы не ойлайсыз?",
      "I love him. He is great. :: Я его обожаю. Он потрясающий. || Оны қатты жақсы көремін. Ол керемет.",
      "I like her. :: Она мне нравится. || Ол (әйел) маған ұнайды.",
      "I cannot stand it. :: Терпеть этого не могу. || Мен оны жек көремін.",
      "Who is your favourite singer? :: Кто ваш любимый певец? || Сүйікті әншіңіз кім?",
    ],
    {
      understand: [
        q("Кто любимый певец Даны? || Дананың сүйікті әншісі кім?", "Dimash :: «Dimash! I love him.»", "Sam :: Сэм задаёт вопрос. || Сэм сұрақ қойып тұр."),
        q("Что Дана думает о футболе? || Дана футбол туралы не ойлайды?", "She cannot stand it :: «I cannot stand it!»", "She loves it :: Обожает она Димаша. || Ол Димашты жақсы көреді.", "It is OK :: Так Сэм говорит об играх. || Бұлай Сэм ойындар туралы айтады."),
        q("Что нравится и Сэму, и Тимуру? || Сэмге де, Тимурға да не ұнайды?", "boxing :: «Timur likes boxing. I like it too.»", "football :: Тимур футбол не любит. || Тимур футболды ұнатпайды.", "shopping :: О покупках здесь не говорят. || Мұнда дүкен туралы айтылмайды."),
      ],
      choose: [
        gap("Вы говорите о певице. || Әнші әйел туралы айтасыз.", "She is great. I love ___.", "her :: О женщине после глагола — her. || Әйел туралы етістіктен кейін — her.", "she :: she — в начале, а после глагола her. || she — басында, ал етістіктен кейін her.", "him :: him — о мужчине. || him — ер адам туралы."),
        gap("Говорим о старых фильмах. || Ескі фильмдер туралы.", "Old films? I like ___.", "them :: Фильмов много: them. || Фильм көп: them.", "it :: it — что-то одно. || it — бір нәрсе.", "they :: После глагола — them. || Етістіктен кейін — them."),
        gap("Вам нравится этот актёр. || Сізге бұл актёр ұнайды.", "___", "I like him. :: Кто любит — стоит первым. || Кім ұнатса, сол бірінші тұрады.", "He likes me. :: Это «я ему нравлюсь». || Бұл — «мен оған ұнаймын».", "Me likes he. :: Дословно с русского так нельзя. || Сөзбе-сөз аударуға болмайды."),
        gap("Спросите мнение о книге. || Кітап туралы пікір сұраңыз.", "What do you think ___ this book?", "of :: think of — думать о. || think of — туралы ойлау.", "for :: Нужно of или about. || of не about керек.", "to :: Нужно of или about. || of не about керек."),
      ],
      build: [
        build("Спросите о Димаше. || Димаш туралы сұраңыз.", "What|do|you|think|of Dimash?", W.doAsk, { extra: ["are"] }),
        build("Скажите о шумной музыке: терпеть не могу. || Шулы музыка туралы: жек көремін деңіз.", "I|cannot|stand|it.", "Готовая фраза: cannot stand + it. || Дайын тіркес: cannot stand + it.", { extra: ["to"] }),
        build("Спросите о любимом фильме. || Сүйікті фильмі туралы сұраңыз.", "What|is|your|favourite|film?", W.beAsk, { extra: ["do"] }),
      ],
      fix: [
        fix("I like she.", ["I like her."], /\blike she\b/, "Последнее слово должно измениться. || Соңғы сөз өзгеруі керек.", W.him, "pronouns"),
        fix("I love Dimash. I love he.", ["I love Dimash. I love him.", "I love him."], /\blove he\b/, "Не «он», а «его». || «Ол» емес, «оны».", W.him, "pronouns"),
        fix("Who your favourite singer?", ["Who is your favourite singer?"], /\bwho your\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.needBe, "to_be"),
      ],
      talk: [
        talk("Who is your favourite singer or actor? What do you think of him or her?", "My favourite … is … I love him / her.", "My favourite singer is Dimash. I love him.", 6, /\b(him|her|them)\b/, [rule(/\b(like|love|hate|see|know) he\b/, "$1 him", W.him, "pronouns"), rule(/\b(like|love|hate|see|know) she\b/, "$1 her", W.him, "pronouns"), rule(/\bmy favou?rite (singer|actor|actress|writer) (?!is\b|and\b|are\b|was\b)(\w+)/, "my favourite $1 is $2", W.needBe, "to_be"), E.very]),
        talk("What do you think of computer games?", "I like them. / I cannot stand them. / I think they are …", "I think they are OK, but I do not play them.", 4, /\b(them|they)\b/, [rule(/\b(like|love|hate|stand|play) they\b(?!'re| are| were)/, "$1 them", W.him, "pronouns"), rule(/\bthey is\b/, "they are", W.be, "to_be"), E.not, E.very]),
        talk("What can you not stand?", "I cannot stand …", "I cannot stand loud music.", 4, /\bstand\b/, [rule(/\b(?:cannot|can't) to stand\b/, "cannot stand", W.can, "modals")]),
      ],
    },
  ),
  lesson(
    "EL-02-06",
    "Сегодня вы научитесь приглашать и давать короткие указания: Come and join us! Do not be late! || Бүгін шақыруды және қысқа нұсқау беруді үйренесіз: Come and join us! Do not be late!",
    [
      "Тимур, вот наш английский клуб! || Тимур, міне, біздің ағылшын клубымыз!",
      "Так. «Приходите в наш клуб! Присоединяйтесь!» || Жақсы. «Клубымызға келіңіз! Бізге қосылыңыз!»",
      "«Мы встречаемся каждую субботу в пять. Приведите друга!» || «Біз әр сенбіде бесте кездесеміз. Досыңызды ертіп келіңіз!»",
      "«Не стесняйтесь!» || «Ұялмаңыз!»",
      "Отлично! А для футбола: «Не забудьте воду!» || Тамаша! Ал футболға: «Су алуды ұмытпаңыз!»",
      "Сам не опоздай, Сэм! || Өзің кешікпе, Сэм!",
    ],
    [
      "Come to our club! :: Приходите в наш клуб! || Клубымызға келіңіз!",
      "Join us! :: Присоединяйтесь к нам! || Бізге қосылыңыз!",
      "Bring a friend! :: Приведите друга! || Досыңызды ертіп келіңіз!",
      "Do not be late! :: Не опаздывайте! || Кешікпеңіз!",
      "Do not forget your water! :: Не забудьте воду! || Суыңызды ұмытпаңыз!",
      "We meet every Saturday at ten. :: Мы встречаемся каждую субботу в десять. || Біз әр сенбіде онда кездесеміз.",
    ],
    {
      understand: [
        q("Что пишут Сэм и Тимур? || Сэм мен Тимур не жазып жатыр?", "an invitation to a club :: «Come to our club! Join us!»", "a letter to Mum :: Это объявление для всех. || Бұл — бәріне арналған хабарландыру.", "a menu :: О еде здесь нет ни слова. || Мұнда тамақ туралы сөз жоқ."),
        q("Когда встречается клуб? || Клуб қашан кездеседі?", "every Saturday at five :: «We meet every Saturday at five.»", "every day at five :: Только по субботам. || Тек сенбіде.", "on Sunday at ten :: Суббота, пять часов. || Сенбі, сағат бес."),
        q("Что нужно взять на футбол? || Футболға не алу керек?", "water :: «Do not forget your water!»", "a friend :: Друга зовут в английский клуб. || Досты ағылшын клубына шақырады.", "a book :: О книге не говорят. || Кітап туралы айтылмайды."),
      ],
      choose: [
        gap("Позовите людей к себе. || Адамдарды шақырыңыз.", "Join ___!", "us :: join us — без to. || join us — to-сыз.", "to us :: После join нет to. || join сөзінен кейін to жоқ.", "we :: После глагола — us. || Етістіктен кейін — us."),
        gap("Попросите не опаздывать. || Кешікпеуді сұраңыз.", "Do not ___ late!", "be :: late — не действие, нужно be. || late — іс-әрекет емес, be керек.", "is :: После do not — be. || do not сөзінен кейін — be.", "— :: Не хватает be. || be жетіспейді."),
        gap("Встречи каждую среду. || Әр сәрсенбіде кездесу.", "We meet ___ Wednesday.", "every :: every — без on и без -s. || every — on-сыз, -s-сіз.", "in every :: Перед every нет предлога. || every алдында предлог жоқ.", "in :: С днём недели — on или every. || Апта күнімен — on не every."),
        gap("Напомните о билете. || Билет туралы еске салыңыз.", "___ forget your ticket!", "Do not :: Запрет: Do not + глагол. || Тыйым: Do not + етістік.", "Not :: Не хватает Do. || Do жетіспейді.", "You not :: Нужно Do not, без you. || Do not керек, you-сыз."),
      ],
      build: [
        build("Пригласите в клуб. || Клубқа шақырыңыз.", "Come|and|join|us!", "Два глагола и us в конце. || Екі етістік, соңында us.", { extra: ["to"] }),
        build("Напишите, когда встречи. || Кездесу қашан екенін жазыңыз.", "We|meet|every|Saturday|at ten.", "Сначала день, потом час. || Алдымен күні, содан кейін сағаты.", { extra: ["in"] }),
        build("Попросите не стесняться. || Ұялмауды сұраңыз.", "Do|not|be|shy!", "Do not + be + какой. || Do not + be + қандай.", { extra: ["are"] }),
      ],
      fix: [
        fix("Join to us!", ["Join us!"], /\bjoin to\b/, "Одно слово лишнее. || Бір сөз артық.", "join — без to: Join us! || join — to-сыз: Join us!", "prepositions"),
        fix("Do not late!", ["Do not be late!"], /\bnot late\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", "Do not be + late, shy, sad. || Do not be + late, shy, sad түрінде айтылады.", "to_be"),
        fix("We meet every Saturdays.", ["We meet every Saturday.", "We meet on Saturdays."], /\bevery saturdays\b/, "Проверьте последнее слово. || Соңғы сөзді тексеріңіз.", "every + один день: every Saturday. || every + жекеше: every Saturday.", "nouns"),
      ],
      talk: [
        talk("You have a club. Invite me!", "Come to … Join us!", "Come to our book club! Join us!", 5, /\b(come|join)\b/, [rule(/\bjoin to\b/, "join", "join — без to. || join — to-сыз.", "prepositions"), rule(/\bjoin we\b/, "join us", W.him, "pronouns")]),
        talk("When does your club meet?", "We meet every … at …", "We meet every Sunday at eleven.", 5, /\bwe meet\b/, [rule(/\bevery (Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)days\b/, "every $1day", "every + один день. || every + жекеше.", "nouns"), rule(/\b(?:in|on) every\b/, "every", "Перед every нет предлога. || every алдында предлог жоқ.", "prepositions"), E.on, E.at]),
        talk("What do you want to say to new people? Use «do not».", "Do not be … Do not forget …", "Do not be shy! Do not forget your book!", 6, /\bdo not\b/, [rule(/\b(?:do not|don't) (late|shy|sad|nervous|afraid)\b/, "do not be $1", "Перед late, shy нужно be. || late, shy алдында be керек.", "to_be"), rule(/(^|[.!?] )not (be|forget|worry)\b/, "$1do not $2", "Запрет: Do not + глагол. || Тыйым: Do not + етістік.", "negation")]),
      ],
    },
  ),
];
