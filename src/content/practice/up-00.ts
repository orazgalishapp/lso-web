import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 0 «Old Friends». */
export const UP_00 = [
  lesson(
    "UP-00-01",
    "Today you'll learn to talk about old friends and choose the right form after manage, persuade and can't help.",
    [
      "We've kept in touch since university. :: keep in touch = still write or call each other",
      "We've drifted apart a bit. :: slowly become less close, without an argument",
      "I managed to find a job I love. :: manage to do = succeed in something difficult",
      "I can't help laughing when I see our old photos. :: can't help + -ing = can't stop myself",
      "She persuaded me to come to the reunion. :: persuade + person + to do; reunion = a meeting of old friends",
      "It's worth catching up more often. :: catch up = share all the news",
    ],
    {
      understand: [
        q("Why did Sam come?", "Ellie talked him into it :: “Ellie persuaded me to come — she said I'd regret it otherwise.”", "He was in the city for work :: He talks about Ellie, not about work.", "Zarina invited him :: Sam is meeting Zarina for the first time."),
        q("How does Zarina already know something about Sam?", "She reads his blog :: “I've read your blog. I can't help laughing at your stories.”", "They studied together :: Dana has to introduce them.", "They met at the wedding :: They're meeting now."),
        q("Was it easy for Madina to come?", "No, but she got a free night :: “She managed to get the night off.” manage = it wasn't easy.", "Yes, she's always free in the evening :: She had to get the night off.", "She can't come at all :: “She'll be here at eight!”"),
      ],
      choose: [
        gap("You tried three times and finally passed your driving test.", "I finally managed ___ my driving test.", "to pass :: manage to do.", "passing :: After manage we need to + verb.", "pass :: After manage we need to + verb."),
        gap("You know it isn't polite, but the video is too funny.", "I can't help ___ at this video.", "laughing :: can't help + -ing = can't stop myself.", "to laugh :: After can't help we use -ing.", "but to laugh :: Here the pattern is can't help + -ing."),
        gap("You and your school friends slowly stopped writing. Nobody was angry.", "We've ___ over the years.", "drifted apart :: It happened slowly and without an argument.", "fallen out :: This means you had an argument.", "broken up :: This is about the end of a romantic relationship."),
        gap("Your wife wanted a dog. You didn't, but now you have one.", "My wife persuaded ___ a dog.", "me to get :: persuade + person + to do.", "me getting :: persuade + person + to do.", "to me get :: No to before the person."),
      ],
      build: [
        build("Say that you still write to your classmates.", "I've|kept|in touch|with|most of|my classmates.", "keep in touch with + people."),
        build("Your friend talked you into a trip. One word is extra!", "He|persuaded|me|to|join|them|in Georgia.", "persuade + person + to do.", { extra: ["joining"] }),
        build("Recommend a lecture to a colleague.", "It's|worth|watching|the lecture|to|the very|end.", "worth + -ing."),
      ],
      fix: [
        fix("I managed finding a flat in the centre.", ["I managed to find a flat in the centre."], /\bmanaged finding\b/, "Which form comes after manage?", "manage, decide, refuse, can afford + to do.", "verb_form"),
        fix("She persuaded me that I come to the party.", ["She persuaded me to come to the party."], /\bthat i come\b/, "Make it shorter: person + to do.", "persuade someone to do something.", "verb_form"),
        fix("We keep contact since university.", ["We've kept in touch since university.", "We have kept in touch since university.", "We've been in touch since university.", "We've stayed in touch since university."], /\bwe keep\b/, "Two things: the phrase is in touch, and since needs a different tense.", "have kept in touch + since.", "tenses"),
      ],
      talk: [
        talk("Which old friend have you kept in touch with, and which have you drifted apart from?", "How did it happen?", "I've kept in touch with my roommate, but I've drifted apart from most of my classmates since I moved.", 11, /\bin touch\b|\bdrifted\b/, "Use both: I've kept in touch with…, but I've drifted apart from…", [
          rule(/\bkeep(?:ing)? contact with\b/, "keep in touch with", "keep in touch with someone.", "vocabulary"),
        ]),
        talk("What has someone persuaded you to do? Are you glad you did it?", "… persuaded me to…", "My cousin persuaded me to try paragliding. I was terrified, but I'm really glad I did it.", 10, /\b(persuaded|convinced|talked)\b/, "Use the pattern: … persuaded me to…", [
          rule(/\bpersuaded me (go|try|come|buy|take|start|move|apply|learn)\b/, "persuaded me to $1", "persuade + person + to do.", "verb_form"),
        ]),
        talk("What can't you help doing, even when you know you shouldn't?", "I can't help …ing", "I can't help checking the news before bed, although it always spoils my mood.", 9, /\bcan not help \w+ing\b/, "Be honest: I can't help …ing…", [rule(/\bcan't help to (\w+)/, "can't help {$1:ing}", "can't help + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-00-02",
    "Today you'll learn to complain about annoying habits and to choose the right future: a timetable, an arrangement, a plan or an offer.",
    [
      "I'm constantly checking my phone. :: constantly + -ing = too often, and it's annoying",
      "I normally cycle to work, but this week I'm taking the bus. :: normally = habit; this week = temporary",
      "My train leaves at 7.40 tomorrow. :: a timetable: present simple",
      "We're flying to Shymkent on Friday. :: booked and arranged: am / is / are + -ing",
      "I'm going to ask for a promotion — I've made up my mind. :: made up my mind = decided",
      "I'll give you a lift, if you like. :: an offer right now; a lift = a ride in my car",
    ],
    {
      understand: [
        q("What annoys Timur?", "Zarina looks at her phone too often :: “You're constantly checking your phone!”", "Zarina works from home :: He talks about the phone.", "Zarina doesn't want to fly :: She knows about the trip and offers to pack."),
        q("Is it normal for Zarina to work at weekends?", "No, only this month :: “I normally don't work at weekends, but this month I'm finishing a big project.”", "Yes, always :: She says normally she doesn't.", "She never works on big projects :: She's finishing one now."),
        q("What has Timur decided?", "To ask for a family recipe :: “I'm going to ask Grandma for her beshbarmak recipe — I've made up my mind.”", "To pack the bags :: Zarina offers to do that.", "To cancel the flight :: They're flying on Friday."),
      ],
      choose: [
        gap("Your brother takes your charger every day. You're angry.", "He ___ my charger!", "'s always taking :: always + -ing shows that it annoys you.", "always takes :: Correct as a fact, but we don't hear that you're annoyed.", "has always taken :: This is only a fact about the past until now."),
        gap("You read the timetable at the station.", "The last bus ___ at 23.15.", "leaves :: Timetables: present simple.", "is going to leave :: This sounds as if the bus made a decision!", "will have left :: This means it's finished before that time."),
        gap("You've booked a table for Friday.", "We ___ at Navat on Friday. Join us!", "'re having dinner :: An arrangement with other people: am / is / are + -ing.", "have dinner :: This sounds like a habit or a timetable.", "'ll have dinner :: This sounds like a sudden idea, but you've already booked."),
        gap("A colleague has missed the bus. You have a car.", "Don't worry, I ___ you a lift.", "'ll give :: A decision and an offer right now.", "give :: An offer needs will.", "'m giving :: This sounds as if it was arranged before."),
      ],
      build: [
        build("Complain about your flatmate.", "She's|constantly|leaving|the lights|on|all night.", "constantly + -ing."),
        build("Tell a friend about a firm decision. One word is extra!", "I've|made up|my mind.|I'm|going to|quit.", "make up my mind = decide.", { extra: ["done"] }),
        build("Compare your habit with this week.", "I|normally|walk,|but|this week|I'm|getting|a taxi.", "First the habit, then this week.", { also: ["This week I'm getting a taxi but I normally walk"] }),
      ],
      fix: [
        fix("My train will leave at 7.40 tomorrow, according to the timetable.", ["My train leaves at 7.40 tomorrow, according to the timetable."], /\bwill leave\b/, "It's a timetable.", "Timetables: present simple, even for tomorrow.", "tenses"),
        fix("Your bag looks heavy. I carry it for you!", ["Your bag looks heavy. I'll carry it for you!", "Your bag looks heavy. I will carry it for you!", "Your bag looks heavy. Shall I carry it for you?"], /(?<!shall )\bi carry\b/, "It's an offer. Something is missing.", "An offer at this moment: I'll…", "tenses"),
        fix("He is constantly forget his keys.", ["He is constantly forgetting his keys.", "He's constantly forgetting his keys.", "He constantly forgets his keys."], /\bconstantly forget\b/, "Look at the form of the verb after is.", "is constantly + -ing.", "verb_form"),
      ],
      talk: [
        talk("What annoying habit do you or your family have?", "… is constantly / always …ing", "My son is constantly leaving his socks on the stairs, and it drives me mad.", 9, /\b(constantly|always|forever) \w+ing\b/, "Show that it annoys you: He's constantly …ing…"),
        talk("What is different in your life this month?", "I normally…, but this month I'm…", "I normally cook at home, but this month I'm ordering food because I'm finishing a report.", 11, /\b(normally|usually)\b.*\b(am|is|are)\b/, "Compare: I normally…, but this month I'm …ing."),
        talk("What have you arranged for the next few days, and what have you decided to do soon?", "I'm meeting… I'm going to…", "I'm meeting my cousins on Saturday; it's all booked. And I'm going to ask for a pay rise.", 11, /\b(am|are) \w+ing\b/, "One arrangement and one decision: I'm …ing on Friday. I'm going to…"),
      ],
    },
  ),
  lesson(
    "UP-00-03",
    "Today you'll learn to talk about the big changes and stages in people's lives.",
    [
      "Since we last met, Timur has got married. :: from that meeting until now",
      "She's settled down in Almaty. :: settle down = start a stable life in one place",
      "He got promoted last spring. :: got a better job in the same company",
      "I'm at the stage where I want something more stable. :: stage = a part of life",
      "Erik went through a difficult time. :: go through = live through something hard",
      "It was a turning point in my life. :: the moment when everything changed",
    ],
    {
      understand: [
        q("What happened to Erik in winter?", "He almost lost his business :: “The business nearly failed in winter.”", "He closed the business :: nearly failed = it survived.", "He moved to Manchester :: He opened an office in Almaty."),
        q("How are things with Erik now?", "Better: he has a new office :: “But now he's opened an office in Almaty.”", "He's looking for a job :: He runs his own company.", "He's still in trouble :: But now he's opened an office."),
        q("What was the turning point for Dana?", "Her job :: “This job was a turning point in my life.”", "Timur's wedding :: That's his news.", "Her graduation :: She mentions it, but the turning point was the job."),
      ],
      choose: [
        gap("Your colleague was a manager. Now she's the director.", "She ___ in May.", "got promoted :: She got a higher position.", "settled down :: This is about a stable home and family life.", "went through :: go through needs an object: a difficult time."),
        gap("After years of travelling, your friend bought a flat and got a steady job.", "He's finally ___.", "settled down :: He's started a stable life.", "sat down :: He's on a chair!", "calmed down :: This means he stopped being angry or nervous."),
        gap("Your last meeting was in 2023. You share the news.", "Since we last ___, I've changed jobs twice.", "met :: After since, a finished past moment.", "have met :: since + past simple for the moment.", "meet :: The meeting is in the past."),
        gap("After that conversation your life changed completely.", "That conversation was a real turning ___.", "point :: a turning point = the moment when everything changed.", "moment :: The fixed phrase is turning point.", "stage :: A stage is a longer part of life."),
      ],
      build: [
        build("Tell an old friend your sister's news.", "Since|we|last|met,|my sister|has|had|twins.", "Since we last met + has + third form.", { also: ["My sister has had twins since we last met"] }),
        build("Describe where you are in life. One word is extra!", "I'm|at|the stage|where|I|need|a change.", "the stage where…", { extra: ["which"] }),
        build("Talk kindly about a friend's hard year.", "She|went|through|a tough|time|after|the divorce.", "go through a tough time.", { also: ["After the divorce she went through a tough time"] }),
      ],
      fix: [
        fix("Since we last met, I changed my job.", ["Since we last met, I have changed my job.", "Since we last met, I've changed my job.", "Since we last met, I have changed jobs.", "Since we last met, I've changed jobs."], /\bi changed\b/, "From that meeting until now: which tense?", "since + present perfect in the main part.", "tenses"),
        fix("He got promote last spring.", ["He got promoted last spring.", "He was promoted last spring."], /\bpromote\b/, "Look at the form after got.", "get promoted, get married, get fired.", "verb_form"),
        fix("I'm on the stage when I want something new.", ["I'm at the stage where I want something new.", "I'm at a stage where I want something new.", "I'm at the stage when I want something new."], /\bon the stage\b/, "On the stage you'd be an actor!", "at the stage where…", "prepositions"),
      ],
      talk: [
        talk("What has changed in your life in the last two years?", "Since…, I've…", "In the last two years I've changed jobs, moved to a bigger flat and learned to drive.", 11, /\b(have|has) \w+/, "Use the present perfect: I've changed… / I've moved…"),
        talk("What was a turning point in your life?", "What happened, and what changed after it?", "Losing my first job was a turning point in my life. After that I started my own business.", 11, /\bturning point\b/, "Use the phrase: … was a turning point in my life."),
        talk("What stage of life are you at now? What do you want from it?", "I'm at the stage where…", "I'm at the stage where I want to settle down, but I'd still like to travel a little.", 11, /\bstage\b/, "Start with: I'm at the stage where…", [rule(/\b(?:on|in) (the|a) stage (where|when)\b/, "at $1 stage $2", "at the stage where…", "prepositions")]),
      ],
    },
  ),
  lesson(
    "UP-00-04",
    "Today you'll learn to catch up on news and to mix past tenses naturally.",
    [
      "I've just got back from Manchester. :: a very short time ago",
      "I was living in a dorm when I first met Madina. :: the background of that moment",
      "I'd never spoken English on the phone before that job. :: before a moment in the past",
      "I've been working at Erik's company for six months. :: started then, still there",
      "I've visited Turkistan three times, but the first time was in 2019. :: how many times until now; then an exact date",
      "Have you heard? Aliya's podcast has won a prize! :: share fresh news",
    ],
    {
      understand: [
        q("Why is Madina late?", "She was at work until a moment ago :: “I've just finished a twelve-hour shift.”", "She overslept :: She was working.", "She was at the dorm :: That's where she lived before."),
        q("Were night shifts easy for Madina at first?", "No, they were new and hard for her :: “I'd never worked night shifts before — it was hard at first.”", "Yes, she had done them before :: She had never worked them before.", "She doesn't work at night :: She does now."),
        q("When did Ellie first visit?", "When Madina lived in the dorm :: “You were living in the dorm when I first visited!”", "Six months ago :: That's when Madina started at the hospital.", "This is her first visit :: “When I first visited” = there was an earlier visit."),
      ],
      choose: [
        gap("You started at this company in June, and you still work there.", "I ___ here since June.", "'ve been working :: Started in the past, still true.", "'m working :: With since we need have been.", "was working :: This means it's over."),
        gap("Your first flight was at the age of 30.", "Before that trip I ___ on a plane.", "'d never been :: Before a past moment: had never.", "'ve never been :: This means you still haven't.", "never was :: For “before that past moment” we use had."),
        gap("You say when it happened.", "The first time I ___ kumis was in 2015.", "tried :: A finished time: past simple.", "have tried :: Not with a finished time like 2015.", "had tried :: Nothing happened after it here, so past simple."),
        gap("Fresh news!", "Have you heard? Zarina ___ a new project!", "has got :: News that matters now: present perfect.", "had got :: This needs another moment in the past.", "was getting :: This describes the middle of a past action."),
      ],
      build: [
        build("Remember how you met your best friend.", "I|was|working|in a café|when|we|first|met.", "The background: was working.", { also: ["When we first met I was working in a café"] }),
        build("Say how the job changed you. One word is extra!", "I'd|never|led|a team|before|that|project.", "had never + third form.", { extra: ["lead"] }),
        build("Share good news about a colleague.", "Have|you|heard?|Our team|has|won|the contest!", "Have you heard? + has + third form."),
      ],
      fix: [
        fix("I have visited London for the first time in 2018.", ["I visited London for the first time in 2018.", "I first visited London in 2018."], /\bhave visited\b/, "2018 is a finished time.", "An exact past date: past simple.", "tenses"),
        fix("I never flew before that trip.", ["I had never flown before that trip.", "I'd never flown before that trip."], /\bnever flew\b/, "Before a moment in the past: which form?", "had never + third form (flown).", "tenses"),
        fix("I'm working here for six months.", ["I've been working here for six months.", "I have been working here for six months.", "I've worked here for six months.", "I have worked here for six months."], /\bi am working\b/, "You started six months ago and are still here.", "have been working + for.", "tenses"),
      ],
      talk: [
        talk("What's your freshest news? Tell me as if we haven't met for ages.", "I've just… / Have you heard?…", "Have you heard? My sister has just bought a house, and I've been helping her with the garden.", 11, /\b(have|has)( \w+)? (\w+ed|\w+en|got|been|bought|won|had|started|done|made|found|left|become|met)\b/, "Use the present perfect: I've just… / … has just…"),
        talk("How did you meet your best friend? What were you doing at that time?", "I was …ing when…", "I was working as a waiter when a customer started talking to me about chess. That was Dias!", 11, /\b(was|were) (\w+ )?\w+ing\b/, "Give the background: I was …ing when we met."),
        talk("What had you never done before your current job or course?", "Before…, I'd never…", "Before this job I'd never spoken in public. Now I give a presentation every month.", 10, /\bhad never\b/, "Go back in time: Before that, I'd never…", [
          rule(/\bI(?:'d| had) never (spoke|went|saw|did|wrote|took|flew|drove|gave)\b/, "I'd never …", "had never + third form: spoken, gone, seen, done, written, taken, flown, driven, given.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "UP-00-05",
    "Today you'll learn to put several adjectives in the right order and to describe places in detail.",
    [
      "It's a lovely old wooden house. :: opinion – age – material – noun",
      "She gave me a beautiful little blue Kazakh bowl. :: opinion – size – colour – origin – noun",
      "Something unusual happened last week. :: something + adjective",
      "It's a ten-minute walk from here. :: ten-minute before a noun: no -s",
      "It's the best option available. :: available comes after the noun here",
      "The house looks completely different now. :: look + adjective",
    ],
    {
      understand: [
        q("What did they find in the house?", "Old photos :: “We found old photos under the floor!”", "A blue bowl :: The bowl was a wedding present.", "Money :: Nobody mentions money."),
        q("Where did the bowl come from?", "It was a wedding present from Grandma :: “Grandma Gulnar gave me a beautiful little blue Kazakh bowl for the wedding.”", "Zarina bought it at the bazaar :: The house is near the bazaar.", "Sam brought it :: Sam sees it for the first time."),
        q("How will the house look when the work is finished?", "Not at all like now :: “The house will look completely different.”", "Exactly the same :: completely different is the opposite.", "Smaller :: Sam doesn't say that."),
      ],
      choose: [
        gap("Describe your new table.", "It's a ___ table.", "beautiful round wooden :: opinion – shape – material.", "wooden beautiful round :: Opinion always comes first, material last.", "round wooden beautiful :: Opinion always comes first."),
        gap("You heard strange noises at night.", "I heard ___ last night.", "something strange :: something + adjective.", "strange something :: The adjective goes after something.", "something strangely :: We need an adjective, not an adverb."),
        gap("The drive takes three hours.", "It's a ___ drive.", "three-hour :: Before a noun: no -s.", "three-hours :: No -s in this kind of adjective.", "three hour's :: No apostrophe and no -s."),
        gap("Your colleague has a new haircut.", "You look ___!", "great :: look + adjective.", "greatly :: After look we use an adjective.", "like great :: like needs a noun."),
      ],
      build: [
        build("Describe your grandmother's scarf.", "It's|a|gorgeous|long|red|silk|scarf.", "opinion – size – colour – material."),
        build("Tell a friend what happened at work. One word is extra!", "Something|funny|happened|at|work|today.", "something + adjective.", { extra: ["funnily"], also: ["Something funny happened today at work"] }),
        build("Explain how far the station is.", "It's|only|a|five-minute|walk|from|my office.", "a five-minute walk from…"),
      ],
      fix: [
        fix("They live in a wooden old lovely house.", ["They live in a lovely old wooden house."], /\bwooden old\b/, "Start with your opinion, finish with the material.", "opinion – age – material – noun.", "word_order"),
        fix("The hotel is a ten-minutes walk from here.", ["The hotel is a ten-minute walk from here."], /\bten minutes\b/, "It works like an adjective here.", "a ten-minute walk, a two-week holiday: no -s.", "vocabulary"),
        fix("There's interesting nothing on TV tonight.", ["There's nothing interesting on TV tonight.", "There is nothing interesting on TV tonight."], /\binteresting nothing\b/, "Change the order.", "nothing / something / anything + adjective.", "word_order"),
      ],
      talk: [
        talk("Describe an object you love. Use at least three adjectives.", "Opinion, size, age, colour, origin, material…", "I love my grandfather's beautiful old silver watch. It's small and heavy, and it still works.", 10),
        talk("Describe a building you like. How far is it from your home?", "It's a…-minute walk / drive.", "There's a charming old brick theatre near me. It's a fifteen-minute walk from my flat.", 11, /\bminute\b|\bhour\b/, "Add the distance: It's a ten-minute walk from…", [
          rule(/\ba (\w+)[- ](minute|hour|day|week)s (walk|drive|ride|trip|flight|holiday)\b/, "a $1-$2 $3", "Before a noun there is no -s: a ten-minute walk.", "vocabulary"),
        ]),
        talk("Has anything unusual happened to you recently?", "Something funny / strange / unusual happened…", "Something funny happened yesterday: my cat got on the bus and rode to the next stop!", 10, /\b(something|nothing|anything)( \w+)?\b/, "Start with: Something … happened…", [
          rule(/\b(funny|strange|unusual|interesting|weird|scary) something\b/, "something $1", "something + adjective.", "word_order"),
        ]),
      ],
    },
  ),
  lesson(
    "UP-00-06",
    "Today you'll write to a friend after a long silence, warmly and naturally.",
    [
      "It's been ages since we last spoke! :: ages = a very long time (informal)",
      "So much has happened since the summer. :: a bridge to your news",
      "I've been meaning to write to you for weeks. :: I wanted to, but I didn't do it",
      "I'm thinking of visiting you in spring. :: an idea, not decided yet",
      "Let's not leave it so long next time! :: let's write sooner",
      "Give my love to your mum. :: say hello to her from me (warm)",
    ],
    {
      understand: [
        q("Who is Ellie writing to?", "Tom, after a long silence :: “It's been ages since we last spoke.”", "Dana :: Dana is helping her with the letter.", "Tom's mum :: She only sends her love to her."),
        q("Why does Ellie write “I've been meaning to write to you for weeks”?", "To say sorry that she didn't write earlier :: She wanted to, but she didn't do it.", "To say that she wrote every week :: It's the opposite!", "To ask Tom why he didn't write :: She's talking about herself."),
        q("What is Ellie's plan for New Year?", "Maybe a trip to Manchester :: “You're thinking of visiting Manchester at New Year.”", "She's definitely staying in Almaty :: She's thinking of a trip.", "A party with her class :: The class is just news."),
      ],
      choose: [
        gap("You last met five years ago.", "It's been ages since we last ___.", "met :: since + the last moment, past simple.", "have met :: After since: the moment, so past simple.", "were meeting :: It's one moment, not a process."),
        gap("You wanted to call your aunt all month, but you didn't.", "I've been ___ to call you all month.", "meaning :: I've been meaning to = I wanted to, but didn't.", "thinking :: think + of + -ing: I've been thinking of calling.", "deciding :: The natural phrase is I've been meaning to."),
        gap("You're considering a trip.", "I'm thinking ___ to Aktau in May.", "of going :: think of + -ing.", "to go :: We don't say think to go.", "going :: The word of is missing."),
        gap("End a letter to a close friend.", "___ to your parents!", "Give my love :: Warm and informal.", "Say my regards :: The phrase is give my regards, and it's formal.", "Send me love :: This asks for love for yourself!"),
      ],
      build: [
        build("Begin the letter.", "It's|been|ages|since|we|last|spoke!", "It's been ages since + past simple."),
        build("Lead into your news. One word is extra!", "So|much|has|happened|since|the wedding.", "So much + has.", { extra: ["have"] }),
        build("Suggest writing more often.", "Let's|not|leave|it|so long|next|time!", "Let's not + base form."),
      ],
      fix: [
        fix("Long time we didn't speak!", ["It's been ages since we last spoke!", "It's been a long time since we last spoke!", "We haven't spoken for ages!", "We haven't spoken for a long time!"], /\bwe did not speak\b/, "Start with It's been…", "It's been ages since we last spoke.", "tenses"),
        fix("I think to visit you in spring.", ["I'm thinking of visiting you in spring.", "I am thinking of visiting you in spring.", "I'm thinking about visiting you in spring."], /\bthink to\b/, "You're considering it. Change the verb and add a small word.", "be thinking of + -ing.", "verb_form"),
        fix("I've been meaning write to you for weeks.", ["I've been meaning to write to you for weeks.", "I have been meaning to write to you for weeks."], /\bmeaning write\b/, "One small word is missing.", "mean to do something.", "verb_form"),
      ],
      talk: [
        talk("Start a letter to a friend you haven't written to for a year.", "Greeting, It's been ages…, I've been meaning to…", "Hi Asel! It's been ages since we last spoke! I've been meaning to write to you for months.", 11, /\bages\b|\bmeaning to\b|\blong time\b/, "Break the silence: It's been ages since… I've been meaning to…"),
        talk("Tell your friend the main news.", "So much has happened since… These days I'm…", "So much has happened since the summer. I've moved to Astana, and these days I'm working on a new project.", 13, /\bhappened\b|\bthese days\b/, "Use a bridge: So much has happened since… These days I'm…"),
        talk("Finish with an idea and a warm goodbye.", "I'm thinking of… Let's not… Give my love to…", "I'm thinking of coming home in March. Let's not leave it so long next time! Give my love to your family.", 13, /\bthinking (of|about)\b|\blove\b|\bso long\b/, "Add warmth: I'm thinking of… Give my love to…", [rule(/\bI think to (?!be\b|myself\b)(\w+)/, "I'm thinking of {$1:ing}", "be thinking of + -ing.", "verb_form")]),
      ],
    },
  ),
];
