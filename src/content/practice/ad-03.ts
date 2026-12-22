import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 3 «True Friends». */
export const AD_03 = [
  lesson(
    "AD-03-01",
    "Today you'll learn to tell the story of a friendship, from hitting it off to growing apart.",
    [
      "We struck up a friendship on a train to Astana. :: strike up = start, often by chance",
      "We formed a close bond during the exams. :: bond = a strong connection",
      "We hit it off straight away. :: liked each other from the first minute",
      "We're on the same wavelength about most things. :: think in the same way",
      "She's been a tower of strength since I moved cities. :: a very strong support",
      "Sadly, we've grown apart since school. :: slowly become less close",
    ],
    {
      understand: [
        q("Where did Dana and Ellie become friends?", "On a train :: “Dana and I struck up a friendship on a train to Astana.”", "At school :: Tom talks about school friends.", "At work :: They met on a train."),
        q("How quickly did they like each other?", "From the first minute :: “We hit it off straight away.”", "After the first winter :: Then their bond grew stronger.", "They argued at first :: hit it off = like each other at once."),
        q("What happened to Tom's school friendships?", "Most of them slowly faded :: “I've grown apart from most of my school friends.”", "They ended in a fight :: grow apart = slowly, without a fight.", "They're stronger than ever :: grow apart = become less close."),
      ],
      choose: [
        gap("You liked each other from the first joke.", "We hit it ___ immediately.", "off :: hit it off = like each other at once.", "on :: The idiom is hit it off.", "up :: The idiom is hit it off."),
        gap("You started talking to a stranger in a queue.", "I ___ up a conversation with a stranger.", "struck :: strike up a conversation or a friendship.", "hit :: hit it off, but strike up a conversation.", "stroke :: The past of strike is struck."),
        gap("She helped you through the hardest year.", "She was a tower of ___.", "strength :: a tower of strength = a strong support.", "power :: The idiom is a tower of strength.", "force :: The idiom is a tower of strength."),
        gap("You often finish each other's sentences.", "We're on the same ___.", "wavelength :: = we think in the same way.", "wave :: The idiom is on the same wavelength.", "channel :: The idiom is on the same wavelength."),
      ],
      build: [
        build("Tell how you met your flatmate.", "We|struck|up|a friendship|in|a hospital|queue.", "strike – struck – struck.", { also: ["In a hospital queue we struck up a friendship"] }),
        build("Describe a trip that made you close. One word is extra!", "We|formed|a close|bond|during|that|trip.", "form a close bond.", { extra: ["did"], also: ["During that trip we formed a close bond"] }),
        build("Say sadly what happened over the years.", "We've|grown|apart|since|she|moved|abroad.", "grow apart; since + past simple.", { also: ["Since she moved abroad we've grown apart"] }),
      ],
      fix: [
        fix("We hit off straight away.", ["We hit it off straight away."], /\bhit off\b/, "A tiny word is missing.", "hit it off.", "pronouns"),
        fix("We're in the same wavelength.", ["We're on the same wavelength.", "We are on the same wavelength."], /\bin the same\b/, "Change the preposition.", "on the same wavelength.", "prepositions"),
        fix("We have grew apart since school.", ["We have grown apart since school.", "We've grown apart since school."], /\bgrew\b/, "Use the third form.", "grow – grew – grown.", "verb_form"),
      ],
      talk: [
        talk("How did you meet one of your closest friends? Did you hit it off at once?", "We struck up a friendship… We hit it off…", "We struck up a friendship at a bus stop in the rain. We hit it off straight away because of a silly joke.", 15, /\bstruck up\b|\bhit it off\b/, "Use both: We struck up a friendship… We hit it off…", [
          rule(/\bhit off\b/, "hit it off", "hit it off.", "pronouns"),
          rule(/\bstriked up\b/, "struck up", "strike – struck – struck.", "verb_form"),
        ]),
        talk("Who has been a tower of strength for you? When?", "… was a tower of strength when…", "My sister was a tower of strength when I lost my job. She called me every single evening.", 13, /\btower of strength\b/, "Use the idiom: … was a tower of strength when…"),
        talk("Have you grown apart from someone? Why do you think it happened?", "We've grown apart since…", "I've grown apart from my university friends since we all had children. Nobody has time to call.", 13, /\bgrown apart\b|\bgrew apart\b|\bdrifted apart\b/, "Use the phrase: We've grown apart since…", [rule(/\b(have|'ve|has) grew apart\b/, "$1 grown apart", "grow – grew – grown.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-03-02",
    "Today you'll learn to separate the process from the result: I've been reading, I've read three chapters.",
    [
      "I've been reading all morning, and I've finished three chapters. :: first the activity, then the result",
      "You look tired — have you been working late? :: I can see the effect of a recent activity",
      "How long have you been learning the dombra? :: started in the past, still going on",
      "I've known her for ten years. :: know, like, be, have: no -ing",
      "I've been meaning to call you for weeks. :: I wanted to, but I haven't done it",
      "She has visited us three times this year. :: how many times: no -ing",
    ],
    {
      understand: [
        q("Why is Madina tired?", "She worked all night :: “Have you been working late?” — “All night.”", "She plays the dombra at night :: She has been practising, but she worked all night.", "She has been ill :: She was at work."),
        q("What is the result of her practice this month?", "Four new songs :: “I've learned four new songs this month.”", "Eight new songs :: Eight was her age when she started.", "Nothing yet :: She has learned four songs."),
        q("Why does Madina sound a little surprised?", "Gulnar has never asked her to play before :: “I've known your Grandma for five years and she's never asked!”", "She doesn't know Gulnar :: She has known her for five years.", "Dana can play better :: Nobody says that."),
      ],
      choose: [
        gap("Your hands are covered in flour. The reason:", "I ___ bread.", "'ve been making :: A recent activity with a visible effect.", "'ve known :: This isn't about bread!", "make :: This is a habit. We need the reason for now."),
        gap("Count the results.", "I ___ twelve emails this morning.", "'ve written :: A number = the result: no -ing.", "'ve been writing :: With a number we use have written.", "'m writing :: We count finished emails."),
        gap("know is a state.", "We ___ each other since nursery school.", "'ve known :: State verbs don't take -ing.", "'ve been knowing :: know doesn't take -ing.", "know :: With since: have known."),
        gap("You wanted to say it for days, but didn't.", "I've been ___ to tell you something.", "meaning :: I've been meaning to = I wanted to, but haven't yet.", "thinking :: think of + -ing.", "wishing :: The natural phrase is I've been meaning to."),
      ],
      build: [
        build("Explain your red eyes.", "I've|been|chopping|onions|for|half|an hour.", "have been + -ing + for."),
        build("Say how many cups you've had. One word is extra!", "I've|had|five|cups|of coffee|since|breakfast.", "How many: have + third form.", { extra: ["having"], also: ["Since breakfast I've had five cups of coffee"] }),
        build("Ask about a friend's new hobby.", "How|long|have|you|been|collecting|old|maps?", "How long have you been + -ing?"),
      ],
      fix: [
        fix("I've been knowing her for ten years.", ["I've known her for ten years.", "I have known her for ten years."], /\bbeen knowing\b/, "know is a state.", "have known, no -ing.", "tenses"),
        fix("I've been reading three books this month, and all of them were great.", ["I've read three books this month, and all of them were great.", "I have read three books this month, and all of them were great."], /\bbeen reading three\b/, "Three books are finished. Is it the process or the result?", "How many: have read.", "tenses"),
        fix("How long do you learn English?", ["How long have you been learning English?", "How long have you learned English?"], /\bhow long do you\b/, "It started in the past and is still going on.", "How long have you been + -ing?", "tenses"),
      ],
      talk: [
        talk("What have you been doing this week, and what have you actually finished?", "I've been …ing… I've… (how many)", "I've been cleaning the garage all week, and I've thrown away nine boxes of old papers.", 13, /\bhave been \w+ing\b/, "Show both: I've been …ing all week, and I've finished…", [
          rule(/\b(have|'ve) been knowing\b/, "$1 known", "know is a state: have known.", "tenses"),
          rule(/\b(I|we|they|you)('ve| have) been (work|learn|read|study|write|play|clean|watch|cook)\b/, "$1$2 been {$3:ing}", "have been + -ing.", "verb_form"),
        ]),
        talk("Who have you known the longest? How often have you seen them this year?", "I've known… for… I've seen… times", "I've known my friend Aset for twenty-two years, but I've only seen him twice this year.", 13, /\bhave known\b/, "Use both: I've known … for… I've seen … times."),
        talk("What have you been meaning to do for ages? What stops you?", "I've been meaning to…", "I've been meaning to fix the kitchen tap for months, but I keep watching videos about it instead.", 13, /\bbeen meaning to\b/, "Use the phrase: I've been meaning to…"),
      ],
    },
  ),
  lesson(
    "AD-03-03",
    "Today you'll learn verbs that change meaning with to or -ing: regret, stop, forget; and suggest, make, promise.",
    [
      "I regret not telling her the truth sooner. :: I didn't tell her, and I'm sorry about it",
      "I stopped to talk to an old friend. :: I stopped walking in order to talk",
      "I'll never forget meeting Dana for the first time. :: I'll always remember that moment",
      "She suggested meeting halfway. :: suggest + -ing; halfway = in the middle",
      "I can't help thinking she was right. :: I can't stop this thought",
      "He made me promise to keep it a secret. :: make + person + verb (no to); promise + to do",
    ],
    {
      understand: [
        q("What does Tom regret?", "He never thanked his maths teacher :: “I regret not saying thank you to my old maths teacher.”", "He thanked the teacher too much :: regret not saying = he didn't say it.", "He studied maths :: He's sorry about the missing “thank you”."),
        q("What did the teacher make Tom promise?", "To finish school :: “She made me promise to finish school.”", "To write a letter :: That's the neighbour's idea.", "To become a teacher :: She wanted him to finish school."),
        q("“I stopped to talk to a neighbour.” What did Tom do?", "He paused and had a talk :: stop to do = pause in order to do.", "He ended the friendship :: That would be stopped talking to.", "He walked past the neighbour :: They talked, and the neighbour gave him an idea."),
      ],
      choose: [
        gap("You were driving. You were hungry.", "We stopped ___ lunch.", "to have :: stop to do = pause in order to do.", "having :: This means we never have lunch any more!", "have :: stop + to do or -ing."),
        gap("He doesn't smoke any more.", "He stopped ___ in May.", "smoking :: stop + -ing = end a habit.", "to smoke :: This means he paused to have a cigarette!", "smoke :: stop + -ing here."),
        gap("You didn't buy the flat, and now you're sorry.", "I regret ___ it.", "not buying :: regret + not + -ing.", "to not buy :: For the past: regret + -ing.", "don't buying :: Before -ing use not."),
        gap("Your parents didn't give you a choice.", "They made me ___ the piano.", "learn :: make + person + verb, no to.", "to learn :: No to after make + person.", "learning :: make + person + base form."),
      ],
      build: [
        build("Remember your first sea holiday.", "I'll|never|forget|seeing|the sea|for|the first|time.", "never forget + -ing = a memory."),
        build("Report your friend's idea. One word is extra!", "He|suggested|taking|the night|train|to|Aktobe.", "suggest + -ing.", { extra: ["me"] }),
        build("Admit a thought that won't leave you.", "I|can't|help|thinking|that|we|forgot|something.", "can't help + -ing."),
      ],
      fix: [
        fix("She suggested me to write a letter.", ["She suggested writing a letter.", "She suggested that I write a letter.", "She suggested that I should write a letter."], /\bsuggested me\b/, "No person and no to after suggest.", "suggest + -ing.", "verb_form"),
        fix("He made me to promise.", ["He made me promise."], /\bme to promise\b/, "One word is extra.", "make + person + base form.", "verb_form"),
        fix("I regret to not call my friend last year.", ["I regret not calling my friend last year.", "I regret not having called my friend last year."], /\bregret to\b/, "It's about the past. Change the form.", "regret + not + -ing.", "verb_form"),
      ],
      talk: [
        talk("What do you regret doing or not doing? (Something small is fine.)", "I regret (not) …ing", "I regret not learning to swim as a child, because now I'm the only one on the beach with a book.", 14, /\bregret (not )?\w+ing\b/, "Use the pattern: I regret not …ing…", [
          rule(/\bregret (?:to not|not to) (\w+)/, "regret not {$1:ing}", "regret + not + -ing.", "verb_form"),
        ]),
        talk("What moment will you never forget?", "I'll never forget …ing", "I'll never forget hearing my son laugh for the first time. I ran to call my parents.", 13, /\bnever forget \w+ing\b/, "Use the pattern: I'll never forget …ing…", [rule(/\bnever forget to (see|meet|hear|win)\b/, "never forget {$1:ing}", "A memory: never forget + -ing.", "verb_form")]),
        talk("What did your parents or teachers make you do? Are you grateful now?", "They made me…", "My parents made me read for an hour every day, and I can't help thinking they were right.", 14, /\bmade me\b|\bmake me\b/, "Use the pattern: They made me + verb.", [
          rule(/\bmade me to (\w+)/, "made me $1", "make + person + base form.", "verb_form"),
          rule(/\bsuggested me to (\w+)/, "suggested {$1:ing}", "suggest + -ing.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "AD-03-04",
    "Today you'll learn to negotiate as friends: weigh up options, set conditions and meet halfway.",
    [
      "Shall we weigh up the options? :: compare the good and bad sides",
      "The café is far more practical than the restaurant. :: far = much",
      "I'll go along with that, as long as we finish by ten. :: I agree, on one condition",
      "Would you be willing to do the music if I do the food? :: willing = ready and happy to",
      "Let's meet halfway — you choose the place, I choose the date. :: each of us gives a little",
      "So, have we come to a decision? :: decided",
    ],
    {
      understand: [
        q("Why do they choose the café?", "It's much more practical :: “The café is far more practical than a big restaurant.”", "It's the most beautiful :: Dana talks about being practical.", "Grandma asked for it :: They're planning it for her."),
        q("What is Timur's condition?", "There must be music :: “I'll go along with that, as long as there's music.”", "There must be fifty guests :: He wants fewer.", "Dana must pay :: Nobody talks about paying."),
        q("How do they solve the question of guests?", "Both give a little: thirty :: “Fifty guests? Let's meet halfway — thirty.”", "They invite fifty :: They agree on thirty.", "They invite only the family :: They agree on thirty."),
      ],
      choose: [
        gap("Compare the pluses and minuses.", "Let's ___ up the options first.", "weigh :: weigh up = compare good and bad sides.", "weight :: weight is a noun. The verb is weigh.", "wait :: wait up = not go to bed."),
        gap("Ask if your friend is ready to help.", "Would you be ___ to drive?", "willing :: = ready to do it.", "wishing :: be willing to.", "wanted :: Wanted people are on police posters!"),
        gap("You agree on one condition.", "I'll come, ___ I can bring the kids.", "as long as :: = only if.", "unless :: = if not.", "even though :: = although."),
        gap("Each of you gives up something.", "Let's meet ___.", "halfway :: = each side gives a little.", "in half :: You cut an apple in half.", "at the middle :: The idiom is meet halfway."),
      ],
      build: [
        build("Offer a deal about the housework.", "Would|you|be|willing|to|iron|if|I|cook?", "be willing to + verb."),
        build("Agree on one condition. One word is extra!", "I'll|go|along|with|it,|as long as|it's|quiet.", "as long as + present.", { extra: ["will"] }),
        build("Compare two dates.", "Saturday|is|considerably|more|convenient|than|Friday.", "considerably more … than …"),
      ],
      fix: [
        fix("Have we came to a decision?", ["Have we come to a decision?"], /\bwe came\b/, "Use the third form.", "come – came – come.", "verb_form"),
        fix("Would you be willing help me?", ["Would you be willing to help me?"], /\bwilling help\b/, "One small word is missing.", "be willing to do.", "verb_form"),
        fix("The train is far more cheaper.", ["The train is far cheaper.", "The train is much cheaper."], /\bmore cheaper\b/, "One comparative is enough.", "far cheaper.", "vocabulary"),
      ],
      talk: [
        talk("You and a friend are planning a birthday: a café or a picnic? Weigh up the options.", "… is far more… than…", "A picnic is far cheaper than a café, but a café is considerably safer if it rains.", 12, /\bthan\b/, "Compare them: … is far more … than…", [
          rule(/\bwilling (help|do|cook|drive|pay|go|bring|come)\b/, "willing to $1", "be willing to do.", "verb_form"),
        ]),
        talk("Offer a fair deal.", "Would you be willing to… if I…?", "Would you be willing to bring the drinks if I bake the cake and clean up afterwards?", 12, /\bwilling to\b|\bif i\b/, "Make an offer: Would you be willing to… if I…?"),
        talk("Your friend wants eighty guests, and you want ten. Find a compromise and close the talk.", "Let's meet halfway… Have we come to a decision?", "Let's meet halfway and invite forty, as long as nobody brings a microphone. So, have we come to a decision?", 15, /\bhalfway\b|\bdecision\b|\bas long as\b/, "Use both: Let's meet halfway… So, have we come to a decision?", [rule(/\bhave we came\b/i, "have we come", "come – came – come.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-03-05",
    "Today you'll learn set phrases that make a story vivid: pitch black, fast asleep, wide awake.",
    [
      "By the time we left, it was pitch black. :: completely dark",
      "It was freezing cold, but nobody wanted to go home. :: extremely cold",
      "The kids were fast asleep by ten. :: in a deep sleep",
      "I was wide awake until three in the morning. :: not sleepy at all",
      "The celebrations went on till the early hours. :: until 2, 3 or 4 a.m.",
      "The hall was absolutely packed. :: very full of people",
    ],
    {
      understand: [
        q("How many people were at the wedding?", "Five hundred — the hall was full :: “The hall was absolutely packed — five hundred people!”", "Fifty :: Tom says five hundred.", "Very few :: packed = very full."),
        q("Was Tom sleepy?", "Not at all :: “I was wide awake until three.”", "Yes, he slept under a table :: That was the children!", "He left early :: He stayed until the early hours."),
        q("What was it like outside?", "Very dark and very cold :: “Pitch black and freezing cold, I bet.”", "Warm and light :: It was the opposite.", "Rainy :: Nobody mentions rain."),
      ],
      choose: [
        gap("You couldn't see your own hand.", "It was ___ black outside.", "pitch :: pitch black = completely dark.", "deep :: The set phrase is pitch black.", "full :: The set phrase is pitch black."),
        gap("The baby is sleeping deeply.", "She's ___ asleep.", "fast :: fast asleep = in a deep sleep.", "quick :: The set phrase is fast asleep.", "wide :: wide awake, but fast asleep."),
        gap("Coffee at midnight was a bad idea.", "At four I was still ___ awake.", "wide :: wide awake = not sleepy at all.", "fast :: fast asleep, but wide awake.", "broad :: broad daylight, but wide awake."),
        gap("Nobody has used it yet.", "It's a ___ new car.", "brand :: brand new = completely new.", "fresh :: The set phrase is brand new.", "band :: The word is brand, with r."),
      ],
      build: [
        build("Describe a cinema on the first night.", "The cinema|was|absolutely|packed|on|the opening|night.", "absolutely + strong adjective.", { also: ["On the opening night the cinema was absolutely packed"] }),
        build("Tell about a long party. One word is extra!", "The singing|went|on|till|the|early|hours.", "go on = continue.", { extra: ["off"] }),
        build("Describe children after a long trip.", "The twins|were|fast|asleep|before|we|got|home.", "fast asleep.", { also: ["Before we got home the twins were fast asleep"] }),
      ],
      fix: [
        fix("It was very freezing outside.", ["It was absolutely freezing outside.", "It was freezing outside.", "It was freezing cold outside."], /\bvery freezing\b/, "freezing is already very cold.", "absolutely freezing / freezing cold.", "vocabulary"),
        fix("The baby is strongly asleep.", ["The baby is fast asleep.", "The baby is sound asleep."], /\bstrongly asleep\b/, "Which small word goes with asleep?", "fast asleep / sound asleep.", "vocabulary"),
        fix("The party went till early hours.", ["The party went on till the early hours.", "The party went on until the early hours.", "The party went on into the early hours."], /\bwent till\b/, "Two small words are missing.", "go on till the early hours.", "vocabulary"),
      ],
      talk: [
        talk("Describe a night you'll never forget: the place, the dark, the cold or the crowd.", "It was pitch black… The … was absolutely packed.", "It was pitch black in the forest, and freezing cold. We could only hear the river and our own steps.", 14, /\bpitch\b|\bfreezing\b|\bpacked\b|\bawake\b|\basleep\b/, "Use set phrases: pitch black, freezing cold, absolutely packed.", [
          rule(/\bvery freezing\b/, "absolutely freezing", "Strong adjectives: absolutely, not very.", "vocabulary"),
        ]),
        talk("When were you wide awake while everyone else was fast asleep?", "I was wide awake…", "I was wide awake before my first flight. Everyone was fast asleep, and I checked my passport ten times.", 13, /\bwide awake\b|\bfast asleep\b|\bsound asleep\b/, "Use both: I was wide awake… Everyone was fast asleep."),
        talk("What is a wedding or a big party like in your family?", "It goes on till… The hall is…", "The hall is always packed, the toasts are endless, and the dancing goes on till the early hours.", 13, /\bgoes on\b|\bgo on\b|\bpacked\b|\bearly hours\b/, "Paint the picture: The hall is packed… It goes on till the early hours."),
      ],
    },
  ),
  lesson(
    "AD-03-06",
    "Today you'll write an article with a hook, a heart and a strong last line.",
    [
      "We all know someone who only calls when they need something. :: a hook = a first line that catches readers",
      "At its heart, friendship is about trust. :: the most important thing is",
      "It goes without saying that a true friend keeps secrets. :: everyone knows this",
      "Take my friend Ellie, for example: she crossed the city to help me. :: one real example",
      "What really matters is not how often you meet, but how you feel afterwards. :: not X, but Y",
      "So, next time a friend calls, pick up the phone. :: a last line that asks for action",
    ],
    {
      understand: [
        q("Why is Ellie's first sentence a good hook?", "Every reader knows such a person :: “We all know someone who only calls when they need something.”", "It has a difficult word :: It's simple and familiar.", "It names a famous person :: It speaks about everyone."),
        q("What did Dana do for Ellie?", "She crossed the city at night to help :: “She crossed the city at midnight to help me.”", "She lent Ellie money :: Ellie doesn't say that.", "She wrote the article :: Ellie writes it."),
        q("What is friendship about, according to Ellie?", "Being there when you're needed :: “At its heart, friendship is about turning up.”", "Calling every day :: “What really matters is how you feel afterwards.”", "Giving presents :: She doesn't mention them."),
      ],
      choose: [
        gap("Name the most important thing.", "___ its heart, cooking is about love.", "At :: at its heart = most importantly.", "In :: The phrase is at its heart.", "By :: You learn a poem by heart."),
        gap("Everybody knows it already.", "It goes without ___ that honesty matters.", "saying :: it goes without saying = it's obvious.", "speaking :: The fixed phrase uses saying.", "telling :: The fixed phrase uses saying."),
        gap("Not one thing, but another.", "What matters is not what you say, ___ how you say it.", "but :: not X, but Y.", "and :: The pattern is not X, but Y.", "than :: The pattern is not X, but Y."),
        gap("Give one real person.", "___ my neighbour, for example: she's 80 and still swims.", "Take :: Take X, for example.", "Look :: look at. The phrase is Take X, for example.", "Say :: The phrase is Take X, for example."),
      ],
      build: [
        build("Write a hook about lateness.", "We|all|know|someone|who|is|never|on time.", "We all know someone who + verb with -s."),
        build("State the heart of teaching. One word is extra!", "At|its|heart,|teaching|is|about|listening.", "be about + -ing.", { extra: ["listen"] }),
        build("Write a last line about neighbours.", "So,|next|time|you|bake,|knock|on|their|door.", "next time + present, then an instruction."),
      ],
      fix: [
        fix("We all know someone who always complain.", ["We all know someone who always complains."], /\balways complain\b/, "someone is singular.", "someone who complains.", "third_person_s"),
        fix("It goes without say that friends help each other.", ["It goes without saying that friends help each other."], /\bwithout say\b/, "Change the form after without.", "without + -ing.", "verb_form"),
        fix("So, next time a friend will call, pick up the phone.", ["So, next time a friend calls, pick up the phone."], /\bwill call\b/, "Which form comes after next time?", "next time + present.", "tenses"),
      ],
      talk: [
        talk("Article: “What makes a good neighbour (or colleague, or parent)?” Write a hook and the heart of it.", "We all know someone who… At its heart, …", "We all know someone who never says hello in the lift. At its heart, being a good neighbour is about noticing people.", 17, /\bwe all know\b|\bat its heart\b/, "Use both: We all know someone who… At its heart, … is about…", [
          rule(/\bsomeone who (always |never |only )?(complain|call|talk|help|need|want|ask|borrow|say)\b/, "someone who $1{$2:s}", "someone is singular.", "third_person_s"),
        ]),
        talk("Give a real example. (No full names, please.)", "Take my…, for example: …", "Take the old man on our floor, for example: he waters everybody's flowers when we go on holiday.", 13, /\bfor example\b/, "Use the pattern: Take my…, for example: …"),
        talk("Say what really matters, and write a last line that asks for action.", "What really matters is not…, but… So, next time…", "What really matters is not big gestures, but small ones. So, next time you see a neighbour, smile first.", 15, /\bmatters\b|\bnext time\b/, "Finish with: What really matters is not…, but… So, next time…", [rule(/\bnext time (you|a \w+|someone) will (\w+)/i, "next time $1 …", "next time + present, no will.", "tenses")]),
      ],
    },
  ),
];
