import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const NOW = "Прямо сейчас: am / is / are + -ing. || Дәл қазір: am / is / are + -ing.";
const PLAN = "Договорились на будущее: am / is / are + -ing. || Алдағы уақытқа келісілді: am / is / are + -ing.";
const lets = [
  rule(/\blet'?s to (\w+)/, "let's $1", "После let's глагол без to. || let's сөзінен кейін етістік to-сыз.", "verb_form"),
  rule(/\blet'?s (go|meet|have|dance|watch|cook|play|walk|sing|eat|visit)ing\b/, "let's $1", "После let's глагол без -ing. || let's сөзінен кейін етістік -ing-сіз.", "verb_form"),
  rule(/\bwhat about to (\w+)\b/, "what about {$1:ing}", W.ingAfter, "verb_form"),
];

/** Elementary, topic 4 «Now and plans». */
export const EL_04 = [
  lesson(
    "EL-04-01",
    "Сегодня вы научитесь говорить, что на ком надето прямо сейчас: I am wearing a blue dress. || Бүгін дәл қазір кімнің не киіп тұрғанын айтуды үйренесіз: I am wearing a blue dress.",
    [
      "Привет, мам! На мне моё длинное синее платье — для бабушкиного праздника. || Сәлем, мама! Мен әжемнің тойына ұзын көк көйлегімді киіп тұрмын.",
      "Красота! А на Тимуре? || Әдемі! Ал Тимур ше?",
      "На нём чёрный костюм и белая рубашка. || Ол қара костюм мен ақ жейде киіп тұр.",
      "А Сэм в чём? || Ал Сэм не киіп тұр?",
      "На нём серый костюм и синий галстук. Он очень волнуется! || Ол сұр костюм мен көк галстук тағып тұр. Қатты қобалжып тұр!",
      "Ха! А бабушка в белом платье и кимешеке. || Ха! Ал әжең ақ көйлек пен кимешек киіп отыр.",
    ],
    [
      "I am wearing a blue dress. :: На мне синее платье. || Мен көк көйлек киіп тұрмын.",
      "He is wearing a black suit. :: На нём чёрный костюм. || Ол қара костюм киіп тұр.",
      "They are wearing national costumes. :: Они в национальных костюмах. || Олар ұлттық киім киіп тұр.",
      "What are you wearing? :: Что на вас надето? || Не киіп тұрсыз?",
      "My jeans are blue. :: Мои джинсы синие. || Джинсым көк.",
    ],
    {
      understand: [
        q("What is Dana wearing?", "a blue dress :: «I am wearing my long blue dress.»", "a white dress :: В белом платье бабушка. || Ақ көйлекте — әжесі.", "a black suit :: В чёрном костюме Тимур. || Қара костюмде — Тимур."),
        q("Who is wearing a grey suit?", "Sam :: «He is wearing a grey suit and a blue tie.»", "Timur :: На Тимуре чёрный костюм. || Тимурда қара костюм.", "Grandma :: Она в белом платье. || Ол ақ көйлекте."),
        q("How is Sam?", "He is nervous :: «He is very nervous!»", "He is tired :: nervous — волнуется. || nervous — қобалжып тұр.", "He is hungry :: nervous — волнуется. || nervous — қобалжып тұр."),
      ],
      choose: [
        gap("Вы описываете себя на видеозвонке. || Бейнеқоңырауда өзіңізді сипаттайсыз.", "Today I ___ a green jacket.", `am wearing :: ${NOW}`, "wear :: I wear — обычно, а не сейчас. || I wear — қазір емес, әдетте.", "wearing :: Не хватает am. || am жетіспейді."),
        gap("Опишите платье. || Көйлекті сипаттаңыз.", "It is a ___.", "blue dress :: Сначала цвет, потом вещь. || Алдымен түс, содан кейін зат.", "dress blue :: Цвет стоит впереди. || Түс алда тұрады.", "blue dresses :: a — одна вещь. || a — бір зат."),
        gap("Говорим о джинсах. || Джинсы туралы.", "My jeans ___ old.", "are :: jeans — всегда are. || jeans сөзімен әрқашан are.", "is :: jeans — множественное число. || jeans — көпше түр.", "am :: am — только с I. || am — тек I сөзімен."),
        gap("Гости в национальных костюмах. || Қонақтар ұлттық киімде.", "They ___ wearing national costumes.", "are :: they — are. || they сөзімен — are.", "is :: is — he, she, it. || is — he, she, it сөздерімен.", "do :: С -ing нужно are. || -ing-пен are керек."),
      ],
      build: [
        build("Опишите Тимура. || Тимурды сипаттаңыз.", "He|is|wearing|a black|suit.", NOW, { extra: ["does"] }),
        build("Спросите подругу об одежде. || Құрбыңыздан киімі туралы сұраңыз.", "What|are|you|wearing?", W.beAsk, { extra: ["do"] }),
        build("Скажите о своём красном шарфе. || Қызыл шарфыңыз туралы айтыңыз.", "I|am|wearing|a|red|scarf.", "Цвет перед вещью. || Түс заттың алдында."),
      ],
      fix: [
        fix("I wearing a white shirt.", ["I am wearing a white shirt."], /\bi wearing\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.needBe, "present_continuous"),
        fix("She is wear a dress.", ["She is wearing a dress."], /\bis wear\b/, "Проверьте окончание глагола. || Етістіктің жалғауын тексеріңіз.", NOW, "present_continuous"),
        fix("It is a dress blue.", ["It is a blue dress."], /\bdress blue\b/, "Переставьте два слова. || Екі сөздің орнын ауыстырыңыз.", "Цвет стоит перед вещью: a blue dress. || Түс заттың алдында тұрады: a blue dress.", "word_order"),
      ],
      talk: [
        talk("What are you wearing now?", "I am wearing …", "I am wearing a grey sweater and blue jeans.", 6, /\bi am wearing\b/, [E.ing, rule(/(^|[.!?,] |\band )I (?:am |'m )?wear\b/, "$1I am wearing", NOW, "present_continuous"), rule(/\b(a|an) (jeans|trousers|shoes|socks|shorts)\b/, "$2", "jeans, trousers, shoes — без a. || jeans, trousers, shoes — a-сыз.", "articles")]),
        talk("Look at one person or a photo. What is he or she wearing?", "He / She is wearing …", "She is wearing a red dress and white shoes.", 7, /\bis wearing\b/, [rule(/\b(he|she) wearing\b/, "$1 is wearing", W.needBe, "to_be"), rule(/\b(he|she) (?:is )?wears?\b(?! glasses)/, "$1 is wearing", NOW, "present_continuous"), rule(/\b(a|an) (jeans|trousers|shoes|socks|shorts)\b/, "$2", "jeans, trousers, shoes — без a. || jeans, trousers, shoes — a-сыз.", "articles")]),
        talk("What colour are your favourite shoes or jeans?", "My favourite … are …", "My favourite shoes are white.", 5, /\bare\b/, [rule(/\b(shoes|jeans|trousers|boots|trainers) is\b/, "$1 are", W.isAre, "to_be"), rule(/\b(shoes|jeans|trousers|boots|trainers) (white|black|blue|red|green|grey|brown|yellow|pink)\b/, "$1 are $2", W.needBe, "to_be")]),
      ],
    },
  ),
  lesson(
    "EL-04-02",
    "Сегодня вы научитесь спрашивать и говорить, что происходит прямо сейчас: What are you doing? I am cooking. || Бүгін дәл қазір не болып жатқанын сұрап, айтуды үйренесіз: What are you doing? I am cooking.",
    [
      "Привет, Тимур! Что делаешь? || Сәлем, Тимур! Не істеп жатырсың?",
      "Еду в Шымкент. Сэм спит! || Шымкентке бара жатырмын. Сэм ұйықтап жатыр!",
      "Ха! А Сэм не танцует в машине? || Ха! Сэм көлікте билеп отырған жоқ па?",
      "Нет. Он спит. А ты? || Жоқ. Ол ұйықтап жатыр. Ал сен ше?",
      "Помогаю бабушке. Мама готовит, а папа говорит по телефону. || Әжеме көмектесіп жатырмын. Анам тамақ пісіріп жатыр, әкем телефонмен сөйлесіп тұр.",
      "А бабушка? || Ал әжем ше?",
      "Она не работает. Она смотрит на нас! || Ол жұмыс істеп жатқан жоқ. Бізге қарап отыр!",
    ],
    [
      "What are you doing? :: Что вы делаете? || Не істеп жатырсыз?",
      "I am cooking. :: Я готовлю. || Тамақ пісіріп жатырмын.",
      "I am not watching TV. :: Я не смотрю телевизор. || Теледидар көріп отырған жоқпын.",
      "He is working. :: Он работает. || Ол жұмыс істеп жатыр.",
      "Is she dancing? — Yes, she is. / No, she is not. :: Она танцует? — Да. / Нет. || Ол билеп жатыр ма? — Иә. / Жоқ.",
    ],
    {
      understand: [
        q("What is Timur doing?", "He is driving :: «I am driving to Shymkent.»", "He is sleeping :: Спит Сэм. || Ұйықтап жатқан — Сэм.", "He is cooking :: Готовит мама. || Тамақ пісіріп жатқан — анасы."),
        q("What is Dana doing?", "She is helping Grandma :: «I am helping Grandma.»", "She is talking on the phone with a friend :: По телефону говорит папа. || Телефонмен әкесі сөйлесіп тұр.", "She is dancing :: Дана помогает бабушке. || Дана әжесіне көмектесіп жатыр."),
        q("Is Grandma working?", "No, she is not :: «She is not working. She is watching us!»", "Yes, she is :: Она отдыхает и смотрит на всех. || Ол демалып, бәріне қарап отыр."),
      ],
      choose: [
        gap("Друг звонит, а вы у плиты. || Досыңыз қоңырау шалды, сіз плитаның жанындасыз.", "I ___ now. Can I call you later?", `am cooking :: ${NOW}`, "cook :: I cook — обычно, вообще. || I cook — әдетте, жалпы.", "am cook :: Не хватает -ing. || -ing жетіспейді."),
        gap("Спросите, что он делает сейчас. || Оның қазір не істеп жатқанын сұраңыз.", "What ___ he doing?", "is :: С he нужно is. || he сөзімен is керек.", "does :: С doing нужно is. || doing сөзімен is керек.", "are :: are — you, we, they. || are — you, we, they сөздерімен."),
        gap("Is she dancing? — Танцует. || Is she dancing? — Билеп жатыр.", "Yes, she ___.", "is :: Вопрос с Is — ответ с is. || Is сұрағына — is жауабы.", "does :: В вопросе было Is. || Сұрақта Is болды.", "dancing :: Короткий ответ: Yes, she is. || Қысқа жауап: Yes, she is."),
        gap("Телевизор выключен. || Теледидар өшірулі.", "We ___ watching TV.", "are not :: are + not + -ing. || are + not + -ing ретімен.", "do not :: С watching нужно are not. || watching сөзімен are not керек.", "not :: Не хватает are. || are жетіспейді."),
      ],
      build: [
        build("Спросите друга по телефону. || Досыңыздан телефонмен сұраңыз.", "What|are|you|doing|now?", W.beAsk, { extra: ["do"] }),
        build("Скажите о папе. || Әкеңіз туралы айтыңыз.", "My father|is|talking|on|the phone.", NOW, { extra: ["does"] }),
        build("Скажите, что вы не спите. || Ұйықтап жатпағаныңызды айтыңыз.", "I|am|not|sleeping.", "am + not + -ing. || am + not + -ing ретімен.", { extra: ["do"] }),
      ],
      fix: [
        fix("I am cook now.", ["I am cooking now.", "Now I am cooking."], /\bam cook\b/, "Проверьте окончание глагола. || Етістіктің жалғауын тексеріңіз.", NOW, "present_continuous"),
        fix("Does she dancing?", ["Is she dancing?"], /^does she dancing\b/, "С -ing нужно другое первое слово. || -ing-пен басқа бірінші сөз керек.", "Is she + -ing? Does she — без -ing. || Is she + -ing? Does she — -ing-сіз.", "questions"),
        fix("I don't watching TV.", ["I am not watching TV.", "I don't watch TV."], /\bdo not watching\b/, "watching идёт с am. || watching сөзі am-мен айтылады.", "Сейчас: I am not + -ing. || Қазір: I am not + -ing.", "present_continuous"),
      ],
      talk: [
        talk("What are you doing now?", "I am …ing", "I am sitting at home and learning English.", 5, /\bi am (\w+ )?\w+ing\b/, [E.ing, E.nowIng]),
        talk("What are the people in your family doing now?", "My … is …ing", "My mother is working. My brother is sleeping.", 6, /\b(is|are) (\w+ )?\w+ing\b/, [rule(/(^|[.!?,] )(my (?:mother|mum|father|dad|brother|sister|son|daughter|husband|wife)|he|she) (working|cooking|sleeping|watching|reading|playing|studying|driving|sitting|talking)\b/, "$1$2 is $3", W.needBe, "to_be"), rule(/\b(my (?:mother|mum|father|dad|brother|sister|son|daughter|husband|wife)|he|she) is (work|cook|sleep|watch|read|play|study|drive|sit|talk)\b/, "$1 is {$2:ing}", NOW, "present_continuous")]),
        talk("What are you not doing now?", "I am not …ing", "I am not working and I am not watching TV.", 5, /\bam not\b/, [rule(/\bI (?:do not|don't) (\w+ing)\b/, "I am not $1", NOW, "present_continuous"), rule(/\bI not (\w+ing)\b/, "I am not $1", W.needBe, "to_be"), rule(/\bI(?: am|'m) not (work|cook|sleep|watch|read|play|study|drive|sit|talk|eat|drink)\b/, "I am not {$1:ing}", NOW, "present_continuous")]),
      ],
    },
  ),
  lesson(
    "EL-04-03",
    "Сегодня вы научитесь говорить о планах, о которых уже договорились: I am visiting my grandmother on Saturday. || Бүгін келісіп қойған жоспарлар туралы айтуды үйренесіз: I am visiting my grandmother on Saturday.",
    [
      "Что делаешь в субботу, Тимур? || Сенбіде не істейсің, Тимур?",
      "У нас семейный праздник! Бабушке исполняется много лет. В пятницу вечером едем в Шымкент. || Біздің үйде той! Әжемнің туған күні. Жұма күні кешке Шымкентке барамыз.",
      "Ого! А в понедельник работаешь? || О! Дүйсенбіде жұмыс істейсің бе?",
      "Нет, в понедельник не работаю. А ты? Ты свободен в субботу? || Жоқ, дүйсенбіде жұмыс істемеймін. Ал сен ше? Сенбіде боссың ба?",
      "Да. В эти выходные я не играю в футбол. || Иә. Осы демалыста футбол ойнамаймын.",
      "Тогда поехали с нами! || Онда бізбен бірге жүр!",
    ],
    [
      "What are you doing on Saturday? :: Что вы делаете в субботу? || Сенбіде не істейсіз?",
      "I am going to Shymkent on Friday. :: В пятницу я еду в Шымкент. || Жұмада Шымкентке барамын.",
      "We are having a party this weekend. :: В эти выходные у нас праздник. || Осы демалыста бізде мереке.",
      "I am not working on Sunday. :: В воскресенье я не работаю. || Жексенбіде жұмыс істемеймін.",
      "Are you free on Friday evening? :: Вы свободны в пятницу вечером? || Жұма күні кешке боссыз ба?",
    ],
    {
      understand: [
        q("Why is the family having a party?", "It is Grandma's birthday :: «It is my grandmother's birthday.»", "It is Timur's birthday :: Праздник у бабушки. || Мереке — әженікі.", "It is Nauryz :: О Наурызе не говорят. || Наурыз туралы айтылмайды."),
        q("When are they going to Shymkent?", "on Friday evening :: «We are going to Shymkent on Friday evening.»", "on Monday :: В понедельник Тимур не работает. || Дүйсенбіде Тимур жұмыс істемейді.", "on Sunday :: В пятницу вечером. || Жұма күні кешке."),
        q("Is Sam free on Saturday?", "Yes, he is :: «Yes, I am. I am not playing football this weekend.»", "No, he is playing football :: В эти выходные он не играет. || Осы демалыста ол ойнамайды."),
      ],
      choose: [
        gap("Билет уже куплен. || Билет алынып қойған.", "I ___ to Astana on Friday.", `am going :: ${PLAN}`, "going :: Не хватает am. || am жетіспейді.", "am go :: Не хватает -ing. || -ing жетіспейді."),
        gap("Планы на субботу. || Сенбіге жоспар.", "We are meeting ___ Saturday.", "on :: День — on. || Күн — on.", "in :: in — месяц или год. || in — ай не жыл.", "at :: at — время на часах. || at — сағаттағы уақыт."),
        gap("Планы на ближайшие выходные. || Жақын демалысқа жоспар.", "I am visiting my parents ___ weekend.", "this :: this weekend — без предлога. || this weekend — предлогсыз.", "on this :: Перед this нет on. || this алдында on жоқ.", "in this :: Перед this нет in. || this алдында in жоқ."),
        gap("Пригласите друга: свободен ли он? || Досыңыз бос па, сұраңыз.", "___ free on Sunday?", "Are you :: free — какой: Are you. || free — қандай: Are you.", "Do you :: free — не действие. || free — іс-әрекет емес.", "You are :: Это утверждение. || Бұл — хабарлы сөйлем."),
      ],
      build: [
        build("Спросите о субботе. || Сенбі туралы сұраңыз.", "What|are|you|doing|on Saturday?", W.beAsk, { extra: ["do"] }),
        build("Скажите о планах на завтра. || Ертеңгі жоспарды айтыңыз.", "I|am|meeting|my friends|tomorrow.", PLAN, { also: ["tomorrow I am meeting my friends"], extra: ["on"] }),
        build("Скажите, что в воскресенье не работаете. || Жексенбіде жұмыс істемейтініңізді айтыңыз.", "I|am|not|working|on Sunday.", "am + not + -ing. || am + not + -ing ретімен.", { extra: ["do"], also: ["on Sunday I am not working"] }),
      ],
      fix: [
        fix("What you doing on Saturday?", ["What are you doing on Saturday?"], /\bwhat you doing\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.beAsk, "questions"),
        fix("I am going to Shymkent in Saturday.", ["I am going to Shymkent on Saturday.", "On Saturday I am going to Shymkent."], /\bin saturday\b/, "Какое слово идёт с днём недели? || Апта күнімен қандай сөз айтылады?", W.day, "prepositions"),
        fix("We having a party tomorrow.", ["We are having a party tomorrow.", "Tomorrow we are having a party."], /\bwe having\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.needBe, "present_continuous"),
      ],
      talk: [
        talk("What are you doing at the weekend?", "On Saturday I am …ing", "On Saturday I am visiting my parents. On Sunday I am playing tennis.", 7, /\b(am|are) (\w+ )?\w+ing\b/, [E.ing, E.goingAm, E.on, rule(/(?:\bin|^on) (this|next) (weekend|week|month|summer)\b/, "$1 $2", "this и next — без предлога. || this мен next — предлогсыз.", "prepositions")]),
        talk("Are you free on Friday evening?", "Yes, I am. / No, I am not. I am …ing", "No, I am not. I am working on Friday evening.", 5, /\bi am\b/, [E.ing, E.goingAm, E.on, rule(/^yes,? I do(?=[.,!]? I(?: am|'m))/, "Yes, I am", "Вопрос с Are — ответ с am. || Are сұрағына — am жауабы.", "questions"), rule(/^no,? I (?:do not|don't)(?=[.,!]? I(?: am|'m))/, "No, I am not", "Вопрос с Are — ответ с am. || Are сұрағына — am жауабы.", "questions")]),
        talk("What is your family doing next weekend?", "We are …ing", "We are having dinner at my grandmother's next weekend.", 6, /\b(are|is) (\w+ )?\w+ing\b/, [rule(/\bwe (going|having|meeting|visiting|cooking|working|staying|watching|celebrating)\b/, "we are $1", W.needBe, "to_be"), rule(/(?:\bin|^on) (this|next) (weekend|week|month|summer)\b/, "$1 $2", "this и next — без предлога. || this мен next — предлогсыз.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "EL-04-04",
    "Сегодня вы научитесь говорить, что умеете, а что нет: I can swim. I cannot sing. || Бүгін не қолыңыздан келетінін, не келмейтінін айтуды үйренесіз: I can swim. I cannot sing.",
    [
      "Тимур, ты умеешь танцевать «Кара жоргу»? || Тимур, «Қара жорғаны» билей аласың ба?",
      "Нет. Я не очень хорошо танцую! || Жоқ. Мен онша жақсы билей алмаймын!",
      "О нет! А Дана умеет? || Ойбай! Ал Дана билей ала ма?",
      "Немного умеет. Зато она умеет петь. || Аздап билейді. Есесіне ән айта алады.",
      "А Мадина? || Ал Мадина ше?",
      "Мадина очень хорошо играет на домбре. Не волнуйся, Сэм! || Мадина домбыраны өте жақсы тартады. Уайымдама, Сэм!",
    ],
    [
      "I can swim. :: Я умею плавать. || Мен жүзе аламын.",
      "I cannot sing. :: Я не умею петь. || Мен ән айта алмаймын.",
      "She can play the dombra very well. :: Она очень хорошо играет на домбре. || Ол домбыраны өте жақсы тартады.",
      "Can you dance? — Yes, I can. / No, I cannot. :: Вы умеете танцевать? — Да. / Нет. || Билей аласыз ба? — Иә. / Жоқ.",
      "I can dance a little. :: Я немного танцую. || Мен аздап билей аламын.",
    ],
    {
      understand: [
        q("Can Timur dance well?", "No, he cannot :: «I cannot dance very well!»", "Yes, very well :: Он сам сказал: cannot. || Өзі cannot деді."),
        q("What can Dana do?", "sing :: «But she can sing.»", "play the dombra :: На домбре играет Мадина. || Домбыраны Мадина тартады.", "drive :: О машине не говорят. || Көлік туралы айтылмайды."),
        q("How does Madina play the dombra?", "very well :: «Madina can play the dombra very well.»", "a little :: «Немного» — это о танцах Даны. || «Аздап» — Дананың биі туралы."),
      ],
      choose: [
        gap("Вы хорошо плаваете. || Сіз жақсы жүзесіз.", "I can ___.", "swim :: После can — просто глагол. || can сөзінен кейін жай етістік.", "to swim :: После can нет to. || can сөзінен кейін to жоқ.", "swimming :: После can нет -ing. || can сөзінен кейін -ing жоқ."),
        gap("Ваша сестра и языки. || Әпкеңіз бен тілдер.", "She can ___ three languages.", "speak :: После can глагол без -s. || can сөзінен кейін етістік -s-сіз.", "speaks :: -s здесь не нужно. || Мұнда -s керек емес.", "to speak :: После can нет to. || can сөзінен кейін to жоқ."),
        gap("Он отлично играет. || Ол тамаша ойнайды.", "He can play chess very ___.", "well :: Как играет? — well. || Қалай ойнайды? — well.", "good :: good — какой, а well — как. || good — қандай, ал well — қалай.", "much :: Как играет? — well. || Қалай ойнайды? — well."),
        gap("Спросите о машине. || Көлік туралы сұраңыз.", "___ drive?", "Can you :: В вопросе can впереди. || Сұрақта can алда тұрады.", "Do you can :: С can нет do. || can сөзімен do айтылмайды.", "You can :: Это утверждение. || Бұл — хабарлы сөйлем."),
      ],
      build: [
        build("Скажите, что Мадина играет на домбре. || Мадинаның домбыра тартатынын айтыңыз.", "Madina|can|play|the dombra|very well.", "Как — в конце. || Қалай екені соңында айтылады.", { keep: true, extra: ["plays"] }),
        build("Спросите, умеет ли он плавать. || Оның жүзе алатынын сұраңыз.", "Can|he|swim|well?", "Can + человек + глагол. || Can + адам + етістік.", { extra: ["does"] }),
        build("Скажите, что немного готовите. || Аздап тамақ пісіре алатыныңызды айтыңыз.", "I|can|cook|a little.", "a little — в конце. || a little соңында тұрады.", { extra: ["to"] }),
      ],
      fix: [
        fix("I can to swim.", ["I can swim."], /\bcan to\b/, "Одно слово лишнее. || Бір сөз артық.", W.can, "modals"),
        fix("She cans dance.", ["She can dance."], /\bcans\b/, "can никогда не меняется. || can ешқашан өзгермейді.", W.can, "modals"),
        fix("Do you can sing?", ["Can you sing?"], /\bdo you can\b/, "Вопрос начинается с can. || Сұрақ can сөзінен басталады.", "Can you + глагол? — без do. || Can you + етістік? — do-сыз.", "questions"),
      ],
      talk: [
        talk("What can you do well?", "I can … very well", "I can cook plov very well.", 5, /\bi can\b/, [E.can, rule(/\bI can (?!bring\b|sing\b|ring\b)(\w+ing)\b/, "I can …", W.can, "modals"), rule(/\b(can \w+(?: \w+)?) very good(?! \w)/, "$1 very well", "Как делаете? — very well. || Қалай істейсіз? — very well.", "vocabulary")]),
        talk("What can you do a little? What can you not do?", "I can … a little. I cannot …", "I can play the guitar a little. I cannot sing.", 7, /\bcan (not )?\w+/, [E.can, rule(/\bI (?:do not|don't) can\b/, "I cannot", "Отрицание: cannot, без do. || Болымсыз түрі: cannot, do-сыз.", "modals"), rule(/\bI not can\b/, "I cannot", "Отрицание: cannot. || Болымсыз түрі: cannot.", "modals")]),
        talk("What can your friend do?", "He / She can …", "My friend can speak three languages.", 5, /\bcan\b/, [E.can, rule(/\bcan (speak|play|sing|cook|dance|swim|drive|run|ride|draw|read|write)s\b/, "can $1", W.can, "modals"), rule(/\bcans\b/, "can", W.can, "modals")]),
      ],
    },
  ),
  lesson(
    "EL-04-05",
    "Сегодня вы научитесь предлагать, соглашаться, вежливо отказываться и договариваться о встрече: Let's go! || Бүгін ұсыныс айтуды, келісуді, сыпайы бас тартуды және кездесуге келісуді үйренесіз: Let's go!",
    [
      "Дана! В субботу в Алматы концерт Димаша. Пойдём! || Дана! Сенбіде Алматыда Димаштың концерті. Барайық!",
      "Хорошая идея! Но в субботу я работаю. || Жақсы идея! Бірақ сенбіде жұмыс істеймін.",
      "А в воскресенье? В воскресенье тоже концерт. || Ал жексенбіде ше? Жексенбіде де концерт бар.",
      "Воскресенье — отлично! Где встретимся? || Жексенбі тамаша! Қайда кездесеміз?",
      "Давай встретимся перед концертным залом в семь. || Концерт залының алдында жетіде кездесейік.",
      "Хорошо! До встречи там! || Жарайды! Сол жерде кездескенше!",
    ],
    [
      "Let's go to a concert! :: Пойдём на концерт! || Концертке барайық!",
      "What about Saturday? :: Как насчёт субботы? || Сенбі қалай?",
      "That is a good idea! :: Хорошая идея! || Жақсы идея!",
      "Sorry, I cannot. I am working. :: Извините, не могу. Я работаю. || Кешіріңіз, бара алмаймын. Жұмыс істеймін.",
      "Where shall we meet? :: Где встретимся? || Қайда кездесеміз?",
      "Let's meet at the cafe at seven. :: Давайте встретимся в кафе в семь. || Кафеде жетіде кездесейік.",
    ],
    {
      understand: [
        q("Why can't Dana go on Saturday?", "She is working :: «But I am working on Saturday.»", "She does not like Dimash :: Ей нравится идея: That is a good idea! || Идея оған ұнайды: That is a good idea!", "She is going to Shymkent :: Она работает. || Ол жұмыс істейді."),
        q("When are they going to the concert?", "on Sunday :: «Sunday is great!»", "on Saturday :: В субботу Дана занята. || Сенбіде Дана бос емес.", "on Friday :: Говорят о субботе и воскресенье. || Сенбі мен жексенбі туралы айтылады."),
        q("Where are they meeting?", "in front of the concert hall :: «Let's meet in front of the concert hall at seven.»", "at the cafe :: Перед концертным залом. || Концерт залының алдында.", "at Dana's home :: Перед концертным залом. || Концерт залының алдында."),
      ],
      choose: [
        gap("Предложите кино. || Киноға шақырыңыз.", "Let's ___ to the cinema!", "go :: let's + глагол. || let's + етістік.", "to go :: После let's нет to. || let's сөзінен кейін to жоқ.", "going :: После let's нет -ing. || let's сөзінен кейін -ing жоқ."),
        gap("Предложите другой день. || Басқа күн ұсыныңыз.", "What ___ Sunday?", "about :: What about…? — как насчёт…? || What about…? — … қалай?", "of :: Нужно What about. || What about керек.", "is :: Это «что такое воскресенье?». || Бұл — «жексенбі деген не?»."),
        gap("Вам нравится предложение. || Ұсыныс сізге ұнады.", "That is ___ good idea!", "a :: Одна идея: a. || Бір идея: a.", "an :: good начинается с согласного: a. || good дауыссыздан басталады: a.", "— :: Не хватает a. || a жетіспейді."),
        gap("Вежливо откажитесь. || Сыпайы бас тартыңыз.", "___ I am working on Friday.", "Sorry, I cannot. :: Извинение и причина. || Кешірім және себеп.", "No. :: Звучит грубо. || Дөрекі естіледі.", "Yes, please. :: Это согласие. || Бұл — келісу."),
      ],
      build: [
        build("Предложите встретиться. || Кездесуді ұсыныңыз.", "Let's|meet|at|the cafe|at six.", "Сначала где, потом когда. || Алдымен қайда, содан кейін қашан.", { extra: ["to"] }),
        build("Спросите о месте. || Орны туралы сұраңыз.", "Where|shall|we|meet?", "Готовый вопрос: Where shall we…? || Дайын сұрақ: Where shall we…?", { extra: ["do"] }),
        build("Похвалите идею. || Идеяны мақтаңыз.", "That|is|a|good|idea!", W.a, { extra: ["an"] }),
      ],
      fix: [
        fix("Let's to go to the park!", ["Let's go to the park!"], /\blet's to\b/, "Одно слово лишнее. || Бір сөз артық.", "let's + глагол без to. || let's + етістік to-сыз.", "verb_form"),
        fix("It is good idea!", ["It is a good idea!", "That is a good idea!", "Good idea!"], /\bis good idea\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.a, "articles"),
        fix("What about to go on Sunday?", ["What about Sunday?", "What about going on Sunday?"], /\babout to go\b/, "После What about — просто день. || What about сөзінен кейін — жай күн.", "What about + день или -ing. || What about + күн не -ing.", "verb_form"),
      ],
      talk: [
        talk("I am free this evening. What shall we do?", "Let's …!", "Let's go to the cinema!", 4, /\blet'?s\b|\bwhat about\b/, [...lets, rule(/\blet'?s go (cinema|park|cafe|concert|theatre)\b/, "let's go to the $1", "Куда? — go to the… || Қайда? — go to the…", "prepositions")]),
        talk("That is a good idea! Where shall we meet, and when?", "Let's meet at / in front of … at …", "Let's meet in front of the cinema at seven.", 7, /\bmeet\b/, [...lets, rule(/\bmeet (.{0,40}?) in (one|two|three|four|five|six|seven|eight|nine|ten)\b(?! minutes| hours)/, "meet $1 at $2", W.at, "prepositions")]),
        talk("Let's go running tomorrow at five in the morning! Say no, politely.", "Sorry, I cannot. I am …", "Sorry, I cannot. I am working tomorrow. What about Sunday?", 6, /\bsorry\b|\bcan not\b/, [E.ing, E.can, ...lets]),
      ],
    },
  ),
  lesson(
    "EL-04-06",
    "Сегодня повторяем: как говорить на празднике, что происходит сейчас, что умеете и что предлагаете. || Бүгін қайталаймыз: мерекеде қазір не болып жатқанын, не істей алатыныңызды айту және ұсыныс жасау.",
    [
      "Тимур, я на месте! Ты где? || Тимур, мен келдім! Қайдасың?",
      "Стою рядом со сценой. На мне чёрный костюм. || Сахнаның жанында тұрмын. Қара костюм киіп тұрмын.",
      "Вижу тебя! А что делает твоя бабушка? || Көріп тұрмын! Әжең не істеп жатыр?",
      "Разговаривает с подругами. Смотри, Мадина играет на домбре! || Құрбыларымен сөйлесіп отыр. Қара, Мадина домбыра тартып жатыр!",
      "А теперь станцуешь «Кара жоргу»? || Енді «Қара жорғаны» билейсің бе?",
      "Нет, не умею! Давай сфотографируемся с бабушкой! || Жоқ, билей алмаймын! Әжеммен суретке түсейік!",
      "Хорошая идея! С днём рождения, Гульнар-апа! || Жақсы идея! Туған күніңіз құтты болсын, Гүлнар апа!",
    ],
    [
      "Where are you? — I am standing next to the door. :: Где вы? — Стою рядом с дверью. || Қайдасыз? — Есіктің жанында тұрмын.",
      "What is Timur doing? — He is dancing. :: Что делает Тимур? — Танцует. || Тимур не істеп жатыр? — Билеп жатыр.",
      "I can see you! :: Я вас вижу! || Сізді көріп тұрмын!",
      "Let's take a photo! :: Давайте сфотографируемся! || Суретке түсейік!",
      "What are you doing tomorrow? :: Что вы делаете завтра? || Ертең не істейсіз?",
    ],
    {
      understand: [
        q("Where is Timur?", "next to the stage :: «I am standing next to the stage.»", "in the car :: Он на празднике, у сцены. || Ол мерекеде, сахнаның жанында.", "next to the door :: Он стоит у сцены: stage. || Ол сахнаның жанында: stage."),
        q("What is Madina doing?", "She is playing the dombra :: «Look, Madina is playing the dombra!»", "She is talking to friends :: С подругами говорит бабушка. || Құрбыларымен әже сөйлесіп отыр.", "She is dancing :: Она играет. || Ол домбыра тартып жатыр."),
        q("What does Timur want to do?", "take a photo with Grandma :: «Let's take a photo with Grandma!»", "dance :: «No, I cannot!»", "go home :: Он хочет сфотографироваться. || Ол суретке түскісі келеді."),
      ],
      choose: [
        gap("Вы ищете друга в толпе. Он пишет: || Көпшілік ішінен досыңызды іздеп жүрсіз. Ол жазады:", "I ___ near the entrance.", `am standing :: ${NOW}`, "stand :: Сейчас: am standing. || Қазір: am standing.", "standing :: Не хватает am. || am жетіспейді."),
        gap("Позовите сфотографироваться. || Суретке түсуге шақырыңыз.", "Let's ___ a photo!", "take :: take a photo — сфотографироваться. || take a photo — суретке түсу.", "make :: С photo говорят take. || photo сөзімен take айтылады.", "do :: С photo говорят take. || photo сөзімен take айтылады."),
        gap("Вы увидели подругу. || Құрбыңызды көрдіңіз.", "I can ___ you!", "see :: После can — просто see. || can сөзінен кейін жай see.", "to see :: После can нет to. || can сөзінен кейін to жоқ.", "seeing :: После can нет -ing. || can сөзінен кейін -ing жоқ."),
        gap("Спросите о планах на завтра. || Ертеңгі жоспарды сұраңыз.", "What are you ___ tomorrow?", "doing :: План: are + -ing. || Жоспар: are + -ing.", "do :: После are — doing. || are сөзінен кейін — doing.", "does :: После are — doing. || are сөзінен кейін — doing."),
      ],
      build: [
        build("Ответьте, где вы. || Қайда екеніңізді айтыңыз.", "I|am|standing|next to|the stage.", NOW, { extra: ["of"] }),
        build("Спросите о бабушке. || Әже туралы сұраңыз.", "What|is|your grandmother|doing?", W.beAsk, { extra: ["does"] }),
        build("Скажите, что она играет на домбре. || Оның домбыра тартып жатқанын айтыңыз.", "She|is|playing|the dombra.", NOW, { extra: ["can"] }),
      ],
      fix: [
        fix("Where you are? I am here!", ["Where are you? I am here!", "Where are you?"], /\bwhere you are\b/, "Поменяйте местами два слова. || Екі сөздің орнын ауыстырыңыз.", W.beAsk, "questions"),
        fix("Timur dancing now.", ["Timur is dancing now.", "Now Timur is dancing."], /\btimur dancing\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.needBe, "present_continuous"),
        fix("I can't to dance.", ["I can't dance."], /\bnot to dance\b/, "Одно слово лишнее. || Бір сөз артық.", W.can, "modals"),
      ],
      talk: [
        talk("You are at a party. Where are you? What are you wearing?", "I am standing / sitting … I am wearing …", "I am standing next to the window. I am wearing a white shirt.", 9, /\bi am \w+ing\b/, [E.ing, rule(/\bnext (?:of|the)\b/, "next to the", "Рядом с — next to. || Жанында — next to.", "prepositions")]),
        talk("What are the other people at the party doing?", "My friend is …ing. The guests are …ing", "My friend is dancing. The guests are eating and talking.", 7, /\b(is|are) (\w+ )?\w+ing\b/, [rule(/(^|[.!?,] )(my friend|he|she) (dancing|singing|eating|talking|sitting|standing|laughing|playing)\b/, "$1$2 is $3", W.needBe, "to_be"), rule(/(^|[.!?,] )(people|the guests|they|my friends|the children) (dancing|singing|eating|talking|sitting|standing|laughing|playing)\b(?!.{0,30} (?:is|are)\b)/, "$1$2 are $3", W.needBe, "to_be")]),
        talk("Can you dance? What shall we do at the party?", "Yes, I can. / No, I cannot. Let's …!", "No, I cannot. Let's take a photo!", 6, /\bcan\b/, [E.can, ...lets, rule(/\bmake (?:a )?photos?\b/, "take a photo", "Фотографировать — take a photo. || Суретке түсу — take a photo.", "vocabulary")]),
      ],
    },
  ),
];
