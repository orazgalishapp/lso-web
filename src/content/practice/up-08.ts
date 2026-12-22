import { build, fix, gap, lesson, q, noWill, rule, talk } from "./make";

/** Upper-Intermediate, topic 8 «Good Deeds». */
export const UP_08 = [
  lesson(
    "UP-08-01",
    "Today you'll learn to talk about volunteering and small steps that make a difference.",
    [
      "I volunteer at an animal shelter once a month. :: volunteer = work without pay to help",
      "We raised awareness of recycling. :: helped people learn and think about it",
      "It's a small step, but it makes a difference. :: it changes something for the better",
      "Our neighbourhood needs more trees. :: the area where you live",
      "I'd like to get involved in a clean-up day. :: get involved in = take part in",
      "We set up a book swap in our building. :: set up = start, organise; swap = exchange",
    ],
    {
      understand: [
        q("What did Madina organise at the hospital?", "A place to exchange books :: “We set up a book swap in the hospital waiting room!”", "A tree-planting day :: That's what Zarina wants.", "An animal shelter :: Erik's office helps at one."),
        q("What did Aliya's podcast do?", "It made people think about recycling :: “Aliya's podcast raised awareness of recycling.”", "It collected money for trees :: It was about recycling.", "It found new volunteers for the shelter :: Erik's office volunteers there."),
        q("What does Zarina want to do in the end?", "Organise something in the yard :: “Let's organise something in our yard!”", "Move to another area :: She wants to improve hers.", "Leave it to others :: She wants to act."),
      ],
      choose: [
        gap("Your help changed something.", "Every small action ___ a difference.", "makes :: make a difference.", "does :: The verb is make.", "gives :: The verb is make."),
        gap("Your friend wants to take part.", "She'd like to get involved ___ the project.", "in :: get involved in something.", "on :: The preposition is in.", "to :: The preposition is in."),
        gap("You started a chess club at school.", "We ___ a chess club last year.", "set up :: = started, organised.", "set off :: = began a journey.", "put up :: You put up a tent or a poster."),
        gap("Now more people know about the problem.", "The film raised ___ of clean water.", "awareness :: raise awareness of something.", "attention :: You draw attention to something.", "knowledge :: The phrase is raise awareness."),
      ],
      build: [
        build("Tell a new friend about your Saturdays.", "I|volunteer|at|a|children's|library|on Saturdays.", "volunteer at + place.", { also: ["On Saturdays I volunteer at a children's library"] }),
        build("Praise a small idea. One word is extra!", "It's|a small|step,|but|it|makes|a difference.", "make a difference.", { extra: ["does"] }),
        build("Say what your street needs.", "Our street|needs|better|lights|and|more|benches.", "needs + things.", { also: ["Our street needs more benches and better lights"] }),
      ],
      fix: [
        fix("Even small help does a difference.", ["Even small help makes a difference.", "Even a little help makes a difference."], /\bdoes a difference\b/, "Change the verb.", "make a difference.", "vocabulary"),
        fix("I'm volunteer in an animal shelter.", ["I'm a volunteer at an animal shelter.", "I volunteer at an animal shelter.", "I am a volunteer at an animal shelter.", "I'm a volunteer in an animal shelter."], /\bi am volunteer\b/, "Use the verb, or add an article.", "I volunteer at… / I'm a volunteer at…", "articles"),
        fix("I want to get involved to the project.", ["I want to get involved in the project."], /\binvolved to\b/, "Change the preposition.", "get involved in something.", "prepositions"),
      ],
      talk: [
        talk("What does your neighbourhood need most?", "Our neighbourhood needs…, because…", "Our neighbourhood needs a playground, because the children play between the parked cars.", 10, /\bneeds?\b/, "Start with: Our neighbourhood needs…"),
        talk("Have you ever volunteered or helped strangers? If not, what would you like to get involved in?", "I volunteer(ed) at… / I'd like to get involved in…", "I've never volunteered, but I'd like to get involved in teaching older people to use their phones.", 12, /\bvolunteer|\binvolved\b|\bhelp(ed|ing)?\b/, "Use one: I volunteered at… / I'd like to get involved in…", [
          rule(/\bI'm volunteer\b/, "I'm a volunteer", "I'm a volunteer.", "articles"),
          rule(/\binvolved (?:to|on) (the|a|an|some)\b/, "involved in $1", "get involved in something.", "prepositions"),
        ]),
        talk("What small thing could you set up in your building or at work?", "We could set up… It would make a difference, because…", "We could set up a book shelf near the lift. It would make a difference, because people would start talking.", 14, /\bset up\b|\bdifference\b/, "Use both: We could set up… It would make a difference…", [
          rule(/\bdo a (big |huge |real )?difference\b/, "make a $1difference", "make a difference.", "vocabulary"),
          rule(/\bdoes a (big |huge |real )?difference\b/, "makes a $1difference", "make a difference.", "vocabulary"),
        ]),
      ],
    },
  ),
  lesson(
    "UP-08-02",
    "Today you'll learn to give conditions without repeating if: unless, provided that, as long as, otherwise.",
    [
      "Unless we sort the rubbish, it all goes to landfill. :: unless = if we don't; landfill = a place where rubbish is buried",
      "Provided that enough people come, we'll clean the whole park. :: only if",
      "As long as it doesn't rain, we'll meet at the gate. :: only if",
      "Bring gloves, otherwise you'll hurt your hands. :: otherwise = if you don't",
      "Supposing nobody turns up, what would we do? :: imagine that; turn up = come",
      "If we hadn't asked the neighbours, we wouldn't have got so many volunteers. :: we asked, so they came",
    ],
    {
      understand: [
        q("When will they clean the whole park?", "If enough people come :: “Provided that enough people come, we'll clean the whole park.”", "In any case :: There is a condition.", "If it rains :: It mustn't rain!"),
        q("What happens to rubbish that isn't sorted?", "It goes to landfill :: “Unless we sort the rubbish, it all goes to landfill.”", "It's recycled :: Only sorted rubbish can be recycled.", "The neighbours take it :: No."),
        q("Why were there many volunteers last time?", "They asked the neighbours :: “If we hadn't asked the neighbours, we wouldn't have got so many volunteers.”", "They paid them :: They only asked.", "It was a holiday :: Nobody says that."),
      ],
      choose: [
        gap("If you don't hurry, you'll be late.", "You'll be late ___ you hurry.", "unless :: = if you don't.", "if :: This changes the meaning!", "provided :: This changes the meaning!"),
        gap("You can take my car. One condition: drive carefully.", "You can take my car ___ you drive carefully.", "as long as :: = only if.", "unless :: This means if you don't drive carefully!", "otherwise :: otherwise joins two sentences."),
        gap("Take a jacket. If you don't, you'll be cold.", "Take a jacket, ___ you'll be cold.", "otherwise :: = if you don't.", "unless :: unless you take a jacket…", "as long as :: = only if."),
        gap("Imagine this problem.", "___ the bus doesn't come. What would we do?", "Supposing :: = imagine that.", "Provided :: = only if.", "Otherwise :: = if not."),
      ],
      build: [
        build("Warn about the plants: no water, no life.", "The plants|will|die|unless|you|water|them.", "unless + positive verb.", { also: ["Unless you water them the plants will die"] }),
        build("Allow your son to go out. One word is extra!", "You|can|go|as long as|you|call|me.", "as long as + present.", { extra: ["will"], also: ["As long as you call me you can go"] }),
        build("Tell a colleague to save the file.", "Save|the file,|otherwise|you'll|lose|everything.", "…, otherwise you'll…"),
      ],
      fix: [
        fix("Unless we don't sort the rubbish, it goes to landfill.", ["Unless we sort the rubbish, it goes to landfill.", "If we don't sort the rubbish, it goes to landfill."], /\bunless we do not\b/, "unless is already negative.", "unless = if … not.", "negation"),
        fix("As long as it won't rain, we'll meet at the gate.", ["As long as it doesn't rain, we'll meet at the gate.", "As long as it doesn't rain, we will meet at the gate."], /\bit will not\b/, "It works like if.", "as long as + present.", "tenses"),
        fix("If we hadn't ask them, they wouldn't have come.", ["If we hadn't asked them, they wouldn't have come."], /\bnot ask\b/, "Use the third form after hadn't.", "If we hadn't asked…", "verb_form"),
      ],
      talk: [
        talk("You're lending your flat to a friend for a week. Give your conditions.", "You can stay as long as… / provided that…", "You can stay as long as you water my plants and don't smoke inside.", 10, /\bas long as\b|\bprovided\b|\bunless\b/, "Give a condition: You can stay as long as you…", [
          ...noWill("as long as|provided that|unless", "After as long as, provided that, unless: present, no will."),
        ]),
        talk("What will happen to your city unless people change something?", "Unless we…, …", "Unless we use our cars less, the air will get even worse every winter.", 10, /\bunless\b/, "Start with: Unless we…, …", [rule(/\bunless (we|you|they|people|I) (?:don't|do not) (?!want|like|mind|need)(\w+)/i, "unless $1 $2", "unless is already negative.", "negation")]),
        talk("Supposing you got a free day tomorrow and enough money. What would you do?", "Supposing…, I'd…", "Supposing I had a free day, I'd plant trees with my friends and then cook lunch for everyone.", 11, /\b(had|would) (not )?\w+/, "Imagine it: Supposing I had…, I'd…"),
      ],
    },
  ),
  lesson(
    "UP-08-03",
    "Today you'll learn small words that make your speech sound natural: basically, mind you, having said that.",
    [
      "Basically, the idea is simple. :: the main thing, in short",
      "Mind you, not everyone liked it. :: but remember this too",
      "Anyway, the point is it got people talking. :: back to the main idea",
      "As a matter of fact, it got more volunteers than we expected. :: in fact; surprising but true",
      "In other words, small actions add up. :: the same idea, more simply; add up = become something big",
      "Having said that, likes alone don't change anything. :: but there's another side",
    ],
    {
      understand: [
        q("What do people do in #OneGoodDeed?", "Something kind, and they post a photo :: “Basically, you do something kind and post a photo.”", "They buy likes :: Some posts were just for likes, but that isn't the idea.", "They cook with Gulnar :: Grandma only joined in."),
        q("Was the project successful?", "Yes, more than they expected :: “It got more volunteers than we expected.”", "No, nobody came :: Even Grandma joined in!", "Only online :: “People actually helped.”"),
        q("What was the problem?", "Some people only wanted likes :: “Some posts were just for likes.”", "Grandma didn't like it :: She joined in.", "It was too expensive :: Nobody says that."),
      ],
      choose: [
        gap("Explain something complicated in short.", "___, you press this button and wait.", "Basically :: = in short, the main thing.", "Mind you :: = but remember…", "Having said that :: = but there's another side."),
        gap("You praised the café. Now the minus.", "The food is great. ___, it isn't cheap.", "Mind you :: = but remember this too.", "In other words :: This explains the same idea.", "Basically :: This gives the main idea."),
        gap("Say it again, more simply.", "He's between jobs. ___, he's unemployed.", "In other words :: = the same, more simply.", "Anyway :: This changes or returns to a topic.", "Having said that :: This shows another side."),
        gap("You went off topic. Come back.", "___, where was I? Oh yes, the trip!", "Anyway :: = back to the main topic.", "As a matter of fact :: = in fact.", "Mind you :: = but remember…"),
      ],
      build: [
        build("Correct someone: you do like jazz!", "As|a matter|of|fact,|I|love|jazz.", "As a matter of fact, …"),
        build("You praised the city; now the other side. One word is extra!", "Having|said|that,|the traffic|is|terrible.", "Having said that, …", { extra: ["saying"] }),
        build("Come to the main idea.", "Anyway,|the|point|is|we|need|your|help.", "the point is…"),
      ],
      fix: [
        fix("Saying that, it isn't perfect.", ["Having said that, it isn't perfect.", "That said, it isn't perfect."], /^saying that\b/, "The phrase is fixed: Having…", "Having said that, …", "vocabulary"),
        fix("As the matter of fact, I agree.", ["As a matter of fact, I agree."], /\bthe matter\b/, "Change the article.", "As a matter of fact, …", "articles"),
        fix("By other words, we need more time.", ["In other words, we need more time."], /\bby other\b/, "Change the first word.", "In other words, …", "prepositions"),
      ],
      talk: [
        talk("Explain to a friend how your favourite app, game or hobby works. Keep it short.", "Basically, …", "Basically, you take a photo of a plant, and the app tells you its name and how to look after it.", 13, /\bbasically\b|\bin other words\b/, "Start with: Basically, …", [rule(/\bby other words\b/i, "in other words", "In other words, …", "prepositions")]),
        talk("Praise your city, then show the other side.", "… Mind you, … / Having said that, …", "I love my city: the mountains are so close. Having said that, the air in winter is awful.", 13, /\bmind you\b|\bhaving said that\b|\bthat said\b/, "Add the other side: Having said that, …"),
        talk("People think something wrong about your job, city or country. Correct them.", "As a matter of fact, …", "Many people think programmers hate talking. As a matter of fact, I talk to my team all day.", 13, /\bmatter of fact\b|\bin fact\b|\bactually\b/, "Correct them: As a matter of fact, …"),
      ],
    },
  ),
  lesson(
    "UP-08-04",
    "Today you'll learn to connect the past with the present: If I hadn't…, I wouldn't be… now.",
    [
      "If I hadn't volunteered at the hospital, I wouldn't be a doctor now. :: past condition → result now",
      "If I were more organised, I would have started earlier. :: how I am in general → result in the past",
      "If the park hadn't been cleaned, it would still be full of rubbish. :: it was cleaned, so now it's nice",
      "If we lived closer to the river, we'd have joined the clean-up. :: we live far away, so we didn't join",
      "What would you be doing now if you hadn't become a teacher? :: imagine another life",
    ],
    {
      understand: [
        q("Why did Madina become a doctor?", "She helped at the hospital as a student :: “If I hadn't volunteered at the hospital as a student, I wouldn't be a doctor now.”", "Her parents wanted it :: She talks about volunteering.", "Ellie persuaded her :: Ellie only asks."),
        q("Did Ellie come to Almaty years ago?", "No, she was afraid :: “If I were braver, I would have come to Almaty years ago!”", "Yes, as a child :: would have come = she didn't.", "Yes, with Madina :: would have come = she didn't."),
        q("What is the park like now?", "Clean :: “If it hadn't been cleaned, it would still be full of rubbish.”", "Full of rubbish :: That's the imaginary situation.", "Closed :: Nobody says that."),
      ],
      choose: [
        gap("You studied medicine, and now you're a doctor.", "If I hadn't studied medicine, I ___ a doctor now.", "wouldn't be :: The result is now: would + verb.", "wouldn't have been :: This is a result in the past, but we have now.", "won't be :: This isn't imaginary."),
        gap("You're shy in general. That's why you didn't speak to her yesterday.", "If I weren't so shy, I ___ to her yesterday.", "would have spoken :: The result is in the past.", "would speak :: The result was yesterday.", "had spoken :: The result needs would have."),
        gap("You didn't sleep last night. You're tired now.", "If I ___ last night, I wouldn't be so tired now.", "had slept :: The past condition: had + third form.", "slept :: Last night: had slept.", "would sleep :: No would after if."),
        gap("Ask about another life.", "Where would you be living now if you ___ to Astana?", "hadn't moved :: The past condition.", "didn't move :: The move is in the past: hadn't moved.", "wouldn't move :: No would after if."),
      ],
      build: [
        build("You met your wife at that party.", "If|I|hadn't gone|to the party,|I|wouldn't be|married|now.", "Past condition → result now.", { also: ["I wouldn't be married now if I hadn't gone to the party"] }),
        build("You saved money, so now you have a car. One word is extra!", "If|I|hadn't|saved,|I|wouldn't|have|a car|now.", "had + third form, then would + verb.", { extra: ["didn't"], also: ["I wouldn't have a car now if I hadn't saved"] }),
        build("You can't drive, so you didn't help yesterday.", "If|I|could drive,|I|would have|helped|you|yesterday.", "In general → result in the past.", { also: ["I would have helped you yesterday if I could drive"] }),
      ],
      fix: [
        fix("If I didn't take that course in 2020, I wouldn't be a designer now.", ["If I hadn't taken that course in 2020, I wouldn't be a designer now."], /\bdid not take\b/, "The course was in 2020. Go one step back.", "If I hadn't taken…, I wouldn't be… now.", "tenses"),
        fix("If I would be braver, I would have asked her.", ["If I were braver, I would have asked her.", "If I was braver, I would have asked her."], /\bif i would\b/, "No would after if.", "If I were…", "tenses"),
        fix("If I had slept more, I wouldn't been tired now.", ["If I had slept more, I wouldn't be tired now.", "If I'd slept more, I wouldn't be tired now."], /\bnot been\b/, "The result is now.", "wouldn't + be.", "verb_form"),
      ],
      talk: [
        talk("Which past decision changed your life? What would be different now?", "If I hadn't…, I wouldn't… now.", "If I hadn't moved to Almaty, I wouldn't be working in design now, and I wouldn't know my best friends.", 13, /\bif i had( not)?\b/, "Connect past and present: If I hadn't…, I wouldn't be… now.", [
          rule(/\bif I would (?!like)(\w+)/i, "if I …", "No would after if: If I were / If I had…", "tenses"),
          rule(/\bif I (hadn't|had not|had) (went|took|came|began|did|chose|saw|knew)\b/i, "if I $1 {$2:pp}", "had + third form.", "verb_form"),
        ]),
        talk("What would you be doing now if you hadn't chosen your job or studies?", "I'd be …ing now.", "If I hadn't become an accountant, I'd be running a small bakery by the sea.", 11, /\b(had|would) (probably |maybe )?be\b/, "Imagine another life: I'd be …ing now."),
        talk("What haven't you done because of your character?", "If I were more…, I would have…", "If I were more patient, I would have finished my guitar course years ago.", 10, /\bif i (were|was)\b/, "Start with your character: If I were more…, I would have…"),
      ],
    },
  ),
  lesson(
    "UP-08-05",
    "Today you'll learn to run a friendly meeting: start, interrupt politely, disagree and agree.",
    [
      "Shall we start by deciding the date? :: by + -ing",
      "Sorry to interrupt, but what about the kids? :: interrupt = speak while someone else is speaking",
      "Fair enough, but what if it rains? :: I accept that, but there's a problem",
      "We'd like everyone to bring gloves. :: would like + person + to do",
      "I saw some kids picking up litter. :: litter = rubbish on the ground; see + person + -ing",
      "So, are we agreed that Saturday is best? :: check that everyone agrees",
    ],
    {
      understand: [
        q("What do they decide first?", "The date :: “Shall we start by deciding the date?”", "Who brings food :: Nobody talks about food.", "The price :: Nobody talks about money."),
        q("What does Zarina say about children?", "They can come :: “Can they come?” — “Of course!”", "It's too dangerous for them :: She says “Of course!”", "Only with a teacher :: She doesn't say that."),
        q("What is the plan if it rains?", "To do it on Sunday :: “Then Sunday.”", "To cancel it :: They'll move it to Sunday.", "To do it in the rain :: They'll move it to Sunday."),
      ],
      choose: [
        gap("Open the meeting.", "Shall we start by ___ at the budget?", "looking :: by + -ing.", "look :: by + -ing.", "to look :: by + -ing."),
        gap("You want all the guests to feel welcome.", "I want everyone ___ welcome.", "to feel :: want + person + to do.", "feels :: want + person + to do.", "that feels :: No that after want."),
        gap("On your way here you noticed an old man. He was singing.", "I saw an old man ___ in the park.", "singing :: see + person + -ing: in the middle of the action.", "to sing :: No to after see.", "sang :: see + person + -ing."),
        gap("Your colleague has a point, but you see a problem.", "___ enough, but who will pay?", "Fair :: Fair enough = I accept that.", "Good :: The phrase is Fair enough.", "Right :: The phrase is Fair enough."),
      ],
      build: [
        build("Interrupt politely.", "Sorry|to|interrupt,|but|we've|only got|ten minutes.", "Sorry to interrupt, but…"),
        build("Say what you expect from the guests. One word is extra!", "We'd|like|everyone|to|arrive|by|six.", "would like + person + to do.", { extra: ["that"] }),
        build("You passed the yard and noticed the neighbours.", "I|saw|our|neighbours|planting|flowers|this morning.", "see + person + -ing.", { also: ["This morning I saw our neighbours planting flowers"] }),
      ],
      fix: [
        fix("We want that everyone brings gloves.", ["We want everyone to bring gloves."], /\bwant that\b/, "No that. Use person + to do.", "want someone to do something.", "word_order"),
        fix("Shall we start by decide the date?", ["Shall we start by deciding the date?"], /\bby decide\b/, "Change the form after by.", "by + -ing.", "verb_form"),
        fix("Do we agreed that Saturday is best?", ["Are we agreed that Saturday is best?", "Do we agree that Saturday is best?"], /\bdo we agreed\b/, "Choose: Are we agreed…? or Do we agree…?", "Are we agreed that…?", "verb_form"),
      ],
      talk: [
        talk("You're planning a party or a clean-up day with neighbours. Start the meeting.", "Shall we start by…? We'd like everyone to…", "Shall we start by choosing the date? And we'd like everyone to bring something to eat.", 12, /\bshall we\b|\bto\b/, "Open it: Shall we start by …ing?", [
          rule(/\bstart by (decide|choose|look|talk|discuss|make)\b/, "start by {$1:ing}", "by + -ing.", "verb_form"),
          rule(/\b(want|like) that (everyone|everybody|you|they|people) (?:will )?(?:brings?|comes?)\b/, "$1 $2 to …", "want / would like + person + to do.", "word_order"),
        ]),
        talk("Somebody says: “Let's invite the whole street!” Disagree politely.", "Fair enough, but what if…?", "Fair enough, but what if two hundred people come? Where would they all sit?", 10, /\bfair enough\b|\bwhat if\b|\bbut\b/, "Accept it first: Fair enough, but what if…?"),
        talk("Finish the meeting: repeat the plan and check that everyone agrees.", "So, are we agreed that…?", "So, are we agreed that we meet on Saturday at ten, and everyone brings a cup?", 12, /\bagreed?\b/, "Check it: So, are we agreed that…?", [rule(/\bdo we agreed\b/i, "are we agreed", "Are we agreed that…?", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-08-06",
    "Today you'll write a short, clear report: aim, results and recommendations.",
    [
      "The aim of this report is to present the results of the clean-up day. :: aim = purpose",
      "Most people who took part said that they enjoyed it. :: most people, without of",
      "A number of residents suggested adding more bins. :: a number of = several; suggest + -ing",
      "Overall, the event was a success. :: in general, looking at everything",
      "It is recommended that the event be held twice a year. :: formal: be held, not is held",
      "I would suggest holding it in spring and autumn. :: suggest + -ing",
    ],
    {
      understand: [
        q("Who is the report for?", "The building manager :: “The building manager wants a report.”", "The newspaper :: It's for the building manager.", "The children :: It's a formal report."),
        q("What did several residents want?", "More bins :: “A number of residents suggested adding more bins.”", "More parking places :: They suggested bins.", "Fewer events :: The report recommends two a year."),
        q("What does the report recommend?", "Two events every year :: “It is recommended that the event be held twice a year.”", "One event every two years :: twice a year = two times.", "Stopping the event :: It was a success."),
      ],
      choose: [
        gap("Open the report.", "The aim of this report is ___ the survey results.", "to present :: the aim is + to do.", "presenting of :: the aim is + to do.", "present :: The word to is missing."),
        gap("Several people had an idea.", "Some residents suggested ___ a camera.", "installing :: suggest + -ing.", "to install :: suggest + -ing.", "install :: suggest + -ing."),
        gap("Talk about more than half of the people.", "___ enjoyed the day.", "Most people :: most + noun, without of.", "Most of people :: most of the people, or most people.", "The most people :: No the here."),
        gap("Formal recommendation.", "It is recommended that the lift ___ checked every month.", "be :: Formal: that … be + third form.", "is being :: Formal pattern: be.", "to be :: that the lift be checked."),
      ],
      build: [
        build("Open a report about a survey.", "The aim|of|this report|is|to|describe|the results.", "The aim of this report is to…"),
        build("Write what residents wanted. One word is extra!", "A number|of|residents|suggested|planting|more|trees.", "suggest + -ing.", { extra: ["to"] }),
        build("Give the general result.", "Overall,|the residents|were|satisfied|with|the changes.", "Overall, …"),
      ],
      fix: [
        fix("A number of residents suggested to add more bins.", ["A number of residents suggested adding more bins."], /\bsuggested to\b/, "Change the form after suggested.", "suggest + -ing.", "verb_form"),
        fix("The most of people enjoyed it.", ["Most people enjoyed it.", "Most of the people enjoyed it."], /\bmost of people\b/, "Take out two small words.", "most people / most of the people.", "articles"),
        fix("It is recommend that the event be held twice a year.", ["It is recommended that the event be held twice a year."], /\bis recommend\b/, "Use the third form.", "It is recommended that…", "verb_form"),
      ],
      talk: [
        talk("Write a report about an event or a service at your school, work or building. State the aim and one result.", "The aim of this report is to… Most people…", "The aim of this report is to describe our first open day. Most people said that they enjoyed the tour.", 16, /\baim\b/, "Start with: The aim of this report is to…", [rule(/\b(?:the )?most of people\b/i, "most people", "most people, or most of the people.", "articles")]),
        talk("What did people suggest?", "A number of … suggested …ing", "A number of visitors suggested opening the café earlier and putting up clearer signs.", 11, /\bsuggested\b/, "Use the pattern: A number of … suggested …ing.", [rule(/\bsuggested to (?!the\b|my\b|our\b|their\b|his\b|her\b|me\b|us\b|him\b|them\b|a\b)(\w+)/, "suggested {$1:ing}", "suggest + -ing.", "verb_form")]),
        talk("Give the general result and a recommendation.", "Overall, … It is recommended that…", "Overall, the day was a success. It is recommended that it be held every spring.", 13, /\boverall\b|\brecommend|\bsuggest\b/, "Finish with: Overall, … It is recommended that…"),
      ],
    },
  ),
];
