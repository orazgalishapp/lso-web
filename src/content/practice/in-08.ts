import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 8 «Staying in Touch». */
export const IN_08 = [
  lesson(
    "IN-08-01",
    "Today you'll learn to explain why you didn't answer: phone calls that failed and messages without a reply.",
    [
      "I tried to call, but I couldn't get through. :: get through = reach someone by phone",
      "She hung up on me! :: ended the call rudely (hang – hung – hung)",
      "Can I call you back in ten minutes? :: call back = return a call",
      "We got cut off in the tunnel. :: the connection stopped",
      "Sorry, my phone died. :: no battery",
      "He left me on read for two days. :: he read my message but didn't answer",
    ],
    {
      understand: [
        q("Why couldn't Erik reach Dana?", "Her phone had no battery :: “Sorry, my phone died.”", "She was angry with him :: She says sorry.", "He had the wrong number :: He called five times."),
        q("Did Dana answer his message?", "She thought she did, but she didn't send it :: “It's still in my drafts.”", "Yes, in ten minutes :: The voice message never went.", "No, she didn't want to :: She recorded an answer!"),
        q("What did the guide of the Korean group do?", "Ended the call rudely :: “Hung up on me.”", "Called Erik back :: He hung up on Erik.", "Sent a voice message :: That was Dana."),
      ],
      choose: [
        gap("You called ten times. No connection.", "I couldn't get ___.", "through :: get through = reach someone by phone.", "off :: get off = leave a bus.", "over :: get over = feel better after something."),
        gap("Your friend was angry and ended the call.", "She hung up ___ me.", "on :: hang up on someone.", "to :: The preposition is on.", "with :: The preposition is on."),
        gap("You're busy now.", "Can I ___ later?", "call you back :: call + you + back.", "call back you :: The person goes in the middle.", "call to you back :: call someone, without to."),
        gap("You were in the metro, and the connection stopped.", "Sorry, we got ___.", "cut off :: get cut off = the connection stopped.", "cut out :: The phrase is get cut off.", "hung up :: This is what a person does."),
      ],
      build: [
        build("Explain why you didn't answer.", "Sorry,|my phone|died|on|the way|home.", "my phone died + when or where."),
        build("Say that you will call later. One word is extra!", "I'll|call|you|back|after|lunch.", "call + person + back.", { extra: ["to"] }),
        build("Complain about a friend.", "He|left|me|on read|for|three days!", "leave someone on read."),
      ],
      fix: [
        fix("I'll call back you in five minutes.", ["I'll call you back in five minutes."], /\bback you\b/, "Change the word order.", "call you back: the person goes in the middle.", "word_order"),
        fix("I called to you yesterday.", ["I called you yesterday."], /\bcalled to\b/, "One word is extra.", "call someone, without to.", "prepositions"),
        fix("She hanged up on me.", ["She hung up on me."], /\bhanged\b/, "This verb is irregular.", "hang – hung – hung.", "verb_form"),
      ],
      talk: [
        talk("Your friend writes: “I called you five times yesterday!” What do you answer?", "Say sorry, give a reason and promise to call back.", "Sorry! My phone died in the evening. Can I call you back in ten minutes?", 8, /\b(sorry|died|call|cut off)\b/, "Try: Sorry, my phone died. Can I call you back?", [
          rule(/\bcall back you\b/, "call you back", "The person goes in the middle: call you back.", "word_order"),
          rule(/\b(call|called|phone|phoned) to (you|him|her|me|them)\b/, "$1 $2", "call someone, without to.", "prepositions"),
        ]),
        talk("What annoys you most in calls and messages?", "People who hang up, leave you on read, send long voice messages…", "I can't stand it when people leave me on read for days or send ten-minute voice messages.", 8, /\b(read|hang|hangs|message|messages|call|calls|voice|answer|reply)\b/, "For example: I can't stand it when people leave me on read."),
        talk("Tell me about a call that went wrong.", "Did you get cut off? Couldn't you get through?", "I was talking to my boss on the train when we got cut off. I tried to call again, but I couldn't get through.", 9, /\b(cut off|get through|hung up|died)\b/, "Use one of these: we got cut off, I couldn't get through."),
      ],
    },
  ),
  lesson(
    "IN-08-02",
    "Today you'll learn to pass on what another person said, when the day has already changed.",
    [
      "She said she was coming the next day. :: she said: “I'm coming tomorrow”",
      "He told me he had lost his keys. :: he said: “I've lost my keys”; tell + person",
      "They said they would meet us there. :: they said: “We'll meet you here”",
      "She said she couldn't come that day. :: “I can't come today”",
      "He said he'd seen it the day before. :: “I saw it yesterday”",
    ],
    {
      understand: [
        q("Why is Erik in Almaty today?", "Yesterday he said “tomorrow” :: “He would be in Almaty the next day — so, today!”", "He lost his way :: He lost his keys.", "The group called him :: They're meeting at the office."),
        q("Where is Erik staying, and why?", "At Timur's, because he lost his keys :: “He had lost his keys, so he was staying with Timur.”", "In a hotel, because it's cheap :: He's staying with Timur.", "At the office, because he works a lot :: The office is for the meeting."),
        q("What did the Korean group say?", "They will come to the office at ten :: “They would meet us there — at the office, at ten.”", "They can't come :: They said they would come.", "They lost their keys :: That was Erik."),
      ],
      choose: [
        gap("“I'm tired,” Sam said. Tell Madina about it later.", "Sam said he ___ tired.", "was :: am → was.", "is being :: One step back: was.", "has been :: One step back: am → was."),
        gap("Which verb goes with a person?", "He ___ me he was busy.", "told :: tell + person.", "said :: said me is wrong: said, or said to me.", "spoke :: speak doesn't work here."),
        gap("“I'll help you,” she said.", "She said she ___ help me.", "would :: will → would.", "will :: The promise was in the past: would.", "helped :: We need would + verb."),
        gap("“I'm leaving tomorrow,” he said a week ago.", "He said he was leaving ___.", "the next day :: tomorrow → the next day.", "tomorrow :: That tomorrow is already in the past.", "yesterday :: The meaning changes."),
      ],
      build: [
        build("“I can't find my passport,” Tom told you.", "Tom|said|he|couldn't|find|his|passport.", "can't → couldn't, my → his.", { keep: true }),
        build("“We've bought the tickets,” they told you. One word is extra!", "They|told|me|they|had|bought|the tickets.", "told + me.", { extra: ["said"] }),
        build("“I'll be late,” she said.", "She|said|that|she|would|be|late.", "will → would."),
      ],
      fix: [
        fix("He said me that he was busy.", ["He told me that he was busy.", "He said that he was busy.", "He told me he was busy.", "He said to me that he was busy.", "He said he was busy."], /\bsaid me\b/, "Which verb goes with a person?", "say something, tell someone something.", "vocabulary"),
        fix("Last week she said she will come the next day.", ["Last week she said she would come the next day.", "Last week she said that she would come the next day."], /\bshe will\b/, "Take one step back: will → …", "will → would.", "tenses"),
        fix("Yesterday Erik said that he has lost his keys.", ["Yesterday Erik said that he had lost his keys.", "Yesterday Erik said he had lost his keys."], /\bhas lost\b/, "Take one step back.", "has lost → had lost.", "tenses"),
      ],
      talk: [
        talk("What did someone in your family say to you yesterday?", "She said… / He told me…", "My mum told me she was making manty and that I should come early.", 7, /\b(said|told)\b/, "Start with: She said… or He told me…", [
          rule(/\bsaid (me|us|him|them)\b/, "told $1", "tell + person: told me.", "vocabulary"),
          rule(/\b(said|told me|told us) (?:that )?(he|she|they|we) (?:will)\b/, "$1 $2 would", "will → would.", "tenses"),
        ]),
        talk("Aliya told you last Monday: “I can't come today. I'll call you tomorrow.” Tell me about it.", "She said she couldn't… and that she would…", "She said she couldn't come that day and that she would call me the next day.", 10, /\bcould not\b|\bwould\b/, "One step back: can't → couldn't, will → would, tomorrow → the next day.", [rule(/\bwould call (me )?tomorrow\b/, "would call $1the next day", "That tomorrow is already in the past: the next day.", "vocabulary")]),
        talk("What promise did somebody make to you, and did they keep it?", "He said he would… but…", "My friend said he would give me back my book, but he forgot about it.", 8, /\bwould\b/, "Use would: He said he would…"),
      ],
    },
  ),
  lesson(
    "IN-08-03",
    "Today you'll learn to pass on questions and to ask politely: Could you tell me where…?",
    [
      "He asked where I lived. :: he asked: “Where do you live?”",
      "She asked if I could help her. :: a yes / no question: if",
      "They wanted to know when we were leaving. :: “When are you leaving?”",
      "Aliya asked me why I had chosen English. :: “Why did you choose English?”",
      "Could you tell me where the station is? :: a polite question: the verb goes to the end",
      "Do you know what time it starts? :: no does here",
    ],
    {
      understand: [
        q("What did the professors ask first?", "About her home and her choice :: “Where I lived and why I had chosen tourism.”", "About her salary :: Nobody asked about money.", "About Korea :: She only speaks a bit of Korean."),
        q("How many languages did Dana name?", "Four :: Kazakh, Russian, English and a bit of Korean.", "Two :: Count again: Kazakh, Russian…", "Three :: Don't forget a bit of Korean!"),
        q("When will Dana know the result?", "In two weeks :: She asked them, and that was the answer.", "Tomorrow :: “In two weeks.”", "She already knows it :: She has to wait."),
      ],
      choose: [
        gap("“Where do you work?” he asked.", "He asked where I ___.", "worked :: No do, and one step back.", "do work :: In a reported question there is no do.", "did I work :: Normal word order: I worked."),
        gap("“Do you like tea?” she asked.", "She asked ___ I liked tea.", "if :: A yes / no question: if or whether.", "that :: that is for statements, not questions.", "do :: In a reported question there is no do."),
        gap("Ask a stranger politely.", "Could you tell me where the bank ___?", "is :: The verb goes after the bank.", "does :: We don't need does here.", "is it :: You don't need it."),
        gap("“Why did you leave?” they asked.", "They asked why I ___.", "had left :: One step back: did leave → had left.", "did leave :: No did in a reported question.", "leave :: One step back is needed."),
      ],
      build: [
        build("“Are you hungry?” my mum asked.", "My mum|asked|if|I|was|hungry.", "asked if + I was."),
        build("Ask politely about the closing time. One word is extra!", "Do|you|know|what time|the shop|closes?", "The shop closes: normal word order.", { extra: ["does"] }),
        build("“When can you start?” the boss asked.", "The boss|asked|when|I|could|start.", "can → could, normal order."),
      ],
      fix: [
        fix("He asked where do I live.", ["He asked where I lived.", "He asked me where I lived."], /\bdo i\b/, "Take out do, and change the verb.", "Reported question: where I lived.", "questions"),
        fix("Could you tell me where is the station?", ["Could you tell me where the station is?"], /\bwhere is the\b/, "Move one word to the end.", "Could you tell me where + the station + is?", "questions"),
        fix("She asked me can I help her.", ["She asked me if I could help her.", "She asked if I could help her."], /\bcan i\b/, "It was a yes / no question. Which word is missing?", "asked if I could…", "questions"),
      ],
      talk: [
        talk("Think of an interview (for a job or a course). What did they ask you?", "They asked where… / if…", "They asked where I had studied and if I could work at weekends.", 8, /\basked\b|\bwanted to know\b/, "Start with: They asked me…", [
          rule(/\basked (?:me )?(where|what|why|when|how) (?:do|did|does) (I|you|we)\b/, "asked $1 $2 …", "No do or did in a reported question: where I lived.", "questions"),
          rule(/\basked (?:me )?(can|could) I\b/, "asked if I could", "A yes / no question: asked if I could…", "questions"),
        ]),
        talk("You're a tourist in London. Ask a stranger politely about a place and a time.", "Could you tell me where…? Do you know what time…?", "Excuse me, could you tell me where the museum is? Do you know what time it opens?", 10, /\bcould you tell me\b|\bdo you know\b/, "Make it polite: Could you tell me where … is?", [
          rule(/\b(tell me|know) where is ((?:the |a )?\w+(?: \w+)?)\?/, "$1 where $2 is?", "The verb goes to the end: where the station is.", "questions"),
          rule(/\b(tell me|know) what time (?:does|do) /, "$1 what time ", "No does here: what time it opens.", "questions"),
        ]),
        talk("What strange or funny question has someone asked you?", "A child once asked me if…", "My little nephew once asked me why the sea was salty and if fish drank water.", 8, /\basked\b/, "Start with: Someone once asked me if…"),
      ],
    },
  ),
  lesson(
    "IN-08-04",
    "Today you'll learn verbs that say in one word what people did: advised, offered, refused, suggested.",
    [
      "She advised me to take a break. :: advise + person + to do",
      "He offered to drive us. :: offer + to do (no person)",
      "They refused to wait. :: refuse = say no",
      "She suggested going together. :: suggest + -ing",
      "He reminded me to bring my passport. :: remind = help someone remember",
      "She warned us not to swim there. :: warn = tell about a danger; not + to",
    ],
    {
      understand: [
        q("What did Dana's mum say five times?", "To take warm clothes :: “Mum reminded me to bring warm clothes — five times.”", "Not to go :: She only reminded Dana.", "To call every day :: Dana doesn't say that."),
        q("Why shouldn't they swim in the river?", "The water is very cold :: “Erik warned us not to swim in the river — it's freezing.”", "It's dirty :: It's freezing.", "It's forbidden by the bus company :: The company only refused to change the date."),
        q("Is Sam going to the Altai?", "Yes, it was his idea to go together :: “Sam suggested going together, so he's coming!”", "No, he's driving to the airport :: That was Timur's offer.", "No, he refused :: The bus company refused."),
      ],
      choose: [
        gap("“You should see a doctor,” she told him.", "She ___ him to see a doctor.", "advised :: advise + person + to do.", "suggested :: suggest doesn't take a person + to.", "offered :: offer = say that you will do something."),
        gap("“Let's take a taxi,” he said.", "He suggested ___ a taxi.", "taking :: suggest + -ing.", "to take :: After suggest: -ing.", "us to take :: After suggest: -ing."),
        gap("“Don't touch the dog!” she told us.", "She warned us ___ the dog.", "not to touch :: warn + person + not to do.", "to not touch :: The order is not to.", "don't touch :: After us: not to touch."),
        gap("“No, I won't pay,” he said.", "He ___ to pay.", "refused :: refuse to do = say no.", "denied :: deny = say that you didn't do it.", "reminded :: remind needs a person."),
      ],
      build: [
        build("“I can carry your bag,” said Timur.", "Timur|offered|to|carry|my|bag.", "offer + to do.", { keep: true }),
        build("“Don't forget the keys!” your sister told you.", "My sister|reminded|me|to|take|the keys.", "remind + person + to do."),
        build("“Let's meet at six,” said Aliya. One word is extra!", "Aliya|suggested|meeting|at|six.", "suggest + -ing.", { extra: ["me"], keep: true }),
      ],
      fix: [
        fix("She suggested me to go together.", ["She suggested going together.", "She suggested that we go together.", "She suggested that we should go together."], /\bsuggested me\b/, "suggest doesn't take a person + to.", "suggest + -ing.", "verb_form"),
        fix("He warned us to not swim there.", ["He warned us not to swim there."], /\bto not\b/, "Change the order of two small words.", "not to + verb.", "word_order"),
        fix("He offered me to drive to the airport.", ["He offered to drive to the airport.", "He offered to drive me to the airport."], /\boffered me to\b/, "Move or take out one word.", "offer + to do, without a person before to.", "verb_form"),
      ],
      talk: [
        talk("You're going on a trip. What did your family and friends tell you?", "Mum reminded me to… My friend warned me not to…", "My mum reminded me to take warm socks, and my brother warned me not to miss the train.", 9, /\b(reminded|warned|advised|told|offered|suggested|asked)\b/, "Use one of these: reminded me to…, warned me not to…", [
          rule(/\bsuggested (?:me|us|him|her) to (\w+)/, "suggested {$1:ing}", "suggest + -ing.", "verb_form"),
          rule(/\bto not (\w+)/, "not to $1", "The order is not to.", "word_order"),
        ]),
        talk("What's the best advice someone has given you?", "… advised me to…", "My first teacher advised me to speak every day, even with mistakes.", 7, /\badvised\b|\btold\b|\badvice\b/, "Use the verb: … advised me to…", [rule(/\badvised to me\b/, "advised me", "advise + person, without to.", "prepositions")]),
        talk("When did someone offer to help you, or refuse to help?", "What happened?", "My car broke down last winter, and a stranger offered to take me home.", 8, /\b(offered|refused)\b/, "Use offered to… or refused to…", [rule(/\boffered (?:me|us) to\b/, "offered to", "offer + to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-08-05",
    "Today you'll learn to describe a photo and make good guesses about what's happening.",
    [
      "In the foreground I can see a group of friends. :: foreground = the front part of the photo",
      "It looks as if they're celebrating. :: a guess from what you see",
      "It might have been taken in the summer. :: a guess about when the photo was made",
      "The man on the left seems a bit nervous. :: seem + adjective",
      "I'd guess that they're colleagues. :: a polite guess",
      "It reminds me of my sister's wedding. :: makes me think of",
    ],
    {
      understand: [
        q("Why does Sam think it was summer?", "Nobody has a coat on :: “Nobody's wearing a coat.”", "There are a lot of flowers :: He doesn't talk about flowers.", "Aliya told him :: He's guessing from the photo."),
        q("Who is the nervous man?", "Erik :: “That's Erik!”", "Sam himself :: He's describing the photo.", "A stranger :: They know him well."),
        q("What does the photo make Sam think of?", "His first trip to Kazakhstan :: “It reminds me of my first trip here.”", "His birthday :: He doesn't mention it.", "Erik's wedding :: It's a photo of a climb."),
      ],
      choose: [
        gap("People in the photo are at the front, near you.", "In the ___ there are two children.", "foreground :: The front part of a photo.", "background :: The part far behind.", "front of :: The phrase isn't complete."),
        gap("They have boxes and look tired. Make a guess.", "It looks ___ they're moving house.", "as if :: look as if + sentence.", "as :: The word if is missing.", "if :: The word as is missing."),
        gap("You think of your childhood.", "This photo reminds me ___ my village.", "of :: remind someone of something.", "about :: For “makes me think of”, use of.", "to :: remind to + verb is about a task."),
        gap("She isn't smiling.", "She ___ a bit sad.", "seems :: seem + adjective.", "seems like :: like needs a noun: seems like a nice person.", "is seeming :: seem has no -ing."),
      ],
      build: [
        build("Guess when the photo was taken.", "It|might|have|been|taken|in winter.", "might have been + third form."),
        build("Describe the person at the side. One word is extra!", "The woman|on|the right|seems|really|happy.", "on the right.", { extra: ["in"] }),
        build("Guess what they're doing.", "It|looks|as if|they're|waiting|for|a bus.", "It looks as if + they're …ing."),
      ],
      fix: [
        fix("It looks like they celebrate something.", ["It looks like they're celebrating something.", "It looks as if they're celebrating something.", "It looks like they are celebrating something."], /\bthey celebrate\b/, "It's happening in the photo right now.", "Describing a photo: are + -ing.", "tenses"),
        fix("In the photo the man stand on the left.", ["In the photo the man is standing on the left.", "The man is standing on the left."], /\bman stand\b/, "Describe the action in the photo.", "is + -ing for actions in a photo.", "tenses"),
        fix("This photo reminds me about my school.", ["This photo reminds me of my school."], /\bme about\b/, "Change the preposition.", "remind me of = make me think of.", "prepositions"),
      ],
      talk: [
        talk("Open a photo on your phone with people in it. What can you see?", "In the foreground… On the left… (No full names, please.)", "In the foreground I can see my cousins on a beach. On the left there's a small boat.", 9, /\b(foreground|background|left|right|middle|see)\b/, "Say where things are: In the foreground I can see…", [rule(/\b(?:in|at) the (left|right)\b(?! (?:side|corner|hand))/, "on the $1", "on the left, on the right.", "prepositions")]),
        talk("What are the people doing or feeling? Make a guess.", "It looks as if… / … seems…", "It looks as if they're waiting for lunch. The boy on the right seems a bit bored.", 8, /\b(looks|look|seems|seem|guess)\b/, "Make a guess: It looks as if they're …ing."),
        talk("When might it have been taken, and what does it remind you of?", "It might have been taken… It reminds me of…", "It might have been taken in August. It reminds me of my childhood holidays.", 9, /\bmight\b|\bremind(s)?\b/, "Use both: It might have been taken… It reminds me of…", [rule(/\breminds me (?:about|to|for)\b/, "reminds me of", "remind me of = make me think of.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "IN-08-06",
    "Today you'll write a funny story about a message that went wrong.",
    [
      "It all started when I got a strange message. :: the beginning of a story",
      "I asked her what had happened. :: a reported question",
      "He said he would be there the next day. :: a reported promise",
      "To my surprise, she had sent it to the whole group. :: I didn't expect it",
      "In the end, we all laughed about it. :: how the story finished",
    ],
    {
      understand: [
        q("What was Aliya's mistake?", "She sent a private message to everyone :: “The message went to the whole course chat.”", "She missed a class :: The professor asked her to stay after class.", "She lost her phone :: She used it in the wrong way!"),
        q("How did the professor feel?", "He thought it was funny :: “He said he had laughed for ten minutes.”", "He was angry :: Aliya expected that, but no.", "He was sad :: He laughed."),
        q("How did the story end?", "The professor became a podcast guest :: “In the end, he became our first guest!”", "Aliya left the course :: The end is happy.", "The chat was closed :: Aliya doesn't write that."),
      ],
      choose: [
        gap("Begin your story.", "It all ___ when I opened the wrong chat.", "started :: It all started when… is a classic beginning.", "was started :: Without was.", "starts to :: Stories are usually in the past."),
        gap("Something unexpected happened.", "___ my surprise, nobody was angry.", "To :: To my surprise = I didn't expect it.", "For :: The phrase is to my surprise.", "By :: The phrase is to my surprise."),
        gap("Finish your story.", "___, we became good friends.", "In the end :: = finally, after everything.", "At the end :: This needs of: at the end of the film.", "On the end :: The phrase is in the end."),
        gap("“What happened?” I asked him.", "I asked him what ___.", "had happened :: One step back.", "did happen :: No did in a reported question.", "happens :: One step back is needed."),
      ],
      build: [
        build("Begin the story.", "It|all|started|when|I|lost|my phone.", "It all started when…"),
        build("Something unexpected! One word is extra!", "To|my|surprise,|she|had|already|left.", "had + third form.", { extra: ["leave"] }),
        build("Finish the story happily.", "In|the end,|he|said|he|had|enjoyed it.", "In the end, he said…"),
      ],
      fix: [
        fix("At the end, we all laughed about it.", ["In the end, we all laughed about it."], /\bat the end\b/, "Change the preposition.", "in the end = finally; at the end of + something.", "prepositions"),
        fix("I asked her what did happen.", ["I asked her what had happened.", "I asked her what happened."], /\bdid happen\b/, "No did in a reported question.", "what had happened.", "questions"),
        fix("For my surprise, he wasn't angry.", ["To my surprise, he wasn't angry."], /\bfor my surprise\b/, "Change the first word.", "to my surprise.", "prepositions"),
      ],
      talk: [
        talk("Begin your story about a message that went wrong. (You can invent it.)", "It all started when…", "It all started when I wrote “I love you” to my boss instead of my wife.", 8, /\bstarted when\b/, "Begin like this: It all started when I…"),
        talk("What happened next? What did the other person say or ask?", "He asked me… She said…", "The next morning he asked me if I was OK. I said I had sent it to the wrong person.", 10, /\b(said|asked|told)\b/, "Add their words: He asked me if… She said that…", [rule(/\bsaid (me|us|him|them)\b/, "told $1", "tell + person: told me.", "vocabulary")]),
        talk("How did it end?", "To my surprise, … In the end, …", "To my surprise, he laughed for ten minutes. In the end, we became good friends.", 9, /\bsurprise\b|\bin the end\b/, "Finish it: To my surprise, … In the end, …", [
          rule(/\b(?:for|on) my surprise\b/i, "to my surprise", "to my surprise.", "prepositions"),
          rule(/\bat the end,/i, "in the end,", "in the end = finally.", "prepositions"),
        ]),
      ],
    },
  ),
];
