import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 2 «Free Time» and Review 1. */
export const IN_02 = [
  lesson(
    "IN-02-01",
    "Today you'll learn to talk about sport and hobbies and choose the right verb: do, play or go.",
    [
      "I do yoga twice a week. :: do + yoga, karate, exercise",
      "I play volleyball with my colleagues. :: play + ball games and board games",
      "I go swimming at the weekend. :: go + activity with -ing",
      "I took up climbing last year. :: take up = start a new hobby",
      "I'm really into board games. :: I like them a lot (informal)",
      "I gave up football when I hurt my knee. :: give up = stop doing it",
    ],
    {
      understand: [
        q("What new hobby did Erik start last year?", "Climbing :: “I took up climbing last year.”", "Hiking :: He goes hiking almost every weekend, but it isn't new.", "Football :: That was Timur, and he stopped."),
        q("Why did Timur stop playing football?", "He hurt his knee :: “I gave up football when I hurt my knee.”", "He had no time :: He has time for volleyball.", "He took up climbing :: That's Erik."),
        q("What does Sam like doing?", "Playing board games :: “I'm really into board games.”", "Doing yoga :: That's Madina.", "Watching volleyball :: Timur plays volleyball."),
      ],
      choose: [
        gap("You practise karate on Mondays.", "I ___ karate on Mondays.", "do :: do + sports without a ball or a team.", "play :: play is for games, usually with a ball.", "go :: go needs a word with -ing: go swimming."),
        gap("You started painting in January.", "I ___ painting in January.", "took up :: take up = start a hobby.", "gave up :: This means you stopped.", "picked up :: This means you took something from the floor, or learned it by chance."),
        gap("You love jazz. Say it in an informal way.", "I'm really ___ jazz.", "into :: be into something = like it a lot.", "onto :: The phrase is be into.", "interested :: You need interested in."),
        gap("On Saturdays you are in the pool.", "I ___ on Saturdays.", "go swimming :: go + -ing, without to.", "go to swimming :: No to before the -ing word.", "play swimming :: Swimming isn't a game."),
      ],
      build: [
        build("Say what you do after work to relax.", "I|do|yoga|twice|a week|after work.", "do yoga, then how often.", { also: ["I do yoga after work twice a week"] }),
        build("You stopped smoking last year.", "I|gave up|smoking|last|year.", "give up + -ing.", { also: ["Last year I gave up smoking"] }),
        build("Talk about winter weekends. One word is extra!", "We|go|skiing|every|weekend|in winter.", "go + skiing, nothing between them.", { extra: ["to"], also: ["In winter we go skiing every weekend"] }),
      ],
      fix: [
        fix("I play yoga every morning.", ["I do yoga every morning."], /\bplay yoga\b/, "Yoga isn't a game. Which verb do we need?", "do yoga, do karate, do exercise.", "vocabulary"),
        fix("I go to swimming at the weekend.", ["I go swimming at the weekend."], /\bto swimming\b/, "One small word is extra.", "go + -ing, without to.", "prepositions"),
        fix("I'm interested about photography.", ["I'm interested in photography.", "I'm into photography."], /\binterested about\b/, "Change the preposition.", "interested in, or informally: into.", "prepositions"),
      ],
      talk: [
        talk("What do you do in your free time?", "Name two or three activities. Remember do, play and go.", "I play chess with my dad, and I go running in the park on Sundays.", 7, /\b(do|play|go|into)\b/, "Good. Try: I play…, I do…, I go …ing.", [
          rule(/\bplay (yoga|karate|judo|boxing|fitness|gymnastics)\b/, "do $1", "do is for sports without a ball: do yoga, do judo.", "vocabulary"),
          rule(/\bgo to (swimming|running|skiing|hiking|shopping|fishing|climbing|dancing|cycling)\b/, "go $1", "go + -ing, without to.", "prepositions"),
          rule(/\binterested (?:about|on|with)\b/, "interested in", "interested in something.", "prepositions"),
        ]),
        talk("What have you taken up or given up in the last few years?", "When and why?", "I took up swimming last year because my back hurt.", 6, /\b(took|taken|take|gave|given|give) up\b/, "I see. Try: I took up… or I gave up…"),
        talk("What are you really into at the moment?", "Music, series, food, games? Say why you like it.", "I'm really into Korean series at the moment. The stories are always surprising.", 7, /\binto\b|\blove\b/, "Nice. Try: I'm really into…"),
      ],
    },
  ),
  lesson(
    "IN-02-02",
    "Today you'll learn to ask about people's experience and to give details: when, where and how it was.",
    [
      "Have you ever been skiing? :: ever = at any time in your life",
      "Yes, I've been twice. I went last winter. :: how many times: I've been; when: I went",
      "I've done three marathons — the last one was in May. :: experience first, then a detail",
      "When did you first try it? :: When…? + did",
      "How did you find it? :: What did you think of it?",
    ],
    {
      understand: [
        q("How many times has Erik been rafting?", "About twenty times :: “I've been about twenty times.”", "Once :: Timur has been skiing once.", "Never :: He went last week!"),
        q("How old was Erik on his first rafting trip?", "Sixteen :: “When I was sixteen, on the Katun River.”", "Twenty :: Twenty is the number of trips.", "He doesn't remember :: He remembers it well."),
        q("Will Timur go skiing again?", "Probably not :: “Terrifying! … never again.”", "Yes, next winter :: He says “never again”.", "Yes, with Erik :: Erik likes rafting."),
      ],
      choose: [
        gap("Ask about your friend's life experience.", "___ to Turkey?", "Have you ever been :: Any time in your life: have + been.", "Were you ever being :: We don't build it like this.", "Are you ever :: This is about habits."),
        gap("You say exactly when.", "I ___ to Charyn Canyon last May.", "went :: A finished time (last May) needs the past simple.", "'ve been :: Not with a finished time like last May.", "go :: This is about habits."),
        gap("You ask what your friend thought of the film.", "How did you ___ the film?", "find :: How did you find it? = Did you like it?", "look :: The phrase is How did you find it?", "watch :: Then the answer would be “on my laptop”."),
        gap("You ask about the first time.", "When ___ first try sushi?", "did you :: A question about a moment in the past: did.", "have you :: When…? asks for a past moment, so use did.", "do you :: This isn't about now."),
      ],
      build: [
        build("Ask about a scary experience.", "Have|you|ever|been|rafting?", "Have you ever + been."),
        build("Give the number of times, then the last time.", "I've|been|twice.|I|went|last summer.", "First I've been…, then I went…"),
        build("Ask about the first time. One word is extra!", "When|did|you|first|ride|a horse?", "When did you + base form.", { extra: ["rode"] }),
      ],
      fix: [
        fix("I have been to Turkey last summer.", ["I went to Turkey last summer.", "I was in Turkey last summer."], /\bhave been\b/, "“Last summer” is a finished time.", "With a finished time: past simple.", "tenses"),
        fix("When have you first tried it?", ["When did you first try it?"], /\bwhen have\b/, "When…? asks for a moment in the past.", "When did you + base form.", "questions"),
        fix("Did you ever been to London?", ["Have you ever been to London?"], /\bdid you ever been\b/, "Change the first word.", "Have you ever been…?", "tenses"),
      ],
      talk: [
        talk("What is the most exciting thing you have ever tried?", "Then give a detail: when was it?", "I've been paragliding once. I went last summer near Almaty with my brother.", 8, /\b(have|went|tried|was|did)\b/, "Good. Start with: I've been… or I've tried…", [
          rule(/\bI(?:'ve| have) been ((?:[a-z]+ ){0,4})(last (?:year|summer|winter|month|week|spring|autumn)|yesterday|in \d{4})\b/, "I went $1$2", "With a finished time, use the past simple: I went.", "tenses"),
        ]),
        talk("How did you find it? Would you do it again?", "Use a strong word: terrifying, amazing, exhausting…", "It was terrifying at first, but then I loved it. I'd definitely do it again.", 7, /\b(was|found|would|had)\b/, "And your opinion? It was…"),
        talk("Now ask me two questions about my experience.", "Have you ever…? and When did you…?", "Have you ever been to Japan? When did you first fly on a plane?", 8, /\bhave you ever\b/, "Good. One question should start with: Have you ever…?", [
          rule(/\bwhen have you\b/, "when did you", "When…? asks for a moment in the past: When did you…?", "questions"),
          rule(/\bdid you ever been\b/, "have you ever been", "Have you ever been…?", "tenses"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-02-03",
    "Today you'll learn to order politely in a café, ask for advice and describe the food.",
    [
      "Could we have a table by the window? :: a polite request",
      "What would you recommend? :: ask the waiter for advice",
      "Is it spicy? :: spicy = hot, with a lot of pepper",
      "It's quite spicy but really tasty. :: quite = more than a little",
      "It was a bit special. / It was nothing special. :: very good / just OK",
      "Could we have the bill, please? :: when you want to pay",
    ],
    {
      understand: [
        q("What does the waiter recommend?", "The lagman and the samsa :: “The lagman — it's quite spicy but really tasty. And the samsa.”", "The soup :: Madina asks about the soup herself.", "The table by the window :: Sam asked for that."),
        q("Is the soup OK for vegetarians?", "No, there is meat in it :: “It's made with meat stock.”", "Yes, it's only vegetables :: The waiter says “I'm afraid not”.", "The waiter doesn't know :: He gives a clear answer."),
        q("Who was happier with the food?", "Sam :: “That lagman was a bit special!”", "Madina :: “The soup was nothing special.”", "They both loved everything :: Madina wasn't impressed."),
      ],
      choose: [
        gap("You want to order politely.", "___ have two teas, please?", "Could we :: Could we have…? is polite.", "We want :: This sounds too direct in English.", "Give us :: This sounds like an order to the waiter."),
        gap("The food was OK, but you won't remember it.", "It was ___ special.", "nothing :: nothing special = just OK.", "a bit :: a bit special = very good!", "not nothing :: English uses only one negative."),
        gap("The waiter must say no in a polite way.", "___ we don't have any soup today.", "I'm afraid :: I'm afraid = I'm sorry to say.", "I'm scared :: This is about real fear.", "I'm worry :: The phrase is I'm afraid."),
        gap("You've finished and want to pay.", "Could we have the ___, please?", "bill :: the bill (UK) or the check (US).", "menu :: You ask for the menu at the start.", "price :: The price is for one thing. The paper with the total is the bill."),
      ],
      build: [
        build("Ask for a quiet table.", "Could|we|have|a table|in the corner,|please?", "Could we have…"),
        build("Describe a dish: hot, but you like it.", "It's|quite|spicy|but|really|tasty.", "First quite spicy, then but…", { also: ["It's really spicy but quite tasty", "It's quite tasty but really spicy", "It's really tasty but quite spicy"] }),
        build("Ask the waiter for advice. One word is extra!", "What|would|you|recommend|for|dessert?", "What would you + base form.", { extra: ["to"] }),
      ],
      fix: [
        fix("Give us a table by the window.", ["Could we have a table by the window?", "Could we have a table by the window, please?", "Can we have a table by the window, please?"], /\bgive us\b/, "Make it polite. Start with Could we…", "Could we have…? is the polite way to ask.", "vocabulary", "This sounds rude in English. Make it polite."),
        fix("What do you recommend me to eating?", ["What would you recommend?", "What do you recommend?", "What do you recommend eating?"], /\bto eating\b/, "Make it shorter: What would you…?", "What would you recommend? is all you need.", "verb_form"),
        fix("The cake was very delicious.", ["The cake was delicious.", "The cake was really delicious.", "The cake was absolutely delicious.", "The cake was very tasty."], /\bvery delicious\b/, "delicious is already strong.", "delicious already means very tasty.", "vocabulary"),
      ],
      talk: [
        talk("You come into a café with a friend. What do you say to the waiter?", "Ask for a table and for advice.", "Hello! Could we have a table by the window, please? What would you recommend?", 8, /\b(could|can|would)\b/, "Make it more polite: Could we have…?", [rule(/(^|[.!?,] )(?:please,? )?give (?:us|me) /, "$1could we have ", "Could we have…? sounds much more polite.", "vocabulary")]),
        talk("What dish from your country would you recommend to a visitor?", "What is in it? Is it spicy, sweet, salty?", "I'd recommend lagman. It's made with noodles, meat and vegetables, and it's quite spicy.", 8, /\brecommend\b|\bmade (with|of|from)\b|\btry\b/, "Sounds good! Try: I'd recommend… It's made with…"),
        talk("Tell me about your last meal in a café. Was it special?", "What did you have, and how was it?", "I had a burger and fries. The burger was a bit special, but the fries were nothing special.", 8, /\b(was|were)\b/, "And how was it? It was a bit special / nothing special."),
      ],
    },
  ),
  lesson(
    "IN-02-04",
    "Today you'll learn to talk about things that started in the past and are still going on.",
    [
      "I've been learning English for two years. :: started two years ago, still learning; for + a period",
      "I've been waiting since six o'clock. :: since + the starting point",
      "How long have you been playing the dombra? :: ask about the time until now",
      "I've known her since school. :: know is a state, so no -ing",
      "I've been training a lot lately, so I'm exhausted. :: lately = in the last days or weeks",
      "I've read three books this month. :: how many: the result, no -ing",
    ],
    {
      understand: [
        q("When did Madina start playing the dombra?", "When she was seven :: “I've been playing since I was seven.”", "Two years ago :: It has been fourteen years.", "This month :: This month she learned two new pieces."),
        q("How does Madina know Dana's cousin?", "From school :: “I've known her since school.”", "From the hospital :: That's where Madina works.", "They met at a concert :: They're practising for a concert now."),
        q("Why is Madina tired?", "She has worked nights all week :: “I've been working nights at the hospital all week.”", "She has given a concert :: The concert is still in the future.", "She started a new hobby :: She has played the dombra for years."),
      ],
      choose: [
        gap("You started in 2021.", "I've been working here ___ 2021.", "since :: since + the starting point.", "for :: for + a period: for three years.", "from :: With have been …ing we use since."),
        gap("You met your best friend in the first class.", "I've ___ him since first class.", "known :: know is a state: I've known.", "been knowing :: know doesn't take -ing.", "knew :: have + third form: known."),
        gap("You started waiting at 5:00. It's 5:40, and you're still at the bus stop.", "I ___ for forty minutes!", "'ve been waiting :: It started before and is still going on.", "'m waiting :: With “for forty minutes” we need have been.", "waited :: This means the waiting is over."),
        gap("You say how many you finished.", "I've ___ four cups of coffee today.", "drunk :: How many = result: have + third form.", "been drinking :: With a number we don't use -ing.", "drank :: have + third form: drunk."),
      ],
      build: [
        build("Ask your colleague about their Spanish.", "How long|have|you|been|learning|Spanish?", "How long have you been + -ing."),
        build("You moved here five years ago.", "I've|been|living|here|for|five years.", "for + the period."),
        build("You met your wife in 2015. One word is extra!", "I've|known|my wife|since|2015.", "2015 is the starting point.", { extra: ["for"] }),
      ],
      fix: [
        fix("I am learning English for two years.", ["I have been learning English for two years.", "I've been learning English for two years."], /\bi am learning\b/, "It started two years ago and is still going on.", "have been + -ing + for two years.", "tenses"),
        fix("I've been waiting since two hours.", ["I've been waiting for two hours."], /\bsince two hours\b/, "“Two hours” is a period, not a starting point.", "for + a period, since + a starting point.", "prepositions"),
        fix("I've been knowing him since 2010.", ["I've known him since 2010.", "I have known him since 2010."], /\bbeen knowing\b/, "know is a state.", "States (know, have, like, be): I've known, without -ing.", "tenses"),
      ],
      talk: [
        talk("How long have you been learning English? And why?", "Use for or since.", "I've been learning English since 2022 because I want to work for an international company.", 8, /\bhave been\b/, "Good. Try: I've been learning English for… / since…", [
          rule(/\bI(?:'m| am) learning English (for|since)\b/, "I've been learning English $1", "It started in the past and is still going on: I've been learning.", "tenses"),
          rule(/\bsince ((?:one|two|three|four|five|six|seven|eight|nine|ten|many|\d{1,2}) (?:years?|months?|weeks?|days?|hours?))(?! ago)\b/, "for $1", "for + a period: for two years.", "prepositions"),
          rule(/\bfor (\d{4})\b/, "since $1", "since + the starting point: since 2020.", "prepositions"),
        ]),
        talk("Who is your oldest friend? How long have you known each other?", "How did you meet?", "My oldest friend is Dias. I've known him since kindergarten, because our mothers worked together.", 8, /\bhave known\b|\bhave been friends\b/, "Nice! Try: I've known him / her since…", [rule(/\bI(?:'ve| have) been knowing\b/, "I've known", "know is a state, so no -ing: I've known.", "tenses")]),
        talk("What have you been doing a lot lately?", "And how do you feel because of it?", "I've been working late all week, so I'm really tired.", 7, /\bhave been\b/, "I see. Try: I've been …ing a lot lately, so I'm…"),
      ],
    },
  ),
  lesson(
    "IN-02-05",
    "Today you'll learn to choose an activity with other people: suggest, compare and agree.",
    [
      "I'd go for the climbing wall because it's something new. :: I'd go for = I would choose",
      "The cinema is a good option, but it's not very social. :: say something good, then the problem",
      "What about the escape room? :: a suggestion",
      "I think a picnic would suit everyone. :: suit = be right for",
      "It's a two-hour hike, so Grandma can't come. :: two-hour before a noun: no -s",
      "OK, let's go with the escape room. :: the final decision",
    ],
    {
      understand: [
        q("Why isn't the climbing wall a good idea?", "The boss is afraid of heights :: “It's a good option, but our boss is afraid of heights.”", "It's too expensive :: Nobody talks about money.", "It's too far :: The picnic is far: a two-hour drive."),
        q("What is the problem with the picnic?", "They would have to leave early :: “It's a two-hour drive, so we'd need to start early.”", "It would suit only young people :: Dana thinks it would suit everyone.", "The weather is bad :: Nobody mentions the weather."),
        q("What do they choose?", "The escape room :: “Let's go with the escape room!”", "The picnic :: They say OK to a different idea.", "Nothing yet :: Everybody agrees at the end."),
      ],
      choose: [
        gap("You tell your friends what you would choose.", "I'd ___ the museum because it's going to rain.", "go for :: I'd go for = I would choose. It sounds friendly.", "go on :: go on = continue.", "go to choose :: Just: I'd go for."),
        gap("The film lasts two hours.", "It's a ___ film.", "two-hour :: Before a noun: number + noun, without -s.", "two-hours :: No -s in this kind of adjective.", "two hour's :: No apostrophe and no -s."),
        gap("An activity is right for children and adults.", "Bowling would ___ everyone.", "suit :: suit + person, without for.", "suit for :: No for after suit.", "fit to :: fit is about size. Here we need suit."),
        gap("Everyone agrees. You say the final word.", "OK, let's ___ the picnic.", "go with :: go with = choose, decide on.", "go away :: This means leave.", "going with :: After let's, use the base form."),
      ],
      build: [
        build("Say one good thing about the zoo and one problem.", "The zoo|is|a good|option,|but|it's|quite|far.", "… is a good option, but…"),
        build("Suggest a place for the evening.", "What|about|the new|café|near|the park?", "What about + idea."),
        build("The walk takes three hours. One word is extra!", "It's|a|three-hour|walk,|so|we|need|water.", "three-hour before walk: no -s.", { extra: ["three-hours"] }),
      ],
      fix: [
        fix("It's a two-hours drive.", ["It's a two-hour drive."], /\btwo hours\b/, "This works like an adjective.", "a two-hour drive, a ten-year-old boy: no -s.", "vocabulary"),
        fix("A picnic would suit for everyone.", ["A picnic would suit everyone.", "A picnic would be suitable for everyone."], /\bsuit for\b/, "One word is extra.", "suit someone, without for.", "prepositions"),
        fix("What about go to the cinema?", ["What about going to the cinema?", "What about the cinema?"], /\babout go\b/, "Change the form of go.", "What about + -ing or a noun.", "verb_form"),
      ],
      talk: [
        talk("Your team has a free Saturday. What activity would you go for?", "Give a reason.", "I'd go for bowling because it's fun, and it's not expensive.", 7, /\bgo for\b|\bchoose\b/, "Good idea. Try: I'd go for… because…"),
        talk("I'd like to go hiking in the mountains. What do you think?", "Say something good, then name a problem.", "It's a good option, but it's a three-hour drive, and not everyone likes walking.", 8, /\bbut\b/, "Now add the other side: It's a good option, but…", [rule(/\b(two|three|four|five|six|ten)-hours\b/, "$1-hour", "Before a noun there is no -s: a two-hour walk.", "vocabulary")]),
        talk("We have to decide. Suggest something else and make the final decision.", "What about…? I think it would suit… OK, let's go with…", "What about a barbecue by the lake? I think it would suit everyone. OK, let's go with the barbecue!", 9, /\bwhat about\b|\bhow about\b|\blet's\b/, "Good. Use: What about…? and Let's go with…", [
          rule(/\bsuit (?:for|to) /, "suit ", "suit someone, without for.", "prepositions"),
          rule(/\bwhat about go\b/, "what about going", "What about + -ing.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-02-06",
    "Today you'll write a short blog post about weekends in your city.",
    [
      "I've been living in Almaty for three years. :: started three years ago, still there",
      "I've recently taken up climbing. :: recently = not long ago",
      "One of my favourite places is a small café near the park. :: one of + plural",
      "If you've never tried lagman, you should. :: a recommendation",
      "Have you ever been there? Let me know in the comments! :: finish the post with a question",
    ],
    {
      understand: [
        q("How long has Sam lived in Almaty?", "For three years, and he's still there :: “I've been living in Almaty for three years.”", "He lived there three years ago :: “I've been living” means he is still there.", "He moved there this weekend :: He writes about three years."),
        q("What does Sam like about the small café?", "The lagman :: “The lagman is a bit special” = very good.", "The climbing wall :: That's near his office.", "It's near his home :: It's near the park."),
        q("What does Sam want from his readers?", "Comments :: “Let me know in the comments!”", "Money :: He only asks for comments.", "A trip to Medeu together :: He says they should try skating there."),
      ],
      choose: [
        gap("You started running last month.", "I've recently ___ running.", "taken up :: take up = start a hobby; have + taken.", "took up :: After have, use the third form: taken.", "given up :: This means you stopped."),
        gap("You recommend something new to your readers.", "If you've never tried kumis, you ___!", "should :: a friendly recommendation.", "had :: The phrase is you should.", "will :: This sounds like you know their future."),
        gap("There are several places you love.", "One of my favourite ___ is the old market.", "places :: one of + plural.", "place :: After one of, there is always a plural."),
        gap("You want your readers to answer.", "___ me know in the comments!", "Let :: Let me know = tell me.", "Make :: The phrase is Let me know.", "Give :: The phrase is Let me know."),
      ],
      build: [
        build("Say how long you've lived in your city.", "I've|been|living|here|since|2018.", "have been living + since."),
        build("Tell readers about a place you love. One word is extra!", "One|of|my favourite|places|is|the city library.", "one of + plural.", { extra: ["place"] }),
        build("Recommend a skating rink.", "If|you've|never|been|skating,|you|should|try it.", "If you've never…, you should…", { also: ["You should try it if you've never been skating"] }),
      ],
      fix: [
        fix("One of my favourite place is the old park.", ["One of my favourite places is the old park."], /\bfavourite place is\b/, "How many favourite places do you have?", "one of + plural noun.", "vocabulary"),
        fix("I live in Almaty for three years.", ["I've been living in Almaty for three years.", "I have lived in Almaty for three years.", "I've lived in Almaty for three years.", "I have been living in Almaty for three years."], /\bi live\b/, "You started three years ago and are still there.", "have been living + for.", "tenses"),
        fix("I've recently took up painting.", ["I've recently taken up painting."], /\btook up\b/, "After I've, use the third form.", "take – took – taken.", "verb_form"),
      ],
      talk: [
        talk("Write the title and the first sentence of your post.", "Where do you live, and for how long?", "Weekends in Karaganda. I've been living here for ten years, and I still love my city.", 9, /\bhave (been|lived)\b/, "Good. Add how long: I've been living in … for / since…", [rule(/\bI live (here|in [A-Za-z]+) (for|since)\b/, "I've been living $1 $2", "You started in the past and are still there: I've been living.", "tenses")]),
        talk("Write the middle: a favourite place and something new you've tried.", "One of my favourite places is… I've recently…", "One of my favourite places is the lake outside the city. I've recently taken up fishing there.", 10, /\bone of\b|\brecently\b/, "Nice. Try: One of my favourite places is…", [rule(/\bone of my favou?rite (place|park|cafe|café|restaurant|street|museum|shop)\b/, "one of my favourite $1s", "one of + plural.", "vocabulary")]),
        talk("Finish your post: a recommendation and a question for your readers.", "If you've never…, you should! Have you ever…?", "If you've never tried ice fishing, you should! Have you ever been there? Let me know in the comments.", 9, /\bshould\b|\bhave you ever\b/, "Good. End with a tip and a question: You should… Have you ever…?"),
      ],
    },
  ),
  lesson(
    "IN-R1-01",
    "Today you'll review topics 0–2: you're a guest on Aliya's podcast and talk about your life now, before and next year.",
    [
      "These days I'm working on a big project. :: just for now",
      "I've been learning English for two years. :: started before, still going on",
      "When I was a child, I used to spend summers in the village. :: a past habit",
      "I'm still getting used to my new routine. :: it's becoming normal",
      "Yes, I've been skiing twice — the last time was in January. :: experience, then a detail",
      "Next year I'm going to apply for a new job. :: a plan",
    ],
    {
      understand: [
        q("How long has Madina worked nights?", "For six months :: “I've been doing it for six months.”", "Since she was a child :: As a child she slept ten hours.", "For eleven years :: Eleven is how many times she fell."),
        q("Are night shifts easy for her now?", "Not quite :: “I'm still getting used to my new routine.”", "Yes, completely :: “Still getting used to” = not finished yet.", "No, she's going to stop working :: She's going to look for a job in Almaty."),
        q("What happened in January?", "She went skiing and fell a lot :: “The last time was in January. I fell eleven times!”", "She started a new job :: The new job is a plan for next year.", "She moved to Almaty :: That's only a plan."),
      ],
      choose: [
        gap("A temporary project at work.", "These days I ___ on a new app.", "'m working :: Temporary: am + -ing.", "work :: This sounds like your job forever.", "used to work :: This is about the past."),
        gap("You loved ice cream every day as a child.", "I ___ ice cream every day.", "used to eat :: A past habit.", "'m used to eating :: This means it's normal for you now.", "'ve been eating :: This means you still do it."),
        gap("Your new job starts at 7 a.m. It's hard, but better every week.", "I'm getting used to ___ early.", "getting up :: get used to + -ing.", "get up :: After get used to, we need -ing.", "got up :: After get used to, we need -ing."),
        gap("Say when it was.", "I've been to Burabay twice — I ___ there last August.", "went :: A finished time: past simple.", "'ve been :: Not with last August.", "was gone :: The past of go is went."),
      ],
      build: [
        build("Say how long you've had this hobby.", "I've|been|playing|the guitar|for|six months.", "have been + -ing + for."),
        build("Talk about your childhood summers.", "When|I|was|a child,|I|used to|swim|in the river.", "When I was a child, I used to…", { also: ["I used to swim in the river when I was a child"] }),
        build("Your plan and your opinion. One word is extra!", "I'm|going to|change jobs.|I think|it'll|be|hard.", "After it'll, use be without to.", { extra: ["to"] }),
      ],
      fix: [
        fix("I learn English since two years.", ["I've been learning English for two years.", "I have been learning English for two years."], /\bi learn\b|\bsince two years\b/, "Two things: the verb and the word since.", "have been learning + for two years.", "tenses"),
        fix("When I was a child, I was used to spend summers in the village.", ["When I was a child, I used to spend summers in the village."], /\bwas used to\b/, "Take out one word.", "A past habit: used to + verb.", "tenses"),
        fix("I'm getting used to work at night.", ["I'm getting used to working at night."], /\bused to work\b/, "Change the form of work.", "get used to + -ing.", "verb_form"),
      ],
      talk: [
        talk("Welcome to the show! What are you up to these days, and how long have you been doing it?", "Two sentences: now, and how long.", "These days I'm learning to drive. I've been taking lessons for two months.", 9, /\bhave been\b/, "Good. Now say how long: I've been …ing for / since…"),
        talk("What was your life like ten years ago?", "I used to… Now I'm used to…", "I used to live with my parents and play computer games all night. Now I'm used to getting up early.", 9, /\bused to\b/, "Good. Tell me about an old habit: I used to…"),
        talk("Have you ever done something scary? And what are your plans for next year?", "One experience with a detail, and one plan.", "Yes, I've been rafting once — I went last July. Next year I'm going to learn to ski.", 11, /\bgoing to\b/, "Great. Now add your plan: Next year I'm going to…"),
      ],
    },
  ),
];
