import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 9 «Money and Things», Reviews 4 and 5. */
export const UP_09 = [
  lesson(
    "UP-09-01",
    "Today you'll learn to talk about shopping and money: bargains, rip-offs and tight budgets.",
    [
      "I can't afford a new phone at the moment. :: I don't have enough money for it",
      "I'm on a tight budget this month. :: I have little money to spend",
      "I splashed out on a good winter coat. :: spent a lot on something nice",
      "It was a real bargain. :: good and cheap; the opposite: a rip-off",
      "I'd like a refund, please — it doesn't fit. :: refund = money back",
      "I tend to shop around before buying anything big. :: compare prices in different shops",
    ],
    {
      understand: [
        q("What did Dana get cheaply?", "A jacket :: “It was a real bargain at the bazaar!”", "A winter coat :: That was Ellie's, and it was expensive.", "Shoes :: The shoes were a rip-off."),
        q("What is wrong with the shoes?", "They don't fit and look different from the photo :: “They don't fit and they look nothing like the photo.”", "They never arrived :: They arrived, but they don't fit.", "They're too warm :: She doesn't say that."),
        q("What does Ellie advise?", "To compare shops first :: “Next time, shop around first.”", "To buy more online :: She says shop around.", "To borrow money :: She doesn't say that."),
      ],
      choose: [
        gap("You don't have enough money.", "I can't ___ to eat out every day.", "afford :: can't afford = not enough money.", "allow :: allow = give permission.", "let :: let = give permission."),
        gap("The coat costs 200 and is worth 20.", "What a ___!", "rip-off :: = much too expensive.", "bargain :: = good and cheap.", "refund :: = money back."),
        gap("You spent a lot on something special.", "We splashed out ___ a holiday in Japan.", "on :: splash out on something.", "for :: The preposition is on.", "in :: The preposition is on."),
        gap("The kettle doesn't work. You want your money back.", "I'd like a ___, please.", "refund :: = money back.", "discount :: = a lower price.", "receipt :: = the paper from the shop."),
      ],
      build: [
        build("Explain why you aren't going to the restaurant.", "I'm|on|a|tight|budget|this|month.", "on a tight budget.", { also: ["This month I'm on a tight budget"] }),
        build("Return a T-shirt. One word is extra!", "I'd|like|a refund|because|it's|too|small.", "I'd like a refund.", { extra: ["discount"] }),
        build("Give advice about buying a laptop.", "You|should|shop|around|before|buying|a laptop.", "before + -ing.", { also: ["Before buying a laptop you should shop around"] }),
      ],
      fix: [
        fix("I can't allow myself a new phone. It's too expensive.", ["I can't afford a new phone. It's too expensive.", "I cannot afford a new phone. It's too expensive."], /\ballow\b/, "It's about money. Which verb?", "can't afford something.", "vocabulary"),
        fix("I splashed out for a new sofa.", ["I splashed out on a new sofa."], /\bout for\b/, "Change the preposition.", "splash out on something.", "prepositions"),
        fix("I always compare prices before buy something big.", ["I always compare prices before buying something big.", "I always compare prices before I buy something big."], /\bbefore buy\b/, "Change the form after before.", "before + -ing.", "verb_form"),
      ],
      talk: [
        talk("What was your best bargain, or your worst rip-off?", "It was a real bargain / rip-off, because…", "My best bargain was a leather bag from the bazaar. It cost almost nothing, and I've used it for six years.", 13, /\bbargain\b|\brip off\b|\bcheap\b|\bexpensive\b/, "Use one of these: a real bargain / a rip-off."),
        talk("When did you last splash out on something? Was it worth it?", "I splashed out on…", "I splashed out on good headphones last year. They were worth it, because I use them every day.", 12, /\bsplash(ed)? out\b/, "Use the phrase: I splashed out on…", [rule(/\bsplash(ed)? out (?:for|in|at) (a|an|the|my|some)\b/, "splash$1 out on $2", "splash out on something.", "prepositions")]),
        talk("How do you save money when you're on a tight budget?", "I tend to… I can't afford…", "I tend to cook at home and walk more. I can't afford taxis when I'm on a tight budget.", 12, /\bbudget\b|\bafford\b|\btend to\b|\bsave\b/, "Say what you usually do: I tend to…", [rule(/\bcan't allow (?:myself|ourselves) (a|an|to|the|new)\b/, "can't afford $1", "can't afford something.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "UP-09-02",
    "Today you'll learn to put one part of the sentence in the spotlight: It was Erik who…, What annoys me is…",
    [
      "It was Erik who found the cheap flights. :: Erik, not somebody else",
      "It's the quality that matters, not the price. :: matters = is important",
      "What I really like is shopping at the bazaar. :: stronger than “I like shopping”; no extra it",
      "What annoys me is when adverts follow me online. :: advert = something that tries to sell",
      "All I want is a phone that works. :: only this, nothing more",
      "One thing I really can't stand is queuing. :: can't stand = hate; queue = wait in a line",
    ],
    {
      understand: [
        q("Who found the flights?", "Erik :: “It was Erik who found the cheap flights.”", "Zarina :: “I just said yes.”", "Timur :: He thought it was Zarina."),
        q("What annoys Zarina about shopping online?", "The adverts :: “What annoys me is when adverts follow me everywhere.”", "The prices :: She talks about adverts.", "The delivery :: She talks about adverts."),
        q("What phone does she want?", "Any good one that works :: “All I want is a phone that works!”", "A famous brand :: “…not the brand.”", "The cheapest one :: Quality matters to her."),
      ],
      choose: [
        gap("Not Dana. Sam did it!", "It was Sam ___ paid for dinner.", "who :: It was + person + who.", "he :: It was Sam who…", "which :: which is for things."),
        gap("Name the main thing you like.", "What I love ___ the silence.", "is :: What I love is…", "it is :: No extra it.", "are :: What I love is…"),
        gap("You want only sleep.", "___ I need is sleep.", "All :: All I need is = only this.", "Only :: The pattern is All I need is…", "Everything what :: The pattern is All I need is…"),
        gap("You hate long lines in shops.", "One thing I can't stand is ___ in line.", "standing :: can't stand is + -ing.", "stood :: We need -ing.", "for stand :: We need -ing."),
      ],
      build: [
        build("Correct your friend: your mum cooked, not you.", "It|was|my mum|who|made|the soup.", "It was + person + who."),
        build("Say what you hate about airports. One word is extra!", "What|I|hate|is|waiting|for|my bags.", "What I hate is + -ing.", { extra: ["it"] }),
        build("Say what is really important in a job.", "It's|the people|that|matter,|not|the money.", "It's … that matter, not …"),
      ],
      fix: [
        fix("It was Erik, he found the flights.", ["It was Erik who found the flights.", "It was Erik that found the flights."], /\berik he\b/, "Change one word.", "It was Erik who…", "pronouns"),
        fix("What I really like it is the bazaar.", ["What I really like is the bazaar."], /\blike it is\b/, "One word is extra.", "What I really like is…", "word_order"),
        fix("All what I want is a quiet evening.", ["All I want is a quiet evening.", "All that I want is a quiet evening."], /\ball what\b/, "One word is extra.", "All I want is…", "pronouns"),
      ],
      talk: [
        talk("What annoys you most about shops, online or offline?", "What annoys me is…", "What annoys me is when an assistant follows me around the shop and asks questions.", 10, /\bwhat (really )?(annoys|bothers|irritates|i (hate|dislike|do not like|can not stand))\b|\bone thing\b/, "Start with: What annoys me is…", [
          rule(/\b(What (?:annoys me|I (?:really )?(?:like|love|hate|want|need))(?: most)?) it is\b/i, "$1 is", "No extra it: What I like is…", "word_order"),
          rule(/\bAll what I (want|need)\b/i, "All I $1", "All I want is…", "pronouns"),
        ]),
        talk("Who in your life helped you with an important choice? Put them in the spotlight.", "It was … who…", "It was my school teacher who told me to study languages, and I'm still grateful.", 10, /\bit was\b.*\b(who|that)\b/, "Use the pattern: It was … who…", [rule(/\b(It was (?:my )?\w+(?: \w+)?), (?:he|she) (\w+ed|told|gave|found|said)\b/i, "$1 who $2", "It was … who…", "pronouns")]),
        talk("What really matters to you when you buy something expensive?", "It's … that matters, not…", "It's the quality that matters to me, not the brand. All I want is a thing that lasts.", 13, /\bmatters?\b|\ball i\b/, "Use the pattern: It's the … that matters, not the…"),
      ],
    },
  ),
  lesson(
    "UP-09-03",
    "Today you'll learn to argue politely about ideas: facts, opinions and sources.",
    [
      "The fact is that we buy more than we need. :: this is the truth",
      "According to the article, people throw away a lot of food. :: the article says so",
      "As far as I'm concerned, it's a good idea. :: in my opinion",
      "It seems to me that people buy things to feel better. :: I think (soft)",
      "There's no denying that it saves money. :: nobody can say it isn't true",
      "That's a matter of opinion. :: people can think differently about it",
    ],
    {
      understand: [
        q("What was Sam's experiment?", "He bought nothing new for a month :: “I didn't buy anything new for thirty days.”", "He bought only bikes :: He bought one second-hand bike.", "He sold all his things :: He just didn't buy new ones."),
        q("Why does Dana say “Seriously?”", "Sam bought a bike that month :: “According to your blog, you bought a second-hand bike.”", "She doesn't read his blog :: She does!", "A month is too short :: She thinks it's a bit extreme."),
        q("What does Dana think of the idea?", "It saves money, but it's a bit extreme :: “There's no denying that it saves money. But… it's a bit extreme.”", "It's perfect :: She might do it for a week.", "It's useless :: It saves money, she says."),
      ],
      choose: [
        gap("Name your source.", "___ to the BBC, sales have fallen.", "According :: according to + source.", "Regarding :: regarding = about.", "Depending :: depending on = it changes with."),
        gap("Give your opinion.", "As ___ as I'm concerned, it's too expensive.", "far :: As far as I'm concerned = in my opinion.", "long :: as long as = only if.", "well :: as well as = and also."),
        gap("Nobody can say it isn't true.", "There's no ___ that he's talented.", "denying :: There's no denying that…", "deny :: There's no + -ing.", "denied :: There's no + -ing."),
        gap("You both have different views. Be polite.", "That's a ___ of opinion.", "matter :: a matter of opinion = people think differently.", "thing :: The phrase is a matter of opinion.", "fact :: A fact isn't an opinion!"),
      ],
      build: [
        build("Give a source about sleep.", "According|to|doctors,|adults|need|eight|hours.", "According to + source."),
        build("Admit that the city is beautiful. One word is extra!", "There's|no|denying|that|the city|is|beautiful.", "There's no denying that…", { extra: ["deny"] }),
        build("Give a soft opinion.", "It|seems|to|me|that|we|need|less.", "It seems to me that…"),
      ],
      fix: [
        fix("As for me concerned, it's a great idea.", ["As far as I'm concerned, it's a great idea.", "As far as I am concerned, it's a great idea."], /\bas for me concerned\b/, "The phrase is fixed: As far as…", "As far as I'm concerned, …", "vocabulary"),
        fix("According to me, people buy too much.", ["In my opinion, people buy too much.", "As far as I'm concerned, people buy too much.", "I think people buy too much."], /\baccording to me\b/, "according to is for other people. For yourself: In my…", "According to + another source; in my opinion.", "vocabulary"),
        fix("There's no deny that it helps.", ["There's no denying that it helps.", "There is no denying that it helps."], /\bno deny\b/, "Change the form.", "There's no denying that…", "verb_form"),
      ],
      talk: [
        talk("Could you live for a month without buying anything new? Give your opinion.", "As far as I'm concerned, …", "As far as I'm concerned, a month is easy. I already have everything, and I can borrow books.", 12, /\bconcerned\b|\bopinion\b|\bseems\b|\bthink\b/, "Start with: As far as I'm concerned, …", [
          rule(/\baccording to me\b/i, "in my opinion", "according to + another source; in my opinion.", "vocabulary"),
          rule(/\bas for me concerned\b/i, "as far as I'm concerned", "As far as I'm concerned, …", "vocabulary"),
        ]),
        talk("What have you read or heard about shopping, money or food waste? Name the source.", "According to…, …", "According to a report I read, many families throw away bread every single day.", 10, /\baccording to\b/, "Name your source: According to…, …"),
        talk("Somebody says: “Money makes people happy.” Agree with one part, then disagree.", "There's no denying that…, but it seems to me that…", "There's no denying that money makes life easier, but it seems to me that friends make it happier.", 13, /\bno denying\b|\bseems to me\b|\bmatter of opinion\b/, "Use both: There's no denying that…, but it seems to me that…"),
      ],
    },
  ),
  lesson(
    "UP-09-04",
    "Today you'll learn to join ideas like a good writer: having saved…, despite…, made by hand…",
    [
      "Having saved for months, Dana finally bought a laptop. :: first she saved, then she bought",
      "Despite the price, she bought it. :: despite + noun, no of",
      "Although it was expensive, it was worth it. :: although + subject + verb",
      "Due to high demand, it sold out. :: because of; demand = many people want it; sold out = none left",
      "Made by hand, these bowls are unique. :: they are made by hand, so…",
      "Whereas my brother spends everything, I save. :: whereas = but (contrast)",
    ],
    {
      understand: [
        q("Why are Gulnar's bowls special?", "People make them by hand :: “Made by hand, they're unique.”", "They're very old :: She talks about how they're made.", "They're the cheapest :: Nobody says that."),
        q("How could Dana buy the laptop?", "She put money aside for months :: “Having saved for months, I finally bought a laptop.”", "Timur gave it to her :: Timur spends everything on gadgets.", "It was on sale :: It was expensive."),
        q("How are Dana and Timur different?", "He spends, she saves :: “Whereas your brother spends everything on gadgets, you save.”", "She spends, he saves :: It's the other way round.", "They're the same :: whereas shows a contrast."),
      ],
      choose: [
        gap("It rained, but we went.", "___ the rain, we went for a walk.", "Despite :: despite + noun.", "Although :: although + subject + verb.", "Despite of :: No of after despite."),
        gap("First you finished work, then you went home.", "___ work, I went home.", "Having finished :: First action: having + third form.", "Have finished :: We need having.", "Having finish :: having + third form."),
        gap("The reason: bad weather.", "___ bad weather, the flight was cancelled.", "Due to :: = because of.", "Because :: because + subject + verb.", "Despite :: This means the opposite."),
        gap("They were built in 1890.", "___ in 1890, the houses are still strong.", "Built :: = they were built. Passive meaning.", "Building :: The houses didn't build anything!", "Having build :: The form is wrong."),
      ],
      build: [
        build("You trained for a year, then won.", "Having|trained|for a year,|she|won|the race.", "Having + third form, then the main action."),
        build("Tickets are gone because many people wanted them. One word is extra!", "Due|to|high|demand,|the tickets|sold out.", "due to + noun.", { extra: ["because"], also: ["The tickets sold out due to high demand"] }),
        build("Contrast two sisters.", "Whereas|Aigul|loves|parties,|her sister|prefers|books.", "Whereas …, …", { keep: true, also: ["Her sister prefers books whereas Aigul loves parties"] }),
      ],
      fix: [
        fix("Despite of the price, I bought it.", ["Despite the price, I bought it.", "In spite of the price, I bought it."], /\bdespite of\b/, "One word is extra.", "despite + noun; in spite of + noun.", "prepositions"),
        fix("Although it was expensive, but it was worth it.", ["Although it was expensive, it was worth it.", "It was expensive, but it was worth it."], /^although.*\bbut\b/, "One linking word is enough.", "Although …, … (no but).", "word_order"),
        fix("Having save for a year, we went to Italy.", ["Having saved for a year, we went to Italy."], /\bhaving save\b/, "Use the third form.", "Having + third form.", "verb_form"),
      ],
      talk: [
        talk("What did you save, wait or work for? What happened in the end?", "Having saved / waited / worked for…, I finally…", "Having saved for a year, I finally bought a piano, and now I play every evening.", 11, /\bhaving \w+/, "Start with: Having saved for…, I finally…", [
          rule(/\bHaving (save|work|wait|finish|learn|study|train)\b(?! to\b)/i, "Having {$1:pp}", "Having + third form.", "verb_form"),
        ]),
        talk("What did you buy or do despite a problem?", "Despite…, I… / Although…, …", "Despite the terrible weather, we had the picnic, and it was the funniest day of the year.", 11, /\bdespite\b|\balthough\b|\bin spite of\b/, "Start with: Despite the…, …", [
          rule(/\bdespite of\b/i, "despite", "despite + noun, no of.", "prepositions"),
          rule(/\b(although) ([^.,]+), but\b/i, "$1 $2,", "although without but.", "word_order"),
        ]),
        talk("Compare how you and someone close to you spend money.", "Whereas…, I…", "Whereas my husband buys tools he never uses, I spend my money on travelling.", 10, /\bwhereas\b|\bwhile\b/, "Contrast: Whereas my brother…, I…"),
      ],
    },
  ),
  lesson(
    "UP-09-05",
    "Today you'll learn to discuss a choice softly: I'd be inclined to…, I suppose…, whichever we choose…",
    [
      "I'd be inclined to go for the book. :: a soft “I would choose”",
      "I suppose the scarf might be a bit too personal. :: I think, but I'm not sure",
      "The reason I'd go for the cooking class is that it's an experience. :: the reason is that…",
      "Personally, I tend to think that experiences are better than things. :: tend to = usually",
      "I'm not entirely sure, but I think she'd prefer something useful. :: entirely = 100%",
      "Whichever we choose, she'll love it. :: it doesn't matter which one",
    ],
    {
      understand: [
        q("Which present does Dana prefer?", "The cooking class :: “I'd be inclined to go for the cooking class.”", "The scarf :: Ellie thinks it's too personal.", "The plant :: Nobody chooses it."),
        q("Why does she prefer it?", "It's an experience, not a thing :: “Experiences are better than things.”", "It's the cheapest :: Nobody talks about money.", "Madina can't cook :: Nobody says that."),
        q("What worries Ellie about it?", "Madina has little free time :: “She has no time after shifts…”", "Madina hates cooking :: She only talks about time.", "It's too personal :: That was about the scarf."),
      ],
      choose: [
        gap("Give a soft opinion.", "I'd be ___ to wait a week.", "inclined :: I'd be inclined to = I would probably.", "including :: This means together with.", "inclining :: The form is inclined."),
        gap("Give the reason.", "The reason I like it is ___ it's simple.", "that :: the reason is that…", "because :: In careful English: the reason is that…", "why :: the reason is that…"),
        gap("Any of the three hotels is fine.", "___ we choose, we'll have fun.", "Whichever :: = it doesn't matter which.", "Which :: which asks a question.", "However :: = but, or in any way."),
        gap("You aren't 100% sure.", "I'm not ___ sure, but I think it's on Friday.", "entirely :: not entirely sure = a little unsure.", "very much :: very much doesn't go before sure.", "hardly :: Two negatives: this doesn't work."),
      ],
      build: [
        build("Give a soft opinion about the date.", "I|suppose|Friday|might|be|a bit|too|late.", "I suppose … might be…"),
        build("Recommend the train softly. One word is extra!", "I'd|be|inclined|to|take|the train.", "be inclined to + verb.", { extra: ["taking"] }),
        build("Calm your partner about the choice.", "Whichever|film|we|choose,|the kids|will|enjoy|it.", "Whichever + noun…", { also: ["The kids will enjoy it whichever film we choose"] }),
      ],
      fix: [
        fix("The reason I'd go for the class is because it's fun.", ["The reason I'd go for the class is that it's fun.", "The reason I would go for the class is that it's fun."], /\bis because\b/, "Change one word after is.", "The reason … is that…", "vocabulary"),
        fix("I'd be inclined choosing the book.", ["I'd be inclined to choose the book.", "I would be inclined to choose the book."], /\binclined choosing\b/, "Change the form after inclined.", "be inclined to do.", "verb_form"),
        fix("I tend thinking that experiences are better.", ["I tend to think that experiences are better."], /\btend thinking\b/, "Change the form after tend.", "tend to do.", "verb_form"),
      ],
      talk: [
        talk("Your friend's birthday is soon: a book, a scarf, a cooking class or a plant? Give a soft opinion.", "I'd be inclined to go for…", "I'd be inclined to go for the plant, because she has just moved into a new flat.", 11, /\binclined\b|\bgo for\b|\bchoose\b/, "Be soft: I'd be inclined to go for…", [
          rule(/\binclined (?:for|on) (\w+ing)\b/, "inclined to …", "be inclined to do.", "verb_form"),
          rule(/\breason (I'd go for [^.]*? )is because\b/, "reason $1is that", "The reason … is that…", "vocabulary"),
        ]),
        talk("Which option isn't so good? Say it politely.", "I suppose … might be a bit too…", "I suppose the scarf might be a bit too personal, and I don't know her favourite colour.", 11, /\bsuppose\b|\bmight\b|\bnot entirely\b/, "Say it softly: I suppose … might be a bit too…"),
        talk("Things or experiences: which presents are better?", "Personally, I tend to think that…", "Personally, I tend to think that experiences are better, because you remember them for years.", 11, /\btend to\b|\bpersonally\b/, "Start with: Personally, I tend to think that…", [rule(/\btend (think|prefer|buy|give|choose)\b/, "tend to $1", "tend to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-09-06",
    "Today you'll write a letter to a newspaper: respond, agree, explain in other words and urge people to act.",
    [
      "I am writing in response to your article about advertising. :: in response to = as an answer to",
      "I strongly agree with the view that children see too many adverts. :: view = opinion",
      "To put it another way, children can't always tell an advert from a video. :: in other words; tell A from B = see the difference",
      "Many parents feel that they have little control. :: many people think so",
      "This is not to say that all advertising is bad. :: I don't mean that",
      "I would urge your readers to talk to their children about adverts. :: urge = ask strongly",
    ],
    {
      understand: [
        q("Why is Saule writing?", "To answer an article about adverts :: “I am writing in response to your article about advertising.”", "To sell something :: She's a teacher with an opinion.", "To complain about Aliya :: Aliya asked her to write."),
        q("What is the danger for children?", "They don't always see that it's an advert :: “They can't always tell an advert from a video.”", "They watch too few videos :: They see too many adverts.", "They can't read :: She doesn't say that."),
        q("Does Saule think that all adverts are bad?", "No :: “This is not to say that all advertising is bad.”", "Yes :: She says the opposite.", "She doesn't know :: She's clear about it."),
      ],
      choose: [
        gap("Open your letter.", "I am writing in response ___ your article.", "to :: in response to something.", "on :: The preposition is to.", "for :: The preposition is to."),
        gap("Say how much you agree.", "I ___ agree with this view.", "strongly :: strongly agree.", "heavily :: It rains heavily, but we strongly agree.", "hardly :: hardly = almost not!"),
        gap("The twins look the same.", "I can't tell Aida ___ Aisha.", "from :: tell A from B = see the difference.", "of :: tell A from B.", "with :: tell A from B."),
        gap("Ask people strongly.", "I would urge parents ___ more time with their children.", "to spend :: urge + person + to do.", "spending :: urge + person + to do.", "spend :: The word to is missing."),
      ],
      build: [
        build("Agree with an opinion in a letter.", "I|strongly|agree|with|the view|that|schools|need|gardens.", "agree with the view that…"),
        build("Say it in other words. One word is extra!", "To|put|it|another|way,|we|need|more|time.", "To put it another way, …", { extra: ["other"] }),
        build("Ask readers to act.", "I|would|urge|your|readers|to|use|less|plastic.", "urge + person + to do."),
      ],
      fix: [
        fix("I am agree with your article.", ["I agree with your article.", "I strongly agree with your article."], /\bam agree\b/, "One word is extra.", "I agree, without am.", "verb_form"),
        fix("I am writing in response on your article.", ["I am writing in response to your article."], /\bresponse on\b/, "Change the preposition.", "in response to something.", "prepositions"),
        fix("I would urge parents that they talk to their children.", ["I would urge parents to talk to their children."], /\bparents that they\b/, "Make it shorter: person + to do.", "urge someone to do something.", "verb_form"),
      ],
      talk: [
        talk("A newspaper has written: “Children should not have phones before 14.” Start your letter.", "I am writing in response to… I strongly agree / disagree with the view that…", "I am writing in response to your article about phones. I strongly disagree with the view that children need no phones at all.", 17, /\bin response to\b|\bagree\b|\bdisagree\b/, "Open it: I am writing in response to… I strongly agree with the view that…", [
          rule(/\bI(?:'m| am) (dis)?agree\b/, "I $1agree", "I agree, without am.", "verb_form"),
          rule(/\bin response (?:on|for|of) /, "in response to ", "in response to something.", "prepositions"),
        ]),
        talk("Explain your idea in other words, and show that you're fair.", "To put it another way, … This is not to say that…", "To put it another way, a phone keeps a child safe. This is not to say that they should have it all day.", 15, /\banother way\b|\bnot to say\b/, "Use both: To put it another way, … This is not to say that…"),
        talk("Ask the readers to do something.", "I would urge your readers to…", "I would urge your readers to agree on clear rules with their children, and to follow them too.", 11, /\burge\b/, "Finish strongly: I would urge your readers to…", [rule(/\burge (parents|readers|your readers|people|everyone|teachers) (talk|think|use|stop|try|help|be|spend)\b/, "urge $1 to $2", "urge someone to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-R4-01",
    "Today you'll review topics 7–9 at Sam's story night: reporting verbs, conditions and strong sentences.",
    [
      "Erik denied making the story up. :: said “I didn't make it up”",
      "Aliya told me she'd checked every fact. :: “I checked every fact”",
      "Unless you check the source, you can't be sure. :: if you don't check",
      "If I hadn't met you all, I wouldn't be writing this book now. :: past condition → now",
      "It was Grandma who gave me the idea. :: Grandma, not somebody else",
      "Despite the snow, everyone came. :: despite + noun",
    ],
    {
      understand: [
        q("Who gave Sam the idea for the book?", "Gulnar :: “It was Grandma Gulnar who gave me the idea for this book.”", "Erik :: Erik gave him the leopard story.", "Aliya :: She checked the facts."),
        q("What does Erik finally admit?", "It was a big cat :: “OK, OK — it was a big cat.”", "He wrote the book :: Sam did.", "He took the photo :: No, he only admits it was a cat."),
        q("Was the weather good?", "No, it was snowing :: “Despite the snow, everyone came.”", "Yes, sunny :: There was snow.", "We don't know :: Sam mentions the snow."),
      ],
      choose: [
        gap("“I didn't eat it!”", "He denied ___ the cake.", "eating :: deny + -ing.", "to eat :: deny + -ing.", "that eat :: deny + -ing."),
        gap("If you don't write it down, you'll forget.", "You'll forget ___ you write it down.", "unless :: = if you don't.", "if :: This changes the meaning.", "despite :: despite + noun."),
        gap("You took the course. Now you speak well.", "If I hadn't taken the course, I ___ so well now.", "wouldn't speak :: The result is now.", "wouldn't have spoken :: This is a result in the past.", "don't speak :: We need would."),
        gap("It was cold, but they swam.", "___ the cold, they went swimming.", "Despite :: despite + noun.", "Although :: although + subject + verb.", "Because of :: This gives a reason, not a contrast."),
      ],
      build: [
        build("Thank the right person: Dana organised it.", "It|was|Dana|who|organised|the whole|evening.", "It was + person + who."),
        build("Your son said: “I finished my homework.” One word is extra!", "My son|told|me|he'd|finished|his|homework.", "told me he had + third form.", { extra: ["said"] }),
        build("Give a warning about the tickets.", "Unless|we|book|today,|there|won't be|any|seats.", "unless + positive verb.", { also: ["There won't be any seats unless we book today"] }),
      ],
      fix: [
        fix("Unless you don't check it, you can't be sure.", ["Unless you check it, you can't be sure.", "If you don't check it, you can't be sure."], /\bunless you do not\b/, "unless is already negative.", "unless = if … not.", "negation"),
        fix("Despite of the snow, everyone came.", ["Despite the snow, everyone came.", "In spite of the snow, everyone came."], /\bdespite of\b/, "One word is extra.", "despite + noun.", "prepositions"),
        fix("He denied to make the story up.", ["He denied making the story up."], /\bdenied to\b/, "Change the form after denied.", "deny + -ing.", "verb_form"),
      ],
      talk: [
        talk("You're at a story night. Tell a short story about someone who denied or admitted something.", "… denied …ing. Later … admitted …ing.", "My brother denied losing my keys. A month later he admitted dropping them in the river!", 12, /\b(denied|admitted)\b/, "Use both: … denied …ing. Later he admitted …ing.", [rule(/\b(denied|admitted) to (?!\w+ing\b|the\b|my\b|me\b|us\b|him\b|her\b|his\b)(\w+)/, "$1 {$2:ing}", "deny / admit + -ing.", "verb_form")]),
        talk("Thank someone who changed your life. How would it be different now?", "It was … who… If I hadn't…", "It was my aunt who taught me to read. If I hadn't met books so early, I wouldn't be a writer now.", 15, /\bit was\b|\bif i had not\b/, "Use both: It was … who… If I hadn't…, I wouldn't… now."),
        talk("What advice would you give to a person who shares every story online?", "Unless you…, …", "Unless you know the source, don't share it. A photo can be real and the story can still be false.", 13, /\bunless\b|\bsource\b/, "Start with: Unless you check…, …", [rule(/\bunless you (?:don't|do not) (?!want|like|mind|need)(\w+)/i, "unless you $1", "unless is already negative.", "negation")]),
      ],
    },
  ),
  lesson(
    "UP-R5-01",
    "Today you'll review the whole level in a job interview: your past, your future and your strong sides.",
    [
      "I'd been working as a nurse for five years before I decided to change careers. :: how long, before a past moment",
      "By next summer, I'll have been learning English for three years. :: how long, up to a future moment",
      "Not only have I improved my English, but I've also made friends abroad. :: Not only first → question word order",
      "I work well under pressure — for example, when our tour bus broke down. :: a strong side + an example",
      "If I hadn't taken this course, I wouldn't be able to do this interview now. :: past condition → now",
      "What I'm most proud of is giving my first presentation in English. :: proud of; no extra it",
    ],
    {
      understand: [
        q("What did Dana do before the tour company?", "She studied tourism :: “I'd been studying tourism for four years.”", "She worked as a nurse :: That's only an example phrase.", "She was a driver :: The bus broke down on a tour."),
        q("How does she show that she works well under pressure?", "She tells about the broken bus :: “When our tour bus broke down near Charyn… nobody panicked.”", "She says it three times :: She gives a real example.", "She shows a certificate :: She tells a story."),
        q("What has English given her besides the language?", "Friends in other countries :: “I've also made friends abroad.”", "A new flat :: Nobody says that.", "A free trip :: Nobody says that."),
      ],
      choose: [
        gap("You worked there 2015–2020, then you left.", "I ___ there for five years when I left.", "had been working :: How long, up to a past moment.", "have been working :: You don't work there now.", "am working :: You left."),
        gap("You started in May 2024. It's about May 2027.", "By May I ___ here for three years.", "'ll have been working :: How long, up to a future moment.", "'ll be working :: For how long: will have been.", "work :: by + future time: will have been."),
        gap("Two strong sides.", "Not only ___ French, but I also teach it.", "do I speak :: Not only first → question word order.", "I speak :: The verb must come first.", "I do speak :: The order is do I speak."),
        gap("Name your best moment.", "What I'm most proud of ___ my first book.", "is :: What … is…", "it is :: No extra it.", "are :: What … is…"),
      ],
      build: [
        build("Tell about your experience before the change.", "I'd|been|teaching|for|ten years|before|I|moved.", "had been + -ing + for."),
        build("Name two achievements. One word is extra!", "Not only|did|I|pass,|but|I|also|won|a prize.", "Not only did I + base form.", { extra: ["passed"] }),
        build("Name your proudest moment.", "What|I'm|most|proud|of|is|my|team.", "What I'm most proud of is…"),
      ],
      fix: [
        fix("Not only I have improved my English, but I've also made friends.", ["Not only have I improved my English, but I've also made friends.", "Not only have I improved my English, but I have also made friends."], /\bonly i have\b/, "Not only is at the start. Change the order.", "Not only have I…", "word_order"),
        fix("What I'm most proud of it is my project.", ["What I'm most proud of is my project.", "What I am most proud of is my project."], /\bof it is\b/, "One word is extra.", "What I'm most proud of is…", "word_order"),
        fix("I worked there since five years before I left.", ["I had been working there for five years before I left.", "I'd been working there for five years before I left.", "I had worked there for five years before I left.", "I'd worked there for five years before I left.", "I worked there for five years before I left."], /\bsince five\b/, "How long: for or since?", "for five years; had been working before a past moment.", "tenses"),
      ],
      talk: [
        talk("“Please tell us a little about yourself.” Talk about your past and your future.", "I'd been …ing for… before… By next…, I'll have been…", "I'd been working in a bank for six years before I moved into marketing. By next year I'll have been here for three years.", 17, /\bhad been\b|\bwill have\b|\bfor \w+ (years|months)\b/, "Say how long: I'd been …ing for … years before…", [
          rule(/\bsince (two|three|four|five|six|seven|eight|nine|ten|\d+) (years|months|weeks)\b(?! ago)/, "for $1 $2", "for + how long; since + a starting point.", "prepositions"),
          rule(/\b(had|'d|have|'ve) been (work|study|teach|learn|live|manage)\b/, "$1 been {$2:ing}", "been + -ing.", "verb_form"),
        ]),
        talk("“How do you work under pressure? Give an example.”", "I work well under pressure — for example, when…", "I work well under pressure. For example, when our system crashed before New Year, I calmly called every client.", 14, /\bpressure\b|\bcalm(ly)?\b/, "Give an example: I work well under pressure — for example, when…", [rule(/\bin pressure\b/, "under pressure", "under pressure.", "prepositions")]),
        talk("“What are you most proud of?”", "What I'm most proud of is… Not only…, but…", "What I'm most proud of is my first talk in English. Not only did I finish it, but people also asked questions.", 16, /\bproud\b|\bnot only\b/, "Start with: What I'm most proud of is…", [
          rule(/\bproud of it is\b/, "proud of is", "No extra it.", "word_order"),
          rule(/\bNot only I (have|did|was|am|can)\b/i, "Not only $1 I", "Not only first → question word order.", "word_order"),
        ]),
      ],
    },
  ),
];
