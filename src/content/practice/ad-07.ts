import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 7 «On the Road». */
export const AD_07 = [
  lesson(
    "AD-07-01",
    "Today you'll learn to choose the right word for a journey: a trek, an expedition, a whistle-stop tour.",
    [
      "It was more of a pilgrimage than a holiday. :: pilgrimage = a journey to a holy or very special place",
      "We went on an expedition to the glacier. :: expedition = a planned journey with a purpose",
      "It was a whistle-stop tour of three cities in four days. :: many places in very little time",
      "Erik is a seasoned traveller. :: seasoned = with a lot of experience",
      "The station was absolutely heaving. :: extremely crowded (informal)",
      "Stop whingeing about the heat — we're nearly there. :: whinge = complain in an annoying way (informal)",
    ],
    {
      understand: [
        q("What was the tour like for some guests?", "A journey to a special, holy place :: “More of a pilgrimage than a holiday for some guests.”", "A beach holiday :: They went to Turkistan.", "A business trip :: Nobody mentions work."),
        q("Was it a slow, relaxed tour?", "No, three cities in four days :: “A whistle-stop tour of three cities in four days.”", "Yes, one city a week :: whistle-stop = very fast.", "Yes, they stayed in Shymkent :: They saw three cities."),
        q("What did one guest do?", "Complained about the heat :: “One guy kept whingeing about the heat.”", "Got lost at the station :: The station was only crowded.", "Left the tour :: He only complained."),
      ],
      choose: [
        gap("You walked for five days over the mountains.", "We went on a five-day ___.", "trek :: trek = a long, hard walk.", "voyage :: voyage = a long journey by sea or in space.", "travel :: travel isn't used with a: a trip, a journey."),
        gap("She has been to sixty countries.", "She's a ___ traveller.", "seasoned :: = with a lot of experience.", "seasonal :: = only at one time of the year.", "salted :: seasoned food has salt, but the word is seasoned."),
        gap("You couldn't move in the bazaar.", "The bazaar was absolutely ___.", "heaving :: = extremely crowded (informal).", "heavy :: Your bags were heavy.", "crowding :: The adjective is crowded."),
        gap("Compare: one word fits better.", "It was more ___ a business trip than a holiday.", "of :: more of a … than a …", "than :: than comes later: more of a … than a …", "as :: The pattern is more of a … than a …"),
      ],
      build: [
        build("Describe a very fast tour.", "We|had|a whistle-stop|tour|of|the old|town.", "a whistle-stop tour of."),
        build("Your camping trip was really hard. One word is extra!", "It|was|more|of|a test|than|a holiday.", "more of a … than a …", { extra: ["as"] }),
        build("Ask a friend to stop complaining.", "Stop|whingeing|about|the rain|and|enjoy|the view.", "stop + -ing."),
      ],
      fix: [
        fix("We had a great travel to Turkistan.", ["We had a great trip to Turkistan.", "We had a great journey to Turkistan."], /\btravel\b/, "travel isn't used with a. Which noun do you need?", "a trip / a journey.", "vocabulary"),
        fix("It was more a pilgrimage than holiday.", ["It was more of a pilgrimage than a holiday."], /\bthan holiday\b/, "Two small words are missing.", "more of a … than a …", "articles"),
        fix("Stop to whinge about the heat!", ["Stop whingeing about the heat!"], /\bstop to\b/, "Change the form after stop.", "stop + -ing = end it.", "verb_form"),
      ],
      talk: [
        talk("Describe a trip that wasn't really a holiday. What was it?", "It was more of a… than a…", "Our visit to my wife's family was more of an exam than a holiday, but I passed it.", 13, /\bmore of an?\b/, "Use the pattern: It was more of a … than a …", [
          rule(/\ba (great|long|nice|good|short|wonderful|interesting) travel\b(?! \w)/, "a $1 trip", "a trip / a journey, not a travel.", "vocabulary"),
        ]),
        talk("Have you ever been on a whistle-stop tour? What did you see, and what did you miss?", "It was a whistle-stop tour of…", "It was a whistle-stop tour of four cities in three days, and I only remember the bus windows.", 13, /\bwhistle stop\b|\btour\b|\bcities\b|\bdays\b/, "Use the phrase: It was a whistle-stop tour of…"),
        talk("Who among your friends is a seasoned traveller? And who whinges all the way?", "… is a seasoned traveller, but…", "My aunt is a seasoned traveller, but her husband starts whingeing before they've left the house.", 12, /\bseasoned\b|\bwhing/, "Use both: … is a seasoned traveller, but … keeps whingeing."),
      ],
    },
  ),
  lesson(
    "AD-07-02",
    "Today you'll learn travel phrasal verbs: see off, drop off, stop by, run out of, run into.",
    [
      "Could you drop me off at the station? :: take me there by car and leave me",
      "The whole family came to see me off at the airport. :: came to say goodbye",
      "I'll stop by your place on my way home. :: make a short visit",
      "We ran out of water halfway up the mountain. :: there was no water left",
      "Guess who we ran into in Turkistan? My old teacher! :: ran into = met by chance",
      "One guest walked out on the tour after an hour. :: left suddenly, often because they were angry",
    ],
    {
      understand: [
        q("What does Ellie ask Tom to do on Friday?", "Drive her to the airport :: “Could you drop me off at the airport?”", "Fly with her :: He'll only take her there.", "Buy her a ticket :: She asks for a lift."),
        q("What went wrong last time?", "The car had no petrol :: “We ran out of petrol halfway to the airport.”", "They missed the plane :: Nobody says that.", "They lost the keys :: They had no petrol."),
        q("Why will Tom go to her flat?", "To water the plants :: “Will you stop by my flat to water the plants?”", "To meet the landlord :: They met the old landlord at the airport.", "To collect her bags :: It's about the plants."),
      ],
      choose: [
        gap("Your friends waved goodbye on the platform.", "They came to see me ___.", "off :: see someone off = go with them to say goodbye.", "out :: see someone out = walk with a guest to the door.", "away :: The phrasal verb is see off."),
        gap("There's no milk left.", "We've run ___ milk.", "out of :: run out of = have none left.", "from :: You run from a dog.", "off :: The phrasal verb is run out of."),
        gap("You met your dentist by chance on the beach.", "I ran ___ my dentist on the beach!", "into :: run into = meet by chance.", "over :: Oh no! run over = hit with a car.", "after :: run after = chase."),
        gap("A short visit on the way.", "I'll stop ___ on my way to the gym.", "by :: stop by = visit for a short time.", "up :: stop up = close a hole.", "down :: The phrasal verb is stop by."),
      ],
      build: [
        build("Ask your brother for a lift.", "Could|you|drop|the kids|off|at|the pool?", "drop + person + off.", { also: ["Could you drop off the kids at the pool"] }),
        build("Tell about a problem in the desert. One word is extra!", "We|ran|out|of|petrol|near|the canyon.", "run – ran – run.", { extra: ["from"], also: ["Near the canyon we ran out of petrol"] }),
        build("You met an old classmate by chance.", "I|ran|into|an old|classmate|at|the border.", "run into = meet by chance.", { also: ["At the border I ran into an old classmate"] }),
      ],
      fix: [
        fix("My parents came to see off me.", ["My parents came to see me off."], /\boff me\b/, "Where does the pronoun go?", "see me off: the pronoun in the middle.", "word_order"),
        fix("We ran out from water.", ["We ran out of water."], /\bout from\b/, "Change one word.", "run out of.", "prepositions"),
        fix("I runned into my old boss yesterday.", ["I ran into my old boss yesterday."], /\brunned\b/, "This verb is irregular.", "run – ran – run.", "verb_form"),
      ],
      talk: [
        talk("Who usually sees you off when you travel? What do they always say or give you?", "… comes to see me off…", "My grandmother always comes to see me off, and she gives me enough bread for the whole train.", 13, /\bsees? (me|us|him|her) off\b|\bseeing (me|us) off\b|\bsaw (me|us) off\b/, "Use the phrasal verb: … comes to see me off…", [
          rule(/\bsee off (me|us|him|her|them)\b/, "see $1 off", "The pronoun goes in the middle.", "word_order"),
        ]),
        talk("What did you run out of at the worst moment?", "We ran out of… halfway…", "We ran out of nappies halfway to Balkhash, and the only shop for miles sold fish.", 13, /\b(ran|run|running) out of\b/, "Use the phrase: We ran out of… halfway…", [rule(/\bran out (?:from|with) /, "ran out of ", "run out of.", "prepositions")]),
        talk("Who have you run into in a completely unexpected place?", "Guess who I ran into in…?", "Guess who I ran into in Istanbul? My neighbour from the fifth floor, with the same guidebook!", 13, /\b(ran|run|bumped) into\b/, "Start with: Guess who I ran into in…?"),
      ],
    },
  ),
  lesson(
    "AD-07-03",
    "Today you'll learn to give travel advice with -ing: well worth getting up for, no use complaining, a waste of time queuing.",
    [
      "It's no use complaining about the weather. :: it won't help",
      "The sunrise is well worth getting up early for. :: it's really good enough to get up early",
      "It's pointless taking a car in the old town. :: there's no reason to do it",
      "It was a nightmare finding somewhere to park. :: it was extremely difficult",
      "It's a waste of time queuing for the cable car at noon. :: queue = stand in a line and wait",
      "It felt strange being back in my home town. :: I had a strange feeling there",
    ],
    {
      understand: [
        q("What does Tom promise about the sunrise?", "You won't be sorry you got up early :: “The sunrise is well worth getting up early for.”", "It's too early to see it :: well worth = definitely good enough.", "You can see it from the car :: He doesn't say that."),
        q("Why shouldn't Linda take a car in the centre?", "Parking is very hard :: “It was a nightmare finding somewhere to park.”", "Cars are banned there :: He talks about parking.", "Petrol is expensive :: He talks about parking."),
        q("When should she go to the cable car?", "Early :: “It's a waste of time queuing at noon. Go early.”", "At noon :: Then there's a long queue.", "Never :: Tom only says to go early."),
      ],
      choose: [
        gap("It won't help.", "It's no use ___ to the driver.", "shouting :: it's no use + -ing.", "to shout :: it's no use + -ing.", "shout :: it's no use + -ing."),
        gap("The museum is really good.", "It's ___ worth visiting.", "well :: well worth = definitely worth.", "good :: The adverb is well.", "very :: The phrase is well worth."),
        gap("The view is so good that you should climb up there.", "The view is worth climbing up ___.", "for :: climb up for the view: the preposition stays at the end.", "it :: The view is already named; we need for.", "to :: You climb up for the view."),
        gap("A bad idea at noon.", "It's a waste of time ___ in the sun.", "queuing :: a waste of time + -ing.", "queue :: a waste of time + -ing.", "queued :: a waste of time + -ing."),
      ],
      build: [
        build("Praise a small café far away.", "Their|soup|is|well|worth|driving|an hour|for.", "worth + -ing … for."),
        build("Advise a tourist about taxis. One word is extra!", "It's|pointless|taking|a taxi|in|the rush|hour.", "it's pointless + -ing.", { extra: ["take"] }),
        build("Remember a terrible search.", "It|was|a nightmare|finding|a hotel|in|August.", "a nightmare + -ing.", { also: ["In August it was a nightmare finding a hotel"] }),
      ],
      fix: [
        fix("It's no use to complain about the noise.", ["It's no use complaining about the noise.", "It is no use complaining about the noise."], /\buse to\b/, "Change the form after no use.", "it's no use + -ing.", "verb_form"),
        fix("The lake is well worth to visit.", ["The lake is well worth visiting.", "The lake is well worth a visit."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
        fix("The sunrise is worth getting up early.", ["The sunrise is worth getting up early for.", "The sunrise is well worth getting up early for."], /\bearly$/, "You get up early… what for? Add one word at the end.", "worth getting up for.", "prepositions"),
      ],
      talk: [
        talk("What in your region is well worth getting up early (or driving far) for?", "… is well worth …ing for.", "The singing dunes are well worth driving four hours for, especially if you get there before sunset.", 13, /\bworth \w+ing\b/, "Use the pattern: … is well worth …ing for.", [
          rule(/\bworth to (\w+)/, "worth {$1:ing}", "worth + -ing.", "verb_form"),
        ]),
        talk("A friend is visiting your city. What is pointless or a waste of time?", "It's pointless …ing… / It's a waste of time …ing…", "It's pointless renting a car here, and it's a waste of time queuing at that famous café.", 13, /\bpointless\b|\bwaste of time\b|\bno use\b/, "Warn your friend: It's a waste of time …ing…", [rule(/\bno use to (\w+)/, "no use {$1:ing}", "it's no use + -ing.", "verb_form")]),
        talk("How did it feel being back in a place from your past?", "It felt strange being…", "It felt strange being back in my old school. The desks were tiny, and the smell was exactly the same.", 14, /\bfelt\b.*\w+ing\b|\bstrange\b/, "Start with: It felt strange being back in…"),
      ],
    },
  ),
  lesson(
    "AD-07-04",
    "Today you'll learn to add drama and emphasis: Strange as it may seem…, Try as I might…, I do love this place.",
    [
      "Strange as it may seem, I prefer trains to planes. :: = although it seems strange",
      "Much as I love the mountains, I need a beach sometimes. :: = although I love them very much",
      "Try as I might, I couldn't sleep in the tent. :: = although I tried very hard",
      "I did warn you about the altitude! :: did makes it stronger; altitude = how high a place is",
      "I do love this place — it's so peaceful. :: do = I really love it",
      "The thing that struck me most was the silence. :: what surprised or impressed me most",
    ],
    {
      understand: [
        q("Did Tom sleep well?", "No, although he tried :: “Try as I might, I couldn't sleep.”", "Yes, like a baby :: He couldn't sleep.", "He didn't try to sleep :: Try as I might = I tried hard."),
        q("Had Erik told him about the cold?", "Yes :: “I did warn you about the cold nights!” — “You did.”", "No, he forgot :: did warn = he really warned him.", "No, he said it was warm :: He warned Tom."),
        q("What impressed Tom most?", "The silence :: “The thing that struck me most was the silence.”", "The stars :: Erik asks about them, but Tom names the silence.", "The food :: Nobody mentions it."),
      ],
      choose: [
        gap("= Although it seems odd…", "Odd ___ it may sound, I enjoy airports.", "as :: Adjective + as + subject + verb.", "like :: The pattern uses as.", "than :: The pattern uses as."),
        gap("= Although I like him a lot…", "___ as I like him, I can't travel with him.", "Much :: Much as I like… = although I like…", "Many :: The phrase is Much as I…", "More :: The phrase is Much as I…"),
        gap("You really told them, but they didn't listen.", "I ___ tell you to bring boots!", "did :: did + base form = emphasis.", "was :: was tell is wrong.", "have :: have + third form."),
        gap("It impressed you most.", "The thing that ___ me most was their kindness.", "struck :: strike – struck: strongly impress.", "stroke :: The past of strike is struck.", "strike :: The verb was is past: struck."),
      ],
      build: [
        build("You tried hard to start the fire.", "Try|as|I|might,|I|couldn't|light|the fire.", "Try as I might, …"),
        build("Say with feeling that you love trains. One word is extra!", "I|do|love|sleeping|on|night|trains.", "do + base form = emphasis.", { extra: ["does"] }),
        build("Admit something unusual.", "Strange|as|it|may|seem,|I|love|rainy|holidays.", "Strange as it may seem, …"),
      ],
      fix: [
        fix("Strange as it may seems, I like winter hikes.", ["Strange as it may seem, I like winter hikes."], /\bmay seems\b/, "Look at the form after may.", "may + base form.", "verb_form"),
        fix("I did warned you!", ["I did warn you!"], /\bdid warned\b/, "did already shows the past.", "did + base form.", "verb_form"),
        fix("Much as I love the sea, but I can't swim.", ["Much as I love the sea, I can't swim."], /\bbut\b/, "One word is extra.", "Much as I…, … (no but).", "word_order"),
      ],
      talk: [
        talk("What do you like (or hate) about travelling that surprises other people?", "Strange as it may seem, I…", "Strange as it may seem, I love long delays at the airport, because I can finally read in peace.", 13, /\bas it may\b/, "Start with: Strange as it may seem, I…", [
          rule(/\bas it may (seems|sounds)\b/, "as it may seem / sound", "may + base form.", "verb_form"),
          rule(/\b(Much as I \w+ [^.,]+), but\b/i, "$1,", "Much as I…, … (no but).", "word_order"),
        ]),
        talk("What couldn't you do on a trip, however hard you tried?", "Try as I might, I couldn't…", "Try as I might, I couldn't put the tent back into its bag. It's still on my balcony.", 13, /\btry as\b/, "Start with: Try as I might, I couldn't…"),
        talk("Defend a place that others call boring. Use do for emphasis.", "I do love… The thing that struck me most was…", "I do love the steppe. The thing that struck me most was the sky: you can see the weather coming.", 14, /\bdo (love|like|enjoy|miss|think|understand)\b|\bstruck me\b/, "Use both: I do love… The thing that struck me most was…"),
      ],
    },
  ),
  lesson(
    "AD-07-05",
    "Today you'll learn formal phrases for a presentation: a detrimental effect on, of mutual benefit to, with a view to.",
    [
      "Mass tourism can have a detrimental effect on the lakes. :: detrimental = harmful (formal)",
      "Small eco-tours are of mutual benefit to visitors and villages. :: good for both sides",
      "This inevitably leads to more rubbish on the trails. :: inevitably = it can't be avoided",
      "We limit groups to twelve people with a view to protecting the trails. :: in order to protect them",
      "By and large, visitors are respectful. :: in general",
      "To a great extent, it depends on the guides. :: mostly",
    ],
    {
      understand: [
        q("What is the problem with mass tourism?", "It harms the lakes :: “Mass tourism can have a detrimental effect on the lakes.”", "It's too cheap :: Erik talks about nature.", "It's boring :: Erik talks about nature."),
        q("Why do they take only twelve people?", "To protect the trails :: “…with a view to protecting the trails.”", "The bus is small :: He gives another reason.", "Nobody wants to come :: He gives another reason."),
        q("Who is good for whom?", "Small tours help both guests and villages :: “Small tours are of mutual benefit to visitors and villages.”", "Only the company wins :: mutual = for both sides.", "Only visitors win :: mutual = for both sides."),
      ],
      choose: [
        gap("Harmful for sleep.", "Screens have a detrimental effect ___ sleep.", "on :: an effect on something.", "for :: The preposition is on.", "to :: The preposition is on."),
        gap("The purpose, formally.", "We met with a view to ___ the contract.", "signing :: with a view to + -ing.", "sign :: Here to is a preposition: + -ing.", "signed :: with a view to + -ing."),
        gap("In general.", "By and ___, the guests were happy.", "large :: by and large = in general.", "big :: The phrase is by and large.", "long :: The phrase is by and large."),
        gap("Good for both sides.", "The deal is of ___ benefit.", "mutual :: = for both sides.", "common :: We say common interests, but mutual benefit.", "double :: The collocation is mutual benefit."),
      ],
      build: [
        build("Warn about the results of cheap flights.", "Cheap|flights|inevitably|lead|to|crowded|beaches.", "inevitably lead to + noun."),
        build("Explain formally why the lake is closed. One word is extra!", "It|was|closed|with|a view|to|saving|the fish.", "with a view to + -ing.", { extra: ["save"] }),
        build("Say what success mostly depends on.", "To|a great|extent,|success|depends|on|the team.", "depend on.", { also: ["Success depends on the team to a great extent"] }),
      ],
      fix: [
        fix("Noise has a detrimental effect for animals.", ["Noise has a detrimental effect on animals."], /\beffect for\b/, "Change the preposition.", "an effect on.", "prepositions"),
        fix("We limit groups with a view to protect the trails.", ["We limit groups with a view to protecting the trails.", "We limit groups to protect the trails.", "We limit groups in order to protect the trails."], /\bview to protect\b/, "Here to is a preposition.", "with a view to + -ing.", "verb_form"),
        fix("In great extent, it depends on the weather.", ["To a great extent, it depends on the weather.", "To a large extent, it depends on the weather."], /\bin great\b/, "Change the preposition and add an article.", "to a great extent.", "prepositions"),
      ],
      talk: [
        talk("Present a problem in your region (tourism, traffic, rubbish) formally.", "… can have a detrimental effect on… This inevitably leads to…", "Heavy traffic can have a detrimental effect on children's health. This inevitably leads to more illness in winter.", 14, /\beffect on\b|\bleads? to\b/, "Use both: … has a detrimental effect on… This inevitably leads to…", [
          rule(/\b(a (?:\w+ )?(?:effect|impact)) (?:for|to) (the|our|children|people|animals|nature|health)\b/, "$1 on $2", "an effect on.", "prepositions"),
        ]),
        talk("Offer a solution and explain its purpose.", "We should… with a view to …ing", "The city should close two streets on Sundays with a view to giving families a safe place to cycle.", 14, /\bwith a view to\b/, "Use the phrase: … with a view to …ing", [rule(/\bwith a view to (protect|make|give|save|reduce|help|improve|create|build|get|keep)\b/, "with a view to {$1:ing}", "with a view to + -ing.", "verb_form")]),
        talk("Generalise: how do people in your city behave towards nature? What does it depend on?", "By and large, … To a great extent, it depends on…", "By and large, people are careful. To a great extent, it depends on what children see at home.", 14, /\bby and large\b|\bextent\b|\bon the whole\b/, "Use both: By and large, … To a great extent, it depends on…"),
      ],
    },
  ),
  lesson(
    "AD-07-06",
    "Today you'll write about a hidden gem so that readers want to pack a bag.",
    [
      "Tucked away in the mountains lies a tiny village. :: tucked away = in a quiet, hidden place; the verb comes before the village",
      "Whether you're a keen hiker or just want peace and quiet, you'll love it. :: it's good for both; keen = enthusiastic",
      "No trip to Shymkent would be complete without trying the local bread. :: you must try it",
      "If it's silence you're after, this is the place. :: be after = look for, want",
      "Be warned: the road is narrow and winding. :: winding = with many turns",
      "Take it from me: you'll want to come back. :: believe me, I know",
    ],
    {
      understand: [
        q("What is Dana's hidden gem?", "A small mountain village :: “Tucked away in the mountains lies a tiny village.”", "A big hotel :: It's a tiny village.", "A city park :: It's in the mountains."),
        q("Who will like the place?", "Both hikers and people who want to rest :: “Whether you're a keen hiker or just want peace and quiet…”", "Only hikers :: whether … or … = both.", "Only gardeners :: The gardens are just part of the view."),
        q("What does Dana warn readers about?", "The road :: “Be warned: the road is narrow and winding.”", "The prices :: She talks about the road.", "The dogs :: She talks about the road."),
      ],
      choose: [
        gap("Open with the place.", "Hidden behind the bazaar ___ a tiny teahouse.", "lies :: Place first → verb → subject.", "it lies :: No it: the subject is the teahouse.", "does lie :: Here the verb stands alone before the subject."),
        gap("Good for both types of people.", "___ you love history or food, you'll be happy here.", "Whether :: whether … or …", "If :: For two options with or: whether.", "Either :: either … or … joins two things; here we need whether."),
        gap("They want adventure.", "If it's adventure you're ___, go in spring.", "after :: be after = look for, want.", "for :: You look for adventure, but you're after it.", "behind :: be after = want."),
        gap("Give a friendly warning.", "Be ___: the nights are cold.", "warned :: Be warned = I'm warning you.", "warning :: The phrase is Be warned.", "warn :: The phrase is Be warned."),
      ],
      build: [
        build("Open an article about a lake.", "Tucked|away|in|the forest|lies|a silent|lake.", "Place + verb + subject."),
        build("Name the thing nobody should miss. One word is extra!", "No|visit|would|be|complete|without|tasting|the cheese.", "without + -ing.", { extra: ["taste"] }),
        build("Give a personal promise.", "Take|it|from|me:|the climb|is|worth|it.", "Take it from me = believe me."),
      ],
      fix: [
        fix("Tucked away in the hills it lies a small museum.", ["Tucked away in the hills lies a small museum."], /\bit lies\b/, "One word is extra.", "Place + lies + subject.", "word_order"),
        fix("No trip would be complete without try the plov.", ["No trip would be complete without trying the plov."], /\bwithout try\b/, "Change the form after without.", "without + -ing.", "verb_form"),
        fix("If you're a hiker or just want to rest, both people will love it.", ["Whether you're a hiker or just want to rest, you'll love it."], /\bboth people\b/, "Start with Whether, and speak to the reader: you'll…", "Whether you're … or …, you'll love it.", "word_order"),
      ],
      talk: [
        talk("Write the opening of a travel piece about a hidden gem near you.", "Tucked away in… lies…", "Tucked away behind the old railway station lies a tiny bakery with the best honey cake in town.", 14, /\btucked away\b|\bhidden\b|\blies\b/, "Open like this: Tucked away in… lies…", [
          rule(/\b(Tucked away [^.,]+?),? it lies\b/i, "$1 lies", "Place + lies + subject.", "word_order"),
        ]),
        talk("Who is it for, and what must they try?", "Whether you're… or… No trip would be complete without…", "Whether you're a tired student or a food lover, you'll feel at home. No visit would be complete without trying the cherry tea.", 18, /\bwhether\b|\bcomplete without\b/, "Use both: Whether you're … or …, … No trip would be complete without …ing", [rule(/\bcomplete without (try|taste|see|visit|eat|drink|climb|walk)\b/, "complete without {$1:ing}", "without + -ing.", "verb_form")]),
        talk("Finish with a warning and a promise.", "Be warned: … But take it from me: …", "Be warned: there are only five chairs. But take it from me: you won't want to leave.", 14, /\bbe warned\b|\bfrom me\b/, "Use both: Be warned: … But take it from me: …"),
      ],
    },
  ),
];
