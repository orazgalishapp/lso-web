import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 6 «Plans and Dreams» and Review 3. */
export const AD_06 = [
  lesson(
    "AD-06-01",
    "Today you'll learn to talk about ambitions: from a playful idea to a serious goal.",
    [
      "I've set my sights on opening my own studio. :: I've decided on this goal",
      "I don't plan to move in the foreseeable future. :: in the time we can plan for",
      "I anticipate a few problems at the start. :: expect and prepare for",
      "I can't foresee any big changes this year. :: foresee = know before it happens",
      "A new tour is in the pipeline. :: being prepared, coming soon",
      "I'm toying with the idea of learning Kazakh properly. :: thinking about it, but not seriously yet",
    ],
    {
      understand: [
        q("What is Erik's goal?", "An office in Turkistan :: “I've set my sights on a fourth office — in Turkistan.”", "A PhD :: That's Dana's idea.", "A holiday in Turkistan :: He wants an office."),
        q("Does Erik think it'll be easy?", "No, he expects some problems :: “I anticipate a few problems at the start.”", "Yes, completely :: He anticipates problems.", "He thinks it's impossible :: It's in the pipeline."),
        q("How serious is Dana about a PhD?", "It's only an idea for now :: “I'm toying with the idea of doing a PhD. Maybe.”", "She has already started :: toy with an idea = think about it lightly.", "She has refused it :: She says maybe."),
      ],
      choose: [
        gap("Your goal is clear.", "She's set her ___ on a gold medal.", "sights :: set your sights on = decide on a goal.", "looks :: The idiom is set your sights on.", "views :: The idiom is set your sights on."),
        gap("It's being prepared and will come soon.", "A second season is in the ___.", "pipeline :: in the pipeline = being prepared.", "pipe :: The idiom is in the pipeline.", "line :: The idiom is in the pipeline."),
        gap("You think about it lightly.", "I'm ___ with the idea of getting a tattoo.", "toying :: toy with an idea = think about it, not very seriously.", "joking :: joke with a person.", "acting :: The idiom is toy with the idea."),
        gap("You expect problems and prepare for them.", "We ___ some delays because of the snow.", "anticipate :: = expect and prepare for.", "participate :: = take part in.", "hope :: Nobody hopes for delays!"),
      ],
      build: [
        build("Tell a friend about your goal.", "I've|set|my sights|on|running|a marathon|next year.", "set your sights on + -ing."),
        build("Say that you'll stay in this flat. One word is extra!", "We|aren't|moving|in|the|foreseeable|future.", "in the foreseeable future.", { extra: ["near"] }),
        build("Share a playful idea.", "I'm|toying|with|the idea|of|keeping|bees.", "toy with the idea of + -ing."),
      ],
      fix: [
        fix("I've set my sights on open a café.", ["I've set my sights on opening a café.", "I have set my sights on opening a café."], /\bon open\b/, "Change the form after on.", "set your sights on + -ing.", "verb_form"),
        fix("I'm toying with idea to learn Spanish.", ["I'm toying with the idea of learning Spanish."], /\bidea to\b/, "Two changes: the article, and the form after idea.", "the idea of + -ing.", "verb_form"),
        fix("Three new projects are in pipeline.", ["Three new projects are in the pipeline."], /\bin pipeline\b/, "A small word is missing.", "in the pipeline.", "articles"),
      ],
      talk: [
        talk("What have you set your sights on for the next year or two?", "I've set my sights on…", "I've set my sights on passing an international English exam and finding a job abroad.", 12, /\bset my (sights|heart)\b/, "Use the idiom: I've set my sights on…", [
          rule(/\bset my sights on (open|run|buy|pass|find|get|become|learn|start|move|write)\b/, "set my sights on {$1:ing}", "set your sights on + -ing.", "verb_form"),
        ]),
        talk("What idea are you just toying with?", "I'm toying with the idea of…", "I'm toying with the idea of keeping chickens on our balcony, but my wife isn't convinced.", 12, /\btoying\b/, "Use the idiom: I'm toying with the idea of…", [rule(/\btoying with (?:the |an )?idea to (\w+)/, "toying with the idea of {$1:ing}", "the idea of + -ing.", "verb_form")]),
        talk("What problems do you anticipate? What won't change in the foreseeable future?", "I anticipate… I can't foresee…", "I anticipate a lack of time, but I can't foresee any big changes at work in the near future.", 14, /\banticipate\b|\bforesee(able)?\b/, "Use both: I anticipate… I can't foresee…"),
      ],
    },
  ),
  lesson(
    "AD-06-02",
    "Today you'll learn to announce the future like a news editor: set to, due to, about to, on the verge of.",
    [
      "Sam's second book is set to come out in spring. :: planned and very likely",
      "We're on the verge of signing the contract. :: very close to it",
      "The train is due to arrive at six. :: expected at this time (timetable)",
      "I'm bound to be nervous on the day. :: certainly will be",
      "Erik is about to open a fourth office. :: very soon",
      "This time next year, I'll be living in a new city. :: in the middle of it at that time",
    ],
    {
      understand: [
        q("When does Sam's book come out?", "In spring :: “Sam's second book is set to come out in spring.”", "On Friday :: Friday is for Aliya's report.", "Next year :: That's about Aliya's news site."),
        q("How close is Madina to the end of her research?", "Very close :: “Madina is on the verge of finishing her research.”", "She has just started :: on the verge of = very close to.", "She has given up :: She's almost finished."),
        q("What does Sam predict for Aliya?", "She'll run the whole site :: “This time next year, you'll be running the whole news site!”", "She'll write a book :: Sam writes books.", "She'll be late with her report :: Sam doesn't say that."),
      ],
      choose: [
        gap("A news headline.", "Prices are ___ to rise in January.", "set :: be set to = very likely, planned.", "put :: The phrase is be set to.", "sit :: The phrase is be set to."),
        gap("She's almost crying.", "She's on the verge ___ tears.", "of :: on the verge of.", "to :: on the verge of.", "with :: on the verge of."),
        gap("The timetable says 6.15.", "The plane is ___ to land at 6.15.", "due :: be due to = expected at a time.", "do :: It sounds similar, but the word is due.", "bound :: This is about certainty, not a timetable."),
        gap("Next June: you're in the middle of a trip.", "This time next year, we'll ___ around Asia.", "be travelling :: In the middle of the action.", "have travelled :: = the trip is finished.", "travelling :: The word be is missing."),
      ],
      build: [
        build("Announce a new bridge.", "The bridge|is|set|to|open|before|the holidays.", "be set to + verb.", { also: ["Before the holidays the bridge is set to open"] }),
        build("Two companies have almost agreed. One word is extra!", "They're|on|the verge|of|reaching|a|deal.", "on the verge of + -ing.", { extra: ["reach"] }),
        build("Imagine your life in a year.", "This|time|next|year,|I'll|be|teaching|in Spain.", "I'll be + -ing.", { also: ["I'll be teaching in Spain this time next year"] }),
      ],
      fix: [
        fix("We're on the verge to sign the contract.", ["We're on the verge of signing the contract.", "We are on the verge of signing the contract."], /\bverge to\b/, "Change the form after verge.", "on the verge of + -ing.", "verb_form"),
        fix("The film is setting to come out in May.", ["The film is set to come out in May."], /\bsetting to\b/, "Change one form.", "be set to do.", "verb_form"),
        fix("The train is due arrive at six.", ["The train is due to arrive at six.", "The train is due at six."], /\bdue arrive\b/, "One small word is missing.", "be due to do.", "verb_form"),
      ],
      talk: [
        talk("Announce three pieces of news from your life or city like a news editor.", "… is set to… … is due to… … is about to…", "A new café is set to open on our street, my sister is about to graduate, and my flight is due to leave on Monday.", 17, /\b(set|due|about) to\b/, "Use the news style: … is set to… … is due to…", [
          rule(/\bis due (arrive|open|leave|start|finish|come|land)\b/, "is due to $1", "be due to do.", "verb_form"),
        ]),
        talk("What are you, or someone you know, on the verge of doing?", "… is on the verge of…", "My cousin is on the verge of buying his first flat, and he checks the prices every hour.", 14, /\bverge of\b/, "Use the phrase: … on the verge of …ing", [rule(/\bverge to (\w+)/, "verge of {$1:ing}", "on the verge of + -ing.", "verb_form")]),
        talk("Where will you be this time next year? What are you bound to feel?", "This time next year, I'll be …ing. I'm bound to…", "This time next year I'll be studying in another country. I'm bound to miss my mum's soup.", 13, /\bwill be \w+ing\b|\bbound to\b/, "Use both: This time next year, I'll be …ing. I'm bound to…"),
      ],
    },
  ),
  lesson(
    "AD-06-03",
    "Today you'll learn to report people's words with their tone: she sighed that…, he grudgingly admitted…",
    [
      "She sighed that she'd never finish on time. :: said it in a tired, sad way",
      "He insisted that he was fine. :: said it firmly, though we had doubts",
      "She grudgingly admitted that I was right. :: grudgingly = not happily, against her will",
      "He hinted that a surprise was coming. :: said it indirectly",
      "She went on and on about her dream job. :: talked for too long",
      "In short, he said no. :: only the main message",
    ],
    {
      understand: [
        q("How did Madina speak about her research?", "Tired and without hope :: “She sighed that she'd never finish her research.”", "Proudly :: sigh = breathe out sadly.", "Angrily :: sigh shows tiredness."),
        q("Did Erik tell them about the surprise directly?", "No, only indirectly :: “He hinted that a surprise was coming.”", "Yes, he announced it :: hint = say indirectly.", "He denied it :: hint = say indirectly."),
        q("“Aliya went on and on about her dream job.” What does Tom feel?", "It was a bit too long :: go on and on = talk for too long.", "It was too short :: on and on = very long.", "It was a secret :: She talked about it openly."),
      ],
      choose: [
        gap("“Fine, you were right,” she said unhappily.", "She ___ admitted that I was right.", "grudgingly :: = not happily.", "gladly :: = happily. The opposite!", "proudly :: = with pride."),
        gap("“You may get something nice on Friday…” he smiled.", "He ___ that I'd get a present.", "hinted :: = said it indirectly.", "insisted :: = said it firmly.", "snapped :: = said it angrily."),
        gap("“I'm fine, I'm FINE!”", "He ___ that he was fine.", "insisted :: = said it firmly.", "whispered :: = said it very quietly.", "wondered :: = asked himself."),
        gap("Give only the main message of a long letter.", "___ short, they want more money.", "In :: in short = the main idea.", "By :: The phrase is in short.", "At :: The phrase is in short."),
      ],
      build: [
        build("Report a tired friend's words.", "He|sighed|that|he'd|never|find|a flat.", "sigh that + sentence."),
        build("Your aunt talked too long about her garden. One word is extra!", "She|went|on|and|on|about|her|tomatoes.", "go on and on about.", { extra: ["off"] }),
        build("Report an unwilling confession.", "Dad|grudgingly|admitted|that|the map|was|useful.", "Adverb before the reporting verb."),
      ],
      fix: [
        fix("She insisted me that she was fine.", ["She insisted that she was fine.", "She insisted to me that she was fine."], /\binsisted me\b/, "One word is extra.", "insist that…, without a person.", "verb_form"),
        fix("He hinted me that a surprise was coming.", ["He hinted that a surprise was coming.", "He hinted to me that a surprise was coming."], /\bhinted me\b/, "Take out the person, or add to.", "hint that… / hint to me that…", "prepositions"),
        fix("She sighed that she will never finish.", ["She sighed that she would never finish.", "She sighed that she'd never finish."], /\bshe will never\b/, "Her words are in the past now.", "will → would.", "tenses"),
      ],
      talk: [
        talk("Tell me about a family conversation. Use verbs that show the tone.", "… sighed / insisted / hinted / joked that…", "My dad insisted that he could fix the car. An hour later, he sighed that the car was simply too old.", 16, /\b(sighed|insisted|hinted|joked|admitted|boasted|snapped|groaned|protested|complained)\b/, "Show the tone: … insisted that… … sighed that…", [
          rule(/\b(insisted|hinted) (me|him|her|us|them) that\b/, "$1 that", "insist / hint that…, without a person.", "verb_form"),
        ]),
        talk("When did somebody grudgingly admit that you were right?", "… grudgingly admitted that…", "My brother grudgingly admitted that my route was faster, but only after we had arrived an hour early.", 14, /\bgrudgingly\b|\badmitted\b/, "Use the phrase: … grudgingly admitted that…"),
        talk("Report a long phone call in two sentences.", "She went on and on about… In short, …", "My friend went on and on about her new kitchen for forty minutes. In short, she wants me to come and paint it.", 17, /\bon and on\b|\bin short\b/, "Use both: She went on and on about… In short, …"),
      ],
    },
  ),
  lesson(
    "AD-06-04",
    "Today you'll learn to talk about sleep and dreams with small words like off: drift off, wear off, go off.",
    [
      "I drifted off in the middle of the film. :: slowly fell asleep",
      "I woke up with a start when the alarm went off. :: with a start = suddenly, frightened; go off = begin to ring",
      "I dreamt that I was flying over Almaty. :: = I had a dream",
      "I've been short of sleep all week because of the exams. :: haven't slept enough",
      "I need to catch up on sleep at the weekend. :: sleep more to make up for lost sleep",
      "The strange feeling wore off after an hour. :: slowly disappeared",
    ],
    {
      understand: [
        q("What did Ellie dream about?", "Flying :: “Last night I dreamt that I was flying over Almaty!”", "An exam :: She was flying.", "The alarm :: The alarm woke her up."),
        q("Why does Madina ask about dreams?", "It's for her research :: “For my research — do you remember your dreams?”", "She writes a horror film :: She does research on sleep.", "She can't sleep :: Ellie is the tired one."),
        q("What will Ellie do at the weekend?", "Sleep more :: “I need to catch up on sleep at the weekend.”", "Drink more coffee :: The coffee wore off.", "Fly to Almaty :: That was a dream!"),
      ],
      choose: [
        gap("You slowly fell asleep on the bus.", "I drifted ___ on the bus.", "off :: drift off = slowly fall asleep.", "out :: The phrasal verb is drift off.", "away :: A boat drifts away."),
        gap("Your alarm rang at 5.", "My alarm went ___ at five.", "off :: go off = start to ring.", "on :: go on = continue.", "up :: go up = rise."),
        gap("The effect of the coffee slowly stopped.", "The coffee has ___ off.", "worn :: wear off = slowly disappear: wore, worn.", "gone :: The alarm goes off. An effect wears off.", "wore :: has + third form: worn."),
        gap("You've slept four hours a night this week.", "I'm ___ of sleep.", "short :: short of = without enough.", "little :: The phrase is short of sleep.", "low :: The phrase is short of sleep."),
      ],
      build: [
        build("Describe a nightmare's end.", "I|woke|up|with|a start|at|three|in the morning.", "wake up with a start.", { also: ["At three in the morning I woke up with a start"] }),
        build("Explain your weekend plan. One word is extra!", "I'm|going|to|catch|up|on|sleep.", "catch up on sleep.", { extra: ["with"] }),
        build("Tell about a grandfather at the opera.", "Grandpa|drifted|off|before|the|first|song.", "drift off.", { also: ["Before the first song grandpa drifted off"] }),
      ],
      fix: [
        fix("Last night I saw a dream about the sea.", ["Last night I had a dream about the sea.", "Last night I dreamt about the sea.", "Last night I dreamed about the sea."], /\bsaw a dream\b/, "In English we don't see dreams. Change the verb.", "have a dream / dream about.", "vocabulary"),
        fix("I need to catch up my sleep.", ["I need to catch up on my sleep.", "I need to catch up on sleep."], /\bup my sleep\b/, "One small word is missing.", "catch up on sleep.", "prepositions"),
        fix("The alarm rang off at six and I jumped.", ["The alarm went off at six and I jumped."], /\brang off\b/, "Which verb goes with off for an alarm?", "go off = start to ring.", "vocabulary"),
      ],
      talk: [
        talk("What was the last dream you remember, or the strangest one ever?", "I dreamt that…", "I once dreamt that my boss was a penguin, and that he was very strict about fish.", 13, /\bdream(t|ed|s)?\b/, "Start with: I dreamt that…", [
          rule(/\bsaw ((?:a|the|this|strange|many|some)(?: \w+)? dreams?)\b/, "had $1", "have a dream / dream about.", "vocabulary"),
        ]),
        talk("Where have you drifted off at the wrong moment?", "I drifted off…", "I drifted off during a very important lecture and woke up with a start when everyone clapped.", 13, /\bdrift(ed)? off\b|\bdozed off\b|\bfell asleep\b/, "Use the phrase: I drifted off in the middle of…"),
        talk("Are you short of sleep these days? How do you catch up?", "I've been short of sleep because… I catch up on sleep…", "I've been short of sleep because of our new baby. I catch up on sleep whenever my mother visits us.", 15, /\bsleep\b/, "Use both: I've been short of sleep… I catch up on sleep…", [rule(/\bcatch up (?:with )?((?:my )?sleep)\b/, "catch up on $1", "catch up on sleep.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-06-05",
    "Today you'll learn to describe joy and to make fair concessions: granted, mind you, all the same.",
    [
      "She looks over the moon. :: extremely happy",
      "They must be thrilled to bits — they've just won. :: extremely pleased (informal)",
      "Granted, the second photo looks calmer, but it's less exciting. :: granted = I accept that it's true",
      "All the same, I'd rather be in the first photo. :: in spite of that",
      "Mind you, it might be staged. :: but remember; staged = arranged, not natural",
      "Both photos capture a moment of success. :: capture = show and keep a moment",
    ],
    {
      understand: [
        q("Why is the team so happy?", "They won the city quiz :: “Saule's school team won the city quiz!”", "They got certificates :: Saule got a certificate.", "They're on holiday :: They won a quiz."),
        q("What is in the second photo?", "Saule with a certificate :: “Saule getting a certificate for thirty years of teaching.”", "A tiny trophy only :: The trophy is in the first photo.", "The city :: It's Saule."),
        q("What do the photos have in common?", "A moment of success :: “Both photos capture a moment of success.”", "The same people :: The first shows the team.", "The same year :: Nobody says that."),
      ],
      choose: [
        gap("Extremely happy!", "He was on ___ nine.", "cloud :: on cloud nine = extremely happy.", "sky :: The idiom is on cloud nine.", "moon :: over the moon, but on cloud nine."),
        gap("Accept a point, then answer it.", "___, it's expensive, but it'll last for years.", "Granted :: = I accept that it's true.", "Judging :: judging by + evidence.", "Unless :: = if not."),
        gap("In spite of the rain, you enjoyed it.", "It rained. ___, we had a great time.", "All the same :: = in spite of that.", "In other words :: = to say it differently.", "As a result :: The rain wasn't the reason for fun."),
        gap("The picture keeps the moment.", "The photo ___ the joy of the day.", "captures :: capture = show and keep.", "catches up :: = reaches someone ahead.", "arrests :: The police do that!"),
      ],
      build: [
        build("Guess the feelings of new parents.", "They|must|be|thrilled|to bits|with|the baby.", "thrilled to bits with."),
        build("Add a small warning about a cheap hotel. One word is extra!", "It's|cheap.|Mind|you,|the walls|are|thin.", "Mind you, … = but remember.", { extra: ["your"] }),
        build("Accept one point, then answer.", "Granted,|he's|young,|but|he|learns|incredibly|fast.", "Granted, …, but …"),
      ],
      fix: [
        fix("She must be thrilled on bits.", ["She must be thrilled to bits."], /\bon bits\b/, "Change the preposition.", "thrilled to bits.", "prepositions"),
        fix("Both photo captures a moment of joy.", ["Both photos capture a moment of joy."], /\bboth photo\b/, "How many photos?", "both + plural noun + plural verb.", "third_person_s"),
        fix("All same, I'd rather stay at home.", ["All the same, I'd rather stay at home."], /^all same\b/, "A small word is missing.", "all the same = in spite of that.", "articles"),
      ],
      talk: [
        talk("When were you, or someone close to you, over the moon? How could people see it?", "… was over the moon / on cloud nine when…", "My niece was over the moon when she got a puppy. She ran around the yard and shouted its name.", 15, /\bover the moon\b|\bcloud nine\b|\bthrilled\b|\bjumping for joy\b/, "Use an idiom: … was over the moon when…"),
        talk("Compare two photos of happy moments. Accept something, then give your view.", "Both capture… Granted, …, but…", "Both photos capture real joy. Granted, the wedding one is more beautiful, but the kitchen one is funnier.", 14, /\bboth\b|\bgranted\b|\bcaptures?\b/, "Use both: Both photos capture… Granted, …, but…", [rule(/\bboth (photos|pictures) captures\b/i, "both $1 capture", "both + plural verb.", "third_person_s")]),
        talk("Praise something you own or love, then admit a small minus.", "Mind you, … / All the same, …", "My old car is always cold and noisy. All the same, I wouldn't change it for anything.", 13, /\bmind you\b|\ball the same\b/, "Use one: Mind you, … / All the same, …"),
      ],
    },
  ),
  lesson(
    "AD-06-06",
    "Today you'll write an article about the future: bold predictions, honest doubts and one certainty.",
    [
      "By 2040, we will have stopped using cash. :: finished before 2040",
      "In all likelihood, I'll be working from home three days a week. :: very probably",
      "It's highly likely that robots will do the cleaning. :: highly likely = very probable",
      "I can't help wondering whether people will still read books. :: I keep asking myself",
      "Who knows, perhaps my grandchildren will learn English from an AI. :: nobody can be sure",
      "One thing is certain: people will still need each other. :: this I know for sure",
    ],
    {
      understand: [
        q("What transport does Madina see in 2040?", "Electric buses :: “By 2040, we will have switched to electric buses.”", "Flying cars :: She says electric buses.", "Only bicycles :: She says electric buses."),
        q("What will robots do, in her opinion?", "The paperwork :: “It's highly likely that robots will do the paperwork.”", "Replace all doctors :: She'll be working with AI doctors.", "Play with children :: She wonders if kids will still play outside."),
        q("What is she sure about?", "People will need each other :: “One thing is certain: people will still need each other.”", "Kids will play outside :: She wonders about it.", "She'll be retired :: She'll be working."),
      ],
      choose: [
        gap("Finished before 2050.", "By 2050, scientists ___ a cure.", "will have found :: Finished before a future moment.", "will be finding :: By + time needs a finished result.", "have found :: The moment is in the future."),
        gap("Very probably.", "In all ___, we'll work less.", "likelihood :: in all likelihood = very probably.", "likely :: The noun is likelihood.", "probably :: in all probability, or in all likelihood."),
        gap("You keep asking yourself.", "I can't help ___ what my city will look like.", "wondering :: can't help + -ing.", "to wonder :: can't help + -ing.", "wonder :: can't help + -ing."),
        gap("Very probable.", "It's ___ likely that phones will disappear.", "highly :: highly likely.", "high :: We need an adverb.", "strongly :: strongly agree, but highly likely."),
      ],
      build: [
        build("Predict a finished change.", "By|2040,|most|shops|will|have|moved|online.", "By + year + will have + third form.", { also: ["Most shops will have moved online by 2040"] }),
        build("Share a doubt about the future. One word is extra!", "I|can't|help|wondering|whether|cities|will|be|quieter.", "wonder whether + normal word order.", { extra: ["to"] }),
        build("End with a certainty.", "One|thing|is|certain:|we'll|still|love|music.", "One thing is certain: …"),
      ],
      fix: [
        fix("By 2040, we will stop using cash completely, long before that year.", ["By 2040, we will have stopped using cash completely, long before that year.", "By 2040, we'll have stopped using cash completely, long before that year."], /\bwill stop\b/, "It'll be finished before 2040.", "By 2040 + will have + third form.", "tenses"),
        fix("In all likely, I'll work from home.", ["In all likelihood, I'll work from home."], /\ball likely\b/, "We need a noun here.", "in all likelihood.", "vocabulary"),
        fix("I can't help wondering will people read books.", ["I can't help wondering whether people will read books.", "I can't help wondering if people will read books."], /\bwondering will\b/, "Add whether, and change the order.", "wonder whether + person + will.", "questions"),
      ],
      talk: [
        talk("Write the start of an article: “A day in my life in 2040”. What will have changed?", "By 2040, we will have…", "By 2040, we will have stopped driving, so I'll be reading in a quiet electric bus every morning.", 14, /\bwill have\b/, "Open with a finished change: By 2040, we will have…", [
          rule(/\bwill have (stop|change|start|learn|move|switch|build|find)\b/, "will have …", "will have + third form: stopped, changed, built, found…", "verb_form"),
        ]),
        talk("What is very likely, and what do you doubt?", "It's highly likely that… I can't help wondering whether…", "It's highly likely that robots will clean our homes. I can't help wondering whether we'll be happier, though.", 14, /\blikely\b|\blikelihood\b|\bwondering\b/, "Use both: It's highly likely that… I can't help wondering whether…", [rule(/\bwondering will (people|we|they|children|kids|it|I)\b/, "wondering whether $1 will", "wonder whether + person + will.", "questions")]),
        talk("End with a playful guess and one certainty.", "Who knows, perhaps… One thing is certain: …", "Who knows, perhaps my dog will have his own phone. One thing is certain: he'll still want my sandwich.", 15, /\bwho knows\b|\bcertain\b/, "Finish with: Who knows, perhaps… One thing is certain: …"),
      ],
    },
  ),
  lesson(
    "AD-R3-01",
    "Today you'll review topics 5–6 live on a podcast: arguments, short answers, advice and big plans.",
    [
      "We had a heated argument about the holidays, but we cleared the air. :: an angry talk, then peace",
      "I'd love to, but I'm not sure I'm the right person. :: = I'd love to do it",
      "It's important for both sides to feel heard. :: important for + person + to do",
      "She grudgingly admitted that I was right. :: not happily",
      "I've set my sights on running my own project. :: this is my goal",
      "My cousin is on the verge of opening a café. :: very close to it",
    ],
    {
      understand: [
        q("Is Timur a person who never argues?", "No, he and Zarina argued about the holidays :: “You had a heated argument about the holidays!” — “We did.”", "Yes, never :: “I'd love to say I never argue, but…”", "He argues only at work :: They talk about Zarina."),
        q("How did Zarina admit that it was her idea?", "Unwillingly :: “Zarina grudgingly admitted the sea was her idea.”", "Happily :: grudgingly = not happily.", "In a letter :: Nobody mentions a letter."),
        q("What is Zarina about to do?", "Open a second studio :: “Zarina is on the verge of opening a second studio.”", "Leave the country :: She's opening a studio.", "Start a podcast :: It's Aliya's podcast."),
      ],
      choose: [
        gap("“Will you be our guest?”", "“I'd love ___, but I'm shy!”", "to :: Keep to, drop the verb.", "too :: The short answer is I'd love to.", "so :: The short answer is I'd love to."),
        gap("Everybody should be listened to.", "It's vital ___ everyone to feel heard.", "for :: vital for + person + to do.", "that :: vital that everyone feels, without to.", "to :: for + person + to do."),
        gap("Very close to a decision.", "They're on the verge of ___.", "agreeing :: on the verge of + -ing.", "agree :: on the verge of + -ing.", "to agree :: on the verge of + -ing."),
        gap("After an open talk, everything was fine.", "We talked and cleared the ___.", "air :: clear the air = remove the tension.", "water :: An argument holds water.", "way :: clear the way = make room."),
      ],
      build: [
        build("Give advice to two angry neighbours.", "The best|thing|is|for|you|both|to|listen.", "The best thing is for you both to…"),
        build("Announce your goal on the podcast. One word is extra!", "I've|set|my sights|on|hosting|my own|show.", "set your sights on + -ing.", { extra: ["host"] }),
        build("Look back at a silly fight.", "It|was|nothing|but|a storm|in|a teacup.", "a storm in a teacup."),
      ],
      fix: [
        fix("It's important that both sides to feel heard.", ["It's important for both sides to feel heard.", "It's important that both sides feel heard."], /\bthat both sides to\b/, "Two patterns are mixed. Change one word.", "important for + person + to do.", "word_order"),
        fix("She's on the verge to open a café.", ["She's on the verge of opening a café.", "She is on the verge of opening a café."], /\bverge to\b/, "Change the form after verge.", "on the verge of + -ing.", "verb_form"),
        fix("“Is he still angry?” — “I don't hope.”", ["I hope not.", "Is he still angry? I hope not."], /\bdo not hope\b/, "Put not at the end.", "I hope not.", "negation", "Fix the answer."),
      ],
      talk: [
        talk("You're a guest on “Disagree Better”. Tell a story about an argument and how it ended.", "We had a heated argument about… In the end, we…", "We had a heated argument about the TV. In the end, we cleared the air and bought a second one.", 15, /\bargument\b|\bargued\b|\bcleared the air\b|\bcompromise\b/, "Use both: We had a heated argument about… In the end, we cleared the air."),
        talk("Aliya asks: “What's your advice to couples or colleagues?”", "It's important for… to…", "It's important for both people to speak calmly, and for nobody to look at a phone.", 13, /\bfor (\w+ ){1,3}to \w+/, "Use the pattern: It's important for both sides to…", [rule(/\bimportant that (both \w+|people|everyone|they|couples|colleagues) to\b/, "important for … to", "important for + person + to do.", "word_order")]),
        talk("“And what are your plans?”", "I've set my sights on… … is in the pipeline.", "I've set my sights on writing a cookbook. Two chapters are ready, and a third is in the pipeline.", 14, /\bsights\b|\bpipeline\b|\bverge\b|\btoying\b/, "Use one: I've set my sights on… / … is in the pipeline."),
      ],
    },
  ),
];
