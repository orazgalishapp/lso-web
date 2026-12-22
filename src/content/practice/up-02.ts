import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Upper-Intermediate, topic 2 «Under Pressure» and Review 1. */
export const UP_02 = [
  lesson(
    "UP-02-01",
    "Today you'll learn to talk about stress and strong feelings with natural English idioms.",
    [
      "Traffic jams drive me crazy. :: make me very annoyed",
      "I was over the moon when I got the job. :: extremely happy",
      "I've been on edge all week because of the exams. :: nervous, can't relax",
      "Loud music gets on my nerves. :: annoys me",
      "I felt utterly overwhelmed after the meeting. :: utterly = completely; overwhelmed = it was all too much",
      "What really stresses me out is deadlines. :: a strong way to name the main thing",
    ],
    {
      understand: [
        q("What is the hardest part of Madina's job?", "Speaking to parents who are worried :: “Honestly? Talking to worried parents.”", "The machines :: They get on her nerves, but it isn't the hardest thing.", "The pictures children draw :: Those make her happy."),
        q("How did Madina feel after her first week?", "It was all too much for her :: “I felt utterly overwhelmed.”", "Over the moon :: That was yesterday, because of the picture.", "Bored :: overwhelmed is very different from bored."),
        q("What made her very happy?", "A small patient's drawing :: “I was over the moon when a little boy drew me a picture.”", "A free weekend :: She doesn't mention one.", "A new job :: She got it earlier."),
      ],
      choose: [
        gap("Your exam results come tomorrow. You can't sit still.", "I've been ___ all day.", "on edge :: nervous and unable to relax.", "over the moon :: This means extremely happy.", "on my nerves :: Something gets on your nerves. A person is on edge."),
        gap("Your colleague clicks his pen all day.", "That noise ___ my nerves!", "gets on :: get on someone's nerves = annoy.", "drives :: drive me crazy, but get on my nerves.", "makes on :: The phrase is get on my nerves."),
        gap("Your team won, and you're extremely happy.", "I'm ___!", "over the moon :: extremely happy.", "down in the dumps :: This means sad.", "at the end of my tether :: This means you have no patience left."),
        gap("Name the main reason for your stress.", "What stresses me out ___ long meetings.", "is :: What … me is …", "it is :: No extra it.", "are they :: The pattern is What … is …"),
      ],
      build: [
        build("Complain about slow internet.", "Slow|internet|really|drives|me|crazy.", "drive someone crazy."),
        build("Name the thing you hate most at work. One word is extra!", "What|annoys|me|most|is|pointless|emails.", "What annoys me most is…", { extra: ["it"] }),
        build("Remember a very happy day.", "I|was|over|the moon|when|my son|was|born.", "over the moon when…", { also: ["When my son was born I was over the moon"] }),
      ],
      fix: [
        fix("Traffic jams make me crazy.", ["Traffic jams drive me crazy."], /\bmake me crazy\b/, "People understand, but the idiom uses another verb.", "drive someone crazy / mad.", "vocabulary", "Make it a natural idiom."),
        fix("What stresses me it is deadlines.", ["What stresses me is deadlines.", "What stresses me out is deadlines."], /\bit is\b/, "One word is extra.", "What stresses me out is…, without it.", "word_order"),
        fix("I was on the moon when I got the job.", ["I was over the moon when I got the job."], /\bon the moon\b/, "On the moon you'd be an astronaut!", "over the moon = extremely happy.", "prepositions"),
      ],
      talk: [
        talk("What really stresses you out? And what just gets on your nerves?", "What stresses me out is… … gets on my nerves.", "What really stresses me out is being late. And people who talk in the cinema get on my nerves.", 12, /\bstresses\b|\bnerves\b|\bcrazy\b/, "Use both: What stresses me out is… … gets on my nerves.", [
          rule(/\b(What (?:really )?(?:stresses|annoys|scares) me (?:out |most )?)it is\b/, "$1is", "No extra it: What stresses me out is…", "word_order"),
          rule(/\bmake(s?) me crazy\b/, "drive$1 me crazy", "The idiom is drive someone crazy.", "vocabulary"),
        ]),
        talk("When were you last over the moon?", "What happened?", "I was over the moon when my daughter won a scholarship last spring.", 8, /\bover the moon\b/, "Use the idiom: I was over the moon when…"),
        talk("Think of a week when you felt overwhelmed. What helped?", "I felt utterly…, but…", "I felt utterly overwhelmed during my first month as a manager, but long walks helped me a lot.", 11, /\boverwhelmed\b|\bon edge\b|\bstress/, "Name the feeling: I felt utterly overwhelmed when…"),
      ],
    },
  ),
  lesson(
    "UP-02-02",
    "Today you'll learn to compare exactly: nowhere near as…, far more…, twice as long as…",
    [
      "This job is nowhere near as stressful as my last one. :: a very big difference",
      "Night shifts are far more tiring than day shifts. :: far = much",
      "It's not quite as bad as I expected. :: a small difference",
      "The new office is almost as noisy as the old one. :: nearly the same",
      "It takes twice as long as it used to. :: 2× the time",
      "It's by no means the worst job in the world. :: by no means = not at all",
    ],
    {
      understand: [
        q("What was more stressful for Dana: exams or the new job?", "The exams :: “It's nowhere near as stressful as my university exams!”", "The job :: It's more tiring than she thought, but less stressful than exams.", "They're the same :: nowhere near = a big difference."),
        q("Why is the office noisy?", "Erik talks on the phone all the time :: “Erik is always on the phone.”", "It's next to a market :: It's almost as noisy as one.", "There's building work :: Nobody mentions it."),
        q("How has marking changed for Ellie?", "It takes two times longer now :: “Marking takes twice as long as it used to.”", "It's faster now :: twice as long = slower.", "She doesn't do it any more :: She does, and it takes a lot of time."),
      ],
      choose: [
        gap("Flat A: 30 m². Flat B: 120 m².", "Flat A is ___ as big as flat B.", "nowhere near :: A huge difference.", "almost :: The difference is huge.", "not quite :: This is for a small difference."),
        gap("Before: 20 minutes. Now: 40 minutes.", "The trip takes ___ it used to.", "twice as long as :: 2× the time.", "two times longer as :: The pattern is twice as long as.", "twice longer than :: The natural pattern is twice as long as."),
        gap("You expected a disaster, but it was only a bit bad.", "The exam wasn't ___ as I'd feared.", "quite as hard :: not quite as … as.", "quite harder :: as … as needs the basic form.", "so harder :: as … as needs the basic form."),
        gap("Correct someone who says your job is easy.", "It's ___ easy!", "by no means :: = not at all.", "by all means :: This means of course, please do!", "in no means :: The phrase is by no means."),
      ],
      build: [
        build("Compare tea with coffee: a very big difference.", "Tea|is|nowhere near|as|strong|as|coffee.", "nowhere near as … as …"),
        build("Compare the train with the bus. One word is extra!", "The train|is|far|more|comfortable|than|the bus.", "far more … than …", { extra: ["as"] }),
        build("Prices are 2× higher than last year.", "Tickets|cost|twice|as|much|as|last year.", "twice as much as."),
      ],
      fix: [
        fix("This job is nowhere near so stressful like my last one.", ["This job is nowhere near as stressful as my last one."], /\bso stressful\b|\blike my\b/, "Two words are wrong. The pattern has as twice.", "nowhere near as … as …", "vocabulary"),
        fix("Night shifts are far more harder than day shifts.", ["Night shifts are far harder than day shifts.", "Night shifts are much harder than day shifts."], /\bmore harder\b/, "One comparative is enough.", "far harder, or far more tiring.", "vocabulary"),
        fix("It takes twice longer than before.", ["It takes twice as long as before.", "It takes twice as long as it used to."], /\btwice longer\b/, "Use as … as.", "twice as long as.", "vocabulary"),
      ],
      talk: [
        talk("Compare your job or studies now with what you did before.", "… is nowhere near as… as… / far more…", "My new job is nowhere near as stressful as my last one, but it's far more interesting.", 11, /\bas \w+ as\b|\bthan\b/, "Compare them: … is nowhere near as … as …", [
          rule(/\bmore (harder|easier|better|worse|bigger|smaller|faster|slower|cheaper|noisier|busier|calmer)\b/, "$1", "One comparative is enough.", "vocabulary"),
          rule(/\bnear so (\w+) (?:like|as)\b/, "near as $1 as", "nowhere near as … as …", "vocabulary"),
        ]),
        talk("What takes you twice as long as other people? Or half the time?", "It takes me…", "Getting ready takes me twice as long as my husband, but I cook in half the time.", 11, /\b(twice|half|times)\b/, "Use twice: It takes me twice as long as…", [rule(/\btwice longer than\b/, "twice as long as", "twice as long as.", "vocabulary")]),
        talk("What wasn't quite as bad as you'd expected?", "An exam, a trip, a visit to the dentist…", "Moving house wasn't quite as bad as I'd expected, because all my friends came to help.", 10, /\bnot (quite |nearly )?as\b|\bexpected\b/, "Try: It wasn't quite as … as I'd expected."),
      ],
    },
  ),
  lesson(
    "UP-02-03",
    "Today you'll learn to stay calm in a crisis: under pressure, by mistake, in a hurry.",
    [
      "I'm good under pressure. :: I work well in stressful situations",
      "I deleted the file by mistake, not on purpose. :: on purpose = because I wanted to",
      "I was in such a hurry that I forgot my phone. :: such + noun + that = the result",
      "The first thing I'd do is call for help. :: my first step",
      "Take a deep breath and count to ten. :: a way to calm down",
      "Stay calm — panicking won't help. :: panicking = being very afraid and not thinking",
    ],
    {
      understand: [
        q("Is anyone hurt?", "No, all the tourists are fine :: “Is everyone OK?” — “Yes, everyone's fine.”", "Yes, two tourists :: Everyone's fine.", "They don't know yet :: Erik answers clearly."),
        q("What was Erik's mistake in the morning?", "He didn't check the bus :: “I was in such a hurry this morning that I didn't check the bus!”", "He took the wrong road :: The bus broke down.", "He sent photos to Dana :: That was last week."),
        q("How does Dana react?", "She stays calm and gives the first step :: “Take a deep breath. The first thing I'd do is call the other driver.”", "She gets angry with Erik :: She makes a joke at the end.", "She drives to Charyn :: She suggests calling the other driver."),
      ],
      choose: [
        gap("You pressed the wrong button.", "I did it ___.", "by mistake :: = I didn't want to.", "on mistake :: The phrase is by mistake.", "on purpose :: This means you wanted to do it!"),
        gap("You had no time in the morning.", "I was in ___ hurry that I put on two different shoes.", "such a :: such + a + noun + that.", "so :: so goes with an adjective: so tired that.", "so a :: such a hurry."),
        gap("Doctors must think clearly in difficult moments.", "Doctors must work well ___ pressure.", "under :: under pressure.", "in :: The preposition is under.", "with :: The preposition is under."),
        gap("Your friend is panicking.", "Take a deep ___.", "breath :: The noun: breath.", "breathe :: This is the verb.", "air :: The phrase is take a deep breath."),
      ],
      build: [
        build("Say sorry for an accident.", "I|didn't|break|it|on|purpose,|I|promise.", "on purpose = because you wanted to.", { also: ["I promise I didn't break it on purpose"] }),
        build("You had no time and left without a coat. One word is extra!", "I|was|in|such|a hurry|that|I|forgot|my coat.", "such a hurry that…", { extra: ["so"] }),
        build("Give your first step in a crisis.", "The first thing|I'd|do|is|check|on|the children.", "The first thing I'd do is + verb."),
      ],
      fix: [
        fix("I'm good in pressure.", ["I'm good under pressure.", "I am good under pressure."], /\bin pressure\b/, "Change the preposition.", "under pressure.", "prepositions"),
        fix("He was in so hurry that he forgot his keys.", ["He was in such a hurry that he forgot his keys."], /\bso hurry\b/, "hurry is a noun here.", "such + a + noun + that.", "vocabulary"),
        fix("She didn't do it in purpose.", ["She didn't do it on purpose."], /\bin purpose\b/, "Change the preposition.", "on purpose, by mistake.", "prepositions"),
      ],
      talk: [
        talk("Are you good under pressure? Give an example.", "What happened, and what did you do?", "I'm quite good under pressure. When the lights went out at our event, I found candles and told jokes.", 12, /\bpressure\b/, "Use the phrase: I'm good / not very good under pressure.", [rule(/\b(?:in|with|on) pressure\b/, "under pressure", "under pressure.", "prepositions")]),
        talk("What have you done by mistake?", "I was in such a hurry that…", "I was in such a hurry that I sent a love message to my boss by mistake.", 10, /\bmistake\b|\bhurry\b|\baccident\b/, "Use: … by mistake / in such a hurry that…", [
          rule(/\bin so (?:a )?hurry\b/, "in such a hurry", "such + a + noun.", "vocabulary"),
          rule(/\b(?:on|in) mistake\b/, "by mistake", "by mistake.", "prepositions"),
        ]),
        talk("Your friend calls: “I've lost my passport, and my flight is in five hours!” What do you say?", "Calm them down and give the first step.", "Stay calm and take a deep breath. The first thing I'd do is check all your pockets again.", 11, /\bcalm\b|\bbreath\b|\bfirst thing\b/, "First calm them down: Take a deep breath. The first thing I'd do is…"),
      ],
    },
  ),
  lesson(
    "UP-02-04",
    "Today you'll learn to say what you would prefer: I'd rather, I'd sooner, you'd better.",
    [
      "I'd rather stay in than go to a party tonight. :: I'd prefer to stay at home",
      "I'd sooner walk than take the crowded bus. :: sooner = rather",
      "I'd rather you didn't tell anyone. :: a polite “please don't”; past form, but it's about now",
      "You'd better get some sleep. :: strong advice (or there will be a problem)",
      "I don't mind working late, but I refuse to work every weekend. :: mind + -ing; refuse + to do",
      "It's no use worrying about it. :: worrying won't help",
    ],
    {
      understand: [
        q("Do Timur and Zarina want to go to the party?", "No, neither of them :: “I'd rather stay in.” — “Me too.”", "Only Timur wants to go :: He agrees with Zarina.", "Yes, both of them :: They're both tired."),
        q("What does Zarina ask Timur to do?", "Not to read work emails at the weekend :: “I'd rather you didn't check work emails all weekend!”", "To finish the presentation :: She says it's no use worrying about it now.", "To call Erik :: She doesn't say that."),
        q("What is Timur's rule about work?", "A few emails are OK, but no work on Sunday :: “I don't mind answering one or two, but I refuse to work on Sunday.”", "No emails at all :: One or two are OK.", "He works every Sunday :: He refuses to."),
      ],
      choose: [
        gap("Pizza or sushi? You prefer sushi.", "I'd rather ___ sushi.", "have :: would rather + verb without to.", "to have :: No to after would rather.", "having :: After would rather: the base form."),
        gap("Your guest wants to smoke in your flat. Be polite.", "I'd rather you ___ in here.", "didn't smoke :: would rather + person + past form.", "don't smoke :: After I'd rather you, use the past form.", "not smoke :: With another person: didn't smoke."),
        gap("It's very late, and the exam is at 8.", "You'd better ___ to bed.", "go :: had better + verb without to.", "to go :: No to after had better.", "going :: After had better: the base form."),
        gap("The train has already left.", "It's no use ___.", "running :: it's no use + -ing.", "to run :: it's no use + -ing.", "run :: it's no use + -ing."),
      ],
      build: [
        build("Choose the mountains over the beach.", "I'd|rather|go|to the mountains|than|lie|on a beach.", "I'd rather … than …"),
        build("Ask a colleague politely not to call at night. One word is extra!", "I'd|rather|you|didn't|call|after|ten.", "I'd rather you + past form.", { extra: ["don't"] }),
        build("Warn a friend about the ice.", "You'd|better|not|drive|in|this|weather.", "had better not + verb."),
      ],
      fix: [
        fix("I'd rather to stay at home tonight.", ["I'd rather stay at home tonight.", "I would rather stay at home tonight.", "I'd prefer to stay at home tonight."], /\brather to\b/, "One word is extra.", "would rather + verb, without to. (would prefer + to)", "verb_form"),
        fix("You'd better to see a doctor.", ["You'd better see a doctor."], /\bbetter to\b/, "One word is extra.", "had better + verb, without to.", "verb_form"),
        fix("I'd rather you don't tell anyone.", ["I'd rather you didn't tell anyone.", "I would rather you didn't tell anyone."], /\byou do not\b/, "Change the verb form.", "I'd rather you + past form.", "tenses"),
      ],
      talk: [
        talk("It's Friday night. What would you rather do: go out or stay in? Why?", "I'd rather… than…, because…", "I'd rather stay in than go out, because I've had a crazy week and I want to read.", 11, /\b(rather|sooner)\b/, "Use the phrase: I'd rather … than …", [
          rule(/('d|\bwould) (rather|sooner) to (\w+)/, "$1 $2 $3", "would rather + verb, without to.", "verb_form"),
          rule(/('d|\bhad) better to (go|stay|take|call|sleep|see|leave)\b/, "$1 better $2", "had better + verb, without to.", "verb_form"),
        ]),
        talk("What would you rather your colleagues, friends or neighbours didn't do?", "I'd rather they didn't…", "I'd rather my neighbours didn't drill the walls on Sunday mornings.", 8, /\brather\b.*\b(did not|\w+ed)\b/, "It's about other people: I'd rather they didn't…", [rule(/\brather (they|you|he|she|my \w+) (?:don't|doesn't)\b/, "rather $1 didn't", "I'd rather + person + past form.", "tenses")]),
        talk("Your friend works every night and looks ill. Give strong advice.", "You'd better… It's no use …ing.", "You'd better take a few days off. It's no use working when you can't think clearly.", 11, /\bbetter\b|\bno use\b/, "Be direct: You'd better… It's no use …ing.", [
          rule(/('d|\bhad) better to (\w+)/, "$1 better $2", "had better + verb, without to.", "verb_form"),
          rule(/\bno use to (\w+)/, "no use {$1:ing}", "it's no use + -ing.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "UP-02-05",
    "Today you'll learn to complain to a flatmate or colleague without a fight.",
    [
      "We're supposed to take turns with the cleaning, aren't we? :: supposed to = we agreed on it; take turns = first you, then me",
      "I don't want to sound rude, but the kitchen is a mess. :: a soft start",
      "Would you mind washing up tonight? :: a polite request: mind + -ing",
      "Maybe we could make a rota? :: rota = a list of who does what and when",
      "I see what you mean, but I've been working nights. :: understand first, then explain",
      "That sounds fair. :: I agree, it's right for both of us",
    ],
    {
      understand: [
        q("What is Dana's problem?", "The kitchen is dirty again :: “The kitchen is a mess again.”", "Madina is too loud :: She only talks about the kitchen.", "The fridge is broken :: They put a plan on the fridge."),
        q("What does Madina offer?", "To clean the next two times :: “Would you mind doing it this week? I'll do the next two.”", "To pay a cleaner :: She doesn't say that.", "To move out :: They find a solution."),
        q("How do they solve it?", "With a cleaning plan on the fridge :: “We could make a rota and put it on the fridge.”", "Dana will always clean :: They'll take turns.", "They don't solve it :: “That sounds fair.”"),
      ],
      choose: [
        gap("You both agreed on this last month.", "We ___ to share the bills.", "'re supposed :: be supposed to = it was agreed.", "suppose :: The verb be is needed: we're supposed.", "supposed :: The verb be is missing."),
        gap("Check politely.", "You're responsible for the bins this week, ___?", "aren't you :: You're … → aren't you?", "isn't it :: The tag repeats the verb and the person.", "don't you :: The verb is are, so aren't you."),
        gap("Ask politely.", "Would you mind ___ the music down?", "turning :: mind + -ing.", "to turn :: After mind: -ing.", "turn :: After mind: -ing."),
        gap("You begin a difficult conversation.", "I don't want to ___ picky, but this isn't clean.", "sound :: = seem from my words.", "hear :: You sound picky, other people hear it.", "listen :: The phrase is sound picky."),
      ],
      build: [
        build("Remind your flatmate about the agreement.", "We're|supposed to|take|turns,|aren't|we?", "We're → aren't we?"),
        build("Ask for help with the bags. One word is extra!", "Would|you|mind|helping|me|with|these?", "mind + -ing.", { extra: ["help"] }),
        build("Suggest a plan softly.", "Maybe|we|could|make|a list|of|jobs.", "Maybe we could…"),
      ],
      fix: [
        fix("We supposed to clean on Sundays.", ["We're supposed to clean on Sundays.", "We are supposed to clean on Sundays."], /\bwe supposed\b/, "One small verb is missing.", "be supposed to do.", "to_be"),
        fix("Would you mind to close the window?", ["Would you mind closing the window?"], /\bmind to\b/, "Change the form after mind.", "mind + -ing.", "verb_form"),
        fix("You're cooking tonight, isn't it?", ["You're cooking tonight, aren't you?", "You are cooking tonight, aren't you?"], /\bis not it\b/, "The question at the end must match You're.", "You're…, aren't you?", "questions"),
      ],
      talk: [
        talk("Your flatmate never takes out the rubbish. Start the conversation softly.", "I don't want to sound…, but… We're supposed to…", "I don't want to sound picky, but the rubbish is still here. We're supposed to take turns, aren't we?", 12, /\bsound\b|\bsupposed\b/, "Start softly: I don't want to sound rude, but…", [
          rule(/(?<!\b(?:are|were|aren't) )\b(we|you|they) supposed to\b/, "$1 are supposed to", "be supposed to do.", "to_be"),
          rule(/\b(we're|we are) ([^.?!]*), isn't it\?/i, "$1 $2, aren't we?", "The tag must match the first part: We're…, aren't we?", "questions"),
        ]),
        talk("“Sorry, but I've been so busy at work!” Answer and ask politely for something.", "I see what you mean, but… Would you mind …ing?", "I see what you mean, but I'm tired too. Would you mind doing it tonight, please?", 11, /\bwould you mind\b|\bsee what you mean\b|\bunderstand\b/, "Show respect, then ask: I see what you mean, but… Would you mind …ing?", [rule(/\byou mind to (\w+)/, "you mind {$1:ing}", "mind + -ing.", "verb_form")]),
        talk("Suggest a solution that is fair to both of you.", "Maybe we could…", "Maybe we could make a rota: you do the rubbish this week, and I'll do the next one.", 11, /\bcould\b|\bmaybe\b|\bwhy do not we\b/, "Suggest it softly: Maybe we could…"),
      ],
    },
  ),
  lesson(
    "UP-02-06",
    "Today you'll write a for-and-against essay with strong linking phrases.",
    [
      "It is often said that stress is always harmful. :: many people say this (formal)",
      "One argument in favour of the ban is that people need time to rest. :: in favour of = for; ban = a rule that stops something",
      "Provided that people manage their time, they can finish everything by seven. :: provided that = only if",
      "Even if it's hard at first, people get used to it. :: even if = it doesn't matter if",
      "Even though some people enjoy pressure, most of us need a break. :: even though = although (it's a fact)",
      "All things considered, I believe a ban would do more good than harm. :: the conclusion",
    ],
    {
      understand: [
        q("What is the question of the essay?", "Should people get work emails in the evening? :: “Should companies ban work emails after 7 pm?”", "Should people work at night? :: It's about emails after seven.", "Is email old-fashioned? :: It's about time to rest."),
        q("Which idea is for the ban?", "People need time to rest :: “One argument in favour of the ban is that people need time to rest.”", "Some people enjoy pressure :: This is the other side.", "People can finish by seven only with emails :: They can if they manage their time."),
        q("What comes after “All things considered”?", "The writer's own opinion :: Timur says: “…and then your opinion.”", "A new argument :: It's the conclusion.", "A quotation :: It's the writer's view."),
      ],
      choose: [
        gap("Begin with a common opinion.", "It is often ___ that money brings happiness.", "said :: It is often said that… (passive, formal).", "saying :: We need the third form: said.", "told :: The fixed phrase is it is said that."),
        gap("A condition: only if.", "You can work from home, provided that you ___ online by nine.", "are :: After provided that: present, no will.", "will be :: No will after provided that.", "would be :: No would here."),
        gap("It's a fact that he is rich.", "___ he's rich, he lives in a small flat.", "Even though :: A fact: even though.", "Even if :: This means maybe he's rich, maybe not.", "Despite :: despite + noun or -ing."),
        gap("Start your conclusion.", "All things ___, I'm in favour of the idea.", "considered :: All things considered = after thinking about both sides.", "considering :: The fixed phrase has the third form.", "said :: That phrase is All things considered."),
      ],
      build: [
        build("Give an argument for school uniforms.", "One argument|in favour|of|uniforms|is|that|they|save|time.", "One argument in favour of … is that …"),
        build("Give a condition. One word is extra!", "Phones|are|fine,|provided|that|they|stay|silent.", "provided that + present.", { extra: ["will"] }),
        build("Accept one fact, then disagree.", "Even though|it's|expensive,|most people|still|want|one.", "Even though …, … without but.", { also: ["Most people still want one even though it's expensive"] }),
      ],
      fix: [
        fix("Even though it's hard, but people like it.", ["Even though it's hard, people like it.", "It's hard, but people like it."], /^even though.*\bbut\b/, "One linking word is enough.", "Even though …, … (no but).", "word_order"),
        fix("Provided that people will manage their time, it works.", ["Provided that people manage their time, it works."], /\bpeople will\b/, "It works like if.", "provided that + present, no will.", "tenses"),
        fix("It is often say that sport is healthy.", ["It is often said that sport is healthy."], /\boften say\b/, "It's a passive. Use the third form.", "It is said that…", "verb_form"),
      ],
      talk: [
        talk("Essay: “Should companies ban work emails after 7 pm?” Write the opening and one argument for the ban.", "It is often said that… One argument in favour of…", "It is often said that good workers are always online. One argument in favour of the ban is that people need rest.", 16, /\boften said\b|\bin favour\b/, "Use both: It is often said that… One argument in favour of the ban is that…", [
          rule(/\bit is often (?:say|told|saying)\b/i, "it is often said", "It is often said that…", "verb_form"),
          rule(/\bin favou?r for\b/, "in favour of", "in favour of something.", "prepositions"),
        ]),
        talk("Now the other side.", "Even though… / Even if…", "Even though everyone needs a break, some people work with clients in other time zones.", 11, /\beven (though|if)\b|\bhowever\b|\bother hand\b/, "Show the other side: Even though…, …", [rule(/\b(even though|although) ([^.,]+), but\b/i, "$1 $2,", "even though without but.", "word_order")]),
        talk("Write your conclusion with one condition.", "All things considered, … provided that…", "All things considered, I'm in favour of the ban, provided that urgent calls are still allowed.", 11, /\bconsidered\b|\bprovided\b/, "Use both: All things considered, … provided that…", [rule(/\bprovided (that )?((?:\w+ ){1,3})will (?!not)/, "…", "provided that + present, no will.", "tenses")]),
      ],
    },
  ),
  lesson(
    "UP-R1-01",
    "Today you'll review topics 0–2 while you plan a surprise party for a friend.",
    [
      "We're meeting at Dana's at seven — it's all arranged. :: an arrangement",
      "Madina had been working nights for months before she got a weekend off. :: a long activity before a past moment",
      "We used to share a tiny room, and we would talk till three in the morning. :: a state; then a repeated action",
      "She comes across as serious, but she's really funny. :: seems serious to others",
      "This café is nowhere near as cosy as Dana's flat. :: a very big difference",
      "I'd rather keep it small than invite everyone. :: I'd prefer to",
    ],
    {
      understand: [
        q("What are they celebrating?", "Madina's first year at the hospital :: “Madina's had a year at the hospital.”", "Madina's birthday :: Nobody says it's her birthday.", "Dana's new flat :: The party is at her flat."),
        q("Does Madina know about the party?", "No, it's a surprise :: “She has no idea.”", "Yes, she arranged it :: Dana did.", "She's only guessing :: She has no idea."),
        q("Where does Timur want the party?", "At Dana's, with few people :: “A restaurant is nowhere near as cosy as your flat. I'd rather keep it small.”", "In a restaurant :: He thinks it's less cosy.", "In the old dorm :: That's only a memory."),
      ],
      choose: [
        gap("The table is booked, everyone knows.", "We ___ at eight on Friday.", "'re meeting :: An arrangement: are + -ing.", "meet :: This is for timetables and habits.", "'d meet :: This is imaginary."),
        gap("Your sister studied for hours before she fell asleep.", "She ___ for six hours when she fell asleep.", "'d been studying :: Duration up to a past moment.", "'s been studying :: The story is in the past.", "studied :: Show that it came before: had been."),
        gap("A state in the past.", "We ___ a dog called Aktos.", "used to have :: A state: used to.", "would have :: Not for states.", "use to have :: In a positive sentence: used to."),
        gap("You prefer a small wedding.", "I'd rather ___ only close friends.", "invite :: would rather + base form.", "to invite :: No to after would rather.", "inviting :: After would rather: the base form."),
      ],
      build: [
        build("Compare your cooking with your mum's.", "My soup|is|nowhere near|as|good|as|my mum's.", "nowhere near as … as …"),
        build("Remember school evenings. One word is extra!", "We|would|ride|our bikes|until|it|got|dark.", "would + base form.", { extra: ["rode"] }),
        build("Describe a colleague: first impression and truth.", "She|comes across as|strict,|but|she's|actually|very|kind.", "comes across as…, but she's actually…"),
      ],
      fix: [
        fix("We would share a tiny room at university.", ["We used to share a tiny room at university.", "We shared a tiny room at university."], /\bwe would share\b/, "Sharing a room for years is a state.", "States: used to, not would.", "tenses"),
        fix("I'd rather to keep it small.", ["I'd rather keep it small.", "I would rather keep it small."], /\brather to\b/, "One word is extra.", "would rather + verb, without to.", "verb_form"),
        fix("She was tired because she has been working all night.", ["She was tired because she had been working all night.", "She was tired because she'd been working all night."], /\bhas been\b/, "The whole story is in the past.", "was tired ← had been working.", "tenses"),
      ],
      talk: [
        talk("You're planning a surprise party. What have you arranged, and what would you rather avoid?", "We're …ing at… I'd rather…", "We're meeting at my place at seven on Saturday. I'd rather keep it small, so please don't tell everyone.", 13, /\brather\b|\b(are|am|is) \w+ing\b/, "Use both: We're meeting at… I'd rather…", [rule(/\brather to\b/, "rather", "would rather + verb, without to.", "verb_form")]),
        talk("Make a short speech about your friend: how do they come across, and what are they really like?", "… comes across as…, but…", "Madina comes across as serious, but she's actually the funniest person I know. She's also incredibly hard-working.", 13, /\bcomes? across\b|\bseems?\b/, "Use the phrase: … comes across as…, but…"),
        talk("Share an old memory with your friend.", "We used to… We would…", "We used to live in the same building, and we would talk on the stairs for hours.", 11, /\bused to\b|\bwould\b/, "Remember together: We used to… We would…"),
      ],
    },
  ),
];
