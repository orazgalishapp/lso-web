import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** English for Work (optional course), part 2 «On the Team» and Review 2. */
export const EW_02 = [
  lesson(
    "EW-02-01",
    "Today you'll learn to ask for help and check what people mean in your first week at work.",
    [
      "I was wondering if you could show me the system. :: a very polite request",
      "Would you mind explaining that again? :: please explain it again; the answer is “Not at all”",
      "Just to check: do you mean this Friday? :: I want to be sure",
      "Who should I talk to about the budget? :: which person can help",
      "I'm still getting used to the new system. :: it's new for me, but it's becoming easier",
      "I didn't quite catch your name. :: I didn't hear it well",
    ],
    {
      understand: [
        q("What isn't clear in Marat's first sentence?", "Which day he means :: Dana asks: “Do you mean this Friday?”", "Who he is :: They already work together.", "Where the office is :: They are in the office."),
        q("Why does Dana ask Marat to explain again?", "He showed it too quickly :: “Not at all. I was too fast.”", "She wasn't listening :: Marat says it was his speed.", "The system is broken :: It works."),
        q("What does Marat mean by “Not at all”?", "He is happy to explain again :: Would you mind…? – Not at all = no problem.", "He refuses to explain :: The opposite!", "He doesn't know the answer :: He explains it."),
      ],
      choose: [
        gap("Ask a busy colleague very politely.", "I was wondering if ___ help me.", "you could :: After if: normal word order.", "could you :: After if: you could.", "you can to :: can has no to."),
        gap("You didn't understand. Ask again.", "Would you mind ___ that again?", "saying :: mind + -ing.", "to say :: mind + -ing.", "say :: mind + -ing."),
        gap("You need the right person.", "Who should I talk ___ about a new laptop?", "to :: talk to a person about a thing.", "with to :: One little word is enough.", "at :: talk to a person."),
        gap("The program is new for you.", "I'm still getting used to ___ in this program.", "working :: get used to + -ing.", "work :: Here to is followed by -ing.", "worked :: get used to + -ing."),
      ],
      build: [
        build("Ask for a file very politely.", "I|was|wondering|if|you|could|send|me|the file.", "I was wondering if you could…"),
        build("Check what somebody means.", "Just|to check:|do|you|mean|next|Monday?", "Just to check: do you mean…?"),
        build("Ask somebody to wait. One word is extra!", "Would|you|mind|waiting|a|minute?", "mind + -ing", { extra: ["to"] }),
      ],
      fix: [
        fix("Would you mind to explain it again?", ["Would you mind explaining it again?"], /\bmind to\b/, "After mind, which form?", "mind + -ing", "verb_form"),
        fix("I was wondering if could you help me.", ["I was wondering if you could help me."], /\bif could you\b/, "After if, change the order.", "if you could…", "word_order"),
        fix("Could you explain me the plan?", ["Could you explain the plan to me?", "Could you explain the plan?"], /\bexplain me\b/, "You explain something to somebody.", "explain something to me", "word_order"),
      ],
      talk: [
        talk("It's your first day. Ask a colleague to show you something.", "I was wondering if you could…", "Hi, I'm new here. I was wondering if you could show me where the printer is.", 11, /\bwondering\b|\bcould you\b|\bwould you\b/, "Ask very politely: I was wondering if you could…", [rule(/\bif could you\b/, "if you could", "After if: normal word order.", "word_order"), rule(/\bexplain me\b/, "explain to me", "explain something to somebody.", "word_order")]),
        talk("Your manager says: “We need it soon.” Check what they mean.", "Just to check: do you mean…?", "Just to check: do you mean today, or is tomorrow morning all right?", 9, /\bcheck\b|\bmean\b|\bwhen\b/, "Don't guess. Ask: Just to check: do you mean…?"),
        talk("What was or is new for you in a job, a course or a new place?", "I'm still getting used to…", "I'm still getting used to getting up at six, but I already know everybody's name.", 11, /\bused to\b/, "Try: I'm still getting used to…", [rule(/\bgetting used to (work|live|get|speak|write|use|drive|study)\b(?! (?:hours|days|rules))/, "getting used to {$1:ing}", "get used to + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "EW-02-02",
    "Today you'll learn to own a mistake at work and offer a plan, without excuses.",
    [
      "I'm afraid I've sent the wrong file. :: a soft way to give bad news",
      "That was my fault. I should have checked the date. :: it was a good idea, but I didn't do it",
      "I mixed up the dates, which caused a lot of confusion. :: which = this whole situation",
      "I take full responsibility for the mistake. :: formal: I did it, nobody else",
      "Here's what I'm going to do: call the client today. :: my plan",
      "I'll make sure it doesn't happen again. :: I'll do everything so that it never repeats",
    ],
    {
      understand: [
        q("What is the problem?", "There's no bus for one of the groups :: “One group has no bus on Thursday.”", "The client has cancelled :: The client doesn't know yet.", "Marat is ill :: Nobody says that."),
        q("Whose mistake does Dana say it was?", "Her own :: “That was my fault. I should have checked the date with Marat.”", "Marat's :: She should have checked with him, but she doesn't blame him.", "The client's :: She doesn't say that."),
        q("Why does Mrs Akhmetova thank Dana?", "Dana told her at once :: “Thank you for telling me straight away.”", "The bus has arrived :: Not yet.", "Dana worked at the weekend :: Nobody says that."),
      ],
      choose: [
        gap("It was a good idea, but you didn't do it.", "I should ___ you first.", "have asked :: should have + past participle: too late now.", "ask :: This is advice for the future.", "asked :: have is missing."),
        gap("Say what happened because of your mistake.", "I forgot the meeting, ___ meant extra work for you.", "which :: which = this whole situation.", "what :: After a comma: which.", "it :: Two sentences can't be joined with it."),
        gap("Give bad news softly.", "I'm ___ I've missed the deadline.", "afraid :: I'm afraid = I'm sorry to say.", "scared :: This is real fear.", "sorry for :: I'm sorry, but… or I'm afraid…"),
        gap("Promise that it won't repeat.", "I'll make ___ it doesn't happen again.", "sure :: make sure = check that it is so.", "safe :: The phrase is make sure.", "certainly :: The phrase is make sure."),
      ],
      build: [
        build("Say what was right to do, but you didn't do it.", "I|should|have|read|the email|more|carefully.", "should have + past participle"),
        build("Present your plan.", "Here's|what|I'm|going|to|do|this|morning.", "Here's what I'm going to do…"),
        build("Explain the result of your mistake. One word is extra!", "I|sent|the wrong list,|which|caused|a delay.", "…, which caused…", { extra: ["what"] }),
      ],
      fix: [
        fix("I should checked the address.", ["I should have checked the address."], /\bshould checked\b/, "One word is missing after should.", "should have + past participle", "verb_form"),
        fix("I'm sorry for be late with the report.", ["I'm sorry for being late with the report.", "I'm sorry I'm late with the report.", "I'm sorry to be late with the report."], /\bfor be\b/, "After for, which form?", "sorry for + -ing", "verb_form"),
        fix("I'll make sure it will not happen again.", ["I'll make sure it doesn't happen again.", "I'll make sure it does not happen again.", "I'll make sure that it doesn't happen again."], /\bit will not\b/, "After make sure, use the present.", "make sure it doesn't…", "tenses"),
      ],
      talk: [
        talk("You sent a client the wrong price. Tell your manager.", "I'm afraid I've… That was my fault. I should have…", "I'm afraid I've sent the client an old price. That was my fault. I should have checked the new list.", 15, /\bafraid\b|\bmy fault\b|\bshould have\b|\bmy mistake\b/, "Bad news softly, then own it: I'm afraid I've… That was my fault.", [
          rule(/\bshould (checked|asked|called|sent|told|written|looked)\b/, "should have $1", "should have + past participle.", "verb_form"),
          rule(/\bshould have (check|ask|call|send|tell|write|look)\b/, "should have {$1:pp}", "should have + past participle.", "verb_form"),
        ]),
        talk("Now give your plan.", "Here's what I'm going to do:…", "Here's what I'm going to do: call the client now, say sorry and send the right price before noon.", 15, /\bgoing to\b|\bwill\b/, "Start with: Here's what I'm going to do:…"),
        talk("Tell about a small mistake you once made and what you learned.", "I once…, which… Next time…", "I once forgot my passport, which meant a very long taxi ride. Now I check my bag twice before every trip.", 15, /\bwhich\b|\bshould have\b|\bforgot\b|\bmistake\b|\bnow\b/, "Say what happened and what you do now.", [rule(/, what (meant|caused|made)\b/, ", which $1", "After a comma: which.", "relative_clauses")]),
      ],
    },
  ),
  lesson(
    "EW-02-03",
    "Today you'll learn to raise a problem calmly and to take criticism well.",
    [
      "There's something I'd like to talk to you about. :: a calm, serious start",
      "What bothers me is that the files come late. :: names the problem, not the person",
      "When the plan comes late, I have to work in the evening. :: a fact and what it means for me",
      "It would really help if you could send it by noon. :: a polite request; by noon = at 12 or earlier",
      "I didn't realise it was a problem. Thanks for telling me. :: a good answer to criticism",
      "I see what you mean, but I was waiting for the prices. :: I understand, but here is my reason",
    ],
    {
      understand: [
        q("Does Dana like Kamila's work?", "Yes, but not the timing :: “I love the design. What bothers me is that the files come late.”", "No, she hates the design :: She loves it.", "She hasn't seen it :: She has."),
        q("What happens when the files are late?", "Dana and Marat have to stay and work :: “Marat and I have to work in the evening.”", "The client gets angry :: Nobody mentions the client.", "Kamila works at night :: It's Dana and Marat."),
        q("How does Kamila react in the end?", "She thanks Dana and agrees :: “Thanks for telling me… Fair enough.”", "She gets angry :: She stays calm.", "She asks for more time :: She agrees to noon."),
      ],
      choose: [
        gap("Name the problem without blaming the person.", "___ bothers me is that we start late.", "What :: What bothers me is that…", "That :: What … is that…", "It :: It bothers me that… is possible, but not with is that."),
        gap("Ask for a change politely.", "It would help if you ___ tell me earlier.", "could :: It would help if you could…", "will :: After would … if: could.", "must :: Too strong, and wrong here."),
        gap("The file must arrive at 12 or before.", "Could you send it ___ noon?", "by :: by = not later than.", "until :: until = all the time up to noon.", "since :: since = from noon on."),
        gap("A colleague tells you about a problem. React well.", "I didn't ___ it was a problem.", "realise :: realise = understand something for the first time.", "recognise :: recognise = know a person or thing you have seen before.", "remind :: remind = help somebody remember."),
      ],
      build: [
        build("Start a serious talk calmly.", "There's|something|I'd|like|to talk|to you|about.", "There's something I'd like to…"),
        build("Name the problem. One word is extra!", "What|bothers|me|is|that|nobody|answers.", "What bothers me is that…", { extra: ["it"] }),
        build("Ask for a change.", "It|would|help|if|you|could|write|a short|message.", "It would help if you could…"),
      ],
      fix: [
        fix("What bothers me it is the noise.", ["What bothers me is the noise."], /\bme it is\b/, "One word is extra.", "What bothers me is…", "word_order"),
        fix("It would help if you will call me first.", ["It would help if you called me first.", "It would help if you could call me first."], /\bif you will\b/, "After would help if, don't use will.", "It would help if you could…", "conditionals"),
        fix("Why didn't you say me about it?", ["Why didn't you tell me about it?"], /\bsay me\b/, "say or tell?", "tell somebody; say something", "vocabulary"),
      ],
      talk: [
        talk("A colleague talks loudly on the phone next to you. Start the talk calmly.", "There's something… What bothers me is that…", "Do you have a minute? There's something I'd like to talk about. When you're on the phone, I can't hear my clients.", 17, /\bsomething\b|\bbothers\b|\bwhen you\b/, "A calm start and a fact: There's something I'd like to… When…, I…", [
          rule(/\bbothers me it is\b/, "bothers me is", "No extra it.", "word_order"),
          rule(/\bYou always\b/, "…", "“You always” sounds like an attack. Say a fact: When…, I…", "vocabulary"),
        ]),
        talk("Now ask for what you need.", "It would really help if you could…", "It would really help if you could take long calls in the meeting room.", 11, /\bhelp\b|\bcould\b|\bwould you mind\b/, "Try: It would really help if you could…", [rule(/\bwould (really )?help if you will\b/, "would $1help if you could", "would help if you could…", "conditionals")]),
        talk("Your colleague says: “You often forget to answer my messages.” React well.", "I didn't realise… Thanks for…", "I'm sorry, I didn't realise you were waiting. Thanks for telling me. I'll answer the same day from now on.", 14, /\brealise\b|\brealize\b|\bthanks\b|\bthank\b|\bsee what you mean\b|\bsorry\b/, "No fight: I didn't realise… Thanks for telling me."),
      ],
    },
  ),
  lesson(
    "EW-02-04",
    "Today you'll learn to talk about focus, priorities and deadlines, and how you work best.",
    [
      "I work best in the morning. :: this is my strongest time",
      "I get distracted by messages. :: they pull my attention away from work",
      "I try not to put things off until the last minute. :: put off = do later",
      "Unless it's urgent, I answer after lunch. :: if it isn't urgent",
      "I always start with the hardest task, otherwise I never get round to it. :: if I don't / find the time to do it",
      "I managed to meet the deadline. :: I finished on time, and it wasn't easy",
    ],
    {
      understand: [
        q("Why does Dana work late?", "Messages take her attention all day :: “I get distracted by them all day, and then I work late.”", "She starts at noon :: She doesn't say that.", "Her manager asks her to :: Nobody says that."),
        q("What does Timur do before eleven?", "He keeps his messages off :: “I turn them off until eleven.”", "He answers every message :: The opposite.", "He has meetings :: He doesn't mention any."),
        q("Why isn't Timur's team angry with him?", "He explained his reasons :: “I told the team why.”", "He is the owner :: He's a team lead, and that isn't the reason.", "They don't write to him :: They do; he answers later."),
      ],
      choose: [
        gap("Noise makes it hard for you to think.", "I get distracted ___ noise.", "by :: distracted by something.", "with :: distracted by.", "of :: distracted by."),
        gap("You always do hard things later.", "I often put difficult tasks ___.", "off :: put off = do later.", "on :: put on = wear.", "out :: put out = stop a fire."),
        gap("You only answer at night if it's very important.", "___ it's urgent, I don't answer at night.", "Unless :: = if it isn't urgent.", "If :: This would mean you ignore urgent things!", "Otherwise :: This starts the second part: …, otherwise…"),
        gap("It was hard, but you finished on time.", "I managed ___ the deadline.", "to meet :: manage to + verb.", "meeting :: manage to + verb.", "meet :: to is missing."),
      ],
      build: [
        build("Say when you are strongest.", "I|work|best|in|a quiet|room.", "I work best in…"),
        build("Say why you write things down.", "I|make|a list,|otherwise|I|forget|something.", "…, otherwise I…"),
        build("Say when you change your plan. One word is extra!", "Unless|it's|really|urgent,|I|do|it|tomorrow.", "Unless = if not", { extra: ["isn't"] }),
      ],
      fix: [
        fix("Unless it isn't urgent, I answer tomorrow.", ["Unless it's urgent, I answer tomorrow.", "If it isn't urgent, I answer tomorrow."], /\bunless it is not\b/, "unless already means if not.", "unless = if not", "conditionals"),
        fix("I managed finishing the report.", ["I managed to finish the report."], /\bmanaged finishing\b/, "manage + which form?", "manage to + verb", "verb_form"),
        fix("I get distracted from my phone.", ["I get distracted by my phone."], /\bdistracted from\b/, "The phone does it to you. Which little word?", "distracted by something", "prepositions"),
      ],
      talk: [
        talk("When and where do you work or study best? Why?", "I work best…, because…", "I work best early in the morning, because the house is quiet and nobody writes to me.", 12, /\bbest\b|\bbecause\b/, "Say when and why: I work best…, because…"),
        talk("What distracts you, and what do you do about it?", "I get distracted by…, so I…", "I get distracted by my phone, so I leave it in another room until lunch.", 12, /\bdistracted\b|\bdistracts\b|\bso\b/, "Try: I get distracted by…, so I…", [rule(/\bdistracted (from|with) (my|the|noise|messages|people|social)\b/, "distracted by $2", "distracted by something.", "prepositions")]),
        talk("How do you get things done on time?", "I start with…, otherwise… Unless…", "I start with the hardest task, otherwise I never do it. Unless it's urgent, I answer messages later.", 14, /\botherwise\b|\bunless\b|\bdeadline\b|\bstart with\b|\blist\b/, "Use otherwise or unless: I start with…, otherwise I…", [rule(/\bunless (it|I|we|they) (isn't|don't|aren't)\b/i, "…", "unless already means if not, so the verb after it is positive.", "conditionals")]),
      ],
    },
  ),
  lesson(
    "EW-02-05",
    "Today you'll learn to suggest, disagree politely and finish a meeting with a clear plan.",
    [
      "Can I add something here? :: a polite way to start speaking in a meeting",
      "How about offering two routes? :: a suggestion; how about + -ing",
      "I see your point, but it might cost more. :: I understand, but I don't fully agree",
      "I'd suggest that we start with one group. :: a careful, formal suggestion",
      "So we've agreed to test one route in May. :: says the decision at the end",
      "Who's going to take care of the prices? :: who will do this part",
    ],
    {
      understand: [
        q("Why does Kamila want two short routes?", "A long route is tiring :: “People get tired on a long route.”", "Two routes are cheaper :: Marat thinks they cost more.", "She doesn't like buses :: She doesn't say that."),
        q("What worries Marat?", "The price of a second bus :: “It might cost more. We'd need two buses.”", "The weather in May :: Nobody mentions it.", "Kamila's design :: Nobody mentions it."),
        q("What do they decide?", "To try one short route first :: “So we've agreed to test one short route in May.”", "To cancel the trip :: They don't.", "To wait for Erik :: They decide themselves."),
      ],
      choose: [
        gap("Suggest something.", "How about ___ the client first?", "asking :: How about + -ing.", "to ask :: How about + -ing.", "we asking :: How about asking…"),
        gap("You partly agree.", "I see your ___, but we have no time.", "point :: I see your point = I understand your idea.", "opinion :: The phrase is I see your point.", "look :: The phrase is I see your point."),
        gap("Suggest something carefully.", "I'd suggest that we ___ a week.", "wait :: suggest that we + base form.", "to wait :: No to after suggest that we.", "waiting :: suggest waiting, or suggest that we wait."),
        gap("Say the decision at the end.", "So we've agreed ___ on Monday.", "to meet :: agree to + verb.", "meeting :: agree to + verb.", "meet :: to is missing."),
      ],
      build: [
        build("Join the discussion politely.", "Can|I|say|something|about|the price?", "Can I say something…?"),
        build("Disagree politely.", "I|see|your|point,|but|clients|may not|like|it.", "I see your point, but…"),
        build("Find the right person for a task. One word is extra!", "Who's|going|to|take|care|of|the drivers?", "take care of something", { extra: ["about"] }),
      ],
      fix: [
        fix("I suggest you to start earlier.", ["I suggest that you start earlier.", "I suggest you start earlier.", "I suggest starting earlier."], /\bsuggest you to\b/, "No to after suggest you.", "suggest that you + verb", "verb_form"),
        fix("I'm not agree with this plan.", ["I don't agree with this plan.", "I do not agree with this plan."], /\bam not agree\b/, "agree is a verb, like know or think.", "I don't agree", "verb_form"),
        fix("How about to ask Marat?", ["How about asking Marat?"], /\babout to ask\b/, "After about, which form?", "How about + -ing?", "verb_form"),
      ],
      talk: [
        talk("Your team wants to plan a day out together. Suggest something and say why.", "How about…? I'd suggest that we…", "How about going to the mountains on Saturday? I'd suggest that we leave early, because the roads are quieter in the morning.", 14, /\bhow about\b|\bsuggest\b|\bwhy do not we\b|\bcould\b/, "Start with: How about …ing? or I'd suggest that we…", [
          rule(/\bhow about to (go|meet|ask|start|take|visit|have|make|do|try)\b/i, "how about {$1:ing}", "How about + -ing.", "verb_form"),
          rule(/\bsuggest (you|us) to\b/, "suggest that we", "suggest that we + verb.", "verb_form"),
        ]),
        talk("A colleague says: “Let's meet every morning at eight.” You don't fully agree.", "I see your point, but…", "I see your point, but some of us have children. How about meeting twice a week at nine?", 13, /\bsee your point\b|\bbut\b|\bsee what you mean\b/, "Agree with a part first: I see your point, but…", [rule(/\bI(?:'m| am) not agree\b/, "I don't agree", "agree is a verb: I don't agree.", "verb_form")]),
        talk("Finish the meeting: say the decision, and who does what.", "So we've agreed to… … is going to…", "So we've agreed to meet twice a week. Kamila is going to book the room, and I'll write to everyone today.", 16, /\bagreed\b|\bgoing to\b|\bwill\b/, "Say the decision and the names: So we've agreed to… … is going to…", [rule(/\bagreed (meet|start|test|try|go|wait|send)\b/, "agreed to $1", "agree to + verb.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "EW-R2-01",
    "Today you'll use the whole course: a trip goes wrong, and you help the team to fix it.",
    [
      "I'm afraid we've got a problem: the hotel has cancelled. :: bad news, said calmly",
      "We should have confirmed it in writing. :: it was right to do, but we didn't",
      "What worries me is that the group arrives tomorrow. :: the main danger",
      "How about calling the hotel next door? :: a suggestion",
      "Unless they answer by noon, we'll need another plan. :: if they don't answer",
      "So Marat is going to call the driver, and I'll write to the client. :: who does what",
    ],
    {
      understand: [
        q("Why is it urgent?", "The guests come the next day :: “But the group arrives tomorrow!”", "The hotel closes at noon :: Noon is the team's own limit.", "Erik is angry :: He isn't."),
        q("What was the mistake?", "They had nothing in writing from the hotel :: “We should have confirmed it in writing.”", "They called the wrong hotel :: Nobody says that.", "They forgot the client :: Nobody says that."),
        q("What does Erik see when he comes?", "The team can manage without him :: “I see you don't need me!”", "Everybody is shouting :: They stay calm.", "The guests have arrived :: They arrive tomorrow."),
      ],
      choose: [
        gap("It's too late now, but it was a good idea.", "We should ___ earlier.", "have called :: should have + past participle.", "call :: This is about the future.", "called :: have is missing."),
        gap("Say your main worry.", "What worries me ___ that we have only one bus.", "is :: What worries me is that…", "it is :: No extra it.", "are :: What … is…"),
        gap("If they don't agree, you will change the date.", "Unless the client ___, we'll change the date.", "agrees :: unless + present.", "will agree :: No will after unless.", "doesn't agree :: unless already means if not."),
        gap("Suggest a solution.", "How about ___ a guest house?", "trying :: How about + -ing.", "to try :: How about + -ing.", "we try to :: How about trying…"),
      ],
      build: [
        build("Give the bad news.", "I'm|afraid|the guide|is|ill|and|can't|come.", "I'm afraid…", { also: ["I'm afraid the guide can't come and is ill."] }),
        build("Say when you need a new plan. One word is extra!", "Unless|they|answer|by|noon,|we'll|change|the hotel.", "unless + present", { extra: ["will"] }),
        build("Share the work.", "Kamila|is|going|to check|the prices|before|lunch.", "… is going to…", { keep: true }),
      ],
      fix: [
        fix("We should confirmed the booking.", ["We should have confirmed the booking."], /\bshould confirmed\b/, "One word is missing after should.", "should have + past participle", "verb_form"),
        fix("Unless they will answer, we'll call again.", ["Unless they answer, we'll call again."], /\bunless they will\b/, "After unless, no will.", "unless + present", "conditionals"),
        fix("I'm good in staying calm.", ["I'm good at staying calm."], /\bgood in\b/, "Which little word goes after good?", "good at + -ing", "prepositions"),
      ],
      talk: [
        talk("The day before a trip your guide is ill. Tell the team and say what worries you.", "I'm afraid… What worries me is that…", "I'm afraid we've got a problem: our guide is ill. What worries me is that the group arrives at eight.", 16, /\bafraid\b|\bworries\b|\bproblem\b/, "Bad news calmly: I'm afraid… What worries me is that…", [rule(/\bworries me it is\b/, "worries me is", "No extra it.", "word_order")]),
        talk("Suggest a solution and share the work.", "How about…? … is going to…, and I'll…", "How about asking Erik to guide them? Marat is going to call him, and I'll write to the client.", 16, /\bhow about\b|\bsuggest\b|\bgoing to\b|\bwill\b/, "A suggestion, then names: How about…? … is going to…, and I'll…", [rule(/\bunless (they|he|she|we|it|the client) will\b/i, "unless $1", "No will after unless.", "conditionals")]),
        talk("The course is over! What can you do in English at work now, and what is your next goal?", "I've learned to… My goal is to…", "I've learned to answer interview questions and to disagree politely. My next goal is to lead a meeting in English.", 15, /\blearned\b|\blearnt\b|\bcan\b|\bgoal\b|\bgood at\b/, "Name one thing you can do now and one goal: I've learned to… My goal is to…"),
      ],
    },
  ),
];
