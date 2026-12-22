import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 9 «Rumours and Evidence». */
export const AD_09 = [
  lesson(
    "AD-09-01",
    "Today you'll learn to pass on news and rumours, and to ask for secrecy.",
    [
      "Word has it that Erik is opening a new office. :: people are saying it; I'm not sure",
      "I heard it on the grapevine. :: people told each other, and then me",
      "She told me in confidence, so I can't say more. :: as a secret",
      "Keep it under your hat, OK? :: don't tell anyone",
      "Please don't spread it around. :: don't tell lots of people",
      "It's just idle gossip — nobody knows for sure. :: idle = with no real purpose or facts",
    ],
    {
      understand: [
        q("What is the rumour about Sam's book?", "It's becoming a film :: “Sam's book is being made into a film!”", "It's being banned :: They talk about a film.", "It's being translated :: They talk about a film."),
        q("How does Aliya know?", "Erik's friend told her as a secret :: “Erik's friend told me in confidence.”", "She read it in a newspaper :: She heard it on the grapevine.", "Sam told her :: It was Erik's friend."),
        q("Did Aliya keep the secret?", "No, she has just told Dana :: She was told in confidence — and she told Dana!", "Yes, nobody knows :: Dana knows now.", "There was no secret :: in confidence = as a secret."),
      ],
      choose: [
        gap("People are saying it.", "Word ___ it that the café is closing.", "has :: The fixed phrase: Word has it that…", "says :: The fixed phrase: Word has it that…", "is :: The fixed phrase: Word has it that…"),
        gap("You heard it from people who heard it from people.", "I heard it ___ the grapevine.", "on :: on the grapevine (also: through the grapevine).", "in :: The phrase is on the grapevine.", "from :: The phrase is on the grapevine."),
        gap("It's a secret.", "He told me ___ confidence.", "in :: in confidence = as a secret.", "with :: with confidence = feeling sure of yourself.", "by :: The phrase is in confidence."),
        gap("Ask a friend not to tell anyone.", "Keep it under your ___.", "hat :: = keep it secret.", "bed :: Shoes live there.", "tongue :: hold your tongue, but keep it under your hat."),
      ],
      build: [
        build("Pass on a rumour about your boss.", "Word|has|it|that|she|is|moving|to Atyrau.", "Word has it that…"),
        build("Ask for silence. One word is extra!", "Please|don't|spread|it|around|the|office.", "spread it around.", { extra: ["them"] }),
        build("Explain why you can't say more.", "I|was|told|in|confidence,|so|don't|ask|me.", "in confidence = as a secret."),
      ],
      fix: [
        fix("The word has it that they're getting married.", ["Word has it that they're getting married."], /^the word\b/, "One word is extra at the start.", "Word has it that…, without the.", "articles"),
        fix("She told me by secret, so I can't say more.", ["She told me in confidence, so I can't say more.", "She told me in secret, so I can't say more."], /\bby secret\b/, "Which phrase means “as a secret”?", "in confidence.", "vocabulary"),
        fix("Please don't spread around it.", ["Please don't spread it around."], /\baround it\b/, "Where does the pronoun go?", "spread it around.", "word_order"),
      ],
      talk: [
        talk("Invent a harmless rumour about a fictional colleague or a celebrity cat. Pass it on!", "Word has it that…", "Word has it that the office cat has been promoted and now has her own parking space.", 13, /\bword has it\b|\bgrapevine\b/, "Start with: Word has it that…", [
          rule(/\bthe word has it\b/i, "word has it", "Word has it that…, without the.", "articles"),
        ]),
        talk("Your friend tells you some news and asks: “Who told you?” But it was a secret.", "… told me in confidence, so…", "Somebody told me in confidence, so I can't say more. Keep it under your hat, please.", 12, /\bin confidence\b|\bunder your hat\b/, "Use both: … told me in confidence, so… Keep it under your hat."),
        talk("Has a rumour at work or school ever turned out to be nonsense? What happened?", "It was just idle gossip…", "Everyone said our school was closing. It was just idle gossip: they were only painting the front door.", 14, /\bgossip\b|\brumou?rs?\b|\bgrapevine\b/, "Use the phrase: It turned out to be idle gossip…"),
      ],
    },
  ),
  lesson(
    "AD-09-02",
    "Today you'll learn to report unproven news like a careful journalist: is thought to have, is said to be.",
    [
      "The owner is thought to have left the country. :: people think he left (before now)",
      "She is said to be writing a book. :: people say she's writing it now",
      "There are believed to be over a hundred guests. :: people think there are",
      "It was claimed that the photo was fake. :: somebody said so, without proof",
      "The story appears to have been made up. :: it seems that somebody invented it",
      "He is rumoured to be moving to Astana. :: there's a rumour about it",
    ],
    {
      understand: [
        q("Is the news about the owner certain?", "No, people only think so :: “The owner is thought to have left the country.”", "Yes, the police said so :: is thought = not proven.", "No, he's in the café :: Nobody says that."),
        q("When is the singer planning her comeback?", "Now :: “She is said to be planning a comeback.” to be + -ing = now.", "She planned it last year :: That would be to have planned.", "She isn't planning anything :: People say she is."),
        q("What do they think about the story?", "Somebody probably invented it :: “The story appears to have been made up.”", "It's completely true :: made up = invented.", "Nobody has heard it :: There are two versions!"),
      ],
      choose: [
        gap("People think he sold the house last year.", "He is thought ___ the house.", "to have sold :: Before now: to have + third form.", "to sell :: This isn't about last year.", "that he sold :: It is thought that he sold…"),
        gap("People say she's learning Japanese now.", "She is said ___ Japanese.", "to be learning :: Now: to be + -ing.", "to have learned :: = she has already finished.", "that she learns :: It is said that she…"),
        gap("About twenty, people think.", "There are believed ___ twenty left.", "to be :: There are believed to be…", "being :: believed + to…", "be :: The word to is missing."),
        gap("Somebody invented the story.", "The story appears to have ___ made up.", "been :: to have been + third form = passive.", "being :: to have been made up.", "be :: to have been made up."),
      ],
      build: [
        build("Report carefully on a missing painting.", "The painting|is|believed|to|have|been|stolen.", "to have been + third form."),
        build("Report a rumour about an actor. One word is extra!", "He|is|rumoured|to|be|leaving|the show.", "is rumoured to be + -ing.", { extra: ["that"] }),
        build("Report what somebody said without proof.", "It|was|claimed|that|the video|was|edited.", "It was claimed that…"),
      ],
      fix: [
        fix("He is thought that he left the country.", ["He is thought to have left the country.", "It is thought that he left the country."], /\bhe is thought that\b/, "Two patterns are mixed. After he is thought use to have…", "is thought to have + third form.", "word_order"),
        fix("She is said to writing a new book.", ["She is said to be writing a new book."], /\bto writing\b/, "One small word is missing.", "to be + -ing.", "verb_form"),
        fix("The letter appears to have been wrote in 1920.", ["The letter appears to have been written in 1920."], /\bwrote\b/, "Use the third form.", "write – wrote – written.", "verb_form"),
      ],
      talk: [
        talk("You're a careful journalist. A famous dog has disappeared from a circus. Report what people think happened.", "… is thought to have…", "The dog is thought to have left through an open window. It is believed to be hiding near a sausage factory.", 16, /\b(thought|believed|said|reported|rumou?red|claimed) (to|that)\b/, "Be careful: … is thought to have… It is believed that…", [
          rule(/\b(he|she) is (thought|believed|said) that \1\b/i, "it is $2 that $1", "It is thought that he… / He is thought to have…", "word_order"),
        ]),
        talk("What is an old building, lake or person near you said to be, or to have done?", "… is said to…", "The lake is said to have a whole village at the bottom, and there are believed to be old bells.", 13, /\b(said|believed|thought|rumou?red) to\b/, "Use the pattern: … is said to… / to have…"),
        talk("Which piece of news turned out to be made up? How do you know?", "It was claimed that… The story appears to have been made up.", "It was claimed that spaghetti grows on trees. The story appears to have been made up for the first of April.", 16, /\bclaimed\b|\bappears? to\b|\bmade up\b/, "Use both: It was claimed that… The story appears to have been made up."),
      ],
    },
  ),
  lesson(
    "AD-09-03",
    "Today you'll learn to think critically: ask for evidence, spot generalisations and separate coincidence from proof.",
    [
      "Where's the evidence for that? :: evidence = facts that show it's true (no plural)",
      "That's a sweeping generalisation. :: a statement about everyone, based on a few cases",
      "The claim doesn't stand up to scrutiny. :: looks wrong when you check it carefully",
      "That's a coincidence, not proof. :: two things happened together by chance",
      "Who benefits if people believe this? :: who gets something good from it?",
      "I'd take that with a pinch of salt. :: don't believe it completely",
    ],
    {
      understand: [
        q("What does Uncle's message claim?", "A lake glows at every full moon :: “A lake near Almaty glows every full moon!”", "A lake has dried up :: It glows.", "The moon has disappeared :: It's about the lake."),
        q("Why doesn't Dana trust the video?", "The shadows look wrong :: “The video doesn't stand up to scrutiny — look at the shadows.”", "It's too short :: She looks at the shadows.", "Uncle isn't in it :: She looks at the shadows."),
        q("What does Dana say about Erlan's experience at the lake?", "It happened by chance and proves nothing :: “That's a coincidence, not proof.”", "It's the best evidence :: She says it isn't proof.", "He was asleep :: She doesn't say that."),
      ],
      choose: [
        gap("“All drivers are rude!”", "That's a ___ generalisation.", "sweeping :: = too general, about everyone.", "cleaning :: We do sweep floors, but the phrase is sweeping generalisation.", "wiping :: The collocation is sweeping generalisation."),
        gap("Don't believe it completely.", "Take it with a pinch of ___.", "salt :: take with a pinch of salt = doubt it a little.", "sugar :: The idiom needs salt.", "pepper :: The idiom needs salt."),
        gap("You check it carefully, and it falls apart.", "The theory doesn't stand up to ___.", "scrutiny :: = very careful examination.", "security :: = protection.", "scruffy :: = untidy."),
        gap("Ask for facts.", "Where ___ the evidence?", "is :: evidence has no plural: is.", "are :: evidence has no plural.", "does :: The verb is be."),
      ],
      build: [
        build("Ask a good critical question about an advert.", "Who|benefits|if|we|believe|this|advert?", "Who + verb with -s, no does.", { also: ["If we believe this advert who benefits"] }),
        build("Doubt a story about a miracle diet. One word is extra!", "I'd|take|it|with|a pinch|of|salt.", "take it with a pinch of salt.", { extra: ["the"] }),
        build("Reject a claim after checking it.", "His|claim|simply|doesn't|stand|up|to|scrutiny.", "stand up to scrutiny."),
      ],
      fix: [
        fix("Where are the evidences for that?", ["Where's the evidence for that?", "Where is the evidence for that?"], /\bevidences\b/, "This noun has no plural.", "evidence is uncountable.", "articles"),
        fix("Who does benefit from this story?", ["Who benefits from this story?"], /\bdoes benefit\b/, "Who is the subject here.", "Who benefits…?, without does.", "questions"),
        fix("I'd take it with a salt.", ["I'd take it with a pinch of salt.", "I'd take that with a pinch of salt.", "I'd take it with a grain of salt."], /\bwith a salt\b/, "How much salt?", "with a pinch of salt.", "vocabulary"),
      ],
      talk: [
        talk("A relative sends you: “Doctors hide this: onions in your socks cure everything!” Answer kindly.", "Where's the evidence…? I'd take that with a pinch of salt.", "Thanks, Auntie! But where's the evidence for that? I'd take it with a pinch of salt and keep the onions for soup.", 16, /\bevidence\b|\bpinch of salt\b|\bproof\b/, "Use both: Where's the evidence for that? I'd take it with a pinch of salt.", [
          rule(/\bevidences\b/, "evidence", "evidence has no plural.", "articles"),
        ]),
        talk("Give an example of a sweeping generalisation you often hear. Why is it wrong?", "… That's a sweeping generalisation, because…", "People say that all cats are cold. That's a sweeping generalisation, because mine follows me to the bathroom.", 14, /\bgenerali[sz]ation\b/, "Use the phrase: That's a sweeping generalisation, because…"),
        talk("When did you take a coincidence for a sign? What do you think now?", "It was a coincidence, not proof…", "I wore my blue socks and passed two exams. It was a coincidence, not proof, but I still have the socks.", 15, /\bcoincidence\b|\bproof\b|\bprove/, "Use the phrase: It was a coincidence, not proof."),
      ],
    },
  ),
  lesson(
    "AD-09-04",
    "Today you'll learn to join events elegantly: Not knowing…, Having heard…, Asked about it…",
    [
      "Not knowing what to say, I just laughed. :: = Because I didn't know what to say",
      "Having heard the rumour, she called me at once. :: = After she had heard it",
      "Asked about the photo, he refused to comment. :: = When he was asked about it",
      "Having been told in confidence, I kept quiet. :: = Because somebody had told me in confidence",
      "Seen from a distance, it looked real. :: = When you saw it from far away",
      "Feeling guilty, he apologised. :: = Because he felt guilty; both parts have the same subject",
    ],
    {
      understand: [
        q("How did the rumour about Ellie start?", "Tom used the wrong word :: “Not knowing the word for ‘holidays’, I told Ellie's colleague she was leaving!”", "Ellie said she was leaving :: She was only going on holiday.", "The director invented it :: He heard it."),
        q("When did the director call Ellie?", "After he heard the rumour :: “Having heard the rumour, the director called Ellie at once.”", "Before the rumour :: Having heard = after hearing.", "He never called :: He called at once."),
        q("Why did Tom buy cakes?", "He felt guilty :: “Feeling guilty, I bought cakes for the whole staff room.”", "It was his birthday :: He felt guilty.", "Ellie asked him :: She just laughed."),
      ],
      choose: [
        gap("= Because I didn't have a map…", "___ a map, I got lost.", "Not having :: not + -ing.", "Don't having :: Before -ing use not.", "No having :: Before -ing use not."),
        gap("= After she had read the letter…", "___ the letter, she smiled.", "Having read :: having + third form = the first action is finished.", "Have read :: We need having.", "Being read :: This is passive: somebody reads her!"),
        gap("= When he was asked about the money…", "___ about the money, he went red.", "Asked :: Passive: he was asked.", "Asking :: = he asked somebody.", "Having asked :: = after he asked somebody."),
        gap("Who was walking home?", "Walking home, ___.", "I saw a fox :: The same subject: I was walking, I saw.", "a fox was seen :: Then the fox was walking home!", "my phone rang :: Then the phone was walking home!"),
      ],
      build: [
        build("You were tired, so you went to bed early.", "Feeling|tired,|I|went|to bed|before|nine.", "Feeling + adjective, I…"),
        build("First they ate, then they danced. One word is extra!", "Having|eaten|everything,|they|began|to|dance.", "having + third form.", { extra: ["ate"] }),
        build("From the plane the lake was like a mirror.", "Seen|from|above,|the lake|looked|like|a mirror.", "Seen = when it was seen."),
      ],
      fix: [
        fix("Don't knowing what to say, I smiled.", ["Not knowing what to say, I smiled."], /\bdo not knowing\b/, "Change the first word.", "not + -ing.", "negation"),
        fix("Having saw the photo, she called me.", ["Having seen the photo, she called me."], /\bhaving saw\b/, "Use the third form.", "having + third form.", "verb_form"),
        fix("Walking to work, the rain started.", ["Walking to work, I got caught in the rain.", "While I was walking to work, the rain started.", "As I was walking to work, the rain started.", "When I was walking to work, the rain started."], /^walking to work the rain\b/, "The rain wasn't walking to work! Start with While I was…", "Both parts need the same subject.", "word_order"),
      ],
      talk: [
        talk("Tell about an awkward moment when you didn't know something.", "Not knowing…, I…", "Not knowing the host's name, I called him “my friend” all evening. He called me “my friend” too.", 14, /\bnot (knowing|having|understanding|realising|wanting|being|speaking|seeing|remembering|noticing)\b/, "Start with: Not knowing…, I…", [
          rule(/\bdon't (knowing|having|understanding|wanting|speaking|remembering|seeing)\b/i, "not $1", "not + -ing.", "negation"),
        ]),
        talk("Two things happened one after the other. Join them.", "Having…, I…", "Having cleaned the whole flat, I sat down with a cup of tea. Then the children came home.", 14, /\bhaving \w+/, "Start with: Having + third form, I…", [rule(/\bhaving (saw|did|went|took|ate|wrote|broke|forgot|chose|spoke)\b/i, "having {$1:pp}", "having + third form.", "verb_form")]),
        talk("What looks scary, beautiful or tiny from far away, but not from close up?", "Seen from…, … looks…", "Seen from a distance, our neighbour's dog looks like a wolf. Close up, he's a big pillow.", 13, /\bseen from\b|\bviewed from\b/, "Start with: Seen from a distance, … looks…"),
      ],
    },
  ),
  lesson(
    "AD-09-05",
    "Today you'll learn to discuss a mystery: careful conclusions and natural vague language.",
    [
      "It would appear that someone has edited the photo. :: a very careful conclusion",
      "All the evidence points to a simple mistake. :: the facts show that it was probably that",
      "I'm inclined to think it was a joke. :: I think so, but I'm not completely sure",
      "There must be some explanation for the strange light. :: I'm sure one exists",
      "It was sort of blurry, or something. :: vague, informal; blurry = not clear",
      "There were twenty or so people outside. :: about twenty",
    ],
    {
      understand: [
        q("What did readers see in the sky?", "An orange light :: “A strange orange light over the street!”", "A plane :: It was a light nobody could explain.", "Fireworks :: It was one orange light."),
        q("What was found the next morning?", "A balloon on a lamp post :: “A balloon on a lamp post!”", "A small spaceship :: Sorry, no aliens today.", "A broken camera :: There was a balloon."),
        q("How sure is Sam about the lantern balloon?", "Quite sure, but careful :: “I'm inclined to think it was a lantern balloon.”", "Not sure at all :: All the evidence points to it.", "Sam thinks it was a UFO :: Sam gives a simple explanation."),
      ],
      choose: [
        gap("About thirty.", "There were thirty ___ so people.", "or :: number + or so = about.", "and :: The phrase is or so.", "but :: The phrase is or so."),
        gap("All facts show the same thing.", "All the evidence points ___ the cat.", "to :: point to = show that it's probably that.", "on :: The preposition is to.", "for :: The preposition is to."),
        gap("You think so, carefully.", "I'm ___ to believe her.", "inclined :: be inclined to = probably do.", "included :: = is one of the group.", "declined :: = said no."),
        gap("You're sure an explanation exists.", "There ___ be some explanation!", "must :: = I'm sure there is one.", "can :: Here we're sure: must.", "has :: has to be, but there must be."),
      ],
      build: [
        build("Conclude carefully about missing cake.", "It|would|appear|that|the dog|has|eaten|it.", "It would appear that…"),
        build("Describe a strange sound vaguely. One word is extra!", "It|was|sort|of|humming,|or|something.", "sort of …, or something.", { extra: ["kind"] }),
        build("Name the most probable cause.", "All|the evidence|points|to|a broken|window.", "points, with -s: evidence is singular."),
      ],
      fix: [
        fix("All the evidence point to a mistake.", ["All the evidence points to a mistake."], /\bevidence point\b/, "evidence is singular.", "the evidence points.", "third_person_s"),
        fix("I'm inclined thinking it was a joke.", ["I'm inclined to think it was a joke.", "I'm inclined to think that it was a joke."], /\binclined thinking\b/, "Change the form after inclined.", "be inclined to do.", "verb_form"),
        fix("There were twenty or so on people outside.", ["There were twenty or so people outside."], /\bso on\b/, "One word is extra.", "twenty or so = about twenty.", "vocabulary"),
      ],
      talk: [
        talk("Something disappeared at home (a sock, a cake, a remote control). Investigate!", "All the evidence points to…", "The chocolate has vanished. There are small fingerprints on the box, so all the evidence points to my nephew.", 14, /\bevidence\b|\bwould appear\b|\binclined\b/, "Use the phrase: All the evidence points to…", [
          rule(/\bevidence point to\b/, "evidence points to", "evidence is singular.", "third_person_s"),
        ]),
        talk("Describe something strange you once saw or heard. Be vague, like in real speech.", "It was sort of…, or something. There were… or so…", "It was sort of green, or something, and it moved slowly. Ten or so people stopped to look.", 13, /\bsort of\b|\bkind of\b|\bor something\b|\bor so\b/, "Use vague words: It was sort of…, or something."),
        talk("What do you think it really was? How sure are you?", "I'm inclined to think… There must be…", "There must be some simple explanation. I'm inclined to think it was a drone with a green lamp.", 14, /\binclined to\b|\bmust be\b|\bwould appear\b/, "Use both: There must be some explanation. I'm inclined to think…"),
      ],
    },
  ),
  lesson(
    "AD-09-06",
    "Today you'll write a balanced essay: report both camps fairly and draw your own line.",
    [
      "Gossip is widely regarded as harmful. :: many people think so",
      "Proponents of this view maintain that gossip helps people bond. :: proponents = supporters; maintain = say firmly",
      "Critics, on the other hand, point out that rumours can ruin reputations. :: reputation = what people think of you",
      "There is some truth in this, as stories change each time they are told. :: as = because (formal)",
      "Weighing up both sides, I believe it depends on the intention. :: after thinking about both",
      "It is, therefore, a question of where we draw the line. :: draw the line = decide what is too much",
    ],
    {
      understand: [
        q("What do supporters of gossip say?", "It brings people closer :: “Proponents of gossip maintain that it helps people bond.”", "It's always true :: They speak about bonding.", "It ruins lives :: That's what critics say."),
        q("What worries the critics?", "Damage to people's good name :: “Rumours can ruin reputations.”", "Wasted time :: Tom doesn't mention it.", "Bad grammar :: Not this time!"),
        q("What does it depend on, in Tom's view?", "Why people gossip :: “I believe it depends on the intention.”", "How long they talk :: He names the intention.", "Who writes the essay :: He names the intention."),
      ],
      choose: [
        gap("Many people think so.", "Sugar is widely ___ as unhealthy.", "regarded :: be regarded as.", "looked :: looked upon as, but regarded as.", "thought :: thought to be, but regarded as."),
        gap("People who support an idea.", "___ of the plan say it will save time.", "Proponents :: = supporters.", "Opponents :: = people who are against it.", "Components :: = parts of a machine."),
        gap("Decide what is too much.", "Where should we draw the ___?", "line :: draw the line = set a limit.", "border :: The idiom is draw the line.", "circle :: The idiom is draw the line."),
        gap("Partly agree.", "There is some truth ___ this argument.", "in :: truth in something.", "on :: The preposition is in.", "at :: The preposition is in."),
      ],
      build: [
        build("Open an essay about television.", "Television|is|widely|regarded|as|a waste|of time.", "be widely regarded as."),
        build("Give the critics' view of social media. One word is extra!", "Critics|point|out|that|it|makes|people|lonely.", "point out that…", { extra: ["to"] }),
        build("Bring in your own view.", "Weighing|up|both|sides,|I|support|the ban.", "Weighing up both sides, I…"),
      ],
      fix: [
        fix("Gossip is widely regarded like harmful.", ["Gossip is widely regarded as harmful."], /\bregarded like\b/, "Change one word.", "regarded as.", "prepositions"),
        fix("Weighing up both sides, it depends on the intention, I believe.", ["Weighing up both sides, I believe it depends on the intention.", "Weighing up both sides, I believe that it depends on the intention."], /^weighing up both sides it\b/, "Who is weighing? Put I after the comma.", "Both parts need the same subject.", "word_order"),
        fix("Critics point that rumours hurt people.", ["Critics point out that rumours hurt people."], /\bpoint that\b/, "One small word is missing.", "point out that.", "vocabulary"),
      ],
      talk: [
        talk("Essay: “Are video games harmful?” (or your own topic). State the common opinion and the supporters' view.", "… is widely regarded as… Proponents maintain that…", "Gaming is widely regarded as a waste of time. Proponents, however, maintain that it teaches teamwork and fast thinking.", 16, /\bregarded as\b|\bproponents\b|\bmaintain\b/, "Use both: … is widely regarded as… Proponents maintain that…", [rule(/\bregarded like\b/, "regarded as", "regarded as.", "prepositions")]),
        talk("Report the critics fairly. Is there some truth in it?", "Critics, on the other hand, point out that… There is some truth in this, as…", "Critics, on the other hand, point out that players move too little. There is some truth in this, as many teenagers sit all day.", 18, /\bcritics\b|\bsome truth\b/, "Use both: Critics, on the other hand, point out that… There is some truth in this, as…", [rule(/\bcritics([^.]*?) point that\b(?! out)/i, "critics$1 point out that", "point out that.", "vocabulary")]),
        talk("Weigh up both sides and draw the line.", "Weighing up both sides, I believe… It is, therefore, a question of…", "Weighing up both sides, I believe an hour a day is fine. It is, therefore, a question of where parents draw the line.", 18, /\bweighing\b|\bquestion of\b|\bdraw the line\b/, "Finish with: Weighing up both sides, I believe… It is, therefore, a question of…"),
      ],
    },
  ),
];
