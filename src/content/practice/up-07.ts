import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 7 «True or False». */
export const UP_07 = [
  lesson(
    "UP-07-01",
    "Today you'll learn to talk about truth and lies: exaggerating, making things up and white lies.",
    [
      "I think he exaggerated a little. :: exaggerate = make something sound bigger than it is",
      "She made the whole story up. :: make up = invent",
      "It's acceptable to tell a white lie when you don't want to hurt someone. :: white lie = a small, kind lie",
      "I can't keep a straight face when I'm lying. :: keep a straight face = not smile or laugh",
      "He's very gullible — he believes everything. :: gullible = easy to trick",
      "To be honest, I'd rather know the truth. :: I'd prefer to know",
    ],
    {
      understand: [
        q("What did Erik say he saw?", "A snow leopard :: “He once saw a snow leopard on Big Almaty Peak.”", "A big cat :: That was last year's version, Dana says.", "A ghost :: No, an animal."),
        q("Why is the story funny to Dana?", "It changes every year :: “Last year it was a big cat.”", "She was there too :: She only heard the story.", "Tom invented it :: Tom believes it. Erik tells it."),
        q("What does Dana prefer?", "The truth :: “I'd rather know the truth.”", "A good story :: For a story, maybe; but she'd rather know the truth.", "White lies :: She'd rather know the truth."),
      ],
      choose: [
        gap("The fish was 30 cm. He said it was a metre.", "He ___.", "exaggerated :: He made it sound bigger.", "made up :: He didn't invent the fish, only its size.", "denied it :: = said it wasn't true."),
        gap("There was no accident. He invented it.", "He ___ the whole story up.", "made :: make up = invent.", "did :: The phrasal verb is make up.", "put :: The phrasal verb is make up."),
        gap("Your aunt's cake is terrible, but you say “Lovely!”", "I told a ___ lie.", "white :: a white lie = small and kind.", "light :: The phrase is a white lie.", "kind :: The meaning is right, but the phrase is a white lie."),
        gap("He believed that spaghetti grows on trees.", "He's so ___!", "gullible :: = believes everything.", "reliable :: = you can trust this person.", "honest :: = doesn't lie."),
      ],
      build: [
        build("Explain why you can't play poker.", "I|can't|keep|a straight|face|for|a minute.", "keep a straight face."),
        build("Say that you prefer the truth. One word is extra!", "To be honest,|I'd|rather|hear|the|truth.", "would rather + verb, without to.", { extra: ["to"] }),
        build("Say that your nephew invented his illness.", "He|made|the illness|up|to|miss|school.", "make something up."),
      ],
      fix: [
        fix("I'd rather to know the truth.", ["I'd rather know the truth.", "I would rather know the truth."], /\brather to\b/, "One word is extra.", "would rather + verb, without to.", "verb_form"),
        fix("She made out the whole story. It never happened.", ["She made up the whole story. It never happened.", "She made the whole story up. It never happened."], /\bmade out\b/, "Change the small word.", "make up = invent.", "vocabulary"),
        fix("He said me a lie.", ["He told me a lie."], /\bsaid me\b/, "Change the verb.", "tell a lie, tell someone.", "vocabulary"),
      ],
      talk: [
        talk("When is it OK to tell a white lie, in your opinion? Give an example.", "It's acceptable when…", "It's acceptable to tell a white lie when someone has cooked for you all day and the soup is too salty.", 13, /\blie\b|\blies\b/, "Use the phrase: It's acceptable to tell a white lie when…", [
          rule(/\bsay (a|the) (white )?(lie|truth)\b/, "tell $1 $2$3", "tell a lie, tell the truth.", "vocabulary"),
          rule(/\bsaid (me|him|her|us|them) (a|the)\b/, "told $1 $2", "tell someone something.", "vocabulary"),
        ]),
        talk("Who in your family likes to exaggerate? What do they say?", "… exaggerates. Once…", "My uncle exaggerates a lot. Once he caught a small fish, and by the evening it was a metre long!", 13, /\bexaggerat|\bmakes? (things |stories |it )?up\b|\bmade\b/, "Use the word: … exaggerates. Once he said…"),
        talk("Would you rather hear a painful truth or a kind lie?", "To be honest, I'd rather…", "To be honest, I'd rather hear the truth, even if it hurts, because I can do something about it.", 12, /\brather\b/, "Start with: To be honest, I'd rather…", [rule(/\brather to\b/, "rather", "would rather + verb, without to.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-07-02",
    "Today you'll learn to report what people said and asked, and to know when the tense doesn't change.",
    [
      "Sam said that the story is true. :: still true now, so is can stay",
      "Aliya told me she'd checked it twice. :: “I checked it twice” → she had checked it",
      "He asked me whether I'd ever seen a snow leopard. :: whether = if; no question word order",
      "She said I should check the source. :: source = where the information comes from",
      "They wanted to know what had really happened. :: another way to say they asked",
      "He said he'd call me the following day. :: “I'll call you tomorrow” → he would call the following day",
    ],
    {
      understand: [
        q("When did Erik see the leopard, according to him?", "On Tuesday :: “He'd seen it on Tuesday.”", "Yesterday :: He said Tuesday.", "The following day :: That's when he'd call."),
        q("What did the tourist ask Sam?", "If he had ever seen a snow leopard :: “A tourist asked me whether I'd ever seen a snow leopard.”", "Where Erik was :: That wasn't the question.", "How to get to the peak :: That wasn't the question."),
        q("What does the editor want?", "To be sure that the story is true :: “My editor said I should check the source.”", "A longer story :: The editor talks about the source.", "Erik's phone number :: Erik said he'd call."),
      ],
      choose: [
        gap("“Have you eaten?” my mum asked.", "Mum asked me whether ___.", "I had eaten :: Reported question: normal word order, one step back.", "had I eaten :: No question word order here.", "I have eat :: The form is wrong."),
        gap("“I'll call you tomorrow,” he said on Monday.", "He said he'd call me ___.", "the following day :: tomorrow → the following day.", "tomorrow :: He spoke on Monday; that “tomorrow” has already passed.", "the last day :: This has another meaning."),
        gap("The teacher said it, and it's always true.", "The teacher said that water ___ at 100 degrees.", "boils :: Still true, so the present can stay.", "had boiled :: This sounds like one event in the past.", "boil :: water boils."),
        gap("Aliya spoke to you.", "Aliya ___ me she was busy.", "told :: tell + person.", "said :: say to me, or tell me.", "spoke :: speak to me about…"),
      ],
      build: [
        build("The boss asked: “Where is the report?”", "The boss|asked|me|where|the report|was.", "No question word order in a reported question."),
        build("Your friend asked: “Do you like jazz?” One word is extra!", "She|asked|me|whether|I|liked|jazz.", "whether + normal word order.", { extra: ["did"] }),
        build("The neighbours asked: “What happened?”", "The neighbours|wanted|to know|what|had|happened.", "what had happened: one step back."),
      ],
      fix: [
        fix("He asked me have I ever seen a snow leopard.", ["He asked me whether I had ever seen a snow leopard.", "He asked me if I had ever seen a snow leopard.", "He asked me whether I'd ever seen a snow leopard.", "He asked me if I'd ever seen a snow leopard."], /\bhave i\b/, "Add if or whether, and change the order.", "asked whether I had ever seen.", "questions"),
        fix("She said me that she was tired.", ["She told me that she was tired.", "She told me she was tired.", "She said that she was tired.", "She said to me that she was tired."], /\bsaid me\b/, "Change the verb.", "tell + person; say + that.", "vocabulary"),
        fix("He asked where was the station.", ["He asked where the station was."], /\bwhere was\b/, "It's a reported question. Change the order.", "asked where the station was.", "word_order"),
      ],
      talk: [
        talk("What did someone ask you today or yesterday? Report the question.", "… asked me whether / where / why…", "My neighbour asked me whether I had seen her cat, and I helped her look for it.", 10, /\basked (me|us|if|whether|where|why|what|when|how)\b/, "Report it: … asked me whether I…", [
          rule(/\basked me (do|did|have|had|am|are|is|was|can|will) (I|he|she|it|we|they|you)\b/, "asked me whether …", "Reported question: whether + normal word order.", "questions"),
          rule(/\bsaid (me|him|her|us|them) (that|he|she|they|it|about)\b/, "told $1 $2", "tell + person; say + that.", "vocabulary"),
        ]),
        talk("What useful advice did someone give you once?", "He / She said I should…", "My first boss said I should always check the numbers twice, and she was right.", 10, /\bsaid\b|\btold\b/, "Report it: … said I should…"),
        talk("Somebody promised you something but forgot. What did they say?", "He said he'd…", "The plumber said he would come the following day, but he never called me again.", 10, /\bsaid\b.*\b(had|would)\b|\bpromised\b/, "Report the promise: He said he'd…", [rule(/\bsaid (he|she|they) will (\w+) (me )?tomorrow\b/, "said $1 would $2 $3the following day", "will → would, tomorrow → the following day.", "tenses")]),
      ],
    },
  ),
  lesson(
    "UP-07-03",
    "Today you'll learn to tell legends and rumours, and to show that you don't quite believe them.",
    [
      "Legend has it that a snow leopard lives in the old tunnel. :: an old story says",
      "Apparently, someone saw it last winter. :: people say so; I'm not sure",
      "I heard it from a friend of a friend. :: not a very reliable source!",
      "There's no evidence that it ever happened. :: evidence = facts that show it's true; no plural",
      "It sounds a bit far-fetched to me. :: far-fetched = hard to believe",
      "It turned out that it was a big cat. :: in the end we learned the truth",
    ],
    {
      understand: [
        q("Where does the leopard live, according to the legend?", "In an old tunnel above the city :: “A snow leopard lives in the old tunnel above the city!”", "In the zoo :: The legend is about a tunnel.", "On Big Almaty Peak :: That's Erik's other story."),
        q("How reliable is Aliya's source?", "Not very :: “I heard it from a friend of a friend.”", "Very: she saw it herself :: She only heard about it.", "Very: there's a video :: There's no evidence."),
        q("What was the truth last time?", "It was just a big cat :: “It turned out that it was a big cat!”", "It was a real leopard :: No, a big cat.", "It was Erik in a costume :: Nice idea, but no."),
      ],
      choose: [
        gap("Start an old story.", "Legend ___ it that a dragon sleeps under the lake.", "has :: The fixed phrase is Legend has it that…", "says :: The legend says that… (without it).", "tells :: The fixed phrase is Legend has it that…"),
        gap("You heard it, but you aren't sure.", "___, they're getting divorced.", "Apparently :: = I heard so.", "Obviously :: = everyone can see it.", "Definitely :: = 100% sure."),
        gap("There are no facts.", "There ___ evidence for this.", "is no :: evidence has no plural.", "are no :: evidence has no plural.", "isn't no :: One negative is enough."),
        gap("In the end you learned the truth.", "It turned ___ that he was right.", "out :: it turned out that… = in the end we learned.", "up :: turn up = come unexpectedly.", "off :: You turn off the light."),
      ],
      build: [
        build("Begin a legend about a mountain.", "Legend|has|it|that|the mountain|was|a giant.", "Legend has it that…"),
        build("Doubt a story politely. One word is extra!", "That|sounds|a bit|far-fetched|to|me.", "sound + adjective.", { extra: ["like"] }),
        build("The ghost was your neighbour's cat.", "It|turned|out|that|the ghost|was|a cat.", "It turned out that…"),
      ],
      fix: [
        fix("There are no evidences that it happened.", ["There's no evidence that it happened.", "There is no evidence that it happened."], /\bevidences\b|\bthere are\b/, "This noun has no plural.", "There is no evidence.", "vocabulary"),
        fix("It turned that he was lying.", ["It turned out that he was lying."], /\bturned that\b/, "One small word is missing.", "It turned out that…", "vocabulary"),
        fix("I heard it from friend of the friend.", ["I heard it from a friend of a friend."], /\bfrom friend\b|\bof the friend\b/, "We don't know this friend. Which article?", "a friend of a friend.", "articles"),
      ],
      talk: [
        talk("Tell me a legend about a place in your region.", "Legend has it that…", "Legend has it that the lake was made of the tears of a girl who lost her love.", 12, /\blegend\b|\bit is said\b/, "Start with: Legend has it that…"),
        talk("What rumour have you heard recently? (No real names, please.)", "Apparently, …", "Apparently, they're going to close our favourite café. I heard it from a friend of a friend.", 12, /\bapparently\b|\bheard\b/, "Start with: Apparently, …"),
        talk("Do you believe stories about ghosts, aliens or the Yeti? Why or why not?", "There's no evidence that… / It sounds…", "It sounds a bit far-fetched to me. There's no evidence that aliens have ever visited us.", 12, /\bevidence\b|\bfar fetched\b|\bbelieve\b/, "Give your view: There's no evidence that… / It sounds a bit far-fetched.", [rule(/\bno evidences\b/, "no evidence", "evidence has no plural.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "UP-07-04",
    "Today you'll learn verbs that report without quotes: deny, admit, accuse, insist, apologise, threaten.",
    [
      "He denied taking the photo. :: said “I didn't do it”",
      "She accused me of lying. :: said “You're lying!”",
      "He admitted making it up. :: said “Yes, I did it”",
      "They insisted on checking every fact. :: said “We must do it!”",
      "She apologised for getting it wrong. :: said sorry",
      "He threatened to delete the post. :: said “I'll delete it if…”",
    ],
    {
      understand: [
        q("Who really sent the photo?", "At first Erik says a tourist :: “A tourist sent it to me.”", "Dana :: She only retells the story.", "Aliya's editor :: Nobody says that."),
        q("Where is the photo from, according to Aliya?", "A website :: “You're lying! It's from a website!”", "Big Almaty Peak :: That's Erik's story.", "Sam's book :: No."),
        q("What did Aliya do after that?", "She checked every fact :: “She insisted on checking every fact after that!”", "She deleted her podcast :: Nobody says that.", "She stopped talking to Erik :: Sam talks about the facts."),
      ],
      choose: [
        gap("“I didn't break it!”", "He denied ___ it.", "breaking :: deny + -ing.", "to break :: deny + -ing.", "break :: deny + -ing."),
        gap("“You took my pen!”", "She accused me ___ her pen.", "of taking :: accuse someone of + -ing.", "in taking :: The preposition is of.", "for taking :: The preposition is of."),
        gap("“I'll call the police if you don't stop!”", "He threatened ___ the police.", "to call :: threaten + to do.", "calling :: threaten + to do.", "of calling :: threaten + to do."),
        gap("“No, no, I'll pay for dinner!”", "She insisted ___ for dinner.", "on paying :: insist on + -ing.", "to pay :: insist on + -ing.", "paying :: The word on is missing."),
      ],
      build: [
        build("Your brother said: “Yes, I ate the cake.”", "My brother|admitted|eating|the|last piece|of cake.", "admit + -ing."),
        build("The shop said sorry for the delay. One word is extra!", "The shop|apologised|for|sending|the parcel|late.", "apologise for + -ing.", { extra: ["to"] }),
        build("The guest said: “I must help!”", "Our guest|insisted|on|washing|all|the dishes.", "insist on + -ing."),
      ],
      fix: [
        fix("He denied to take the money.", ["He denied taking the money."], /\bdenied to\b/, "Change the form after denied.", "deny + -ing.", "verb_form"),
        fix("She accused me in lying.", ["She accused me of lying."], /\bme in\b/, "Change the preposition.", "accuse someone of + -ing.", "prepositions"),
        fix("He apologised that he was late for being.", ["He apologised for being late."], /\bthat he was late for\b/, "Make it short: apologised for + -ing.", "apologise for + -ing.", "word_order"),
      ],
      talk: [
        talk("Has anyone ever accused you of something you didn't do? What happened?", "… accused me of … I denied…", "My sister accused me of eating her yoghurt. I denied eating it, and then we saw the cat.", 13, /\baccused\b|\bdenied\b/, "Use both: … accused me of …ing. I denied …ing.", [
          rule(/\baccused (me|us|him|her) (?:in|for|on) /, "accused $1 of ", "accuse someone of + -ing.", "prepositions"),
          rule(/\bdenied to (\w+)/, "denied {$1:ing}", "deny + -ing.", "verb_form"),
        ]),
        talk("What did you admit after a long time? How did people react?", "I admitted…", "I finally admitted breaking my grandmother's vase, and she just laughed because she had always known.", 12, /\badmitted\b/, "Use the verb: I admitted …ing.", [rule(/\badmitted to (break|take|eat|lose|lie|make|do)\b/, "admitted {$1:ing}", "admit + -ing.", "verb_form")]),
        talk("Who always insists on something in your family? What do they insist on?", "… insists on …ing.", "My dad insists on driving me to the airport, even at four in the morning.", 10, /\binsist(s|ed)?\b/, "Use the pattern: … insists on …ing.", [rule(/\binsist(s|ed)? to (?!(?:me|him|her|us|them|the|my|his|their|our|everyone|everybody)\b)(\w+)/, "insist$1 on {$2:ing}", "insist on + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-07-05",
    "Today you'll learn to give a short, clear talk with strong examples and a good ending.",
    [
      "Today I'd like to talk about fake news. :: a clear opening",
      "Take the snow leopard story, for example. :: take = let's look at",
      "A good example of this is an old photo shared as new. :: an example of + this",
      "Not only that, but it spread in a few hours. :: and even more; spread – spread – spread",
      "On top of that, nobody checked the date. :: and one more (bad) thing",
      "To sum up, always check the source before you share. :: the main idea in one sentence",
    ],
    {
      understand: [
        q("What is Aliya's talk about?", "Fake news :: “Today I'd like to talk about fake news.”", "Photography :: The photo is only an example.", "Wild animals :: The leopard is only an example."),
        q("What was wrong with the photo?", "It was old, but people shared it as new :: “An old photo shared as new.”", "It was too dark :: The problem was the date.", "Aliya took it :: Nobody says that."),
        q("How does Madina help?", "She listens and says what is good :: “Good. And another example?” “Strong. And the end?”", "She writes the talk :: Aliya wrote it.", "She checks the photo's date :: Nobody checked the date."),
      ],
      choose: [
        gap("Open your talk politely.", "Today I'd like ___ about sleep.", "to talk :: would like + to do.", "talking :: would like + to do.", "talk :: The word to is missing."),
        gap("Give an example.", "___ my grandmother, for example. She's never used a computer.", "Take :: Take X, for example.", "Give :: The phrase is Take X, for example.", "Bring :: The phrase is Take X, for example."),
        gap("One more bad thing.", "The hotel was dirty. ___, it was noisy.", "On top of that :: = and one more thing.", "To sum up :: This is for the end.", "For example :: This isn't an example of dirt."),
        gap("Finish.", "To ___ up, sleep is free medicine.", "sum :: to sum up = the main idea.", "some :: It sounds the same, but the word is sum.", "count :: The phrase is to sum up."),
      ],
      build: [
        build("Give an example of a good habit.", "A good|example|of|this|is|reading|before|bed.", "A good example of this is + -ing."),
        build("Add a bad fact about the flight. One word is extra!", "On|top|of|that,|they|lost|my suitcase.", "On top of that, …", { extra: ["up"] }),
        build("Finish a talk about water.", "To sum up,|drink|before|you|feel|thirsty.", "To sum up, + the main idea."),
      ],
      fix: [
        fix("Today I'd like to talk you about fake news.", ["Today I'd like to talk about fake news.", "Today I'd like to talk to you about fake news.", "Today I would like to talk about fake news."], /\btalk you\b/, "Take out one word, or add to.", "talk to someone about something.", "prepositions"),
        fix("The good example for this is my city.", ["A good example of this is my city."], /\bexample for\b|\bthe good\b/, "Two small words: the article and the preposition.", "A good example of this is…", "prepositions"),
        fix("The story spreaded in an hour.", ["The story spread in an hour."], /\bspreaded\b/, "This verb never changes.", "spread – spread – spread.", "verb_form"),
      ],
      talk: [
        talk("Choose a topic for a one-minute talk. Open it and give one example.", "Today I'd like to talk about… Take…, for example.", "Today I'd like to talk about small habits. Take my morning walk, for example: it takes only ten minutes.", 14, /\btalk about\b|\bexample\b/, "Use both: Today I'd like to talk about… Take…, for example.", [rule(/\btalk you about\b/, "talk to you about", "talk to someone about something.", "prepositions")]),
        talk("Make your point stronger with two facts.", "Not only that, but… On top of that, …", "Not only that, but it gives me new ideas. On top of that, it costs nothing.", 12, /\bnot only that\b|\bon top of that\b/, "Use both: Not only that, but… On top of that, …"),
        talk("Finish your talk with one sentence people will remember.", "To sum up, …", "To sum up, big changes start with ten quiet minutes, so take a walk tomorrow!", 10, /\bto sum up\b|\bin conclusion\b/, "Start with: To sum up, …"),
      ],
    },
  ),
  lesson(
    "UP-07-06",
    "Today you'll write a short story with a secret, a surprise and a smile at the end.",
    [
      "It all began on a cold evening in January. :: a classic beginning",
      "What I didn't know was that my friends had planned a joke. :: a secret for the reader; no extra it",
      "Suddenly, the lights went out. :: go out = stop shining",
      "What happened next surprised everyone. :: makes people read on",
      "Only later did I find out that it was April Fool's Day. :: Only later first → question word order",
      "Looking back, I can't believe I fell for it. :: fall for = believe a trick",
    ],
    {
      understand: [
        q("What is Sam's story about?", "Erik's snow leopard photo :: “About Erik's snow leopard?” — “Yes!”", "A trip to the zoo :: Only the photo was from a zoo website.", "Ellie's birthday :: No."),
        q("What didn't Sam know at first?", "That Erik had found the photo online :: “What I didn't know was that Erik had found the photo online.”", "That it was January :: He knew that.", "Who was calling :: The secret was the photo."),
        q("“I can't believe I fell for it.” How does Sam feel?", "He laughs at himself :: fall for it = believe a trick.", "He was hurt when he fell :: It's an idiom, nobody fell.", "He's very angry with Ellie :: Ellie is helping him."),
      ],
      choose: [
        gap("Begin with the time.", "It all ___ on a rainy Monday.", "began :: begin – began – begun.", "begun :: This is the third form.", "has begun :: A story in the past: began."),
        gap("Tell the reader a secret.", "What I didn't know ___ that the door was locked.", "was :: What I didn't know was that…", "it was :: No extra it.", "were :: What … was."),
        gap("Only later first!", "Only later ___ the truth.", "did I learn :: Question word order.", "I learned :: After Only later, the verb comes first.", "did I learned :: After did: the base form."),
        gap("You believed the trick.", "I can't believe I fell ___ it!", "for :: fall for = believe a trick.", "to :: The phrase is fall for.", "in :: fall in love, but fall for a trick."),
      ],
      build: [
        build("Open the story.", "It|all|began|with|a strange|phone|call.", "It all began with…"),
        build("Let the reader know more than you did. One word is extra!", "What|I|didn't|know|was|that|she|was|joking.", "What I didn't know was that…", { extra: ["it"] }),
        build("Reveal the truth.", "Only|later|did|I|find out|who|had|called.", "Only later did I + base form."),
      ],
      fix: [
        fix("Only later I found out the truth.", ["Only later did I find out the truth."], /\blater i found\b/, "Only later is at the start. Use did.", "Only later did I find out…", "word_order"),
        fix("What I didn't know it was that he was lying.", ["What I didn't know was that he was lying."], /\bknow it was\b/, "One word is extra.", "What I didn't know was that…", "word_order"),
        fix("Suddenly, the lights were go out.", ["Suddenly, the lights went out."], /\bwere go\b/, "One short event: past simple.", "go out – went out.", "verb_form"),
      ],
      talk: [
        talk("Write the beginning of a story: a trick, a joke or a strange evening.", "It all began… What I didn't know was that…", "It all began on a quiet Sunday. What I didn't know was that my brother had changed all the clocks.", 14, /\bbegan\b|\bi did not know\b/, "Use both: It all began on… What I didn't know was that…", [rule(/\b(What I didn't know)(?:,)? it was\b/i, "$1 was", "What I didn't know was that…, no extra it.", "word_order")]),
        talk("What happened next?", "Suddenly, … What happened next surprised everyone.", "Suddenly, the phone rang. What happened next surprised everyone: my boss was calling to say good night!", 12, /\bsuddenly\b|\bnext\b/, "Build it up: Suddenly, … What happened next surprised everyone."),
        talk("Tell the truth and finish with a smile.", "Only later did I find out… Looking back, …", "Only later did I find out that it was two in the morning. Looking back, I can't believe I fell for it!", 15, /\bonly later\b|\blooking back\b/, "Finish with: Only later did I find out… Looking back, …", [rule(/\bOnly later I (?:found out|realised|understood|learned|knew)\b/i, "Only later did I …", "Only later first → did I + base form.", "word_order")]),
      ],
    },
  ),
];
