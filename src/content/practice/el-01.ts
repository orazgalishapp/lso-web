import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

/** Elementary, topic 1 «People and their day». */
export const EL_01 = [
  lesson(
    "EL-01-01",
    "Сегодня вы научитесь рассказывать о родственниках и говорить, чей это человек или вещь: Timur's sister. || Бүгін туыстар туралы айтуды және адамның не заттың кімдікі екенін білдіруді үйренесіз: Timur's sister.",
    [
      "Кто такая Алия? || Әлия деген кім?",
      "Это моя тётя. Мамина сестра — моя тётя. || Ол — менің нағашы апам. Анамның әпкесі маған апа болады.",
      "А кто такой Арман? || Ал Арман деген кім?",
      "Это мой двоюродный брат. Он сын Алии. || Ол — бөлем. Әлияның ұлы.",
      "У тебя большая семья? || Сенің отбасың үлкен бе?",
      "Да! У меня двое двоюродных и один родной брат — Тимур. || Иә! Екі бөлем және бір туған ағам бар — Тимур.",
      "А я друг Тимура! || Ал мен Тимурдың досымын!",
    ],
    [
      "Who is Aliya? — She is my aunt. :: Кто такая Алия? — Моя тётя. || Әлия деген кім? — Менің апам.",
      "He is my cousin. :: Он мой двоюродный брат. || Ол — менің бөлем.",
      "Dana is Timur's sister. :: Дана — сестра Тимура. || Дана — Тимурдың қарындасы.",
      "My mother's sister is my aunt. :: Мамина сестра — моя тётя. || Анамның әпкесі — менің апам.",
      "I have got two cousins. :: У меня двое двоюродных. || Менің екі бөлем бар.",
    ],
    {
      understand: [
        q("Кто такая Алия? || Әлия — кім?", "Dana's aunt :: «She is my aunt. My mother's sister is my aunt.»", "Dana's sister :: Алия — сестра мамы, а не Даны. || Әлия — Дананың емес, анасының әпкесі.", "Dana's mother :: Она сестра мамы. || Ол — анасының әпкесі."),
        q("Чей сын Арман? || Арман — кімнің ұлы?", "Aliya's :: «He is Aliya's son.»", "Timur's :: Тимур — двоюродный брат Армана. || Тимур мен Арман — бөлелер.", "Sam's :: Сэм — друг Тимура. || Сэм — Тимурдың досы."),
        q("Сколько родных братьев у Даны? || Дананың неше туған бауыры бар?", "one :: «one brother — Timur»", "two :: Двое — это двоюродные: two cousins. || Екеу — бөлелері: two cousins."),
      ],
      choose: [
        gap("Скажите: это телефон Даны. || Бұл Дананың телефоны екенін айтыңыз.", "This is ___ phone.", "Dana's :: Имя + 's: чей? — Даны. || Есім + 's: кімдікі? — Дананікі.", "Dana :: Без 's непонятно, чей телефон. || 's болмаса, телефонның кімдікі екені түсініксіз.", "Danas :: Нужен апостроф: Dana's. || Апостроф керек: Dana's."),
        gap("Брат вашего отца. || Әкеңіздің ағасы.", "My father's brother is my ___.", "uncle :: uncle — дядя. || uncle — аға, көке.", "aunt :: aunt — тётя. || aunt — апа, әпке.", "cousin :: cousin — двоюродный брат или сестра. || cousin — немере не бөле."),
        gap("Говорим о вашей двоюродной сестре. || Немере қарындасыңыз туралы.", "___ is my cousin.", "She :: Сестра — she. || Қарындас — she.", "He :: he — о мужчине. || he — ер адам туралы.", "Her :: her — «её», а нужно «она». || her — «оның», ал мұнда «ол» керек."),
        gap("У вас три кузена. || Үш немере бауырыңыз бар.", "I have got three ___.", "cousins :: Три — значит cousins с -s. || Үшеу — cousins, -s-пен.", "cousin :: После three нужно -s, не как в казахском. || three сөзінен кейін -s керек, қазақшадағыдай емес.", "cousin's :: 's — это «чей», а здесь просто много. || 's — «кімдікі», ал мұнда жай көпше."),
      ],
      build: [
        build("Скажите, что Дана — сестра Тимура. || Дана — Тимурдың қарындасы екенін айтыңыз.", "Dana|is|Timur's|sister.", W.owner, { keep: true }),
        build("Кто такая тётя? || Апа деген кім?", "My|mother's|sister|is|my|aunt.", W.owner),
        build("Скажите о двух дядях. || Екі ағаңыз туралы айтыңыз.", "I|have got|two|uncles.", W.plural, { extra: ["uncle"] }),
      ],
      fix: [
        fix("Dana is sister Timur.", ["Dana is Timur's sister.", "Dana is the sister of Timur.", "Dana is a sister of Timur."], /\bsister timur\b/, "Имя должно стоять впереди. || Есім алда тұруы керек.", W.owner, "word_order"),
        fix("I have got two cousin.", ["I have got two cousins.", "I have two cousins."], /\bcousin$/, "Их двое. || Олар екеу.", W.plural, "nouns"),
        fix("She is my uncle.", ["He is my uncle.", "She is my aunt."], /\bshe is my uncle\b/, "uncle — мужчина. || uncle — ер адам.", W.hisHer, "pronouns"),
      ],
      talk: [
        talk("Have you got a big family? Tell me.", "I have got …", "I have got two brothers and five cousins.", 5, /\bi have\b/, [E.two, rule(/\bI has\b/, "I have", W.got, "present_simple")]),
        talk("Tell me about your aunt or uncle.", "… is my aunt. She is my mother's …", "Aliya is my aunt. She is my mother's sister.", 6, /\w's\b|\bmy (aunt|uncle)\b/, [rule(/\bmy (mother|father|mum|dad) (sister|brother)\b/, "my $1's $2", W.owner, "word_order"), rule(/\bshe is my uncle\b/, "he is my uncle", W.hisHer, "pronouns"), rule(/\bhe is my aunt\b/, "she is my aunt", W.hisHer, "pronouns")]),
        talk("Who is your best friend's mother or brother? Say one sentence.", "… is my friend's …", "Arman is my friend's brother.", 5, /\w's\b/, [rule(/\bmy friend (mother|brother|sister|father|son|daughter|name)\b/, "my friend's $1", W.owner, "word_order")]),
      ],
    },
  ),
  lesson(
    "EL-01-02",
    "Сегодня вы научитесь рассказывать, кто где живёт и работает. Главное правило: у he и she глагол получает -s. || Бүгін кім қайда тұрады, қайда жұмыс істейді — соны айтуды үйренесіз. Басты ереже: he мен she сөздерімен етістікке -s жалғанады.",
    [
      "Твоя семья живёт в Алматы, да? || Сенің отбасың Алматыда тұрады, иә?",
      "Да. Мама работает в школе. Папа работает в офисе. || Иә. Анам мектепте жұмыс істейді. Әкем кеңседе жұмыс істейді.",
      "А Тимур работает со мной! Он живёт в Астане. || Ал Тимур менімен бірге жұмыс істейді! Ол Астанада тұрады.",
      "Он очень любит кофе. || Ол кофені қатты жақсы көреді.",
      "Да! И каждый день смотрит бокс. || Иә! Әрі күн сайын бокс көреді.",
      "Я живу в общежитии. Учусь в университете. || Мен жатақханада тұрамын. Университетте оқимын.",
    ],
    [
      "I live in Almaty. :: Я живу в Алматы. || Мен Алматыда тұрамын.",
      "He lives in Astana. :: Он живёт в Астане. || Ол Астанада тұрады.",
      "I work in an office. :: Я работаю в офисе. || Мен кеңседе жұмыс істеймін.",
      "She works in a school. :: Она работает в школе. || Ол мектепте жұмыс істейді.",
      "He likes coffee. :: Он любит кофе. || Ол кофені жақсы көреді.",
      "She watches TV every day. :: Она каждый день смотрит телевизор. || Ол күн сайын теледидар көреді.",
    ],
    {
      understand: [
        q("Где работает мама? || Анасы қайда жұмыс істейді?", "in a school :: «My mother works in a school.»", "in an office :: В офисе работает папа. || Кеңседе әкесі жұмыс істейді.", "at a university :: В университете учится Дана. || Университетте Дана оқиды."),
        q("Где живёт Тимур? || Тимур қайда тұрады?", "in Astana :: «He lives in Astana.»", "in Almaty :: В Алматы живёт его семья. || Алматыда оның отбасы тұрады.", "in a dormitory :: В общежитии живёт Дана. || Жатақханада Дана тұрады."),
        q("Что Тимур делает каждый день? || Тимур күн сайын не істейді?", "He watches boxing :: «He watches boxing every day.»", "He studies :: Учится Дана. || Оқитын — Дана."),
      ],
      choose: [
        gap("Говорим о вашей сестре. || Әпкеңіз туралы.", "She ___ in Taraz.", "lives :: she + глагол с -s. || she + етістік -s-пен.", "live :: Не хватает -s. || -s жетіспейді.", "is live :: is здесь лишнее. || is мұнда артық."),
        gap("Говорите о себе. || Өзіңіз туралы айтасыз.", "I ___ in an office.", "work :: С I глагол без -s и без am. || I сөзімен етістік -s-сіз, am-сыз.", "am work :: am здесь лишнее. || am мұнда артық.", "works :: -s — с he и she. || -s — he, she сөздерімен."),
        gap("Ваш брат и телевизор. || Ағаңыз бен теледидар.", "He ___ TV every evening.", "watches :: После -ch добавляем -es. || -ch-дан кейін -es жалғанады.", "watchs :: После -ch нужно -es. || -ch-дан кейін -es керек.", "watch :: С he нужно окончание. || he сөзімен жалғау керек."),
        gap("Скажите о работе. || Жұмыс туралы айтыңыз.", "My mother works in ___ hospital.", "a :: Одна больница: a hospital. || Бір аурухана: a hospital.", "an :: an — перед гласным звуком. || an — дауысты дыбыстың алдында.", "— :: Перед местом работы нужен артикль: a. || Жұмыс орнының алдында артикль керек: a."),
      ],
      build: [
        build("Скажите, где живёт Тимур. || Тимурдың қайда тұратынын айтыңыз.", "Timur|lives|in|Astana.", W.s, { keep: true, extra: ["is"] }),
        build("Скажите, где вы работаете. || Қайда жұмыс істейтініңізді айтыңыз.", "I|work|in|an office.", W.noBe, { extra: ["am"] }),
        build("Скажите, что она любит музыку. || Оның музыканы жақсы көретінін айтыңыз.", "She|likes|music|a lot.", "a lot стоит в конце. || a lot соңында тұрады."),
      ],
      fix: [
        fix("I am live in Almaty.", ["I live in Almaty."], /\bam live\b/, "Одно слово лишнее. || Бір сөз артық.", W.noBe, "present_simple"),
        fix("He work in a school.", ["He works in a school.", "He works at a school."], /\bhe work\b/, "Что нужно глаголу с he? || he сөзімен етістікке не керек?", W.s, "present_simple"),
        fix("She works in office.", ["She works in an office."], /\bin office\b/, "Не хватает маленького слова перед office. || office алдында кішкентай сөз жетіспейді.", W.an, "articles"),
      ],
      talk: [
        talk("Where do you live?", "I live in …", "I live in Kostanay.", 4, /\bi live\b/, [E.noAm]),
        talk("Do you work or study? Where?", "I work in … / I study at …", "I work in a bank.", 4, /\bi (work|study)\b/, [E.noAm, rule(/\bwork in (office|school|bank|hospital|shop|cafe|hotel|factory)\b/, "work in … $1", "Перед местом работы нужен артикль: a school, an office. || Жұмыс орнының алдында артикль керек: a school, an office.", "articles")]),
        talk("Tell me about a person in your family: home, work, likes.", "He / She lives … works … likes …", "My brother lives in Astana. He works in an office and likes coffee.", 8, /\b(lives|works|likes|studies)\b/, [E.noIs, E.s]),
      ],
    },
  ),
  lesson(
    "EL-01-03",
    "Сегодня вы научитесь рассказывать о своём дне: во сколько встаёте, идёте на работу, приходите домой и что делаете вечером. || Бүгін күніңіз туралы айтуды үйренесіз: нешеде тұрасыз, жұмысқа барасыз, үйге келесіз, кешке не істейсіз.",
    [
      "Тимур встаёт в семь. На работу идёт в девять. || Тимур жетіде тұрады. Жұмысқа тоғызда барады.",
      "Моя мама встаёт в шесть! Завтракает и идёт в школу. || Анам алтыда тұрады! Таңғы ас ішіп, мектепке барады.",
      "А ты? || Ал сен ше?",
      "Я встаю в восемь. Иду в университет. Вечером делаю домашнее задание. || Мен сегізде тұрамын. Университетке барамын. Кешке үй тапсырмасын орындаймын.",
      "Я прихожу домой в семь. Вечером смотрю футбол. || Мен үйге жетіде келемін. Кешке футбол көремін.",
    ],
    [
      "I get up at seven. :: Я встаю в семь. || Мен жетіде тұрамын.",
      "I have breakfast. :: Я завтракаю. || Мен таңғы ас ішемін.",
      "I go to work at nine. :: Я иду на работу в девять. || Мен жұмысқа тоғызда барамын.",
      "I come home at six. :: Я прихожу домой в шесть. || Мен үйге алтыда келемін.",
      "In the evening I cook dinner. :: Вечером я готовлю ужин. || Кешке тамақ пісіремін.",
      "She gets up at six. :: Она встаёт в шесть. || Ол алтыда тұрады.",
    ],
    {
      understand: [
        q("Кто встаёт раньше всех? || Кім бәрінен ерте тұрады?", "Dana's mother :: «My mother gets up at six!»", "Timur :: Тимур встаёт в семь. || Тимур жетіде тұрады.", "Dana :: Дана встаёт в восемь. || Дана сегізде тұрады."),
        q("Что Дана делает вечером? || Дана кешке не істейді?", "her homework :: «In the evening I do my homework.»", "She watches football :: Футбол смотрит Сэм. || Футболды Сэм көреді.", "She goes to work :: Вечером она дома. || Кешке ол үйде."),
        q("Во сколько Сэм приходит домой? || Сэм үйге нешеде келеді?", "at seven :: «I come home at seven.»", "at nine :: В девять Тимур идёт на работу. || Тоғызда Тимур жұмысқа барады."),
      ],
      choose: [
        gap("Вы встаёте в 6:30. || Сіз 6:30-да тұрасыз.", "I get up ___ half past six.", "at :: Время — at. || Уақыт — at.", "in :: in — с частью дня: in the evening. || in — күн мезгілімен: in the evening.", "on :: on — с днями недели. || on — апта күндерімен."),
        gap("После работы. || Жұмыстан кейін.", "I ___ at seven.", "come home :: home — без to. || home — to-сыз.", "come to home :: Перед home не нужно to. || home алдында to керек емес.", "come in home :: Перед home нет предлога. || home алдында көмекші сөз жоқ."),
        gap("Утро вашей мамы. || Анаңыздың таңы.", "She ___ breakfast at seven.", "has :: she — has. || she сөзімен — has.", "have :: have — с I, you, we, they. || have — I, you, we, they сөздерімен.", "haves :: have меняется: has. || have өзгереді: has."),
        gap("Когда вы готовите ужин? || Кешкі асты қашан пісіресіз?", "___ I cook dinner.", "In the evening :: Нужны оба слова: in the evening. || Екі сөз де керек: in the evening.", "In evening :: Не хватает the. || the жетіспейді.", "At the evening :: С evening говорят in. || evening сөзімен in айтылады."),
      ],
      build: [
        build("Скажите, во сколько встаёте. || Нешеде тұратыныңызды айтыңыз.", "I|get up|at|seven.", "Сначала действие, потом время. || Алдымен іс, содан кейін уақыт."),
        build("Скажите, когда идёте на работу. || Жұмысқа қашан баратыныңызды айтыңыз.", "I|go|to|work|at nine.", "Сначала куда, потом когда. || Алдымен қайда, содан кейін қашан.", { extra: ["the"], also: ["at nine I go to work"] }),
        build("А теперь о ней. || Енді ол (әйел) туралы.", "She|goes|home|at six.", "goes home — без to. || goes home — to-сыз.", { extra: ["to"], also: ["at six she goes home"] }),
      ],
      fix: [
        fix("I go to home at six.", ["I go home at six.", "At six I go home."], /\bto home\b/, "Перед home одно слово лишнее. || home алдында бір сөз артық.", "home — без to: go home, come home. || home — to-сыз: go home, come home.", "prepositions"),
        fix("She have breakfast at eight.", ["She has breakfast at eight.", "At eight she has breakfast."], /\bshe have\b/, "Как меняется have с she? || she сөзімен have қалай өзгереді?", "he / she — has. || he / she сөздерімен — has.", "present_simple"),
        fix("I get up in seven o'clock.", ["I get up at seven o'clock.", "I get up at seven."], /\bin seven\b/, "Какое слово идёт со временем? || Уақытпен қандай сөз айтылады?", W.at, "prepositions"),
      ],
      talk: [
        talk("What time do you get up? What do you do in the morning?", "I get up at … I have …", "I get up at seven. I have breakfast and go to work.", 7, /\bi (get|wake) up\b/, [E.noAm, E.at, E.home, rule(/\bhave a breakfast\b/, "have breakfast", "have breakfast — без a. || have breakfast — a-сыз.", "articles"), rule(/\bgo to the work\b/, "go to work", "go to work — без the. || go to work — the-сыз.", "articles")]),
        talk("What do you do in the evening?", "In the evening I …", "In the evening I cook dinner and watch TV.", 6, /\bin the evening\b/, [E.noAm, E.home, rule(/\bin evening\b/, "in the evening", "Готовое выражение: in the evening. || Дайын тіркес: in the evening.", "articles"), rule(/\bat the evening\b/, "in the evening", "Готовое выражение: in the evening. || Дайын тіркес: in the evening.", "prepositions")]),
        talk("Tell me about the day of one person in your family.", "He / She gets up at … and goes …", "My mother gets up at six. She has breakfast and goes to school.", 7, /\b(gets|goes|has|comes|works)\b/, [E.noIs, E.s, E.at, E.home]),
      ],
    },
  ),
  lesson(
    "EL-01-04",
    "Сегодня вы научитесь говорить, чего человек не делает: I do not cook, he does not speak Kazakh. || Бүгін адамның не істемейтінін айтуды үйренесіз: I do not cook, he does not speak Kazakh.",
    [
      "Сэм, ты ведь не говоришь по-казахски? || Сэм, сен қазақша сөйлемейсің, иә?",
      "Нет. По-казахски не говорю. Немного говорю по-русски. || Жоқ. Қазақша сөйлемеймін. Орысша аздап сөйлеймін.",
      "Тимур не готовит. Он покупает еду! || Тимур тамақ пісірмейді. Ол дайын тамақ сатып алады!",
      "И футбол он не любит. А я футбол очень люблю. || Әрі ол футболды ұнатпайды. Ал мен футболды қатты жақсы көремін.",
      "Моя бабушка не говорит по-английски. Зато она готовит плов! || Әжем ағылшынша сөйлемейді. Есесіне палау пісіреді!",
      "Я не из Лондона. Я из Манчестера. || Мен Лондоннан емеспін. Мен Манчестерденмін.",
    ],
    [
      "I do not cook. :: Я не готовлю. || Мен тамақ пісірмеймін.",
      "He does not speak Kazakh. :: Он не говорит по-казахски. || Ол қазақша сөйлемейді.",
      "We do not live in Astana. :: Мы не живём в Астане. || Біз Астанада тұрмаймыз.",
      "He likes football, but he does not like boxing. :: Он любит футбол, но не любит бокс. || Ол футболды жақсы көреді, бірақ боксты ұнатпайды.",
      "I am not from London. :: Я не из Лондона. || Мен Лондоннан емеспін.",
    ],
    {
      understand: [
        q("На каком языке Сэм немного говорит? || Сэм қай тілде аздап сөйлейді?", "Russian :: «I speak a little Russian.»", "Kazakh :: «I do not speak Kazakh.»", "Spanish :: Этого языка в разговоре нет. || Бұл тіл әңгімеде жоқ."),
        q("Почему Тимур покупает еду? || Тимур неге дайын тамақ сатып алады?", "He does not cook :: «Timur does not cook. He buys food!»", "He does not like food :: Он просто не готовит. || Ол жай ғана тамақ пісірмейді."),
        q("Что правда о бабушке? || Әже туралы не рас?", "She cooks plov :: «But she cooks plov!»", "She speaks English :: «My grandmother does not speak English.»", "She is from Manchester :: Из Манчестера Сэм. || Манчестерден — Сэм."),
      ],
      choose: [
        gap("Вы не пьёте кофе. || Сіз кофе ішпейсіз.", "I ___ coffee.", "do not drink :: do not + глагол. || do not + етістік.", "not drink :: Не хватает do. || do жетіспейді.", "am not drink :: am not не идёт с глаголом drink. || am not drink етістігімен айтылмайды."),
        gap("Ваш брат не готовит. || Ағаңыз тамақ пісірмейді.", "He does not ___.", "cook :: Окончание -s уже в does. || -s жалғауы does сөзінде тұр.", "cooks :: Второе -s лишнее. || Екінші -s артық.", "cooking :: После does not — просто cook. || does not сөзінен кейін жай cook."),
        gap("Вы не врач. || Сіз дәрігер емессіз.", "I ___ a doctor.", "am not :: «Я не кто-то»: am not. || «Мен … емеспін»: am not.", "do not :: do not — перед действием. || do not — іс-әрекеттің алдында.", "not :: Не хватает am. || am жетіспейді."),
        gap("Вы с семьёй живёте не в Астане. || Отбасыңызбен Астанада тұрмайсыз.", "We ___ live in Astana.", "do not :: we — do not. || we сөзімен — do not.", "does not :: does not — с he и she. || does not — he, she сөздерімен.", "are not :: live — действие: do not. || live — іс-әрекет: do not."),
      ],
      build: [
        build("Скажите, что не говорите по-испански. || Испанша сөйлемейтініңізді айтыңыз.", "I|do|not|speak|Spanish.", W.doNot, { extra: ["am"] }),
        build("Скажите о ней: не готовит. || Ол (әйел) тамақ пісірмейді деңіз.", "She|does|not|cook.", W.does, { extra: ["cooks"] }),
        build("Скажите, что вы не из Лондона. || Лондоннан емес екеніңізді айтыңыз.", "I|am|not|from|London.", "Перед from нужно am not. || from алдында am not керек.", { extra: ["do"] }),
      ],
      fix: [
        fix("He does not speaks Kazakh.", ["He does not speak Kazakh."], /\bspeaks\b/, "Окончание -s здесь одно. || Мұнда -s жалғауы біреу-ақ.", W.does, "present_simple"),
        fix("I not like football.", ["I do not like football."], /\bi not like\b/, "Не хватает маленького слова перед not. || not алдында кішкентай сөз жетіспейді.", W.doNot, "present_simple"),
        fix("I do not from Astana.", ["I am not from Astana."], /\bdo not from\b/, "from — не действие. || from — іс-әрекет емес.", "am / is / are + not; do / does + not — только с действием. || am / is / are + not; do / does + not — тек іс-әрекетпен.", "to_be"),
      ],
      talk: [
        talk("What do you not do? Tell me two things.", "I do not … I do not …", "I do not cook. I do not speak Spanish.", 5, /\bi do not\b/, [E.not, rule(/\bI(?: am|'m) not (cook|speak|like|play|work|drink|eat|watch|live|go|smoke|drive|swim)\b/, "I do not $1", W.doNot, "present_simple")]),
        talk("What does a person in your family like and not like?", "He / She likes …, but he / she does not like …", "My sister likes tea, but she does not like coffee.", 7, /\bdoes not\b/, [E.does, E.doesEs, E.heDont, E.s, rule(/\b(he|she) not (like|cook|speak|work|play|drink|eat)\b/, "$1 does not $2", W.doNot, "present_simple")]),
        talk("Are you from Almaty? Are you a teacher?", "I am not …", "I am not from Almaty. I am a student.", 5, /\bi am\b/, [rule(/\bI (?:do not|don't) (from|a)\b/, "I am not $1", "Перед from и a нужно am not. || from мен a алдында am not керек.", "to_be"), E.am, E.job, E.engineer]),
      ],
    },
  ),
  lesson(
    "EL-01-05",
    "Сегодня вы научитесь знакомить людей друг с другом, спрашивать «как дела?» и прощаться до следующей встречи. || Бүгін адамдарды бір-бірімен таныстыруды, хал сұрауды және келесі кездескенше қоштасуды үйренесіз.",
    [
      "Привет, мам! Как дела? || Сәлем, мама! Қалың қалай?",
      "Спасибо, хорошо. А у тебя? || Жақсы, рахмет. Өзің қалайсың?",
      "Хорошо! Мам, это Сэм. Он мой коллега. || Жақсы! Мама, бұл — Сэм. Ол — менің әріптесім.",
      "Здравствуйте, Сэм. Приятно познакомиться. || Сәлеметсіз бе, Сэм. Танысқаныма қуаныштымын.",
      "Мне тоже приятно познакомиться. || Мен де танысқаныма қуаныштымын.",
      "Спасибо! До встречи! || Рахмет! Кездескенше!",
    ],
    [
      "Mum, this is Sam. :: Мам, это Сэм. || Мама, бұл — Сэм.",
      "How are you? — Fine, thanks. And you? :: Как дела? — Спасибо, хорошо. А у вас? || Қалыңыз қалай? — Жақсы, рахмет. Өзіңіз ше?",
      "He is my colleague. :: Он мой коллега. || Ол — менің әріптесім.",
      "Nice to meet you too. :: Мне тоже приятно познакомиться. || Мен де танысқаныма қуаныштымын.",
      "See you later! :: До встречи! || Кездескенше!",
    ],
    {
      understand: [
        q("Кто такая Сауле? || Сәуле — кім?", "Timur's mum :: «Hi, Mum! How are you?»", "Sam's mum :: Мама — у Тимура: он говорит Mum. || Mum деген — Тимур.", "Timur's colleague :: Коллега — Сэм. || Әріптесі — Сэм."),
        q("Кто такой Сэм для Тимура? || Сэм Тимурға кім болады?", "a colleague :: «He is my colleague.»", "a brother :: Тимур сказал: colleague. || Тимур colleague деді.", "a teacher :: Сэм работает вместе с Тимуром. || Сэм Тимурмен бірге жұмыс істейді."),
        q("Что Сэм сказал в конце? || Сэм соңында не деді?", "See you later! :: «Thank you! See you later!»", "How are you? :: Это в начале спросил Тимур. || Мұны басында Тимур сұрады."),
      ],
      choose: [
        gap("Познакомьте маму с подругой. || Анаңызды құрбыңызбен таныстырыңыз.", "Mum, ___ Aliya.", "this is :: Знакомим: this is + имя. || Таныстырғанда: this is + есім.", "it is :: it — о вещи. || it — зат туралы.", "she :: Не хватает глагола. || Етістік жетіспейді."),
        gap("How are you? — У вас всё хорошо. || How are you? — Бәрі жақсы.", "___, thanks. And you?", "Fine :: Fine, thanks — обычный ответ. || Fine, thanks — үйреншікті жауап.", "Normal :: normal значит «не странный», о делах так не говорят. || normal — «таңсық емес» деген сөз, хал туралы олай айтпайды.", "Nice :: nice — «приятный», о себе так не отвечают. || nice — «жағымды», өзі туралы олай айтпайды."),
        gap("Вам сказали: Nice to meet you. || Сізге: Nice to meet you деді.", "Nice to meet you ___.", "too :: too — тоже, в конце. || too — «де, да», соңында.", "two :: two — это число 2. || two — 2 саны.", "to :: to — предлог, слово «тоже» пишется too. || to — басқа сөз, «де, да» — too."),
        gap("Вы уходите, вечером снова увидитесь. || Кетіп барасыз, кешке тағы кездесесіз.", "Bye! See you ___!", "later :: See you later — до встречи. || See you later — кездескенше.", "late :: late — поздно, опоздавший. || late — кеш.", "last :: last — последний. || last — соңғы."),
      ],
      build: [
        build("Спросите, как дела. И ответьте за друга. || Хал сұраңыз да, досыңыз үшін жауап беріңіз.", "How are|you?|Fine,|thanks.", "Сначала вопрос, потом ответ. || Алдымен сұрақ, содан кейін жауап."),
        build("Ответьте при знакомстве. || Танысқанда жауап беріңіз.", "Nice|to|meet|you|too.", "too стоит в конце. || too соңында тұрады.", { extra: ["me"] }),
        build("Скажите о Сэме: коллега. || Сэм туралы: әріптесім деңіз.", "He|is|my|colleague.", W.hisHer, { extra: ["she"] }),
      ],
      fix: [
        fix("Mum, meet, this Sam.", ["Mum, this is Sam."], /\bthis sam\b/, "Нужна готовая фраза: this … Sam. || Дайын тіркес керек: this … Sam.", "Знакомим людей: this is + имя. || Таныстырғанда: this is + есім.", "to_be"),
        fix("How are your deals?", ["How are you?"], /\bdeals\b/, "Это дословный перевод. Вопрос короче. || Бұл — сөзбе-сөз аударма. Сұрақ қысқарақ.", "Как дела? — How are you? || Қалайсыз? — How are you?", "vocabulary"),
        fix("See you late!", ["See you later!", "See you later."], /\blate$/, "Не «поздно», а «позже». || «Кеш» емес, «кейінірек».", "later — позже. || later — кейінірек.", "vocabulary"),
      ],
      talk: [
        talk("Hello! How are you?", "Fine, thanks. And you?", "Fine, thanks. And you?", 4, /\b(fine|good|great|well|ok|not bad)\b/, [rule(/^(?:I am |I'm )?normal\b/, "fine", "О делах — fine, а не normal. || Хал туралы — normal емес, fine.", "vocabulary")]),
        talk("Your friend and your mum are here. Introduce them.", "Mum, this is … He / She is my …", "Mum, this is Aliya. She is my friend.", 7, /\bthis is\b/, [rule(/^mum,? this (?!is\b)(\w+)/, "Mum, this is $1", W.needBe, "to_be"), rule(/\b(he|she) my\b/, "$1 is my", W.needBe, "to_be")]),
        talk("Nice to meet you! Now say goodbye to me.", "Nice to meet you too. See you …", "Nice to meet you too. Bye! See you later!", 6, /\bsee you\b|\bbye\b/, [rule(/\bsee you late\b/, "see you later", "later — позже. || later — кейінірек.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "EL-01-06",
    "Сегодня вы научитесь называть даты, спрашивать, какое сегодня число, и говорить, когда праздники. || Бүгін күнді (датаны) айтуды, бүгін қай күн екенін сұрауды және мерекелер қашан екенін айтуды үйренесіз.",
    [
      "Какое сегодня число? || Бүгін айдың нешесі?",
      "Двадцатое марта. Скоро Наурыз! || Жиырмасыншы наурыз. Жақында Наурыз мейрамы!",
      "Когда Наурыз? || Наурыз мейрамы қашан?",
      "Двадцать второго марта. А день рождения Тимура — восьмого марта. || Жиырма екінші наурызда. Ал Тимурдың туған күні — сегізінші наурызда.",
      "А когда твой день рождения? || Сенің туған күнің қашан?",
      "Мой день рождения — пятнадцатого сентября. || Менің туған күнім — он бесінші қыркүйекте.",
      "С Наурызом, Дана! || Наурыз құтты болсын, Дана!",
    ],
    [
      "What is the date today? :: Какое сегодня число? || Бүгін айдың нешесі?",
      "It is the fifth of May. :: Пятое мая. || Бесінші мамыр.",
      "My birthday is on the fifteenth of September. :: Мой день рождения пятнадцатого сентября. || Туған күнім — он бесінші қыркүйекте.",
      "When is Nauryz? :: Когда Наурыз? || Наурыз мейрамы қашан?",
      "It is on the twenty-second of March. :: Двадцать второго марта. || Жиырма екінші наурызда.",
    ],
    {
      understand: [
        q("Какое сегодня число? || Бүгін айдың нешесі?", "the 20th of March :: «It is the twentieth of March.»", "the 22nd of March :: Это Наурыз, он скоро. || Бұл — Наурыз мейрамы, ол жақында.", "the 8th of March :: Это день рождения Тимура. || Бұл — Тимурдың туған күні."),
        q("У кого день рождения в сентябре? || Кімнің туған күні қыркүйекте?", "Dana :: «My birthday is on the fifteenth of September.»", "Timur :: У Тимура — в марте. || Тимурдікі — наурызда.", "Sam :: О своём дне рождения Сэм не говорит. || Сэм өз туған күнін айтпайды."),
        q("Какой праздник скоро? || Жақында қандай мереке?", "Nauryz :: «Nauryz is soon!»", "New Year :: Новый год — первого января. || Жаңа жыл — бірінші қаңтарда."),
      ],
      choose: [
        gap("Сегодня 5 мая. || Бүгін 5 мамыр.", "It is the ___ of May.", "fifth :: Пятое — fifth. || Бесінші — fifth.", "five :: five — число 5, а дата — «пятое». || five — 5 саны, ал күн — «бесінші».", "fiveth :: Слово меняется: fifth. || Сөз өзгереді: fifth."),
        gap("Наурыз — 22 марта. || Наурыз — 22 наурызда.", "Nauryz is ___ the twenty-second of March.", "on :: С датой — on. || Датамен — on.", "in :: in — только месяц: in March. || in — тек аймен: in March.", "at :: at — время на часах. || at — сағаттағы уақыт."),
        gap("Спросите число. || Күнді сұраңыз.", "What is the ___ today?", "date :: date — число, дата. || date — айдың нешесі.", "number :: number — номер, цифра. || number — нөмір, сан.", "day :: day — день недели. || day — апта күні."),
        gap("Новый год. || Жаңа жыл.", "It is on the ___ of January.", "first :: Первое — first. || Бірінші — first.", "one :: Дата — порядковое слово: first. || Күн реттік сөзбен айтылады: first.", "last :: last — последний. || last — соңғы."),
      ],
      build: [
        build("Спросите, какое сегодня число. || Бүгін айдың нешесі екенін сұраңыз.", "What|is|the|date|today?", "today стоит в конце. || today соңында тұрады."),
        build("Скажите: третье июня. || Үшінші маусым деңіз.", "It|is|the third|of|June.", "the + число + of + месяц. || the + реттік сан + of + ай.", { extra: ["three"] }),
        build("Скажите о своём дне рождения. || Туған күніңіз туралы айтыңыз.", "My birthday|is|on|the tenth|of May.", W.day, { extra: ["in"] }),
      ],
      fix: [
        fix("What number is today?", ["What is the date today?", "What date is it today?", "What is today's date?"], /\bnumber\b/, "Дата — не number. || Күн — number емес.", "Какое число? — What is the date? || Айдың нешесі? — What is the date?", "vocabulary"),
        fix("It is five of May.", ["It is the fifth of May."], /\bfive of\b/, "Не «пять», а «пятое». || «Бес» емес, «бесінші».", "Дата: the + first, second, third, fifth… || Күн: the + first, second, third, fifth…", "vocabulary"),
        fix("My birthday is in the fifteenth of September.", ["My birthday is on the fifteenth of September.", "My birthday is on the 15th of September."], /\bin the fifteenth\b/, "Это точная дата, а не только месяц. || Бұл — тек ай емес, нақты күн.", W.day, "prepositions"),
      ],
      talk: [
        talk("What is the date today?", "It is the … of …", "It is the third of June.", 5, /\bof\b|\d/, [rule(/\bis (?:the )?(two|three|four|five|six|seven|eight|nine|ten) of\b/, "is the … of", "Дата: the first, the second, the third… || Күн: the first, the second, the third…", "vocabulary")]),
        talk("When is your birthday?", "My birthday is on the … of …", "My birthday is on the tenth of May.", 5, /\bon\b|\bin\b/, [rule(/\bin the (\w+) of (January|February|March|April|May|June|July|August|September|October|November|December)\b/, "on the $1 of $2", W.day, "prepositions"), rule(/\bbirthday (on|in)\b/, "birthday is $1", W.needBe, "to_be")]),
        talk("What holiday do you like? When is it?", "I like … It is on the … of …", "I like Nauryz. It is on the twenty-second of March.", 7, /\bon\b|\bin\b/, [E.noAm, rule(/\bin the (\w+(?:-\w+)?) of (January|February|March|April|May|June|July|August|September|October|November|December)\b/, "on the $1 of $2", W.day, "prepositions")]),
      ],
    },
  ),
];
