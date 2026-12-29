import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

/** Elementary, topic 0 «First words». */
export const EL_00 = [
  lesson(
    "EL-00-01",
    "Сегодня вы научитесь знакомиться: поздороваться, назвать себя, спросить имя и возраст и попрощаться. || Бүгін танысуды үйренесіз: амандасу, өзіңізді таныстыру, атын және жасын сұрау, қоштасу.",
    [
      "Привет! Как тебя зовут? || Сәлем! Атың кім?",
      "Привет. Я Сэм. || Сәлем. Мен Сэммін.",
      "Приятно познакомиться, Сэм. Я Дана. || Танысқаныма қуаныштымын, Сэм. Мен Данамын.",
      "Приятно познакомиться. Как пишется «Дана»? || Танысқаныма қуаныштымын. «Дана» қалай жазылады?",
      "D-A-N-A: по буквам. || D-A-N-A: әріптеп айтқанда.",
      "Сколько тебе лет, Дана? || Жасың нешеде, Дана?",
      "Мне 19. А тебе? || 19-дамын. Ал сен ше?",
      "Мне 30. || Мен 30-дамын.",
      "Пока, Сэм! || Сау бол, Сэм!",
    ],
    [
      "What is your name? :: Как вас зовут? || Атыңыз кім?",
      "I am Dana. :: Я Дана. || Мен Данамын.",
      "Nice to meet you. :: Приятно познакомиться. || Танысқаныма қуаныштымын.",
      "How do you spell your name? :: Как пишется ваше имя? || Атыңыз қалай жазылады?",
      "How old are you? :: Сколько вам лет? || Жасыңыз нешеде?",
      "I am 19. :: Мне 19 лет. || Мен 19 жастамын.",
    ],
    {
      understand: [
        q("Как зовут мужчину? || Ер адамның аты кім?", "Sam :: «I am Sam.»", "Dana :: Дана — девушка, которая спрашивает. || Дана — сұрақ қойып тұрған қыз.", "Timur :: Тимура в разговоре нет. || Әңгімеде Тимур жоқ."),
        q("Сколько лет Дане? || Дана неше жаста?", "19 :: «I am 19.»", "30 :: 30 лет Сэму. || 30 жаста — Сэм.", "13 :: Дана сказала: nineteen, 19. || Дана nineteen, 19 деді."),
        q("Что Сэм спросил об имени Дана? || Сэм Дананың аты туралы не сұрады?", "How do you spell it? :: Дана называет буквы: D-A-N-A. || Дана әріптерін айтады: D-A-N-A.", "Where are you from? :: Откуда она, Сэм не спрашивал. || Сэм оның қайдан екенін сұраған жоқ."),
      ],
      choose: [
        gap("Вы называете своё имя. || Өз атыңызды айтасыз.", "Hi! I ___ Aigerim.", "am :: I am + имя. || I am + есім.", "is :: is — с he, she, it. || is — he, she, it сөздерімен.", "— :: По-русски «Я Айгерим», а в английском нужно am. || Ағылшын тілінде am міндетті түрде керек."),
        gap("Новый коллега назвал своё имя. Что ответите? || Жаңа әріптесіңіз атын айтты. Не дейсіз?", "Hi, Sam. ___", "Nice to meet you. :: Так говорят при знакомстве. || Танысқанда осылай айтады.", "Bye. :: Это «пока», а вы только познакомились. || Бұл — «сау бол», ал сіз енді ғана таныстыңыз.", "How old are you? :: О возрасте сразу не спрашивают. || Жасын бірден сұрамайды."),
        gap("Спросите о возрасте. || Жасын сұраңыз.", "How ___ are you?", "old :: How old are you? — сколько вам лет? || How old are you? — жасыңыз нешеде?", "many :: How many — о количестве предметов. || How many — заттың саны туралы.", "years :: Дословно с русского не получится: How old. || Сөзбе-сөз аударуға болмайды: How old."),
        gap("Скажите, сколько вам лет. || Жасыңызды айтыңыз.", "I ___ 26.", "am :: О возрасте: I am 26. || Жас туралы: I am 26.", "have :: В английском возраст не «имеют»: I am 26. || Ағылшын тілінде жас туралы have айтылмайды: I am 26.", "is :: С I только am. || I сөзімен тек am."),
      ],
      build: [
        build("Спросите имя. || Атын сұраңыз.", "What|is|your|name?", "Сначала What, потом is. || Алдымен What, содан кейін is."),
        build("Скажите, что рады знакомству. || Танысқаныңызға қуанышты екеніңізді айтыңыз.", "Nice|to|meet|you.", "Это готовая фраза: Nice to… || Бұл дайын тіркес: Nice to…"),
        build("Спросите, как пишется имя. || Есімнің қалай жазылатынын сұраңыз.", "How|do|you|spell|your name?", "How do you + глагол. || How do you + етістік.", { extra: ["are"] }),
      ],
      fix: [
        fix("I Dana.", ["I am Dana."], /^i dana$/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.be, "to_be"),
        fix("I have 19 years.", ["I am 19.", "I am 19 years old.", "I am nineteen.", "I am nineteen years old."], /\bhave\b/, "О возрасте говорят не have. || Жас туралы have айтылмайды.", "Возраст: I am + число. || Жас: I am + сан.", "vocabulary"),
        fix("How are you name?", ["What is your name?"], /\bhow\b/, "Какое вопросительное слово нужно? || Қандай сұрау сөзі керек?", "What is your name? — готовый вопрос. || What is your name? — дайын сұрақ.", "questions"),
      ],
      talk: [
        talk("Hi! I am Assel. What is your name?", "Hi, … I am …", "Hi, Assel! I am Dana.", 3, /\bi am\b|\bname\b/, [rule(/\bI name (?:is )?/, "my name is ", W.be, "to_be"), rule(/\bmy name (?!is\b|was\b)(\w+)/, "my name is $1", W.needBe, "to_be"), rule(/^(hi|hello),? I (?!am\b|have\b|like\b)(\w+)[.!]?$/, "$1, I am $2", W.needBe, "to_be")]),
        talk("I am your teacher.", "Nice to meet you, …", "Nice to meet you, Assel!", 4, /\bnice to meet you\b/),
        talk("How old are you? You can say any number.", "I am …", "I am 30 years old.", 3, /\bi am\b/, [rule(/\bI have (\d+(?=[.!]?$)|(?:\d+|\w+(?:-\w+)?)(?= years(?!'| of\b)))(?: years(?: old)?\b(?! of))?/, "I am $1 years old", "О возрасте — I am, не I have. || Жас туралы — I have емес, I am.", "vocabulary"), rule(/\bI (\d+)\b/, "I am $1", W.needBe, "to_be"), rule(/\bI am (\d+) years?\b(?! old)/, "I am $1 years old", "Или просто I am 30, или I am 30 years old. || Не жай I am 30, не I am 30 years old.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "EL-00-02",
    "Сегодня вы научитесь спрашивать, кто откуда, отвечать «да» и «нет» и рассказывать о другом человеке: he is, she is. || Бүгін кімнің қайдан екенін сұрауды, «иә», «жоқ» деп жауап беруді және басқа адам туралы айтуды үйренесіз: he is, she is.",
    [
      "Откуда ты, Дана? || Қайдансың, Дана?",
      "Я из Алматы. Ты из Лондона? || Мен Алматыданмын. Сен Лондоннансың ба?",
      "Нет. Я из Манчестера. || Жоқ. Мен Манчестерденмін.",
      "Это Тимур. Он тоже из Алматы. || Бұл — Тимур. Ол да Алматыдан.",
      "А это Айгерим. Она из Шымкента. || Ал бұл — Айгерім. Ол Шымкенттен.",
      "Правда? Приятно познакомиться, Айгерим! || Шынымен бе? Танысқаныма қуаныштымын, Айгерім!",
    ],
    [
      "Where are you from? :: Откуда вы? || Сіз қайдансыз?",
      "I am from Almaty. :: Я из Алматы. || Мен Алматыданмын.",
      "Are you from London? — No, I am not. :: Вы из Лондона? — Нет. || Сіз Лондоннансыз ба? — Жоқ.",
      "This is Timur. He is from Almaty. :: Это Тимур. Он из Алматы. || Бұл — Тимур. Ол Алматыдан.",
      "She is from Shymkent. :: Она из Шымкента. || Ол (қыз) Шымкенттен.",
    ],
    {
      understand: [
        q("Откуда Сэм? || Сэм қайдан?", "Manchester :: «I am from Manchester.»", "London :: Дана так думала, но Сэм ответил: No, I am not. || Дана солай ойлаған, бірақ Сэм No, I am not деді.", "Almaty :: Из Алматы Дана и Тимур. || Алматыдан — Дана мен Тимур."),
        q("Кто из Шымкента? || Шымкенттен кім?", "Aigerim :: «She is from Shymkent.»", "Timur :: «He is from Almaty too.»", "Dana :: «I am from Almaty.»"),
        q("Кто знакомится в конце разговора? || Әңгіме соңында кім танысады?", "Dana and Aigerim :: «Nice to meet you, Aigerim!»", "Dana and Timur :: Дана уже знает Тимура. || Дана Тимурды бұрыннан таниды."),
      ],
      choose: [
        gap("Ваша подруга из Астаны. || Құрбыңыз Астанадан.", "This is Aliya. ___ is from Astana.", "She :: Алия — женщина: she. || Әлия — әйел адам: she.", "He :: he — о мужчине. || he — ер адам туралы.", "I :: I — это вы сами. || I — бұл өзіңіз."),
        gap("Спросите нового знакомого, из Караганды ли он. || Жаңа танысыңыздан Қарағандыдан ба екенін сұраңыз.", "___ from Karaganda?", "Are you :: В вопросе are впереди. || Сұрақта are алда тұрады.", "You are :: Это утверждение, а не вопрос. || Бұл — хабарлы сөйлем, сұрақ емес.", "Do you :: Перед from нужен глагол be: are. || from алдында be керек: are."),
        gap("Вас спросили: Are you from London? Вы из Тараза. || Сізден: Are you from London? деп сұрады. Сіз Тараздансыз.", "No, I ___.", "am not :: Короткий ответ: No, I am not. || Қысқа жауап: No, I am not.", "not :: Не хватает am. || am жетіспейді.", "do not :: В вопросе было Are, поэтому am not. || Сұрақта Are болды, сондықтан am not."),
        gap("Ваш друг из Атырау. || Досыңыз Атыраудан.", "He ___ from Atyrau.", "is :: he is. || he сөзімен — is.", "am :: am — только с I. || am — тек I сөзімен.", "are :: are — с you, we, they. || are — you, we, they сөздерімен."),
      ],
      build: [
        build("Спросите, откуда человек. || Адамның қайдан екенін сұраңыз.", "Where|are|you|from?", "from стоит в самом конце. || from ең соңында тұрады."),
        build("Представьте друга. || Досыңызды таныстырыңыз.", "This|is|my|friend|Timur.", "This is + человек. || This is + адам."),
        build("Скажите, что она из Шымкента. || Оның (қыздың) Шымкенттен екенін айтыңыз.", "She|is|from|Shymkent.", W.hisHer, { extra: ["he"] }),
      ],
      fix: [
        fix("I from Almaty.", ["I am from Almaty."], /\bi from\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.be, "to_be"),
        fix("From where you are?", ["Where are you from?"], /^from where|\byou are\b/, "Начните с Where, а from — в конец. || Where сөзінен бастаңыз, from — соңына.", "Where are you from? — from в конце. || Where are you from? — from соңында.", "questions"),
        fix("This is Aigerim. He is from Shymkent.", ["This is Aigerim. She is from Shymkent.", "She is from Shymkent."], /\bhe is\b/, "Айгерим — женщина. || Айгерім — әйел адам.", W.hisHer, "pronouns"),
      ],
      talk: [
        talk("Where are you from?", "I am from …", "I am from Karaganda.", 4, /\bi am from\b/, [E.am, rule(/\bI am (?!from\b|not\b|also\b|originally\b)(\w+) from\b/, "I am from $1", "Сначала from, потом город. || Алдымен from, содан кейін қала.", "word_order")]),
        talk("Are you from London?", "No, I am not. I am from …", "No, I am not. I am from Taraz.", 5, /\bi am\b/, [E.am, rule(/\bno,? I not\b/, "No, I am not", W.needBe, "to_be"), rule(/\bno,? I (?:don't|do not)[.,!]? (?=I am|I'm|I from)/, "No, I am not. ", "Вопрос с Are — ответ с am. || Are деген сұраққа am деп жауап береміз.", "to_be")]),
        talk("Tell me about one friend. Where is he or she from?", "This is … He / She is from …", "This is Aliya. She is from Astana.", 5, /\bis from\b/, [E.is, rule(/\bfriend from (\w+)[.!]?$/, "friend is from $1", W.needBe, "to_be")]),
      ],
    },
  ),
  lesson(
    "EL-00-03",
    "Сегодня вы научитесь показывать фото семьи: это мой брат, его зовут, её зовут — и спрашивать, чья это вещь. || Бүгін отбасы суретін көрсетуді үйренесіз: бұл менің бауырым, оның аты — және заттың кімдікі екенін сұрайсыз.",
    [
      "Это моя семья. Это мой брат. || Бұл — менің отбасым. Бұл — ағам.",
      "Как его зовут? || Оның аты кім?",
      "Его зовут Тимур. || Оның аты — Тимур.",
      "А это кто? || Ал мынау кім?",
      "Это моя бабушка. Её зовут Гульнар. || Бұл — әжем. Оның аты — Гүлнар.",
      "Это твой телефон, Дана? || Бұл сенің телефоның ба, Дана?",
      "Нет. Вот мой телефон! || Жоқ. Менің телефоным мынау!",
    ],
    [
      "This is my brother. :: Это мой брат. || Бұл — менің бауырым.",
      "What is his name? — His name is Timur. :: Как его зовут? — Его зовут Тимур. || Оның аты кім? — Оның аты — Тимур.",
      "What is her name? — Her name is Gulnar. :: Как её зовут? — Её зовут Гульнар. || Оның (әйелдің) аты кім? — Оның аты — Гүлнар.",
      "Is this your phone? :: Это ваш телефон? || Бұл сіздің телефоныңыз ба?",
      "Yes, it is. / No, it is not. :: Да. / Нет. || Иә. / Жоқ.",
    ],
    {
      understand: [
        q("Кто такой Тимур? || Тимур кім?", "Dana's brother :: «This is my brother… His name is Timur.»", "Dana's father :: Об отце Дана не говорит. || Дана әкесі туралы айтпайды.", "Sam's brother :: Это семья Даны. || Бұл — Дананың отбасы."),
        q("Как зовут бабушку? || Әжесінің аты кім?", "Gulnar :: «Her name is Gulnar.»", "Dana :: Дана — внучка. || Дана — немересі.", "Saule :: Этого имени в разговоре нет. || Бұл есім әңгімеде жоқ."),
        q("Чей телефон показал Сэм? || Сэм көрсеткен телефон кімдікі?", "It is not Dana's phone :: «No, it is not. This is my phone!»", "It is Dana's phone :: Дана ответила: No, it is not. || Дана No, it is not деп жауап берді."),
      ],
      choose: [
        gap("Вы показываете фото сестры. || Әпкеңіздің суретін көрсетіп тұрсыз.", "This is my sister. ___ name is Asem.", "Her :: Сестра — her name. || Әпке — her name.", "His :: his — о мужчине. || his — ер адам туралы.", "She :: She — «она», а нужно «её»: her. || She — «ол», ал мұнда «оның» керек: her."),
        gap("Спросите имя мальчика на фото. || Суреттегі ұлдың атын сұраңыз.", "What is ___ name?", "his :: Мальчик — his name. || Ұл — his name.", "he :: he — «он», а нужно «его»: his. || he — «ол», ал мұнда «оның» керек: his.", "her :: her — о девочке. || her — қыз туралы."),
        gap("На столе чужая сумка. Спросите коллегу. || Үстелде біреудің сөмкесі тұр. Әріптесіңізден сұраңыз.", "___ your bag?", "Is this :: В вопросе is впереди. || Сұрақта is алда тұрады.", "This is :: Это утверждение. || Бұл — хабарлы сөйлем.", "Are this :: Одна сумка — is. || Бір сөмке — is."),
        gap("Is this your phone? — Телефон не ваш. || Is this your phone? — Телефон сіздікі емес.", "No, it ___.", "is not :: No, it is not. || Қысқа жауап: No, it is not.", "not :: Не хватает is. || is жетіспейді.", "am not :: am — только с I. || am — тек I сөзімен."),
      ],
      build: [
        build("Покажите фото мамы. || Анаңыздың суретін көрсетіңіз.", "This|is|my|mother.", "This is my… || This is my… деп бастаңыз."),
        build("Скажите, как зовут брата. || Бауырыңыздың атын айтыңыз.", "His|name|is|Timur.", "Сначала his name, потом is. || Алдымен his name, содан кейін is."),
        build("Спросите, его ли это ноутбук. || Ноутбук сіздікі ме деп сұраңыз.", "Is|this|your|laptop?", W.beAsk, { extra: ["are"] }),
      ],
      fix: [
        fix("This my brother.", ["This is my brother."], /\bthis my\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.be, "to_be"),
        fix("He name is Timur.", ["His name is Timur."], /\bhe name\b/, "Не «он», а «его». || «Ол» емес, «оның».", "he — он, his — его. || he — ол, his — оның.", "pronouns"),
        fix("This is my mother. His name is Saule.", ["This is my mother. Her name is Saule.", "Her name is Saule."], /\bhis\b/, "Мама — женщина. || Ана — әйел адам.", W.hisHer, "pronouns"),
      ],
      talk: [
        talk("Show me one person in your family. Who is this?", "This is my …", "This is my sister.", 4, /\bthis is my\b/, [rule(/\bthis my\b/, "this is my", W.needBe, "to_be"), rule(/\bthis is (brother|sister|mother|father|grandmother|grandfather|son|daughter|husband|wife)\b/, "this is my $1", "Чей? my — мой, моя. || Кімнің? my — менің.", "pronouns")]),
        talk("What is his or her name?", "His / Her name is …", "Her name is Asem.", 4, /\b(his|her) name is\b/, [rule(/\bhe name\b/, "his name", W.hisHer, "pronouns"), rule(/\bshe name\b/, "her name", W.hisHer, "pronouns"), rule(/\b(his|her) name (?!is\b|was\b)(\w+)/, "$1 name is $2", W.needBe, "to_be")]),
        talk("I have a pen here. Is this your pen?", "No, it is not. My pen is …", "No, it is not. My pen is blue.", 5, /\bit is\b/, [rule(/\bno,? it not\b/, "No, it is not", W.needBe, "to_be"), rule(/\bmy pen (black|blue|red|green|here|new|old)\b/, "my pen is $1", W.needBe, "to_be")]),
      ],
    },
  ),
  lesson(
    "EL-00-04",
    "Сегодня вы научитесь называть вещи вокруг и увидите разницу: this и that, these и those, a и an. || Бүгін айналаңыздағы заттарды атауды үйренесіз және айырмасын көресіз: this пен that, these пен those, a мен an.",
    [
      "Это твоя комната, Дана? || Бұл сенің бөлмең бе, Дана?",
      "Да. Это мой стол. А это мой ноутбук. || Иә. Бұл — үстелім. Ал бұл — ноутбугім.",
      "А что там? || Анау не?",
      "Там зонт. || Анау — қолшатыр.",
      "А вон те вещи — что это? || Ал аналар не?",
      "Там мои книги. А вот мои ключи! || Аналар — кітаптарым. Ал мыналар — кілттерім!",
      "Здорово! || Керемет!",
    ],
    [
      "What is this? — It is a laptop. :: Что это? — Это ноутбук. || Бұл не? — Бұл — ноутбук.",
      "What is that? — That is an umbrella. :: Что там? — Там зонт. || Анау не? — Анау — қолшатыр.",
      "These are my keys. :: Это мои ключи (рядом). || Мыналар — менің кілттерім (жақын).",
      "Those are my books. :: Вон те — мои книги (далеко). || Аналар — менің кітаптарым (алыс).",
    ],
    {
      understand: [
        q("Чья это комната? || Бұл кімнің бөлмесі?", "Dana's :: «Is this your room, Dana?» — «Yes, it is.»", "Sam's :: Сэм в гостях и спрашивает. || Сэм қонақта, сұрап жүр."),
        q("Что лежит далеко от Даны? || Данадан алыс не жатыр?", "an umbrella :: «That is an umbrella»: that — далеко. || «That is an umbrella»: that — алыс.", "a laptop :: «This is my laptop»: this — рядом. || «This is my laptop»: this — жақын.", "the keys :: «These are my keys»: these — рядом. || «These are my keys»: these — жақын."),
        q("Что Дана показывает последним? || Дана соңында не көрсетеді?", "her keys :: «And these are my keys!»", "her desk :: Стол был в начале. || Үстел басында болды.", "her phone :: О телефоне здесь не говорят. || Мұнда телефон туралы айтылмайды."),
      ],
      choose: [
        gap("Ключи у вас в руке. || Кілттер қолыңызда.", "___ are my keys.", "These :: Рядом и несколько — these. || Жақын және бірнешеу — these.", "This :: this — один предмет. || this — бір зат.", "Those :: those — далеко. || those — алыс."),
        gap("Вы показываете на яблоко. || Алманы көрсетіп тұрсыз.", "It is ___ apple.", "an :: apple начинается с гласного звука. || apple дауысты дыбыстан басталады.", "a :: a — перед согласным звуком: a book. || a — дауыссыз дыбыстың алдында: a book.", "— :: Один предмет: нужно a или an. || Бір зат: a немесе an керек."),
        gap("В дальнем углу стоит коробка. || Алыс бұрышта қорап тұр.", "What is ___?", "that :: Далеко и одна — that. || Алыс және біреу — that.", "these :: these — рядом и несколько. || these — жақын және бірнешеу.", "those :: those — несколько, а после is — один. || those — бірнешеу, ал is-пен — біреу."),
        gap("Книги на верхней полке, далеко. || Кітаптар жоғарғы сөреде, алыс.", "Those ___ my books.", "are :: Несколько — are. || Бірнешеу — are.", "is :: is — один предмет. || is — бір зат.", "am :: am — только с I. || am — тек I сөзімен."),
      ],
      build: [
        build("Скажите, что это ноутбук. || Бұл ноутбук екенін айтыңыз.", "It|is|a|laptop.", W.a),
        build("Скажите о ключах в руке. || Қолыңыздағы кілттер туралы айтыңыз.", "These|are|my|keys.", W.isAre, { extra: ["is"] }),
        build("Скажите: вон там зонт. || Анау қолшатыр екенін айтыңыз.", "That|is|an|umbrella.", W.an, { extra: ["a"] }),
      ],
      fix: [
        fix("It is laptop.", ["It is a laptop."], /\bis laptop\b/, "Один предмет: какого слова не хватает? || Бір зат: қандай сөз жетіспейді?", W.a, "articles"),
        fix("This are my keys.", ["These are my keys."], /\bthis are\b/, "Ключей несколько. || Кілт бірнешеу.", "this — один, these — несколько. || this — біреу, these — бірнешеу.", "pronouns"),
        fix("It is a umbrella.", ["It is an umbrella."], /\ba umbrella\b/, "umbrella начинается с гласного звука. || umbrella дауысты дыбыстан басталады.", W.an, "articles"),
      ],
      talk: [
        talk("Look at your table. What is this?", "It is a / an …", "It is a cup.", 4, /\b(it|this|that) is (an?|my)\b/, [rule(/\b(it|this|that)(?: is|'s) (book|cup|laptop|phone|pen|lamp|bag|table|desk|bottle|notebook|computer)\b/, "$1 is a $2", W.a, "articles"), rule(/\ba (apple|umbrella|orange|egg)\b/, "an $1", W.an, "articles")]),
        talk("Show me your things. What are these?", "These are my …s", "These are my books and keys.", 4, /\bthese are\b/, [rule(/\bthis are\b/, "these are", W.isAre, "pronouns"), rule(/\bthese is\b/, "these are", W.isAre, "to_be"), rule(/\bthese are my (book|key|pen|cup|bag|photo|document|pencil)\b/, "these are my $1s", W.plural, "nouns")]),
        talk("Look at something far from you. What is that?", "That is a / an …", "That is a window.", 4, /\bthat is\b/, [rule(/\bthat(?: is|'s) (window|door|lamp|bed|table|clock|picture|chair|tree|car|house|tv|TV)\b/, "that is a $1", W.a, "articles"), rule(/\bthat are\b/, "those are", W.isAre, "pronouns")]),
      ],
    },
  ),
  lesson(
    "EL-00-05",
    "Сегодня вы научитесь описывать внешность — рост, волосы, глаза — и спрашивать о брате или сестре: have got. || Бүгін сырт келбетті сипаттауды — бойы, шашы, көзі — және аға-іні, әпке-қарындас туралы сұрауды үйренесіз: have got.",
    [
      "У тебя есть сестра, Дана? || Сенің әпке-сіңлің бар ма, Дана?",
      "Нет. У меня есть брат — Тимур! || Жоқ. Менің ағам бар — Тимур!",
      "А твоя бабушка? Она высокая? || Ал әжең ше? Ол ұзын бойлы ма?",
      "Нет, она невысокая. У неё короткие седые волосы и карие глаза. || Жоқ, оның бойы аласа. Шашы қысқа, ақ, көзі қоңыр.",
      "А Тимур в очках! || Ал Тимур көзілдірік киеді!",
      "Да. Он высокий, и у него короткие тёмные волосы. || Иә. Оның бойы ұзын, шашы қысқа, қара.",
    ],
    [
      "He is tall. :: Он высокий. || Оның бойы ұзын.",
      "I have got brown eyes. :: У меня карие глаза. || Менің көзім қоңыр.",
      "She has got long dark hair. :: У неё длинные тёмные волосы. || Оның шашы ұзын, қара.",
      "Have you got a brother? :: У вас есть брат? || Сіздің аға-ініңіз бар ма?",
      "Yes, I have. / No, I have not. :: Да, есть. / Нет. || Иә, бар. / Жоқ.",
    ],
    {
      understand: [
        q("Есть ли у Даны сестра? || Дананың әпке-сіңлісі бар ма?", "No, but she has got a brother :: «I have got a brother — Timur!»", "Yes, one sister :: Дана ответила: No, I have not. || Дана No, I have not деп жауап берді."),
        q("Какие волосы у бабушки? || Әжесінің шашы қандай?", "short and grey :: «She has got short grey hair.»", "long and dark :: Тёмные волосы у Тимура, и они короткие. || Қара шаш Тимурда, ол да қысқа.", "short and dark :: Это о Тимуре. || Бұл — Тимур туралы."),
        q("Кто в очках? || Кім көзілдірік киеді?", "Timur :: «Timur has got glasses!»", "Dana :: О себе Дана этого не говорит. || Дана өзі туралы олай айтпайды.", "Gulnar :: О бабушке говорят только: волосы и глаза. || Әже туралы тек шашы мен көзі айтылады."),
      ],
      choose: [
        gap("Опишите подругу. || Құрбыңызды сипаттаңыз.", "She ___ long hair.", "has got :: she — has got. || she сөзімен — has got.", "have got :: have got — с I, you, we, they. || have got — I, you, we, they сөздерімен.", "is :: Волосы «есть у неё»: has got. || Шаш «оның бар нәрсесі»: has got."),
        gap("Ваш брат ростом 190 см. || Ағаңыздың бойы 190 см.", "He is ___.", "tall :: tall — высокий, о человеке. || tall — бойы ұзын.", "long :: long — о волосах и вещах, не о росте. || long — шаш пен зат туралы, бой туралы емес.", "short :: short — невысокий. || short — бойы аласа."),
        gap("Спросите о сестре. || Әпкесі туралы сұраңыз.", "___ got a sister?", "Have you :: В вопросе have впереди. || Сұрақта have алда тұрады.", "Do you :: Do — с have без got. С got: Have you got. || Do — got-сыз have-пен. got болса: Have you got.", "You have :: Это утверждение. || Бұл — хабарлы сөйлем."),
        gap("Скажите о своих волосах. || Өз шашыңыз туралы айтыңыз.", "I have got dark ___.", "hair :: hair — без -s. || hair — -s-сіз.", "hairs :: О причёске hair всегда без -s. || Шаш туралы hair әрқашан -s-сіз.", "eye :: Глаз два: eyes. || Көз екеу: eyes."),
      ],
      build: [
        build("Скажите о своих глазах. || Көзіңіз туралы айтыңыз.", "I|have got|brown|eyes.", "Цвет стоит перед словом eyes. || Түс eyes сөзінің алдында тұрады."),
        build("Опишите её волосы. || Оның шашын сипаттаңыз.", "She|has got|long|dark|hair.", "Сначала длина, потом цвет. || Алдымен ұзындығы, содан кейін түсі.", { extra: ["is"] }),
        build("Спросите о брате. || Бауыры туралы сұраңыз.", "Have|you|got|a|brother?", "Have + you + got. || Have + you + got ретімен.", { extra: ["do"] }),
      ],
      fix: [
        fix("She have got blue eyes.", ["She has got blue eyes.", "She has blue eyes."], /\bshe have\b/, "Что идёт с she? || she сөзімен не айтылады?", W.got, "present_simple"),
        fix("He tall.", ["He is tall."], /\bhe tall\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.be, "to_be"),
        fix("I have got long hairs.", ["I have got long hair.", "I have long hair."], /\bhairs\b/, "Проверьте последнее слово. || Соңғы сөзді тексеріңіз.", "hair — волосы, без -s. || hair — шаш, -s-сіз.", "nouns"),
      ],
      talk: [
        talk("What do you look like? Tell me about your hair and eyes.", "I have got … hair and … eyes", "I have got short dark hair and brown eyes.", 6, /\bi have\b/, [rule(/\bhairs\b/, "hair", "hair — без -s. || hair — -s-сіз.", "nouns"), rule(/\bI has\b/, "I have", W.got, "present_simple"), rule(/\bmy (hair|eyes) (short|long|dark|brown|blue|black|green|grey|fair)\b/, "my $1 …", W.needBe, "to_be"), rule(/\bhair are\b/, "hair is", "hair — is. || hair сөзімен — is.", "to_be")]),
        talk("Have you got a brother or a sister?", "Yes, I have. I have got … / No, I have not.", "Yes, I have. I have got one brother.", 4, /\bi have\b/, [E.two, rule(/\bI have(?: got)? (brother|sister)\b/, "I have got a $1", W.a, "articles"), rule(/\bI has\b/, "I have", W.got, "present_simple")]),
        talk("Tell me about one person. Is he or she tall?", "He / She is … He / She has got …", "My brother is tall. He has got dark hair.", 7, /\bhas\b/, [E.is, rule(/\bhairs\b/, "hair", "hair — без -s. || hair — -s-сіз.", "nouns"), rule(/(^|[.!?] )(he|she) have\b/, "$1$2 has", W.got, "present_simple")]),
      ],
    },
  ),
  lesson(
    "EL-00-06",
    "Сегодня вы научитесь спрашивать и называть время, день недели и месяц и говорить, когда у вас день рождения. || Бүгін уақытты, апта күнін және айды сұрап, айтуды, туған күніңіз қай айда екенін айтуды үйренесіз.",
    [
      "Тимур — мой друг. Когда у него день рождения? || Тимур — менің досым. Оның туған күні қашан?",
      "В марте. Завтра! || Наурызда. Ертең!",
      "Какой сегодня день? || Бүгін қай күн?",
      "Пятница. Завтра вечером — праздник! || Жұма. Ертең кешке — мереке!",
      "Который сейчас час? || Қазір сағат неше?",
      "Половина восьмого. || Жеті жарым.",
      "Отлично! С днём рождения, Тимур, — завтра! || Тамаша! Туған күнің құтты болсын, Тимур, — ертең!",
    ],
    [
      "What time is it? — It is seven o'clock. :: Который час? — Семь часов. || Сағат неше? — Сағат жеті.",
      "It is half past seven. :: Половина восьмого (7:30). || Жеті жарым (7:30).",
      "What day is it today? — It is Monday. :: Какой сегодня день? — Понедельник. || Бүгін қай күн? — Дүйсенбі.",
      "When is your birthday? :: Когда у вас день рождения? || Туған күніңіз қашан?",
      "It is in May. :: В мае. || Мамырда.",
    ],
    {
      understand: [
        q("Когда день рождения Тимура? || Тимурдың туған күні қашан?", "tomorrow :: «It is tomorrow!»", "today :: Сегодня пятница, а праздник завтра. || Бүгін жұма, ал мереке ертең.", "in May :: Дана сказала: in March. || Дана in March деді."),
        q("Который час? || Сағат неше?", "7:30 :: half past seven — половина после семи. || half past seven — жетіден жарты сағат өтті.", "8:30 :: Это half past eight. || Бұл — half past eight.", "7:00 :: Это seven o'clock. || Бұл — seven o'clock."),
        q("Какой сегодня день? || Бүгін қай күн?", "Friday :: «It is Friday.»", "Saturday :: Суббота — завтра. || Сенбі — ертең.", "Monday :: Понедельника в разговоре нет. || Әңгімеде дүйсенбі жоқ."),
      ],
      choose: [
        gap("На часах 7:30. || Сағатта 7:30.", "It is half past ___.", "seven :: 7:30 — половина после семи. || 7:30 — жетіден кейін жарты сағат.", "eight :: half past eight — это 8:30. || half past eight — бұл 8:30."),
        gap("День рождения в мае. || Туған күн мамырда.", "It is ___ May.", "in :: Месяц — in. || Ай — in.", "on :: on — с днём недели или датой. || on — апта күнімен немесе датамен.", "at :: at — со временем: at seven. || at — сағатпен: at seven."),
        gap("Спросите время. || Уақытты сұраңыз.", "What ___ is it?", "time :: What time is it? — который час? || What time is it? — сағат неше?", "day :: Это вопрос о дне недели. || Бұл — апта күні туралы сұрақ.", "hour :: Так о времени не спрашивают. || Уақытты бұлай сұрамайды."),
        gap("На часах 9:00. || Сағатта 9:00.", "It is nine ___.", "o'clock :: Ровно девять: nine o'clock. || Тура тоғыз: nine o'clock.", "hours :: nine hours — «девять часов подряд». || nine hours — «тоғыз сағат бойы».", "times :: nine times — девять раз. || nine times — тоғыз рет."),
      ],
      build: [
        build("Спросите время. || Уақытты сұраңыз.", "What|time|is|it?", "What time стоит вместе. || What time бірге тұрады."),
        build("На часах 10:30. || Сағатта 10:30.", "It|is|half past|ten.", "half past + час, который уже прошёл. || half past + өтіп кеткен сағат.", { extra: ["eleven"] }),
        build("Спросите о дне рождения. || Туған күні туралы сұраңыз.", "When|is|your|birthday?", W.beAsk, { extra: ["are"] }),
      ],
      fix: [
        fix("It is seven hours.", ["It is seven o'clock.", "It is seven."], /\bhours\b/, "Который час — не hours. || Сағат неше екенін айтқанда hours емес.", "Время на часах: seven o'clock. || Сағаттағы уақыт: seven o'clock.", "vocabulary"),
        fix("Today Monday.", ["Today is Monday.", "It is Monday today.", "It is Monday."], /\btoday monday\b/, "Не хватает одного слова. || Бір сөз жетіспейді.", W.needBe, "to_be"),
        fix("My birthday is at May.", ["My birthday is in May."], /\b(at|on) may\b/, "Какое слово идёт с месяцем? || Аймен қандай сөз айтылады?", W.month, "prepositions"),
      ],
      talk: [
        talk("What time is it now?", "It is … o'clock / half past …", "It is half past ten.", 3, /\bit is\b/, [rule(/^(?:it is |it's |now )?(\w+) hours?(?: now)?[.!]?$/, "It is $1 o'clock", "Время на часах: o'clock. || Сағаттағы уақыт: o'clock.", "vocabulary")]),
        talk("What day is it today?", "It is …", "It is Friday today.", 3, /\bis\b/, [rule(/\btoday (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/, "today is $1", W.needBe, "to_be")]),
        talk("When is your birthday?", "My birthday is in …", "My birthday is in September.", 4, /\bin\b/, [E.inMonth, rule(/\bbirthday in\b/, "birthday is in", W.needBe, "to_be"), rule(/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/, "on $1", W.day, "prepositions")]),
      ],
    },
  ),
];
