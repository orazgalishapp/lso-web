import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 3 «Customs». */
export const UP_03 = [
  lesson(
    "UP-03-01",
    "Today you'll learn to describe gestures and sounds, and to explain what they mean in your culture.",
    [
      "In Kazakhstan, many people shake hands when they meet. :: shake hands = hold and move the other person's hand",
      "He nodded to show he agreed. :: nod = move your head up and down",
      "She sighed because she was bored. :: sigh = breathe out loudly",
      "Here, pointing at people is considered rude. :: people think it's rude",
      "What does it mean when someone raises their eyebrows? :: ask about a gesture",
      "Winking means something different in the UK. :: wink = close one eye quickly",
    ],
    {
      understand: [
        q("Why did the boy put his hand on his heart?", "To show respect :: “It's a sign of respect.”", "He felt ill :: It was a greeting.", "He was joking :: Dana explains it seriously."),
        q("What did Ellie do that made the class laugh?", "She pointed with her finger :: “When I pointed at the board with my finger, the class giggled!”", "She refused tea :: That was at Grandma's.", "She put her hand on her heart :: That was the boy."),
        q("Why did Gulnar sigh?", "Ellie said no to tea :: “Saying no to tea is a big deal.”", "She was tired :: Dana says it was about the tea.", "The tea was cold :: There was no tea for Ellie!"),
      ],
      choose: [
        gap("He moved his head up and down: yes.", "He ___.", "nodded :: up and down = yes.", "shook his head :: left and right = no.", "shrugged :: shrug = move your shoulders: I don't know."),
        gap("She doesn't know the answer and lifts her shoulders.", "She just ___.", "shrugged :: = I don't know, or I don't care.", "winked :: wink = close one eye.", "yawned :: yawn = open your mouth when you're tired."),
        gap("Explain a rule of behaviour.", "Blowing your nose at the table is considered ___.", "rude :: be considered + adjective.", "as rude :: No as after considered here.", "rudely :: We need an adjective."),
        gap("The film was at midnight, and everybody was sleepy.", "People were ___ in the last row.", "yawning :: yawn = when you're sleepy or bored.", "gasping :: gasp = breathe in suddenly from surprise.", "giggling :: giggle = laugh quietly, like a child."),
      ],
      build: [
        build("Explain a gesture to a guest.", "He|shook|his head|to|show|he|disagreed.", "to show + what he meant."),
        build("Explain what is rude in your country. One word is extra!", "Whistling|indoors|is|considered|bad|luck|here.", "is considered + what.", { extra: ["as"] }),
        build("Ask about a sign you don't know.", "What|does|it|mean|when|people|clap|slowly?", "What does it mean when…?"),
      ],
      fix: [
        fix("Here, pointing at people is considered as rude.", ["Here, pointing at people is considered rude.", "Pointing at people is considered rude here."], /\bconsidered as\b/, "One word is extra.", "be considered + adjective, without as.", "prepositions"),
        fix("What means it when someone winks?", ["What does it mean when someone winks?"], /\bwhat means\b/, "It's a question. You need does.", "What does it mean when…?", "questions"),
        fix("He nodded his head to say no.", ["He shook his head to say no."], /\bnodded\b/, "Up and down is yes. What is left and right?", "nod = yes, shake your head = no.", "vocabulary"),
      ],
      talk: [
        talk("How do people greet each other in your family or region?", "Hands, hugs, words? Is it different with elders?", "Men usually shake hands, and women hug. When we meet elders, we greet them first to show respect.", 12, /\b(shake|hug|greet|kiss|bow|nod|hand|hands)\b/, "Name the gestures: Men usually shake hands… / We hug…"),
        talk("What is considered rude in your country that a tourist may not know?", "…ing is considered…", "Putting bread upside down is considered disrespectful, because bread is almost holy here.", 9, /\bconsidered\b|\brude\b/, "Use the phrase: …ing is considered rude.", [rule(/\bconsidered as (rude|impolite|bad|normal|strange|disrespectful|polite)\b/, "considered $1", "be considered + adjective, without as.", "prepositions")]),
        talk("Which gesture or sound do you often make? When?", "sigh, yawn, frown, shrug, raise my eyebrows…", "I frown when I'm thinking, so people often believe I'm angry with them.", 9, /\b(sigh|yawn|frown|shrug|wink|nod|raise|giggle|groan|wave)\b/, "Use one of these verbs: sigh, frown, shrug, nod…"),
      ],
    },
  ),
  lesson(
    "UP-03-02",
    "Today you'll learn to explain house rules to a guest: what isn't allowed, what isn't necessary and what people expect.",
    [
      "You mustn't wear shoes inside. :: mustn't = it's not allowed",
      "You don't have to bring anything, but people usually do. :: don't have to = it's not necessary",
      "Guests are expected to try everything. :: people think that they should",
      "You ought to stand up when an elder comes in. :: ought to = should",
      "You need to take off your shoes at the door. :: need to = it's necessary",
      "It's not polite to refuse tea. :: refuse = say no to",
    ],
    {
      understand: [
        q("Does Ellie have to bring a present?", "No, but it's a nice idea :: “You don't have to bring anything, but people usually do.”", "Yes, it's a strict rule :: don't have to = not necessary.", "No, presents are not allowed :: That would be mustn't."),
        q("What must Ellie do at the door?", "Take off her shoes :: “You need to take off your shoes at the door.”", "Give the sweets :: The rule at the door is about shoes.", "Shake hands with everyone :: Dana doesn't mention it."),
        q("What can Ellie do when she can't drink any more tea?", "Say “enough” :: “Just say ‘enough’ when you're full.”", "Refuse the first cup :: “It's not polite to refuse tea.”", "Leave the table :: Dana doesn't say that."),
      ],
      choose: [
        gap("Smoking is forbidden here.", "You ___ smoke here.", "mustn't :: = it's not allowed.", "don't have to :: This means you can if you want!", "needn't :: This means it's not necessary."),
        gap("The museum is free today.", "You ___ buy a ticket.", "don't have to :: = it's not necessary.", "mustn't :: This means buying is forbidden!", "ought not :: This sounds like a moral rule."),
        gap("All the guests know this without words.", "Guests are ___ to arrive on time.", "expected :: be expected to = people think you should.", "expecting :: We need the passive: are expected.", "waited :: The verb is expect."),
        gap("A good idea, almost a duty.", "You ought ___ your grandparents more often.", "to call :: ought + to + verb.", "call :: ought needs to.", "calling :: ought + to + verb."),
      ],
      build: [
        build("Explain a library rule.", "You|mustn't|talk|loudly|in|the library.", "mustn't + verb = not allowed."),
        build("Calm a guest who has no present. One word is extra!", "You|don't|have to|bring|anything|with|you.", "don't have to = not necessary.", { extra: ["mustn't"] }),
        build("Explain what the family expects.", "The youngest|person|is|expected|to|pour|the tea.", "is expected to + verb."),
      ],
      fix: [
        fix("You don't have to smoke here. It's forbidden!", ["You mustn't smoke here. It's forbidden!", "You can't smoke here. It's forbidden!", "You must not smoke here. It's forbidden!"], /\bdo not have to\b/, "It's not allowed. Which verb do we need?", "mustn't = not allowed; don't have to = not necessary.", "vocabulary"),
        fix("Guests expected to try everything.", ["Guests are expected to try everything."], /\bguests expected\b/, "A small verb is missing.", "be expected to do.", "to_be"),
        fix("You mustn't to refuse the first cup.", ["You mustn't refuse the first cup.", "You must not refuse the first cup."], /\bnot to refuse\b/, "One word is extra.", "must / mustn't + verb, without to.", "verb_form"),
      ],
      talk: [
        talk("A foreign friend is coming to your home for dinner. What is necessary, and what isn't allowed?", "You need to… You mustn't…", "You need to take off your shoes at the door, and you mustn't start eating before the oldest guest.", 13, /\bmust( not)?\b|\bneed to\b|\bhave to\b/, "Explain the rules: You need to… You mustn't…", [
          rule(/\b(must|mustn't) to (\w+)/, "$1 $2", "must / mustn't + verb, without to.", "verb_form"),
        ]),
        talk("What isn't necessary, although many guests do it?", "You don't have to…, but…", "You don't have to bring anything, but sweets for the children are always welcome.", 10, /\bdo not (have|need) to\b|\bneed not\b/, "It isn't necessary, so: You don't have to…"),
        talk("What are guests or young people expected to do in your culture?", "… are expected to…", "Young people are expected to give up their seat and to greet elders first.", 10, /\bexpected to\b/, "Use the phrase: … are expected to…", [rule(/(?<!\b(?:are|were|aren't) (?:the |young |old |all )?)\b(people|guests|children|women|men) expected to\b/, "$1 are expected to", "be expected to do.", "to_be")]),
      ],
    },
  ),
  lesson(
    "UP-03-03",
    "Today you'll learn to predict what will happen: from “it could easily” to “it's bound to”.",
    [
      "Grandma is bound to offer you more food. :: bound to = it will definitely happen",
      "They're likely to serve beshbarmak. :: likely to = probably",
      "There may well be a lot of toasts. :: may well = it's quite possible",
      "It can't be true! :: I'm sure it isn't true",
      "They're unlikely to mind. :: unlikely to = probably not; mind = be unhappy about it",
      "It could easily go on till midnight. :: go on = continue",
    ],
    {
      understand: [
        q("What will definitely happen at the wedding?", "Grandma will offer Ellie more food :: “Grandma is bound to offer you more food.”", "Ellie will make a speech :: Nobody says that.", "It will finish at ten :: “It could easily go on till midnight.”"),
        q("Can Ellie leave early?", "Yes, probably nobody will be upset :: “They're unlikely to mind.”", "No, it's forbidden :: “Don't worry if you leave early.”", "Yes, everyone leaves early :: The party may go on till midnight."),
        q("Why does Ellie say “It can't be true!”?", "Two hundred guests is a huge number for her :: “Two hundred? It can't be true!”", "She thinks Timur is lying about food :: It's about the guests.", "She doesn't want to go :: She's excited and a bit scared."),
      ],
      choose: [
        gap("He's always late. It will 100% happen again.", "He's ___ to be late.", "bound :: be bound to = definitely will.", "unlikely :: This means probably not.", "maybe :: We need be bound to or be likely to."),
        gap("The weather forecast says 80% rain.", "It's ___ to rain.", "likely :: be likely to = probably will.", "probably :: probably goes with will: it'll probably rain.", "sure that :: It's sure to rain, without that."),
        gap("It's quite possible.", "She ___ well know the answer.", "may :: may well = it's quite possible.", "must :: must well isn't a phrase.", "will be :: may well + verb."),
        gap("He's in London now. Someone says they saw him in Astana.", "It ___ him. He's in London!", "can't be :: I'm sure it isn't.", "mustn't be :: For “I'm sure it isn't”: can't be.", "may well be :: This means it's quite possible."),
      ],
      build: [
        build("Warn a friend about traffic at six. It's certain.", "There's|bound to|be|heavy|traffic|at|six.", "There's bound to be…", { also: ["At six there's bound to be heavy traffic"] }),
        build("Calm a friend who is a bit late. One word is extra!", "They're|unlikely|to|start|without|you.", "unlikely to + verb.", { extra: ["not"] }),
        build("The meeting may be long.", "The meeting|could|easily|last|three|hours.", "could easily + verb."),
      ],
      fix: [
        fix("She is bound offer you more tea.", ["She is bound to offer you more tea.", "She's bound to offer you more tea."], /\bbound offer\b/, "One small word is missing.", "be bound to do.", "verb_form"),
        fix("They will unlikely mind.", ["They're unlikely to mind.", "They are unlikely to mind.", "They probably won't mind."], /\bwill unlikely\b/, "unlikely works like likely: They're…", "be unlikely to do.", "word_order"),
        fix("It mustn't be true! I saw him yesterday.", ["It can't be true! I saw him yesterday."], /\bmust not be\b/, "You're sure it isn't true. Which verb?", "can't be = I'm sure it isn't.", "vocabulary"),
      ],
      talk: [
        talk("A foreign guest is going to their first Kazakh wedding (or birthday). What is bound to happen?", "… is bound to…", "Someone is bound to ask you to dance, and the hosts are bound to put more meat on your plate.", 12, /\bbound to\b/, "Something certain: … is bound to…", [rule(/\bbound (ask|offer|give|be|dance|invite|happen)\b/, "bound to $1", "be bound to do.", "verb_form")]),
        talk("What is likely or unlikely to change in your life next year?", "I'm likely to… I'm unlikely to…", "I'm likely to change jobs next year, but I'm unlikely to move to another city.", 11, /\b(un)?likely to\b/, "Use the pattern: I'm likely to… / I'm unlikely to…", [rule(/\b(?:I'll|I will) unlikely (\w+)/, "I'm unlikely to $1", "be likely / unlikely to do.", "word_order")]),
        talk("What could easily go wrong on a big family day?", "… could easily… / There may well be…", "The food could easily run out, and there may well be an argument about the music.", 11, /\b(could|may|might)\b/, "Not certain, but possible: … could easily…"),
      ],
    },
  ),
  lesson(
    "UP-03-04",
    "Today you'll learn to switch between formal and informal English when you ask for something.",
    [
      "Excuse me, would it be possible to change the date? :: very polite, for people you don't know well",
      "Sorry to bother you, but could you help me with this form? :: bother = interrupt, disturb",
      "Hey, any chance you could lend me your charger? :: informal, only for friends",
      "How should I address your grandfather? :: address = what name or title should I use?",
      "Is it OK if I call you by your first name? :: ask for permission",
      "I'm afraid I don't quite follow. :: a polite “I don't understand”",
    ],
    {
      understand: [
        q("What does Ellie need from the director?", "To move her lesson to another time :: “I need to ask the school director to move my lesson.”", "A longer holiday :: She wants to move a lesson.", "The director's first name :: She asks how to speak, not about a name."),
        q("What can Ellie call Saule?", "Saule apai :: “It's respectful and warm.”", "Hey, Saule :: Too informal for an older person.", "Mrs Saule :: Dana suggests something warmer."),
        q("When is “any chance you could…” fine?", "With friends like Dana :: “And with me — ‘Hey, any chance you could…’ is fine!”", "With the director :: Dana says No!", "With Grandpa :: For him: Ata, and polite forms."),
      ],
      choose: [
        gap("You ask a professor for more time.", "___ possible to hand it in on Monday?", "Would it be :: Formal and polite.", "Any chance it's :: Too informal for a professor.", "Is it a chance :: This isn't a correct phrase."),
        gap("You interrupt a busy colleague.", "Sorry to ___ you, but have you got a minute?", "bother :: = disturb you.", "worry :: “Sorry to worry you” is about bad news.", "border :: That's a line between countries!"),
        gap("You didn't understand the lawyer. Be polite.", "I'm afraid I don't quite ___.", "follow :: = I don't fully understand.", "understand you :: This sounds as if it's the lawyer's fault.", "go :: The phrase is I don't follow."),
        gap("You need a favour from your best friend.", "Hey, any chance you ___ pick me up?", "could :: any chance you could…?", "to :: After any chance you: could.", "would be :: any chance you could + verb."),
      ],
      build: [
        build("Ask a hotel politely about a late check-out.", "Would|it|be|possible|to|leave|at|two?", "Would it be possible to + verb."),
        build("Ask your friend for a charger. One word is extra!", "Hey,|any chance|you|could|lend|me|your charger?", "lend = give for a short time.", { extra: ["borrow"] }),
        build("Ask how to speak to your friend's grandmother.", "How|should|I|address|your|grandmother?", "address = what name or title to use."),
      ],
      fix: [
        fix("Hey, I want to change the date!", ["Excuse me, would it be possible to change the date?", "Would it be possible to change the date?", "Could I change the date, please?"], /\bi want\b/, "You're writing to a professor. Start with Excuse me, would it be…", "Formal request: would it be possible to…?", "vocabulary", "You're speaking to a professor. Make it formal."),
        fix("Would it be possible changing the date?", ["Would it be possible to change the date?"], /\bpossible changing\b/, "Change the form after possible.", "possible to do something.", "verb_form"),
        fix("Can you borrow me your pen?", ["Can you lend me your pen?", "Could you lend me your pen?", "Can I borrow your pen?"], /\bborrow me\b/, "Who gives, and who takes?", "lend = give; borrow = take. Can you lend me…? / Can I borrow…?", "vocabulary"),
      ],
      talk: [
        talk("You need to move an exam or a meeting. Write to your director or professor.", "Formal: Excuse me… / would it be possible to…", "Excuse me, Professor Ivanova, would it be possible to move my exam to Friday? I have a doctor's appointment.", 14, /\bwould it be possible\b|\bcould\b|\bsorry to bother\b/, "Make it formal: Would it be possible to…?", [rule(/\bpossible (chang|mov|tak|com|leav)ing\b/, "possible to $1e", "possible to do something.", "verb_form")]),
        talk("Now ask your best friend for a favour.", "Informal: Hey, any chance you could…?", "Hey, any chance you could feed my cat this weekend? I'll bring you something nice!", 10, /\bany chance\b|\bcould you\b|\bcan you\b/, "Be informal: Hey, any chance you could…?", [rule(/\bborrow me\b/, "lend me", "lend = give for a short time.", "vocabulary")]),
        talk("How do people in your country address older people or strangers? Explain it to Ellie.", "We say… when we want to…", "We add apai or agai to the name of an older person. It sounds respectful and warm.", 11, /\b(call|say|add|use|address|name|names)\b/, "Give an example: We call older women… / We add… to the name."),
      ],
    },
  ),
  lesson(
    "UP-03-05",
    "Today you'll learn to talk about visits after they happened: what was unnecessary, what was a mistake and what you guess.",
    [
      "You needn't have brought a present! :: you brought it, but it wasn't necessary",
      "I didn't need to take a taxi, so I walked. :: it wasn't necessary, and I didn't do it",
      "I should have taken off my shoes. :: I didn't, and it was a mistake",
      "She shouldn't have refused the tea. :: she refused, and it was a mistake",
      "You could have told me! :: why didn't you tell me?",
      "I must have offended him — he went quiet. :: I'm almost sure; offend = hurt someone's feelings",
    ],
    {
      understand: [
        q("Did Ellie bring a present?", "Yes, although it wasn't necessary :: “You needn't have brought a present!” = she brought one.", "No, Saule told her not to :: needn't have brought = she did bring it.", "No, she forgot :: Saule looked happy with the present."),
        q("What mistake did Ellie make at the door?", "She went into the hall in her shoes :: “I walked into the hall in them!”", "She came too late :: Timur gave her a lift.", "She refused the tea :: This time the problem was the shoes."),
        q("Why did Grandpa go quiet?", "He was touched :: “He must have been very touched. He told Mum you're ‘a real guest’.”", "He was offended :: That's what Ellie was afraid of.", "He didn't hear her :: Dana explains it differently."),
      ],
      choose: [
        gap("You cooked for ten, but only two people came.", "I ___ so much food.", "needn't have cooked :: I cooked it, but it wasn't necessary.", "didn't need to cook :: This usually means you didn't cook.", "mustn't have cooked :: For the past we don't use mustn't have here."),
        gap("There was food at home, so you didn't go shopping.", "I ___, so I stayed at home.", "didn't need to go shopping :: Not necessary, and you didn't go.", "needn't have gone shopping :: This means you went!", "shouldn't have gone shopping :: This means you went, and it was a mistake."),
        gap("Your friend knew about the closed road but said nothing.", "You ___ me!", "could have told :: Why didn't you tell me?", "could tell :: This is about now or the future.", "must have told :: This is a guess that you told me."),
        gap("She isn't answering, and she looked sad after your joke.", "I ___ her.", "must have offended :: You're almost sure about the past.", "should have offended :: This means it was a good idea!", "can't have offended :: This means you're sure you didn't."),
      ],
      build: [
        build("Thank a guest who brought too many flowers.", "You|needn't|have|bought|so many|flowers!", "needn't have + third form."),
        build("You were rude to your aunt, and you're sorry. One word is extra!", "I|shouldn't|have|left|without|saying|goodbye.", "shouldn't have + third form.", { extra: ["leave"] }),
        build("Guess why the host looked surprised.", "He|must|have|forgotten|about|our|visit.", "must have + third form."),
      ],
      fix: [
        fix("You could tell me about the shoes yesterday!", ["You could have told me about the shoes yesterday!", "You should have told me about the shoes yesterday!"], /\bcould tell\b/, "It's about yesterday.", "Past criticism: could have + third form.", "tenses"),
        fix("You didn't need to have brought a present, but thank you!", ["You needn't have brought a present, but thank you!", "You didn't need to bring a present, but thank you!"], /\bneed to have\b/, "Choose one pattern: needn't have… or didn't need to…", "needn't have + third form.", "verb_form"),
        fix("I must offended him. He went quiet.", ["I must have offended him. He went quiet."], /\bmust offended\b/, "One word is missing.", "must have + third form.", "verb_form"),
      ],
      talk: [
        talk("Remember a visit or a party where you made a small mistake. What should you have done?", "I should have… / I shouldn't have…", "I should have asked about the dress code. Everyone was in black, and I was in bright yellow!", 13, /\bshould( not)? have\b/, "Look back: I should have… / I shouldn't have…", [
          rule(/\b(should|could|must) have (went|took|gave|came|did|wrote|ate)\b/, "$1 have {$2:pp}", "have + third form: gone, taken, come, done, written, eaten.", "verb_form"),
        ]),
        talk("When did you do something that wasn't necessary in the end?", "I needn't have…", "I needn't have worried about the exam: it was much easier than I'd expected.", 9, /\bneed not have\b|\bdid not need to\b/, "You did it, but it wasn't necessary: I needn't have…"),
        talk("A guest left your party early without a word. What do you think happened?", "They must have… / They might have…", "She must have been tired, or someone might have said something rude to her.", 9, /\b(must|might|could|may|can not) have\b/, "Guess about the past: She must have… / might have…"),
      ],
    },
  ),
  lesson(
    "UP-03-06",
    "Today you'll write a blog post about a custom that surprised you.",
    [
      "When I first arrived in Almaty, I had no idea that people drink so much tea. :: had no idea = didn't know at all",
      "At first I found it strange, but now I love it. :: find it strange = think it's strange",
      "As soon as I walked in, someone offered me tea. :: as soon as = immediately when",
      "It wasn't until my third visit that I realised why. :: only on my third visit did I understand",
      "Looking back, it was one of the best evenings of my life. :: when I think about it now",
      "My top tip for visitors: never refuse the first cup of tea. :: tip = useful advice",
    ],
    {
      understand: [
        q("Who will read Ellie's post?", "Pupils' parents :: “My school wants me to write a blog for the parents.”", "Tourists only :: It's for the school.", "Grandma Gulnar :: She has her own blog."),
        q("How did Ellie's opinion about tea change?", "From strange to wonderful :: “At first I found it strange, but now I love it.”", "She still finds it strange :: Now she loves it.", "She never liked it :: She loves it now."),
        q("When did Ellie understand why there are slippers in the hall?", "On her third visit :: “It wasn't until my third visit that I realised…”", "On the first day :: It took her three visits.", "She still doesn't understand :: She realised it."),
      ],
      choose: [
        gap("You didn't know anything about it.", "I had no ___ that shops close so early.", "idea :: have no idea = not know at all.", "thought :: The phrase is have no idea.", "mind :: The phrase is have no idea."),
        gap("Your first reaction.", "At first I ___ it strange.", "found :: find it + adjective = think it is.", "founded :: found – founded = start a company or a city.", "was finding :: A simple reaction: found."),
        gap("You only understood after a year.", "It wasn't until a year later ___ I understood.", "that :: It wasn't until … that …", "when :: The pattern is It wasn't until … that …", "than :: The pattern is … that …"),
        gap("When you think about it now.", "Looking ___, I'm glad I went.", "back :: looking back = when I think about the past.", "behind :: The phrase is looking back.", "after :: look after = take care of."),
      ],
      build: [
        build("Begin the story of your first day in a new country.", "When|I|first|arrived,|I|had|no idea|where|to go.", "When I first arrived, I had no idea…", { also: ["I had no idea where to go when I first arrived"] }),
        build("Say that you understood only at the end. One word is extra!", "It|wasn't|until|the end|that|I|realised|my mistake.", "It wasn't until … that …", { extra: ["when"] }),
        build("Give visitors a tip.", "My|top|tip|is|to|try|everything|once.", "My top tip is to + verb."),
      ],
      fix: [
        fix("It wasn't until my third visit when I realised why.", ["It wasn't until my third visit that I realised why."], /\bwhen i realised\b/, "Change one word.", "It wasn't until … that …", "word_order"),
        fix("At first I found strange, but now I love it.", ["At first I found it strange, but now I love it."], /\bfound strange\b/, "A tiny word is missing.", "find it + adjective.", "pronouns"),
        fix("As soon as I had walk in, someone offered me tea.", ["As soon as I walked in, someone offered me tea.", "As soon as I had walked in, someone offered me tea."], /\bhad walk in\b/, "Look at the verb form.", "as soon as I walked in / had walked in.", "verb_form"),
      ],
      talk: [
        talk("Write the title and the opening: a place or a family where the customs surprised you.", "When I first…, I had no idea that…", "Customs I Didn't Expect. When I first visited my wife's family, I had no idea that dinner lasts five hours.", 14, /\bno idea\b|\bfirst\b/, "Open like this: When I first…, I had no idea that…"),
        talk("Tell the story: your first reaction, and the moment when you understood.", "At first I found it… It wasn't until… that…", "At first I found it exhausting. It wasn't until the third dinner that I realised it's about talking, not eating.", 15, /\bat first\b|\buntil\b/, "Use both: At first I found it… It wasn't until … that I realised…", [rule(/\b(wasn't until (?:\w+ ){1,6})when I\b/, "$1that I", "It wasn't until … that …", "word_order")]),
        talk("Finish with a look back and a tip.", "Looking back, … My top tip for visitors: …", "Looking back, those were wonderful evenings. My top tip for visitors: come hungry and don't look at your watch!", 14, /\blooking back\b|\btip\b/, "Finish with: Looking back, … My top tip for visitors: …"),
      ],
    },
  ),
];
