import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 0 «A New Chapter» (IN-00-01 has its own file). */
export const IN_00 = [
  lesson(
    "IN-00-02",
    "Today you'll learn to say what is always true and what is true just for now, and which verbs we don't use with -ing.",
    [
      "What are you up to these days? :: A friendly way to ask: what are you doing in your life now?",
      "I usually work from home, but this month I'm working in the office. :: usually = most of the time; this month = only for now",
      "I think it's a great idea. :: think = have an opinion (no -ing)",
      "I'm thinking about doing a master's. :: think about = consider, not decided yet",
      "I don't know anyone here yet. :: know is a state, so no -ing",
      "This soup tastes amazing. :: taste + adjective",
    ],
    {
      understand: [
        q("Where is Timur working this month?", "In the office :: “This month I'm working in the office every day.”", "At home :: He usually works from home, but not this month.", "In a restaurant :: He is only having soup there with Sam."),
        q("How many neighbours does Timur know?", "None yet :: “I don't know anyone in the building yet.”", "A few :: He says he doesn't know anyone yet.", "All of them :: He has just moved in."),
        q("Has Timur decided to invite the whole office?", "No, it's just an idea for now :: “I'm thinking about inviting…” = he is considering it.", "Yes, he has sent the invitations :: “I'm thinking about” means the decision isn't made yet.", "No, he doesn't want them there :: He likes the idea, he just hasn't decided."),
      ],
      choose: [
        gap("You normally cook at home. This week your kitchen is being repaired.", "I usually cook at home, but this week I ___ in cafés.", "'m eating :: It's only for this week, so use am + -ing.", "eat :: This sounds like your normal habit.", "ate :: This is past, but the week isn't over."),
        gap("A friend asks what you think of her new flat.", "I ___ it's really cosy.", "think :: This is your opinion, so no -ing.", "'m thinking :: “I'm thinking” is about a process in your head, not an opinion."),
        gap("You may change your job, but you haven't decided.", "I'm thinking ___ changing my job.", "about :: think about + -ing = consider.", "to :: We don't say “thinking to change”.", "for :: The preposition is about."),
        gap("You try your friend's cake and love it.", "This cake ___ amazing!", "tastes :: taste describes a state here: it tastes good.", "is tasting :: A cake can't taste anything. Only people do that!"),
      ],
      build: [
        build("Ask a friend you haven't seen for a month about their life now.", "What|are|you|up to|these days?", "Start with What are you…"),
        build("You normally drive, but your car is broken this week.", "I|usually|drive,|but|this week|I'm|taking|the bus.", "First the habit (usually), then this week.", { also: ["This week I'm taking the bus but I usually drive"] }),
        build("You're new in the building. One word is extra!", "I|don't|know|anyone|here|yet.", "After don't, use the base form: don't know.", { extra: ["knowing"] }),
      ],
      fix: [
        fix("I'm not knowing anyone in this city.", ["I don't know anyone in this city.", "I know no one in this city.", "I don't know anybody in this city."], /\bknowing\b/, "know is a state, not an action. Use the present simple.", "Verbs like know, want, like and understand don't take -ing.", "tenses"),
        fix("This month I work in the office because my laptop is broken.", ["This month I'm working in the office because my laptop is broken.", "I'm working in the office this month because my laptop is broken."], /\bi work\b/, "Is it always like this, or only this month?", "A temporary situation: am / is / are + -ing.", "tenses"),
        fix("This soup is tasting wonderful.", ["This soup tastes wonderful."], /\btasting\b/, "The soup isn't doing anything. It just has this taste.", "taste, smell and look + adjective: no -ing when we describe something.", "tenses"),
      ],
      talk: [
        talk("What are you up to these days?", "Write 1–2 sentences about your life right now: work, study, a new hobby.", "These days I'm preparing for an English exam and learning to drive.", 5, /\b(am|is|are) (\w+ )?\w+ing\b/, "Good. Now say what is happening just now in your life: These days I'm …ing."),
        talk("What do you usually do, and what is different this month?", "Compare your habit with this month: I usually…, but this month I'm…", "I usually go to the gym after work, but this month I'm staying at home with my son.", 9, /\busually\b.*\b(am|is|are)\b/, "Good. Try both parts: I usually …, but this month I'm …ing."),
        talk("What big change are you thinking about?", "A new job, a course, a trip, a pet? It can be a dream.", "I'm thinking about moving to Astana because my sister lives there.", 5, /\bthinking (about|of)\b/, "Interesting! Try starting with: I'm thinking about …ing.", [
          rule(/\bthinking to (go|buy|start|learn|study|find|get|move|change|take|make|leave)\b/, "thinking about {$1:ing}", "think about + -ing, not think to.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-00-03",
    "Today you'll learn to talk about feelings and personality, and to hear the difference between shocked and shocking.",
    [
      "I felt anxious about the interview. :: anxious = worried and nervous (about something)",
      "She's flexible and honest, but sometimes a bit stubborn. :: flexible = OK with changes; stubborn = never changes her mind",
      "That's unfair! :: unfair = not right, not equal",
      "The news was shocking — I was really shocked. :: -ing = the thing; -ed = how you feel",
      "He's the kind of person who never gives up. :: give up = stop trying",
    ],
    {
      understand: [
        q("What was Erik worried about at the start?", "Money :: “I felt anxious about money all the time.”", "His guests :: They came later in the story, and they cancelled.", "Dana :: Dana is the person who supports him."),
        q("Why does Erik say “That's unfair!”?", "A group cancelled late and didn't pay :: They cancelled two days before and paid nothing.", "Dana didn't help him :: Dana believes in him.", "Aliya asked a difficult question :: He isn't angry with Aliya."),
        q("What does Dana think of Erik?", "He doesn't stop when things are hard :: He never gives up.", "He is often late :: Nobody says this in the podcast.", "He worries too much :: He says he was anxious, but Dana says something different."),
      ],
      choose: [
        gap("You have an exam tomorrow and can't sleep.", "I feel anxious ___ the exam.", "about :: anxious about something.", "for :: The preposition is about.", "from :: The preposition is about."),
        gap("The film was so slow that you fell asleep.", "The film was really ___.", "boring :: -ing describes the thing that causes the feeling.", "bored :: A film can't feel anything. You were bored!"),
        gap("Your friend says “OK, no problem!” when the plan changes again.", "She's very ___.", "flexible :: flexible = she accepts changes easily.", "stubborn :: A stubborn person would refuse to change the plan.", "impatient :: An impatient person can't wait."),
        gap("Everyone got a bonus except you, and you worked the most.", "That's ___!", "unfair :: un- makes the opposite of fair.", "disfair :: The right prefix is un-. Learn it together with the word.", "impatient :: This is about a person who can't wait."),
      ],
      build: [
        build("Describe a friend: two good qualities and one not so good.", "She's|honest|and|hard-working,|but|a bit|stubborn.", "Good things first, then but a bit…", { also: ["She's hard-working and honest but a bit stubborn"] }),
        build("Talk about bad news and your feelings. One word is extra!", "The news|was|shocking|and|I|was|really|sad.", "The news causes the feeling, so it takes -ing.", { extra: ["shocked"], also: ["I was really sad and the news was shocking", "The news was really shocking and I was sad", "I was sad and the news was really shocking"] }),
        build("Describe someone who always keeps trying.", "He's|the kind|of person|who|never|gives up.", "the kind of person who + verb."),
      ],
      fix: [
        fix("I was very shocking when I heard the news.", ["I was very shocked when I heard the news.", "I was shocked when I heard the news."], /\bi was (very )?shocking\b/, "Did you shock other people, or did you feel something?", "How you feel: -ed. What causes it: -ing.", "vocabulary"),
        fix("She was nervous from the interview.", ["She was nervous about the interview.", "She was nervous before the interview."], /\bnervous from\b/, "Change the preposition.", "nervous, anxious and worried take about.", "prepositions"),
        fix("It's unpossible to finish this today.", ["It's impossible to finish this today."], /\bunpossible\b/, "The meaning is right, but the prefix is wrong.", "impossible, impatient, impolite: before p we often use im-.", "vocabulary"),
      ],
      talk: [
        talk("What are you like as a person?", "Name two good qualities and one that is not so good.", "I'm honest and hard-working, but sometimes a bit impatient.", 6, /\bbut\b|\bbit\b/, "Good. Now add one small weakness: … but sometimes a bit …"),
        talk("When did you last feel anxious or nervous?", "What was it about, and how did it end?", "I felt anxious about my driving test last month. I passed it the second time!", 7, /\b(anxious|nervous|worried|stressed)\b/, "I see. Try to name the feeling: I felt anxious about…", [rule(/\b(anxious|nervous|worried) (?:for|from|of)\b/, "$1 about", "anxious, nervous and worried take about.", "prepositions")]),
        talk("Who do you admire? What kind of person are they?", "Think of a friend, a relative or a colleague.", "I admire my aunt. She's the kind of person who always helps others.", 7, /\bwho\b/, "Nice. Try to add: She's / He's the kind of person who…"),
      ],
    },
  ),
  lesson(
    "IN-00-04",
    "Today you'll learn when to use a, when to use the, and when to use nothing at all.",
    [
      "Timur's got a flat near a park. The flat is small, but the park is beautiful. :: first time: a; second time, we both know which one: the",
      "Life in a big city is expensive. :: life in general: no article",
      "I go to work by bus. :: go to work / school / bed; by bus / car: no article",
      "She's a nurse and he's an engineer. :: jobs need a or an",
      "We went to the mountains and swam in Lake Kaindy. :: the + mountains, seas, rivers; no the with lakes",
    ],
    {
      understand: [
        q("What is Timur's new home like?", "A small flat near a beautiful park :: “The flat is small, but the park is beautiful.”", "A big flat in the mountains :: He only went to the mountains for a weekend.", "A house with his mother :: Saule is asking him on video."),
        q("Why doesn't Timur have a car?", "It costs too much for now :: “A car is too much for now” = too expensive.", "He doesn't like driving :: He only talks about money.", "The office is next door :: He goes to work by bus."),
        q("What do his neighbours do?", "One is a nurse, the other is an engineer :: “She's a nurse and he's an engineer.”", "They both work in his office :: He says nothing about his office.", "They are both teachers :: They have two different jobs."),
      ],
      choose: [
        gap("You tell a friend about your new pet for the first time.", "I've got ___ cat!", "a :: Your friend hears about it for the first time.", "the :: “The cat” means your friend already knows which cat.", "— (nothing) :: One cat needs an article."),
        gap("You both sit in the same kitchen.", "Can you close ___ window, please?", "the :: You both know which window.", "a :: This means any window, it doesn't matter which.", "— (nothing) :: One window needs an article."),
        gap("You talk about life in general.", "___ is short!", "Life :: Life in general has no article.", "The life :: This is about one special life, for example the life of Abai.", "A life :: Not in this general sentence."),
        gap("Your brother builds bridges.", "My brother is ___ engineer.", "an :: Jobs need a / an, and engineer starts with a vowel sound.", "a :: Before a vowel sound we use an.", "— (nothing) :: In English a job needs an article."),
      ],
      build: [
        build("Say how you travel in the morning. One word is extra!", "I|go|to|work|by|bus.", "go to work and by bus have no article.", { extra: ["the"], tag: "articles" }),
        build("Talk about your weekend in nature.", "We|went|to|the|mountains|last weekend.", "mountains take the.", { also: ["Last weekend we went to the mountains"], tag: "articles" }),
        build("Tell a friend about a new café and its coffee.", "There's|a café|near|my house,|and|the coffee|is|great.", "There's + a… for something new.", { tag: "articles" }),
      ],
      fix: [
        fix("She is nurse.", ["She is a nurse.", "She's a nurse."], /\bis nurse\b/, "Something small is missing before the job.", "Jobs need a or an: a nurse, an engineer.", "articles"),
        fix("I go to the work by the car.", ["I go to work by car."], /\bthe\b/, "Take out two small words.", "go to work, by car: no article.", "articles"),
        fix("The life in the big cities is expensive.", ["Life in big cities is expensive.", "Life in a big city is expensive."], /\bthe\b/, "You are talking about life in general.", "General ideas have no article: life, money, love, big cities.", "articles"),
      ],
      talk: [
        talk("What do you do, and what do two people in your family do?", "Name the jobs. Remember a / an!", "I'm a designer. My mum is a doctor and my brother is a student.", 7, /\b(a|an)\b/, "Good. Check the jobs: I'm a … My brother is an …", [
          rule(/\b(I'm|I am|she's|he's|she is|he is|(?:mum|mom|mother|dad|father|brother|sister|wife|husband|son|daughter) is) (teacher|doctor|nurse|student|driver|manager|programmer|designer|lawyer|cook|builder)\b/, "$1 a $2", "Jobs need a or an.", "articles"),
          rule(/\b(I'm|I am|she's|he's|she is|he is|(?:mum|mom|mother|dad|father|brother|sister|wife|husband|son|daughter) is) (?:a )?(engineer|accountant|architect|artist|economist)\b/, "$1 an $2", "Jobs need a or an, and before a vowel sound we use an.", "articles"),
        ]),
        talk("What is your home like?", "First name it (a flat, a house), then describe it: the kitchen, the view…", "I live in a flat near a park. The flat is small, but the kitchen is big.", 9, /\bthe\b/, "Nice. Now add one detail with the: The kitchen is…"),
        talk("How do you get to work or to your studies?", "How do you travel, and how long does it take?", "I go to work by bus. It takes about forty minutes.", 6, /\bby \w+|\bon foot\b|\bwalk|\bdrive\b|\bhome\b/, "OK. Try: I go to work by…", [
          rule(/\bby (?:the|a|my) (bus|car|metro|train|taxi|bike)\b(?=[.,!?;]|$| (?:to|and|every|from|because|when|but|with|or|in)\b)/, "by $1", "by bus, by car: no article.", "articles"),
          rule(/\bto the (work|school|university)\b/, "to $1", "go to work, go to school: no article.", "articles"),
        ]),
      ],
    },
  ),
  lesson(
    "IN-00-05",
    "Today you'll learn to choose between a plan you already have and a decision you make right now.",
    [
      "I'm going to move next month. :: a plan: I decided before now",
      "I'll help you carry the boxes! :: a decision or offer right now",
      "Shall I bring anything? :: an offer as a question",
      "I think it'll be fine. :: my opinion about the future",
      "I haven't decided yet, but I'll probably do a master's. :: probably = I'm not 100% sure",
    ],
    {
      understand: [
        q("When did Dana decide to move out?", "Before this conversation :: “I'm going to move out” = the plan is ready.", "While she was talking to Timur :: Then she would say “I'll move out”.", "She hasn't decided yet :: She hasn't decided about the master's."),
        q("What does Timur offer?", "To carry the boxes :: “I'll help you carry the boxes!”", "To bring food :: He asks Dana to bring food.", "To pay for the taxi :: Nobody talks about a taxi."),
        q("Is Dana sure about the master's?", "No, but it's likely :: “I'll probably do a master's.”", "Yes, she has already applied :: “I haven't decided yet.”", "Yes, she won't do it :: She says she probably will."),
      ],
      choose: [
        gap("The phone rings while you are talking to a friend.", "Oh, it's my mum. I ___ her back later.", "'ll call :: You decide right now.", "'m going to call :: This sounds like you planned it before the phone rang."),
        gap("You bought the tickets last week. A colleague asks about your holiday.", "We ___ fly to Aktau in July.", "'re going to :: The plan is already made.", "'ll probably :: You have the tickets, so you are sure.", "shall :: We don't use shall for plans like this."),
        gap("Your neighbour is carrying two heavy bags.", "___ I help you?", "Shall :: Shall I…? = Do you want me to…?", "Will :: “Will I help you?” asks about the future. It isn't an offer.", "Am :: Not with the verb help."),
        gap("Your friend is nervous before an exam.", "Don't worry. I think ___ fine.", "you'll be :: I think + will for your opinion.", "you'll to be :: After will, use the verb without to.", "you're being :: This is about now, not about the exam."),
      ],
      build: [
        build("You decided last month to learn to drive.", "I'm|going to|learn|to drive|this summer.", "A plan: I'm going to + verb.", { also: ["This summer I'm going to learn to drive"] }),
        build("Ask a friend about plans after university.", "What|are|you|going to|do|after|graduation?", "What are you going to…", {}),
        build("Offer help right now. One word is extra!", "I'll|help|you|move|the sofa.", "After I'll, use the base form: I'll help.", { extra: ["helping"] }),
      ],
      fix: [
        fix("I think it will to be a busy year.", ["I think it will be a busy year.", "I think it'll be a busy year.", "I think it's going to be a busy year."], /\bwill to\b/, "There is one extra word.", "will + verb, without to.", "verb_form"),
        fix("Your bags look heavy. I'm going to help you!", ["Your bags look heavy. I'll help you!", "Your bags look heavy. I will help you!", "Your bags look heavy. Shall I help you?"], /\bgoing to\b/, "You decided this second, not before.", "An offer right now: I'll…", "tenses", "This is a sudden offer. Correct the second sentence and write both."),
        fix("I'm going move next month.", ["I'm going to move next month.", "I'm moving next month."], /\bgoing move\b/, "One small word is missing.", "be going to + verb.", "verb_form"),
      ],
      talk: [
        talk("What are you going to do this month?", "Name one or two plans that you have already decided.", "I'm going to visit my parents in Karaganda and buy a new phone.", 6, /\bgoing to\b/, "Good. For a plan you already have, use: I'm going to…"),
        talk("Your friend is moving to a new flat on Saturday. What do you offer?", "Offer one or two things: I'll… or Shall I…?", "I'll bring my car, and I'll help you with the big boxes. Shall I make lunch?", 5, /\b(will|shall)\b/, "Kind! Make it an offer: I'll… or Shall I…?"),
        talk("What will your life be like in five years?", "Use I think… and I'll probably…", "I think I'll live in a bigger flat, and I'll probably have my own business.", 7, /\bwill\b/, "Interesting. Try: I think I'll…", [rule(/\bwill to (\w+)/, "will $1", "will + verb, without to.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-00-06",
    "Today you'll put it all together and introduce yourself: your summer, your life now, your personality and your plans.",
    [
      "The highlight of my summer was the trip to the mountains. :: the best part",
      "These days I'm studying for exams. :: just now, not always",
      "I'd say I'm determined but a bit impatient. :: I'd say = I think (softer)",
      "This year I'm going to take an English exam. :: a plan",
      "I think it'll be a busy year. :: an opinion about the future",
    ],
    {
      understand: [
        q("What does Dana do these days?", "She works and studies :: She works at a tour company and prepares for her final exams.", "She is on holiday in the Altai :: That was in the summer.", "She teaches at a university :: She is still a student there."),
        q("Who can say that Dana is impatient?", "Her brother :: “Ask my brother!”", "Her boss :: She doesn't talk about her boss.", "Aliya :: Aliya only asks her to introduce herself."),
        q("What is Dana's plan for this year?", "To finish university and apply for a master's :: “I'm going to finish university and apply for a master's.”", "To start her own podcast :: It's Aliya who has a podcast.", "To have a quiet year :: She thinks it'll be a busy year."),
      ],
      choose: [
        gap("You want to describe yourself in a modest way.", "___ I'm quite patient.", "I'd say :: I'd say = I think. It sounds softer.", "I told :: This is about the past, and it needs a person: I told him."),
        gap("Your exam is in two weeks, and you study every evening.", "These days I ___ for an exam.", "'m studying :: It's true just for these weeks.", "study :: This sounds like your normal life.", "studied :: The exam hasn't happened yet."),
        gap("You have already paid for the course.", "This year I ___ learn to code.", "'m going to :: The decision is made.", "'ll probably :: You paid, so it's more than “probably”.", "used to :: This is about old habits."),
        gap("You remember one concert more than anything else.", "The highlight ___ my year was the concert.", "of :: the highlight of something.", "from :: The preposition is of.", "in :: The preposition is of."),
      ],
      build: [
        build("Say what your best moment was.", "The highlight|of|my year|was|meeting|my best friend.", "After was, use the -ing form."),
        build("Describe yourself: one strong side and one weak side.", "I'd|say|I'm|determined|but|a bit|impatient.", "Start with I'd say…"),
        build("Share your opinion about next year. One word is extra!", "I|think|it'll|be|a good|year.", "it'll already means it will.", { extra: ["will"] }),
      ],
      fix: [
        fix("The highlight of my summer was visit my grandparents.", ["The highlight of my summer was visiting my grandparents."], /\bwas visit\b/, "Change the form of one verb.", "The highlight was + -ing.", "verb_form"),
        fix("I'm determined but bit impatient.", ["I'm determined but a bit impatient.", "I'm determined but a little impatient."], /\bbut bit\b/, "One tiny word is missing.", "a bit = a little.", "articles"),
        fix("These days I studying for my exams.", ["These days I'm studying for my exams.", "I'm studying for my exams these days."], /\bi studying\b/, "The -ing form needs a helper verb.", "am / is / are + -ing.", "to_be"),
      ],
      talk: [
        talk("Introduce yourself to Aliya's listeners. Who are you, and what are you doing these days?", "Write 2–3 sentences.", "Hi! I'm Arman, and I'm a teacher. These days I'm working at a new school and learning to play the guitar.", 10, /\b(am|is|are) (\w+ )?\w+ing\b/, "Good start. Add what is happening now: These days I'm …ing."),
        talk("What was the highlight of last year, and what are you like?", "Two sentences: one about the year, one about you.", "The highlight of last year was my sister's wedding. I'd say I'm friendly but a bit shy.", 10, /\bhighlight\b/, "Good. Try to use: The highlight of last year was…"),
        talk("What are your plans for next year? How will it be?", "One plan (I'm going to…) and one opinion (I think it'll be…).", "Next year I'm going to take an English exam. I think it'll be a busy year, but a good one.", 9, /\bgoing to\b|\bwill\b/, "Good. Try: I'm going to…, and I think it'll be…"),
      ],
    },
  ),
];
