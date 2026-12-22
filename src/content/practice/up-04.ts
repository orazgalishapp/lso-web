import { build, fix, gap, lesson, q, noWill, rule, talk } from "./make";

/** Upper-Intermediate, topic 4 «On the Road». */
export const UP_04 = [
  lesson(
    "UP-04-01",
    "Today you'll learn to recommend places to stay and visit, and to explain who they are ideal for.",
    [
      "We're staying in a yurt camp by the lake. :: by = next to",
      "It's off the beaten track. :: far from the places where all the tourists go",
      "The views are breathtaking. :: so beautiful that you can't speak",
      "It's ideal for people who love hiking. :: ideal for = perfect for",
      "I'd go for a guesthouse rather than a big hotel. :: I'd choose the first, not the second",
      "It's a bit touristy, but it's worth it. :: touristy = too many tourists",
    ],
    {
      understand: [
        q("What does Erik like about Kolsai Lakes?", "The views, and that it's good for hikers :: “The views are breathtaking. It's ideal for people who love hiking.”", "The big hotels :: They talk about yurts and guesthouses.", "It's easy to get to :: It's off the beaten track."),
        q("Why does Dana suggest a guesthouse?", "Some tourists want comfort :: “But some tourists want comfort.”", "It's cheaper :: Nobody talks about money.", "The yurt camp is closed :: She talks about comfort."),
        q("What does Dana think about Charyn Canyon?", "There are many tourists, but you should go :: “It's a bit touristy now, but it's worth it.”", "It's empty :: touristy = many tourists.", "It isn't worth the trip :: She says it's worth it."),
      ],
      choose: [
        gap("No buses, no crowds, no souvenir shops.", "The village is off the ___ track.", "beaten :: off the beaten track = far from the tourist places.", "broken :: The idiom is off the beaten track.", "tourist :: The idiom is off the beaten track."),
        gap("Who should go there?", "It's ideal ___ families with small children.", "for :: ideal for someone.", "to :: The preposition is for.", "of :: The preposition is for."),
        gap("Choose the train, not the plane.", "I'd take the train ___ fly.", "rather than :: = and not.", "instead :: instead of + -ing.", "better than :: The phrase is rather than."),
        gap("It's expensive, but you won't regret it.", "It costs a lot, but it's ___ it.", "worth :: worth it = good enough for the money or time.", "worthy :: The phrase is it's worth it.", "cost :: The phrase is it's worth it."),
      ],
      build: [
        build("Recommend a quiet place.", "The lake|is|ideal|for|people|who|need|silence.", "ideal for people who + verb."),
        build("Choose a tent, not a hotel. One word is extra!", "I'd|go for|a tent|rather|than|a hotel.", "rather than.", { extra: ["instead"] }),
        build("Be honest about a famous place.", "It|gets|crowded|in summer,|but|it's|worth it.", "First the minus, then but it's worth it.", { also: ["In summer it gets crowded but it's worth it"] }),
      ],
      fix: [
        fix("It's ideal for people who loves hiking.", ["It's ideal for people who love hiking."], /\bpeople who loves\b/, "people = they.", "people who love, a person who loves.", "third_person_s"),
        fix("The view is very breathtaking.", ["The view is absolutely breathtaking.", "The view is breathtaking.", "The view is truly breathtaking."], /\bvery breathtaking\b/, "It's already a very strong word.", "Strong adjectives: absolutely, not very.", "vocabulary"),
        fix("It's worth to visit in autumn.", ["It's worth visiting in autumn."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
      ],
      talk: [
        talk("Recommend a place in your country that is off the beaten track.", "What can you see there? Where can you stay?", "I'd recommend Lake Markakol. It's really off the beaten track, and you can stay in a small guesthouse by the water.", 14, /\bbeaten track\b|\brecommend\b|\bstay\b/, "Use the idiom: … is really off the beaten track."),
        talk("Who is it ideal for, and who might not like it?", "It's ideal for people who…", "It's ideal for people who love silence, but teenagers might get bored without the internet.", 11, /\bideal for\b/, "Use the phrase: It's ideal for people who…", [
          rule(/\bpeople who (loves|likes|wants|needs|enjoys|has)\b/, "people who …", "people = they: people who love, want, have.", "third_person_s"),
          rule(/\bideal to (people|families|couples|children|those)\b/, "ideal for $1", "ideal for someone.", "prepositions"),
        ]),
        talk("Hotel, guesthouse or tent: what would you go for, and why?", "I'd go for… rather than…", "I'd go for a guesthouse rather than a big hotel, because the owners always know the best places.", 12, /\brather than\b|\bgo for\b/, "Choose one: I'd go for … rather than …"),
      ],
    },
  ),
  lesson(
    "UP-04-02",
    "Today you'll learn to use three future forms for plans: what will be in progress, what will be finished and for how long.",
    [
      "This time tomorrow, we'll be flying to Turkistan. :: in the middle of the action",
      "By Friday, Erik will have booked all the guides. :: finished before Friday",
      "By June, I'll have been working here for a year. :: how long, up to that moment",
      "Will you be using the van tomorrow? :: a polite question about plans",
      "We won't have finished by then. :: not ready at that time",
    ],
    {
      understand: [
        q("When will the guides be booked?", "Before Friday comes :: “By Friday I'll have booked all the guides.”", "On Saturday :: By Friday = Friday at the latest.", "They're already booked :: Erik still has to do it."),
        q("Why does Dana ask about the van?", "She needs it herself :: “Will you be using the van tomorrow morning?” is a polite way to ask for it.", "It's broken :: Erik says “No, take it.”", "She wants to sell it :: Nothing like that is said."),
        q("What won't be ready by June?", "The new website :: “We won't have finished the new website by then, though!”", "The tour :: It starts tomorrow.", "Dana's contract :: She'll have worked there for a year."),
      ],
      choose: [
        gap("Your flight is 10:00–14:00. It's about noon.", "At noon I ___ over the Caspian Sea.", "'ll be flying :: In the middle of the flight.", "'ll have flown :: At noon the flight isn't finished.", "fly :: We need the middle of an action."),
        gap("You started in May 2022. It's about May next year.", "By May I ___ here for five years.", "'ll have been living :: How long, up to a future moment.", "'ll be living :: For how long up to a moment: will have been.", "live :: by + future time needs will have."),
        gap("The film ends at 9, your friend comes at 10.", "By the time you arrive, the film ___.", "will have ended :: Finished before you arrive.", "will be ending :: It ends an hour earlier.", "ends :: by the time + future: will have."),
        gap("You need your brother's car. Ask softly.", "___ the car on Sunday?", "Will you be using :: Polite: just asking about plans.", "Will you have used :: This asks if it'll be finished.", "Do you using :: The form is wrong."),
      ],
      build: [
        build("Imagine tomorrow at this time on holiday.", "This time|tomorrow|I'll|be|lying|by the pool.", "I'll be + -ing.", { also: ["I'll be lying by the pool this time tomorrow"] }),
        build("Count your years of marriage in July. One word is extra!", "By July|we'll|have|been|married|for|ten years.", "for + how long.", { extra: ["since"], also: ["We'll have been married for ten years by July"] }),
        build("Warn the client that it won't be ready.", "We|won't|have|finished|the report|by|noon.", "won't have + third form.", { also: ["By noon we won't have finished the report"] }),
      ],
      fix: [
        fix("By June I will work here for a year.", ["By June I will have been working here for a year.", "By June I'll have been working here for a year.", "By June I'll have worked here for a year.", "By June I will have worked here for a year."], /\bwill work\b/, "How long, up to June? Use will have…", "will have been working for a year.", "tenses"),
        fix("This time tomorrow we'll flying to Rome.", ["This time tomorrow we'll be flying to Rome.", "This time tomorrow we will be flying to Rome."], /\bwill flying\b/, "One small word is missing.", "will be + -ing.", "verb_form"),
        fix("By Friday I'll have book the hotel.", ["By Friday I'll have booked the hotel.", "By Friday I will have booked the hotel."], /\bhave book\b/, "Use the third form.", "will have + third form.", "verb_form"),
      ],
      talk: [
        talk("What will you be doing this time on Saturday?", "Imagine the exact moment.", "This time on Saturday I'll be driving to the mountains with my best friends.", 8, /\bwill be \w+ing\b/, "Imagine it: I'll be …ing.", [rule(/\b(I'll|we'll|I will|we will) (?!bring|sing|ring)(\w+ing)\b/, "$1 be $2", "will be + -ing.", "verb_form")]),
        talk("What will you have finished by the end of the month?", "And what won't you have finished?", "By the end of the month I'll have passed my exam, but I won't have finished my project.", 12, /\bwill (not )?have\b/, "By that time: I'll have… / I won't have…"),
        talk("How long will you have been doing your job, hobby or English by next summer?", "By next summer, I'll have been …ing for…", "By next summer I'll have been learning English for three years.", 9, /\bwill have been\b/, "Count the time: By next summer I'll have been …ing for…", [rule(/\bhave been (work|learn|study|live|play|teach)\b/, "have been {$1:ing}", "will have been + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-04-03",
    "Today you'll learn to tell travel stories and to use the little word just in different ways.",
    [
      "We set off at dawn. :: set off = start a journey; dawn = when the sun comes up",
      "We went sightseeing in the old town. :: visited interesting places",
      "It was just amazing. :: just = really",
      "We'd just arrived when it started to snow. :: just = a moment before",
      "It's just round the corner. :: just = only; very near",
      "My advice is to travel light and book in advance. :: travel light = with few bags; in advance = early",
    ],
    {
      understand: [
        q("When did the group start the journey?", "Early in the morning :: “We set off at dawn.”", "At midnight :: dawn = when the sun comes up.", "After lunch :: dawn is early morning."),
        q("What surprised them at the mausoleum?", "Snow in April :: “It started to snow — in April!”", "It was closed :: They arrived and it started to snow.", "Too many tourists :: She talks about snow."),
        q("What is Dana's advice?", "Take few things and book early :: “Travel light and book in advance.”", "Take warm clothes :: Good idea, but she doesn't say it.", "Stay far from the centre :: The hotel is near the centre."),
      ],
      choose: [
        gap("Your journey starts at 5 a.m.", "We ___ at five to avoid the traffic.", "set off :: = start a journey.", "set up :: = start a business.", "went off :: An alarm goes off."),
        gap("The bus left one minute before you came.", "The bus had ___ left when we got there.", "just :: = a moment before.", "only :: For “a moment before” use just.", "right :: For “a moment before” use just."),
        gap("One small bag for two weeks!", "I always travel ___.", "light :: = with very few things.", "easy :: The phrase is travel light.", "lightly :: The phrase is travel light."),
        gap("You bought the tickets three months early.", "We booked everything in ___.", "advance :: in advance = early, before.", "front :: in front is about place.", "before :: The phrase is in advance."),
      ],
      build: [
        build("Tell the start of a road trip.", "We|set off|before|sunrise|and|drove|to|the canyon.", "set off, then where you drove."),
        build("Something happened a second after you sat down. One word is extra!", "We'd|just|sat down|when|the lights|went out.", "We'd just + third form + when…", { extra: ["than"] }),
        build("Give advice to a traveller.", "My advice|is|to|start|early|and|bring|water.", "My advice is to + verb.", { also: ["My advice is to bring water and start early"] }),
      ],
      fix: [
        fix("We went out at dawn and drove eight hundred kilometres.", ["We set off at dawn and drove eight hundred kilometres."], /\bwent out\b/, "It's the start of a long journey. Which phrasal verb?", "set off = start a journey.", "vocabulary"),
        fix("We just had arrived when it started to rain.", ["We had just arrived when it started to rain.", "We'd just arrived when it started to rain."], /\bjust had\b/, "Change the order of two words.", "had just + third form.", "word_order"),
        fix("We went to sightseeing in the old town.", ["We went sightseeing in the old town."], /\bto sightseeing\b/, "One word is extra.", "go sightseeing, without to.", "prepositions"),
      ],
      talk: [
        talk("Tell me about the start of a trip you remember. When did you set off?", "How did you travel, and who was with you?", "We set off at four in the morning, because my dad wanted to see the sunrise from the mountains.", 11, /\bset off\b/, "Use the phrase: We set off at…", [rule(/\bwent (?:to (?:a )?|a )sightseeings?\b/, "went sightseeing", "go sightseeing, without to.", "prepositions")]),
        talk("What unexpected thing happened just after you arrived?", "We'd just… when…", "We'd just put up our tent when a herd of horses ran past.", 9, /\bhad just\b|\bjust\b/, "Use just: We'd just… when…", [rule(/\bjust had (arrived|left|finished|started|come|got|parked|put|sat|begun|gone)\b/, "had just $1", "had just + third form.", "word_order")]),
        talk("What is your advice for a first-time traveller to that place?", "My advice is to…", "My advice is to travel light, book in advance and talk to local people.", 10, /\badvice\b|\btip\b|\bshould\b/, "Start with: My advice is to…", [rule(/\bmy advices? (?:is|are) (book|travel|take|go|bring|start|try)\b/i, "my advice is to $1", "My advice is to + verb.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-04-04",
    "Today you'll learn to plan step by step with as soon as, until, before and by the time.",
    [
      "I'll call you as soon as we land. :: immediately after; present form, not will",
      "By the time you get here, we'll have left. :: first we leave, then you come",
      "When the group arrives, we'll take them to the hotel. :: when + present, then will",
      "If it rains, we'll visit the museum instead. :: instead = and not the first plan",
      "Before we set off, I'll check the van. :: first the van, then the trip",
      "Stay at the hotel until you hear from me. :: until = up to that moment",
    ],
    {
      understand: [
        q("What happens first after the group lands?", "Erik calls Dana :: “I'll call you as soon as they land.”", "They go to the canyon :: First there is a hotel and breakfast.", "They visit the museum :: Only if the road is closed."),
        q("What is plan B if the road is closed?", "The museum :: “If the road is closed, we'll visit the museum instead.”", "Another canyon :: They'll go to the museum.", "To go home :: They have a plan B."),
        q("What must the group do at the hotel?", "Wait for news from Dana or Erik :: “Then stay at the hotel until you hear from me.”", "Leave at once :: They must stay.", "Check the van :: That's Erik's job."),
      ],
      choose: [
        gap("First you arrive, then you write.", "I'll text you as soon as I ___.", "arrive :: After as soon as: present.", "will arrive :: No will after as soon as.", "arrived :: This is about the future: present form."),
        gap("Don't open the door before I say so.", "Wait here ___ I call you.", "until :: = up to that moment.", "by the time :: This compares two moments.", "as soon as :: Wait … until."),
        gap("The guests come at 7. You finish cooking at 6.", "By the time the guests come, I ___ cooking.", "'ll have finished :: Finished before they come.", "finish :: The main part needs will have.", "'ll be finishing :: At 7 you'll be ready already."),
        gap("Plan B.", "If the lake is too cold, we'll go hiking ___.", "instead :: = and not swimming.", "rather :: Use instead at the end.", "else :: Use instead at the end."),
      ],
      build: [
        build("Promise to call after the exam.", "I'll|call|you|as soon as|the exam|finishes.", "as soon as + present.", { also: ["As soon as the exam finishes I'll call you"] }),
        build("Tell the driver to wait. One word is extra!", "Don't|leave|until|everyone|gets|on|the bus.", "until + present.", { extra: ["will"] }),
        build("You'll be asleep when your husband comes home.", "By the time|he|gets|home,|I'll|be|asleep.", "By the time + present, I'll…", { also: ["I'll be asleep by the time he gets home"] }),
      ],
      fix: [
        fix("I'll call you as soon as we will land.", ["I'll call you as soon as we land.", "I will call you as soon as we land."], /\bwe will land\b/, "One word is extra in the second part.", "as soon as + present, no will.", "tenses"),
        fix("When the group will arrive, we'll have breakfast.", ["When the group arrives, we'll have breakfast.", "When the group arrives, we will have breakfast."], /\bgroup will\b/, "Change the verb after when.", "when + present for the future.", "tenses"),
        fix("Stay here until I don't call you.", ["Stay here until I call you."], /\buntil i do not\b/, "One part is extra.", "until + positive verb.", "negation"),
      ],
      talk: [
        talk("You're organising a day trip for friends. What will you do first, and what then?", "Before we set off, … As soon as…", "Before we set off, I'll check the weather. As soon as everyone is in the car, I'll give out the snacks.", 14, /\b(before|as soon as|when|until)\b/, "Put the steps in order: Before we set off, … As soon as…", [
          ...noWill("as soon as|when|before|until|after", "After when, before, until, as soon as: present, no will."),
        ]),
        talk("What's your plan B if the weather is terrible?", "If…, we'll… instead.", "If it rains all day, we'll go to a museum and have lunch in the city instead.", 11, /\bif\b/, "Make a plan B: If it rains, we'll … instead.", [rule(/\bif (it|the \w+|we) will (\w+)/i, "if $1 …", "After if: present, no will.", "tenses")]),
        talk("A friend is coming to your party two hours late. What will have happened by then?", "By the time you get here, …", "By the time you get here, we'll have eaten all the cake, and Timur will be singing!", 11, /\bby the time\b/, "Start with: By the time you get here, …"),
      ],
    },
  ),
  lesson(
    "UP-04-05",
    "Today you'll learn to choose the best option in an exam-style discussion and to rule out the others.",
    [
      "I'd choose the mountain tour because it's more active. :: your choice + reason",
      "The main reason I'd rule out the city tour is that it's too crowded. :: rule out = decide against",
      "The lake tour would suit families best. :: suit = be right for (no for)",
      "What appeals to me most is the chance to ride horses. :: appeal to = I like, it attracts me",
      "That said, it might be too tiring for some people. :: that said = but, however",
      "On balance, I'd go for the lake tour. :: on balance = after thinking about everything",
    ],
    {
      understand: [
        q("Who is the tour for?", "A Korean family of three generations :: “Grandparents, parents, two kids.”", "A group of students :: It's a family from Korea.", "Erik's parents :: The family is from Korea."),
        q("Why does Dana rule out the horse trek?", "It might be too tiring for the grandparents :: “The grandparents might find it too tiring.”", "It's too expensive :: Money isn't mentioned.", "The kids are afraid of horses :: She talks about the grandparents."),
        q("What is wrong with the city tour?", "The children would be bored :: “That would suit the parents, but the kids would be bored.”", "It's too long :: The problem is the kids.", "The parents don't like cities :: It would suit them."),
      ],
      choose: [
        gap("You decide against an option.", "I'd rule ___ the most expensive hotel.", "out :: rule out = decide against.", "off :: The phrasal verb is rule out.", "away :: The phrasal verb is rule out."),
        gap("The tour is right for beginners.", "This tour would suit ___.", "beginners :: suit + person, no for.", "for beginners :: No for after suit.", "to beginners :: No to after suit."),
        gap("Say what attracts you.", "What ___ to me most is the food.", "appeals :: appeal to = attract.", "likes :: I like it, but it appeals to me.", "pleases :: please + me, without to."),
        gap("You've praised the idea. Now the minus.", "It's cheap and close. ___, it can be noisy at night.", "That said :: = however.", "On balance :: This is for the final decision.", "Moreover :: This adds one more plus."),
      ],
      build: [
        build("Explain why you're against the boat trip.", "I'd|rule out|the boat trip|because|half of us|can't|swim.", "rule out + option + because."),
        build("Say what you like most about a job offer. One word is extra!", "What|appeals|to|me|most|is|the freedom.", "What appeals to me most is…", { extra: ["it"] }),
        build("Make the final decision.", "On|balance,|I'd|go for|the cheaper|option.", "On balance, I'd go for…"),
      ],
      fix: [
        fix("The lake tour would suit for families.", ["The lake tour would suit families.", "The lake tour would be suitable for families."], /\bsuit for\b/, "One word is extra.", "suit someone, without for.", "prepositions"),
        fix("What appeals me most is the adventure.", ["What appeals to me most is the adventure."], /\bappeals me\b/, "One small word is missing.", "appeal to someone.", "prepositions"),
        fix("The main reason is because it's too crowded.", ["The main reason is that it's too crowded."], /\bis because\b/, "Change one word after is.", "the reason is that…", "vocabulary"),
      ],
      talk: [
        talk("Your class or team can choose: a city tour, a horse trek or a day at a lake. What appeals to you most?", "What appeals to me most is…, because…", "What appeals to me most is the horse trek, because I've never ridden a horse in the mountains.", 12, /\bappeals?\b|\bchoose\b|\bgo for\b/, "Use the phrase: What appeals to me most is…", [rule(/\bappeals me\b/, "appeals to me", "appeal to someone.", "prepositions")]),
        talk("Which option would you rule out, and why?", "The main reason I'd rule out… is that…", "The main reason I'd rule out the city tour is that we see the city every day.", 11, /\brule out\b|\breason\b/, "Use the phrase: The main reason I'd rule out … is that…", [rule(/\breason (I'd rule out [^.]*? )?is because\b/, "reason $1is that", "the reason is that…", "vocabulary")]),
        talk("Think of everyone in the group. Weigh both sides and decide.", "… would suit… That said, … On balance, …", "The trek would suit active people. That said, some of us are not fit. On balance, I'd go for the lake.", 15, /\bbalance\b|\bthat said\b|\bsuit\b/, "Use these: … would suit… That said, … On balance, I'd go for…", [rule(/\bsuit (?:for|to) /, "suit ", "suit someone, without for.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "UP-04-06",
    "Today you'll write a strong formal complaint and learn the formal pattern after insist and essential.",
    [
      "I am writing to complain about the tour I took on 12 May. :: say what and when",
      "Firstly, the guide arrived two hours late. :: the first problem",
      "To make matters worse, nobody answered the phone. :: the second problem made it even worse",
      "I insist that the company refund part of the cost. :: formal: base form, no -s (that the company refund)",
      "It is essential that guides be trained properly. :: essential = very important; formal: be, not are",
      "I look forward to receiving your reply. :: I'm waiting for your answer",
    ],
    {
      understand: [
        q("What was the first problem?", "The guide was two hours late :: “Firstly, the guide arrived two hours late.”", "Nobody answered the phone :: That was the second problem.", "The tour was cancelled :: The person took the tour."),
        q("What does the customer want?", "Some money back and better training for guides :: “…refund part of the cost… guides be trained properly.”", "A new tour for free :: They ask for part of the cost.", "Erik's phone number :: They want money and training."),
        q("How does Erik react?", "He agrees that they must answer and say sorry :: “Fair enough. Let's reply today — and apologise.”", "He is angry with the customer :: Fair enough = they're right.", "He wants to wait :: “Let's reply today.”"),
      ],
      choose: [
        gap("A formal demand.", "I insist that the manager ___ me today.", "call :: Formal: base form for every person.", "calls :: After insist that, the formal pattern has no -s.", "to call :: insist that + person + base form."),
        gap("One problem was bad. The next made it worse.", "To make ___ worse, the lift was broken.", "matters :: to make matters worse.", "things :: Possible in speech, but the formal phrase is make matters worse.", "it :: The phrase is to make matters worse."),
        gap("A formal rule.", "It is essential that every guest ___ informed.", "be :: Formal: it is essential that … be.", "being :: After essential that + person: be.", "to be :: It is essential for guests to be… or that guests be…"),
        gap("The last line.", "I look forward to ___ your reply.", "receiving :: look forward to + -ing.", "receive :: Here to is followed by -ing.", "received :: look forward to + -ing."),
      ],
      build: [
        build("Add the second problem.", "To make|matters|worse,|the room|had|no|heating.", "To make matters worse, …"),
        build("Demand an answer from the director. One word is extra!", "I|insist|that|the director|reply|by|Friday.", "insist that + person + base form.", { extra: ["replies"] }),
        build("Say what is very important.", "It|is|essential|that|the price|be|clear.", "essential that … be."),
      ],
      fix: [
        fix("I insist that the company should to refund the money.", ["I insist that the company refund the money.", "I insist that the company should refund the money."], /\bshould to\b/, "Take out the extra words.", "insist that the company refund (formal).", "verb_form"),
        fix("It is essential that each guide is speak English.", ["It is essential that each guide speak English.", "It is essential that each guide speaks English."], /\bis speak\b/, "Two verbs together. Keep one.", "essential that + person + base form.", "verb_form"),
        fix("I look forward to receive your reply.", ["I look forward to receiving your reply."], /\bto receive\b/, "Change the form of receive.", "look forward to + -ing.", "verb_form"),
      ],
      talk: [
        talk("Complain about a service (you can invent it): an order, a hotel, a tour. Start your letter.", "I am writing to complain about… Firstly, …", "I am writing to complain about the hotel I stayed in on 3 June. Firstly, my room had not been cleaned.", 15, /\bcomplain\b/, "Open formally: I am writing to complain about… Firstly, …", [rule(/\bcomplain (?:on|for|of) (the|my|a|your)\b/, "complain about $1", "complain about something.", "prepositions")]),
        talk("What made it even worse?", "To make matters worse, …", "To make matters worse, the receptionist laughed and told me to clean it myself.", 10, /\bmatters worse\b|\bfurthermore\b/, "Use the phrase: To make matters worse, …"),
        talk("Say what you want, and end the letter.", "I insist that… I look forward to…", "I insist that the hotel refund the first night. I look forward to receiving your reply. Yours faithfully, A. Serik", 14, /\binsist\b|\bessential\b|\bgrateful\b/, "Make a formal demand: I insist that the company refund…", [rule(/\bforward to (receive|hear)\b/, "forward to {$1:ing}", "look forward to + -ing.", "verb_form")]),
      ],
    },
  ),
];
