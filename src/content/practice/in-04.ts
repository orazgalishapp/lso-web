import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 4 «A Home of Your Own» and Review 2. */
export const IN_04 = [
  lesson(
    "IN-04-01",
    "Today you'll learn to describe a home: what kind it is, where it is and what it's got.",
    [
      "We live in a two-bedroom flat on the fifth floor. :: two-bedroom: no -s; on the … floor",
      "It's a detached house in the suburbs. :: detached = not joined to another house; suburbs = the outer part of a city",
      "It's got a balcony overlooking the mountains. :: overlooking = with a view of",
      "It's a bit cramped, but cosy. :: cramped = too small; cosy = warm and pleasant",
      "There's a spare room where guests can stay. :: spare = extra, not used every day",
    ],
    {
      understand: [
        q("Why does Madina want to rent a flat?", "She is tired of the dorm :: “I'm fed up with the dorm.”", "She got a job in the suburbs :: She doesn't say that.", "Her parents are coming :: Nobody mentions them."),
        q("What is good about the first flat?", "The view from the balcony :: “It's got a balcony overlooking the mountains!”", "It's very big :: “It's a bit cramped.”", "It's got a garden :: Ellie's house in England has a garden."),
        q("What is the problem with the studio in the centre?", "It's very small :: “Bright, but tiny.”", "It's dark :: It's bright.", "It's far from the centre :: It's in the city centre."),
      ],
      choose: [
        gap("Your flat has three bedrooms.", "It's a ___ flat.", "three-bedroom :: Before a noun: no -s.", "three-bedrooms :: No -s in this kind of adjective.", "three-bedroom's :: No apostrophe and no -s."),
        gap("Your flat is high up.", "We live ___ the ninth floor.", "on :: on the … floor.", "in :: For floors we use on.", "at :: For floors we use on."),
        gap("There are a lot of things and very little space.", "The room is a bit ___.", "cramped :: cramped = not enough space.", "cosy :: cosy is a good thing: warm and pleasant.", "spare :: a spare room = an extra room."),
        gap("From your window you can see a park.", "I've got a room ___ the park.", "overlooking :: overlooking = with a view of.", "looking after :: look after = take care of.", "watching :: A room can't watch. It overlooks the park."),
      ],
      build: [
        build("Describe where your friend lives.", "She|lives|in|a studio flat|on|the second floor.", "in a flat, on a floor.", { also: ["She lives on the second floor in a studio flat"] }),
        build("Tell a guest where they can sleep.", "There's|a spare room|where|you|can|stay.", "a room where + you can…"),
        build("Describe your kitchen: one minus, one plus. One word is extra!", "The kitchen|is|a bit|small,|but|it's|really|bright.", "a bit + adjective.", { extra: ["bit"], also: ["The kitchen is really small but it's a bit bright", "The kitchen is a bit bright but it's really small", "The kitchen is really bright but it's a bit small"] }),
      ],
      fix: [
        fix("I live in a two-bedrooms flat.", ["I live in a two-bedroom flat."], /\btwo bedrooms\b/, "This works like an adjective.", "a two-bedroom flat: no -s.", "vocabulary"),
        fix("Our flat is in the fifth floor.", ["Our flat is on the fifth floor."], /\bin the fifth\b/, "Change the preposition.", "on the fifth floor.", "prepositions"),
        fix("It has got balcony with a view of the city.", ["It has got a balcony with a view of the city.", "It's got a balcony with a view of the city.", "It has a balcony with a view of the city."], /\bgot balcony\b/, "One tiny word is missing.", "One thing, first time: a balcony.", "articles"),
      ],
      talk: [
        talk("What kind of home do you live in?", "How many rooms, which floor? No address, please!", "I live in a two-room flat on the third floor of an old building.", 7, /\bin (a|an|my)\b/, "Good. Try: I live in a …-room flat on the … floor.", [
          rule(/\b(one|two|three|four|five)[- ](bedroom|room)s flat\b/, "$1-$2 flat", "Before a noun there is no -s: a two-room flat.", "vocabulary"),
          rule(/\b(?:in|at) the (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|top|last|\d+(?:st|nd|rd|th)) floor\b/, "on the $1 floor", "on the … floor.", "prepositions"),
        ]),
        talk("What has it got? What's good and what's not so good?", "It's got… It's a bit…, but…", "It's got a big balcony overlooking the yard. It's a bit cramped, but cosy.", 8, /\bgot\b|\bthere is\b|\bthere are\b|\bbut\b/, "Tell me more: It's got a… It's a bit…, but…"),
        talk("What is your favourite place at home, and why?", "A room, a sofa, a window…", "My favourite room is the kitchen because we all have dinner there and talk.", 8, /\bfavou?rite\b|\bbecause\b/, "Say why: My favourite room is… because…"),
      ],
    },
  ),
  lesson(
    "IN-04-02",
    "Today you'll learn to compare two things in detail: far cheaper, slightly bigger, the closer the better.",
    [
      "The first flat is far cheaper than the second one. :: far = much",
      "It's slightly smaller. :: slightly = a little",
      "It's not nearly as bright as the other one. :: a big difference",
      "It's by far the most convenient option. :: by far = much more than all the others",
      "The closer it is, the better. :: if it's closer, it's better",
      "Rents are getting more and more expensive. :: the price goes up all the time",
    ],
    {
      understand: [
        q("What is good about the first flat?", "The price :: “The first flat is far cheaper.”", "The light :: It's not nearly as bright.", "It's near the hospital :: It's forty minutes away."),
        q("Why is distance so important for Madina?", "She is too tired for buses after night shifts :: “After a night shift I can't stand buses.”", "She likes walking in the mountains :: She doesn't say that.", "She has a car :: She travels by bus."),
        q("Which flat does Madina prefer?", "The second one :: “The more I think about it, the more I like the second one.”", "The first one :: It's cheaper, but too far.", "She has no opinion :: She says it at the end."),
      ],
      choose: [
        gap("Flat A costs 150,000, flat B costs 300,000.", "Flat A is ___ cheaper.", "far :: A big difference: far or much + comparative.", "slightly :: This is for a small difference.", "very :: very doesn't go with cheaper. Use far or much."),
        gap("Your new phone is 1% lighter than the old one.", "It's ___ lighter.", "slightly :: slightly = a little.", "by far :: This goes with the best, the biggest…", "far :: This is for a big difference."),
        gap("You have seen many cafés. This one is better than all of them.", "It's ___ the best café in the city.", "by far :: by far + the best / the most…", "far :: With the best, use by far.", "more :: the best is already the maximum."),
        gap("You like strong coffee very much.", "The stronger, ___.", "the better :: the + comparative, the + comparative.", "better :: The second part needs the too.", "the more better :: better is already comparative."),
      ],
      build: [
        build("Compare two streets: a big difference in noise.", "This street|isn't|nearly|as|noisy|as|ours.", "not nearly as + adjective + as."),
        build("Explain why you want a job near home. One word is extra!", "The|closer|it is,|the|better.", "the closer…, the better.", { extra: ["more"] }),
        build("Prices for food go up every month.", "Food|is|getting|more and more|expensive|here.", "is getting more and more…", {}),
      ],
      fix: [
        fix("The first flat is more cheaper.", ["The first flat is cheaper.", "The first flat is much cheaper.", "The first flat is far cheaper."], /\bmore cheaper\b/, "cheaper is already comparative.", "cheaper, or much / far cheaper.", "vocabulary"),
        fix("This room is very bigger than mine.", ["This room is much bigger than mine.", "This room is far bigger than mine.", "This room is a lot bigger than mine."], /\bvery bigger\b/, "very doesn't go with bigger.", "much, far or a lot + comparative.", "vocabulary"),
        fix("The more close, the better.", ["The closer, the better.", "The closer it is, the better."], /\bmore close\b/, "close is a short word.", "Short adjectives take -er: the closer.", "vocabulary"),
      ],
      talk: [
        talk("Compare your home now with a place where you lived before (or a friend's home).", "Use far, much or slightly.", "My flat is far smaller than my parents' house, but it's slightly warmer.", 8, /\bthan\b|\bas \w+ as\b/, "Compare them: … is far …er than …", [
          rule(/\bvery (bigger|smaller|cheaper|better|closer|warmer|colder|quieter|noisier|older|newer|brighter)\b/, "much $1", "much or far + comparative, not very.", "vocabulary"),
          rule(/\bmore (smaller|closer|warmer|colder|quieter|noisier|older|newer|brighter|nicer)\b/, "$1", "The word is already comparative, so you don't need more.", "vocabulary"),
        ]),
        talk("What is the most important thing for you in a home? Finish: The …er, the better.", "Quiet, light, distance? Explain why.", "The quieter, the better, because I work from home.", 6, /\bthe \w+( \w+){0,3} the (better|more|happier|easier)\b/, "Try the pattern: The closer, the better."),
        talk("What is changing in your city? What is getting better or worse?", "It's getting more and more…", "The city is getting more and more crowded, but the parks are getting better.", 8, /\bgetting\b|\bmore and more\b/, "Show the change: It's getting more and more…"),
      ],
    },
  ),
  lesson(
    "IN-04-03",
    "Today you'll learn to call about a flat and to use the right word after worried, fed up and keen.",
    [
      "I'm calling about the flat on Abay Avenue. :: say why you're calling",
      "Is it still available? :: available = free, not taken",
      "Are bills included? :: Do I pay extra for water, light and heating?",
      "We're a bit worried about the noise. :: worried about",
      "She's fed up with the dorm. :: fed up with = tired of and annoyed by",
      "When could we come and see it? :: arrange a visit",
    ],
    {
      understand: [
        q("What isn't included in the rent?", "Heating :: “The internet is, but heating isn't.”", "The internet :: The internet is included.", "Everything is included :: Heating isn't."),
        q("Is the street noisy at night?", "The landlord says no :: “Is the street busy?” — “Not at night.”", "Yes, very :: “Not at night.”", "Dana doesn't ask :: She's worried about the noise, so she asks."),
        q("What do they arrange?", "A visit on Saturday at ten :: “Saturday at ten?”", "To move in on Saturday :: First they want to see the flat.", "A call next week :: They choose a time to visit."),
      ],
      choose: [
        gap("You phone about a bike from an advert.", "Is the bike still ___?", "available :: available = you can still buy or rent it.", "free :: This asks if it costs nothing!", "empty :: A bike can't be empty."),
        gap("You've had enough of the noise.", "I'm fed up ___ the noise.", "with :: fed up with.", "from :: The preposition is with.", "about :: The preposition is with."),
        gap("Your friend likes the idea of a balcony very much.", "She's really keen ___ having a balcony.", "on :: keen on = likes the idea a lot.", "for :: The preposition is on.", "with :: The preposition is on."),
        gap("Start the phone call.", "Hello, I'm calling ___ the advert.", "about :: Say the topic: calling about.", "for to :: We don't use for to.", "on :: “calling on” is about visiting. Here we need about."),
      ],
      build: [
        build("Ask about extra costs. One word is extra!", "Are|water|and|heating|included|in the rent?", "Are … included?", { extra: ["include"], also: ["Are heating and water included in the rent"] }),
        build("Ask for a time to visit.", "When|could|I|come|and|see|the flat?", "When could I…"),
        build("Tell the landlord what worries you.", "We're|a bit|worried|about|the parking.", "worried about."),
      ],
      fix: [
        fix("We are worried from the noise.", ["We are worried about the noise.", "We're worried about the noise."], /\bworried from\b/, "Change the preposition.", "worried about.", "prepositions"),
        fix("I'm tired from my neighbours.", ["I'm tired of my neighbours.", "I'm fed up with my neighbours."], /\btired from\b/, "You've had enough of them. Which preposition?", "tired of someone = you've had enough. (tired from work = you need rest)", "prepositions"),
        fix("When we could see the flat?", ["When could we see the flat?", "When can we see the flat?"], /\bwhen we could\b/, "It's a question. Change the order.", "When + could + we…?", "questions"),
      ],
      talk: [
        talk("You call about a flat from an advert. What do you say first?", "Hello, say why you're calling, and ask if it's still free to rent.", "Hello! I'm calling about the two-room flat near the park. Is it still available?", 9, /\bcalling about\b|\bavailable\b/, "Good. Use: I'm calling about… Is it still available?", [rule(/\bstill free\b/, "still available", "For a flat we say available. Free means it costs nothing.", "vocabulary")]),
        talk("Now ask the landlord two or three questions.", "Bills, noise, the floor, the visit…", "Are bills included? Is the street noisy at night? When could I come and see it?", 9, /\b(are|is|when|how|does|do|can|could)\b/, "Ask like this: Are bills included? When could I…?", [rule(/(^|[.!?] )when (I|we) (can|could)\b([^.!?]*\?)/, "$1when $3 $2$4", "In a question: When could I…?", "questions")]),
        talk("What are you fed up with at the moment? And what are you keen on?", "Weather, traffic, food, a new hobby…", "I'm fed up with the traffic, but I'm really keen on my new dance class.", 8, /\bfed up with\b|\bkeen on\b/, "Try both: I'm fed up with…, but I'm keen on…", [
          rule(/\bfed up (?:from|about|for)\b/, "fed up with", "fed up with something.", "prepositions"),
          rule(/\bkeen (?:for|about|in|with)\b/, "keen on", "keen on something.", "prepositions"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-04-04",
    "Today you'll learn to talk about imaginary situations and to keep them apart from real plans.",
    [
      "If we had a balcony, we'd grow tomatoes. :: imaginary: we don't have a balcony",
      "If I lived closer to work, I wouldn't need a car. :: imaginary: I live far away",
      "If I were you, I'd take the second flat. :: advice",
      "What would you change if you could? :: ask about a dream",
      "If we find a flat by May, we'll move in June. :: real: it's possible",
    ],
    {
      understand: [
        q("Do Dana and Madina have a balcony now?", "No, Madina is dreaming :: “If we had a balcony, we'd…” = we don't have one.", "Yes, with tomatoes :: She only imagines it.", "Yes, but it's yellow :: The yellow walls are a dream too."),
        q("What takes Madina two hours?", "The bus to the hospital :: “If I lived closer, I wouldn't spend two hours on the bus.”", "Watering tomatoes :: There are no tomatoes.", "Painting the walls :: She can't, because they rent."),
        q("Which part of the conversation is a real plan?", "Moving in June if the landlord says yes :: “If the landlord says yes…, we'll move…” is possible.", "Growing tomatoes :: Imaginary: if we had…", "Yellow walls :: Imaginary: I'd paint…"),
      ],
      choose: [
        gap("You don't have a car. Imagine!", "If I ___ a car, I'd drive to the lake every weekend.", "had :: Imaginary now: if + past.", "have :: This is for a real possibility, with I'll.", "would have :: No would after if."),
        gap("You really may finish early today.", "If I finish early, I ___ you.", "'ll call :: Real possibility: if + present, will.", "'d call :: This is for imaginary situations.", "called :: After if + present, use will."),
        gap("Give a friend advice.", "If I ___ you, I'd talk to the boss.", "were :: If I were you is the fixed phrase for advice.", "am :: You can't really be your friend, so it's imaginary.", "would be :: No would after if."),
        gap("You're afraid of flying, so you never travel far.", "If I weren't afraid of flying, I ___ Japan.", "'d visit :: The imaginary result: would + verb.", "'ll visit :: This is for a real plan.", "visited :: The result needs would."),
      ],
      build: [
        build("Dream about a garden. (You live in a flat.)", "If|we|had|a garden,|we'd|get|a dog.", "If + past, then would.", { also: ["We'd get a dog if we had a garden"] }),
        build("Ask about a friend's dream life.", "What|would|you|do|if|you|didn't|work?", "What would you do if…"),
        build("Give advice. One word is extra!", "If|I|were|you,|I'd|sell|the car.", "If I were you.", { extra: ["am"] }),
      ],
      fix: [
        fix("If I would have more money, I'd buy a house.", ["If I had more money, I'd buy a house.", "If I had more money, I would buy a house."], /\bif i would\b/, "Look at the part after if.", "No would after if: if I had…, I'd…", "tenses"),
        fix("If I were you, I will take the first flat.", ["If I were you, I'd take the first flat.", "If I were you, I would take the first flat."], /\bi will take\b/, "It's imaginary, so change will.", "If I were you, I'd…", "tenses"),
        fix("If we found a flat by May, we'll move in June.", ["If we find a flat by May, we'll move in June.", "If we find a flat by May, we will move in June."], /\bif we found\b/, "This is a real plan, not a dream.", "Real: if + present, will.", "tenses"),
      ],
      talk: [
        talk("What would you do if you had a big house with a garden?", "Imagine! If I had…, I'd…", "If I had a big house, I'd invite my whole family every weekend and grow apples.", 8, /\bwould\b|\bi had \w+/, "Dream a little: If I had…, I'd…", [rule(/\bif (I|we|they|he|she) would\b/, "if $1", "No would after if. Use the past form: if I had.", "tenses"), rule(/\bif (I|we) have ((?:\w+ ){1,5})?(\w+), I(?:'d| would)\b/, "if $1 had $2$3, I'd", "Imaginary: if + past.", "tenses")]),
        talk("A friend asks: “My flat is noisy and expensive. What should I do?” Give advice.", "If I were you, …", "If I were you, I'd look for a flat outside the centre.", 7, /\bif i were you\b|\bshould\b/, "Good advice. Start with: If I were you, I'd…", [rule(/\bif I (?:am|was) you\b/, "if I were you", "The fixed phrase is if I were you.", "tenses")]),
        talk("Now a real plan: what will you do if you have a free day this week?", "If I have…, I'll…", "If I have a free day this week, I'll clean the flat and go to the cinema.", 9, /\bif\b.*\bwill\b|\bwill\b.*\bif\b/, "It's real, so: If I have…, I'll…", [rule(/\bif I will (have|get)\b/, "if I $1", "No will after if.", "tenses")]),
      ],
    },
  ),
  lesson(
    "IN-04-05",
    "Today you'll learn to say what you would like to be different, now and in the past.",
    [
      "I wish we had more space. :: we don't have enough now",
      "I wish I could cook like my mum. :: I can't",
      "If only the neighbours were quieter! :: if only = I really wish",
      "I wish I'd taken the other flat. :: a regret: I didn't take it",
      "I wish Madina wouldn't leave her shoes everywhere. :: an annoying habit of another person",
    ],
    {
      understand: [
        q("Is Dana happy with the flat?", "Yes, but it's small :: “I love it, but I wish we had more space.”", "No, she wants to go back :: She loves it.", "She doesn't live there yet :: “We've been here a month!”"),
        q("What do the neighbours do?", "They play music late :: “They play music until two.”", "They leave shoes everywhere :: That's Madina.", "They cook pasta every day :: That's Dana and Madina."),
        q("Why is Dana embarrassed at the end?", "Madina heard her message :: “I heard that!”", "She sent the message to the wrong person :: It was for Ellie.", "She forgot to cook :: This isn't about cooking."),
      ],
      choose: [
        gap("Your room is dark.", "I wish my room ___ brighter.", "were :: wish + past = I'd like it to be different now. (was is OK in speech)", "is :: After wish we use the past form.", "will be :: After wish we don't use will."),
        gap("You didn't study languages at school. Now you're sorry.", "I wish I ___ languages at school.", "'d studied :: A regret about the past: had + third form.", "studied :: This is about now, not your school years.", "would study :: You can't use would about yourself here."),
        gap("Your brother never washes the dishes. It annoys you.", "I wish he ___ the dishes in the sink.", "wouldn't leave :: wish + wouldn't = an annoying habit.", "doesn't leave :: After wish, use the past or would.", "hadn't left :: This is about one time in the past."),
        gap("You can't swim.", "I wish I ___ swim.", "could :: I can't → I wish I could.", "can :: After wish: could.", "would :: For ability, use could."),
      ],
      build: [
        build("You live far from your parents.", "I|wish|I|lived|closer|to|my parents.", "wish + past form."),
        build("You sold your guitar and now you're sorry. One word is extra!", "I|wish|I|hadn't|sold|my guitar.", "wish + hadn't + third form.", { extra: ["didn't"] }),
        build("It has rained for a week. You're tired of it.", "If|only|the weather|were|a bit|warmer!", "If only + past form."),
      ],
      fix: [
        fix("I wish we have more space.", ["I wish we had more space."], /\bwe have\b/, "After wish, change the verb.", "wish + past form for now.", "tenses"),
        fix("I wish I would have taken the other flat.", ["I wish I had taken the other flat.", "I wish I'd taken the other flat."], /\bwould have\b/, "A regret about the past: no would.", "I wish I'd taken (had + third form).", "tenses"),
        fix("I wish I can speak Spanish.", ["I wish I could speak Spanish."], /\bi can\b/, "After wish, can changes too.", "can → could.", "tenses"),
      ],
      talk: [
        talk("What would you like to be different about your home or your city?", "I wish… / If only…", "I wish my kitchen were bigger, and I wish we had more parks near the house.", 6, /\bwish\b|\bif only\b/, "Use the phrase: I wish…", [
          rule(/\bwish (I|we|they|my \w+|the \w+) (?:have|has)\b/, "wish $1 had", "wish + past form: I wish we had.", "tenses"),
          rule(/\bwish I can\b/, "wish I could", "can → could after wish.", "tenses"),
          rule(/\bwish (it|the \w+|my \w+|our \w+) is\b/, "wish $1 were", "wish + past form: I wish it were.", "tenses"),
        ]),
        talk("What do you regret? Something small from the past.", "I wish I'd… / I wish I hadn't…", "I wish I'd learned to play the piano when I was a child.", 6, /\bwish i had\b/, "It's about the past: I wish I'd + third form.", [rule(/\bwish I would have\b/, "wish I had", "For regrets: I wish I had + third form.", "tenses")]),
        talk("What annoying habit of a friend or neighbour would you like to change?", "I wish he / she / they wouldn't…", "I wish my neighbour wouldn't park his car in front of the door.", 7, /\bwould\b/, "It's their habit, so: I wish they wouldn't…", [rule(/\bwish ((?:my |the )?\w+) (?:doesn't|don't)\b/, "wish $1 wouldn't", "An annoying habit: wish + wouldn't.", "tenses")]),
      ],
    },
  ),
  lesson(
    "IN-04-06",
    "Today you'll write a letter to a friend about your home (real or imaginary).",
    [
      "Guess what — we've finally moved! :: Guess what = I have news!",
      "It's much brighter than the dorm. :: compare with the old place",
      "If we had a bit more money, we'd buy a sofa. :: imaginary",
      "I only wish it was closer to the centre. :: one thing that isn't perfect",
      "You must come and stay! :: a warm invitation",
    ],
    {
      understand: [
        q("What is Dana's news?", "They have moved :: “Guess what — we've finally moved!”", "They have bought a sofa :: “If we had a bit more money, we'd buy a sofa.”", "She is going to England :: She invites Ellie."),
        q("Where do they sit in the evening?", "On cushions :: “At the moment we sit on cushions!”", "On the sofa :: They don't have one.", "On the balcony :: She doesn't write about it."),
        q("“You must come and stay.” What is it?", "A friendly invitation :: In a letter to a friend, must = I really want you to.", "A strict rule :: Not between friends.", "A complaint :: Dana is happy."),
      ],
      choose: [
        gap("You start a letter with surprising news.", "___ — I've got a new job!", "Guess what :: It makes your friend curious.", "By the way :: This is for a small extra topic.", "To sum up :: This is for the end of an essay."),
        gap("The old flat was dark. The new one is full of light.", "It's much ___ than the old one.", "brighter :: Short adjective + -er.", "more bright :: bright is short: brighter.", "bright :: than needs a comparative."),
        gap("One thing isn't perfect: the balcony is missing.", "I only wish it ___ a balcony.", "had :: wish + past form.", "has :: After wish, use the past form.", "will have :: After wish we don't use will."),
        gap("Finish a letter to a close friend.", "___, Dana", "Hugs :: Warm and informal.", "Yours sincerely :: This is for formal letters.", "Regards :: This is cool and formal for a close friend."),
      ],
      build: [
        build("Share your happy news.", "Guess what!|I've|finally|passed|my|driving test!", "Guess what! I've finally…", {}),
        build("Imagine a bigger kitchen. One word is extra!", "If|the kitchen|were|bigger,|we'd|buy|a table.", "If + past, then would.", { extra: ["is"], also: ["We'd buy a table if the kitchen were bigger"] }),
        build("Invite your friend.", "You|must|come|and|stay|with us|this summer!", "You must come and…", { also: ["This summer you must come and stay with us"] }),
      ],
      fix: [
        fix("We finally have moved!", ["We have finally moved!", "We've finally moved!", "Finally, we have moved!"], /\bfinally have\b/, "Move one word.", "have + finally + third form.", "word_order"),
        fix("It's more brighter than my old room.", ["It's brighter than my old room.", "It's much brighter than my old room."], /\bmore brighter\b/, "brighter is already comparative.", "brighter or much brighter.", "vocabulary"),
        fix("If we would have more money, we'd buy a sofa.", ["If we had more money, we'd buy a sofa.", "If we had more money, we would buy a sofa."], /\bif we would\b/, "No would after if.", "If we had…, we'd…", "tenses"),
      ],
      talk: [
        talk("Start your letter: greeting, news and what your home is like.", "It can be a real or an imaginary home.", "Hi Arman! Guess what — I've finally moved! It's a small flat on the third floor, but it's really cosy.", 11, /\bguess what\b|\bfinally\b|\bnews\b|\bmoved\b/, "Add your news: Guess what — I've finally…!"),
        talk("Compare it with the old place and dream a little.", "It's much… than… If I had…, I'd…", "It's much quieter than my old place. If I had more money, I'd buy a big bookcase.", 11, /\bthan\b|\bif\b/, "Compare and dream: It's much …er than… If I had…, I'd…", [rule(/\bif (I|we) would\b/, "if $1", "No would after if. Use the past form: if I had.", "tenses")]),
        talk("Say what isn't perfect, and invite your friend.", "I only wish… You must come…", "I only wish it was closer to the metro. You must come and stay in the spring! Hugs, Aidos", 10, /\bwish\b|\bcome\b/, "Finish with: I only wish… You must come and stay!"),
      ],
    },
  ),
  lesson(
    "IN-R2-01",
    "Today you'll review topics 3–4 in a video call: health, your home, plans and wishes.",
    [
      "I've twisted my knee, so I'm stuck at home. :: stuck = I can't go out",
      "It might take a week to get better. :: might = it's possible",
      "By the summer I'll have finished my exams. :: finished before the summer",
      "Our flat is far smaller than yours, but it's cosy. :: far = much",
      "If I had a spare room, you could stay with us. :: imaginary: there's no spare room",
      "I wish we had a view like that. :: we don't have one",
    ],
    {
      understand: [
        q("Why is Ellie at home?", "She has hurt her knee :: “I've twisted my knee, so I'm stuck at home.”", "She has exams today :: The exams will be finished by the summer.", "It's raining :: Nobody talks about the weather."),
        q("What does Ellie like about Dana's flat?", "The view :: “I wish we had a view like that.”", "Its size :: It's far smaller than Ellie's.", "The spare room :: There isn't one."),
        q("Where will Ellie sleep in the summer?", "On a sofa bed :: “But there's a sofa bed!”", "In the spare room :: “If I had a spare room…” = there's no spare room.", "In a hotel :: She says “Perfect” about the sofa bed."),
      ],
      choose: [
        gap("You aren't sure how long it will take.", "It ___ take a month to find a flat.", "might :: It's possible, but you aren't sure.", "will can :: will and can don't go together.", "is :: The verb take needs might, could or will."),
        gap("Your shoulder started to hurt on Tuesday.", "My shoulder ___ since Tuesday.", "has been hurting :: It started on Tuesday and still hurts.", "hurts :: With since we need has been.", "is hurting :: With since we need has been."),
        gap("Your salary is 500,000. Your friend's is 250,000.", "I earn ___ more than my friend.", "far :: A big difference: far or much.", "very :: very doesn't go with comparatives.", "slightly :: The difference is big."),
        gap("The meeting ends at 3. You can call at 4.", "By four o'clock I ___ the meeting.", "'ll have finished :: It will be finished before four.", "'ll be finishing :: At four it will be over.", "finish :: by + future time: will have + third form."),
      ],
      build: [
        build("Dream about a bigger flat for your friends.", "If|I|had|a bigger flat,|I'd|invite|everyone.", "If + past, then would.", { also: ["I'd invite everyone if I had a bigger flat"] }),
        build("Say how you got hurt.", "I|hurt|my knee|while|I|was|skiing.", "while + was + -ing.", { also: ["While I was skiing I hurt my knee"] }),
        build("You didn't learn to swim as a child. One word is extra!", "I|wish|I'd|learned|to swim|as a child.", "I wish I'd + third form.", { extra: ["learn"] }),
      ],
      fix: [
        fix("Maybe I will can walk tomorrow.", ["Maybe I will be able to walk tomorrow.", "I might be able to walk tomorrow.", "Maybe I'll be able to walk tomorrow."], /\bwill can\b/, "can has no future form.", "will be able to / might be able to.", "verb_form"),
        fix("Our flat is more smaller than yours.", ["Our flat is smaller than yours.", "Our flat is much smaller than yours.", "Our flat is far smaller than yours."], /\bmore smaller\b/, "One word is extra.", "smaller, or far / much smaller.", "vocabulary"),
        fix("I wish we have a balcony.", ["I wish we had a balcony."], /\bwe have\b/, "After wish, change the verb.", "wish + past form.", "tenses"),
      ],
      talk: [
        talk("Your friend on the video call asks: “How are you? You look tired!”", "Invent a small health problem: what, since when, what might happen.", "I've had a cold since Thursday. It might take a few more days to get better.", 9, /\bhave had\b|\bsince\b|\bmight\b|\bhurts?\b/, "Say what's wrong: I've had… since… It might…"),
        talk("“Show me your home! Is it bigger than mine?”", "Your friend lives in a house with a garden. Compare.", "My flat is far smaller than your house, but it's cosy, and the kitchen is really bright.", 9, /\bthan\b|\bas \w+ as\b/, "Compare: My flat is far …er than your house, but…"),
        talk("“What are you dreaming about, and what will you have done by next summer?”", "One wish or dream, one finished result.", "I wish I had a balcony. By next summer I'll have saved enough money for a new sofa.", 11, /\bwish\b|\bwill have\b|\bif i had\b/, "Use both: I wish… By next summer I'll have…"),
      ],
    },
  ),
];
