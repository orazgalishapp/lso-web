import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 1 «Fame». */
export const UP_01 = [
  lesson(
    "UP-01-01",
    "Today you'll learn to describe character: how people seem and what they are really like.",
    [
      "Aliya comes across as confident, but she's actually quite shy. :: come across as = seem to other people",
      "He's easy-going and open-minded. :: easy-going = relaxed; open-minded = ready for new ideas",
      "She's the most self-disciplined person I know. :: self-disciplined = makes herself work without a boss",
      "To be famous, you have to be thick-skinned. :: thick-skinned = criticism doesn't hurt you",
      "I'd hate to be in the public eye. :: in the public eye = known and watched by everyone",
      "What's she like as a person? :: a question about character",
    ],
    {
      understand: [
        q("How do we know Gulnar is self-disciplined?", "She films very early every day :: “You film every morning at six!”", "She has many followers :: That shows she's popular.", "She's modest :: That's a different quality."),
        q("Why does Gulnar need to be thick-skinned?", "Some people write unkind comments :: “Some comments are not kind.”", "She works in a hot kitchen :: It's about words, not heat.", "She's 73 :: Her age isn't the reason."),
        q("Would Gulnar like to be more famous?", "No, she just wants people to cook :: “I'd hate to be in the public eye.”", "Yes, she wants a million followers :: She says “No, no.”", "She already hates her blog :: She enjoys cooking for people."),
      ],
      choose: [
        gap("People think your boss is cold, but he's very kind.", "He ___ as cold, but he's really kind.", "comes across :: come across as = seem to others.", "looks across :: The phrase is come across as.", "comes up :: come up = be mentioned or appear."),
        gap("She listens to every new idea without judging.", "She's very ___.", "open-minded :: Ready for new ideas.", "absent-minded :: This means she forgets things.", "narrow-minded :: This is the opposite."),
        gap("Ask about someone's character.", "What's your new boss ___?", "like :: What is he like? = character.", "as :: What … like? asks about character.", "look like :: This is about appearance, and needs does."),
        gap("You prefer a quiet life.", "I'd hate ___ famous.", "to be :: would hate + to do.", "being :: After would hate we use to + verb.", "be :: The word to is missing."),
      ],
      build: [
        build("Explain what an actor needs.", "To|be|an actor,|you|have to|be|thick-skinned.", "To be…, you have to be…", { also: ["You have to be thick-skinned to be an actor"] }),
        build("Praise a colleague. One word is extra!", "She's|the most|reliable|person|I've|ever|met.", "the most + adjective + I've ever met.", { extra: ["more"] }),
        build("Compare the first impression with the truth.", "He|comes across as|rude,|but|he's|actually|just|shy.", "comes across as + adjective, but actually…"),
      ],
      fix: [
        fix("How is she like as a person?", ["What is she like as a person?", "What's she like as a person?"], /\bhow is\b/, "Change the question word.", "What is she like? = character. How is she? = health and mood.", "questions"),
        fix("She looks like confident.", ["She looks confident.", "She comes across as confident.", "She seems confident."], /\blike confident\b/, "like needs a noun after it.", "look / seem + adjective, or come across as + adjective.", "vocabulary"),
        fix("I'd hate being in public eye.", ["I'd hate to be in the public eye.", "I would hate to be in the public eye."], /\bhate being\b|\bin public eye\b/, "Two things: the form after would hate, and a small word.", "would hate to do; in the public eye.", "verb_form"),
      ],
      talk: [
        talk("How do you come across to people who don't know you? And what are you really like?", "I come across as…, but actually…", "I come across as serious, but actually I'm quite easy-going and I laugh a lot.", 10, /\bcome across\b|\bseem\b/, "Use the phrase: I come across as…, but actually…", [rule(/\bcome across like(?! an?\b)/, "come across as", "come across as + adjective.", "prepositions")]),
        talk("Who is the most self-disciplined or open-minded person you know? Give an example.", "What do they do?", "My aunt is the most self-disciplined person I know. She runs five kilometres before work every day.", 11, /\bmost\b|\b(disciplined|minded|going|skinned)\b/, "Try: … is the most … person I know. Then give an example."),
        talk("Would you like to be in the public eye?", "I'd love to… / I'd hate to…, because…", "I'd hate to be in the public eye, because I value my privacy and I'm not thick-skinned.", 10, /\b(had|would) (hate|love|like|not)\b|\bpublic eye\b/, "Say how you feel: I'd hate to be in the public eye because…", [rule(/\bI'd (hate|love|like) being\b/, "I'd $1 to be", "would hate / love / like + to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-01-02",
    "Today you'll learn to tell the story behind a success: how long something had been going on before the big moment.",
    [
      "Sam had been writing the blog for three years before it went viral. :: a long activity before a past moment; go viral = spread very fast online",
      "I'd been waiting for an hour when she finally called. :: the waiting came first",
      "She was exhausted because she'd been filming all day. :: the reason for how she felt",
      "By then, the video had got a million views. :: a finished result, a number: no -ing",
      "How long had you been working there when you left? :: ask about the time before a past moment",
    ],
    {
      understand: [
        q("Did Sam's blog become popular quickly?", "No, he had written it for three years first :: “I'd been writing the blog for three years before anyone noticed it.”", "Yes, on the first day :: Only one video went viral overnight.", "It isn't popular :: That video got a million views."),
        q("Why was Sam so tired that day?", "He had filmed since morning :: “I'd been filming in Shymkent all day.”", "He had posted at midnight :: He was already exhausted before that.", "He had been at a wedding :: The wedding was earlier."),
        q("Was the viral day his first meeting with Gulnar?", "No, they had met twice before :: “At Timur's wedding and at her birthday.”", "Yes :: “I'd met her twice before.”", "They have never met :: He filmed her!"),
      ],
      choose: [
        gap("Your eyes were red. The reason: hours at the computer.", "My eyes hurt because I ___ at a screen all day.", "'d been looking :: A long activity before that moment, with a visible result.", "'ve been looking :: The story is in the past: had been.", "was looked :: This is a passive, and it changes the meaning."),
        gap("You count the results.", "By noon we ___ two hundred tickets.", "had sold :: A number = a result: had + third form.", "had been selling :: With a number we don't use -ing.", "were selling :: This is the middle of an action."),
        gap("You ask about the time before your friend left the job.", "How long ___ there when you left?", "had you been working :: Duration up to a past moment.", "have you been working :: Your friend has already left.", "did you been working :: The form is wrong."),
        gap("You had known him for ten years when he moved.", "I ___ him for ten years when he moved away.", "'d known :: know is a state: had known, no -ing.", "'d been knowing :: know doesn't take -ing.", "knew :: Duration up to a past moment: had."),
      ],
      build: [
        build("Explain why your sister was in a bad mood.", "She|was|angry|because|she'd|been|waiting|for hours.", "had been + -ing.", { also: ["Because she'd been waiting for hours she was angry"] }),
        build("Tell the story of a successful cook. One word is extra!", "He'd|been|cooking|for|years|before|anyone|noticed.", "for + how long.", { extra: ["since"] }),
        build("Give the result by midnight.", "By midnight|the post|had|got|ten thousand|likes.", "By + past time + had + third form.", { also: ["The post had got ten thousand likes by midnight"] }),
      ],
      fix: [
        fix("She was tired because she has been filming all day.", ["She was tired because she had been filming all day.", "She was tired because she'd been filming all day."], /\bhas been\b/, "The whole story is in the past.", "was tired ← had been filming.", "tenses"),
        fix("By then I had been writing three books.", ["By then I had written three books.", "By then I'd written three books."], /\bbeen writing\b/, "Three books is a result.", "How many: had + third form, no -ing.", "tenses"),
        fix("He had been work there for ten years when he retired.", ["He had been working there for ten years when he retired.", "He'd been working there for ten years when he retired.", "He had worked there for ten years when he retired."], /\bbeen work\b/, "Look at the form after been.", "had been + -ing.", "verb_form"),
      ],
      talk: [
        talk("Think of a success, yours or someone else's. How long had they been working on it?", "… had been …ing for … before…", "My cousin had been making cakes at home for four years before she opened her café.", 11, /\bhad been \w+ing\b/, "Show the long road: … had been …ing for … before…", [
          rule(/\b(had|'d) been (work|write|make|cook|study|learn|train|wait|try|play)\b/, "$1 been {$2:ing}", "had been + -ing.", "verb_form"),
        ]),
        talk("Remember a day when you were exhausted. Why?", "I was exhausted because I'd been…", "I was exhausted because I'd been carrying boxes since seven in the morning.", 9, /\bhad been \w+ing\b/, "Give the reason: … because I'd been …ing all day."),
        talk("What had you achieved by the age of twenty (or by last year)?", "By then, I had…", "By the age of twenty I had finished college and visited three countries.", 9, /\bhad \w+/, "Name the results: By then I had…"),
      ],
    },
  ),
  lesson(
    "UP-01-03",
    "Today you'll learn to talk about news, gossip and the right to privacy.",
    [
      "A journalist turned up at Grandma's door. :: turn up = come unexpectedly",
      "They twisted her words. :: changed the meaning of what she said",
      "The story was blown out of proportion. :: people made a small thing look huge",
      "Everyone has a right to privacy. :: a right to + noun",
      "It went viral overnight. :: overnight = very suddenly",
      "She turned down an interview. :: turn down = say no to an offer",
    ],
    {
      understand: [
        q("What did Gulnar really say?", "That she prefers home cooking :: “She only said she prefers home cooking!”", "That she hates fast food :: That's what the headline says.", "Nothing at all :: It was an old comment."),
        q("Why did the journalists use an old comment?", "Gulnar refused to talk to them :: “She turned down the interview, so they used an old comment.”", "They liked it best :: They had no interview.", "Gulnar asked them to :: She didn't want the interview."),
        q("What is clickbait?", "A headline that makes people click but isn't quite true :: Like “Grandma Blogger Hates Fast Food!”", "A kind of fast food :: It's about headlines.", "A private message :: It's public, and it goes viral."),
      ],
      choose: [
        gap("Your uncle came without calling first.", "My uncle ___ at midnight.", "turned up :: = came unexpectedly.", "turned down :: = said no to an offer.", "turned out :: = the truth was: it turned out that…"),
        gap("It was a tiny mistake, but everyone is talking about a disaster.", "It's been blown out of ___.", "proportion :: blown out of proportion = made to look much bigger.", "size :: The fixed phrase is out of proportion.", "control :: out of control = nobody can stop it."),
        gap("Talk about rights.", "We all have a right ___ free information.", "to :: a right to something.", "for :: The preposition is to.", "on :: The preposition is to."),
        gap("They offered her a TV show. She said no.", "She ___ the offer.", "turned down :: = refused.", "turned off :: You turn off a lamp.", "put down :: = put on the table, or criticise a person."),
      ],
      build: [
        build("Defend a friend who was misunderstood.", "They|took|a joke|and|twisted|her|words.", "twist someone's words."),
        build("Say what happened to a small story. One word is extra!", "The whole|story|was|blown|out of|proportion.", "was + blown: passive.", { extra: ["blew"] }),
        build("Explain why the actor is not on TV.", "He|turned|down|the role|for|family|reasons.", "turn down an offer or a role.", { also: ["For family reasons he turned down the role"] }),
      ],
      fix: [
        fix("Everyone has right for privacy.", ["Everyone has a right to privacy.", "Everyone has the right to privacy."], /\bright for\b/, "Two small words: before right and after it.", "a right to something.", "prepositions"),
        fix("The story was blow out of proportion.", ["The story was blown out of proportion."], /\bwas blow\b/, "Use the third form.", "blow – blew – blown.", "verb_form"),
        fix("She turned down to give an interview.", ["She turned down an interview.", "She refused to give an interview.", "She turned down the interview."], /\bdown to give\b/, "turn down + noun. Or use another verb: refuse.", "turn down an offer; refuse to do something.", "verb_form"),
      ],
      talk: [
        talk("Do famous people have a right to privacy?", "Give your opinion and one reason.", "Yes, I believe everyone has a right to privacy. Fame is a job, but their children didn't choose it.", 12, /\bright to\b|\bprivacy\b|\bprivate\b/, "Use the phrase: Everyone has a right to…", [rule(/\b(?:a |the )?right (?:for|on) (privacy|a private life)\b/, "a right to $1", "a right to something.", "prepositions")]),
        talk("Has anyone ever twisted your words, or blown something out of proportion?", "What did you say, and what did people hear?", "I once said I was tired, and my mum told everyone I was ill. The story was blown out of proportion!", 13, /\btwisted\b|\bproportion\b|\bsaid\b/, "Use one of these: … twisted my words / … was blown out of proportion."),
        talk("Have you ever turned down an offer? Why?", "A job, an invitation, a trip…", "I turned down a job in another city because my parents needed my help.", 9, /\bturned? down\b/, "Use the phrase: I turned down…", [rule(/\bturned down to (\w+)/, "refused to $1", "turn down + noun; refuse + to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-01-04",
    "Today you'll learn to share childhood memories with would and used to, and to know when would is impossible.",
    [
      "We would spend hours filming silly videos. :: would = we did it again and again",
      "I used to have long hair. :: a state (have, be, live, know): only used to",
      "My grandma would always tell us stories. :: a warm, repeated memory",
      "We didn't use to have Wi-Fi. :: after didn't: use, without d",
      "Back then, nobody would believe a blogger. :: back then = in those days",
      "Did you use to be shy? :: a question about a past state",
    ],
    {
      understand: [
        q("Who was usually the star of the videos?", "Timur :: “I used to be really shy, so Timur would always be the star.”", "Dana :: She was too shy.", "Their dad :: It was his camcorder."),
        q("Why didn't they post the videos?", "There was no internet at home :: “We didn't use to have Wi-Fi at home.”", "The videos were lost :: She doesn't say that.", "Their parents were against it :: The reason was the Wi-Fi."),
        q("What does Sam find funny?", "Now Grandma is the famous one :: The children filmed, but Grandma became the star.", "Dana is still shy :: He doesn't say that.", "Timur sold the camcorder :: Nobody mentions it."),
      ],
      choose: [
        gap("A state in the past.", "I ___ really shy.", "used to be :: be is a state: only used to.", "would be :: would is for repeated actions, not states.", "use to be :: In a positive sentence: used to."),
        gap("Every Sunday your grandpa took you fishing.", "Every Sunday Grandpa ___ us fishing.", "would take :: A repeated action: would is perfect.", "would to take :: would + verb without to.", "was used to take :: This mixes two different phrases."),
        gap("Ask a friend about their childhood.", "Did you ___ in the countryside?", "use to live :: After did: use to.", "used to live :: did already shows the past: no d.", "would live :: live is a state, and did … would is impossible."),
        gap("One time only: your 10th birthday.", "On my tenth birthday we ___ to the circus.", "went :: One time: past simple.", "would go :: This means it happened many times.", "used to go :: This means it happened many times."),
      ],
      build: [
        build("Remember summer evenings with friends.", "We|would|play|outside|until|it|got|dark.", "would + verb for repeated actions."),
        build("Say how you looked. It's a state. One word is extra!", "I|used to|have|short|curly|hair.", "have is a state: used to.", { extra: ["would"] }),
        build("Compare the past with now.", "Back then|we|didn't|use to|lock|our|doors.", "didn't use to, without d.", { also: ["We didn't use to lock our doors back then"] }),
      ],
      fix: [
        fix("I would have long hair when I was a child.", ["I used to have long hair when I was a child.", "I had long hair when I was a child."], /\bi would have\b/, "Long hair is a state, not an action.", "States: used to, never would.", "tenses"),
        fix("Did you used to be shy?", ["Did you use to be shy?"], /\bdid you used\b/, "did already shows the past.", "Did you use to…? without d.", "verb_form"),
        fix("Grandma would told us stories every night.", ["Grandma would tell us stories every night.", "Grandma used to tell us stories every night."], /\bwould told\b/, "Look at the verb after would.", "would + base form.", "verb_form"),
      ],
      talk: [
        talk("What would you and your friends or siblings do for hours as children?", "We would…", "My brother and I would build houses out of blankets and pretend we were explorers.", 10, /\b(would|used to)\b/, "Make it a repeated memory: We would…", [
          rule(/\bwould (went|played|had|made|ran|told|took|built|watched|spent)\b/, "would …", "would + base form: go, play, make, run…", "verb_form"),
          rule(/\bwould (be|have) (very |really |quite )?(shy|long|short|curly)\b/, "used to $1 $2$3", "States (be, have, live, know): used to, not would.", "tenses"),
        ]),
        talk("How were you different as a child?", "I used to be… I used to have…", "I used to be really shy and have long plaits. Now I speak to big groups every week.", 11, /\bused to\b/, "Describe the old you: I used to be… / have…"),
        talk("What was life like back then, without modern technology?", "Back then, we didn't use to…", "Back then we didn't use to have mobile phones, so we would just knock on each other's doors.", 11, /\bback then\b|\buse to\b|\bwould\b/, "Start with: Back then, we didn't use to…", [rule(/\bdidn't used to\b/, "didn't use to", "After didn't: use to, without d.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-01-05",
    "Today you'll learn to compare two photos like in an exam: what is similar, what is different and what you think.",
    [
      "Both photos show people who are in the public eye. :: start with what is similar",
      "In the first photo she seems thrilled, whereas in the second she looks exhausted. :: whereas = but (for contrast)",
      "It's hard to say, but I'd guess it's a TV studio. :: a careful guess",
      "She might be about to go on stage. :: be about to = in the next few seconds or minutes",
      "The street is absolutely packed. :: packed = very full of people; strong adjective + absolutely",
      "I'd rather be the person behind the camera. :: I'd rather + verb = I'd prefer to",
    ],
    {
      understand: [
        q("What do the two photos have in common?", "The people in them are well known :: “Both photos show people who are in the public eye.”", "They were taken at night :: Only the second one, she guesses.", "They show the same person :: One is a blogger, the other a presenter."),
        q("How sure is Aliya about the time in the second photo?", "Not completely :: “It's hard to say, but I'd guess it's late at night.”", "100% sure :: She's guessing.", "She has no idea :: She makes a guess."),
        q("Who would Madina like to be?", "The person with the camera :: “I'd rather be the person behind the camera. Less stress!”", "The blogger :: She wants less stress.", "The presenter :: The presenter looks exhausted."),
      ],
      choose: [
        gap("Contrast two photos.", "The first woman is laughing, ___ the second looks bored.", "whereas :: whereas or while for contrast.", "despite :: despite needs a noun or -ing.", "because of :: This gives a reason, not a contrast."),
        gap("The man has his hand on the door.", "He's ___ to leave.", "about :: be about to = in the next moments.", "around :: The phrase is be about to.", "going for :: The phrase is be about to, or going to."),
        gap("Use a strong adjective.", "The hall is ___ enormous.", "absolutely :: Strong adjectives: absolutely.", "very :: enormous already means very big.", "a bit :: Strong adjectives don't go with a bit."),
        gap("Say what you'd prefer.", "I'd rather ___ in the first photo.", "be :: I'd rather + verb without to.", "to be :: No to after I'd rather.", "being :: After I'd rather: the base form."),
      ],
      build: [
        build("Start with what is similar.", "Both|photos|show|people|who|are|travelling.", "Both photos show…"),
        build("Guess the next moment. One word is extra!", "They|might|be|about|to|start|a race.", "might be about to + verb.", { extra: ["starting"] }),
        build("Contrast the two moods.", "He|looks|calm,|whereas|she|seems|really|nervous.", "…, whereas …", {}),
      ],
      fix: [
        fix("The square is very packed and very enormous.", ["The square is absolutely packed and absolutely enormous.", "The square is absolutely packed and enormous.", "The square is packed and enormous."], /\bvery\b/, "packed and enormous are already strong.", "Strong adjectives: absolutely, not very.", "vocabulary"),
        fix("I'd rather to be in the first photo.", ["I'd rather be in the first photo.", "I would rather be in the first photo."], /\brather to\b/, "One word is extra.", "would rather + verb, without to.", "verb_form"),
        fix("Both photos shows famous people.", ["Both photos show famous people."], /\bshows\b/, "How many photos are there?", "both + plural verb.", "third_person_s"),
      ],
      talk: [
        talk("Find two photos on your phone. What do both of them show?", "Both photos show… (No full names, please.)", "Both photos show my family at the table, and in both of them everyone is laughing.", 9, /\bboth\b/, "Start with what is similar: Both photos show…", [rule(/\bboth (photos|pictures) shows\b/, "both $1 show", "both + plural verb.", "third_person_s")]),
        talk("What is different about them?", "In the first…, whereas in the second…", "In the first photo we look relaxed, whereas in the second everyone seems absolutely exhausted after the move.", 12, /\bwhereas\b|\bwhile\b/, "Contrast them in one sentence: In the first…, whereas in the second…"),
        talk("What do you think happened just after one of the photos? Where would you rather be?", "… might be about to… I'd rather…", "My uncle might be about to make a speech. I'd rather be in the first photo, because it was summer.", 13, /\babout to\b|\brather\b/, "Use both: … might be about to… I'd rather be…", [rule(/\b(I'd|I would) rather to\b/, "$1 rather", "would rather + verb, without to.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-01-06",
    "Today you'll write a formal letter to an editor to correct a mistake.",
    [
      "Dear Sir or Madam, :: when you don't know the name",
      "I am writing with regard to your article of 5 March. :: with regard to = about (formal)",
      "I would like to point out that several facts are incorrect. :: point out = show a mistake politely",
      "Furthermore, the photo was used without permission. :: furthermore = and also (formal)",
      "I would be grateful if you could publish a correction. :: a polite formal request",
      "Yours faithfully, :: the ending after Dear Sir or Madam",
    ],
    {
      understand: [
        q("What is wrong with the article?", "It says there was an interview, but there wasn't :: “Mrs Gulnar never gave an interview.”", "It has spelling mistakes :: Sam writes about facts.", "It's too long :: The problem is the facts and the photo."),
        q("What is the second problem?", "They used a photo without asking :: “The photo was used without permission.”", "The photo is old :: He writes about permission.", "There is no photo :: There is one, used without permission."),
        q("Why can't Sam finish with “Cheers”?", "It's too informal for this letter :: After “Dear Sir or Madam” we write “Yours faithfully”.", "It's American :: The problem is the style.", "He's too angry :: The letter is polite."),
      ],
      choose: [
        gap("You know the editor's name: Ms Brown. How do you finish?", "Dear Ms Brown, … ___, Sam Carter", "Yours sincerely :: With a name: Yours sincerely.", "Yours faithfully :: This goes with Dear Sir or Madam.", "Love :: Only for family and close friends!"),
        gap("Say what the letter is about.", "I am writing with ___ to your advertisement.", "regard :: with regard to = about.", "respect :: with respect to exists, but the usual opening is with regard to.", "connection :: The phrase is in connection with."),
        gap("Politely show a mistake.", "I would like to ___ that the date is wrong.", "point out :: = draw attention to something.", "point to :: point out that…", "tell out :: This phrase doesn't exist."),
        gap("Make a formal request.", "I would be grateful if you ___ reply by Friday.", "could :: would be grateful if you could…", "can :: After would be grateful: could.", "will :: After would be grateful: could."),
      ],
      build: [
        build("Open the letter with the topic.", "I|am|writing|with regard to|your|job|advertisement.", "with regard to + topic."),
        build("Add one more point. One word is extra!", "Furthermore,|the prices|were|given|incorrectly.", "were given: passive.", { extra: ["gave"] }),
        build("Ask for a correction politely.", "I|would|be|grateful|if|you|could|correct|this.", "would be grateful if you could…"),
      ],
      fix: [
        fix("I write you about your article.", ["I am writing with regard to your article.", "I am writing about your article.", "I am writing to you about your article."], /\bi write you\b/, "Use the formal opening: I am writing with…", "I am writing with regard to…", "tenses"),
        fix("I'd be grateful if you can publish a correction.", ["I would be grateful if you could publish a correction.", "I'd be grateful if you could publish a correction."], /\byou can\b/, "Change one word to make it more polite.", "would … if you could …", "tenses"),
        fix("I would like to point that the date is wrong.", ["I would like to point out that the date is wrong."], /\bpoint that\b/, "One small word is missing.", "point out that…", "vocabulary"),
      ],
      talk: [
        talk("A website has written something wrong about your school, company or city. Open your letter.", "Dear Sir or Madam, I am writing with regard to…", "Dear Sir or Madam, I am writing with regard to your article about our school of 10 May.", 12, /\bwith regard to\b|\bwriting\b/, "Use the formal opening: I am writing with regard to…", [
          rule(/\bI write (?:to )?you about\b/, "I am writing with regard to", "The formal opening: I am writing with regard to…", "tenses"),
          rule(/\bI'm writing\b(?! to apply)/, "I am writing", "No short forms in a formal letter.", "vocabulary"),
        ]),
        talk("Point out two mistakes.", "I would like to point out that… Furthermore, …", "I would like to point out that our school has 900 pupils, not 90. Furthermore, the photo is ten years old.", 14, /\bpoint out\b|\bfurthermore\b/, "Use both: I would like to point out that… Furthermore, …"),
        talk("Say what you want and finish the letter.", "I would be grateful if you could… Yours faithfully, …", "I would be grateful if you could publish a correction this week. Yours faithfully, A. Serik", 12, /\bgrateful\b|\bfaithfully\b/, "Finish formally: I would be grateful if you could… Yours faithfully, …", [rule(/\bgrateful if you (?:can|will)\b/, "grateful if you could", "would be grateful if you could…", "tenses")]),
      ],
    },
  ),
];
