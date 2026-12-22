import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 10 «Science and the Future» and Review 5. */
export const AD_10 = [
  lesson(
    "AD-10-01",
    "Today you'll learn to talk about research honestly: breakthroughs, findings and open questions.",
    [
      "Scientists have made a breakthrough in understanding sleep. :: breakthrough = a sudden important discovery",
      "The findings suggest that teenagers need more sleep than we thought. :: findings = results of research",
      "The research is still in its infancy. :: at a very early stage",
      "It raises ethical questions about privacy. :: ethical = about right and wrong",
      "AI in medicine is a double-edged sword. :: it has good and bad effects at once",
      "There's a long way to go before it's used in hospitals. :: a lot must still be done",
    ],
    {
      understand: [
        q("What do the early results show?", "Teenagers need more sleep :: “Teenagers need more sleep than we thought.”", "Teenagers sleep too much :: They need more.", "Apps improve sleep :: Apps only track it."),
        q("Does Madina call it a breakthrough?", "No, it's too early :: “Not really. The research is still in its infancy.”", "Yes, and schools have changed already :: There's a long way to go.", "Yes, that's her word :: Sam says it, and she disagrees."),
        q("What worries Madina about the apps?", "Privacy :: “They raise ethical questions about privacy.”", "The price :: She talks about privacy.", "The noise :: She talks about privacy."),
      ],
      choose: [
        gap("A sudden important discovery.", "They've made a breakthrough ___ cancer research.", "in :: a breakthrough in something.", "of :: The preposition is in.", "at :: The preposition is in."),
        gap("Good and bad at the same time.", "Fame is a double-edged ___.", "sword :: = it helps and it harms.", "knife :: The idiom needs a sword.", "word :: One letter is missing!"),
        gap("A very early stage.", "The technology is still in its ___.", "infancy :: = at a very early stage.", "childhood :: The idiom is in its infancy.", "beginning :: at the beginning, but in its infancy."),
        gap("Be careful: results don't prove everything.", "The findings ___ that music helps memory.", "suggest :: = show that it's probably true.", "offer :: suggest that…, but offer something.", "advise :: People advise, findings suggest."),
      ],
      build: [
        build("Report a result about coffee.", "The findings|suggest|that|coffee|affects|men|and women|differently.", "The findings suggest that…"),
        build("Say that much work remains. One word is extra!", "There's|a|long|way|to|go|before|we|understand|dreams.", "a long way to go before + present.", { extra: ["will"] }),
        build("Raise a difficult question.", "Face|recognition|raises|serious|questions|about|freedom.", "raise questions about."),
      ],
      fix: [
        fix("Scientists have done a breakthrough in medicine.", ["Scientists have made a breakthrough in medicine."], /\bdone a\b/, "Change the verb.", "make a breakthrough.", "vocabulary"),
        fix("The findings suggests that we sleep too little.", ["The findings suggest that we sleep too little."], /\bfindings suggests\b/, "findings is plural.", "The findings suggest.", "third_person_s"),
        fix("There's a long way to go before it will be used in schools.", ["There's a long way to go before it's used in schools.", "There's a long way to go before it is used in schools."], /\bbefore it will\b/, "Which form comes after before?", "before + present.", "tenses"),
      ],
      talk: [
        talk("Which discovery or invention of the last years impressed you?", "Scientists have made a breakthrough in…", "Scientists have made a breakthrough in making artificial hands. People can now feel what they touch.", 12, /\bbreakthrough\b|\bdiscover|\binvent|\bfindings\b/, "Start with: Scientists have made a breakthrough in…", [
          rule(/\b(?:done|did) a breakthrough\b/, "made a breakthrough", "make a breakthrough.", "vocabulary"),
        ]),
        talk("Which technology is a double-edged sword, in your opinion?", "… is a double-edged sword: …", "Online maps are a double-edged sword: I never get lost, but I don't know my own city any more.", 14, /\bdouble edged\b/, "Use the idiom: … is a double-edged sword: …"),
        talk("What ethical questions does it raise? What must happen before we can trust it?", "It raises questions about… There's a long way to go before…", "It raises ethical questions about who sees our data. There's a long way to go before I trust it completely.", 15, /\braises?\b|\blong way to go\b/, "Use both: It raises ethical questions about… There's a long way to go before…", [rule(/\blong way to go before (\w+) will (?:be )?/, "long way to go before $1 …", "before + present, no will.", "tenses")]),
      ],
    },
  ),
  lesson(
    "AD-10-02",
    "Today you'll learn formal relative clauses: in which, with whom, all of whom, by which time.",
    [
      "The lab in which she works is tiny. :: formal; in speech: the lab she works in",
      "The professor with whom she works is from Japan. :: whom = who after a preposition",
      "The reason for which the study was stopped is unclear. :: formal for: why it was stopped",
      "We arrived at nine, by which time the talk had finished. :: and by nine o'clock it had finished",
      "Forty students took part, all of whom agreed to be interviewed. :: and all of them agreed",
      "We got hundreds of answers, some of which were surprising. :: and some of them were surprising",
    ],
    {
      understand: [
        q("Where does Madina work?", "In a very small lab :: “The lab in which I work is tiny.”", "In Japan :: Her professor is from Japan.", "In a big hospital :: Her lab is tiny."),
        q("How many of the forty students slept with a tracker?", "All forty :: “Forty students took part, all of whom slept with a tracker.”", "Some of them :: all of whom = every one.", "None :: all of whom = every one."),
        q("What happened last year?", "Dana came too late for the talk :: “You arrived at nine, by which time the talk had finished!”", "Dana gave the talk :: Dana missed it.", "The talk was at nine :: At nine it was already over."),
      ],
      choose: [
        gap("Formal: a person after a preposition.", "The colleague ___ I share an office is on leave.", "with whom :: preposition + whom.", "with who :: After a preposition: whom.", "whom with :: The preposition comes first."),
        gap("Formal: a thing after a preposition.", "The house ___ he was born is now a museum.", "in which :: preposition + which.", "in that :: No that after a preposition.", "which :: The preposition is missing: in which."),
        gap("Three sisters. They're all doctors.", "I have three sisters, all of ___ are doctors.", "whom :: people: all of whom.", "them :: Then it's a new sentence: All of them are doctors.", "which :: which is for things."),
        gap("At noon it was already over.", "I woke up at noon, by ___ time the race was over.", "which :: by which time = and by then.", "that :: by that time starts a new sentence.", "what :: The phrase is by which time."),
      ],
      build: [
        build("Speak formally about your firm.", "The company|for|which|I|work|has|moved.", "for which I work = I work for."),
        build("Ten friends came, and most of them were late. One word is extra!", "I|invited|ten|friends,|most|of|whom|came|late.", "most of whom.", { extra: ["them"] }),
        build("The shop was closed when you came.", "I|got|there|at six,|by|which|time|it|had|closed.", "by which time + had + third form."),
      ],
      fix: [
        fix("The lab in which she works in is tiny.", ["The lab in which she works is tiny.", "The lab which she works in is tiny.", "The lab she works in is tiny."], /\bin which she works in\b/, "One preposition is enough.", "in which she works.", "prepositions"),
        fix("The professor with who I work is from Japan.", ["The professor with whom I work is from Japan.", "The professor who I work with is from Japan.", "The professor I work with is from Japan."], /\bwith who i\b/, "Which form comes after a preposition?", "with whom.", "pronouns"),
        fix("We got a hundred letters, some of them were funny.", ["We got a hundred letters, some of which were funny.", "We got a hundred letters, and some of them were funny."], /\bletters some of them\b/, "Two sentences need a joining word.", "some of which.", "pronouns"),
      ],
      talk: [
        talk("Introduce your workplace or school as if you were at a formal conference.", "The … in which I work / study…", "The school in which I work has only ninety pupils, all of whom know each other by name.", 13, /\b(in|for|at|with|from|to|on|about) wh(ich|om)\b|\bof wh(ich|om)\b/, "Use formal grammar: The … in which I work…", [
          rule(/\bin which (I|we|she|he|they) (works?|lives?|study|studies) in(?= (?:is|has|was|are)\b|[.,])/, "in which $1 $2", "One preposition is enough.", "prepositions"),
          rule(/\b(with|for) who I\b(?! am| was| want)/, "$1 whom I", "preposition + whom.", "pronouns"),
        ]),
        talk("Describe a group of people: your friends, neighbours or classmates.", "… , all / most / some of whom…", "I have six cousins, most of whom live abroad, and one of whom is a pilot.", 11, /\bof whom\b/, "Use the pattern: … , most of whom…"),
        talk("When did you arrive too late? What had already happened?", "… , by which time…", "I got to the bakery at ten, by which time every single croissant had disappeared.", 12, /\bby which time\b/, "Use the pattern: I arrived at…, by which time … had…"),
      ],
    },
  ),
  lesson(
    "AD-10-03",
    "Today you'll learn to comment on a whole idea and to use whose, whereby, the extent to which, whoever, whatever.",
    [
      "She stayed up all night, which explains why she's so tired. :: which = the whole first part",
      "She's a scientist whose work changed how we think about sleep. :: her work",
      "They use a system whereby patients get reminders by text. :: whereby = by which, in which (formal)",
      "It's hard to measure the extent to which it helps. :: how much it helps",
      "Whoever invented the dishwasher was a genius. :: the person who, I don't know who",
      "Whatever happens, we'll publish the results. :: it doesn't matter what happens",
    ],
    {
      understand: [
        q("What does Tom think about the inventor of the dishwasher?", "A genius :: “Whoever invented the dishwasher was a genius.”", "Tom knows the inventor well :: Whoever = I don't know who.", "A lazy person :: He admires the person."),
        q("How does the system at Tom's work function?", "Engineers check each other's work :: “A system whereby every engineer checks another's work.”", "Robots check everything :: Engineers do it.", "Nobody checks anything :: Every engineer checks."),
        q("Why is Tom tired?", "He watched football at night :: “I stayed up watching football, which explains why I'm so tired.”", "He washed the dishes :: He has a dishwasher.", "He worked all night :: He watched football."),
      ],
      choose: [
        gap("Comment on the whole sentence.", "He forgot my birthday, ___ really hurt me.", "which :: which = the whole first part.", "what :: After a comma: which.", "that :: After a comma: which."),
        gap("Her voice is famous.", "She's a singer ___ voice everyone knows.", "whose :: whose = her.", "who's :: = who is.", "which :: We need a possessive."),
        gap("It doesn't matter what you decide.", "___ you decide, I'll support you.", "Whatever :: = it doesn't matter what.", "Whoever :: = the person who.", "Wherever :: = it doesn't matter where."),
        gap("How much does it work?", "We don't know the extent ___ it works.", "to which :: the extent to which = how much.", "in which :: The phrase is the extent to which.", "of which :: The phrase is the extent to which."),
      ],
      build: [
        build("Comment on the noise and your headache.", "They|drilled|all day,|which|explains|my|headache.", ", which explains…"),
        build("Praise an unknown baker. One word is extra!", "Whoever|baked|this bread|deserves|a|medal.", "Whoever + verb = the person who.", { extra: ["who"] }),
        build("Describe a rule at your office.", "We've|a system|whereby|everyone|cooks|once|a month.", "a system whereby + sentence.", { also: ["We've a system whereby once a month everyone cooks"] }),
      ],
      fix: [
        fix("He missed the bus, what explains why he's late.", ["He missed the bus, which explains why he's late."], /\bwhat explains\b/, "Change one word.", ", which + verb = the whole first part.", "pronouns"),
        fix("She's a writer who's books I love.", ["She's a writer whose books I love."], /\bwho is books\b|\bwho's books\b/, "This means “who is”. You need her books.", "whose books.", "pronouns"),
        fix("Whatever will happen, I'll be there.", ["Whatever happens, I'll be there."], /\bwhatever will\b/, "Which form comes after whatever?", "whatever + present.", "tenses"),
      ],
      talk: [
        talk("Which invention couldn't you live without? Thank the inventor!", "Whoever invented… was / deserves…", "Whoever invented headphones was a genius. My son plays the drums, which explains why I love them.", 13, /\bwhoever\b/, "Start with: Whoever invented… was a genius.", [
          rule(/, what (explains|is) why\b/, ", which $1 why", ", which + verb = the whole first part.", "pronouns"),
        ]),
        talk("Tell me something about yourself and explain what it leads to.", "…, which explains why…", "I grew up in a house with five brothers, which explains why I eat so fast.", 12, /\bwhich (explains|means|is why|makes)\b/, "Use the pattern: …, which explains why…"),
        talk("What will you do, whatever happens this week?", "Whatever happens, I'll…", "Whatever happens, I'll call my grandmother on Sunday, and I'll finish this course by spring.", 12, /\bwhatever\b/, "Start with: Whatever happens, I'll…", [rule(/\bwhatever will happen\b/i, "whatever happens", "whatever + present.", "tenses")]),
      ],
    },
  ),
  lesson(
    "AD-10-04",
    "Today you'll learn to discuss big “what if” questions when there's no easy answer.",
    [
      "It raises the question of whether we should. :: it makes us ask: should we?",
      "I'm in two minds about this. :: I can't decide",
      "On a philosophical level, life might lose some of its meaning. :: if we think about big ideas",
      "It could have unintended consequences for cities and jobs. :: unintended = nobody planned them",
      "If people lived to 150, retirement would mean something different. :: an imaginary situation",
      "There's no easy answer, but I lean towards caution. :: lean towards = prefer a little",
    ],
    {
      understand: [
        q("Does Gulnar want to live to 150?", "She can't decide :: “I'm in two minds about it!”", "Yes, definitely :: in two minds = undecided.", "No, never :: She'd like to see her great-grandchildren."),
        q("What is her joke about?", "Many more years of cooking :: “Another 76 years of cooking?”", "Her pension :: She jokes about cooking.", "Her blog :: She jokes about cooking."),
        q("What could be good about a longer life, for her?", "Seeing her great-grandchildren grow up :: “I'd like to see my great-grandchildren grow up!”", "A better job :: Sam mentions jobs.", "More meaning :: She thinks life could lose some."),
      ],
      choose: [
        gap("You can't decide.", "I'm in two ___ about moving abroad.", "minds :: be in two minds = can't decide.", "heads :: The idiom is in two minds.", "thoughts :: The idiom is in two minds."),
        gap("Results that nobody planned.", "The law had ___ consequences.", "unintended :: = not planned.", "unattended :: = left alone, like a bag at the airport.", "uninterested :: = bored."),
        gap("It makes us ask something.", "It raises the question of ___ we need schools.", "whether :: the question of whether…", "if :: After of: whether.", "that :: the question of whether…"),
        gap("You prefer it a little.", "I lean ___ the second option.", "towards :: lean towards = prefer a little.", "on :: lean on = use as support.", "at :: The phrase is lean towards."),
      ],
      build: [
        build("Imagine a world without money.", "If|money|didn't|exist,|we'd|trade|favours|instead.", "If + past, would + verb.", { also: ["We'd trade favours instead if money didn't exist"] }),
        build("Be undecided about robots as nurses. One word is extra!", "I'm|in|two|minds|about|robot|nurses.", "in two minds about.", { extra: ["have"] }),
        build("Show the big question behind a new law.", "It|raises|the question|of|whether|we|can|trust|machines.", "whether + normal word order."),
      ],
      fix: [
        fix("I have two minds about this idea.", ["I'm in two minds about this idea.", "I am in two minds about this idea."], /\bhave two minds\b/, "Change the verb and add a preposition.", "be in two minds about.", "vocabulary"),
        fix("If people would live to 150, they would work longer.", ["If people lived to 150, they would work longer.", "If people lived to 150, they'd work longer."], /\bif people would\b/, "No would after if.", "If + past, would + verb.", "tenses"),
        fix("It raises the question of whether should we do it.", ["It raises the question of whether we should do it."], /\bwhether should we\b/, "Change the word order.", "whether we should.", "questions"),
      ],
      talk: [
        talk("If people lived to 150, how would your life be different?", "If people lived to 150, I'd…", "If people lived to 150, I'd study three more professions and probably still not tidy my balcony.", 13, /\bif\b.*\bwould\b|\bhad\b|\bcould\b/, "Use the pattern: If people lived to 150, I'd…", [
          rule(/\bif (people|we|I|everyone|they) would (live|have|be|know|stop|get)\b/i, "if $1 …", "No would after if: If people lived…", "tenses"),
        ]),
        talk("Choose a big idea: no money, a four-day week, robot teachers. What unintended consequences could it have?", "It could have unintended consequences for… It raises the question of whether…", "A four-day week could have unintended consequences for hospitals. It raises the question of whether nurses would get extra days too.", 15, /\bconsequences\b|\braises\b/, "Use both: It could have unintended consequences for… It raises the question of whether…", [rule(/\bwhether (should|can|would|could|will) (we|people|it|they|I)\b/, "whether $2 $1", "whether + normal word order.", "questions")]),
        talk("So, are you for it or against it?", "I'm in two minds… There's no easy answer, but I lean towards…", "I'm in two minds about it. There's no easy answer, but I lean towards trying it for a year.", 14, /\btwo minds\b|\blean\b|\bno easy answer\b/, "Use both: I'm in two minds about it. There's no easy answer, but I lean towards…", [rule(/\bI have two minds\b/, "I'm in two minds", "be in two minds about.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "AD-10-05",
    "Today you'll learn to correct yourself, simplify and explain while you're speaking.",
    [
      "What I mean is, sleep is part of learning. :: I explain my idea again",
      "To put it more simply, tired brains learn less. :: in easier words",
      "Most teenagers, or rather about two thirds of our group, slept less than seven hours. :: I correct myself",
      "Sorry, let me rephrase that. :: I'll say it in other words",
      "That is to say, the results are only a start. :: in other words (more formal)",
      "We compared phones and books — the former kept students awake, the latter didn't. :: the former = phones; the latter = books",
    ],
    {
      understand: [
        q("Why does Saule want changes?", "The talk is too hard for parents :: “Too technical for parents, I think.”", "It's too short :: She says it's too technical.", "It's too funny :: She says it's too technical."),
        q("What did Madina correct after “most teenagers”?", "She gave a more exact number :: “…or rather about two thirds of our group.”", "She changed the topic :: She only became more exact.", "She said it was a joke :: She only became more exact."),
        q("What kept the students awake?", "Phones :: “We compared phones and books — the former kept students awake.”", "Books :: The latter (books) didn't.", "Both :: Only the former = phones."),
      ],
      choose: [
        gap("You correct yourself.", "He's my boss, or ___ my former boss.", "rather :: or rather = more exactly.", "better :: The phrase is or rather.", "sooner :: The phrase is or rather."),
        gap("Say it again in other words.", "Let me ___ that.", "rephrase :: = say in other words.", "repeat again :: The same words won't help.", "replace :: = put another thing there."),
        gap("Cats and dogs: which is the second?", "I like cats and dogs, but ___ need walks.", "the latter :: = the second: dogs.", "the former :: = the first: cats.", "the later :: later = after some time. We need latter."),
        gap("Use easier words.", "To ___ it more simply, we have no money.", "put :: to put it simply = in easy words.", "make :: The phrase is to put it simply.", "do :: The phrase is to put it simply."),
      ],
      build: [
        build("Simplify a difficult sentence about water.", "To|put|it|more|simply,|dry|plants|die.", "To put it more simply, …"),
        build("Correct yourself about the time. One word is extra!", "We|met|at|seven,|or|rather|seven|thirty.", "or rather = more exactly.", { extra: ["than"] }),
        build("Clear up a misunderstanding.", "What|I|mean|is,|we|need|more|time.", "What I mean is, …"),
      ],
      fix: [
        fix("What I'm mean is, we need a break.", ["What I mean is, we need a break."], /\bi am mean\b/, "Careful: this says you're not a nice person!", "What I mean is, …", "verb_form"),
        fix("I bought tea and coffee. The former for me, and the later for you.", ["I bought tea and coffee. The former for me, and the latter for you.", "I bought tea and coffee. The former is for me, and the latter is for you."], /\bthe later\b/, "One letter is missing.", "the latter = the second of two.", "vocabulary"),
        fix("To say it more simple, it doesn't work.", ["To put it more simply, it doesn't work.", "To put it simply, it doesn't work."], /\bmore simple\b/, "Which verb? And we need an adverb.", "to put it more simply.", "vocabulary"),
      ],
      talk: [
        talk("Explain something from your work or hobby. First say it in a difficult way, then simply.", "… To put it more simply, …", "I optimise the distribution of perishable goods. To put it more simply, I make sure your milk is fresh.", 15, /\bput it\b.*\bsimply\b|\bwhat i mean\b|\bthat is to say\b|\brephrase\b/, "Use the phrase: To put it more simply, …", [
          rule(/\bto (?:say|put) it more simple\b/i, "to put it more simply", "to put it more simply.", "vocabulary"),
        ]),
        talk("Say something too general about people your age, then correct yourself.", "…, or rather…", "Everybody my age, or rather most of my friends, would like to live outside the city one day.", 13, /\bor rather\b|\bshould say\b|\bwell actually\b/, "Correct yourself: Everybody…, or rather…"),
        talk("Compare two things and use the former and the latter.", "… and … : the former…, the latter…", "I've tried both yoga and boxing: the former calms me down, the latter helps after long meetings.", 13, /\bthe former\b|\bthe latter\b/, "Use both: the former…, the latter…", [rule(/\bthe later\b(?= (?:is|are|was|were|helps?|makes?|needs?|gives?)\b)/, "the latter", "the latter = the second of two.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "AD-10-06",
    "Today you'll write the essay of the course: history, arguments and a last line people remember.",
    [
      "Throughout history, people have dreamed of living longer. :: during all of history",
      "Advances in medicine have made it possible to live far longer than our great-grandparents. :: advances = progress",
      "Not only would cities become more crowded, but jobs would change completely. :: after Not only: question word order",
      "It is unclear to what extent a longer life would be a happier one. :: we don't know how much",
      "Those who support the research argue that it would reduce suffering. :: people who support it",
      "Ultimately, what matters is not how long we live, but how well we live. :: not X, but Y",
    ],
    {
      understand: [
        q("How does the essay begin?", "With an old human dream :: “Throughout history, people have dreamed of living longer.”", "With a joke :: It begins with history.", "With a number :: It begins with history."),
        q("Why do we live longer now?", "Medicine has got better :: “Advances in medicine have made it possible.”", "Cities are more crowded :: That's a possible problem.", "We work less :: The essay names medicine."),
        q("What is the last idea?", "Quality matters more than length :: “What matters is not how long we live, but how well we live.”", "We should all live to 150 :: Sam chooses quality.", "Nobody should study it :: Sam doesn't say that."),
      ],
      choose: [
        gap("Emphasis at the start.", "Not only ___ save time, but it would also be cheaper.", "would it :: Not only first → question word order.", "it would :: After Not only: would it.", "it will :: After Not only: would it."),
        gap("Progress in science.", "___ in technology have changed our homes.", "Advances :: advances in = progress.", "Adverts :: = commercials.", "Advantages :: = good sides."),
        gap("During all of history.", "___ history, people have told stories.", "Throughout :: = during the whole time.", "Through out :: It's one word.", "Although :: = even though."),
        gap("It makes something possible.", "The internet has made ___ possible to work anywhere.", "it :: make it possible to do.", "that :: The pattern is make it possible to.", "this :: The pattern is make it possible to."),
      ],
      build: [
        build("Begin an essay about travel.", "Throughout|history,|people|have|travelled|in|search|of|food.", "Throughout history + have + third form."),
        build("Show two results of a longer school day. One word is extra!", "Not|only|would|children|be|tired,|but|parents|would|complain.", "Not only would + subject + verb.", { extra: ["to"] }),
        build("End an essay about friendship.", "What|matters|is|not|how|many,|but|how|close.", "not X, but Y."),
      ],
      fix: [
        fix("Not only it would be expensive, but it would also be dangerous.", ["Not only would it be expensive, but it would also be dangerous."], /\bnot only it would\b/, "Change the word order after Not only.", "Not only would it…", "word_order"),
        fix("Advances in medicine have made possible to live longer.", ["Advances in medicine have made it possible to live longer."], /\bmade possible to\b/, "One small word is missing.", "make it possible to.", "pronouns"),
        fix("Throughout history, people dream of flying.", ["Throughout history, people have dreamed of flying.", "Throughout history, people have dreamt of flying.", "Throughout history, people have always dreamed of flying."], /\bpeople dream\b/, "It started long ago and is still true.", "Throughout history + have + third form.", "tenses"),
      ],
      talk: [
        talk("Choose a big question for your essay: living forever, life on Mars, a world without work. Write the opening.", "Throughout history, people have… Advances in… have made it possible to…", "Throughout history, people have looked at the stars and wondered. Advances in engineering have made it possible to send robots to Mars.", 18, /\bthroughout history\b|\badvances\b/, "Use both: Throughout history, people have… Advances in … have made it possible to…", [
          rule(/\bmade possible to\b/, "made it possible to", "make it possible to.", "pronouns"),
        ]),
        talk("Show two consequences and what we don't know.", "Not only would…, but… It is unclear to what extent…", "Not only would the journey be dangerous, but the settlers would never come home. It is unclear to what extent they'd be happy.", 18, /\bnot only\b|\bto what extent\b/, "Use both: Not only would…, but… It is unclear to what extent…", [rule(/\bnot only (it|we|they|people|life|cities) would\b/i, "not only would $1", "Not only would + subject.", "word_order")]),
        talk("Write the last line of your essay. Make it memorable.", "Ultimately, what matters is not…, but…", "Ultimately, what matters is not how far we can travel, but what kind of people arrive.", 13, /\bultimately\b|\bwhat matters\b/, "Finish with: Ultimately, what matters is not…, but…"),
      ],
    },
  ),
  lesson(
    "AD-R5-01",
    "Today you'll review topics 9–10, and the whole course, at Sam's book launch.",
    [
      "The story is thought to have been exaggerated. :: people think it was made bigger than the truth",
      "I'd take that with a pinch of salt — where's the evidence? :: don't believe it completely",
      "Having read the first draft, I was hooked. :: draft = an early version; hooked = I couldn't stop",
      "The people about whom Sam writes are very real. :: Sam writes about them",
      "Had I known how much English would change my life, I'd have started earlier. :: = If I had known…",
      "Ultimately, what matters is not how perfect your English is, but whether people understand you. :: not X, but Y",
    ],
    {
      understand: [
        q("What do some reviewers say about one story?", "It's probably bigger than the truth :: “One story is thought to have been exaggerated.”", "It was stolen :: exaggerated = made to sound bigger.", "It's too short :: exaggerated = made to sound bigger."),
        q("What does Dana think of the reviewers' opinion?", "She doubts it :: “I'd take that with a pinch of salt.”", "She agrees completely :: a pinch of salt = doubt.", "She hasn't read the book :: She read the first draft."),
        q("What does Dana regret about her English?", "She didn't start earlier :: “Had I known…, I'd have started earlier.”", "She learned it at all :: It changed her life.", "Her mistakes :: She says perfection isn't what matters."),
      ],
      choose: [
        gap("First you read it, then you couldn't stop.", "___ the first page, I couldn't stop.", "Having read :: having + third form.", "Have read :: We need having.", "Reading of :: Having read, without of."),
        gap("Formal: they write about people.", "The people about ___ they write are ordinary.", "whom :: preposition + whom.", "who :: After a preposition: whom.", "them :: We need a relative word: whom."),
        gap("People think somebody changed the photo.", "The photo is thought to have ___ edited.", "been :: to have been + third form = passive.", "be :: to have been edited.", "being :: to have been edited."),
        gap("= If I had known…", "___ I known, I'd have called.", "Had :: Had I known = If I had known.", "Have :: We need the past perfect.", "If :: If I had known: had is missing."),
      ],
      build: [
        build("Doubt a story in the news.", "I'd|take|that|report|with|a pinch|of|salt.", "with a pinch of salt."),
        build("Regret that you didn't start sooner. One word is extra!", "Had|I|known,|I'd|have|begun|years|ago.", "Had I known, I'd have + third form.", { extra: ["began"] }),
        build("Say what really counts when you speak.", "What|matters|is|not|your|accent,|but|your|message.", "not X, but Y."),
      ],
      fix: [
        fix("The story is thought that it was exaggerated.", ["The story is thought to have been exaggerated.", "It is thought that the story was exaggerated."], /\bstory is thought that\b/, "Two patterns are mixed. Use to have been…", "is thought to have been + third form.", "word_order"),
        fix("The people about who Sam writes are real.", ["The people about whom Sam writes are real.", "The people who Sam writes about are real.", "The people Sam writes about are real."], /\babout who\b/, "Which form comes after a preposition?", "about whom.", "pronouns"),
        fix("Having finish the course, I feel proud.", ["Having finished the course, I feel proud."], /\bhaving finish\b/, "Use the third form.", "having + third form.", "verb_form"),
      ],
      talk: [
        talk("You're on the panel. Introduce a book, film or course that changed you.", "Having read / watched / finished…, I…", "Having finished my first book in English, I walked around the room and told the cat all about it.", 15, /\bhaving \w+/, "Start with: Having read / watched / finished…, I…", [rule(/\bhaving (finish|watch|start|learn|complete|discover)\b/i, "having …", "having + third form: finished, watched, learned…", "verb_form")]),
        talk("Look back at your English journey. What would you have done differently?", "Had I known…, I'd have…", "Had I known that mistakes are normal, I'd have started speaking on the first day.", 13, /\bhad i\b|\bif i had\b/, "Start with: Had I known…, I'd have…", [
          rule(/\bHad I (knew|saw|went|took|did|began|chose)\b/i, "Had I {$1:pp}", "Had I + third form.", "verb_form"),
          rule(/\bif I would have\b/i, "if I had", "No would after if.", "tenses"),
        ]),
        talk("Give one piece of advice to someone who is starting English today.", "Ultimately, what matters is not…, but…", "Speak from the first week. Ultimately, what matters is not how perfect you sound, but whether people understand you.", 15, /\bwhat matters\b|\bultimately\b/, "Finish with: Ultimately, what matters is not…, but…"),
      ],
    },
  ),
];
