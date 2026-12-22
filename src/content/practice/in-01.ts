import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 1 «Three Generations». */
export const IN_01 = [
  lesson(
    "IN-01-01",
    "Today you'll learn to tell the story of a person's life, from birth to retirement.",
    [
      "She was born in 1952 in a village near Shymkent. :: was / were born: always with was or were",
      "He was brought up by his grandparents. :: his grandparents looked after him until he was an adult",
      "They got married when they were twenty. :: get married = become husband and wife",
      "She's in her seventies now. :: between 70 and 79 years old",
      "She retired ten years ago, but she's still very active. :: retire = stop working because of your age",
    ],
    {
      understand: [
        q("Who looked after little Gulnar?", "Her grandparents :: “She was brought up by her grandparents.”", "Her mother :: Her mother worked in the fields all day.", "Dana :: Dana is her granddaughter."),
        q("How old is Gulnar now?", "Between 70 and 79 :: “She's in her seventies.”", "Exactly 70 :: “In her seventies” is not one exact age.", "About 50 :: Fifty is how many years she and Grandpa were together."),
        q("Does Gulnar still have a job?", "No, but she's busy anyway :: She retired ten years ago, but she's still very active.", "Yes, she works in the fields :: That was her mother.", "No, and she rests all day :: She's very active and sends voice messages to everyone."),
      ],
      choose: [
        gap("Your uncle is 43.", "My uncle is in his ___.", "forties :: 40–49 = in his forties.", "forty :: For an age group use the plural: forties.", "fourteen :: 14 is a teenager!"),
        gap("Your grandparents looked after your dad when he was small.", "My dad was ___ by his grandparents.", "brought up :: be brought up by someone = they looked after you.", "grown up :: You grow up by yourself. Other people bring you up."),
        gap("Your boss stopped working at 63.", "She ___ at 63.", "retired :: retire = stop working because of your age.", "got tired :: This means she needed some sleep.", "gave up :: give up what? It needs an object: gave up her job."),
        gap("You talk about a wedding in your family.", "My sister ___ last summer.", "got married :: get married = have a wedding.", "married with :: We say married somebody or got married to somebody.", "was marrying :: This describes the middle of the ceremony."),
      ],
      build: [
        build("Say when and where your grandfather was born.", "My grandfather|was|born|in 1950|in Taraz.", "was born first, then the year and the place.", { also: ["My grandfather was born in Taraz in 1950"] }),
        build("Talk about someone who looked after your mum.", "My mum|was|brought up|by|her aunt.", "was brought up by + person."),
        build("Say how old your neighbour is. One word is extra!", "My neighbour|is|in|her|sixties.", "in her + sixties, no other number.", { extra: ["sixty"] }),
      ],
      fix: [
        fix("She was born in 1952 year.", ["She was born in 1952."], /\byear\b/, "One word is not needed.", "in 1952, without the word year.", "vocabulary"),
        fix("He born in a small village.", ["He was born in a small village."], /\bhe born\b/, "A small verb is missing.", "was / were born.", "to_be"),
        fix("They married with each other in 1975.", ["They got married in 1975.", "They married in 1975.", "They married each other in 1975."], /\bmarried with\b/, "You don't need with.", "They got married. Or: He married Aigul.", "prepositions"),
      ],
      talk: [
        talk("Tell me about your grandmother or grandfather.", "When and where were they born? Who brought them up?", "My grandmother was born in 1948 in Semey. She was brought up by her older sister.", 9, /\b(was|were) born\b/, "Good. Try to start with: She was born in…", [
          rule(/\bborn in (\d{4}) year\b/, "born in $1", "in 1950, without the word year.", "vocabulary"),
          rule(/\b(he|she|they|I|grandmother|grandfather|mother|father) born\b/, "$1 was born", "was / were born: the verb be is always there.", "to_be"),
        ]),
        talk("What did you want to be when you were a teenager?", "And what do you do now?", "When I was a teenager, I wanted to be a pilot. Now I work in a bank.", 8, /\b(teenager|child|kid|young|school|\d+)\b/, "Good. Try: When I was a teenager, I…"),
        talk("Who is the most active older person you know?", "Say how old they are (in his / her …ies) and what they do.", "My neighbour is in her eighties, but she's still very active. She swims every morning.", 9, /\bin (his|her|their) (late |early |mid )?\w+ies\b/, "Nice. Now add the age group: She's in her seventies."),
      ],
    },
  ),
  lesson(
    "IN-01-02",
    "Today you'll learn to show the order of events: what was happening, what happened next and what had already happened.",
    [
      "When we arrived, everyone was dancing. :: the dancing started before we came",
      "When Grandma came in, we started singing. :: first she came in, then we sang",
      "By the time Timur arrived, we had already eaten. :: we ate first, he came later",
      "While Grandma was telling a story, the lights went out. :: a short event in the middle of a long one",
      "I'd never seen her so happy before. :: that day was the first time",
    ],
    {
      understand: [
        q("When did the dancing start?", "Before Dana arrived :: “When we arrived, everyone was dancing.”", "After Dana arrived :: Then she would say “everyone started dancing”.", "After the lights went out :: Then they started singing."),
        q("Did Timur eat beshbarmak with his family?", "No, it was finished before he came :: “We had already eaten the beshbarmak.”", "Yes, he arrived just in time :: He was late.", "No, he doesn't like it :: Dana doesn't say that."),
        q("What was Grandma doing when the lights went out?", "Making a speech :: “While Grandma was making a speech, the lights went out.”", "Singing :: The singing started after the lights came back on.", "Sleeping :: She was the star of the party!"),
      ],
      choose: [
        gap("You came to the cinema at 7:20. The film started at 7:00.", "When we arrived, the film ___.", "had already started :: The film started first, you came later.", "started :: This means it started because you came, or right after.", "was starting :: At 7:20 it wasn't the beginning any more."),
        gap("You were in the shower. Then the phone rang.", "I ___ a shower when the phone rang.", "was having :: A long action with a short one in the middle.", "had :: This means the phone rang and then you had a shower.", "had had :: This means the shower was already finished."),
        gap("The birthday girl came in. Then you all shouted “Surprise!”", "When she came in, we all ___ “Surprise!”", "shouted :: First she came in, then you shouted.", "were shouting :: This means you were shouting before she came. No surprise!", "had shouted :: This means you shouted too early."),
        gap("It was your first time by the sea.", "I ___ the sea before that trip.", "had never seen :: Before that past moment: had + never + seen.", "have never seen :: This means you still haven't seen it.", "never see :: This is about your habits now."),
      ],
      build: [
        build("You came home and there was no cake left.", "By the time|I|got home,|they|had|already|eaten|the cake.", "had already + eaten.", { also: ["They had already eaten the cake by the time I got home"] }),
        build("The lights went out in the middle of dinner.", "While|we|were|having|dinner,|the lights|went out.", "While + the long action.", { also: ["The lights went out while we were having dinner"] }),
        build("It was the happiest day for your dad. One word is extra!", "I'd|never|seen|him|so|happy|before.", "I'd never + seen.", { extra: ["saw"] }),
      ],
      fix: [
        fix("When Timur came, we already ate everything.", ["When Timur came, we had already eaten everything.", "By the time Timur came, we had already eaten everything."], /\balready ate\b/, "The eating happened first. Show that it was earlier.", "The earlier action: had + eaten.", "tenses"),
        fix("While I was cook dinner, my friend called.", ["While I was cooking dinner, my friend called.", "While I was making dinner, my friend called."], /\bwas cook\b/, "One verb needs a different ending.", "A long action in the past: was / were + -ing.", "tenses"),
        fix("I had never saw so much snow before.", ["I had never seen so much snow before.", "I'd never seen so much snow before."], /\bnever saw\b/, "Use the third form of see.", "had + third form: see – saw – seen.", "verb_form"),
      ],
      talk: [
        talk("Think of a party or a family celebration. What was happening when you arrived?", "Was anyone dancing, cooking, talking?", "When I arrived, my aunts were cooking and the children were playing in the yard.", 7, /\b(was|were) (\w+ )?\w+ing\b/, "Good. Describe the picture you saw: When I arrived, everyone was …ing."),
        talk("What had already happened before you arrived?", "By the time I arrived, … had already…", "By the time I arrived, they had already cut the cake.", 7, /\bhad (already |just |all )?\w+/, "OK. Now the earlier event: By the time I arrived, they had already…", [
          rule(/\bhad (already |just )?(ate)\b/, "had $1eaten", "had + third form: eaten.", "verb_form"),
          rule(/\bhad (already |just )?(went)\b/, "had $1gone", "had + third form: gone.", "verb_form"),
          rule(/\bhad (already |just )?(began)\b/, "had $1begun", "had + third form: begun.", "verb_form"),
        ]),
        talk("Tell me about a funny or strange moment at a party.", "Use while: While we were …ing, …", "While we were taking a photo, my cousin fell into the fountain.", 7, /\b(while|when)\b/, "Great. Try to start with: While we were …ing, …"),
      ],
    },
  ),
  lesson(
    "IN-01-03",
    "Today you'll learn to talk about things that were true in the past but are different now.",
    [
      "My grandma used to walk five kilometres to school. :: she did it regularly, but not now",
      "We didn't use to have a TV. :: after didn't: use, without d",
      "Did you use to play outside all day? :: a question about old habits",
      "There used to be a cinema here. :: it was here before, but not now",
      "Now I usually text my friends, but I used to call them. :: now: usually; before: used to",
    ],
    {
      understand: [
        q("How did Gulnar get to school?", "On foot :: “I used to walk five kilometres to school.”", "By bus :: She walked, even in winter.", "She studied at home :: She walked five kilometres."),
        q("What did the family do in the evenings?", "They told stories :: “We didn't have a TV — we told stories.”", "They watched TV :: They didn't use to have a TV.", "They went to the cinema every day :: She loved the cinema, but she says stories were for the evenings."),
        q("What is in the old cinema building now?", "A shop :: “It's a shop now.”", "A bigger cinema :: The cinema isn't there any more.", "A school :: She doesn't say this."),
      ],
      choose: [
        gap("You were a smoker. You stopped in 2020.", "I ___ smoke.", "used to :: A habit in the past that is finished.", "usually :: This means you still smoke.", "am used to :: This is about something normal for you now, and needs -ing."),
        gap("You get up at 6 every day now.", "I ___ at six.", "usually get up :: A habit now: usually + present simple.", "use to get up :: “use to” doesn't exist for habits now.", "used to get up :: This means you don't do it any more."),
        gap("The old park is now a car park.", "There ___ a park here.", "used to be :: It existed before, but not now.", "used to :: The verb be is missing.", "is :: The park is gone."),
        gap("You ask your dad about his childhood.", "Did you ___ help your parents?", "use to :: After did: use, without d.", "used to :: did already shows the past, so no d.", "using to :: After did, use the base form."),
      ],
      build: [
        build("Say that your dad had long hair when he was young.", "My dad|used to|have|long|hair.", "used to + have."),
        build("There were no mobile phones in your childhood. One word is extra!", "We|didn't|use to|have|mobile phones.", "After didn't, there is no d.", { extra: ["used to"] }),
        build("Compare now and before: messages and letters.", "Now|people|send|messages,|but|they|used to|write|letters.", "Now first, then but they used to…", {}),
      ],
      fix: [
        fix("My grandma was used to walk to school every day.", ["My grandma used to walk to school every day."], /\bwas used to\b/, "Take out one word.", "A past habit: used to + verb, without was.", "tenses"),
        fix("We didn't used to have a car.", ["We didn't use to have a car."], /\bdid not used\b/, "Look at the word after didn't.", "didn't + use to, without d.", "verb_form"),
        fix("I use to get up early these days.", ["I usually get up early these days.", "I get up early these days."], /\bi use to\b/, "This is about now, not the past.", "Habits now: usually + present simple.", "tenses"),
      ],
      talk: [
        talk("What did you use to do as a child that you don't do now?", "Games, food, places, clothes…", "I used to climb trees and play football in the yard until dark.", 6, /\bused to\b/, "Nice memory! Use the phrase: I used to…", [
          rule(/\b(I|we|he|she|they) (?:was|were) used to (play|go|live|walk|eat|watch|read|help|climb|spend|swim|sleep)\b/, "$1 used to $2", "A past habit: used to + verb, without was or were.", "tenses"),
          rule(/\bdidn't used to\b/, "didn't use to", "After didn't: use to, without d.", "verb_form"),
        ]),
        talk("How has your street or city changed?", "There used to be… Now there is…", "There used to be a small market near my house. Now there is a shopping centre.", 9, /\bused to\b/, "Good. Try: There used to be a… here."),
        talk("What was different in your parents' life when they were young?", "Think of phones, transport, free time.", "They didn't use to have the internet, so they used to write letters and visit each other more.", 8, /\buse(d)? to\b/, "Good. Try: They didn't use to have…, so they used to…"),
      ],
    },
  ),
  lesson(
    "IN-01-04",
    "Today you'll learn to say that something is normal for you, or is slowly becoming normal.",
    [
      "I'm used to getting up early. :: it's normal for me, not difficult",
      "I'm getting used to living alone. :: it's becoming normal",
      "I'll never get used to the traffic. :: it will always be strange or hard for me",
      "It took me a while to get used to the new city. :: a while = some time",
      "I used to live in Astana, so I'm used to the cold. :: used to + verb = past; be used to = normal for me",
    ],
    {
      understand: [
        q("Why are Almaty winters easy for Timur?", "He lived in a colder city before :: He used to live in Astana, so he's used to the cold.", "He never goes outside :: He doesn't say that.", "He grew up in the mountains :: He talks about Astana."),
        q("How does Timur feel about living alone?", "It's becoming normal :: “I'm getting used to it.”", "He hates it :: He's slowly getting used to it.", "It was normal from the first day :: “It took me a while…”"),
        q("What is normal for Madina now?", "Sleeping four hours :: “I'm used to sleeping four hours now.”", "Cooking for herself :: That's Timur.", "Heavy traffic :: That's a problem for Timur."),
      ],
      choose: [
        gap("You have worked at night for five years. It isn't hard for you.", "I'm used to ___ at night.", "working :: be used to + -ing.", "work :: “I used to work” is about the past. After I'm used to, we need -ing.", "worked :: After to, use -ing here."),
        gap("You lived in a village before. Now you live in the city.", "I ___ live in a village.", "used to :: Your past life: used to + verb.", "'m used to :: This needs -ing and means it's normal for you now.", "'m getting used to :: This means it's becoming normal now."),
        gap("You moved to London last month. Driving on the left is still strange, but better every day.", "I'm ___ used to driving on the left.", "getting :: It's changing: becoming normal.", "being :: We say getting for a change.", "never :: It's better every day!"),
        gap("The new job was hard at first. After three months it was fine.", "It ___ me a while to get used to the job.", "took :: It takes / took me some time to do something.", "made :: The phrase is it took me a while.", "was :: The phrase is it took me a while."),
      ],
      build: [
        build("Your alarm rings at 5:30 every day, and that's OK.", "I'm|used to|getting up|very|early.", "be used to + -ing."),
        build("The noise in your street will always be a problem.", "I'll|never|get|used to|the noise.", "I'll never get used to…"),
        build("You lived by the sea, so wind is normal for you. One word is extra!", "I|used to|live|by the sea,|so|I'm|used to|the wind.", "First the past (used to live), then I'm used to + noun.", { extra: ["living"] }),
      ],
      fix: [
        fix("I am used to get up early.", ["I am used to getting up early.", "I'm used to getting up early."], /\bused to get up\b/, "Change the form of get.", "be used to + -ing.", "verb_form"),
        fix("I'm used to live in Astana, but I moved last year.", ["I used to live in Astana, but I moved last year."], /\bi am used to live\b/, "This is about your past life. Take out one small word.", "Past life: used to + verb.", "tenses"),
        fix("I'm getting use to the new office.", ["I'm getting used to the new office."], /\buse to\b/, "One letter is missing.", "get used to: always with d.", "verb_form"),
      ],
      talk: [
        talk("What are you used to that is hard for other people?", "Cold, noise, early mornings, spicy food?", "I'm used to getting up at five because I drive a bus.", 6, /\b(am|are|is) (\w+ )?used to\b/, "Interesting. Use the phrase: I'm used to …ing.", [
          rule(/\b(I'm|I am|we're|we are) used to (get|go|work|walk|sleep|eat|cook|speak|study|do|wait)\b/, "$1 used to {$2:ing}", "be used to + -ing.", "verb_form"),
        ]),
        talk("What will you never get used to?", "Say why.", "I'll never get used to the wind in Astana, because I grew up in Shymkent.", 7, /\bget used to\b/, "Good. Try to start with: I'll never get used to…"),
        talk("Think of a big change: a new job, city or school. What was it like?", "How long did it take to get used to it?", "I changed jobs last year. It took me a while to get used to the new team.", 9, /\bused to\b/, "I understand. Try to add: It took me a while to get used to…"),
      ],
    },
  ),
  lesson(
    "IN-01-05",
    "Today you'll learn to disagree calmly and to talk about good and bad moments in relationships.",
    [
      "I get on well with my sister. :: we have a good relationship",
      "I really look up to my grandmother. :: I respect and admire her",
      "We fell out over something silly. :: fall out = argue and stop being friendly",
      "I see where you're coming from, but I don't agree. :: I understand your reasons, but…",
      "I didn't mean to upset you. :: it wasn't my plan to make you sad",
      "Let's talk about it calmly. :: calmly = without shouting",
    ],
    {
      understand: [
        q("What is the argument about?", "How many guests to invite :: Saule wants three hundred people, but it's too expensive.", "Where to have the wedding :: Nobody talks about the place.", "Who Timur is marrying :: Everybody is happy about the bride."),
        q("How does the argument end?", "They find a number in the middle :: “A hundred and fifty?” is a compromise.", "Saule leaves the room :: She says “All right”.", "They invite only the aunts :: They agree on about a hundred and fifty people."),
        q("What does Timur feel about his mother?", "He respects her and they are close :: “I get on well with Mum — I really look up to her.”", "He is still angry :: He calls the argument “something silly”.", "He is afraid of her :: look up to = respect, not be afraid of."),
      ],
      choose: [
        gap("You and your cousin argued about money and don't talk now.", "We ___ over money.", "fell out :: fall out = argue and stop being friendly.", "fell down :: This means you hit the ground.", "got on :: This is the opposite: a good relationship."),
        gap("You respect your first teacher very much.", "I really look ___ my first teacher.", "up to :: look up to = respect and admire.", "after :: look after = take care of someone.", "for :: look for = try to find."),
        gap("Your friend is hurt by your joke. You're sorry.", "I didn't ___ to upset you.", "mean :: I didn't mean to = it wasn't my plan.", "think :: The phrase is I didn't mean to.", "try :: This sounds like you might do it next time!"),
        gap("You want to disagree politely.", "I see where you're coming from, ___ I think it's too late.", "but :: First show that you understand, then give your opinion.", "because :: You are giving the opposite view, so use but."),
      ],
      build: [
        build("Say that you and your brother are good friends.", "I|get on|really|well|with|my brother.", "get on well with + person."),
        build("Disagree politely about a price.", "I|see|where|you're|coming from,|but|it's|too|expensive.", "I see where you're coming from, but…"),
        build("Stop a noisy argument. One word is extra!", "Let's|sit down|and|talk|about it|calmly.", "How do we talk? Calmly.", { extra: ["calm"], also: ["Let's sit down calmly and talk about it"] }),
      ],
      fix: [
        fix("I get well with my sister.", ["I get on well with my sister."], /\bget well with\b/, "One small word is missing after get.", "get on well with someone. (“Get well” is for sick people!)", "vocabulary"),
        fix("I didn't mean upset you.", ["I didn't mean to upset you."], /\bmean upset\b/, "Add one small word.", "mean to + verb.", "verb_form"),
        fix("We fell out because something silly.", ["We fell out over something silly.", "We fell out because of something silly."], /\bbecause something\b/, "Change because, or add one word to it.", "fall out over something, or because of something.", "prepositions"),
      ],
      talk: [
        talk("Who do you get on well with in your family?", "Why? What do you do together?", "I get on well with my younger brother because we both love football.", 7, /\bget on\b|\bgets on\b/, "Lovely. Try the phrase: I get on well with…"),
        talk("Have you ever fallen out with someone over something silly?", "What happened, and how did it end?", "Yes, I fell out with my best friend over a borrowed jacket. We made up a week later.", 8, /\b(fell|fallen|fall) out\b/, "I see. Use the phrase: We fell out over…"),
        talk("Your friend says: “You never have time for me!” Answer calmly.", "Show that you understand, then explain.", "I see where you're coming from, but I've been very busy at work. I didn't mean to upset you.", 9, /\bcoming from\b|\bmean to\b|\bunderstand\b|\bcalmly\b/, "Good. Make it softer: I see where you're coming from, but…"),
      ],
    },
  ),
  lesson(
    "IN-01-06",
    "Today you'll write a warm message to your grandmother or another older relative.",
    [
      "Sorry I couldn't make it to your birthday. :: make it = manage to come",
      "I was working when you called. :: explain why you didn't answer",
      "I still remember how you used to tell us stories. :: a warm memory",
      "I'm slowly getting used to living in the city. :: slowly = little by little",
      "Can't wait to see you! :: I really want to see you soon",
    ],
    {
      understand: [
        q("Why does Timur say sorry?", "He missed Grandma's birthday and her call :: He had a work trip, and he was in a meeting when she called.", "He forgot her birthday :: He knew about it, but he had a work trip.", "He won't come at New Year :: He can't wait to see her at New Year."),
        q("What does Timur remember about his childhood?", "Stories in the summer kitchen :: “You used to tell us stories in the summer kitchen.”", "Trips to the mountains :: The mountains are in his new city.", "Grandma's voice messages :: She sends them now."),
        q("How does he like Almaty?", "He sees good and bad sides :: The traffic is terrible, but the mountains are beautiful.", "He wants to leave :: He's slowly getting used to it.", "He loves everything there :: What about the traffic?"),
      ],
      choose: [
        gap("You couldn't come to the party because you were ill.", "Sorry I couldn't ___ it to the party.", "make :: make it to = manage to come.", "do :: The phrase is make it.", "come :: We say “couldn't come”, without it."),
        gap("You were asleep, so you didn't hear the phone.", "I ___ when you called.", "was sleeping :: The call came in the middle of your sleep.", "slept :: This means you went to sleep because of the call.", "have slept :: Not with a past moment like “when you called”."),
        gap("You want to end a message to a close friend.", "Can't ___ to see you!", "wait :: Can't wait = I'm excited about it.", "stand :: “I can't stand” = I hate it!", "help :: “I can't help” is about something you can't stop doing."),
        gap("How do you finish a message to your grandma?", "___, Aidana", "Lots of love :: Warm and right for family.", "Yours faithfully :: This is for formal letters to strangers.", "Best regards :: This is for work emails."),
      ],
      build: [
        build("Say sorry that you missed a wedding.", "Sorry|I|couldn't|make it|to|your wedding.", "Sorry I couldn't make it to…"),
        build("Remember how your grandpa sang.", "I|still|remember|how|you|used to|sing|for us.", "I still remember how you used to…"),
        build("Explain why you didn't answer. One word is extra!", "I|was|driving|when|you|called.", "The long action: was driving.", { extra: ["drove"], also: ["When you called I was driving"] }),
      ],
      fix: [
        fix("I worked when you called, so I couldn't answer.", ["I was working when you called, so I couldn't answer."], /\bi worked\b/, "The call came in the middle of your work.", "A long action at that moment: was working.", "tenses"),
        fix("I still remember how you use to cook for us.", ["I still remember how you used to cook for us."], /\buse to\b/, "It's about the past. One letter is missing.", "A past habit: used to.", "verb_form"),
        fix("I'm getting used to live in the city.", ["I'm getting used to living in the city.", "I'm getting used to the city."], /\bused to live\b/, "Change the form of live.", "get used to + -ing.", "verb_form"),
      ],
      talk: [
        talk("Start your message: say hello and say sorry for something.", "A birthday you missed, a call you didn't answer… Give the reason.", "Hi Grandma! Sorry I couldn't make it to your birthday. I was working all weekend.", 9, /\bsorry\b/, "Good. Add an apology: Sorry I couldn't…"),
        talk("Write the middle: a warm memory from the past.", "I still remember how you used to…", "I still remember how you used to make pancakes for us every Sunday.", 7, /\bused to\b|\bremember\b/, "Lovely. Try: I still remember how you used to…"),
        talk("Finish the message: your news and a warm ending.", "What are you getting used to? How do you say goodbye?", "I'm slowly getting used to my new job. Can't wait to see you! Lots of love, Aidana", 9, /\blove\b|\bcan not wait\b|\bcare\b|\bsee you\b/, "Good news! Now add a warm ending: Can't wait to see you! Lots of love, …"),
      ],
    },
  ),
];
