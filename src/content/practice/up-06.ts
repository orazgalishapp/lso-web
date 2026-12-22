import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 6 «Body and Mind» and Review 3. */
export const UP_06 = [
  lesson(
    "UP-06-01",
    "Today you'll learn to talk about your eating habits: what you're cutting down on and what you've gone off.",
    [
      "I'm trying to cut down on sugar. :: cut down on = eat or use less of",
      "Apricots are packed with vitamins. :: packed with = full of",
      "I've gone off fast food. :: I liked it before, but not now",
      "I'm not a big fan of spicy food. :: a polite “I don't like it much”",
      "Fresh berries are hard to come by in winter. :: hard to come by = difficult to find",
      "I eat meat in moderation. :: in moderation = not too much",
    ],
    {
      understand: [
        q("What does Madina want to eat less of?", "Sugar :: “I'm trying to cut down on sugar.”", "Fruit :: The apricot soup is a good idea for her.", "Meat :: She doesn't mention meat."),
        q("What changed when Madina started at the hospital?", "She stopped liking fast food :: “I've gone off fast food since I started at the hospital.”", "She started cooking every day :: “No time to cook, though.”", "She started eating fast food :: go off = stop liking."),
        q("Why does Gulnar dry berries in summer?", "It's difficult to find fresh ones in winter :: “Fresh berries are hard to come by in winter.”", "Dried ones are sweeter :: She doesn't say that.", "Madina asked her to :: It's her own habit."),
      ],
      choose: [
        gap("You drank five coffees a day. Now you drink two.", "I've cut down ___ coffee.", "on :: cut down on something.", "from :: The preposition is on.", "in :: The preposition is on."),
        gap("You used to love crisps. Now you don't want them.", "I've gone ___ crisps.", "off :: go off = stop liking.", "out :: go out = leave the house.", "away :: go away = leave."),
        gap("Good strawberries are difficult to find in January.", "Good strawberries are hard to come ___ in January.", "by :: hard to come by = difficult to find.", "across :: come across = find by chance, but the phrase here is hard to come by.", "over :: come over = visit."),
        gap("Not too much, not too little.", "Chocolate is fine in ___.", "moderation :: in moderation = not too much.", "medium :: medium is a size.", "balance :: The phrase is in moderation."),
      ],
      build: [
        build("Tell a friend about your new goal.", "I'm|trying|to|cut down|on|salt.", "cut down on + thing."),
        build("Say something good about nuts. One word is extra!", "Nuts|are|packed|with|healthy|fats.", "packed with = full of.", { extra: ["of"] }),
        build("Say politely that you don't love fish.", "I'm|not|a|big|fan|of|fish.", "not a big fan of + thing."),
      ],
      fix: [
        fix("I'm trying to cut down sugar.", ["I'm trying to cut down on sugar.", "I am trying to cut down on sugar."], /\bdown sugar\b/, "One small word is missing.", "cut down on something.", "prepositions"),
        fix("Lentils are packed of protein.", ["Lentils are packed with protein.", "Lentils are full of protein."], /\bpacked of\b/, "Change the preposition.", "packed with, but full of.", "prepositions"),
        fix("I gone off meat since the summer.", ["I've gone off meat since the summer.", "I have gone off meat since the summer."], /\bi gone\b/, "A small verb is missing.", "I've gone off…", "verb_form"),
      ],
      talk: [
        talk("What are you trying to cut down on, or what would you like to eat more of?", "I'm trying to cut down on…", "I'm trying to cut down on sweets, because I always want to sleep after them.", 10, /\bcut down\b|\bmore\b|\bless\b/, "Use the phrase: I'm trying to cut down on…", [
          rule(/\bcut down (sugar|salt|coffee|sweets|meat|bread|chocolate|fast food)\b/, "cut down on $1", "cut down on something.", "prepositions"),
          rule(/\bpacked of\b/, "packed with", "packed with something.", "prepositions"),
        ]),
        talk("Which food have you gone off, and which were you never a big fan of?", "I've gone off… I've never been a big fan of…", "I've gone off sausages since I read what's inside, and I've never been a big fan of olives.", 12, /\bgone off\b|\bfan of\b/, "Use both: I've gone off… I'm not a big fan of…"),
        talk("Recommend a local dish or product. Why is it good, and is it easy to find?", "It's packed with… / It's hard to come by…", "Try kurt! It's packed with protein, and it's never hard to come by at the bazaar.", 10, /\bpacked with\b|\bcome by\b|\btry\b|\brecommend\b/, "Say what is inside: It's packed with…"),
      ],
    },
  ),
  lesson(
    "UP-06-02",
    "Today you'll learn to talk about prizes, offers and requests when the person matters most: I was given…, I was offered…",
    [
      "Madina was given a prize for her work. :: somebody gave Madina a prize; Madina is important",
      "We were shown the new gym. :: somebody showed it to us",
      "I was offered a place in the team. :: they said: would you like to join?",
      "The players were told to arrive early. :: told + to do",
      "The cup was presented to the winners by the mayor. :: when the cup is important; present = give officially",
      "I've been asked to coach the kids' team. :: somebody has asked me; coach = train",
    ],
    {
      understand: [
        q("Who gave the cup to the team?", "The mayor :: “The cup was presented to us by the mayor.”", "Aliya :: She only asks questions.", "The kids' team :: Madina has been asked to coach them."),
        q("Why did Madina get her own prize?", "She organised the run :: “Yes, for organising it.”", "She was the fastest :: She talks about organising.", "She built the stadium :: She was only shown it."),
        q("What must Madina decide now?", "Whether to join the city team :: “I was offered a place in the city team!” — “Will you accept?” — “Maybe.”", "Whether to leave the hospital :: Nobody mentions that.", "Whether to give back the prize :: No, she's happy with it."),
      ],
      choose: [
        gap("Somebody gave you a medal.", "I ___ a medal.", "was given :: The person first, passive.", "gave :: This means you gave it to someone.", "was giving :: This isn't a passive."),
        gap("The company wants you. The job is yours if you say yes.", "I've ___ a job in Astana.", "been offered :: have been + third form.", "offered :: This means you offered a job to someone.", "been offering :: This isn't a passive."),
        gap("The teacher said to the children: “Be quiet.”", "The children were told ___ quiet.", "to be :: be told + to do.", "be :: The word to is missing.", "being :: be told + to do."),
        gap("Now the cup is first in the sentence.", "The cup was given ___ the youngest player.", "to :: a thing is given to a person.", "for :: The preposition is to.", "by :: This means the player gave it!"),
      ],
      build: [
        build("A guide showed you the old town.", "We|were|shown|around|the|old|town.", "were + third form."),
        build("Somebody asked your sister to make a speech. One word is extra!", "My sister|was|asked|to|make|a speech.", "was asked + to do.", { extra: ["made"] }),
        build("Say who gave the prizes.", "The prizes|were|presented|by|a famous|swimmer.", "were presented by + person."),
      ],
      fix: [
        fix("To Madina was given a prize.", ["Madina was given a prize.", "A prize was given to Madina."], /^to madina\b/, "Start with the person, without to.", "Madina was given…", "word_order"),
        fix("I was offer a new job.", ["I was offered a new job."], /\bwas offer\b/, "Use the third form.", "was + third form: offered.", "verb_form"),
        fix("We were told arrive early.", ["We were told to arrive early."], /\btold arrive\b/, "One small word is missing.", "be told to do.", "verb_form"),
      ],
      talk: [
        talk("Have you ever been given a prize, a certificate or a special present? What for?", "I was given… for…", "I was given a certificate for the best project at college, and my parents still keep it.", 11, /\b(was|were|been) (given|awarded|presented|offered)\b/, "Start with yourself: I was given … for…", [
          rule(/\bTo me (was|were) given\b/i, "I was given", "The person first: I was given…", "word_order"),
          rule(/\b(was|were|been) (give|offer|show|ask)\b/, "$1 {$2:pp}", "be + third form: given, offered, shown, asked.", "verb_form"),
        ]),
        talk("What have you been offered or asked to do recently?", "I've been asked to… / I was offered…", "I've been asked to organise the New Year party at work, and I said yes!", 11, /\b(been|was) (asked|offered|told|invited)\b/, "Use the passive: I've been asked to…", [rule(/\b(asked|told) (organi[sz]e|make|come|bring|write|go|teach)\b/, "$1 to $2", "be asked / told to do.", "verb_form")]),
        talk("Think of your first day at a job or course. What were you shown, given and told?", "I was shown… I was given… I was told to…", "I was shown my desk, I was given a huge book of rules, and I was told to read it by Friday.", 14, /\b(was|were) (shown|given|told)\b/, "Use three verbs: I was shown… I was given… I was told to…"),
      ],
    },
  ),
  lesson(
    "UP-06-03",
    "Today you'll learn to report what people say and believe, without saying that it's a fact.",
    [
      "It is said that kumis is good for you. :: people say so; I'm not promising it's true",
      "He is believed to be the best coach in the city. :: people believe that he is",
      "The run is expected to attract 5,000 people. :: attract = bring in",
      "She is thought to have broken the record. :: to have + third form = in the past",
      "It has been reported that the race will be moved. :: it was in the news",
      "Baursaks are known to be Grandma's speciality. :: everybody knows; speciality = the best dish",
    ],
    {
      understand: [
        q("What is Madina's advice about health?", "Ask a doctor :: “But ask a doctor, not a blog.”", "Read more blogs :: She says the opposite.", "Drink kumis every day :: It's Grandma who believes in it."),
        q("What do people think about the coach's past?", "He trained three champions :: “He is thought to have trained three champions.”", "He was a champion himself :: The champions are his students.", "He was a doctor :: Nobody says that."),
        q("How many people may come to the run?", "Around 5,000 :: “The charity run is expected to attract 5,000 people this year.”", "Around 500 :: The number is 5,000.", "Nobody knows :: They expect 5,000."),
      ],
      choose: [
        gap("People believe it, but you aren't sure.", "___ that garlic stops colds.", "It is said :: = people say.", "It says :: It = a book or a sign.", "It is saying :: We need the passive: it is said."),
        gap("People think he's very rich.", "He is thought ___ very rich.", "to be :: is thought + to be.", "that he is :: It is thought that he is… or He is thought to be…", "being :: is thought + to be."),
        gap("People believe that she left the country last week.", "She is believed ___ the country.", "to have left :: The past: to have + third form.", "to leave :: This is about the present or future.", "to left :: to have + third form."),
        gap("Everybody expects rain.", "Heavy rain is ___ tomorrow.", "expected :: is expected = people think it will come.", "expecting :: We need the passive.", "waited :: The verb is expect."),
      ],
      build: [
        build("Report a belief about green tea.", "It|is|believed|that|green tea|helps|memory.", "It is believed that…"),
        build("The tower is probably 900 years old. One word is extra!", "The tower|is|thought|to|be|900|years old.", "is thought to be.", { extra: ["that"] }),
        build("The thief is probably abroad already.", "He|is|believed|to|have|left|the country.", "to have + third form = in the past."),
      ],
      fix: [
        fix("He is believed that he is the best coach.", ["He is believed to be the best coach.", "It is believed that he is the best coach."], /\bhe is believed that\b/, "Two patterns are mixed. Choose one.", "He is believed to be… / It is believed that he is…", "word_order"),
        fix("It is say that honey never goes bad.", ["It is said that honey never goes bad."], /\bis say\b/, "Use the third form.", "It is said that…", "verb_form"),
        fix("She is thought to broke the record last year.", ["She is thought to have broken the record last year."], /\bto broke\b/, "It's in the past: to have + …", "is thought to have broken.", "verb_form"),
      ],
      talk: [
        talk("Which health belief have you heard at home? Do you think it's true?", "It is said that…, but…", "It is said that you catch a cold if you sit on a cold stone, but I'm not sure it's true.", 13, /\bit is (often |widely |also )?(said|believed|thought|known)\b/, "Start with: It is said that…", [
          rule(/\b(it is|it's) (?:say|saying|told) that\b/i, "$1 said that", "It is said that…", "verb_form"),
        ]),
        talk("Tell me about a famous person or place in your city.", "… is believed / known / thought to be…", "Our old theatre is thought to be the most beautiful building in the region.", 10, /\b(believed|known|thought|said|considered) to\b/, "Use the pattern: … is known to be…", [rule(/\b(he|she) is (believed|thought|known|said) that (?:he|she) is\b/i, "$1 is $2 to be", "He is believed to be…", "word_order")]),
        talk("What is expected to happen in your city or country this year?", "… is expected to…", "A new metro station is expected to open near my office next autumn.", 10, /\bexpected to\b/, "Use the pattern: … is expected to…"),
      ],
    },
  ),
  lesson(
    "UP-06-04",
    "Today you'll learn to talk about keeping fit: working out, stamina and keeping up with others.",
    [
      "I work out three times a week. :: do exercises in a gym or at home",
      "I'm trying to build up my stamina. :: stamina = the power to keep going for a long time",
      "She's in great shape. :: fit and healthy",
      "Swimming is a great way to unwind. :: unwind = relax after work or stress",
      "I can't keep up with the others. :: I'm slower than they are",
      "I pulled a muscle while I was stretching. :: hurt a muscle",
    ],
    {
      understand: [
        q("What is Erik's problem in the running club?", "The others are faster :: “I can't keep up with the others!”", "It's too early in the morning :: He doesn't mention the time.", "He doesn't like Madina :: He admires her shape."),
        q("What surprises Erik about Madina?", "She trains even after night shifts :: “She works out three times a week after night shifts!”", "She climbs mountains :: That's Erik.", "She never gets tired of tea :: Nobody says that."),
        q("Why is Erik going to the pool tonight?", "To relax :: “Swimming is a great way to unwind.”", "To win a race :: He wants to unwind.", "To meet Dana :: He's going to relax."),
      ],
      choose: [
        gap("You exercise at the gym.", "I ___ every other day.", "work out :: = do exercises.", "work off :: You work off calories.", "do workout :: You do a workout, or you work out."),
        gap("Your friend walks very fast.", "Slow down! I can't keep up ___ you.", "with :: keep up with someone.", "to :: The preposition is with.", "after :: The preposition is with."),
        gap("After a hard day you take a hot bath.", "It helps me ___.", "unwind :: = relax.", "rewind :: = go back in a film.", "wind up :: = annoy someone, or finish."),
        gap("He runs marathons and looks very healthy.", "He's ___ great shape.", "in :: be in shape = be fit.", "on :: The phrase is in shape.", "at :: The phrase is in shape."),
      ],
      build: [
        build("Tell a trainer about your goal.", "I|want|to|build up|my|stamina|slowly.", "build up my stamina.", { also: ["I want to slowly build up my stamina"] }),
        build("Explain why you're limping. One word is extra!", "I|pulled|a muscle|while|I|was|lifting|a box.", "while + was -ing.", { extra: ["during"], also: ["While I was lifting a box I pulled a muscle"] }),
        build("Recommend a way to relax.", "Gardening|is|a|great|way|to|unwind.", "a great way to + verb."),
      ],
      fix: [
        fix("I do workout in gym every day.", ["I work out at the gym every day.", "I do a workout at the gym every day.", "I work out in the gym every day."], /\bdo workout\b|\bin gym\b/, "Use the verb work out, and add the before gym.", "work out at the gym.", "vocabulary"),
        fix("I can't keep with the others.", ["I can't keep up with the others.", "I cannot keep up with the others."], /\bkeep with\b/, "One small word is missing.", "keep up with someone.", "vocabulary"),
        fix("I pulled a muscle while I stretching.", ["I pulled a muscle while I was stretching.", "I pulled a muscle while stretching."], /\bi stretching\b/, "A small verb is missing.", "while I was + -ing.", "tenses"),
      ],
      talk: [
        talk("How do you keep fit? How often?", "I work out… / I walk…", "I work out twice a week, and I walk to work every day, even in winter.", 11, /\b(work out|walk|run|swim|cycle|exercise|train|stretch|dance|play|gym|yoga|sport)\b/, "Say what you do and how often: I work out twice a week.", [
          rule(/\bdo (?:workout|work out)\b(?! videos)/, "work out", "work out = do exercises.", "vocabulary"),
          rule(/\b(in|at) gym\b(?! class)/, "at the gym", "at the gym.", "articles"),
        ]),
        talk("What helps you unwind after a stressful day?", "… is a great way to unwind.", "Cooking with music on is a great way to unwind, because I stop thinking about work.", 11, /\bunwind\b|\brelax\b/, "Use the phrase: … is a great way to unwind."),
        talk("When couldn't you keep up with others? What did you do?", "In sport, at work, on a walk…", "I couldn't keep up with my friends on a hike, so I asked them to rest every half an hour.", 12, /\bkeep(ing)? up\b/, "Use the phrase: I couldn't keep up with…", [rule(/\bkeep with (the|my|them|him|her)\b/, "keep up with $1", "keep up with someone.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "UP-06-05",
    "Today you'll learn to make sure you understand a doctor or any expert, politely and clearly.",
    [
      "Sorry, I didn't quite catch the name of the test. :: catch = hear and understand",
      "Could you explain what that means in plain English? :: in plain English = in simple words",
      "So, if I've understood correctly, I need to come back on Friday? :: check by repeating",
      "What exactly do you mean by rest? :: ask for details",
      "Is there anything I should avoid doing? :: avoid + -ing = not do",
      "Could you write that down for me, please? :: write down = put on paper",
    ],
    {
      understand: [
        q("What is a “full blood count”?", "A blood test :: The doctor explains it: “A blood test.”", "An operation :: It's only a test.", "A kind of medicine :: It's only a test."),
        q("Can Ellie teach this week?", "It's better to rest for two days first :: “Can I teach?” — “Better not.”", "Yes, no problem :: The doctor says “Better not.”", "Only on Friday morning :: On Friday she must come back."),
        q("Why does Ellie repeat the plan at the end?", "To check that she understood :: “So, if I've understood correctly, I come back on Friday with this form?”", "The doctor didn't hear her :: She's checking the plan.", "She doesn't agree :: She agrees and asks to write it down."),
      ],
      choose: [
        gap("You didn't hear the name well.", "Sorry, I didn't quite ___ your name.", "catch :: = hear and understand.", "take :: The phrase is catch the name.", "get up :: get works, but get up = leave your bed."),
        gap("You need simple words.", "Could you explain that in ___ English?", "plain :: in plain English = simply.", "plane :: This is a thing that flies.", "light :: The phrase is in plain English."),
        gap("Ask what is dangerous for you now.", "Should I avoid ___?", "driving :: avoid + -ing.", "to drive :: avoid + -ing.", "drive :: avoid + -ing."),
        gap("Ask for a detail.", "What do you mean ___ “a light meal”?", "by :: What do you mean by…?", "with :: The preposition is by.", "under :: The preposition is by."),
      ],
      build: [
        build("Ask for a note with the dose.", "Could|you|write|that|down|for|me?", "write that down."),
        build("Check the time of your next visit. One word is extra!", "If|I've|understood|correctly,|I|come back|in two weeks?", "If I've understood correctly, …", { extra: ["understand"] }),
        build("Ask what you mustn't do after the operation.", "Is|there|anything|I|should|avoid|eating?", "avoid + -ing."),
      ],
      fix: [
        fix("Can you explain me what this means?", ["Can you explain what this means?", "Can you explain to me what this means?", "Could you explain what this means?"], /\bexplain me\b/, "Take out one word, or add to.", "explain something to someone.", "prepositions"),
        fix("What should I avoid to do?", ["What should I avoid doing?"], /\bavoid to\b/, "Change the form after avoid.", "avoid + -ing.", "verb_form"),
        fix("What do you mean under rest?", ["What do you mean by rest?"], /\bmean under\b/, "Change the preposition.", "What do you mean by…?", "prepositions"),
      ],
      talk: [
        talk("The doctor says: “We'll do an ECG, and you'll need to fast before the blood test.” You don't understand. What do you say?", "Ask politely for simple words.", "Sorry, I didn't quite catch that. Could you explain what “fast” means in plain English?", 11, /\b(catch|explain|mean|means|plain)\b/, "Ask for help: Could you explain what … means in plain English?", [
          rule(/\bexplain me\b/, "explain to me", "explain something to someone.", "prepositions"),
        ]),
        talk("The doctor says: “Rest for three days and eat light food.” Ask for two details.", "What exactly do you mean by…? Is there anything I should avoid…?", "What exactly do you mean by light food? Is there anything I should avoid drinking?", 11, /\bmean by\b|\bavoid\b/, "Use both: What exactly do you mean by…? Should I avoid …ing?", [rule(/\bavoid to (\w+)/, "avoid {$1:ing}", "avoid + -ing.", "verb_form")]),
        talk("Repeat the plan to check it: no food after 10 pm, come at 8 am, bring the form.", "So, if I've understood correctly, …", "So, if I've understood correctly, I shouldn't eat after ten, and I come at eight with the form?", 13, /\bunderstood\b|\bright\b|\bcorrect(ly)?\b/, "Start with: So, if I've understood correctly, …"),
      ],
    },
  ),
  lesson(
    "UP-06-06",
    "Today you'll write a lively article: a question at the start, a surprise in the middle and an invitation at the end.",
    [
      "Have you ever wondered why so many people run in the park? :: wonder = ask yourself; catches the reader",
      "Surprisingly, most of them are beginners. :: one word shows your attitude",
      "What's more, you meet new people. :: and also (stronger)",
      "It is widely believed that you need expensive equipment. :: many people believe it; equipment = things you need for sport",
      "Personally, I prefer fresh air to a gym. :: prefer A to B",
      "So next time you feel tired after work, why not join a walking group? :: end with a suggestion",
    ],
    {
      understand: [
        q("Why does the article start with a question?", "To make the reader curious :: “Have you ever wondered why…?”", "Aliya doesn't know the answer :: It's a way to catch the reader.", "The editor asked for only questions :: There is just one at the start."),
        q("Which popular idea is wrong, according to Madina?", "That running needs expensive things :: “It is widely believed that you need expensive equipment. You don't.”", "That people run in the park :: That's true.", "That you meet new people :: That's a real plus."),
        q("Who are most of the runners?", "People who have just started :: “Surprisingly, most of them are beginners.”", "Professional athletes :: That's why the word is surprisingly.", "Doctors :: Only Madina is a doctor."),
      ],
      choose: [
        gap("Catch the reader.", "Have you ever ___ why cats sleep so much?", "wondered :: = asked yourself.", "wandered :: = walked without a plan.", "wonder :: Have you ever + third form."),
        gap("Your readers don't expect this fact.", "___, the oldest runner is 81.", "Surprisingly :: = this is a surprise.", "Obviously :: = everyone can see it.", "Sadly :: It isn't sad news!"),
        gap("Say what you like better.", "I prefer walking ___ running.", "to :: prefer A to B.", "than :: than goes with rather or better.", "from :: prefer A to B."),
        gap("Finish with an invitation.", "Why not ___ it yourself?", "try :: Why not + base form.", "to try :: No to after why not.", "trying :: Why not + base form."),
      ],
      build: [
        build("Open an article about sleep.", "Have|you|ever|wondered|why|we|dream?", "Have you ever wondered why + normal word order."),
        build("Name a common belief. One word is extra!", "It|is|widely|believed|that|breakfast|is|essential.", "It is widely believed that…", { extra: ["wide"] }),
        build("Add one more plus for cycling.", "What's|more,|it|costs|you|almost|nothing.", "What's more, …"),
      ],
      fix: [
        fix("Have you ever wondered why do people run?", ["Have you ever wondered why people run?"], /\bwhy do people\b/, "Inside a longer question, one word is extra.", "wondered why + person + verb.", "word_order"),
        fix("I prefer fresh air than a gym.", ["I prefer fresh air to a gym.", "I prefer fresh air to the gym."], /\bthan\b/, "Change one word.", "prefer A to B.", "prepositions"),
        fix("It is wide believed that sugar is bad.", ["It is widely believed that sugar is bad."], /\bwide believed\b/, "We need an adverb.", "widely believed.", "vocabulary"),
      ],
      talk: [
        talk("Write a title and a first question for an article about a healthy habit.", "Title + Have you ever wondered why…?", "Ten Minutes of Silence. Have you ever wondered why the calmest people never hurry in the morning?", 12, /\bhave you ever\b|\bwondered\b/, "Catch the reader: Have you ever wondered why…?", [
          rule(/\bwondered why do (\w+)/, "wondered why $1", "wondered why + person + verb.", "word_order"),
          rule(/\bwondered why (?:does|did|is|are) /, "…", "wondered why + person + verb: no question word order inside.", "word_order"),
        ]),
        talk("Give a surprising fact and one more plus.", "Surprisingly, … What's more, …", "Surprisingly, you don't need any special skills. What's more, you can do it on the bus.", 13, /\b(surprisingly|interestingly|obviously|sadly)\b|\bwhat is more\b/, "Use both: Surprisingly, … What's more, …"),
        talk("Give your opinion and invite the reader.", "Personally, I… So next time you…, why not…?", "Personally, I prefer mornings to evenings. So next time you wake up early, why not try it?", 14, /\bpersonally\b|\bwhy not\b/, "Finish with: So next time you…, why not…?", [
          rule(/\bprefer (\w+(?: (?!more\b)\w+)?) than\b/, "prefer $1 to", "prefer A to B.", "prepositions"),
          rule(/\bwhy not to (\w+)/i, "why not $1", "Why not + base form.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "UP-R3-01",
    "Today you'll review topics 5–6 at a charity run: dramatic sentences, gentle suggestions and the passive.",
    [
      "Never have I seen so many runners! :: Never first → question word order",
      "Don't you think we should start slowly? :: a gentle suggestion",
      "Erik talked me into running the half marathon. :: persuaded me",
      "Hardly any of us had run that far before. :: almost none of us",
      "We were given T-shirts and medals. :: somebody gave them to us",
      "This year's run is thought to be the biggest ever. :: people think that it is",
    ],
    {
      understand: [
        q("Why is Dana running the half marathon?", "Erik persuaded her :: “Erik talked me into running the half marathon.”", "She loves running :: “I'm terrified.”", "Her doctor told her to :: It was Erik's idea."),
        q("Is Dana the only one with little experience?", "No, almost nobody had run so far before :: “Hardly any of us had run that far before last spring.”", "Yes, all the others are champions :: hardly any = almost none.", "Nobody knows :: Madina explains it."),
        q("What did the runners get before the start?", "T-shirts and medals :: “We were given T-shirts and medals already.”", "Money for charity :: They got T-shirts and medals.", "Baursaks :: Not in this dialogue."),
      ],
      choose: [
        gap("Dramatic!", "Never ___ such a crowd!", "have I seen :: Never first → question word order.", "I have seen :: The verb comes first after Never.", "I saw :: Never have I seen…"),
        gap("Your friend persuaded you to dance.", "She talked me into ___.", "dancing :: talk into + -ing.", "dance :: talk into + -ing.", "to dance :: talk into + -ing, but persuade to."),
        gap("The organisers gave everyone water.", "We ___ water at the finish.", "were given :: Passive: we got it.", "gave :: This means we gave it to others.", "were giving :: This isn't a passive."),
        gap("People think he's the oldest runner in the country.", "He is thought ___ the oldest runner.", "to be :: is thought to be.", "that he is :: It is thought that he is…", "he is :: is thought to be."),
      ],
      build: [
        build("Suggest gently that you rest.", "Don't|you|think|we|need|a break?", "Don't you think…?"),
        build("Almost none of your colleagues came. One word is extra!", "Hardly|any|of|my colleagues|came|to|the picnic.", "hardly any of + group.", { extra: ["didn't"] }),
        build("Report what people expect.", "The race|is|expected|to|start|at|noon.", "is expected to + verb."),
      ],
      fix: [
        fix("To us were given T-shirts.", ["We were given T-shirts.", "T-shirts were given to us."], /^to us\b/, "Start with We.", "We were given…", "word_order"),
        fix("This run is thought that it is the biggest.", ["This run is thought to be the biggest.", "It is thought that this run is the biggest."], /\brun is thought that\b/, "Two patterns are mixed. Choose one.", "is thought to be.", "word_order"),
        fix("She talked me into to run ten kilometres.", ["She talked me into running ten kilometres."], /\binto to run\b/, "Change the form after into.", "talk someone into + -ing.", "verb_form"),
      ],
      talk: [
        talk("Tell me about a big event you took part in. Make the first sentence dramatic!", "Never have I seen…", "Never have I seen so many people singing together. It was a concert in the main square.", 12, /\bnever have i\b/, "Start with: Never have I seen…", [rule(/\bNever I have\b/i, "Never have I", "Never first → question word order.", "word_order")]),
        talk("What were you given or offered there? Who talked you into going?", "We were given… … talked me into…", "We were given candles at the entrance. My sister talked me into going, and I'm glad she did.", 13, /\b(was|were) (given|offered|shown|told|asked)\b|\btalked me into\b/, "Use both: We were given… … talked me into …ing."),
        talk("Your friend wants to run a marathon tomorrow without training. What do you say?", "Don't you think…?", "Don't you think you should start with five kilometres? Isn't it a bit dangerous without training?", 12, /\b(do|is|would|should) not\b/, "Suggest it gently: Don't you think you should…?"),
      ],
    },
  ),
];
