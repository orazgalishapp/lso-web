import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 6 «People We Admire» and Review 3. */
export const IN_06 = [
  lesson(
    "IN-06-01",
    "Today you'll learn to describe a person you admire: their strong sides and a small weak one.",
    [
      "She's very determined. :: she wants something and doesn't stop",
      "What I admire most about her is her determination. :: after her, use a noun",
      "He showed real courage when he spoke up. :: courage = being brave; speak up = say it openly",
      "She's hard-working and never gives up. :: give up = stop trying",
      "He's a bit stubborn, but in a good way. :: a weakness that is also a plus",
      "I'd describe my mum as a really generous person. :: generous = happy to give and help",
    ],
    {
      understand: [
        q("What did Dana's mum do at fifty?", "Started learning English :: “She started learning English at fifty!”", "Became a teacher :: She is a teacher, but we don't know since when.", "Started a podcast :: Aliya has a podcast."),
        q("What does Dana admire most about her mum?", "Her patience :: “What do you admire most about her?” — “Her patience.”", "Her money :: Nobody talks about money.", "Her stubbornness :: That's a small weakness."),
        q("How does Dana's mum work with students?", "She believes in them to the end :: “She never gives up on her students.”", "She gets angry quickly :: She's patient.", "She gives them easy tasks :: Dana doesn't say that."),
      ],
      choose: [
        gap("Your friend wants to run a marathon and trains even in the snow.", "He's very ___.", "determined :: determined = doesn't stop until it's done.", "determination :: This is the noun. After he's very we need an adjective.", "generous :: generous = happy to give."),
        gap("You need a noun after her.", "What I admire most about her is her ___.", "patience :: her + noun.", "patient :: This is the adjective: she's patient.", "patiently :: This describes how she does something."),
        gap("A colleague always pays for everyone's coffee.", "She's really ___.", "generous :: generous = happy to give.", "stubborn :: stubborn = never changes her mind.", "brave :: brave = not afraid."),
        gap("Give your opinion of a person.", "I'd describe him ___ a very kind person.", "as :: describe someone as…", "like :: The phrase is describe as.", "for :: The phrase is describe as."),
      ],
      build: [
        build("Say what you like most about your friend.", "What|I|admire|most|about him|is|his|honesty.", "What I admire most about him is + his + noun."),
        build("Name a small weakness kindly. One word is extra!", "She's|a bit|stubborn,|but|in|a good|way.", "in a good way.", { extra: ["on"] }),
        build("Describe a brave moment.", "He|showed|real|courage|when|he|told|the truth.", "showed real courage when…", { also: ["When he told the truth he showed real courage"] }),
      ],
      fix: [
        fix("What I admire most about her is her patient.", ["What I admire most about her is her patience."], /\bher patient\b/, "We need a noun after her.", "patient → patience, determined → determination.", "vocabulary"),
        fix("She is never gives up.", ["She never gives up."], /\bis never gives\b/, "One word is extra.", "never + verb, without is.", "to_be"),
        fix("I would describe my dad like a generous person.", ["I would describe my dad as a generous person.", "I'd describe my dad as a generous person."], /\blike a generous\b/, "Change one small word.", "describe someone as…", "prepositions"),
      ],
      talk: [
        talk("Who do you admire most? What are they like?", "Use two adjectives: determined, patient, generous, brave…", "I admire my older sister. She's very determined and hard-working.", 7, /\b(is|are)\b/, "What are they like? She's / He's very…"),
        talk("What do you admire most about this person? Give an example.", "What I admire most about… is his / her…", "What I admire most about her is her courage. She moved to another country alone at nineteen.", 9, /\badmire\b/, "Try: What I admire most about her is her…", [
          rule(/\b(is|admire) (his|her|their) (patient|determined|generous|brave|honest|kind)\b(?! \w)/, "$1 $2 …", "After his or her, use a noun: patience, determination, generosity, courage, honesty, kindness.", "vocabulary"),
        ]),
        talk("Does this person have a small weakness?", "He's / She's a bit…, but…", "She's a bit stubborn, but in a good way. She never gives up.", 6, /\bbut\b|\bbit\b/, "Be kind: She's a bit…, but in a good way.", [rule(/\bis never (gives|stops|says|listens|comes)\b/, "never $1", "never + verb, without is.", "to_be")]),
      ],
    },
  ),
  lesson(
    "IN-06-02",
    "Today you'll learn to join two sentences with who, which, where and whose.",
    [
      "She's the teacher who changed my life. :: who for people",
      "It's the school where my mum works. :: where for places",
      "He's a doctor whose patients love him. :: whose = his patients, her patients",
      "This is the book I read last summer. :: you can leave out which / that here",
      "Is there anyone who inspires you? :: inspire = make you want to do something good",
      "That's the thing that surprised me most. :: that for things",
    ],
    {
      understand: [
        q("How does Madina know Dr Aiman?", "She looked after Madina when Madina was eight :: “She's the doctor who looked after me when I was eight.”", "She is Madina's aunt :: She was her doctor.", "They studied together :: Madina was a child then."),
        q("Where does Madina work now?", "In the same hospital :: “It's the hospital where I work now, actually!”", "In a school :: Dr Aiman and Madina are both in medicine.", "In a different city :: It's the same place."),
        q("What surprised Aliya?", "Madina kept the book for thirteen years :: “You kept it for thirteen years!”", "The book was expensive :: Nobody talks about the price.", "Dr Aiman has many patients :: That's not what surprised her most."),
      ],
      choose: [
        gap("Talk about a person.", "She's the woman ___ helped me at the airport.", "who :: who for people.", "which :: which is for things.", "whose :: whose shows that something belongs to a person."),
        gap("Talk about a place.", "This is the café ___ we met.", "where :: The place in which we met.", "which :: Then you need “which we met in”.", "who :: who is for people."),
        gap("His songs are famous.", "He's a singer ___ songs everyone knows.", "whose :: whose songs = his songs.", "who's :: who's = who is.", "who his :: whose already means his."),
        gap("In which sentence can we leave out “that”? You finish it.", "This is the film ___ last night.", "I watched :: “(that) I watched”: here that isn't necessary.", "watched :: Who watched it? You need I.", "what I watched :: We don't use what after a noun."),
      ],
      build: [
        build("Remember a kind teacher.", "He's|the teacher|who|believed|in|me.", "the teacher who + verb."),
        build("Show a friend the place of your childhood. One word is extra!", "This|is|the street|where|I|grew up.", "A place: where.", { extra: ["which"] }),
        build("Talk about a writer.", "She's|a writer|whose|books|make|me|laugh.", "whose + noun."),
      ],
      fix: [
        fix("She is the teacher which changed my life.", ["She is the teacher who changed my life.", "She's the teacher who changed my life.", "She is the teacher that changed my life."], /\bwhich\b/, "A teacher is a person.", "who (or that) for people.", "pronouns"),
        fix("He's a doctor who's patients love him.", ["He's a doctor whose patients love him."], /\bwho's\b|\bwho is\b/, "It sounds the same, but the spelling is different.", "who's = who is; whose = his / her.", "pronouns"),
        fix("This is the book that I read it last summer.", ["This is the book that I read last summer.", "This is the book I read last summer.", "This is the book which I read last summer."], /\bread it\b/, "One word is extra.", "that already means the book, so no it.", "pronouns"),
      ],
      talk: [
        talk("Is there anyone who changed your life or helped you a lot?", "He's / She's the person who…", "My first coach is the person who taught me to believe in myself.", 7, /\b(who|that)\b/, "Join the ideas: She's the person who…", [
          rule(/\b(person|teacher|friend|man|woman|doctor|coach|people|boss) which\b/, "$1 who", "who for people.", "pronouns"),
          rule(/\bwho's (patients|students|children|songs|books|stories|advice|friends)\b/, "whose $1", "whose = his / her; who's = who is.", "pronouns"),
        ]),
        talk("Tell me about a place that is important to you.", "It's the place where…", "It's the small lake where my grandfather taught me to swim.", 7, /\bwhere\b/, "It's a place, so: It's the … where…"),
        talk("Tell me about a book, film or song you love.", "It's a film which… / It's the book I…", "It's a film I watched ten times when I was a teenager. It's about a boy who wants to dance.", 9, /\b(who|which|that|whose|i \w+)\b/, "Add a detail: It's a film which / that…", [rule(/\b(film|book|song|thing|story|place) what\b/, "$1 that", "After a noun: that or which, not what.", "pronouns")]),
      ],
    },
  ),
  lesson(
    "IN-06-03",
    "Today you'll learn to add extra information about a person or a place, with commas.",
    [
      "My grandmother, who is 72, has just started a blog. :: extra information goes between commas",
      "Shymkent, where she lives, is very hot in summer. :: a place + where",
      "She learned to swim at 70, which surprised everyone. :: which = this whole fact",
      "Erik, whose company is only a year old, already has twenty clients. :: whose company = his company",
      "My brother, who you met at the wedding, is a pilot. :: you met him",
    ],
    {
      understand: [
        q("Why does Gulnar film early in the morning?", "It's too hot later :: “Shymkent… is very hot in summer, so she films early.”", "Timur is free only in the morning :: He helps her, but the reason is the heat.", "The light is better :: Sam doesn't write that."),
        q("What surprised the family?", "Gulnar learned to swim :: “Last year she learned to swim, which surprised everyone.”", "The blog got 20,000 views :: That's about one video.", "Dana speaks English :: Everybody knows that."),
        q("Who puts the recipes into English?", "Dana :: “Dana, whose English is excellent, translates her recipes.”", "Sam :: He writes about Gulnar.", "Timur :: He helped to start the blog."),
      ],
      choose: [
        gap("Add extra information about your boss.", "My boss, ___ is only 28, runs three cafés.", "who :: who + commas for extra information.", "that :: After a comma we never use that.", "which :: which is for things."),
        gap("Your comment is about the whole fact.", "He forgot my birthday, ___ made me sad.", "which :: which = the fact that he forgot.", "what :: After a comma: which, not what.", "that :: After a comma we never use that."),
        gap("Add information about a city.", "Turkistan, ___ my parents live, is very old.", "where :: My parents live there.", "which :: Then you need “which my parents live in”.", "who :: who is for people."),
        gap("Her English is excellent.", "Aliya, ___ English is excellent, works as a guide.", "whose :: whose English = her English.", "who's :: who's = who is.", "who :: who English doesn't work. We need whose."),
      ],
      build: [
        build("Your grandfather is 80 and still drives.", "My|grandfather,|who|is|80,|still|drives.", "Put the extra information in the middle."),
        build("Your friend passed the exam. Everybody was happy. One word is extra!", "She|passed|the exam,|which|made|us|happy.", "The whole fact: which.", { extra: ["what"] }),
        build("Add information about your city.", "Astana,|where|I|work,|is|very|windy.", "City, where I work, is…", { keep: true }),
      ],
      fix: [
        fix("My grandmother, that is 72, has a blog.", ["My grandmother, who is 72, has a blog."], /\bthat is\b/, "After a comma we don't use this word.", "Extra information: who or which, never that.", "pronouns"),
        fix("She learned to swim at 70, what surprised everyone.", ["She learned to swim at 70, which surprised everyone."], /\bwhat surprised\b/, "Change one word after the comma.", "The whole fact: , which…", "pronouns"),
        fix("Shymkent, which she lives, is hot in summer.", ["Shymkent, where she lives, is hot in summer.", "Shymkent, which she lives in, is hot in summer."], /\bwhich she lives is\b/, "She lives there. Which word shows a place?", "a place: where.", "pronouns"),
      ],
      talk: [
        talk("Introduce a person from your family with extra information in the middle.", "My …, who is…, …", "My uncle, who is 60, runs five kilometres every morning.", 7, /\b(who|whose)\b/, "Put it in the middle: My aunt, who is…, …", [rule(/, that (is|was|has|lives|works)\b/, ", who $1", "After a comma: who or which, never that.", "pronouns")]),
        talk("Tell me about a city or village that you know well.", "…, where…, is…", "Taraz, where I grew up, is one of the oldest cities in the country.", 8, /\bwhere\b|\bwhich\b/, "Add the detail: Taraz, where I…, is…"),
        talk("What surprised you or made you happy recently?", "…, which surprised me / made me happy.", "My son cooked dinner for us on Sunday, which made me really happy.", 8, /\bwhich\b/, "Comment on the fact: …, which made me…", [rule(/, what (surprised|made|was|is)\b/, ", which $1", "The whole fact: , which…", "pronouns")]),
      ],
    },
  ),
  lesson(
    "IN-06-04",
    "Today you'll learn six phrasal verbs to talk about people: take after, stand up for, set up and more.",
    [
      "Dana takes after her mother. :: is similar to an older relative",
      "My friend stood up for me. :: defended me",
      "Aliya came up with the idea. :: thought of the idea",
      "Erik set up his own company last year. :: started a company",
      "I can't put up with people who are always late. :: can't accept",
      "She carried on working even when things got hard. :: continued",
    ],
    {
      understand: [
        q("Who is Erik similar to?", "His grandfather :: “Who do you take after?” — “My grandfather.”", "His father :: He talks about his grandfather.", "Dana :: Dana helped him."),
        q("What happened with the bank?", "It said no to Erik :: “The bank turned me down” = said no.", "It gave him money :: turn down = say no.", "It opened a new office :: This isn't in the story."),
        q("What annoys Erik about Dana?", "She sings on the bus :: “The only thing I can't put up with is her singing on the bus.”", "She has bad ideas :: She thought of the company's name.", "She is always late :: He doesn't say that."),
      ],
      choose: [
        gap("You and your dad are both calm and love maths.", "I ___ my dad.", "take after :: take after = be similar to an older relative.", "look after :: look after = take care of.", "take up :: take up = start a hobby."),
        gap("Your friend had a great idea for a party.", "She came ___ a great idea.", "up with :: come up with an idea.", "up :: with is missing.", "with :: up is missing."),
        gap("The music upstairs is loud every night. Enough!", "I can't put ___ this noise.", "up with :: put up with = accept something annoying.", "on with :: The phrase is put up with.", "off :: put off = do it later."),
        gap("It started to rain, but they didn't stop the match.", "They carried ___ playing.", "on :: carry on + -ing = continue.", "out :: carry out = do a plan.", "up :: The phrase is carry on."),
      ],
      build: [
        build("Say thank you to a friend who defended you.", "Thank you|for|standing up|for|me|yesterday.", "stand up for someone.", {}),
        build("Talk about your cousin's business.", "My cousin|set up|her|own|bakery|in 2024.", "set up + a business.", { also: ["In 2024 my cousin set up her own bakery"] }),
        build("She was tired but didn't stop. One word is extra!", "She|was|tired,|but|she|carried on|studying.", "carry on + -ing.", { extra: ["to study"] }),
      ],
      fix: [
        fix("Aliya came up the idea for the podcast.", ["Aliya came up with the idea for the podcast."], /\bcame up the\b/, "One word is missing.", "come up with an idea.", "prepositions"),
        fix("I can't put up people who shout.", ["I can't put up with people who shout."], /\bput up people\b/, "One word is missing.", "put up with someone.", "prepositions"),
        fix("She carried on to work after lunch.", ["She carried on working after lunch."], /\bon to work\b/, "Change the form after carried on.", "carry on + -ing.", "verb_form"),
      ],
      talk: [
        talk("Who do you take after in your family?", "In character, not only in your face.", "I take after my grandmother. We're both stubborn and love cooking.", 7, /\btakes? after\b/, "Use the phrase: I take after my…"),
        talk("Has anyone ever stood up for you, or have you stood up for someone?", "What happened?", "Yes, my sister stood up for me at school when some boys laughed at my glasses.", 8, /\b(stood|stand|standing) up for\b/, "Use the phrase: … stood up for me when…"),
        talk("What can't you put up with?", "Noise, lies, people who are late…", "I can't put up with people who talk loudly on the phone in the bus.", 7, /\bput up with\b/, "Use the phrase: I can't put up with…", [rule(/\bput up (people|noise|this|that|the|him|her|them)\b(?! (tent|tents|picture|pictures|poster|posters|shelf|shelves|sign|signs|wall|price|prices|money|flag|fence))/, "put up with $1", "put up with someone or something.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "IN-06-05",
    "Today you'll learn to choose a person for a prize: give your reasons and respect other opinions.",
    [
      "For me, it has to be my first teacher. :: my strong choice",
      "What makes her special is that she never gives up. :: the main reason",
      "I take your point, but I'd still choose the doctor. :: I understand, but I don't change my mind",
      "That's a fair point. :: you're partly right",
      "It's not just about being famous — it's about helping others. :: what is really important",
      "We'll have to agree to disagree. :: we have different opinions, and that's OK",
    ],
    {
      understand: [
        q("Why does Sam choose Aigerim?", "She remembers everyone's birthday :: She's kind to everybody.", "She fixed the server :: That was Nurlan.", "She works at night :: Nurlan stayed all night."),
        q("What is most important for Sam?", "Being kind :: “It's not just about work — it's about being kind.”", "Working long hours :: That's closer to Timur's idea.", "Being famous :: Nobody says that."),
        q("Who gets the prize?", "Aigerim and Nurlan :: “We give it to both of them!”", "Only Nurlan :: They choose both.", "Nobody :: Sam finds a solution."),
      ],
      choose: [
        gap("Your friend has a good argument, but you still disagree.", "I ___ your point, but I'd choose Asan.", "take :: I take your point = I understand it.", "agree :: Then you need “agree with”, and you don't agree.", "give :: The phrase is take your point."),
        gap("Explain what is special about a person.", "What makes him special is ___ he always listens.", "that :: What makes him special is that + sentence.", "what :: The second word is that.", "because :: is that, not is because."),
        gap("You can't agree, but you want to stay friends.", "We'll have to agree to ___.", "disagree :: = We have different opinions, and that's OK.", "agree :: Then there's no problem!", "not agree :: The fixed phrase is agree to disagree."),
        gap("Say what is really important.", "It's not just about winning — it's about ___ part.", "taking :: about + -ing.", "take :: After about, use -ing.", "to take :: After about, use -ing."),
      ],
      build: [
        build("Give your strong choice for the prize.", "For|me,|it|has to|be|the nurse.", "For me, it has to be…"),
        build("Explain why your coach is special.", "What|makes|him|special|is|that|he|never|shouts.", "What makes him special is that…"),
        build("Partly agree, then give your opinion. One word is extra!", "That's|a|fair|point,|but|I'd|still|choose|Dana.", "I'd + base form.", { extra: ["to"] }),
      ],
      fix: [
        fix("I take your opinion, but I don't agree.", ["I take your point, but I don't agree.", "I see your point, but I don't agree.", "I respect your opinion, but I don't agree."], /\btake your opinion\b/, "Change one word: I take your p…", "I take your point / I see your point.", "vocabulary"),
        fix("It's not just about be famous.", ["It's not just about being famous."], /\babout be\b/, "After about, change the verb.", "about + -ing: about being.", "verb_form"),
        fix("What makes she special is her kindness.", ["What makes her special is her kindness."], /\bmakes she\b/, "Which form comes after makes?", "make + her / him / them.", "pronouns"),
      ],
      talk: [
        talk("Your company or class is choosing an “Everyday Hero”. Who do you choose, and why?", "For me, it has to be… What makes … special is that…", "For me, it has to be our bus driver. What makes him special is that he always smiles.", 10, /\bhas to be\b|\bspecial\b|\bchoose\b/, "Use: For me, it has to be… What makes them special is that…", [
          rule(/\bwhat makes (?:she) special\b/, "what makes her special", "make + her.", "pronouns"),
          rule(/\bwhat makes (?:he) special\b/, "what makes him special", "make + him.", "pronouns"),
        ]),
        talk("I'd give the prize to a famous singer: millions of people love her! Do you agree?", "Show respect, then give your view.", "I take your point, but it's not just about being famous. It's about helping real people.", 9, /\bpoint\b|\bagree\b|\babout\b/, "Be polite: I take your point, but…", [rule(/\bI(?:'m| am) (?:not )?agree\b/, "I agree / I don't agree", "agree is a verb: I agree, I don't agree.", "to_be")]),
        talk("We still have different opinions. How do we finish?", "Suggest a solution, or end in a friendly way.", "That's a fair point. Let's give the prize to both of them, or we'll have to agree to disagree!", 7, /\bagree\b|\bboth\b|\bfair\b|\blet's\b/, "End in a friendly way: That's a fair point. We'll have to agree to disagree!"),
      ],
    },
  ),
  lesson(
    "IN-06-06",
    "Today you'll write an essay with two sides and a clear conclusion.",
    [
      "Some people argue that famous people should set a good example. :: argue = say with reasons; set an example = show how to behave",
      "On the one hand, young people copy them. :: the first side",
      "On the other hand, they are only human. :: the second side",
      "A person who inspires me is my aunt, whose patience is amazing. :: a personal example",
      "In conclusion, I believe real role models are often people we know. :: your final opinion",
    ],
    {
      understand: [
        q("Why do some people want stars to behave well?", "Young people copy them :: “Young people copy them, and they have millions of followers.”", "They are paid a lot :: Aliya doesn't write about money.", "They are teachers :: The teacher is her aunt."),
        q("What is on the other side?", "Stars are normal people who just do their job :: “They are only human, and their job is to act, sing or play.”", "Stars don't have followers :: They have millions.", "Children don't like stars :: They copy them."),
        q("What does Aliya believe?", "Real role models are often near us :: “…often people we know.”", "Every star is a role model :: Her conclusion is different.", "We don't need role models :: Her aunt is one for her."),
      ],
      choose: [
        gap("Start with other people's opinion.", "Some people ___ that children need a phone.", "argue :: argue that = say with reasons.", "are arguing with :: This means they're having a fight.", "discuss :: We don't say “discuss that”."),
        gap("Introduce the first side.", "On the ___ hand, phones help parents.", "one :: On the one hand… On the other hand…", "first :: The fixed phrase is on the one hand.", "other :: This is for the second side."),
        gap("Introduce your final opinion.", "___, I believe phones are useful from the age of ten.", "In conclusion :: For the last part of an essay.", "In the end of :: The phrase isn't correct.", "Firstly :: This is for the first reason."),
        gap("Give a personal example. His stories are funny.", "My uncle, ___ stories are always funny, inspires me.", "whose :: whose stories = his stories.", "who :: who is followed by a verb.", "which :: which is for things."),
      ],
      build: [
        build("Start your essay about stars.", "Some people|argue|that|actors|earn|too much.", "Some people argue that…"),
        build("Give a personal example. One word is extra!", "A person|who|inspires|me|is|my|first boss.", "A person who + verb.", { extra: ["which"] }),
        build("Write the conclusion.", "In conclusion,|I|believe|everyone|can|be|a role model.", "In conclusion, I believe…"),
      ],
      fix: [
        fix("From one hand, young people copy stars.", ["On the one hand, young people copy stars.", "On one hand, young people copy stars."], /\bfrom one hand\b/, "Change the first words.", "On the one hand… On the other hand…", "prepositions"),
        fix("Famous people should to set a good example.", ["Famous people should set a good example."], /\bshould to\b/, "One word is extra.", "should + verb, without to.", "verb_form"),
        fix("The young people often copies stars.", ["Young people often copy stars."], /\bcopies\b/, "Look at the verb and the first word.", "young people = they: they copy. In general, no the.", "third_person_s"),
      ],
      talk: [
        talk("Essay: “Should famous people be role models?” Write the first part.", "Some people argue that… On the one hand, …", "Some people argue that stars should set a good example. On the one hand, children copy everything they do.", 13, /\bargue\b|\bone hand\b/, "Start like this: Some people argue that… On the one hand, …", [rule(/\bfrom (?:the )?one hand\b/i, "on the one hand", "On the one hand…", "prepositions"), rule(/\bshould to\b/, "should", "should + verb, without to.", "verb_form")]),
        talk("Now the other side.", "On the other hand, …", "On the other hand, they're only human, and everyone makes mistakes.", 8, /\bother hand\b/, "Use: On the other hand, …", [rule(/\bfrom (?:the |an)?other (?:hand|side)\b/i, "on the other hand", "On the other hand…", "prepositions")]),
        talk("Give a personal example and your conclusion.", "A person who inspires me is… In conclusion, …", "A person who inspires me is my mum, whose patience is amazing. In conclusion, I believe we should look for role models at home.", 14, /\bconclusion\b/, "Finish with: In conclusion, I believe…"),
      ],
    },
  ),
  lesson(
    "IN-R3-01",
    "Today you'll review topics 5–6: find out what happened to a lost file and talk about a person who inspires you.",
    [
      "Neither of the laptops has the file. :: not the first and not the second",
      "Someone must have deleted it by accident. :: I'm almost sure; by accident = not on purpose",
      "We should have saved a copy. :: we didn't, and it was a mistake",
      "The person who inspires me most is my grandmother. :: who for people",
      "Gulnar, who is 72, has just started a cooking blog. :: extra information with commas",
      "What I admire most about her is her determination. :: her + noun",
    ],
    {
      understand: [
        q("What is the disaster?", "Yesterday's episode has disappeared :: “Yesterday's episode has gone.”", "Both laptops are broken :: They just don't have the file.", "Nobody came to the podcast :: Dana and Madina are there."),
        q("How does Madina know it wasn't her?", "She wasn't there :: “It can't have been me — I wasn't there!”", "She has a copy :: Nobody has a copy.", "She saw who did it :: She only guesses."),
        q("What does Dana think about herself and her grandmother?", "They're similar :: “I think I take after her!”", "They're very different :: take after = be similar.", "They don't know each other well :: She admires her."),
      ],
      choose: [
        gap("Two phones, and the photo isn't on them.", "___ of the phones has the photo.", "Neither :: Two things, both no.", "None :: none is for three or more.", "Both :: Then the verb is have, and the meaning is the opposite."),
        gap("The window is broken and there's a ball on the floor.", "Some children ___ the window.", "must have broken :: You're almost sure about the past.", "should have broken :: This means it was a good idea!", "must break :: This isn't about the past."),
        gap("Now the photos are lost. A copy was a good idea.", "I ___ a copy.", "should have made :: I didn't do it, and it was a mistake.", "must have made :: This means I probably made one.", "needn't have made :: This means it wasn't necessary."),
        gap("Add extra information about your friend.", "Asel, ___ is a pilot, has been to forty countries.", "who :: Extra information about a person.", "that :: After a comma we never use that.", "whose :: whose needs a noun after it."),
      ],
      build: [
        build("Your bag isn't at home. You're almost sure about the taxi.", "I|must|have|left|my bag|in|the taxi.", "must have + third form."),
        build("Say who inspires you. One word is extra!", "The person|who|inspires|me|most|is|my coach.", "A person: who.", { extra: ["which"] }),
        build("Say what you like most about your friend.", "What|I|admire|most|about her|is|her|kindness.", "her + noun."),
      ],
      fix: [
        fix("Someone must deleted the file.", ["Someone must have deleted the file."], /\bmust deleted\b/, "One word is missing.", "must have + third form.", "verb_form"),
        fix("We should saved a copy.", ["We should have saved a copy."], /\bshould saved\b/, "One word is missing.", "should have + third form.", "verb_form"),
        fix("Neither of them doesn't have the file.", ["Neither of them has the file.", "Neither of them have the file."], /\bdoes not\b/, "There are two negatives.", "neither is already negative.", "negation"),
      ],
      talk: [
        talk("The podcast file has disappeared! What do you think happened?", "Someone must have… It can't have been…", "Someone must have deleted it by accident. It can't have been Madina, because she wasn't there.", 9, /\b(must|might|could|can not) have\b/, "Guess about the past: Someone must have…"),
        talk("What should the team have done, and what should they do now?", "They should have… If I were them, …", "They should have saved a copy. If I were them, I'd record the episode again.", 9, /\bshould have\b/, "First the mistake: They should have…"),
        talk("Now you're the guest: who inspires you most, and what do you admire about them?", "Use who, and his / her + noun.", "The person who inspires me most is my grandfather. What I admire most about him is his patience.", 12, /\bwho\b|\badmire\b/, "Try: The person who inspires me most is… What I admire most about him / her is…"),
      ],
    },
  ),
];
