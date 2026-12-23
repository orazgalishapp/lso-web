import { build, fix, gap, lesson, q, rule, talk } from "./make-l1";
import { W } from "./why";

const BORROW = "borrow — я беру; lend — мне дают. || borrow — мен аламын; lend — маған береді.";
const AFFORD = "can't afford + вещь или to + глагол. || can't afford + зат немесе to + етістік.";
const SPEND = "spend money on. || spend money сөзінен кейін on.";
const ITON = "it и them стоят в середине: try it on. || it мен them ортасында тұрады: try it on.";
const FIT = "fit — о размере, suit — о том, идёт ли вам. || fit — өлшем туралы, suit — жараса ма, соны айтады.";
const PAY = "by card, но in cash. || by card, бірақ in cash.";
const HAD = "Это случилось раньше другого события в прошлом: had + третья форма. || Бұл өткендегі басқа оқиғадан бұрын болған: had + үшінші форма.";
const VING = "enjoy, avoid, mind + -ing. || enjoy, avoid, mind сөздерінен кейін -ing.";
const VTO = "decide, try, afford + to + глагол. || decide, try, afford + to + етістік.";
const WERE = "Совет: If I were you, I'd… || Кеңес: If I were you, I'd…";

/** Pre-Intermediate, topic 7 «Money and Shopping». */
export const PI_07 = [
  lesson(
    "PI-07-01",
    "Сегодня вы научитесь говорить о деньгах: занять, одолжить, накопить — и не путать borrow и lend. || Бүгін ақша туралы айтуды үйренесіз: қарызға алу, беру, жинау — borrow мен lend сөздерін шатастырмайсыз.",
    [
      "Тимур, можно занять пять тысяч тенге? Забыла карту дома. || Тимур, бес мың теңге қарызға алсам бола ма? Картамды үйде қалдырыппын.",
      "Конечно. А ты одолжишь мне зарядку? Телефон сел. || Әрине. Ал сен маған зарядтағышыңды бере тұрасың ба? Телефонымның заряды бітті.",
      "Договорились! Кстати, в этом месяце я слишком много потратила на одежду. || Келістік! Айтпақшы, осы айда киімге тым көп ақша жұмсадым.",
      "И я, на кофе! Коплю на ноутбук, но пока не могу его себе позволить. || Мен де, кофеге! Ноутбукке ақша жинап жүрмін, бірақ әзірге қалтам көтермейді.",
      "А сколько стоил твой старый? || Ескісі қанша тұрды?",
      "Слишком много! Верну тебе в пятницу… ой, подожди, это же ты у меня занимаешь! || Тым көп! Жұмада қайтарамын… ой, тоқта, қарызға алып тұрған сен ғой!",
    ],
    [
      "Can I borrow five thousand tenge? :: Можно занять пять тысяч тенге? || Бес мың теңге қарызға алсам бола ма?",
      "Could you lend me some money until Friday? :: Не могли бы вы одолжить мне денег до пятницы? || Маған жұмаға дейін қарыз бере тұрасыз ба?",
      "I can't afford a new phone. :: Я не могу позволить себе новый телефон. || Жаңа телефон алуға қалтам көтермейді.",
      "I'm saving up for a laptop. :: Я коплю на ноутбук. || Ноутбукке ақша жинап жүрмін.",
      "I spent too much on clothes. :: Я слишком много потратил(а) на одежду. || Киімге тым көп ақша жұмсадым.",
      "How much did it cost? :: Сколько это стоило? || Ол қанша тұрды?",
    ],
    {
      understand: [
        q("Why does Madina need money?", "Her card is at home :: «I left my card at home.»", "She wants a laptop :: На ноутбук копит Тимур. || Ноутбукке Тимур жинап жүр.", "She lost her job :: Она забыла карту. || Ол картасын ұмытып кетті."),
        q("What did Timur spend too much on?", "Coffee :: «Me too — on coffee!»", "Clothes :: На одежду потратила Мадина. || Киімге Мадина жұмсады.", "A charger :: Зарядку он просит у Мадины. || Зарядтағышты Мадинадан сұрайды."),
        q("What is funny at the end?", "Timur says he will pay back, but Madina is the borrower :: «Oh wait, you're borrowing from me!»", "Timur has no money :: Он даёт деньги Мадине. || Ол Мадинаға ақша береді.", "Madina forgot her phone :: Она забыла карту. || Ол картасын ұмытты."),
      ],
      choose: [
        gap("Вы просите ручку на минуту. || Бір минутқа қалам сұрайсыз.", "Can I ___ your pen?", `borrow :: ${BORROW}`, `lend :: ${BORROW}`, "borrow me :: borrow без me. || borrow me-сіз."),
        gap("Попросите друга помочь деньгами. || Досыңыздан қарызға ақша сұраңыз.", "Could you ___ me two thousand tenge?", `lend :: ${BORROW}`, `borrow :: ${BORROW}`, "lend to :: lend me, без to. || lend me, to-сыз."),
        gap("Для вас это слишком дорого. || Бұл сізге тым қымбат.", "I can't afford ___.", `a new car :: ${AFFORD}`, `for a new car :: ${AFFORD}`, "on a new car :: afford — без предлога. || afford — предлогсыз."),
        gap("Куда ушли деньги? || Ақша қайда кетті?", "I spent a lot ___ taxis.", `on :: ${SPEND}`, `for :: ${SPEND}`, `to :: ${SPEND}`),
      ],
      build: [
        build("Вежливо попросите зонт. || Қолшатырды сыпайы сұраңыз.", "Could|you|lend|me|your|umbrella?", BORROW, { extra: ["borrow"] }),
        build("Расскажите о мечте купить велосипед. || Велосипед алу арманы туралы айтыңыз.", "I'm|saving|up|for|a new|bike.", "save up for — копить на. || save up for — бір нәрсеге ақша жинау."),
        build("Спросите о цене куртки подруги. || Құрбыңыздың күртесінің бағасын сұраңыз.", "How|much|did|your jacket|cost?", W.did),
      ],
      fix: [
        fix("Can you borrow me some money?", ["Can you lend me some money?", "Can I borrow some money?"], /\bborrow me\b/, "Друг даёт, а не берёт. || Досыңыз алмайды, береді.", BORROW, "vocabulary"),
        fix("I spent too much for clothes.", ["I spent too much on clothes."], /\bfor clothes\b/, "Измените предлог. || Предлогты өзгертіңіз.", SPEND, "prepositions"),
        fix("How much did it costed?", ["How much did it cost?"], /\bcosted\b/, "Прошедшее время уже есть в did. || Өткен шақ did сөзінде тұр.", W.did, "questions"),
      ],
      talk: [
        talk("What do you spend too much money on?", "I spend too much on …", "I spend too much on coffee and taxis every month.", 6, /\bspen[dt]\b/, [rule(/\b(spend|spent) (.{0,25}?)(?:for|to) (clothes|coffee|food|taxis|taxi|books|games|presents|gifts)\b/, "$1 $2on $3", SPEND, "prepositions")]),
        talk("What are you saving up for? What can't you afford now?", "I'm saving up for … I can't afford …", "I'm saving up for a car. I can't afford a new one, so I want an old one.", 8, /\b(saving|save|afford)\b/, [rule(/\bafford (?:for|on) /, "afford ", AFFORD, "prepositions")]),
        talk("You left your wallet at home and you're in a café with a friend. What do you say?", "Can I borrow …? / Could you lend me …?", "I left my wallet at home. Could you lend me three thousand tenge until tomorrow?", 7, /\b(borrow|lend)\b/, [rule(/\bborrow me\b/, "lend me", BORROW, "vocabulary"), rule(/\b(?:can|could|may) I lend (?!you|him|her|them)/i, "can I borrow ", BORROW, "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-07-02",
    "Сегодня вы научитесь примерять, платить и возвращать покупки: Can I try it on? It doesn't fit. || Бүгін киіп көруді, төлеуді және тауарды қайтаруды үйренесіз: Can I try it on? It doesn't fit.",
    [
      "Извините, можно примерить эту куртку? || Кешіріңіз, мына күртені киіп көрсем бола ма?",
      "Конечно, примерочная вон там. || Әрине, киіп көретін бөлме анау жерде.",
      "Хм, не по размеру. Есть размер поменьше? || Хм, өлшемі келмейді. Кішірек өлшемі бар ма?",
      "Да, пожалуйста. И сегодня на неё скидка. || Иә, міне. Бүгін оған жеңілдік бар.",
      "Отлично! Можно оплатить по QR-коду? || Жақсы! QR-кодпен төлесем бола ма?",
      "Здравствуйте, я хочу вернуть эти туфли. Они малы. Вот чек. || Сәлеметсіз бе, мына аяқкиімді қайтарғым келеді. Ол кішкентай. Міне, чегі.",
    ],
    [
      "Can I try it on? :: Можно примерить? || Киіп көрсем бола ма?",
      "Have you got it in a smaller size? :: Есть размер поменьше? || Кішірек өлшемі бар ма?",
      "It doesn't fit. :: Не подходит по размеру. || Өлшемі келмейді.",
      "Can I pay by card? :: Можно оплатить картой? || Картамен төлесем бола ма?",
      "I'd like to return these shoes. :: Я хочу вернуть эти туфли. || Мына аяқкиімді қайтарғым келеді.",
      "Here's the receipt. :: Вот чек. || Міне, чегі.",
    ],
    {
      understand: [
        q("What's wrong with the first jacket?", "It's too big :: «Have you got it in a smaller size?»", "It's too expensive :: Сегодня даже скидка. || Бүгін тіпті жеңілдік бар.", "It's dirty :: Дело в размере. || Мәселе өлшемде."),
        q("How does Madina pay?", "By QR code :: «Can I pay by QR code?»", "In cash :: Она платит по QR. || Ол QR-мен төлейді.", "She doesn't pay :: Она платит по QR. || Ол QR-мен төлейді."),
        q("Why does she return the shoes?", "They're too small :: «They're too small.»", "They're too big :: Туфли малы. || Аяқкиім кішкентай.", "They're broken :: Туфли малы. || Аяқкиім кішкентай."),
      ],
      choose: [
        gap("Вам нравится эта рубашка. || Сізге мына жейде ұнайды.", "Can I try ___?", `it on :: ${ITON}`, `on it :: ${ITON}`, "on :: Не хватает it: что примерить? || it жетіспейді: нені киіп көру керек?"),
        gap("Джинсы велики. || Джинсы үлкен.", "These jeans don't ___.", `fit :: ${FIT}`, "fits :: После don't без -s. || don't сөзінен кейін -s-сіз.", "size :: Глагол здесь fit. || Мұндағы етістік — fit."),
        gap("У вас с собой наличные. || Қолма-қол ақшаңыз бар.", "I'll pay ___.", `in cash :: ${PAY}`, `by cash :: ${PAY}`, "with the cash :: Говорят in cash. || in cash деп айтады."),
        gap("Документ о покупке. || Сатып алғаныңыздың құжаты.", "Keep the ___!", "receipt :: receipt — чек, буква p не читается. || receipt — чек, p әрпі оқылмайды.", "check :: В кафе США check — счёт. Чек из магазина — receipt. || АҚШ кафесінде check — есеп. Дүкен чегі — receipt.", "recipe :: recipe — рецепт блюда. || recipe — тағам рецепті."),
      ],
      build: [
        build("Спросите о размере побольше. || Үлкенірек өлшемін сұраңыз.", "Have|you|got|it|in|a bigger|size?", "in a bigger size — в размере побольше. || in a bigger size — үлкенірек өлшемде.", { extra: ["on"] }),
        build("Верните свитер. || Жемпірді қайтарыңыз.", "I'd|like|to|return|this|sweater.", "I'd like to — вежливо. || I'd like to — сыпайы."),
        build("Спросите о туфлях: можно примерить? || Аяқкиімді киіп көруге бола ма, соны сұраңыз.", "They're nice!|Can|I|try|them|on?", ITON),
      ],
      fix: [
        fix("Can I try on it?", ["Can I try it on?"], /\bon it\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", ITON, "word_order"),
        fix("Can I pay by cash?", ["Can I pay in cash?"], /\bby cash\b/, "Измените предлог. || Предлогты өзгертіңіз.", PAY, "prepositions"),
        fix("These shoes doesn't fit.", ["These shoes don't fit."], /\bdoes not\b/, "Туфель две: they. || Аяқкиім екеу: they.", "they + don't. || they сөзімен don't.", "negation"),
      ],
      talk: [
        talk("You're in a clothes shop and you like a jacket. What do you say?", "Can I try … on?", "Excuse me, can I try this jacket on? Have you got it in black?", 8, /\btry\b/, [rule(/\btry on (it|them)\b/, "try $1 on", ITON, "word_order")]),
        talk("The jacket is too small. What do you say?", "It doesn't fit. Have you got it in …?", "It doesn't fit. Have you got it in a bigger size?", 8, /\bfit\b|\bsize\b|\btoo small\b/, [rule(/\bit (not fit|don't fit|isn't fit)\b/i, "it doesn't fit", "it + doesn't. || it сөзімен doesn't.", "negation")]),
        talk("Have you ever returned something to a shop? What was wrong?", "I returned … because …", "I returned some shoes last month because they were too small.", 8, /\breturn\w*\b|\bnever\b/, [rule(/\breturned back\b/, "returned", "return — уже «вернуть», back лишнее. || return — «қайтару» дегеннің өзі, back артық.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "PI-07-03",
    "Сегодня вы научитесь рассказывать, что случилось раньше: I'd left my wallet at home. || Бүгін бұрынырақ не болғанын айтуды үйренесіз: I'd left my wallet at home.",
    [
      "Ну и день! Я хотел купить Мадине подарок на день рождения. || Күн де болды! Мадинаның туған күніне сыйлық алғым келді.",
      "Что случилось? || Не болды?",
      "Когда я пришёл в магазин, он уже закрылся. Поэтому я пошёл на базар. || Дүкенге барсам, жабылып қалыпты. Сондықтан базарға бардым.",
      "На базаре я понял, что забыл кошелёк дома! || Базарда әмиянымды үйде қалдырғанымды түсіндім!",
      "Ты уже успел что-то оплатить? || Бірдеңеге төлеп қойып па едің?",
      "Нет. А когда я вернулся с картой, базар тоже закрылся. || Жоқ. Картамен қайтып келгенімше, базар да жабылып қалыпты.",
      "Покупай онлайн, друг! || Онлайн сатып ал, досым!",
    ],
    [
      "When I got to the shop, it had closed. :: Когда я пришёл (пришла) в магазин, он уже закрылся. || Дүкенге барсам, жабылып қалыпты.",
      "I realised I had left my wallet at home. :: Я понял(а), что забыл(а) кошелёк дома. || Әмиянымды үйде қалдырғанымды түсіндім.",
      "I hadn't checked the price. :: Я не проверил(а) цену заранее. || Бағасын алдын ала тексермеппін.",
      "By the time we arrived, everyone had gone. :: Когда мы приехали, все уже ушли. || Біз келгенше, бәрі кетіп қалыпты.",
      "Had you paid before you left? :: Вы заплатили до того, как ушли? || Кетпес бұрын төлеп пе едіңіз?",
    ],
    {
      understand: [
        q("What happened first?", "The shop closed :: «When I got to the shop, it had closed.»", "Timur came to the shop :: Магазин закрылся раньше, чем он пришёл. || Дүкен ол келгенге дейін жабылды.", "Timur bought a present :: Он ничего не купил. || Ол ештеңе сатып алмады."),
        q("What did Timur understand at the market?", "His wallet was at home :: «I realised I had left my wallet at home!»", "The market was closed :: Базар закрылся позже. || Базар кейін жабылды.", "He had no phone :: Он забыл кошелёк. || Ол әмиянын ұмытты."),
        q("Has he got a present now?", "No :: «By the time I came back with my card, the market had closed too.»", "Yes, from the market :: Базар тоже закрылся. || Базар да жабылды.", "Yes, he bought it online :: Это только совет Эрика. || Бұл — Эриктің кеңесі ғана."),
      ],
      choose: [
        gap("Сначала ушёл поезд, потом пришли вы. || Алдымен пойыз кетті, содан кейін сіз келдіңіз.", "When I got to the station, the train ___.", `had left :: ${HAD}`, "has left :: Рассказ в прошлом: had. || Әңгіме өткен шақта: had.", "had leave :: Нужна третья форма: left. || Үшінші форма керек: left."),
        gap("Телефон остался дома ещё утром. || Телефон таңертең-ақ үйде қалған.", "I realised I ___ my phone at home.", `had left :: ${HAD}`, "had leaved :: leave → left. || leave сөзінің үшінші формасы — left.", "have left :: Рассказ в прошлом: had. || Әңгіме өткен шақта: had."),
        gap("К вашему приходу всё съели. || Сіз келгенше бәрін жеп қойды.", "By the time I came, they ___ all the cake.", "had eaten :: had + третья форма. || had + үшінші форма.", "had ate :: eat → ate → eaten. || eat сөзінің үшінші формасы — eaten.", "have eaten :: Рассказ в прошлом: had. || Әңгіме өткен шақта: had."),
        gap("Вы не прочитали правила заранее. || Ережені алдын ала оқымадыңыз.", "I was surprised because I ___ the rules.", "hadn't read :: hadn't + третья форма. || hadn't + үшінші форма.", "haven't read :: Рассказ в прошлом: hadn't. || Әңгіме өткен шақта: hadn't.", "hadn't to read :: После hadn't третья форма, без to. || hadn't сөзінен кейін үшінші форма, to-сыз."),
      ],
      build: [
        build("Вы пришли в кино слишком поздно. || Киноға тым кеш келдіңіз.", "When|we|arrived,|the film|had|already|started.", HAD, { also: ["The film had already started When we arrived"] }),
        build("На кассе вы кое-что поняли. || Кассада бірдеңені түсіндіңіз.", "I|realised|I|had|forgotten|my|card.", HAD, { extra: ["forgot"] }),
        build("Спросите друга о билетах. || Досыңыздан билет туралы сұраңыз.", "Had|you|bought|the tickets|before|you|went?", "Had + ты + третья форма? || Had + сен + үшінші форма?", { also: ["Before you went had you bought the tickets"] }),
      ],
      fix: [
        fix("When I got home, I realised I have lost my keys.", ["When I got home, I realised I had lost my keys.", "When I got home, I realised I'd lost my keys."], /\bhave lost\b/, "Рассказ в прошлом. Что вместо have? || Әңгіме өткен шақта. have орнына не керек?", HAD, "tenses"),
        fix("I hadn't check the price.", ["I hadn't checked the price.", "I had not checked the price."], /\bcheck\b/, "Нужна третья форма. || Үшінші форма керек.", "hadn't + третья форма. || hadn't + үшінші форма.", "verb_form"),
        fix("By the time we arrived, everyone had went.", ["By the time we arrived, everyone had gone.", "By the time we arrived, everyone had left."], /\bwent\b/, "Нужна третья форма: go, went, … || Үшінші форма керек: go, went, …", "go → went → gone. || go сөзінің үшінші формасы — gone.", "verb_form"),
      ],
      talk: [
        talk("Did you ever forget something important? When did you realise it?", "I realised I had left …", "At the airport I realised I had left my passport at home.", 8, /\bhad \w+/, [
          rule(/\brealised (?:that )?I (?:have|'ve) (\w+)/, "realised I had $1", HAD, "tenses"),
          rule(/\bhad (forgot|leave|leaved|lose|went|took|ate)\b/, "had … (3)", W.third, "verb_form"),
        ]),
        talk("When did you arrive too late? What had happened before you came?", "When I got to …, … had already …", "When I got to the station, the bus had already left.", 8, /\bhad \w+/, [rule(/\bhad (already )?(went|ate|began|leave|go|close|start)\b/, "had … (3)", W.third, "verb_form")]),
        talk("What did you do then?", "So I …", "So I called my friend and we went by taxi.", 6),
      ],
    },
  ),
  lesson(
    "PI-07-04",
    "Сегодня вы разберётесь: I enjoy shopping, но I decided to save. || Бүгін анықтап аласыз: I enjoy shopping, бірақ I decided to save.",
    [
      "Обожаю покупать онлайн, это так просто! || Онлайн сатып алғанды жақсы көремін, өте оңай!",
      "В этом и проблема. Я решил копить деньги, поэтому стараюсь не открывать приложения магазинов. || Мәселе де осында. Мен ақша жинауға шешім қабылдадым, сондықтан дүкен қосымшаларын ашпауға тырысамын.",
      "Правда? Я тоже стараюсь меньше тратить… но там распродажа! || Шынымен бе? Мен де азырақ жұмсауға тырысып жүрмін… бірақ онда жеңілдік бар!",
      "Я не могу позволить себе покупать новую одежду каждый месяц. || Ай сайын жаңа киім алуға қалтам көтермейді.",
      "Подождёшь минутку? Хочу посмотреть только одну куртку… || Бір минут күте тұрасың ба? Бір ғана күртені қарағым келеді…",
      "Мадина! || Мадина-ай!",
    ],
    [
      "I enjoy shopping online. :: Мне нравится покупать онлайн. || Маған онлайн сатып алу ұнайды.",
      "I decided to save money. :: Я решил(а) копить деньги. || Ақша жинауға шешім қабылдадым.",
      "I'm trying to spend less. :: Я стараюсь меньше тратить. || Азырақ жұмсауға тырысып жүрмін.",
      "I avoid buying things I don't need. :: Я стараюсь не покупать лишнего. || Керексіз зат алмауға тырысамын.",
      "I can't afford to go out every weekend. :: Я не могу позволить себе развлекаться каждые выходные. || Әр демалыста қыдыруға қалтам көтермейді.",
      "Do you mind waiting for a minute? :: Вы не против подождать минуту? || Бір минут күте тұрсаңыз бола ма?",
    ],
    {
      understand: [
        q("What did Timur decide to do?", "Save money :: «I decided to save money.»", "Buy a jacket :: Куртку смотрит Мадина. || Күртені Мадина қарап отыр.", "Open a shop :: Он решил копить. || Ол ақша жинауға шешім қабылдады."),
        q("Why doesn't he open shopping apps?", "He doesn't want to spend money :: «So I avoid opening shopping apps.»", "His phone is old :: Он копит деньги. || Ол ақша жинап жүр.", "He doesn't like clothes :: Он не может позволить себе покупать часто. || Жиі сатып алуға қалтасы көтермейді."),
        q("What does Madina do at the end?", "She looks at one more jacket :: «I just want to check one jacket…»", "She closes the app :: Наоборот, смотрит куртку. || Керісінше, күртені қарайды.", "She gives Timur money :: Она смотрит куртку. || Ол күртені қарайды."),
      ],
      choose: [
        gap("Вам нравится готовить. || Сізге тамақ пісіру ұнайды.", "I enjoy ___ for my friends.", `cooking :: ${VING}`, `to cook :: ${VING}`, `cook :: ${VING}`),
        gap("Вы приняли решение. || Шешім қабылдадыңыз.", "I decided ___ a new job.", `to find :: ${VTO}`, `finding :: ${VTO}`, `find :: ${VTO}`),
        gap("Вежливая просьба. || Сыпайы өтініш.", "Do you mind ___ the window?", `opening :: ${VING}`, `to open :: ${VING}`, `open :: ${VING}`),
        gap("На это нет денег. || Бұған ақша жоқ.", "I can't afford ___ in a hotel.", `to stay :: ${VTO}`, `staying :: ${VTO}`, `stay :: ${VTO}`),
      ],
      build: [
        build("Скажите, чего вы избегаете. || Неден қашатыныңызды айтыңыз.", "I|avoid|eating|late|in the evening.", VING, { extra: ["eat"] }),
        build("Вы стараетесь пить меньше кофе. || Кофені азырақ ішуге тырысып жүрсіз.", "I'm|trying|to|drink|less|coffee.", VTO),
        build("Попросите коллегу помочь. || Әріптесіңізден көмек сұраңыз.", "Do|you|mind|helping|me|with this|box?", VING),
      ],
      fix: [
        fix("I enjoy to shop online.", ["I enjoy shopping online."], /\bto shop\b/, "После enjoy другая форма. || enjoy сөзінен кейін басқа форма.", VING, "verb_form"),
        fix("I decided saving money.", ["I decided to save money."], /\bsaving\b/, "После decide другая форма. || decide сөзінен кейін басқа форма.", VTO, "verb_form"),
        fix("Do you mind to wait?", ["Do you mind waiting?"], /\bto wait\b/, "После mind другая форма. || mind сөзінен кейін басқа форма.", VING, "verb_form"),
      ],
      talk: [
        talk("What do you enjoy doing in your free time?", "I enjoy …ing …", "I enjoy cooking and playing board games with my family.", 6, /\benjoy\b/, [rule(/\benjoy to (\w+)/, "enjoy {$1:ing}", VING, "verb_form")]),
        talk("How do you try to save money?", "I avoid …ing … / I'm trying to …", "I avoid eating in cafés and I'm trying to spend less on taxis.", 9, /\b(avoid|try|trying|decided)\b/, [
          rule(/\bavoid to (\w+)/, "avoid {$1:ing}", VING, "verb_form"),
          rule(/\bdecided (saving|buying|going|doing|making|taking|cooking)\b/, "decided to …", VTO, "verb_form"),
        ]),
        talk("Your hands are full. Ask a stranger for help.", "Do you mind …ing …?", "Excuse me, do you mind opening the door for me, please?", 7, /\bmind\b/, [rule(/\bmind to (\w+)/, "mind {$1:ing}", VING, "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-07-05",
    "Сегодня вы научитесь мечтать и советовать: If I had a million tenge, I'd… If I were you, I'd… || Бүгін армандауды және кеңес беруді үйренесіз: If I had a million tenge, I'd… If I were you, I'd…",
    [
      "Представь: был бы у тебя миллион тенге, что бы ты сделала? || Елестет: миллион теңгең болса, не істер едің?",
      "Будь у меня миллион, я бы сначала помогла родителям. А ты? || Миллион теңгем болса, алдымен ата-анама көмектесер едім. Ал сен ше?",
      "Купил бы лошадей для туров! А что бы ты сделала, если бы нашла на улице кошелёк? || Турларыма ат сатып алар едім! Ал көшеден әмиян тауып алсаң, не істер едің?",
      "Отнесла бы в полицию, конечно. || Әрине, полицияға апарар едім.",
      "Хочу этот новый телефон, но он очень дорогой. || Мына жаңа телефонды алғым келеді, бірақ өте қымбат.",
      "На твоём месте я бы купил подержанный. Я бы столько не платил. || Сенің орныңда болсам, қолданылғанын алар едім. Мен мұнша төлемес едім.",
    ],
    [
      "If I had more money, I'd travel more. :: Будь у меня больше денег, я бы больше путешествовал(а). || Ақшам көбірек болса, көбірек саяхаттар едім.",
      "What would you do if you found a wallet in the street? :: Что бы вы сделали, если бы нашли на улице кошелёк? || Көшеден әмиян тауып алсаңыз, не істер едіңіз?",
      "I'd take it to the police. :: Я бы отнёс (отнесла) его в полицию. || Полицияға апарар едім.",
      "If I were you, I'd buy it second-hand. :: На вашем месте я бы купил(а) подержанный. || Сіздің орныңызда болсам, қолданылғанын алар едім.",
      "I wouldn't buy it if I were you. :: На вашем месте я бы это не покупал(а). || Сіздің орныңызда болсам, оны алмас едім.",
    ],
    {
      understand: [
        q("What would Madina do first with a million tenge?", "Help her parents :: «I'd help my parents first.»", "Buy horses :: Лошадей купил бы Эрик. || Ат сатып алатын Эрик.", "Buy a phone :: Телефон хочет Тимур. || Телефонды Тимур қалайды."),
        q("Have they got a million tenge?", "No, they are imagining :: «Imagine: if you had a million tenge…»", "Yes, Madina has :: Это мечты. || Бұл — қиял.", "Yes, Erik has :: Это мечты. || Бұл — қиял."),
        q("What is Erik's advice about the phone?", "Buy an old one :: «If I were you, I'd buy it second-hand.»", "Buy it today :: Он советует подержанный. || Ол қолданылғанын алуға кеңес береді.", "Find it in the street :: Это был другой вопрос. || Бұл басқа сұрақ еді."),
      ],
      choose: [
        gap("Мечта: машины у вас нет. || Арман: көлігіңіз жоқ.", "If I ___ a car, I'd drive to the sea.", `had :: ${W.ifWould}`, "have :: Это мечта, а не план: had. || Бұл жоспар емес, арман: had.", `would have :: ${W.ifWould}`),
        gap("Результат мечты. || Арманның нәтижесі.", "If I had more time, I ___ Chinese.", "'d learn :: Во второй части would. || Екінші бөлігінде would.", "'ll learn :: Это мечта: would. || Бұл арман: would.", "learned :: Во второй части нужно would. || Екінші бөлігінде would керек."),
        gap("Дайте совет. || Кеңес беріңіз.", "If I ___ you, I'd talk to her.", `were :: ${WERE}`, `am :: ${WERE}`, `would be :: ${WERE}`),
        gap("Спросите о необычной ситуации. || Ерекше жағдай туралы сұраңыз.", "What would you do if you ___ a bear?", `saw :: ${W.ifWould}`, `would see :: ${W.ifWould}`, "seen :: Нужно прошедшее: saw. || Өткен шақ керек: saw."),
      ],
      build: [
        build("Помечтайте о большом доме. || Үлкен үй туралы армандаңыз.", "If|I|had|a big house,|I'd|get|a dog.", W.ifWould, { also: ["I'd get a dog If I had a big house"], extra: ["have"] }),
        build("Посоветуйте другу поспать. || Досыңызға ұйықтауға кеңес беріңіз.", "If|I|were|you,|I'd|go|to bed.", WERE, { also: ["I'd go to bed If I were you"] }),
        build("Спросите друга о невидимости. || Досыңыздан көрінбейтін болса не істейтінін сұраңыз.", "What|would|you|do|if|you|were|invisible?", W.ifWould, { also: ["If you were invisible what would you do"] }),
      ],
      fix: [
        fix("If I would have more money, I'd travel more.", ["If I had more money, I'd travel more.", "If I had more money, I would travel more."], /\bif i would\b/, "После if нет would. || if сөзінен кейін would жоқ.", W.ifWould, "conditionals"),
        fix("If I were you, I buy it second-hand.", ["If I were you, I'd buy it second-hand.", "If I were you, I would buy it second-hand."], /\byou i buy\b/, "Во второй части не хватает would. || Екінші бөлігінде would жетіспейді.", WERE, "conditionals"),
        fix("What you would do if you found a wallet?", ["What would you do if you found a wallet?"], /\bwhat you would\b/, "Поменяйте два слова местами. || Екі сөздің орнын ауыстырыңыз.", W.ask, "word_order"),
      ],
      talk: [
        talk("What would you do if you had ten million tenge?", "If I had …, I'd …", "If I had ten million tenge, I'd help my parents and travel to Japan.", 9, /\bif\b|\bwould\b|\bi had\b/, [
          rule(/\bif I would (have|be|win|find|get)\b/i, "if I …", W.ifWould, "conditionals"),
          rule(/\bif I have (?:ten|a|one) million\b/i, "if I had …", "Это мечта, а не план: had. || Бұл жоспар емес, арман: had.", "conditionals"),
        ]),
        talk("I want to buy a very expensive jacket, but I have no money. What do you say?", "If I were you, I'd …", "If I were you, I'd wait for a sale or buy it second-hand.", 9, /\bif i were you\b|\bif i was you\b|\bwould\b/, [rule(/\bif I (?:am|will be|would be) you\b/i, "if I were you", WERE, "conditionals")]),
        talk("What would you do if you found a wallet with a lot of money in the street?", "I'd …", "I'd look for a name in it and take it to the police.", 8, undefined, [rule(/\bI(?:'d| would) to (\w+)/, "I'd $1", "После would глагол без to. || would сөзінен кейін етістік to-сыз.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "PI-07-06",
    "Сегодня вы сравните две фотографии, как на экзамене, и объясните свой выбор. || Бүгін емтихандағыдай екі суретті салыстырып, таңдауыңызды түсіндіресіз.",
    [
      "Посмотри на эти два фото для моего экзамена по английскому. На первом люди торгуются на базаре, а на втором ходят по магазинам в торговом центре. || Ағылшыннан емтиханыма арналған мына екі суретке қара. Бірінші суретте адамдар базарда саудаласып тұр, ал екіншісінде сауда орталығында жүр.",
      "Что бы ты выбрала? || Қайсысын таңдар едің?",
      "Я бы выбрала базар, потому что там дешевле. И мне нравится торговаться! || Базарды таңдар едім, себебі онда арзанырақ. Саудаласқанды да ұнатамын!",
      "Будь у меня больше времени, я бы тоже ходил на базар. Но обычно я покупаю онлайн. || Уақытым көбірек болса, мен де базарға барар едім. Бірақ әдетте онлайн сатып аламын.",
      "Помнишь свою куртку? Дома ты понял, что она не подходит по размеру! || Күртең есіңде ме? Үйге келгенде өлшемі келмейтінін түсіндің!",
      "И чек я потерял… Ладно, базар победил. || Чегін де жоғалтып алдым… Жарайды, базар жеңді.",
    ],
    [
      "In the first photo people are bargaining at a bazaar, but in the second they're shopping in a mall. :: На первом фото люди торгуются на базаре, а на втором ходят по магазинам в торговом центре. || Бірінші суретте адамдар базарда саудаласып тұр, ал екіншісінде сауда орталығында жүр.",
      "I'd choose the bazaar because it's cheaper. :: Я бы выбрал(а) базар, потому что там дешевле. || Базарды таңдар едім, себебі онда арзанырақ.",
      "I enjoy bargaining. :: Мне нравится торговаться. || Маған саудаласу ұнайды.",
      "If I had more time, I'd go to the bazaar. :: Будь у меня больше времени, я бы ходил(а) на базар. || Уақытым көбірек болса, базарға барар едім.",
      "When I got home, I realised it didn't fit. :: Дома я понял(а), что размер не подходит. || Үйге келгенде өлшемі келмейтінін түсіндім.",
    ],
    {
      understand: [
        q("Where are the people in the second photo?", "In a mall :: «…but in the second they're shopping in a mall.»", "At a bazaar :: Базар — на первом фото. || Базар — бірінші суретте.", "At an airport :: На втором фото торговый центр. || Екінші суретте сауда орталығы."),
        q("Why doesn't Timur go to the bazaar?", "He has no time :: «If I had more time, I'd go to the bazaar too.»", "It's expensive :: Наоборот: «it's cheaper». || Керісінше: «it's cheaper».", "He doesn't like people :: Дело во времени. || Мәселе уақытта."),
        q("Why couldn't Timur return his jacket?", "He had lost the receipt :: «And I'd lost the receipt…»", "It was a good jacket :: Она не подошла по размеру. || Өлшемі келмеді.", "The shop had closed :: Он потерял чек. || Ол чегін жоғалтып алды."),
      ],
      choose: [
        gap("Опишите первое фото. || Бірінші суретті сипаттаңыз.", "In the first photo a woman ___ fruit.", `is buying :: ${W.now}`, "buys :: На фото действие идёт сейчас. || Суретте іс қазір жүріп жатыр.", `buying :: ${W.needBe}`),
        gap("Сравните фото. || Суреттерді салыстырыңыз.", "In the first photo it's sunny, ___ in the second it's raining.", "but :: but показывает разницу. || but айырманы көрсетеді.", "because :: because — причина. || because — себебі.", "so :: so — результат. || so — нәтижесі."),
        gap("Объясните выбор. || Таңдауыңызды түсіндіріңіз.", "I'd choose the bazaar because it's ___.", "cheaper :: cheap → cheaper. || cheap сөзінің салыстырмалы түрі — cheaper.", `more cheaper :: ${W.noMore}`, "more cheap :: Короткое слово: cheaper. || Қысқа сөз: cheaper."),
        gap("Вам это нравится. || Бұл сізге ұнайды.", "I enjoy ___ with sellers.", `talking :: ${VING}`, `to talk :: ${VING}`, `talk :: ${VING}`),
      ],
      build: [
        build("Опишите второе фото. || Екінші суретті сипаттаңыз.", "In|the second|photo|people|are|waiting|for a bus.", "in the photo; на фото — is / are + -ing. || in the photo; суретте — is / are + -ing.", { extra: ["on"], also: ["People are waiting for a bus in the second photo"] }),
        build("Выберите поезд, а не самолёт. || Ұшақ емес, пойызды таңдаңыз.", "I'd|choose|the train|because|it's|more|comfortable.", "I'd choose … because … || Таңдау және себебі: I'd choose … because …"),
        build("Дома вы заметили проблему. || Үйде мәселені байқадыңыз.", "When|I|got|home,|I|realised|it|was broken.", "Сначала вернулись, потом поняли. || Алдымен үйге келдіңіз, содан кейін түсіндіңіз.", { also: ["I realised it was broken When I got home"] }),
      ],
      fix: [
        fix("On the first photo people buy fruit.", ["In the first photo people are buying fruit.", "In the first photo, people are buying fruit."], /\bon the\b|\bpeople buy\b/, "Две ошибки: первое слово и глагол. || Екі қате: бірінші сөз және етістік.", "in the photo; на фото — is / are + -ing. || in the photo; суретте — is / are + -ing.", "present_continuous"),
        fix("I'd choose the mall because it's more warmer.", ["I'd choose the mall because it's warmer.", "I would choose the mall because it's warmer."], /\bmore warmer\b/, "Одно слово лишнее. || Бір сөз артық.", W.noMore, "comparison"),
        fix("If I had more time, I go to the bazaar.", ["If I had more time, I'd go to the bazaar.", "If I had more time, I would go to the bazaar."], /\btime i go\b/, "Во второй части не хватает would. || Екінші бөлігінде would жетіспейді.", "If I had…, I'd… || Реті: If I had…, I'd…", "conditionals"),
      ],
      talk: [
        talk("Photo 1: a family at a bazaar. Photo 2: a man shopping on his phone at home. Compare them.", "In the first photo …, but in the second …", "In the first photo a family is buying fruit, but in the second a man is shopping online.", 12, /\b(first|second)\b/, [
          rule(/\bon the (first|second) (photo|picture)\b/i, "in the $1 $2", "in the photo. || photo сөзімен in.", "prepositions"),
        ]),
        talk("The bazaar or the phone: which one would you choose? Why?", "I'd choose … because …", "I'd choose the bazaar because the fruit is fresh and I enjoy talking to people.", 8, /\bbecause\b|\bwould choose\b|\bhad choose\b/, [rule(/\bmore (cheaper|easier|faster|better|nicer|quicker|warmer)\b/, "$1", W.noMore, "comparison")]),
        talk("What would you buy if you had more time and money?", "If I had more …, I'd …", "If I had more time and money, I'd buy a small house near a lake.", 10, /\bif\b|\bwould\b/, [rule(/\bif I would (have|be|get)\b/i, "if I …", W.ifWould, "conditionals")]),
      ],
    },
  ),
];
