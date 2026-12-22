import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 9 «Travel» and Reviews 4 and 5. */
export const IN_09 = [
  lesson(
    "IN-09-01",
    "Today you'll learn to tell a story about a trip that went wrong.",
    [
      "Our flight was delayed by three hours. :: it left three hours late",
      "We missed our connection in Istanbul. :: the second plane left without us",
      "Our luggage got lost. :: luggage = bags and suitcases (no plural)",
      "We were stuck at the airport for six hours. :: we couldn't leave",
      "The bus broke down in the middle of nowhere. :: stopped working, far from everything",
      "In the end we got a hotel for the night. :: how it finished",
    ],
    {
      understand: [
        q("Why did Ellie and Tom miss the second plane?", "The first plane was three hours late :: “Our flight was delayed by three hours, so we missed our connection.”", "They were drinking coffee :: Nobody says that here.", "They lost their tickets :: They lost their luggage."),
        q("Where are their bags now?", "They don't know exactly :: “Somewhere between Istanbul and Almaty, I hope.”", "In Dana's flat :: The bags haven't arrived.", "In Manchester :: Tom hopes they're closer."),
        q("How does Ellie feel at the end?", "Happy to be in Kazakhstan :: “But we're here — and I've already seen the mountains!”", "Angry with Tom :: She isn't angry.", "She wants to go home :: She's happy to be here."),
      ],
      choose: [
        gap("The plane left at 14:00, not at 12:00.", "Our flight was delayed ___ two hours.", "by :: delayed by + how much time.", "on :: For the time, use by.", "at :: For the time, use by."),
        gap("Your three suitcases didn't arrive.", "Our luggage ___ lost.", "got :: luggage is singular: got lost / was lost.", "were :: luggage is singular: was.", "have :: got lost or was lost."),
        gap("The car stopped and didn't start again.", "Our car broke ___ on the way.", "down :: break down = stop working (cars, machines).", "up :: break up = end a relationship!", "out :: break out = escape, or start suddenly (a fire)."),
        gap("The snow closed the road all night.", "We were ___ in the car until morning.", "stuck :: be stuck = can't leave.", "stick :: Use the form stuck.", "missed :: You miss a train. You're stuck in a car."),
      ],
      build: [
        build("Your first train was late, and the second one left.", "We|missed|our connection|because|the train|was|delayed.", "miss a connection.", { also: ["Because the train was delayed we missed our connection"] }),
        build("Tell friends about a long night. One word is extra!", "We|were|stuck|at the station|for|five|hours.", "for + how long.", { extra: ["since"] }),
        build("Finish your story well.", "In the end|a friendly|driver|took|us|home.", "In the end + what happened.", { also: ["A friendly driver took us home in the end"] }),
      ],
      fix: [
        fix("Our luggages were lost.", ["Our luggage was lost.", "Our luggage got lost."], /\bluggages\b/, "Look at the noun, then the verb.", "luggage has no plural: our luggage was lost.", "vocabulary"),
        fix("The flight was late on three hours.", ["The flight was delayed by three hours.", "The flight was three hours late."], /\blate on\b/, "Use delayed by, or change the order.", "delayed by three hours = three hours late.", "prepositions"),
        fix("We lost our connection in Istanbul.", ["We missed our connection in Istanbul."], /\blost our connection\b/, "We lose keys. What happens with a plane?", "miss a train, a plane, a connection.", "vocabulary"),
      ],
      talk: [
        talk("Tell me about a trip that went wrong. (You can invent it.)", "Was something delayed, lost, broken?", "Our flight to Antalya was delayed by five hours, and then our luggage got lost.", 8, /\b(delayed|missed|lost|broke|stuck|cancelled|late)\b/, "What went wrong? Our … was delayed by…", [
          rule(/\bluggages\b/, "luggage", "luggage has no plural.", "vocabulary"),
          rule(/\b(?:late|delayed) (?:on|for) ((?:\w+) (?:hours?|minutes?|days?))\b/, "delayed by $1", "delayed by + how much time.", "prepositions"),
        ]),
        talk("What did you do while you were waiting?", "We were stuck… for…", "We were stuck at the airport for five hours, so we played cards and drank a lot of coffee.", 8, /\bstuck\b|\bwait/, "Use the phrase: We were stuck at… for…"),
        talk("How did it end?", "In the end…", "In the end we got a free hotel, and our bags arrived the next morning.", 7, /\bin the end\b|\bfinally\b/, "Finish it: In the end we…"),
      ],
    },
  ),
  lesson(
    "IN-09-02",
    "Today you'll learn to imagine a different past: what would have happened if…",
    [
      "If we'd left earlier, we wouldn't have missed the train. :: but we left late, and we missed it",
      "If I hadn't met Dana, I wouldn't have come here. :: but I met her, and I came",
      "What would you have done if you'd lost your passport? :: imagine the past",
      "I would have called you if I'd known. :: I didn't know, so I didn't call",
      "It would have been easier if we'd booked in advance. :: in advance = early, before the trip",
    ],
    {
      understand: [
        q("Did Tom and Ellie leave early?", "No, and they missed the plane :: “If we'd left earlier, we wouldn't have missed the connection.”", "Yes, and they had time :: “If we'd left earlier” = they didn't.", "Yes, but they had no coffee :: Ellie had her coffee!"),
        q("Did Tom buy a football shirt?", "No, because his luggage arrived :: “I would have bought…” is only imaginary.", "Yes, this morning :: The luggage arrived this morning.", "Yes, at the airport :: He only imagines it."),
        q("Why did Ellie come to Kazakhstan?", "Because she met Dana in Manchester :: “If I hadn't met Dana…, I wouldn't have come.”", "Because of football :: Tom likes football.", "By mistake :: She wanted to visit Dana."),
      ],
      choose: [
        gap("You didn't set the alarm, and you were late.", "If I ___ the alarm, I wouldn't have been late.", "'d set :: The if-part: had + third form.", "would have set :: No would after if.", "set :: For the past we need had."),
        gap("You didn't know about the party.", "I ___ if I'd known.", "would have come :: The imaginary result in the past.", "would come :: This is about now or the future.", "came :: But you didn't come!"),
        gap("It rained, so you stayed at home.", "If it hadn't rained, we ___ for a walk.", "'d have gone :: would have + third form.", "'d have went :: go – went – gone.", "'ll go :: This is about the future."),
        gap("Ask a friend about a dangerous moment in the past.", "What would you have ___?", "done :: would have + third form.", "did :: do – did – done.", "do :: After have, use the third form."),
      ],
      build: [
        build("You didn't check the weather, and you got wet.", "If|I'd|checked|the weather,|I'd|have|taken|an umbrella.", "If I'd + third form, I'd have + third form.", { also: ["I'd have taken an umbrella if I'd checked the weather"] }),
        build("You didn't know your friend was in hospital.", "I|would|have|visited|you|if|I'd|known.", "would have + third form."),
        build("Thank your teacher. One word is extra!", "If|you|hadn't|helped|me,|I|wouldn't|have|passed.", "No would after if.", { extra: ["would"], also: ["I wouldn't have passed if you hadn't helped me"] }),
      ],
      fix: [
        fix("If we would have left earlier, we wouldn't have missed the train.", ["If we had left earlier, we wouldn't have missed the train.", "If we'd left earlier, we wouldn't have missed the train."], /\bif we would\b/, "Look at the part after if.", "If + had + third form. No would.", "tenses"),
        fix("If I knew about the party yesterday, I would have come.", ["If I had known about the party yesterday, I would have come.", "If I'd known about the party yesterday, I would have come."], /\bif i knew\b/, "It's about yesterday.", "The past can't change: if I had known.", "tenses"),
        fix("If I hadn't met her, I wouldn't came here.", ["If I hadn't met her, I wouldn't have come here."], /\bnot came\b/, "One word is missing, and one form is wrong.", "wouldn't have + third form (come).", "verb_form"),
      ],
      talk: [
        talk("Think of a small thing that went wrong. What would have been different?", "If I'd…, I wouldn't have…", "If I'd charged my phone, I wouldn't have got lost in the old town.", 8, /\bif\b.*\bhad\b|\bwould( not)? have\b/, "Imagine a different past: If I'd…, I wouldn't have…", [
          rule(/\bif (I|we|he|she|they|you) would have\b/i, "if $1 had", "No would after if: if I had…", "tenses"),
          rule(/\b(would|wouldn't) have (went|came|did|saw|took|wrote)\b/, "$1 have {$2:pp}", "have + third form: gone, come, done, seen, taken, written.", "verb_form"),
        ]),
        talk("Which person changed your life? What would have happened without them?", "If I hadn't met…, I wouldn't have…", "If I hadn't met my first boss, I wouldn't have started my own business.", 9, /\bhad not\b|\bwould not have\b/, "Imagine it: If I hadn't met…, I wouldn't have…"),
        talk("Your friend lost their passport abroad last year. What would you have done?", "I would have…", "I would have called the embassy and asked the hotel for help.", 7, /\bwould have\b/, "Start with: I would have…", [rule(/\bI would (called|gone|asked|found|bought|looked)\b/, "I would have $1", "would have + third form.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-09-03",
    "Today you'll learn how to do and doing change the meaning after remember, forget, stop and try.",
    [
      "Remember to bring snacks. :: a task: don't forget to do it",
      "I'll never forget seeing the steppe at sunrise. :: a memory of the past",
      "We stopped to buy water. :: we stopped because we wanted water",
      "Stop worrying! :: don't do it any more",
      "Try opening the window — it might help. :: do it and see what happens",
      "I regret not bringing a warmer jacket. :: I'm sorry that I didn't bring it",
    ],
    {
      understand: [
        q("Why did they stop at 3 a.m.?", "To buy water :: “We stopped to buy water at a tiny station.”", "The train broke down :: It was a normal stop.", "Tom was ill :: He just couldn't sleep."),
        q("What will Ellie remember for ever?", "The steppe in the early morning :: “I'll never forget seeing the steppe at sunrise.”", "The short bunk :: That was Tom's problem.", "The football score :: Tom was worried about it."),
        q("What is Ellie sorry about?", "She didn't have a warm jacket :: “I only regret not bringing a warmer jacket.”", "She took too many snacks :: Dana told them to bring snacks.", "She went by train :: She loved the view."),
      ],
      choose: [
        gap("Your friend has an early flight. Remind them.", "Remember ___ your passport!", "to take :: A task for the future: remember to do.", "taking :: This is about a memory of the past.", "take :: remember + to do."),
        gap("You have a memory of your first day at school.", "I remember ___ on my first day.", "crying :: A memory: remember + -ing.", "to cry :: This sounds like a task!", "cry :: remember + -ing for a memory."),
        gap("You don't drink coffee any more.", "I've stopped ___ coffee.", "drinking :: stop + -ing = not do it any more.", "to drink :: This means you stopped because you wanted some coffee.", "drink :: stop + -ing."),
        gap("Your friend can't sleep. Suggest something.", "Try ___ a book before bed.", "reading :: try + -ing = do it and see if it helps.", "to reading :: try reading, or try to read.", "read :: After try, use -ing for a suggestion."),
      ],
      build: [
        build("You were driving and got hungry.", "We|stopped|to|eat|at|a small|café.", "stop to do = why you stopped."),
        build("Share a beautiful memory. One word is extra!", "I'll|never|forget|swimming|in|that|lake.", "A memory: -ing.", { extra: ["to swim"] }),
        build("Remind your flatmate about the door.", "Please|remember|to|lock|the door|tonight.", "A task: remember to do."),
      ],
      fix: [
        fix("I remember to see the mountains for the first time. It was amazing!", ["I remember seeing the mountains for the first time. It was amazing!"], /\bto see\b/, "It's a memory, not a task.", "A memory: remember + -ing.", "verb_form"),
        fix("Stop to worry! Everything will be fine.", ["Stop worrying! Everything will be fine."], /\bstop to worry\b/, "You want your friend not to worry any more.", "stop + -ing = not any more.", "verb_form"),
        fix("Don't forget taking your passport tomorrow.", ["Don't forget to take your passport tomorrow."], /\bforget taking\b/, "It's a task for tomorrow.", "A task: forget to do.", "verb_form"),
      ],
      talk: [
        talk("What travel moment will you never forget?", "I'll never forget …ing", "I'll never forget seeing the sea for the first time when I was ten.", 7, /\b(forget|remember) (\w+ )?\w+ing\b/, "It's a memory, so: I'll never forget …ing.", [rule(/\b(never|not) forget to (see|visit|swim|meet|travel|go|eat|ride|walk)\b/, "$1 forget {$2:ing}", "A memory: forget + -ing.", "verb_form")]),
        talk("Your friend is leaving on a night train. What do you tell them?", "Remember to… Don't forget to…", "Remember to charge your phone, and don't forget to take some food.", 8, /\b(remember|forget) to\b/, "It's a task, so: Remember to…"),
        talk("“I can't sleep in new places.” What do you suggest? And what should they stop doing?", "Try …ing. Stop …ing.", "Try listening to quiet music, and stop looking at your phone in bed.", 8, /\btry \w+ing\b|\bstop \w+ing\b/, "Use both: Try …ing. Stop …ing.", [rule(/\bstop to (look|watch|drink|think|worry|use|play|eat)\b/i, "stop {$1:ing}", "stop + -ing = not do it any more.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-09-04",
    "Today you'll learn to join ideas in a travel blog: Feeling tired, we… Having missed the bus, we…",
    [
      "Feeling tired, we went to bed early. :: because we felt tired",
      "Having missed the bus, we took a taxi. :: after we had missed it",
      "Walking through the old town, I saw a beautiful mosque. :: while I was walking",
      "Not knowing the way, we asked a local. :: because we didn't know; a local = a person who lives there",
      "Built in the 14th century, the mausoleum is amazing. :: it was built then",
    ],
    {
      understand: [
        q("What did they do after the train?", "Slept until noon :: “We went to the hotel and slept until noon.”", "Went on the tour :: That was later.", "Had shashlik :: Lunch was after the tour."),
        q("Who helped Tom?", "A boy who spoke perfect English :: “A boy of ten answered him perfectly!”", "A guide :: It was a local boy.", "Ellie, who speaks Kazakh :: Tom asked in English."),
        q("When did they have lunch?", "After the tour :: “Having finished the tour, we went for lunch.”", "Before the tour :: Having finished = the tour was first.", "On the train :: They had shashlik in Turkistan."),
      ],
      choose: [
        gap("Because we felt hungry, we found a café.", "___ hungry, we found a café.", "Feeling :: Feeling hungry = because we felt hungry.", "Felt :: We need the -ing form.", "To feel :: This would mean “in order to feel”."),
        gap("First we packed, then we left.", "Having ___ our bags, we left.", "packed :: Having + third form.", "packing :: After having, use the third form.", "pack :: After having, use the third form."),
        gap("Because she didn't know the city, she used a map.", "___ knowing the city, she used a map.", "Not :: Not + -ing.", "Don't :: Before -ing, use not.", "No :: Before -ing, use not."),
        gap("Which second part is right?", "Walking in the park, ___.", "we saw a fox :: We were walking, and we saw it.", "a fox was funny :: This means the fox was walking in the park.", "it was sunny :: The weather wasn't walking!"),
      ],
      build: [
        build("You were tired after the flight.", "Feeling|tired,|we|took|a taxi|to|the hotel.", "Feeling + adjective, then we…"),
        build("First you saw the museum, then you had lunch.", "Having|visited|the museum,|we|went|for|lunch.", "Having + third form.", {}),
        build("You had no map. One word is extra!", "Not|knowing|the way,|I|asked|a policeman.", "Not + -ing.", { extra: ["didn't"] }),
      ],
      fix: [
        fix("Having miss the bus, we took a taxi.", ["Having missed the bus, we took a taxi."], /\bhaving miss\b/, "Change the form after having.", "Having + third form.", "verb_form"),
        fix("Feeling tired, the hotel was quiet.", ["Feeling tired, we liked the quiet hotel.", "Feeling tired, we went to the hotel.", "Feeling tired, we went to the quiet hotel.", "We felt tired, and the hotel was quiet."], /\btired the hotel was\b/, "Who was tired? Not the hotel! Start the second part with we…", "The person after the comma is the one who felt tired.", "word_order"),
        fix("Don't knowing the way, we asked a local.", ["Not knowing the way, we asked a local."], /\bdo not knowing\b/, "Change the first word.", "Not + -ing.", "negation"),
      ],
      talk: [
        talk("Start your travel blog. How did you feel when you arrived, and what did you do?", "Feeling…, we / I…", "Feeling tired after the long flight, I went to the hotel and slept for ten hours.", 9, /\b\w+ing\b/, "Start with: Feeling…, I…", [rule(/\bFeeling (\w+), the (\w+) was\b/, "Feeling $1, I …", "After the comma comes the person who felt it.", "word_order")]),
        talk("What did you see while you were walking around?", "Walking…, I saw…", "Walking through the old market, I saw a man with a huge eagle on his arm.", 9, /\bwalking\b|\bdriving\b|\blooking\b|\bvisiting\b/, "Join the ideas: Walking through…, I saw…"),
        talk("What did you do after that?", "Having finished / visited / seen…, we…", "Having seen the whole city, we sat by the river and ate melon.", 8, /\bhaving \w+/, "Use: Having visited…, we…", [rule(/\bHaving (finish|visit|miss|see|walk|eat|buy)\b/i, "having {$1:pp}", "Having + third form: having finished, having seen.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-09-05",
    "Today you'll learn to solve a problem at a hotel politely but firmly.",
    [
      "I'm afraid there's a problem with my booking. :: a polite start",
      "Is there any way you could change the date? :: a very polite request",
      "What are my options? :: What can I choose from?",
      "I understand, but we booked it a month ago. :: show respect, then don't give up",
      "Could you put that in writing, please? :: write it down as a proof",
      "Thanks — I really appreciate your help. :: a warm thank you",
    ],
    {
      understand: [
        q("What is the problem?", "Their room was given to other people :: “You've given our room to someone else.”", "The room is dirty :: They haven't seen a room.", "They forgot to book :: They booked it a month ago."),
        q("What does the hotel offer?", "A room in another hotel nearby :: “There's a room at our partner hotel across the street.”", "A discount :: Nobody talks about a discount.", "A room tomorrow :: The partner hotel has a room now."),
        q("What else does Tom get?", "A free taxi :: “Is there any way you could pay for the taxi?” — “Yes, we can do that.”", "A free dinner :: He doesn't ask for that.", "His money back :: He asks about the taxi."),
      ],
      choose: [
        gap("Start politely at the reception.", "I'm ___ there's a problem with my room.", "afraid :: I'm afraid = I'm sorry to say.", "scared :: This is about real fear.", "sorry for :: The phrase is I'm afraid."),
        gap("Ask for something difficult, very politely.", "Is there any way you ___ find us another room?", "could :: Is there any way you could…?", "to :: After you, use could + verb.", "are :: After you, use could + verb."),
        gap("You want to know what you can choose.", "What are my ___?", "options :: options = things you can choose from.", "opinions :: opinions = what you think.", "variants :: In English we say options here."),
        gap("You want the promise on paper.", "Could you put that in ___?", "writing :: put in writing = write it down as a proof.", "written :: The phrase is in writing.", "paper :: The phrase is in writing, or on paper."),
      ],
      build: [
        build("Ask to change your flight.", "Is there|any way|you|could|change|my flight?", "Is there any way you could…"),
        build("Tell the hotel about the noise. One word is extra!", "I'm|afraid|there's|a problem|with|our room.", "a problem with.", { extra: ["in"] }),
        build("Be polite but firm.", "I|understand,|but|I've|already|paid|for|breakfast.", "I understand, but…"),
      ],
      fix: [
        fix("Is there a way to you change the date?", ["Is there any way you could change the date?", "Is there a way you could change the date?"], /\bto you change\b/, "Use could.", "Is there any way you could…?", "questions"),
        fix("What variants do I have?", ["What are my options?", "What options do I have?"], /\bvariants\b/, "Change one word: o…", "options = things you can choose from.", "vocabulary"),
        fix("I very appreciate your help.", ["I really appreciate your help.", "I appreciate your help very much."], /\bvery appreciate\b/, "very doesn't go before a verb.", "really + verb.", "word_order"),
      ],
      talk: [
        talk("You arrive at a hotel at midnight. “Sorry, we don't have your booking.” What do you say?", "Be polite, but explain.", "I'm afraid there's a mistake. I booked the room a month ago, and I have the email here.", 9, /\b(afraid|booked|booking|understand)\b/, "Try: I'm afraid there's a problem. I booked it…"),
        talk("“We're full tonight. I'm very sorry.” Ask for a solution.", "What are my options? Is there any way you could…?", "I understand, but it's midnight. What are my options? Is there any way you could find me another hotel?", 9, /\boptions\b|\bany way\b|\bcould you\b/, "Use: What are my options? Is there any way you could…?", [
          rule(/\bwhat variants\b/i, "what options", "options = things you can choose from.", "vocabulary"),
          rule(/\bany way (?:to )?you (find|give|change|help|call|pay)\b/, "any way you could $1", "Is there any way you could…?", "questions"),
        ]),
        talk("“OK, we'll pay for a taxi and a room next door.” How do you finish?", "Ask for it in writing and say thank you.", "Could you put that in writing, please? Thank you, I really appreciate your help.", 8, /\bwriting\b|\bappreciate\b|\bthank(s)?\b/, "Finish with: Could you put that in writing? I really appreciate your help.", [rule(/\bvery appreciate\b/, "really appreciate", "really + verb.", "word_order")]),
      ],
    },
  ),
  lesson(
    "IN-09-06",
    "Today you'll write a formal letter of complaint that gets an answer.",
    [
      "I am writing to complain about the delay. :: a formal start, without I'm",
      "Having waited for six hours, we missed our connection. :: after we had waited",
      "If your staff had informed us, we would have booked another flight. :: they didn't inform us; staff = the people who work there",
      "I would be grateful if you could refund the cost of the hotel. :: refund = give the money back",
      "I look forward to hearing from you. :: I'm waiting for your answer (formal)",
    ],
    {
      understand: [
        q("What does Tom complain about?", "A late flight and late luggage :: The flight was delayed, and the luggage came two days later.", "A bad hotel :: He paid for a hotel because of the delay.", "Rude staff :: The staff didn't inform them in time."),
        q("What does Tom want?", "The money for the hotel :: “…if you could refund the cost of the hotel.”", "A new suitcase :: The luggage arrived.", "A free flight :: He asks only for the hotel."),
        q("Why does Tom write “Yours faithfully”?", "He doesn't know the person's name :: “Dear Sir or Madam” goes with “Yours faithfully”.", "They're friends :: It's very formal.", "He's angry :: It's just the polite formal ending."),
      ],
      choose: [
        gap("Start a formal letter.", "I ___ to complain about my order.", "am writing :: Formal: the full form, not I'm.", "'m writing :: Good, but too informal for this letter.", "write :: Use am writing for this letter now."),
        gap("Ask for your money back.", "I would be ___ if you could refund the ticket.", "grateful :: grateful = thankful (formal).", "great :: This changes the meaning!", "thanks :: The adjective is grateful."),
        gap("End the letter.", "I look forward to ___ from you.", "hearing :: look forward to + -ing.", "hear :: Here to is followed by -ing.", "be heard :: The phrase is to hearing from you."),
        gap("Add one more problem.", "___, the food was cold.", "Furthermore :: = and also (formal).", "However :: This is for the opposite idea.", "Anyway :: This is informal, and it changes the topic."),
      ],
      build: [
        build("Say why you're writing.", "I|am|writing|to|complain|about|my phone.", "I am writing to complain about…"),
        build("Ask politely for a refund. One word is extra!", "I|would|be|grateful|if|you|could|refund|the ticket.", "would be … if you could …", { extra: ["will"] }),
        build("Write the last line.", "I|look|forward|to|hearing|from|you|soon.", "look forward to + -ing."),
      ],
      fix: [
        fix("I look forward to hear from you.", ["I look forward to hearing from you."], /\bto hear\b/, "Change the form of hear.", "look forward to + -ing.", "verb_form"),
        fix("I will be grateful if you will refund the money.", ["I would be grateful if you could refund the money.", "I would be grateful if you would refund the money."], /\bi will be\b/, "Make both parts more polite.", "I would be grateful if you could…", "tenses"),
        fix("If you had informed us, we would booked another flight.", ["If you had informed us, we would have booked another flight."], /\bwould booked\b/, "One word is missing.", "would have + third form.", "verb_form"),
      ],
      talk: [
        talk("Start your letter: greeting, and why you are writing.", "Dear Sir or Madam, I am writing to complain about… (Invent a problem.)", "Dear Sir or Madam, I am writing to complain about the delay of my train on 5 May.", 11, /\bwriting\b|\bcomplain\b/, "Use the formal start: I am writing to complain about…", [rule(/\bcomplain (?:on|for|of) (the|my|a|your)\b/, "complain about $1", "complain about something.", "prepositions")]),
        talk("Explain what happened because of the problem.", "Having waited…, we… If your staff had…, we would have…", "Having waited for four hours, we missed our plane. If your staff had informed us, we would have taken a bus.", 12, /\bhaving\b|\bif\b|\bfurthermore\b/, "Use a formal sentence: Having waited for…, we…", [rule(/\bif (you|your staff|we) would have\b/i, "if $1 had", "No would after if.", "tenses")]),
        talk("Say what you want, and end the letter.", "I would be grateful if you could… I look forward to… Yours faithfully, …", "I would be grateful if you could refund my ticket. I look forward to hearing from you. Yours faithfully, A. Serik", 12, /\bgrateful\b|\bforward\b/, "Use: I would be grateful if you could… I look forward to hearing from you.", [rule(/\bforward to hear\b/, "forward to hearing", "look forward to + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-R4-01",
    "Today you'll review topics 7–9 at a farewell dinner: food, photos, messages and travel memories.",
    [
      "The beshbarmak is being cooked by my mum. :: right now",
      "I had my photos printed for you. :: a photo shop did it",
      "Grandma asked if you had enjoyed the trip. :: “Did you enjoy the trip?”",
      "Erik suggested going to the Altai next time. :: suggest + -ing",
      "If you'd stayed longer, we could have gone to the Altai. :: but you didn't stay longer",
      "I'll never forget cooking with your grandmother. :: a memory",
    ],
    {
      understand: [
        q("What present is there from Grandma?", "A scarf :: “She told me to give you this scarf.”", "Photos :: Dana had the photos printed.", "Beshbarmak :: Saule is cooking it."),
        q("Did Tom and Ellie go to the Altai?", "No, there wasn't enough time :: “If we'd stayed longer, we could have gone to the Altai.”", "Yes, with Erik :: Erik suggested coming back.", "Yes, by train :: The train went to Turkistan."),
        q("When does Erik want them to come back?", "In winter :: “Erik suggested coming back in winter.”", "Next week :: They're leaving now.", "Never :: He wants to see them again!"),
      ],
      choose: [
        gap("Your dad is making the tea at this moment.", "The tea ___ by my dad.", "is being made :: Now: is being + third form.", "is making :: The tea can't make anything.", "was made :: It's happening now."),
        gap("“Did you like the film?” she asked me.", "She asked ___ I had liked the film.", "if :: A yes / no question: if.", "did :: No did in a reported question.", "that :: that is for statements."),
        gap("You missed the train because you got up late.", "If I'd got up earlier, I ___ the train.", "wouldn't have missed :: The imaginary past result.", "wouldn't miss :: This isn't about the past.", "hadn't missed :: The result needs would have."),
        gap("A task for your guest tomorrow.", "Remember ___ us when you get home!", "to call :: A task: remember to do.", "calling :: This is about a memory.", "call :: remember + to do."),
      ],
      build: [
        build("A specialist cleaned your carpet.", "We|had|our|carpet|cleaned|last|week.", "had + thing + third form.", { also: ["Last week we had our carpet cleaned"] }),
        build("“Let's take a photo,” said Tom. One word is extra!", "Tom|suggested|taking|a photo|before|dinner.", "suggest + -ing.", { extra: ["to take"], keep: true, also: ["Before dinner Tom suggested taking a photo"] }),
        build("Share your best memory with your friends.", "I'll|never|forget|dancing|at|your|wedding.", "A memory: forget + -ing."),
      ],
      fix: [
        fix("The dinner is cooking by my mum.", ["The dinner is being cooked by my mum.", "Dinner is being cooked by my mum."], /\bis cooking\b/, "The dinner isn't the cook!", "is being + third form.", "verb_form"),
        fix("Grandma asked did you enjoy the trip.", ["Grandma asked if you had enjoyed the trip.", "Grandma asked if you enjoyed the trip."], /\bdid you\b/, "It was a yes / no question.", "asked if you had…", "questions"),
        fix("Erik suggested us to come back in winter.", ["Erik suggested coming back in winter.", "Erik suggested that we come back in winter."], /\bsuggested us\b/, "suggest doesn't take a person + to.", "suggest + -ing.", "verb_form"),
      ],
      talk: [
        talk("You're at the farewell dinner. Tell the guests about the food and the photos.", "… is being… I had…", "The lagman is being cooked by my dad. And look, I had our best photos printed for you!", 10, /\bbeing\b|\bhad (my|our|the|some)\b/, "Use both: The … is being cooked by… I had our photos printed."),
        talk("What did your family say or ask about the guests?", "My mum asked if… My brother suggested…", "My mum asked if you had liked the mountains, and my brother suggested going to the lake next year.", 10, /\b(asked|suggested|said|told|offered)\b/, "Pass it on: My mum asked if you had…", [rule(/\basked did you\b/, "asked if you had …", "A yes / no question: asked if.", "questions"), rule(/\bsuggested (?:us|you|me) to (\w+)/, "suggested {$1:ing}", "suggest + -ing.", "verb_form")]),
        talk("What will you never forget about the trip, and what would you have done with more time?", "I'll never forget …ing. If we'd had more time, …", "I'll never forget riding a horse in the steppe. If we'd had more time, we would have gone to Turkistan.", 12, /\bforget\b|\bwould have\b|\bcould have\b/, "Use both: I'll never forget …ing. If we'd had more time, we would have…"),
      ],
    },
  ),
  lesson(
    "IN-R5-01",
    "Today you'll look back at the whole course and talk about your year in English.",
    [
      "A year ago I couldn't follow films in English, but now I can understand most of them. :: then and now",
      "I've been studying English for over a year now. :: started before, still going on",
      "I used to translate every word, but I've got used to thinking in English. :: an old habit and a new one",
      "If I hadn't started this course, I wouldn't have got my new job. :: but I started, and I got it",
      "I wish I'd started earlier. :: a small regret",
      "By next summer I'll have read my first book in English. :: finished before summer",
    ],
    {
      understand: [
        q("What was hard for Dana a year ago?", "Speaking on the phone in English :: “A year ago I was afraid to speak on the phone in English.”", "Working with Erik :: She has worked with him for over a year.", "Living in Manchester :: She met Ellie there."),
        q("How has her thinking changed?", "She doesn't translate every word now :: “I've got used to thinking in English.”", "She translates faster :: She used to translate, but not now.", "She thinks only in Korean :: She calls clients in Korea, in English."),
        q("What is Dana sorry about?", "She began her master's too late :: “I wish I'd started my master's earlier.”", "She went to Manchester :: She's happy about that.", "She met Ellie :: They're good friends."),
      ],
      choose: [
        gap("You started in January and still study.", "I ___ English since January.", "'ve been studying :: From January until now.", "study :: With since: have been + -ing.", "studied :: This means it's finished."),
        gap("Your new habit: you think in English, and it isn't hard now.", "I've got used to ___ in English.", "thinking :: get used to + -ing.", "think :: “used to think” is about an old habit.", "thought :: get used to + -ing."),
        gap("You started late, and you're sorry.", "I wish I ___ earlier.", "'d started :: A regret about the past: had + third form.", "started :: For a past regret: had started.", "would start :: Not for a past regret."),
        gap("Your goal: 1,000 new words before December.", "By December I ___ 1,000 new words.", "'ll have learned :: Finished before December.", "'ll be learning :: This means you're still in the middle.", "learn :: by + future time: will have + third form."),
      ],
      build: [
        build("Compare your English then and now.", "I|used to|be|shy,|but|now|I|speak|a lot.", "I used to…, but now…"),
        build("Say how the course changed your life.", "If|I|hadn't|learned|English,|I|wouldn't|have|met|you.", "If I hadn't…, I wouldn't have…", { also: ["I wouldn't have met you if I hadn't learned English"] }),
        build("Set a goal for the summer. One word is extra!", "By the summer|I'll|have|watched|ten|films|in English.", "will have + third form.", { extra: ["watch"], also: ["I'll have watched ten films in English by the summer"] }),
      ],
      fix: [
        fix("I study English for one year.", ["I've been studying English for one year.", "I have been studying English for one year.", "I've been studying English for a year.", "I have studied English for one year."], /\bi study\b/, "You started a year ago and still study.", "have been + -ing + for.", "tenses"),
        fix("I've got used to think in English.", ["I've got used to thinking in English."], /\bto think\b/, "Change the form of think.", "get used to + -ing.", "verb_form"),
        fix("If I didn't start this course last year, I wouldn't have got the job.", ["If I hadn't started this course last year, I wouldn't have got the job."], /\bif i did not\b/, "It's about last year.", "If + had + third form.", "tenses"),
      ],
      talk: [
        talk("Welcome to the last episode! What couldn't you do in English a year ago, and what can you do now?", "A year ago I couldn't…, but now I can…", "A year ago I couldn't talk on the phone in English, but now I can call hotels and ask questions.", 11, /\bcould not\b|\bused to\b|\bcan\b/, "Compare: A year ago I couldn't…, but now I can…", [
          rule(/\bI study English (for|since)\b/, "I've been studying English $1", "It started in the past and is still going on.", "tenses"),
          rule(/\bgot used to (think|speak|read|listen|watch)\b/, "got used to {$1:ing}", "get used to + -ing.", "verb_form"),
        ]),
        talk("What would have been different without English? Any regrets?", "If I hadn't…, I wouldn't have… I wish I'd…", "If I hadn't studied English, I wouldn't have got my new job. I wish I'd started earlier!", 10, /\bwish\b|\bhad not\b|\bwould not have\b/, "Imagine it: If I hadn't…, I wouldn't have…", [rule(/\bif I didn't (start|learn|study|come|meet)\b/i, "if I hadn't {$1:pp}", "It's about the past: if I hadn't + third form.", "tenses")]),
        talk("What will you have done by this time next year?", "By next year I'll have…", "By next year I'll have read three books in English and passed an exam.", 8, /\bwill have\b/, "Set a goal: By next summer I'll have…"),
      ],
    },
  ),
];
