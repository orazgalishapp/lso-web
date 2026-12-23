import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { E } from "./rules-el";
import { W } from "./why";

const LAST = "yesterday и last… — без предлога и без the. || yesterday мен last… — предлогсыз, the-сыз.";
const last = [
  rule(/\b(?:in|on|at) (?:the )?(yesterday|last (?:night|week|weekend|year|month|summer|friday|saturday|sunday|monday))\b/, "$1", LAST, "prepositions"),
  rule(/\bbefore (two|three|four|five|\d+) (days|weeks|months|years)\b/, "$1 $2 ago", "Два дня назад — two days ago. || Екі күн бұрын — two days ago.", "vocabulary"),
];
const home = [E.home, rule(/\barrived (?:to|in) (home)\b/, "arrived $1", "arrive home — без предлога. || arrive home — предлогсыз.", "prepositions"), rule(/\barrived to (?!home)/, "arrived at ", "Прибыть куда — arrive at. || Бір жерге жету — arrive at.", "prepositions")];

/** Elementary, topic 6 «Yesterday». */
export const EL_06 = [
  lesson(
    "EL-06-01",
    "Сегодня вы научитесь говорить, где вы были и как это было: I was at home. It was great! || Бүгін қайда болғаныңызды және қалай өткенін айтуды үйренесіз: I was at home. It was great!",
    [
      "Привет, Дана! Где ты была в воскресенье? Я тебе звонил! || Сәлем, Дана! Жексенбіде қайда болдың? Саған қоңырау шалдым!",
      "Я была с Мадиной на концерте Димаша! || Мадинамен Димаштың концертінде болдым!",
      "Понравилось? || Жақсы өтті ме?",
      "Потрясающе! Мы были в концертном зале с семи до одиннадцати. || Керемет болды! Концерт залында жетіден он бірге дейін болдық.",
      "А я был дома. Скучно! || Ал мен үйде болдым. Іш пысты!",
    ],
    [
      "I was at home last night. :: Вчера вечером я был(а) дома. || Кеше кешке үйде болдым.",
      "He was at work yesterday. :: Вчера он был на работе. || Кеше ол жұмыста болды.",
      "We were at a cafe on Saturday. :: В субботу мы были в кафе. || Сенбіде кафеде болдық.",
      "It was great! :: Было здорово! || Тамаша болды!",
      "I was at the cinema last weekend. :: На прошлых выходных я был(а) в кино. || Өткен демалыста кинода болдым.",
    ],
    {
      understand: [
        q("Where was Dana on Sunday?", "at a concert :: «I was at the Dimash concert with Madina!»", "at home :: Дома был Тимур. || Үйде Тимур болды.", "at work :: Она была на концерте. || Ол концертте болды."),
        q("How was the concert?", "amazing :: «It was amazing!»", "boring :: Скучно было Тимуру дома. || Үйде Тимурдың іші пысты.", "short :: Он шёл четыре часа. || Ол төрт сағат жүрді."),
        q("Who was at home?", "Timur :: «And I was at home. It was boring!»", "Madina :: Мадина была на концерте. || Мадина концертте болды."),
      ],
      choose: [
        gap("Вчера вы не выходили из дома. || Кеше үйден шықпадыңыз.", "I ___ at home yesterday.", "was :: I — was. || I сөзімен — was.", "were :: were — you, we, they. || were — you, we, they сөздерімен.", "am :: Вчера — прошедшее: was. || Кеше — өткен шақ: was."),
        gap("Вы с друзьями были в кафе. || Достарыңызбен кафеде болдыңыз.", "We ___ at a cafe.", "were :: we — were. || we сөзімен — were.", "was :: was — I, he, she, it. || was — I, he, she, it сөздерімен.", "are :: Это уже прошло: were. || Бұл өтіп кетті: were."),
        gap("Это было вчера вечером. || Бұл кеше кешке болды.", "He was at work ___.", "last night :: last night — без предлога. || last night — предлогсыз.", "in last night :: Перед last нет предлога. || last алдында предлог жоқ.", "the last night :: Перед last night нет the. || last night алдында the жоқ."),
        gap("Вам понравился фильм. || Фильм сізге ұнады.", "I was at the cinema. ___ great!", "It was :: В английском нужен it. || Ағылшын тілінде it керек.", "Was :: Не хватает it. || it жетіспейді.", "It were :: it — was. || it сөзімен — was."),
      ],
      build: [
        build("Скажите, где были вчера. || Кеше қайда болғаныңызды айтыңыз.", "I|was|at home|last night.", W.was, { extra: ["were"], also: ["last night I was at home"] }),
        build("Скажите о себе и друге. || Өзіңіз бен досыңыз туралы айтыңыз.", "We|were|at|the cinema|on Friday.", W.was, { extra: ["was"], also: ["on Friday we were at the cinema"] }),
        build("Скажите, что было скучно. || Іш пысты деңіз.", "It|was|very|boring.", W.was, { extra: ["were"] }),
      ],
      fix: [
        fix("We was at the concert.", ["We were at the concert."], /\bwe was\b/, "Какое слово идёт с we? || we сөзімен не айтылады?", W.was, "to_be"),
        fix("I was at home in last weekend.", ["I was at home last weekend.", "Last weekend I was at home."], /\bin last\b/, "Одно слово лишнее. || Бір сөз артық.", LAST, "prepositions"),
        fix("I am at work yesterday.", ["I was at work yesterday.", "Yesterday I was at work."], /\bam at work\b/, "Это было вчера. || Бұл кеше болды.", W.was, "tenses"),
      ],
      talk: [
        talk("Where were you yesterday evening?", "I was at …", "I was at home with my family.", 4, /\bi was\b|\bwe were\b/, [E.wasGo, ...last, rule(/\bI am (at|in) (.{2,30}) (yesterday|last \w+)\b/, "I was $1 $2 $3", W.was, "tenses")]),
        talk("Where were you last weekend? How was it?", "I was … It was …", "I was at the cinema with my friends. It was great!", 8, /\bit was\b/, [E.wasGo, ...last, rule(/(^|[.!?] )was (great|good|fun|boring|amazing|interesting|nice)\b/, "$1it was $2", "В английском нужен it. || Ағылшын тілінде it керек.", "to_be")]),
        talk("Where was your family on Saturday?", "My … was at … / We were …", "My mother was at work. My brother was at the gym.", 6, /\b(was|were)\b/, [E.wasGo, ...last, rule(/\bmy (parents|brothers|sisters|children|friends) was\b/, "my $1 were", W.was, "to_be"), E.on]),
      ],
    },
  ),
  lesson(
    "EL-06-02",
    "Сегодня вы научитесь спрашивать, где человек был и как всё прошло: Where were you? How was the film? || Бүгін адамның қайда болғанын және қалай өткенін сұрауды үйренесіз: Where were you? How was the film?",
    [
      "Тимур, ты был на празднике в субботу? Ну конечно, был! || Тимур, сенбіде тойда болдың ба? Әрине болдың!",
      "Да. И ты там тоже был! || Иә. Сен де сонда болдың!",
      "Как тебе моя «Кара жорга»? || Менің «Қара жорғам» қалай болды?",
      "Было… очень смешно! || Өте… күлкілі болды!",
      "А бабушка была довольна? || Әжең риза болды ма?",
      "Да. Праздник получился отличный. || Иә. Той тамаша өтті.",
    ],
    [
      "Where were you last night? :: Где вы были вчера вечером? || Кеше кешке қайда болдыңыз?",
      "Were you at the concert? — Yes, I was. / No, I was not. :: Вы были на концерте? — Да. / Нет. || Концертте болдыңыз ба? — Иә. / Жоқ.",
      "How was the film? :: Как фильм? || Фильм қалай болды?",
      "I was not at work on Monday. :: В понедельник меня не было на работе. || Дүйсенбіде жұмыста болған жоқпын.",
      "Was the food good? — Yes, it was. :: Еда была вкусная? — Да. || Тамақ дәмді болды ма? — Иә.",
    ],
    {
      understand: [
        q("Where were Sam and Timur on Saturday?", "at Grandma's party :: «Yes, I was. And you were there too!»", "at work :: Они были на празднике. || Олар тойда болды.", "at home :: Они были на празднике. || Олар тойда болды."),
        q("How was Sam's dance?", "funny :: «It was… very funny!»", "boring :: Тимур сказал: very funny. || Тимур very funny деді.", "bad and sad :: Было весело. || Көңілді болды."),
        q("Was Grandma happy?", "Yes, she was :: «Yes, she was.»", "No, she was not :: Тимур ответил: Yes, she was. || Тимур Yes, she was деп жауап берді."),
      ],
      choose: [
        gap("Подруга вчера не отвечала. Спросите. || Құрбыңыз кеше жауап бермеді. Сұраңыз.", "Where ___ you yesterday?", "were :: you — were. || you сөзімен — were.", "was :: was — I, he, she, it. || was — I, he, she, it сөздерімен.", "did :: «Быть где-то» — were. || «Бір жерде болу» — were."),
        gap("Were you at home? — Были. || Were you at home? — Болдыңыз.", "Yes, I ___.", "was :: В вопросе you were, в ответе I was. || Сұрақта you were, жауапта I was.", "were :: I — was. || I сөзімен — was.", "did :: Вопрос с Were — ответ с was. || Were сұрағына — was жауабы."),
        gap("Узнайте о концерте. || Концерт туралы біліңіз.", "___ was the concert? — It was great!", "How :: Как? — отлично. || Қалай? — тамаша.", "Where :: Where — где. || Where — қайда.", "Who :: Who — кто. || Who — кім."),
        gap("В понедельник был выходной. || Дүйсенбі демалыс болды.", "I ___ at work on Monday.", "was not :: Отрицание: was not. || Болымсыз түрі: was not.", "did not was :: С was слово did не нужно. || was сөзімен did керек емес.", "not was :: not стоит после was. || not сөзі was-тан кейін тұрады."),
      ],
      build: [
        build("Спросите, где он был. || Оның қайда болғанын сұраңыз.", "Where|was|he|last night?", W.wasAsk, { extra: ["were"] }),
        build("Спросите подругу о вечеринке. || Құрбыңыздан кеш туралы сұраңыз.", "Were|you|at|the party?", W.wasAsk, { extra: ["was"] }),
        build("Скажите, что вчера вас не было дома. || Кеше үйде болмағаныңызды айтыңыз.", "I|was|not|at home|yesterday.", "was + not. || was + not ретімен.", { extra: ["did"], also: ["yesterday I was not at home"] }),
      ],
      fix: [
        fix("Where you were yesterday?", ["Where were you yesterday?"], /\bwhere you were\b/, "Поменяйте местами два слова. || Екі сөздің орнын ауыстырыңыз.", W.wasAsk, "questions"),
        fix("Were you at home? — Yes, I were.", ["Were you at home? — Yes, I was.", "Yes, I was."], /\bi were\b/, "Что идёт с I? || I сөзімен не айтылады?", W.was, "to_be"),
        fix("I didn't was at work.", ["I was not at work."], /\bdid not was\b/, "Здесь did лишнее. || Мұнда did артық.", "Отрицание: was not, were not — без did. || Болымсыз түрі: was not, were not — did-сіз.", "to_be"),
      ],
      talk: [
        talk("Were you at work or at school on Monday?", "Yes, I was. / No, I was not. I was …", "No, I was not. I was at home.", 5, /\bi was\b/, [rule(/\bI (?:did not|didn't) was\b/, "I was not", W.was, "to_be"), rule(/^yes,? I did(?=[.,!]? I was)/, "Yes, I was", "Вопрос с Were — ответ с was. || Were сұрағына — was жауабы.", "questions"), E.wasGo]),
        talk("What was the last film or concert for you? How was it?", "It was …", "The last film was «Avatar». It was very long, but the music was good.", 5, /\bit was\b/, [E.wasGo, rule(/(^|[.!?] )was (great|good|fun|boring|amazing|interesting|nice|very)\b/, "$1it was $2", "В английском нужен it. || Ағылшын тілінде it керек.", "to_be")]),
        talk("Now ask me about last weekend. Two questions!", "Where were you …? How was …?", "Where were you on Saturday? How was your weekend?", 7, /\b(were you|how was)\b/, [rule(/\bwhere you were\b/, "where were you", W.wasAsk, "questions"), rule(/\bwas you\b/, "were you", W.was, "to_be"), rule(/\bhow (?:were|did) (your|the) (weekend|day|film|concert|evening)\b/, "how was $1 $2", W.was, "to_be"), ...last]),
      ],
    },
  ),
  lesson(
    "EL-06-03",
    "Сегодня вы научитесь говорить, что могли и чего не могли в прошлом: When I was ten, I could swim. I could not sleep. || Бүгін бұрын не істей алғаныңызды, не істей алмағаныңызды айтуды үйренесіз: When I was ten, I could swim. I could not sleep.",
    [
      "Концерт был потрясающий, но потом мы не могли найти такси! || Концерт керемет болды, бірақ кейін такси таба алмадық!",
      "Поэтому мы пошли домой пешком. Я не могла уснуть: так болели ноги! || Сондықтан үйге жаяу қайттық. Ұйықтай алмадым: аяғым қатты ауырды!",
      "А я не могла найти телефон. Он был у меня в сумке! || Ал мен телефонымды таба алмадым. Ол сөмкемде екен!",
      "В десять лет я могла ходить весь день. А сейчас — нет! || Он жасымда күні бойы жүре алатынмын. Қазір олай емес!",
    ],
    [
      "When I was five, I could swim. :: В пять лет я умел(а) плавать. || Бес жасымда жүзе алатынмын.",
      "I could not find a taxi. :: Я не мог(ла) найти такси. || Такси таба алмадым.",
      "She could speak Kazakh very well. :: Она очень хорошо говорила по-казахски. || Ол қазақша өте жақсы сөйлей алатын.",
      "Could you swim when you were a child? — Yes, I could. :: Вы умели плавать в детстве? — Да. || Бала кезіңізде жүзе алатын ба едіңіз? — Иә.",
      "It was too loud, so I could not sleep. :: Было слишком шумно, поэтому я не мог(ла) уснуть. || Тым шулы болды, сондықтан ұйықтай алмадым.",
    ],
    {
      understand: [
        q("Why did they walk home?", "They could not find a taxi :: «after it we could not find a taxi!»", "They like walking at night :: Они просто не нашли такси. || Олар жай ғана такси таба алмады.", "It was a nice evening :: Причина — такси. || Себебі — такси."),
        q("Where was Madina's phone?", "in her bag :: «It was in my bag!»", "in the taxi :: Такси не было. || Такси болған жоқ.", "at home :: Телефон был в сумке. || Телефон сөмкеде болды."),
        q("What could Dana do at ten?", "walk all day :: «When I was ten, I could walk all day.»", "sing very well :: Она говорит о ходьбе. || Ол жүру туралы айтады."),
      ],
      choose: [
        gap("В шесть лет вы уже читали. || Алты жасыңызда оқи алатынсыз.", "When I was six, I ___ read.", "could :: Умел в прошлом — could. || Бұрын істей алу — could.", "can :: can — сейчас. || can — қазір.", "was can :: В прошлом can → could. || Өткен шақта can → could."),
        gap("Ключи потерялись. || Кілт жоғалып кетті.", "I could not ___ my keys.", "find :: После could глагол не меняется. || could сөзінен кейін етістік өзгермейді.", "found :: После could — find. || could сөзінен кейін — find.", "to find :: После could нет to. || could сөзінен кейін to жоқ."),
        gap("Музыка гремела — вы не спали. || Музыка қатты ойнады — ұйықтамадыңыз.", "It was loud, ___ I could not sleep.", "so :: so — поэтому. || so — сондықтан.", "because :: because — потому что: причина. || because — себебі.", "but :: but — но. || but — бірақ."),
        gap("Детство. || Балалық шақ.", "I could run fast when I was ___.", "a child :: Ребёнок: a child. || Бала: a child.", "child :: Не хватает a. || a жетіспейді.", "children :: Вы один: a child. || Сіз біреусіз: a child."),
      ],
      build: [
        build("Скажите, что не могли уснуть. || Ұйықтай алмағаныңызды айтыңыз.", "I|could|not|sleep|last night.", W.could, { extra: ["to"], also: ["last night I could not sleep"] }),
        build("Расскажите о детстве. || Балалық шағыңыз туралы айтыңыз.", "When I|was|seven,|I|could|swim.", W.could, { extra: ["can"], also: ["I could swim when I was seven"] }),
        build("Спросите о детстве друга. || Досыңыздың балалық шағы туралы сұраңыз.", "Could|you|read|when you were|five?", "Could + человек + глагол. || Could + адам + етістік.", { extra: ["did"] }),
      ],
      fix: [
        fix("When I was five, I can swim.", ["When I was five, I could swim.", "I could swim when I was five."], /\bi can\b/, "Это было в прошлом. || Бұл бұрын болды.", "can → could в прошлом. || can → өткен шақта could.", "modals"),
        fix("I could not to find my bag.", ["I could not find my bag."], /\bnot to\b/, "Одно слово лишнее. || Бір сөз артық.", W.could, "modals"),
        fix("Did you could swim?", ["Could you swim?"], /\bdid you could\b/, "Вопрос начинается с Could. || Сұрақ Could сөзінен басталады.", "Could you…? — без did. || Could you…? — did-сіз.", "questions"),
      ],
      talk: [
        talk("What could you do when you were a child?", "When I was …, I could …", "When I was six, I could read and swim.", 7, /\bcould\b/, [E.could, rule(/\bwhen I was (\w+),? I can\b/, "when I was $1, I could", "can → could в прошлом. || can → өткен шақта could.", "modals"), rule(/\bwhen I was child\b/, "when I was a child", W.a, "articles"), rule(/\bwhen I was in (four|five|six|seven|eight|nine|ten|eleven|twelve|\d{1,2})(?: years)?\b/, "when I was $1", "В пять лет — when I was five, без in. || Бес жасымда — when I was five, in-сіз.", "prepositions")]),
        talk("What could you not do then?", "I could not …", "I could not cook or speak English.", 5, /\bcould not\b/, [E.could, rule(/\bI (?:did not|didn't) could\b/, "I could not", "Отрицание: could not, без did. || Болымсыз түрі: could not, did-сіз.", "modals")]),
        talk("Think about a bad day. What could you not find or do, and why?", "It was …, so I could not …", "It was late, so I could not find a taxi.", 7, /\bcould not\b/, [E.could, rule(/\bcould not (found|went|slept|saw|came|bought|did|had)\b/, "could not …", W.could, "modals"), rule(/\bcouldn't (found|went|slept|saw|came|bought|did|had)\b/, "could not …", W.could, "modals")]),
      ],
    },
  ),
  lesson(
    "EL-06-04",
    "Сегодня вы научитесь рассказывать, что делали вчера: I watched a film. We cooked dinner. || Бүгін кеше не істегеніңізді айтуды үйренесіз: I watched a film. We cooked dinner.",
    [
      "А ты, Тимур? Что вчера вечером? || Ал сен ше, Тимур? Кеше кешке не болды?",
      "Я остался дома. Играл в шахматы онлайн и смотрел бокс. || Үйде қалдым. Онлайн шахмат ойнап, бокс көрдім.",
      "А Сэм? || Ал Сэм ше?",
      "Сэм приготовил пасту. Опять! Позвонил мне в десять и рассказывал о празднике. || Сэм паста пісірді. Тағы да! Маған онда қоңырау шалып, той туралы айтты.",
      "Ха! Он очень хорошо танцевал! || Ха! Ол өте жақсы биледі!",
      "Очень плохо! Но все смеялись и хлопали. || Өте нашар! Бірақ бәрі күліп, қол шапалақтады.",
    ],
    [
      "Yesterday I watched a film. :: Вчера я посмотрел(а) фильм. || Кеше фильм көрдім.",
      "We cooked dinner last night. :: Вчера вечером мы готовили ужин. || Кеше кешке тамақ пісірдік.",
      "She visited her parents. :: Она навестила родителей. || Ол ата-анасына барды.",
      "I stayed at home and listened to music. :: Я остался (осталась) дома и слушал(а) музыку. || Үйде қалып, музыка тыңдадым.",
      "Two days ago I called my mother. :: Два дня назад я позвонил(а) маме. || Екі күн бұрын анама қоңырау шалдым.",
    ],
    {
      understand: [
        q("What did Timur do last night?", "He stayed at home :: «I stayed at home. I played chess online.»", "He cooked pasta :: Пасту готовил Сэм. || Паста пісірген — Сэм.", "He walked in the park :: Он был дома. || Ол үйде болды."),
        q("When did Sam call?", "at ten :: «He called me at ten.»", "at two :: Он позвонил в десять. || Ол онда қоңырау шалды.", "in the morning :: Это было вечером. || Бұл кешке болды."),
        q("What did people do when Sam danced?", "They laughed and clapped :: «But everybody laughed and clapped.»", "They walked home :: Все смеялись и хлопали. || Бәрі күліп, қол шапалақтады."),
      ],
      choose: [
        gap("Вчера вечером. || Кеше кешке.", "I ___ TV and played chess.", "watched :: Вчера: watch + -ed. || Кеше: watch + -ed.", "watch :: Это уже было: нужно -ed. || Бұл болып кетті: -ed керек.", "was watched :: was здесь лишнее. || was мұнда артық."),
        gap("Ваша сестра в субботу. || Сенбіде әпкеңіз.", "She ___ for her exam.", "studied :: study → studied. || study → studied болып өзгереді.", "studyed :: y меняется на i: studied. || y әрпі i-ге өзгереді: studied.", "studies :: Это было в субботу: studied. || Бұл сенбіде болды: studied."),
        gap("Это было во вторник, сегодня четверг. || Бұл сейсенбіде болды, бүгін бейсенбі.", "I called him two days ___.", "ago :: Два дня назад — two days ago. || Екі күн бұрын — two days ago.", "before :: Назад от сегодня — ago. || Бүгіннен бұрын — ago.", "last :: last — «прошлый»: last week. || last — «өткен»: last week."),
        gap("Вечер с музыкой. || Музыкалы кеш.", "We ___ to music.", "listened :: listen → listened. || listen → listened болып өзгереді.", "listen :: Нужно прошедшее. || Өткен шақ керек.", "were listened :: were здесь лишнее. || were мұнда артық."),
      ],
      build: [
        build("Скажите о вчерашнем ужине. || Кешегі кешкі ас туралы айтыңыз.", "Yesterday|we|cooked|dinner|together.", W.edPast, { extra: ["were"], also: ["we cooked dinner together yesterday"] }),
        build("Скажите о звонке. || Қоңырау туралы айтыңыз.", "I|called|my mother|two days|ago.", "ago — в самом конце. || ago ең соңында тұрады.", { extra: ["before"], also: ["two days ago I called my mother"] }),
        build("Скажите о двух делах. || Екі іс туралы айтыңыз.", "I|stayed|at home|and|listened|to music.", W.edPast, { extra: ["was"] }),
      ],
      fix: [
        fix("Yesterday I watch a film.", ["Yesterday I watched a film.", "I watched a film yesterday."], /\bi watch\b/, "Это было вчера. || Бұл кеше болды.", W.edPast, "past_simple"),
        fix("I was visited my parents.", ["I visited my parents."], /\bwas visited\b/, "Одно слово лишнее. || Бір сөз артық.", "Глагол с -ed идёт без was. || -ed жалғанған етістік was-сыз.", "past_simple"),
        fix("I called him before two days.", ["I called him two days ago.", "Two days ago I called him."], /\bbefore\b/, "«Назад» — другое слово, и стоит оно в конце. || «Бұрын» — басқа сөз, ол соңында тұрады.", "Два дня назад — two days ago. || Екі күн бұрын — two days ago.", "vocabulary"),
      ],
      talk: [
        talk("What did you do last night?", "I watched / cooked / stayed …", "I stayed at home and watched a film.", 6, /\b\w+ed\b|\b(went|had|was|read|saw|did|made)\b/, [E.wasGo, E.past, ...last]),
        talk("Who did you call or visit last week?", "I called / visited …", "I visited my grandmother on Sunday. We talked and cooked together.", 5, /\b\w+ed\b|\b(went|had|was|saw)\b/, [E.wasGo, E.past, ...last, E.on, rule(/\bcalled to\b/, "called", "Позвонить кому — call, без to. || Біреуге қоңырау шалу — call, to-сыз.", "prepositions")]),
        talk("What did you do two or three days ago?", "… days ago I …ed", "Two days ago I played tennis with my friend.", 6, /\bago\b/, [E.wasGo, E.past, ...last]),
      ],
    },
  ),
  lesson(
    "EL-06-05",
    "Сегодня вы научитесь рассказывать по порядку: First, … Then … After that, … Finally, … || Бүгін оқиғаны ретімен айтуды үйренесіз: First, … Then … After that, … Finally, … деп.",
    [
      "Сначала мы ждали звонка мамы Мадины. Потом пошли пешком к концертному залу. || Алдымен Мадинаның анасының қоңырауын күттік. Содан кейін концерт залына жаяу бардық.",
      "После этого мы три часа слушали Димаша! || Одан кейін үш сағат бойы Димашты тыңдадық!",
      "Потом мы не могли найти такси и пошли домой пешком. || Содан кейін такси таба алмай, үйге жаяу қайттық.",
      "Наконец, в полночь мы добрались до общежития. || Ақырында түн ортасында жатақханаға жеттік.",
      "Это был чудесный вечер! || Тамаша кеш болды!",
    ],
    [
      "First, we walked in the park. :: Сначала мы погуляли в парке. || Алдымен саябақта серуендедік.",
      "Then we danced. :: Потом мы танцевали. || Содан кейін биледік.",
      "After that, we talked in a cafe. :: После этого мы разговаривали в кафе. || Одан кейін кафеде әңгімелестік.",
      "Finally, we arrived home at midnight. :: Наконец, мы вернулись домой в полночь. || Ақырында түн ортасында үйге жеттік.",
      "It was a great evening! :: Это был отличный вечер! || Тамаша кеш болды!",
    ],
    {
      understand: [
        q("What did they do first?", "They waited for a call :: «First, we waited for Madina's mother's call.»", "They listened to Dimash :: Это было после дороги. || Бұл жолдан кейін болды.", "They walked home :: Домой шли в конце. || Үйге соңында қайтты."),
        q("How long was the concert?", "three hours :: «we listened to Dimash for three hours!»", "one hour :: for three hours — три часа. || for three hours — үш сағат бойы.", "all night :: В полночь они были дома. || Түн ортасында олар үйде болды."),
        q("When did they arrive at the dormitory?", "at midnight :: «we arrived at the dormitory at midnight»", "at eleven :: midnight — полночь. || midnight — түн ортасы.", "in the morning :: midnight — полночь. || midnight — түн ортасы."),
      ],
      choose: [
        gap("Начните рассказ. || Әңгімені бастаңыз.", "___, we walked in the park. Then we had coffee.", "First :: First — сначала, по порядку. || First — алдымен, рет бойынша.", "Finally :: Finally — в конце. || Finally — соңында.", "Ago :: ago — «назад»: two days ago. || ago — «бұрын»: two days ago."),
        gap("Продолжите: «после этого». || Жалғастырыңыз: «одан кейін».", "___, we watched a film.", "After that :: after that — после этого. || after that — одан кейін.", "After :: Не хватает that. || that жетіспейді.", "Before :: before — до этого. || before — бұған дейін."),
        gap("Конец вечера. || Кештің соңы.", "Finally, we arrived ___.", "home :: arrive home — без предлога. || arrive home — предлогсыз.", "to home :: Перед home нет to. || home алдында to жоқ.", "in home :: Перед home нет предлога. || home алдында предлог жоқ."),
        gap("Подведите итог. || Қорытынды жасаңыз.", "It was ___ great evening!", "a :: Один вечер: a. || Бір кеш: a.", "an :: great начинается с согласного: a. || great дауыссыздан басталады: a.", "— :: Не хватает a. || a жетіспейді."),
      ],
      build: [
        build("Начните рассказ с кафе. || Әңгімені кафеден бастаңыз.", "First,|we|talked|in|a cafe.", "First — в самом начале. || First ең басында тұрады.", { extra: ["were"], also: ["first we talked in a cafe"] }),
        build("Скажите, что было после этого. || Одан кейін не болғанын айтыңыз.", "After that,|we|walked|to|the park.", W.edPast, { extra: ["walk"] }),
        build("Закончите рассказ. || Әңгімені аяқтаңыз.", "Finally,|we|arrived|home|at ten.", "arrived home — без to. || arrived home — to-сыз.", { extra: ["to"] }),
      ],
      fix: [
        fix("First, we walk in the park. Then we danced.", ["First, we walked in the park. Then we danced."], /\bwe walk\b/, "Весь рассказ — о прошлом. || Бүкіл әңгіме — өткен туралы.", W.edPast, "past_simple"),
        fix("We arrived to home at midnight.", ["We arrived home at midnight.", "At midnight we arrived home."], /\bto home\b/, "Одно слово лишнее. || Бір сөз артық.", "arrive home — без предлога. || arrive home — предлогсыз.", "prepositions"),
        fix("After we talked in a cafe. It was great evening!", ["After that, we talked in a cafe. It was a great evening!"], /\bafter we\b|\bwas great\b/, "Не хватает that и a. || that және a жетіспейді.", "after that — после этого; a great evening. || after that — одан кейін; a great evening деп айтамыз.", "word_order"),
      ],
      talk: [
        talk("Tell me about yesterday. What did you do first?", "First, I …ed", "First, I cooked breakfast for my family.", 5, /\bfirst\b/, [E.wasGo, E.past, rule(/\bat first,? I (cooked|walked|had|got up|went|watched|cleaned|made)\b/, "First, I $1", "По порядку — First, а не At first. || Рет бойынша — At first емес, First.", "vocabulary")]),
        talk("What did you do then, and after that?", "Then I …ed. After that, I …ed", "Then I worked. After that, I walked home.", 7, /\bthen\b|\bafter that\b/, [E.wasGo, E.past, ...home, rule(/(^|[.!?] )after,? I (\w+ed|went|had)\b(?![^.!?]*,)/, "$1after that, I $2", "После этого — after that. || Одан кейін — after that.", "vocabulary")]),
        talk("How did the day finish? How was it?", "Finally, I … It was a … day", "Finally, I watched a film. It was a good day!", 8, /\bfinally\b|\bit was\b/, [E.wasGo, E.past, ...home, rule(/\bit was (good|great|nice|long|bad|busy|interesting) (day|evening|night)\b/, "it was a $1 $2", W.a, "articles")]),
      ],
    },
  ),
  lesson(
    "EL-06-06",
    "Сегодня вы научитесь говорить по телефону: попросить человека, оставить сообщение и пообещать передать. || Бүгін телефонмен сөйлесуді үйренесіз: адамды шақыру, хабар қалдыру және жеткіземін деп уәде беру.",
    [
      "Алло, можно поговорить с Тимуром? || Алло, Тимурмен сөйлесуге бола ма?",
      "Извини, Дана, его нет. Телефон у него выключен — опять! || Кешір, Дана, ол жоқ. Телефоны өшірулі — тағы да!",
      "Можно оставить сообщение? || Хабар қалдыруға бола ма?",
      "Конечно. Я ему передам. || Әрине. Мен оған айтамын.",
      "Передай, пожалуйста, что я звонила. Концерт был потрясающий, и я записала видео для мамы. || Қоңырау шалғанымды айтшы. Концерт керемет болды, анама бейне түсіріп алдым.",
      "Хорошо! Скажу ему сегодня вечером. || Жарайды! Бүгін кешке айтамын.",
      "Спасибо! Пока! || Рахмет! Сау бол!",
    ],
    [
      "Can I speak to Timur, please? :: Можно поговорить с Тимуром? || Тимурмен сөйлесуге бола ма?",
      "Sorry, he is not here. :: Извините, его нет. || Кешіріңіз, ол жоқ.",
      "Can I leave a message? :: Можно оставить сообщение? || Хабар қалдыруға бола ма?",
      "I will tell him. :: Я ему передам. || Мен оған айтамын.",
      "Please tell him I called. :: Передайте, пожалуйста, что я звонил(а). || Қоңырау шалғанымды айтыңызшы.",
    ],
    {
      understand: [
        q("Who does Dana want to speak to?", "Timur :: «can I speak to Timur, please?»", "Sam :: Сэм просто взял трубку. || Сэм жай ғана тұтқаны көтерді.", "Mum :: Для мамы — видео. || Анасына — бейне."),
        q("Why can't Timur speak?", "He is not there and his phone is off :: «he is not here. His phone is off — again!»", "He is sleeping :: Его нет рядом. || Ол қасында жоқ.", "He is at the concert :: На концерте была Дана. || Концертте Дана болды."),
        q("When will Sam tell him?", "tonight :: «I will tell him tonight.»", "tomorrow :: Сэм сказал: tonight. || Сэм tonight деді.", "on Sunday :: Сэм сказал: tonight. || Сэм tonight деді."),
      ],
      choose: [
        gap("Вы звоните в офис. || Кеңсеге қоңырау шалып тұрсыз.", "___ speak to Aliya, please?", "Can I :: Вежливая просьба: Can I. || Сыпайы өтініш: Can I.", "I want :: Звучит грубо. || Дөрекі естіледі.", "Give me :: Так по телефону не говорят. || Телефонмен бұлай айтпайды."),
        gap("Человека нет на месте. || Адам орнында жоқ.", "Can I leave ___ message?", "a :: Одно сообщение: a. || Бір хабар: a.", "an :: message начинается с согласного. || message дауыссыздан басталады.", "— :: Не хватает a. || a жетіспейді."),
        gap("Пообещайте передать. || Жеткіземін деп уәде беріңіз.", "OK! I ___ her.", "will tell :: Обещание сейчас: will + глагол. || Қазір берген уәде: will + етістік.", "tell :: Не хватает will. || will жетіспейді.", "will to tell :: После will нет to. || will сөзінен кейін to жоқ."),
        gap("Попросите передать, что вы звонили. || Қоңырау шалғаныңызды жеткізуін сұраңыз.", "Please tell ___ I called.", "him :: После tell — him. || tell сөзінен кейін — him.", "he :: После глагола — him. || Етістіктен кейін — him.", "to him :: tell — без to. || tell — to-сыз."),
      ],
      build: [
        build("Попросите к телефону Алию. || Әлияны телефонға шақырыңыз.", "Can|I|speak|to Aliya,|please?", "Can I + глагол. || Can I + етістік.", { extra: ["give"] }),
        build("Скажите, что передадите ей. || Оған айтатыныңызды білдіріңіз.", "I|will|tell|her|tonight.", W.will, { extra: ["to"], also: ["tonight I will tell her"] }),
        build("Попросите разрешения оставить сообщение. || Хабар қалдыруға рұқсат сұраңыз.", "Can|I|leave|a|message?", "leave a message — оставить сообщение. || leave a message — хабар қалдыру.", { extra: ["give"] }),
      ],
      fix: [
        fix("I will to tell him.", ["I will tell him.", "I'll tell him."], /\bwill to\b/, "Одно слово лишнее. || Бір сөз артық.", W.will, "modals"),
        fix("Can I leave message?", ["Can I leave a message?"], /\bleave message\b/, "Не хватает маленького слова. || Кішкентай сөз жетіспейді.", W.a, "articles"),
        fix("Give me Timur!", ["Can I speak to Timur, please?", "Can I speak to Timur?", "Could I speak to Timur, please?", "Can I speak with Timur, please?"], /\bgive me\b/, "Начните с Can I… || Can I… деп бастаңыз.", "По телефону: Can I speak to…, please? || Телефонмен: Can I speak to…, please?", "vocabulary", "Скажите вежливо. || Сыпайы айтыңыз."),
      ],
      talk: [
        talk("Hello, this is the office. How can I help you?", "Hello, can I speak to …, please?", "Hello, can I speak to Aliya, please?", 6, /\bspeak (to|with)\b/, [rule(/^(hello,? |hi,? )?give me\b/, "$1can I speak to", "Вежливо: Can I speak to… || Сыпайы: Can I speak to… деңіз.", "vocabulary"), rule(/\bcan I to speak\b/, "can I speak", W.can, "modals")]),
        talk("Sorry, she is not here.", "Can I leave a message? Please tell her …", "Can I leave a message? Please tell her I called.", 7, /\bmessage\b|\btell her\b/, [rule(/\bleave message\b/, "leave a message", W.a, "articles"), rule(/\btell (?:to )?she\b/, "tell her", W.him, "pronouns"), rule(/\btell to (her|him)\b/, "tell $1", "tell — без to. || tell — to-сыз.", "prepositions"), rule(/\btell her I call\b(?!ed)/, "tell her I called", W.past, "past_simple")]),
        talk("Now I call you. Hello, can I speak to your brother or sister, please?", "Sorry, he / she is not here. I will tell …", "Sorry, he is not here. I will tell him you called.", 7, /\bi will\b|\bnot here\b/, [E.will, rule(/\btell he\b/, "tell him", W.him, "pronouns"), rule(/\btell she\b/, "tell her", W.him, "pronouns"), rule(/\b(he|she) not here\b/, "$1 is not here", W.needBe, "to_be")]),
      ],
    },
  ),
];
