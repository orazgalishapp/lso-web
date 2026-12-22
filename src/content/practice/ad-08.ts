import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 8 «Changing Times» and Review 4. */
export const AD_08 = [
  lesson(
    "AD-08-01",
    "Today you'll learn to talk about trends that come, go and return.",
    [
      "Flared jeans went out of fashion years ago. :: people stopped wearing them; flared = wide at the bottom",
      "Now they're making a comeback. :: becoming popular again",
      "Embroidered jackets are all the rage among students. :: extremely popular; embroidered = decorated with thread",
      "Zarina has a great sense of style. :: always knows what looks good",
      "It's a bit over the top for the office. :: too much for that place",
      "I try to steer clear of fast fashion. :: avoid; fast fashion = cheap clothes you wear a few times",
    ],
    {
      understand: [
        q("Whose jacket is popular again?", "Zarina's mum's, from the 90s :: “Mum's jacket from the 90s! It's making a comeback.”", "Aliya's :: Aliya only admires it.", "A student's :: Students like such jackets, but this one is Zarina's mum's."),
        q("What is popular with students now?", "Embroidered jackets :: “Embroidered jackets are all the rage among students now.”", "Office suits :: Nobody says that.", "Fast fashion :: Aliya avoids it."),
        q("Does Aliya buy fast fashion?", "She tries not to :: “I try to steer clear of that.”", "Yes, every week :: steer clear of = avoid.", "Only for the office :: She avoids it."),
      ],
      choose: [
        gap("Popular again!", "Vinyl records are making a ___.", "comeback :: make a comeback = become popular again.", "return :: The idiom is make a comeback.", "feedback :: = comments about your work."),
        gap("Everybody wants them.", "Big scarves are all the ___ this winter.", "rage :: all the rage = very popular.", "anger :: rage also means anger, but the idiom is all the rage.", "mode :: English says in fashion or all the rage."),
        gap("Nobody wears them now.", "Those hats went ___ fashion long ago.", "out of :: go out of fashion.", "off :: The phrase is go out of fashion.", "from :: The phrase is go out of fashion."),
        gap("You avoid it.", "I steer ___ of very cheap shoes.", "clear :: steer clear of = avoid.", "clean :: The idiom is steer clear of.", "away :: stay away from, but steer clear of."),
      ],
      build: [
        build("Announce the return of an old game.", "Board|games|are|making|a|comeback|this|year.", "make a comeback.", { also: ["This year board games are making a comeback"] }),
        build("Comment on gold shoes at a meeting. One word is extra!", "They're|a bit|over|the|top|for|a meeting.", "over the top = too much.", { extra: ["up"] }),
        build("Compliment a friend.", "You've|always|had|a great|sense|of|style.", "a sense of style."),
      ],
      fix: [
        fix("These jeans went from fashion in 2010.", ["These jeans went out of fashion in 2010."], /\bfrom fashion\b/, "Change one word into two.", "go out of fashion.", "prepositions"),
        fix("Long coats are doing a comeback.", ["Long coats are making a comeback."], /\bdoing\b/, "Change the verb.", "make a comeback.", "vocabulary"),
        fix("I steer clear from fast fashion.", ["I steer clear of fast fashion."], /\bclear from\b/, "Change the preposition.", "steer clear of.", "prepositions"),
      ],
      talk: [
        talk("What from your parents' youth is making a comeback? Do you like it?", "… went out of fashion…, but now… making a comeback.", "Crystal glasses went out of fashion when I was small, but now they're making a comeback, and I love it.", 15, /\bcomeback\b|\bfashion\b/, "Use both: … went out of fashion, but now … making a comeback.", [
          rule(/\bdoing a comeback\b/, "making a comeback", "make a comeback.", "vocabulary"),
        ]),
        talk("What is all the rage among your friends or colleagues now?", "… is / are all the rage among…", "Cold showers are all the rage among my colleagues, but I'm happy with my warm bath.", 12, /\ball the rage\b/, "Use the idiom: … is all the rage among…"),
        talk("Which trend do you steer clear of, and why?", "I try to steer clear of…", "I try to steer clear of clothes with huge logos, because I don't want to be a walking advert.", 14, /\bsteer clear of\b/, "Use the idiom: I try to steer clear of…", [rule(/\bsteer clear from\b/, "steer clear of", "steer clear of.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-08-02",
    "Today you'll learn to guess about the past and present: can't have been, must have been, may well have, that'll be.",
    [
      "It can't have been easy cooking for forty people. :: I'm sure it wasn't easy",
      "He must have been joking. :: I'm sure he was",
      "They may well have sold out by now. :: it's quite possible; sell out = sell everything",
      "You should have seen his face when he tasted it! :: it was very funny or surprising",
      "You're not supposed to eat in the museum. :: it's against the rules",
      "That'll be the delivery — I ordered lunch. :: will = I'm sure about it now",
    ],
    {
      understand: [
        q("“It can't have been easy without Grandma's help.” What does Ellie think?", "It was difficult for Tom :: can't have been = I'm sure it wasn't.", "It was very easy :: can't have been easy = it was hard.", "Grandma helped him :: without her help."),
        q("Why does the shop perhaps have no lamb?", "Tom bought it all :: “It may well have sold out of lamb — I bought it all!”", "It closed :: They only have no lamb.", "Nobody wants lamb :: Tom wanted a lot of it!"),
        q("The doorbell rings. What does Ellie say?", "She's sure it's the delivery :: “That'll be the delivery.”", "She has no idea who it is :: That'll be = I'm sure it is.", "She will order food tomorrow :: Here will is a guess about now."),
      ],
      choose: [
        gap("You're sure he wasn't serious.", "He ___ have been serious!", "can't :: can't have been = I'm sure he wasn't.", "mustn't :: mustn't = it's forbidden.", "shouldn't :: shouldn't have = it was a mistake."),
        gap("You're sure: she cried, her eyes are red.", "She must ___ crying.", "have been :: must have been = I'm sure she was.", "has been :: After must: have.", "be been :: must have been."),
        gap("It was so funny! A pity you weren't there.", "You ___ have seen the cat's face!", "should :: You should have seen… = it was amazing.", "must :: must have seen = I'm sure you saw it.", "can't :: can't have seen = I'm sure you didn't."),
        gap("The phone rings. You're waiting for your mum's call.", "That ___ be Mum.", "'ll :: will = a confident guess about now.", "'s :: That's be is wrong.", "would have :: would have be is wrong."),
      ],
      build: [
        build("Your friend walked home in a storm.", "It|can't|have|been|pleasant|walking|home|alone.", "can't have been + adjective."),
        build("The train probably left already. One word is extra!", "The train|may|well|have|left|by|now.", "may well have + third form.", { extra: ["has"] }),
        build("Remind a tourist about the rules.", "You're|not|supposed|to|take|photos|in|here.", "not supposed to = it's against the rules."),
      ],
      fix: [
        fix("It couldn't be easy for you last year.", ["It can't have been easy for you last year.", "It couldn't have been easy for you last year."], /\bcan not be\b|\bcould not be\b/, "It's about the past.", "can't have been.", "tenses"),
        fix("He must had been tired yesterday.", ["He must have been tired yesterday."], /\bmust had\b/, "Which form comes after must?", "must have + third form.", "verb_form"),
        fix("You should have saw her face!", ["You should have seen her face!"], /\bsaw\b/, "Use the third form.", "see – saw – seen.", "verb_form"),
      ],
      talk: [
        talk("Tell me about a funny reaction you saw.", "You should have seen…", "You should have seen my dad's face when his phone answered him in Korean. He must have pressed something wrong.", 15, /\bshould have seen\b/, "Start with: You should have seen…", [
          rule(/\bshould have saw\b/, "should have seen", "see – saw – seen.", "verb_form"),
        ]),
        talk("Think of your grandparents' youth. What can't have been easy? How must they have felt?", "It can't have been easy… They must have been…", "It can't have been easy living without hot water. They must have been incredibly strong and patient.", 14, /\b(can not|must|could not) have\b/, "Guess about the past: It can't have been easy… They must have been…", [
          rule(/\bmust had\b/, "must have", "must have + third form.", "verb_form"),
          rule(/\bmust (been|felt)\b/, "must have $1", "must have + third form.", "verb_form"),
        ]),
        talk("Your friend is an hour late and isn't answering. What may well have happened?", "They may well have…", "She may well have fallen asleep on the bus, or she can't have heard the phone because of the traffic.", 14, /\b(may|might|could|must|can not)( well)? have\b/, "Guess: They may well have… / They can't have…"),
      ],
    },
  ),
  lesson(
    "AD-08-03",
    "Today you'll learn the many lives of would: polite requests, refusals, guesses and complaints.",
    [
      "Would you mind if I opened the window? :: very polite; the past form, but it's about now",
      "I told her to rest, but she wouldn't listen. :: she refused to",
      "That would be Grandma's recipe, I imagine. :: my guess",
      "I would have thought it was obvious. :: I'm surprised that it isn't",
      "If only the neighbours would turn the music down. :: I really want them to do it",
      "I wish you wouldn't eat in front of the TV. :: your habit annoys me, please stop",
    ],
    {
      understand: [
        q("Did Grandma rest?", "No, she refused :: “I told Grandma to rest, but she wouldn't listen.”", "Yes, for three days :: She cooked for three days.", "Dana didn't ask her :: Dana told her to rest."),
        q("What annoys Dana about Timur?", "He eats in front of the TV :: “Timur ate in front of the TV again. I wish he wouldn't.”", "He never eats :: He eats, but in the wrong place!", "He opens the windows :: Madina wants the window open."),
        q("Does Zarina stop him?", "No, unfortunately :: “If only she would!”", "Yes, always :: If only = Dana wants it, but it doesn't happen.", "She's too busy cooking :: Grandma cooks."),
      ],
      choose: [
        gap("A polite request about yourself.", "Would you mind if I ___ early today?", "left :: Would you mind if I + past form.", "leaving :: Would you mind if I + past form.", "will leave :: No will after if here."),
        gap("The car refused to start.", "The car ___ start this morning.", "wouldn't :: = refused to.", "didn't use :: This is about old habits.", "won't :: this morning is over: the past."),
        gap("Your flatmate hums all day.", "I wish you ___ hum all the time.", "wouldn't :: wish + would = stop this habit, please.", "won't :: After wish: wouldn't.", "don't :: After wish: wouldn't."),
        gap("You really want the rain to stop.", "If only it ___ stop raining!", "would :: if only + would = I really want it.", "will :: After if only: would.", "is :: if only + would + verb."),
      ],
      build: [
        build("Ask very politely to borrow a charger.", "Would|you|mind|if|I|borrowed|your|charger?", "Would you mind if I + past form?"),
        build("Your son refused to wear a hat. One word is extra!", "I|begged|him,|but|he|wouldn't|wear|it.", "wouldn't = refused to.", { extra: ["wore"] }),
        build("Complain gently about late messages.", "I|wish|you|wouldn't|text|me|at|midnight.", "wish + wouldn't + base form."),
      ],
      fix: [
        fix("Would you mind if I will open the window?", ["Would you mind if I opened the window?"], /\bwill open\b/, "Use the past form for politeness.", "Would you mind if I + past form?", "tenses"),
        fix("I wish you don't smoke here.", ["I wish you wouldn't smoke here.", "I wish you didn't smoke here."], /\bdo not smoke\b/, "After wish go one step back.", "wish + wouldn't.", "tenses"),
        fix("I told him to stop, but he wouldn't to listen.", ["I told him to stop, but he wouldn't listen."], /\bnot to listen\b/, "One word is extra.", "wouldn't + base form.", "verb_form"),
      ],
      talk: [
        talk("You're a guest. Ask for two things very politely.", "Would you mind if I…?", "Would you mind if I charged my phone here? And would you mind if I took my shoes off?", 12, /\bwould you mind\b/, "Start with: Would you mind if I + past form?", [
          rule(/\bmind if I will (\w+)/, "mind if I …", "Would you mind if I + past form: opened, took, used.", "tenses"),
        ]),
        talk("Which habit of someone close to you would you like to change? Say it kindly.", "I wish… wouldn't… / If only… would…", "I wish my husband wouldn't leave wet towels on the bed. If only he would hang them up once!", 14, /\bwish\b|\bif only\b/, "Use both: I wish … wouldn't… If only … would…", [
          rule(/\bI wish (you|he|she|they) (?:don't|doesn't|won't|do not|does not|will not)\b/i, "I wish $1 wouldn't", "wish + wouldn't.", "tenses"),
        ]),
        talk("When did a person, a pet or a machine refuse to do what you wanted?", "I told… to…, but… wouldn't…", "I told my dog to get off the sofa, but he wouldn't move, so I sat on the floor.", 13, /\bwould not\b/, "Use wouldn't = refused: … but he wouldn't…"),
      ],
    },
  ),
  lesson(
    "AD-08-04",
    "Today you'll learn to compare generations without stereotypes.",
    [
      "In my parents' day, people stayed in one job for life. :: when my parents were young",
      "My younger cousins grew up with smartphones. :: had them as children",
      "I think the generation gap is narrowing. :: the difference is getting smaller",
      "Working from cafés is a sign of the times. :: it shows how life is now",
      "Each generation has its own music and slang. :: slang = very informal words of a group",
      "It's unfair to lump all young people together. :: treat different people as if they were the same",
    ],
    {
      understand: [
        q("What surprises Aliya about Gulnar?", "She has a popular cooking blog :: “You have a cooking blog with fifty thousand followers.”", "She has never had a phone :: Nobody had one when she was young.", "She doesn't write letters :: She wrote them in her day."),
        q("What does Gulnar think about “lazy young people”?", "It isn't true or fair :: “Nonsense. It's unfair to lump everyone together.”", "She agrees :: She says it's nonsense.", "She has no opinion :: She answers strongly."),
        q("Is the difference between generations growing, in Aliya's view?", "It may be getting smaller :: “So the generation gap is narrowing?”", "It's getting wider :: narrow = get smaller.", "There was never any difference :: There is a gap."),
      ],
      choose: [
        gap("When Grandpa was young…", "In my grandfather's ___, nobody locked the doors.", "day :: in someone's day = when they were young.", "days ago :: The phrase is in his day.", "daily :: = every day."),
        gap("The difference is getting smaller.", "The gap is ___.", "narrowing :: narrow = become smaller; the opposite is widen.", "shortening :: A gap narrows.", "lowering :: A gap narrows."),
        gap("It shows how we live now.", "Paying by phone is a sign of the ___.", "times :: a sign of the times.", "time :: The idiom has -s: the times.", "hours :: The idiom is a sign of the times."),
        gap("Don't treat them all as the same.", "Don't lump all teenagers ___.", "together :: lump together = treat as the same.", "altogether :: = completely.", "in one :: The phrasal verb is lump together."),
      ],
      build: [
        build("Remember how your grandparents met friends.", "In|their|day,|friends|simply|knocked|on|the door.", "in their day = when they were young."),
        build("Defend older people. One word is extra!", "It's|unfair|to|lump|all|pensioners|together.", "lump … together.", { extra: ["with"] }),
        build("Say that every generation worries.", "Each|generation|has|its|own|fears|and|dreams.", "each + singular verb.", { also: ["Each generation has its own dreams and fears"] }),
      ],
      fix: [
        fix("Each generation have their own slang.", ["Each generation has its own slang.", "Each generation has their own slang."], /\bgeneration have\b/, "each is singular.", "each generation has.", "third_person_s"),
        fix("Online school is a sign of the time.", ["Online school is a sign of the times."], /\bthe time$/, "One letter is missing.", "a sign of the times.", "vocabulary"),
        fix("My cousins grew with smartphones.", ["My cousins grew up with smartphones."], /\bgrew with\b/, "One small word is missing.", "grow up = become an adult.", "vocabulary"),
      ],
      talk: [
        talk("What was different in your parents' day? Was it better?", "In my parents' day, …", "In my parents' day, neighbours shared everything, from sugar to babysitting. I think they were less lonely than us.", 13, /\bday\b/, "Start with: In my parents' day, …", [
          rule(/\beach generation have\b/i, "each generation has", "each is singular.", "third_person_s"),
        ]),
        talk("Someone says: “Young people today are lazy.” (Or: “Old people don't understand technology.”) Answer.", "It's unfair to lump… together.", "It's unfair to lump all young people together. My niece studies, works at night and helps her parents.", 14, /\blump\b|\bunfair\b|\bnot all\b|\bstereotype\b/, "Push back politely: It's unfair to lump all … together."),
        talk("Is the generation gap in your family narrowing or widening? Give an example.", "I think the generation gap is…", "I think the gap is narrowing: my grandmother sends me memes, and I ask her for recipes by video.", 14, /\bnarrow|\bwiden|\bgap\b/, "Use the phrase: I think the generation gap is narrowing / widening…"),
      ],
    },
  ),
  lesson(
    "AD-08-05",
    "Today you'll learn to describe charts: rocket, slump, a slight dip, level off, in the region of.",
    [
      "Sales of plant milk have rocketed since 2020. :: grown very fast",
      "Eating out slumped in 2020. :: fell suddenly and a lot",
      "The figure now stands at roughly a third. :: is now; figure = number",
      "It's in the region of 60 per cent for people under 30. :: about",
      "There was a slight dip in 2022, but it recovered. :: a small fall; recover = go back up",
      "Since then, it has levelled off. :: stopped changing and stays the same",
    ],
    {
      understand: [
        q("What happened to home cooking in 2020?", "It grew very fast :: “Home cooking rocketed in 2020.”", "It fell :: Eating out slumped.", "It didn't change :: rocket = grow very fast."),
        q("What has home cooking done since the dip in 2022?", "It has stayed the same :: “Since then it has levelled off.”", "It has disappeared :: level off = stop changing.", "It has doubled :: level off = stop changing."),
        q("How many people under 30 order delivery?", "About 60 per cent :: “It's in the region of 60 per cent.”", "Exactly 60 per cent :: in the region of = about.", "Roughly zero :: That's Sam's joke about Grandma's generation."),
      ],
      choose: [
        gap("From 10 to 90 in a year!", "Prices have ___.", "rocketed :: = grown very fast.", "levelled off :: = stopped changing.", "dipped :: = fallen a little."),
        gap("A small fall.", "There was a ___ dip in March.", "slight :: a slight dip = a small one.", "slim :: People are slim.", "thin :: The collocation is a slight dip."),
        gap("The number at this moment.", "The figure stands ___ 40 per cent.", "at :: stand at + number.", "on :: The preposition is at.", "in :: The preposition is at."),
        gap("About a thousand.", "It's in the ___ of a thousand.", "region :: in the region of = about.", "zone :: The phrase is in the region of.", "district :: The phrase is in the region of."),
      ],
      build: [
        build("Describe bicycle sales.", "Sales|of bicycles|have|soared|since|last|spring.", "soar = grow very fast.", { also: ["Since last spring sales of bicycles have soared"] }),
        build("Describe a small fall in visitors. One word is extra!", "There|was|a|slight|dip|in|January.", "There was a slight dip.", { extra: ["slightly"], also: ["In January there was a slight dip"] }),
        build("Say that the number isn't changing now.", "The number|of|users|has|finally|levelled|off.", "level off."),
      ],
      fix: [
        fix("Sales have rocketed up to the sky since 2020 year.", ["Sales have rocketed since 2020."], /\b2020 year\b|\bto the sky\b/, "Take out the extra words: the verb already says it.", "have rocketed since 2020.", "vocabulary", "Make it short and natural."),
        fix("The figure stands on 30 per cent.", ["The figure stands at 30 per cent.", "The figure now stands at 30 per cent."], /\bstands on\b/, "Change the preposition.", "stand at + number.", "prepositions"),
        fix("Prices slumped since 2023.", ["Prices have slumped since 2023."], /\bprices slumped\b/, "since connects the past with now.", "have + third form + since.", "tenses"),
      ],
      talk: [
        talk("Think of your spending (or screen time, or coffee) over the last few years. What has rocketed?", "… has rocketed since…", "The number of coffees I drink has rocketed since we got a machine at work.", 11, /\b(rocketed|soared|climbed|risen|grown|doubled|increased|slumped|plummeted|dropped|fallen)\b/, "Use a strong verb: … has rocketed since…", [
          rule(/\bsince (\d{4}) year\b/, "since $1", "since 2020, without year.", "vocabulary"),
        ]),
        talk("Now describe a dip and what happened next.", "There was a slight dip in…, but…", "There was a slight dip in January, when I gave up coffee, but it recovered within a week.", 13, /\bdip\b|\brecovered\b|\blevelled off\b|\bleveled off\b/, "Use both: There was a slight dip in…, but it recovered."),
        talk("Where does the figure stand now, roughly?", "It now stands at… / in the region of…", "The figure now stands at roughly five cups a day, and it seems to have levelled off.", 12, /\bstands? at\b|\bregion of\b|\broughly\b/, "Give a number: The figure now stands at… / It's in the region of…", [rule(/\bstands? on (\d+|roughly|about)/, "stands at $1", "stand at + number.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-08-06",
    "Today you'll write a short report: careful numbers, comparison and a cautious conclusion.",
    [
      "According to the survey, most families still eat together at weekends. :: the survey says so",
      "A significant proportion of respondents under 30 order food online. :: a large part; respondents = people who answered",
      "Just under half of the respondents said that they rarely cook. :: a little less than 50%",
      "Compared with their grandparents, young people eat out far more. :: if we compare them",
      "It is worth noting that many young people would like to cook more. :: this fact is important",
      "It would therefore seem that family recipes are at risk. :: a careful conclusion; therefore = for this reason",
    ],
    {
      understand: [
        q("When do most families eat together?", "At weekends :: “Most families still eat together at weekends.”", "Every morning :: The survey says at weekends.", "Never :: Most families still do it."),
        q("How many people under 30 rarely cook?", "A little less than half :: “Just under half said they rarely cook.”", "More than half :: just under = a little less.", "All of them :: just under half = about 48–49%."),
        q("What does Madina conclude?", "Family recipes may be lost :: “It would therefore seem that family recipes are at risk.”", "Young people hate cooking :: “Many would like to cook more.”", "The survey is wrong :: She trusts it."),
      ],
      choose: [
        gap("Name your source.", "___ to the survey, people sleep less.", "According :: according to + source.", "Accordingly :: = for this reason.", "Agreeing :: The phrase is according to."),
        gap("49 per cent.", "Just ___ half of them agreed.", "under :: just under = a little less than.", "down :: The phrase is just under half.", "lower :: The usual phrase is just under half."),
        gap("Draw attention to a fact.", "It is worth ___ that prices are rising.", "noting :: it is worth + -ing.", "to note :: it is worth + -ing.", "note :: it is worth + -ing."),
        gap("Conclude carefully.", "It would therefore ___ that habits are changing.", "seem :: it would seem that = a careful conclusion.", "seems :: would + base form.", "look like :: The formal phrase is it would seem that."),
      ],
      build: [
        build("Report on reading.", "According|to|the survey,|most|adults|read|before|bed.", "according to + source."),
        build("Compare your class with last year's. One word is extra!", "Compared|with|last|year,|students|read|far|more.", "Compared with…, … far more.", { extra: ["than"] }),
        build("Give a careful conclusion about shops.", "It|would|therefore|seem|that|small|shops|are|disappearing.", "it would therefore seem that…"),
      ],
      fix: [
        fix("According to the survey says that most people cook.", ["According to the survey, most people cook.", "The survey says that most people cook."], /\baccording to the survey says\b/, "Two patterns are mixed. Keep one.", "According to X, + sentence.", "word_order"),
        fix("Compared their grandparents, young people cook less.", ["Compared with their grandparents, young people cook less.", "Compared to their grandparents, young people cook less."], /\bcompared their\b/, "One small word is missing.", "compared with / to.", "prepositions"),
        fix("It is worth to note that many people work at night.", ["It is worth noting that many people work at night."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
      ],
      talk: [
        talk("Ask yourself, or imagine asking 20 friends, one question (sleep, sport, food). Report the main result.", "According to… A significant proportion of…", "According to my small survey, most of my friends sleep less than seven hours. A significant proportion of them blame their phones.", 16, /\baccording to\b|\bproportion\b|\bhalf\b|\bmost\b/, "Use both: According to my survey, … A significant proportion of…", [
          rule(/\b(according to [^.,]+?) says that\b/i, "$1,", "According to X, + sentence.", "word_order"),
        ]),
        talk("Compare two groups.", "Compared with…, …", "Compared with my parents' generation, my friends walk far less, but they go to the gym more often.", 14, /\bcompared (with|to)\b/, "Start with: Compared with…, …"),
        talk("Note one interesting fact and draw a careful conclusion.", "It is worth noting that… It would therefore seem that…", "It is worth noting that parents sleep least of all. It would therefore seem that phones are not the only problem.", 16, /\bworth noting\b|\bseem\b/, "Use both: It is worth noting that… It would therefore seem that…", [rule(/\bworth to note\b/, "worth noting", "worth + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-R4-01",
    "Today you'll review topics 7–8 at the campfire: journeys, emphasis, guesses and trends.",
    [
      "It was more of an expedition than a holiday. :: a hard journey, not a rest",
      "The view is well worth getting up early for. :: definitely good enough",
      "Much as I love the city, I needed this silence. :: although I love it",
      "The guide must have walked this path a thousand times. :: I'm sure they did",
      "I told Tom to bring a coat, but he wouldn't listen. :: he refused to",
      "Visitor numbers have rocketed since the road was built. :: grown very fast",
    ],
    {
      understand: [
        q("Was the first day easy?", "No, it was hard, but the view was great :: “More of an expedition than a holiday! But the view was well worth getting up early for.”", "Yes, it was a normal holiday :: She says it wasn't.", "They saw nothing :: The view was worth it."),
        q("Why is Tom cold?", "He didn't bring a coat :: “I told Tom to bring a coat, but he wouldn't listen.”", "Erik took his coat :: Nobody took it.", "Nobody warned him :: Erik and Ellie both did."),
        q("Why does Erik keep groups small?", "There are many more visitors now :: “Visitor numbers have rocketed since the road was built.”", "Few people come :: rocket = grow fast.", "The road is closed :: The road was built."),
      ],
      choose: [
        gap("Although you love your job…", "___ as I love my job, I need a break.", "Much :: Much as I love… = although I love…", "Such :: The phrase is Much as I…", "So :: The phrase is Much as I…"),
        gap("You're sure: they know every stone.", "They must ___ this route before.", "have done :: must have + third form.", "did :: must have + third form.", "to do :: must have + third form."),
        gap("The visitors' number is huge now.", "The number has ___.", "rocketed :: = grown very fast.", "slumped :: = fallen a lot.", "wrapped :: You wrap a present."),
        gap("He refused.", "I offered him my gloves, but he ___ take them.", "wouldn't :: = refused to.", "mustn't :: = it's forbidden.", "needn't :: = it isn't necessary."),
      ],
      build: [
        build("Remind Tom about your warning.", "I|did|tell|you|to|pack|warm|socks!", "did + base form = emphasis."),
        build("Praise a hot spring. One word is extra!", "The spring|is|well|worth|walking|two hours|for.", "worth + -ing … for.", { extra: ["to"] }),
        build("Compare the bus ride with an adventure film.", "It|was|more|of|an adventure|than|a bus ride.", "more of a … than a …"),
      ],
      fix: [
        fix("The view is well worth to get up early for.", ["The view is well worth getting up early for."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
        fix("The guide must walked here many times before.", ["The guide must have walked here many times before."], /\bmust walked\b/, "One word is missing.", "must have + third form.", "verb_form"),
        fix("I did warned you about the cold.", ["I did warn you about the cold."], /\bdid warned\b/, "did already shows the past.", "did + base form.", "verb_form"),
      ],
      talk: [
        talk("Tell a campfire story about your hardest trip.", "It was more of a… than a… Try as I might, …", "It was more of a battle than a hike. Try as I might, I couldn't keep up with my grandfather.", 15, /\bmore of an?\b|\btry as\b|\bmuch as\b/, "Use both: It was more of a … than a … Try as I might, …"),
        talk("Somebody in the group didn't listen to good advice. What happened?", "I told… to…, but… wouldn't listen.", "I told my friend to wear proper boots, but she wouldn't listen. You should have seen her white trainers!", 14, /\bwould not\b|\bdid (warn|tell)\b|\bshould have seen\b/, "Use both: I told … to…, but … wouldn't listen."),
        talk("How has tourism in your region changed? Is it a good thing?", "… have rocketed since… This inevitably leads to…", "Visitor numbers have rocketed since the new airport opened. This inevitably leads to higher prices, but also to more jobs.", 15, /\b(rocketed|soared|grown|slumped|changed|increased)\b|\bleads? to\b/, "Use both: … have rocketed since… This inevitably leads to…"),
      ],
    },
  ),
];
