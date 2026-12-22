import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 3 «Body and Health». Language only, no medical advice. */
export const IN_03 = [
  lesson(
    "IN-03-01",
    "Today you'll learn to say what hurts and how you hurt yourself.",
    [
      "I think I've sprained my ankle. :: sprain = hurt a joint by turning it badly",
      "I cut my finger while I was cooking. :: how it happened",
      "I've got a pain in my shoulder. :: a pain in + part of the body",
      "It hurts when I walk. :: hurt = give pain",
      "My back is killing me! :: it hurts a lot (informal)",
      "It's swollen and bruised. :: swollen = bigger than normal; bruised = blue or purple",
    ],
    {
      understand: [
        q("How did Erik hurt his ankle?", "He fell at the climbing wall :: “I fell at the climbing wall.”", "He was cooking :: That's how he cut his finger.", "He was hiking with tourists :: It happened at the climbing wall."),
        q("When does the ankle hurt?", "When he walks :: “It hurts when I walk.”", "Only at night :: He doesn't say that.", "It doesn't hurt :: He's limping!"),
        q("Erik says: “My whole body is killing me!” What does he mean?", "Everything hurts a lot :: killing me = it hurts a lot. It's informal.", "He is dying :: It's only an expression.", "He is tired of cooking :: He talks about pain."),
      ],
      choose: [
        gap("You turned your foot badly when you were running.", "I've ___ my ankle.", "sprained :: A sprain is an injury of a joint.", "cut :: You cut yourself with a knife or glass.", "bruise :: After I've, use the third form, and a bruise is only a mark on the skin."),
        gap("Your shoulder hurts.", "I've got a pain ___ my shoulder.", "in :: a pain in + part of the body.", "on :: The preposition is in.", "of :: The preposition is in."),
        gap("Your ankle is much bigger than yesterday.", "My ankle is ___.", "swollen :: swollen = bigger than normal because of an injury.", "bruised :: bruised is about colour: blue or purple.", "killing :: You need the whole phrase: is killing me."),
        gap("You had an accident in the kitchen.", "I cut my finger while I ___ onions.", "was chopping :: The long action in the middle of which it happened.", "chopped :: After while, use was / were + -ing for a long action.", "have chopped :: We need the past continuous here."),
      ],
      build: [
        build("Tell a friend about your bad back.", "My|back|is|killing|me|today!", "My back is killing me."),
        build("Say when your knee hurts.", "It|hurts|when|I|go|upstairs.", "It hurts when + I do something.", { also: ["When I go upstairs it hurts"] }),
        build("You've had an accident with your arm. One word is extra!", "I|think|I've|broken|my|arm.", "I've + third form.", { extra: ["broke"] }),
      ],
      fix: [
        fix("My shoulder is ill.", ["My shoulder hurts.", "I've got a pain in my shoulder.", "I have a pain in my shoulder."], /\bshoulder is ill\b/, "People are ill. What does a shoulder do?", "A part of the body hurts, or you've got a pain in it.", "vocabulary"),
        fix("I have broken the leg.", ["I have broken my leg.", "I've broken my leg."], /\bbroken the leg\b/, "Whose leg is it?", "With parts of the body, use my, your, his…", "pronouns"),
        fix("I was cut my finger while I was cooking.", ["I cut my finger while I was cooking."], /\bi was cut\b/, "The first was is not needed.", "I cut my finger: cut – cut – cut.", "verb_form"),
      ],
      talk: [
        talk("Have you ever hurt yourself? What happened?", "What were you doing? You can invent a story.", "I sprained my wrist while I was playing volleyball.", 6, /\b(hurt|sprained|broke|broken|cut|twisted|burned|burnt|bruised|fell)\b/, "Ouch! Try: I sprained / cut / broke my… while I was …ing."),
        talk("How did it feel, and what did it look like?", "It hurt when… It was swollen / bruised.", "It hurt when I moved my hand, and it was swollen and bruised.", 6, /\b(hurt|hurts|pain|swollen|bruised|killing)\b/, "Try: It hurt when I… It was swollen."),
        talk("What hurts after a long day at work or a long journey?", "Use an informal phrase.", "After a long day at the computer, my back is killing me.", 6, /\b(killing me|hurt|hurts|pain)\b/, "I know the feeling! Try: My … is killing me.", [
          rule(/\bmy (head|back|leg|arm|neck|shoulder|knee|eyes?|feet|foot) (?:is|are) ill\b/, "my $1 hurts", "A part of the body hurts. It isn't ill.", "vocabulary"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-03-02",
    "Today you'll learn to say how sure you are about the future: from “maybe” to “definitely”.",
    [
      "It might be a sprain. :: might / may / could = it's possible",
      "You'll definitely be fine by Friday. :: definitely = 100% sure",
      "I probably won't be able to play on Saturday. :: probably comes before won't",
      "It could take two weeks to heal. :: heal = get better (an injury)",
      "If you don't rest it, it'll get worse. :: a warning",
      "I doubt I'll be back before May. :: doubt = think that it's not likely",
    ],
    {
      understand: [
        q("Does the doctor know exactly what the problem is?", "Not yet, so they need an X-ray :: “It might be a sprain, or it could be a small fracture.”", "Yes, it's a fracture :: “It could be” = only possible.", "Yes, everything is fine :: The ankle needs rest."),
        q("What happens if Erik doesn't rest?", "The ankle will get worse :: “If you don't rest it, it'll get worse.”", "It will heal faster :: It's the opposite.", "He will lose his job :: The doctor talks about the ankle."),
        q("Who will lead the Korean group?", "Dana :: “You'll definitely have to lead the Korean group!”", "Erik, on Saturday :: The doctor doubts it.", "The doctor :: The doctor has other work!"),
      ],
      choose: [
        gap("Dark clouds, but also some sun. You aren't sure.", "It ___ rain later.", "might :: might = it's possible.", "will definitely :: You aren't sure.", "won't :: This means you're sure it stays dry."),
        gap("You're ill, and the match is tomorrow. You think you can't play.", "I ___ be able to play tomorrow.", "probably won't :: In negatives: probably before won't.", "won't probably :: The order is probably won't.", "may can :: may and can don't go together."),
        gap("You think your team has very little chance.", "I ___ we'll win.", "doubt :: doubt = I don't think so.", "sure :: The phrase is I'm sure, and it's the opposite.", "might :: might needs a verb: we might win."),
        gap("A warning to a friend with a cough.", "If you ___ to the doctor, it'll get worse.", "don't go :: After if, use the present.", "won't go :: No will after if here.", "didn't go :: This is about an imaginary situation."),
      ],
      build: [
        build("You're not sure about the time. A repair takes one week or more.", "It|could|take|a week|to|fix|the car.", "It could take + time + to…"),
        build("Tell a nervous friend that everything will be OK.", "You'll|definitely|pass|the exam|on Monday.", "will + definitely + verb.", { also: ["On Monday you'll definitely pass the exam"] }),
        build("You don't expect to come to the party. One word is extra!", "I|probably|won't|be able to|come.", "No can after won't.", { extra: ["can"] }),
      ],
      fix: [
        fix("Maybe I will can come tomorrow.", ["Maybe I will be able to come tomorrow.", "Maybe I'll be able to come tomorrow.", "I might be able to come tomorrow.", "Maybe I can come tomorrow."], /\bwill can\b/, "can has no future form. Use be able to.", "will be able to, or might be able to.", "verb_form"),
        fix("You will be fine definitely.", ["You will definitely be fine.", "You'll definitely be fine."], /\bfine definitely\b/, "Move one word.", "will + definitely / probably + verb.", "word_order"),
        fix("If you won't rest, it'll get worse.", ["If you don't rest, it'll get worse.", "If you don't rest, it will get worse."], /\bif you will not\b/, "Change the verb after if.", "if + present, then will.", "tenses"),
      ],
      talk: [
        talk("What might happen in your life next year? You aren't sure yet.", "I might… / I may…", "I might change my job, or I may start my own small business.", 6, /\b(might|may|could)\b/, "If you're not sure, say: I might…", [rule(/\b(might|may) to (\w+)/, "$1 $2", "might and may take a verb without to.", "verb_form"), rule(/\bwill can\b/, "will be able to", "can has no future form: will be able to.", "verb_form")]),
        talk("What will definitely or probably happen this week?", "Something you're almost sure about.", "I'll definitely see my parents on Sunday, but I probably won't have time for the gym.", 7, /\b(definitely|probably)\b/, "How sure are you? Add definitely or probably.", [rule(/\bwon't probably\b/, "probably won't", "The order is probably won't.", "word_order")]),
        talk("Give a friend who sleeps four hours a night a friendly warning.", "If you don't…, you'll…", "If you don't sleep more, you'll feel terrible, and you might get ill.", 8, /\bif\b/, "Good. Make it a warning: If you don't…, you'll…", [rule(/\bif you won't\b/, "if you don't", "After if, use the present: if you don't.", "tenses")]),
      ],
    },
  ),
  lesson(
    "IN-03-03",
    "Today you'll learn to explain at the clinic what's wrong and ask the right questions.",
    [
      "I've had a headache since Monday. :: it started on Monday and I still have it",
      "It gets worse at night. :: get worse = become more serious",
      "I feel dizzy and a bit sick. :: dizzy = the room is moving; sick = you may vomit",
      "I'm allergic to penicillin. :: allergic to something",
      "Is it anything serious? :: ask how bad it is",
      "Should I come back if it doesn't get better? :: ask what to do next",
    ],
    {
      understand: [
        q("When did Sam's headache start?", "On Monday :: “I've had a headache since Monday.”", "Last night :: It gets worse at night, but it began earlier.", "At ten o'clock :: Ten is the time of his appointment."),
        q("What must Madina know about Sam?", "He is allergic to penicillin :: She asks before giving any advice.", "He is afraid of doctors :: He doesn't say that.", "He never drinks water :: She tells him to drink lots of water."),
        q("When should Sam come back?", "On Friday, if he still feels bad :: “Come back on Friday if you still feel bad.”", "Every day :: Only if he doesn't get better.", "Never, it isn't serious :: She gives him a day to come back."),
      ],
      choose: [
        gap("Your throat started to hurt two days ago and still hurts.", "I ___ a sore throat for two days.", "'ve had :: It started in the past and you still have it.", "have :: With “for two days” we need have had.", "had :: This means it's finished."),
        gap("Cats make you sneeze.", "I'm allergic ___ cats.", "to :: allergic to something.", "on :: The preposition is to.", "for :: The preposition is to."),
        gap("The room seems to be moving when you stand up.", "I feel ___.", "dizzy :: That's the word for this feeling.", "myself bad :: In English there's no myself here: I feel bad.", "hurt :: This is about pain or sad feelings."),
        gap("You want to know if you need to worry.", "Is it ___ serious?", "anything :: Is it anything serious? is the natural question.", "nothing :: A question needs anything.", "some :: The word is anything."),
      ],
      build: [
        build("Tell the doctor about your cough.", "I've|had|a cough|since|last|Friday.", "I've had + since + the starting point."),
        build("Say when the pain is stronger.", "The pain|gets|worse|in|the morning.", "get worse = become stronger."),
        build("Ask what to do if the pills don't help. One word is extra!", "Should|I|come back|if|the pills|don't|help?", "Should I + verb, without to.", { extra: ["to"] }),
      ],
      fix: [
        fix("I have a headache since Monday.", ["I've had a headache since Monday.", "I have had a headache since Monday."], /\bi have a headache\b/, "It started on Monday and hasn't stopped.", "have had + since.", "tenses"),
        fix("I feel myself bad.", ["I feel bad.", "I don't feel well.", "I feel ill."], /\bmyself\b/, "One word is extra.", "I feel bad / ill / dizzy, without myself.", "pronouns"),
        fix("I have allergy on nuts.", ["I'm allergic to nuts.", "I have an allergy to nuts.", "I am allergic to nuts."], /\ballergy on\b/, "Try the adjective: I'm a…", "be allergic to something.", "prepositions"),
      ],
      talk: [
        talk("You are at the clinic (it's a role-play). The doctor asks: “What's the problem?”", "Invent it: what's wrong, and since when?", "I've had a bad cough since Sunday, and it gets worse at night.", 8, /\bhave had\b|\bsince\b|\bfor\b/, "And since when? I've had… since…", [
          rule(/\bI have (a [a-z]+(?: [a-z]+)?) (since|for)\b/, "I've had $1 $2", "It started before and is still there: I've had.", "tenses"),
          rule(/\bfeel myself\b/, "feel", "I feel bad, without myself.", "pronouns"),
        ]),
        talk("“How do you feel right now? Are you allergic to anything?”", "Keep it invented: no real medical details needed.", "I feel tired and a bit dizzy. I'm allergic to penicillin.", 7, /\bfeel\b|\ballerg/, "Tell the doctor: I feel… I'm allergic to… / I'm not allergic to anything.", [rule(/\ballergic (?:on|for|from)\b/, "allergic to", "allergic to something.", "prepositions")]),
        talk("Before you leave, ask the doctor two questions.", "Is it…? Should I…?", "Is it anything serious? Should I come back if I don't feel better?", 8, /\bshould i\b|\bis it\b/, "Try: Is it anything serious? Should I…?", [rule(/\bshould I to\b/, "should I", "Should I + verb, without to.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-03-04",
    "Today you'll learn to imagine a moment in the future: what will be happening and what will be finished.",
    [
      "This time next week I'll be lying on a beach. :: in the middle of the action at that time",
      "By June I'll have finished my internship. :: it will be finished before June",
      "Will you be using the car tonight? :: a polite question before you ask for something",
      "I won't have finished by then. :: not ready at that time",
      "By the time you get this, I'll have left. :: first I leave, then you get it",
    ],
    {
      understand: [
        q("Where does Madina hope to work in a year?", "At a children's hospital :: “I'll be working at the children's hospital — I hope!”", "At the same podcast :: Aliya works on the podcast.", "At a sports club :: She wants to be a paediatrician, a children's doctor."),
        q("Will Madina still be an intern in July?", "No, she will be finished :: “By June I'll have finished my internship.”", "Yes, until 2030 :: 2030 is about becoming a paediatrician.", "She doesn't know :: She says it clearly."),
        q("What will Madina be doing in seven days?", "Taking exams :: “I'll be sitting my exams.” sit an exam = take an exam.", "Lying on a beach :: Not this time!", "Resting at home :: She says “Ugh” because of the exams."),
      ],
      choose: [
        gap("Your flight is tomorrow at 9:00 and lasts five hours. It's about 11:00 tomorrow.", "At 11 tomorrow we ___ to Istanbul.", "'ll be flying :: At 11 you'll be in the middle of the flight.", "'ll have flown :: This means the flight is finished.", "fly :: We need to show the middle of the action."),
        gap("The film ends at 9:30. Your friend arrives at 10:00.", "By 10 the film ___.", "will have finished :: Finished before 10.", "will be finishing :: At 10 it won't be ending any more.", "finishes :: With by + time in the future: will have + third form."),
        gap("You need your sister's laptop. Ask politely.", "___ your laptop this evening?", "Will you be using :: A soft way to ask about plans.", "Will you have used :: This asks if the action will be finished.", "Do you used :: The form is wrong."),
        gap("You have three days, but you need a week.", "I ___ the report by Friday.", "won't have finished :: On Friday it won't be ready.", "won't finished :: The word have is missing.", "'ll have finished :: This means it will be ready."),
      ],
      build: [
        build("Imagine your holiday in exactly one week.", "This time|next week|I'll|be|swimming|in the sea.", "I'll be + -ing.", { also: ["I'll be swimming in the sea this time next week"] }),
        build("Your course ends in May.", "By|the summer|I'll|have|finished|the course.", "I'll have + third form.", { also: ["I'll have finished the course by the summer"] }),
        build("Leave a note for your flatmate. One word is extra!", "By the time|you|read|this,|I'll|have|gone.", "After by the time, use the present: you read.", { extra: ["will"] }),
      ],
      fix: [
        fix("This time next week I will lie on a beach.", ["This time next week I'll be lying on a beach.", "This time next week I will be lying on a beach."], /\bwill lie\b/, "At that moment you'll be in the middle of it.", "will be + -ing.", "tenses"),
        fix("By 2030 I will finish university.", ["By 2030 I will have finished university.", "By 2030 I'll have finished university."], /\bwill finish\b/, "It'll be done before 2030.", "by + time: will have + third form.", "tenses"),
        fix("In ten years I'll living by the sea.", ["In ten years I'll be living by the sea.", "In ten years I will be living by the sea."], /\bwill living\b/, "One small word is missing.", "will be + -ing.", "verb_form"),
      ],
      talk: [
        talk("What will you be doing this time tomorrow?", "Imagine exactly this time.", "This time tomorrow I'll be sitting in a meeting with my boss.", 6, /\bwill be \w+ing\b/, "Imagine the moment: I'll be …ing.", [rule(/\b(I'll|I will) (?!bring|sing|ring)(\w+ing)\b/, "$1 be $2", "will be + -ing.", "verb_form")]),
        talk("What will you have done by the end of this year?", "One or two things that will be finished.", "By the end of the year I'll have read ten books and passed my driving test.", 8, /\bwill have\b/, "Think of a finished result: By December I'll have…", [rule(/\bby ((?:the end of )?(?:the |this |next )?\w+),? I(?:'ll| will) (finish|pass|learn|start|open)\b/, "by $1 I'll have {$2:pp}", "by + time: will have + third form.", "tenses")]),
        talk("Imagine your life in ten years. Where will you be living and working?", "In ten years I hope I'll be…", "In ten years I hope I'll be living by the sea and working from home.", 9, /\bwill be\b/, "Dream a little! In ten years I hope I'll be …ing."),
      ],
    },
  ),
  lesson(
    "IN-03-05",
    "Today you'll learn to talk about numbers and parts of a group: a third, half, one in five.",
    [
      "About a third of our listeners walk to work. :: a third = 1/3; about = not exactly",
      "One in five people never do any sport. :: 20%",
      "Nearly half of us skip breakfast. :: nearly = a little less than; skip = not have",
      "It's two and a half million. :: 2.5 million: no -s",
      "The number of people who cycle has doubled. :: doubled = is now two times bigger",
      "That surprised me — I thought it would be higher. :: react to a number",
    ],
    {
      understand: [
        q("What does Madina not like about the results?", "Many people do no sport or skip breakfast :: “As a doctor-to-be, I'm not happy!”", "Too many people cycle :: Cycling is good news.", "Too few people answered :: Sam asks about that."),
        q("How has cycling changed?", "Two times more people cycle now :: “The number of people who cycle has doubled.”", "Half as many people cycle now :: doubled = two times more.", "It hasn't changed :: It has doubled since last year."),
        q("How many people answered the survey?", "2,500 :: Two and a half thousand.", "2,500,000 :: “Not two and a half million — yet!”", "250 :: Two and a half thousand is 2,500."),
      ],
      choose: [
        gap("33% of your colleagues speak Kazakh at home.", "About a third ___ my colleagues speak Kazakh at home.", "of :: a third of + group.", "from :: Fractions take of.", "in :: Fractions take of."),
        gap("10 out of 50 students came by bike.", "One ___ five students came by bike.", "in :: one in five = 20%.", "from :: We say one in five or one out of five.", "of :: We say one in five or one out of five."),
        gap("Say 3,000,000.", "The city has three ___ people.", "million :: After a number: million, no -s.", "millions :: No -s after a number.", "millions of :: This is for an unknown number: millions of people."),
        gap("48% of people drink coffee every day.", "Nearly ___ of us drink coffee every day.", "half :: half of us, without the or a.", "the half :: No the before half here.", "a half from :: half of, without a."),
      ],
      build: [
        build("Share a survey result: about 25%.", "About|a quarter|of|our students|have|a pet.", "About + fraction + of + group."),
        build("The number of tourists is two times bigger now.", "The number|of|tourists|has|doubled|since|last year.", "The number of… has…", { also: ["Since last year the number of tourists has doubled"] }),
        build("React to a surprising number. One word is extra!", "That|surprised|me.|I|thought|it|would|be|lower.", "I thought it would be…", { extra: ["will"] }),
      ],
      fix: [
        fix("One third from our listeners walk to work.", ["One third of our listeners walk to work.", "A third of our listeners walk to work."], /\bthird from\b/, "Change the preposition.", "a third of, half of, most of.", "prepositions"),
        fix("Two millions people live here.", ["Two million people live here."], /\bmillions\b/, "After a number, look at the ending.", "two million, five hundred: no -s.", "vocabulary"),
        fix("The half of my friends work from home.", ["Half of my friends work from home.", "Half my friends work from home."], /\bthe half\b/, "One word is extra.", "half of my friends, without the.", "articles"),
      ],
      talk: [
        talk("Think of your friends or colleagues. What do they do in the morning?", "Use half, a third, most…", "About half of my colleagues skip breakfast, and nearly a third drink only coffee.", 8, /\b(half|third|quarter|most|one in|percent)\b/, "Add a number: About half of my friends…", [
          rule(/\b(half|third|quarter|most) from\b/, "$1 of", "half of, a third of: always of.", "prepositions"),
          rule(/\bthe half of\b/, "half of", "half of, without the.", "articles"),
        ]),
        talk("How many people live in your city or country? Is the number growing?", "The number of… has…", "About twenty million people live in Kazakhstan. The number has grown a lot in ten years.", 9, /\b(million|thousand|hundred|number)\b/, "Try a number: About … million people live in…", [rule(/\b(one|two|three|four|five|six|seven|eight|nine|ten|twenty|\d+) (million|thousand|hundred)s\b/, "$1 $2", "After a number there is no -s: two million.", "vocabulary")]),
        talk("One in three adults sleeps less than seven hours. Are you surprised?", "That surprised me… / That didn't surprise me…", "That didn't surprise me. I thought it would be even higher.", 7, /\bsurpris|\bthought\b|\bexpected\b/, "How do you feel about this number? That surprised me — I thought it would be…"),
      ],
    },
  ),
  lesson(
    "IN-03-06",
    "Today you'll write an opinion essay step by step: your view, your reasons, the other side and a conclusion.",
    [
      "In my view, everyone should do some exercise. :: in my view = I think (more formal)",
      "Firstly, if people walk more, they'll feel better. :: your first reason",
      "On the other hand, not everyone has time. :: the opposite side",
      "By 2030, more people will have started cycling. :: finished before 2030",
      "To sum up, a little exercise is better than none. :: the conclusion",
    ],
    {
      understand: [
        q("What is Aliya's main opinion?", "Everyone should do some exercise :: She says it in the first sentence: “In my view…”", "Only young people need sport :: She says everyone.", "Gyms are the best place for sport :: She says gyms can be expensive."),
        q("What is the other side of the question?", "Time and money can be a problem :: “Not everyone has time, and gyms can be expensive.”", "Sport is boring :: She says it's social.", "Volleyball is dangerous :: It's her example of social sport."),
        q("What does she say in the conclusion?", "Even a little sport is good :: “A little exercise is better than none.”", "Everybody must train every day :: She asks for only a little.", "Cycling is too popular :: She hopes more people will start."),
      ],
      choose: [
        gap("You start an essay with your opinion.", "___, children need more free time.", "In my view :: Good for an essay.", "For my mind :: We say to my mind or in my view.", "By the way :: This is for a new topic in a chat."),
        gap("You have given two reasons. Now you show the opposite side.", "___, sport can be expensive.", "On the other hand :: It introduces the opposite view.", "Thirdly :: This adds one more reason for the same side.", "To sum up :: This is for the last sentence."),
        gap("You finish the essay.", "___, walking is good for everyone.", "To sum up :: It introduces the conclusion.", "Firstly :: This is for the first reason.", "At the end of :: The phrase isn't complete."),
        gap("A realistic result.", "If people walk more, they ___ better.", "'ll feel :: if + present, then will.", "'d feel :: This is about an imaginary situation.", "felt :: After if + present, use will."),
      ],
      build: [
        build("Give your opinion about sport at school.", "In|my view,|every school|should|have|a gym.", "In my view, then who should do what."),
        build("Show the other side.", "On|the other hand,|not|everyone|likes|team sports.", "not everyone + verb with -s."),
        build("Write a hopeful sentence about 2035. One word is extra!", "By 2035,|many|cities|will|have|built|bike lanes.", "will have + third form.", { extra: ["build"] }),
      ],
      fix: [
        fix("On my opinion, sport is important.", ["In my opinion, sport is important."], /\bon my opinion\b/, "Change the preposition.", "in my opinion, in my view.", "prepositions"),
        fix("If people will walk more, they'll feel better.", ["If people walk more, they'll feel better.", "If people walk more, they will feel better."], /\bpeople will walk\b/, "One word after if is extra.", "if + present, then will.", "tenses"),
        fix("Not everyone have time for sport.", ["Not everyone has time for sport."], /\beveryone have\b/, "everyone is grammatically one person.", "everyone has, everyone likes.", "verb_form"),
      ],
      talk: [
        talk("Essay: “Should everyone do sport?” Write your opinion.", "One clear sentence: In my view, …", "In my view, everyone should do sport at least twice a week.", 6, /\bin my (view|opinion)\b|\bthink\b|\bbelieve\b/, "Start like an essay: In my view, …", [rule(/\b(?:on|by|for) my (opinion|view)\b/, "in my $1", "in my opinion, in my view.", "prepositions")]),
        talk("Now give two reasons.", "Firstly, … Secondly, …", "Firstly, sport helps people sleep better. Secondly, it's a good way to meet new friends.", 10, /\bfirst(ly)?\b|\bsecond(ly)?\b/, "Good reasons. Put them in order: Firstly, … Secondly, …"),
        talk("Show the other side and finish your essay.", "On the other hand, … To sum up, …", "On the other hand, not everyone has free time. To sum up, even a short walk is better than nothing.", 12, /\bother hand\b|\bto sum up\b|\bhowever\b/, "Use both: On the other hand, … To sum up, …", [rule(/\beveryone (have|like|want|need)\b/, "everyone {$1:s}", "everyone + verb with -s (everyone has).", "verb_form")]),
      ],
    },
  ),
];
