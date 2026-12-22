import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 4 «A City That Changes» and Review 2. */
export const AD_04 = [
  lesson(
    "AD-04-01",
    "Today you'll learn to describe change precisely: modify, transform, adapt, a change of heart.",
    [
      "The old factory area has been completely transformed. :: transform = change completely",
      "They've modified the plans after complaints from residents. :: modify = change a little to improve",
      "On the whole, it's a change for the better. :: now it's better than before",
      "I had a change of heart about moving to the city. :: I changed my opinion or feelings",
      "It took me a while to adapt to the noise. :: adapt to = get used to new conditions",
      "The street is unrecognisable now. :: so different that you don't recognise it",
    ],
    {
      understand: [
        q("Why did they change the plans?", "To keep the old trees :: “They modified the plans to save the old trees.”", "To build more cafés :: The trees were the reason.", "Erlan asked them to :: He didn't like the idea at first."),
        q("How did Erlan's opinion change?", "He hated it, but now he likes it :: “I had a change of heart. At first I hated the idea.”", "He liked it, but now he hates it :: It's the other way round.", "It didn't change :: a change of heart = a new opinion."),
        q("What was hard for Erlan to get used to?", "The cafés :: “It took me a while to adapt to the cafés, though!”", "The trees :: They saved the trees.", "The factory noise :: The factories are gone."),
      ],
      choose: [
        gap("A grey yard has become a beautiful garden.", "The yard has been completely ___.", "transformed :: = changed completely.", "modified :: = changed only a little.", "adapted :: = changed to fit new conditions."),
        gap("You were against the dog. Now you love it.", "I had a change of ___.", "heart :: a change of heart = new feelings about something.", "soul :: The idiom is a change of heart.", "head :: You change your mind, but have a change of heart."),
        gap("It's better than before.", "It's a change ___ the better.", "for :: a change for the better / for the worse.", "to :: The preposition is for.", "in :: The preposition is for."),
        gap("Now you live without a car.", "I had to adapt to ___ without a car.", "living :: adapt to + -ing.", "live :: Here to is a preposition: + -ing.", "be live :: This form is wrong."),
      ],
      build: [
        build("Describe your old school after repairs.", "My|old|school|is|completely|unrecognisable|now.", "completely unrecognisable."),
        build("Say how long it took you to get used to the city. One word is extra!", "It|took|me|a year|to|adapt|to|the traffic.", "It took me + time + to do.", { extra: ["for"] }),
        build("The café has changed its menu a little.", "They've|slightly|modified|the menu|since|last|summer.", "slightly modified = changed a little.", { also: ["Since last summer they've slightly modified the menu"] }),
      ],
      fix: [
        fix("It's a change to better.", ["It's a change for the better.", "It is a change for the better."], /\bto better\b/, "Change the preposition and add an article.", "a change for the better.", "prepositions"),
        fix("I adapted to live in a big city.", ["I adapted to living in a big city."], /\bto live\b/, "Here to is a preposition.", "adapt to + -ing.", "verb_form"),
        fix("The area has completely transformed by the city.", ["The area has been completely transformed by the city."], /\bhas completely\b/, "The city did it. It's a passive.", "has been + third form.", "verb_form"),
      ],
      talk: [
        talk("Which place in your town has changed the most? Is it a change for the better?", "… has been completely transformed.", "The old bazaar has been completely transformed. It's cleaner now, but I'm not sure it's a change for the better.", 15, /\btransformed\b|\bunrecognisable\b|\bfor the (better|worse)\b|\bchanged\b/, "Use precise words: … has been transformed. It's a change for the better.", [
          rule(/\ba change to (?:the )?better\b/, "a change for the better", "a change for the better.", "prepositions"),
        ]),
        talk("What was hard to adapt to: a new city, job or schedule?", "It took me a while to adapt to…", "It took me a while to adapt to working at home, because my cat wanted to join every meeting.", 14, /\badapt(ed)?\b|\bused to\b/, "Use the phrase: It took me a while to adapt to…", [rule(/\badapt(ed)? to (live|be|wake|get|speak)\b/, "adapt$1 to {$2:ing}", "adapt to + -ing.", "verb_form")]),
        talk("When did you have a change of heart about something? What changed your mind?", "At first I…, but then I had a change of heart.", "At first I thought running was boring, but then I had a change of heart when my friend took me to the park.", 16, /\bchange of heart\b/, "Use the idiom: … but then I had a change of heart."),
      ],
    },
  ),
  lesson(
    "AD-04-02",
    "Today you'll learn elegant conditionals without if: Had I known…, Should you need…, Were I in your shoes…",
    [
      "Had I known it would take so long, I'd have started earlier. :: = If I had known…",
      "Should you need anything, just call me. :: = If you need anything…",
      "Were I in your shoes, I'd take the job. :: = If I were you…",
      "Were it not for Zarina, the old house would have been knocked down. :: = Without Zarina…; knock down = destroy a building",
      "Supposing they close the old market, where would people go? :: imagine that…",
      "But for your help, we'd never have finished on time. :: = Without your help…",
    ],
    {
      understand: [
        q("What is Dana's question?", "Whether to take a job in Astana :: “I've been offered a job in Astana.”", "Whether to sell Zarina's house :: Nobody is selling a house.", "Whether to start eco-tours :: They have already started."),
        q("What does Zarina advise?", "To wait a year :: “Were I in your shoes, I'd wait a year.”", "To go at once :: She'd wait.", "To ask Erik :: She only mentions his eco-tours."),
        q("“Had I known it would be so hard, I'd never have applied!” What do we learn?", "Dana didn't know, and she applied :: It's about an imaginary past.", "Dana knew everything :: Had I known = I didn't know.", "Dana didn't apply :: She applied and got an offer."),
      ],
      choose: [
        gap("= If I had seen the forecast…", "___ the forecast, I'd have taken a coat.", "Had I seen :: Had + subject + third form = If I had seen.", "Have I seen :: We need the past perfect: had.", "I had seen :: Without if, had comes first."),
        gap("= If you have any questions…", "___ you have any questions, please email us.", "Should :: Should you have… = If you have…", "Would :: This pattern uses should.", "Did :: This pattern uses should."),
        gap("= Without the firefighters…", "___ for the firefighters, the house would have burned down.", "But :: But for = without.", "Only :: The phrase is but for.", "Except :: The phrase is but for."),
        gap("= If it weren't for my alarm…", "Were it ___ for my alarm, I'd sleep till noon.", "not :: Were it not for…", "no :: Were it not for…", "without :: Were it not for…"),
      ],
      build: [
        build("Regret that you didn't know the date.", "Had|I|known|the date,|I'd|have|come.", "Had I known = If I had known."),
        build("Offer help in an email. One word is extra!", "Should|you|need|a hand,|just|let|me|know.", "Should you need = If you need.", { extra: ["if"], also: ["Just let me know should you need a hand"] }),
        build("Thank a colleague: without them, you'd have failed.", "But|for|your|advice,|I'd|have|given|up.", "But for = without."),
      ],
      fix: [
        fix("Had I knew about it, I'd have come.", ["Had I known about it, I'd have come.", "Had I known about it, I would have come."], /\bknew\b/, "Use the third form after Had I…", "Had I known.", "verb_form"),
        fix("If I would have known, I'd have helped.", ["If I had known, I'd have helped.", "Had I known, I'd have helped.", "If I had known, I would have helped.", "Had I known, I would have helped."], /\bif i would\b/, "No would after if.", "If I had known / Had I known.", "tenses"),
        fix("Were I in your shoes, I will take the job.", ["Were I in your shoes, I'd take the job.", "Were I in your shoes, I would take the job."], /\bi will take\b/, "It's imaginary.", "Were I…, I'd…", "tenses"),
      ],
      talk: [
        talk("Your friend has two job offers: one pays more, the other is more interesting. Give advice.", "Were I in your shoes, I'd…", "Were I in your shoes, I'd choose the interesting one, because you can always earn more later.", 13, /\bwere i\b|\bif i were\b/, "Start elegantly: Were I in your shoes, I'd…", [
          rule(/\b(Were I in your (?:shoes|place|position)), I(?:'ll| will)\b/i, "$1, I'd", "Were I…, I'd…", "tenses"),
        ]),
        talk("What would you have done differently, had you known?", "Had I known…, I'd have…", "Had I known how much I'd love swimming, I'd have started as a child, not at thirty.", 13, /\bhad i\b|\bif i had\b/, "Start with: Had I known…, I'd have…", [
          rule(/\bHad I (knew|saw|went|took|did|began|chose)\b/i, "Had I {$1:pp}", "Had I + third form.", "verb_form"),
          rule(/\bif I would have\b/i, "if I had", "No would after if.", "tenses"),
        ]),
        talk("Who or what are you grateful for? Where would you be without them?", "Were it not for… / But for…", "Were it not for my first manager, I'd still be afraid of speaking in front of people.", 12, /\bwere it not for\b|\bbut for\b|\bhad it not been for\b/, "Start with: Were it not for…, I'd…"),
      ],
    },
  ),
  lesson(
    "AD-04-03",
    "Today you'll learn to compare places with style: the more…, the more…, by far, nowhere near, a far cry from.",
    [
      "The more I walk around here, the more I like it. :: two things grow together",
      "It's getting more and more crowded every year. :: it doesn't stop growing",
      "It's by far the most beautiful street in the city. :: no other street comes close",
      "The centre isn't nearly as green as it used to be. :: a big difference",
      "The new park is considerably quieter than the old square. :: considerably = much",
      "It's a far cry from the place I grew up in. :: very different from",
    ],
    {
      understand: [
        q("What happens when Tom walks around Almaty?", "He likes it more and more :: “The more I walk around Almaty, the more I like it.”", "He gets tired of it :: He likes it more.", "He gets lost :: He doesn't say that."),
        q("Which city is greener, according to Ellie?", "Almaty :: “Manchester isn't nearly as green as this.”", "Manchester :: isn't nearly as green = much less green.", "They're equal :: There's a big difference."),
        q("What is Tom's street in Manchester like?", "Grey, not at all like Almaty :: “It's a far cry from my grey street at home.”", "Full of mountains :: a far cry from = very different.", "The same as here :: a far cry from = very different."),
      ],
      choose: [
        gap("Practice helps.", "The more you practise, ___ it gets.", "the easier :: the + comparative, the + comparative.", "easier :: The second the is missing.", "the easiest :: We need a comparative, not a superlative."),
        gap("Every year prices are higher.", "Flats are getting more and ___ expensive.", "more :: more and more = it doesn't stop.", "much :: The pattern is more and more.", "most :: The pattern is more and more."),
        gap("No other café is so good.", "It's ___ far the best café here.", "by :: by far the best.", "so :: The phrase is by far.", "in :: The phrase is by far."),
        gap("Village life and city life are very different.", "It's a far ___ from life in the village.", "cry :: a far cry from = very different from.", "call :: The idiom is a far cry from.", "shout :: The idiom is a far cry from."),
      ],
      build: [
        build("Say that sleep changes your mood.", "The|less|I|sleep,|the|worse|I|feel.", "the less…, the worse…", { also: ["The worse I feel the less I sleep"] }),
        build("Compare two metro lines. One word is extra!", "The old line|isn't|nearly|as|fast|as|the new|one.", "isn't nearly as … as …", { extra: ["than"] }),
        build("Name the best view in town.", "This|is|by|far|the best|view|in|town.", "by far + superlative."),
      ],
      fix: [
        fix("More I walk, more I like it.", ["The more I walk, the more I like it."], /^more i\b/, "A small word is missing, twice.", "The more…, the more…", "articles"),
        fix("It's getting more and more hot.", ["It's getting hotter and hotter."], /\bmore hot\b/, "hot is a short word.", "hotter and hotter; more and more crowded.", "vocabulary"),
        fix("It's a far cry of my old street.", ["It's a far cry from my old street."], /\bcry of\b/, "Change the preposition.", "a far cry from.", "prepositions"),
      ],
      talk: [
        talk("Finish the thought about your city, work or English.", "The more I…, the more…", "The more I speak English, the less I worry about mistakes, and the easier it gets.", 11, /\bthe (more|less|\w+er)\b.*\bthe (more|less|\w+er)\b/, "Use the pattern: The more I…, the more I…", [
          rule(/^More I (\w+), (?:the )?more\b/i, "The more I $1, the more", "The more…, the more…", "articles"),
        ]),
        talk("How is your city changing? Compare it with five or ten years ago.", "It's getting more and more… It isn't nearly as…", "It's getting more and more expensive, and the river isn't nearly as clean as it used to be.", 13, /\bmore and more\b|\b(\w+er) and \1\b|\bnearly as\b|\bthan\b/, "Use both: It's getting more and more… It isn't nearly as … as…", [rule(/\bmore and more (hot|cold|big|loud|cheap)\b/, "more and more …", "Short words: hotter and hotter, colder and colder, bigger and bigger.", "vocabulary")]),
        talk("What is by far the best place in your town? How is it different from where you grew up?", "It's by far… It's a far cry from…", "The botanical garden is by far the calmest place here. It's a far cry from my noisy childhood street.", 15, /\bby far\b|\bfar cry\b/, "Use one: by far the best… / a far cry from…", [rule(/\ba far cry (?:of|to) /, "a far cry from ", "a far cry from.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-04-04",
    "Today you'll learn to pack information into short phrases: the house built in 1936, people living nearby.",
    [
      "The house built in 1936 is Zarina's favourite. :: = which was built",
      "People living near the park love the changes. :: = who live",
      "Anyone wanting to help can sign up online. :: = anyone who wants",
      "The man standing by the door is the architect. :: = who is standing",
      "Zarina was the first woman to open a studio here. :: the first / last / only + to do",
      "The plans approved last week include a new playground. :: = which were approved; approve = officially say yes",
    ],
    {
      understand: [
        q("Who is the oldest resident?", "The man at the door :: “The man standing by the door is the oldest resident.”", "Zarina :: She's an architect.", "Nobody knows :: Zarina points at the man."),
        q("What will the house get?", "A new roof :: “The plans approved last week include a new roof.”", "A swimming pool :: Nobody mentions it.", "A sixth floor :: Six families live there."),
        q("What was Zarina the first to do?", "To open an architect's studio there :: “You were the first architect to open a studio here.”", "To live in the house :: The oldest resident is a man.", "To paint the windows :: She only admires them."),
      ],
      choose: [
        gap("The letters were written in 1943.", "The letters ___ in 1943 are in the museum.", "written :: = which were written. Passive.", "writing :: Letters don't write anything!", "which written :: which were written, or just written."),
        gap("The children are playing outside.", "The children ___ outside are my nephews.", "playing :: = who are playing. Active.", "played :: = who were played. Impossible!", "who playing :: who are playing, or just playing."),
        gap("Nobody left after him.", "He was the last person ___.", "to leave :: the last + to do.", "leaving :: After the first / last: to do.", "leave :: The word to is missing."),
        gap("= If you want a ticket…", "Anyone ___ a ticket should come early.", "wanting :: = who wants.", "wanted :: = who is wanted, by the police!", "want :: Two main verbs: want and should."),
      ],
      build: [
        build("Point out your sister at a party.", "The woman|talking|to|the DJ|is|my|sister.", "talking = who is talking.", { also: ["My sister is the woman talking to the DJ"] }),
        build("Describe a cake with a story. One word is extra!", "The cake|made|by|my|son|disappeared|first.", "made = which was made.", { extra: ["was"] }),
        build("Say who arrived before everybody else.", "Dana|was|the first|guest|to|try|the dance.", "the first + noun + to do."),
      ],
      fix: [
        fix("The house which built in 1936 is my favourite.", ["The house built in 1936 is my favourite.", "The house which was built in 1936 is my favourite.", "The house that was built in 1936 is my favourite."], /\bwhich built\b/, "Somebody built it. Take out one word, or add one.", "built = which was built.", "verb_form"),
        fix("People lived near the park are happy with the changes.", ["People living near the park are happy with the changes.", "People who live near the park are happy with the changes."], /\bpeople lived\b/, "They live there now. Which form?", "living = who live.", "verb_form"),
        fix("She was the first woman who open a studio here.", ["She was the first woman to open a studio here.", "She was the first woman who opened a studio here."], /\bwho open\b/, "the first woman + to…", "the first + to do.", "verb_form"),
      ],
      talk: [
        talk("Describe a building you like: when it was built, who lives or works there.", "The house built in… People living there…", "The theatre built in 1934 is my favourite. The people working there still use the old wooden stage.", 14, /\b(built|made|designed|opened|living|working|standing)\b/, "Pack it in: The house built in… People living there…", [
          rule(/\b(which|that) (built|made|designed) in\b/, "$1 was $2 in", "built = which was built.", "verb_form"),
        ]),
        talk("Imagine a party photo. Who is who?", "The man standing… is… The woman wearing…", "The man standing by the window is my uncle, and the woman holding a huge plate is my aunt.", 13, /\b(man|woman|boy|girl|person|one|people|child|children|guy|lady|kids) \w+ing\b/, "Point them out: The man standing by… is…"),
        talk("Were you, or someone you know, the first or the only person to do something?", "… was the first… to…", "My grandmother was the first woman in her village to drive a tractor.", 10, /\bthe (first|last|only|second|youngest|oldest)\b.*\bto \w+/, "Use the pattern: … was the first … to…", [rule(/\bthe (first|only|last) (person|woman|man|one) who (go|get|open|drive|learn|finish|study|leave|buy)\b/, "the $1 $2 to $3", "the first + to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-04-05",
    "Today you'll learn to argue about your city: state your view, challenge others and get to the heart of the question.",
    [
      "To my mind, the centre should be for people, not cars. :: in my opinion",
      "The way I see it, a car-free street would bring more visitors. :: this is my view",
      "I'd argue that parking is the real problem. :: I think so, and I can explain why",
      "It all boils down to what kind of city we want. :: the main question is",
      "I take your point, but what about the shop owners? :: I accept it, but…",
      "That's how I see it, anyway. :: a soft end to your opinion",
    ],
    {
      understand: [
        q("What does Zarina want for the centre?", "No cars :: “The centre should be for people, not cars.”", "More parking :: Erlan talks about parking.", "Fewer visitors :: She wants more visitors."),
        q("Who is Erlan worried about?", "Older people who drive :: “What about older people who need to drive?”", "Tourists :: He thinks of older drivers.", "Children :: He thinks of older drivers."),
        q("Do they agree in the end?", "Almost: Erlan wants a few buses :: “That's how I see it too, maybe — with a few buses!”", "No, Erlan leaves angrily :: He comes closer to her view.", "Yes, both want more cars :: Nobody wants that."),
      ],
      choose: [
        gap("State your opinion.", "___ my mind, trees matter more than parking.", "To :: to my mind = in my opinion.", "On :: The phrase is to my mind.", "By :: The phrase is to my mind."),
        gap("Name the heart of the problem.", "It all ___ down to money.", "boils :: boil down to = the main point is.", "cooks :: The idiom is boil down to.", "falls :: The idiom is boil down to."),
        gap("Accept, then challenge.", "I ___ your point, but who will pay?", "take :: I take your point = I accept it.", "catch :: The phrase is take your point.", "give :: The phrase is take your point."),
        gap("Give a view that you can defend.", "I'd ___ that we need more buses.", "argue :: I'd argue that = I think so, with reasons.", "quarrel :: quarrel = fight with words.", "discuss :: discuss + topic, without that."),
      ],
      build: [
        build("Give your view about bike lanes.", "The|way|I|see|it,|cyclists|need|protection.", "The way I see it, …"),
        build("Name the main question. One word is extra!", "It|all|boils|down|to|how|we|spend|the money.", "boil down to + question word.", { extra: ["what's"] }),
        build("Accept the point about noise, but object.", "I|take|your|point,|but|kids|need|to play.", "First accept, then object."),
      ],
      fix: [
        fix("By my mind, the park is more important.", ["To my mind, the park is more important."], /\bby my mind\b/, "Change the preposition.", "to my mind.", "prepositions"),
        fix("It all boils down what we want.", ["It all boils down to what we want."], /\bdown what\b/, "One small word is missing.", "boil down to.", "prepositions"),
        fix("The way how I see it, we need trees.", ["The way I see it, we need trees."], /\bway how\b/, "One word is extra.", "The way I see it, …", "pronouns"),
      ],
      talk: [
        talk("Should cars be banned from your city centre? Give your view and one reason.", "To my mind… / The way I see it…", "To my mind, cars should be banned at weekends, because then families could walk without fear.", 13, /\bto my mind\b|\bway i see it\b|\bargue\b/, "Start with: To my mind… / The way I see it…", [
          rule(/\b(?:by|on) my mind,/i, "to my mind,", "to my mind = in my opinion.", "prepositions"),
          rule(/\bthe way how I\b/i, "the way I", "The way I see it, …", "pronouns"),
        ]),
        talk("Somebody says: “Nobody will come to the shops without cars!” Answer them.", "I take your point, but… I'd argue that…", "I take your point, but I'd argue that people stay longer and buy more when they can walk.", 14, /\btake your point\b|\bargue\b/, "Use both: I take your point, but… I'd argue that…"),
        talk("What does the question really come down to? Finish your opinion softly.", "It all boils down to… That's how I see it, anyway.", "It all boils down to who the city is for. That's how I see it, anyway.", 13, /\bboils down\b/, "Name the heart of it: It all boils down to…", [rule(/\bboils down (what|who|how|money|whether)\b/, "boils down to $1", "boil down to.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-04-06",
    "Today you'll write a proposal that people can say yes to: purpose, situation, idea, benefits.",
    [
      "The purpose of this proposal is to suggest ways to make our street greener. :: proposal = a written plan for others to approve",
      "At present, there is nowhere for children to play. :: at present = now (formal)",
      "I propose that the courtyard be turned into a garden. :: formal: be, not is",
      "This would not only make the area greener, but also bring neighbours together. :: two benefits in one sentence",
      "Should the plan go ahead, residents could help with planting. :: = If the plan goes ahead; go ahead = happen",
      "In conclusion, I strongly recommend that the garden be created. :: a clear, formal end",
    ],
    {
      understand: [
        q("What is the courtyard used for now?", "Parking cars :: “At present, the courtyard is used for parking.”", "A garden :: That's the plan.", "Children's games :: It's used for parking."),
        q("Which two benefits do they name?", "More green, and closer neighbours :: “…not only make the area greener, but also bring neighbours together.”", "More money and more parking :: They name green and neighbours.", "Less noise and new windows :: Nobody mentions these."),
        q("How does Timur want to begin?", "With a small test :: “I strongly recommend starting with a small trial.”", "With the whole street at once :: trial = a small test.", "With a survey :: He says a trial."),
      ],
      choose: [
        gap("Describe the situation now, formally.", "___ present, there are no benches.", "At :: at present = now.", "In :: The phrase is at present.", "On :: The phrase is at present."),
        gap("A formal proposal.", "I propose that the road ___ closed on Sundays.", "be :: Formal: propose that … be + third form.", "being :: propose that + subject + be.", "to be :: propose that + subject + be."),
        gap("= If the project succeeds…", "___ the project succeed, others could copy it.", "Should :: Should + subject + base form = If…", "Would :: This pattern uses should.", "If :: If the project succeeds, with -s."),
        gap("Two benefits.", "It would not only save money, but ___ time.", "also :: not only…, but also…", "too :: The pattern is not only…, but also…", "as well as :: The pattern is not only…, but also…"),
      ],
      build: [
        build("State the purpose of your text.", "The purpose|of|this proposal|is|to|improve|our|library.", "The purpose of … is to…"),
        build("Make a formal proposal about lamps. One word is extra!", "I|propose|that|new|lamps|be|installed|here.", "propose that … be + third form.", { extra: ["are"] }),
        build("Finish the proposal.", "In conclusion,|I|strongly|recommend|starting|with|a trial.", "recommend + -ing."),
      ],
      fix: [
        fix("I propose to the courtyard be turned into a garden.", ["I propose that the courtyard be turned into a garden."], /\bpropose to the\b/, "Change one word.", "propose that + subject + be.", "word_order"),
        fix("In present, there is nowhere to sit.", ["At present, there is nowhere to sit."], /\bin present\b/, "Change the preposition.", "at present.", "prepositions"),
        fix("I strongly recommend to start with a trial.", ["I strongly recommend starting with a trial."], /\brecommend to\b/, "Change the form after recommend.", "recommend + -ing.", "verb_form"),
      ],
      talk: [
        talk("Write a proposal for your street, office or school. State the purpose and the situation now.", "The purpose of this proposal is to… At present, …", "The purpose of this proposal is to suggest a quiet room for our office. At present, there is nowhere to make a call.", 18, /\bpurpose\b|\bat present\b/, "Use both: The purpose of this proposal is to… At present, …", [rule(/\bin present\b/i, "at present", "at present.", "prepositions")]),
        talk("What exactly do you propose, and what are the two benefits?", "I propose that… be… This would not only…, but also…", "I propose that the old storeroom be turned into a quiet room. This would not only reduce noise, but also help people focus.", 18, /\bpropose\b|\bnot only\b/, "Use both: I propose that … be… This would not only…, but also…"),
        talk("Show the next step and finish.", "Should the plan go ahead, … In conclusion, I strongly recommend…", "Should the plan go ahead, our team could paint the walls. In conclusion, I strongly recommend starting this summer.", 15, /\brecommend\b|\bgo ahead\b/, "Finish with: Should the plan go ahead, … I strongly recommend…", [rule(/\brecommend to (start|begin|try|make|open|use|buy|do)\b/, "recommend {$1:ing}", "recommend + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-R2-01",
    "Today you'll review topics 3–4 at Grandma's 75th birthday: friendships, results, memories and elegant conditionals.",
    [
      "We hit it off straight away when we met at Dana's graduation. :: liked each other at once",
      "I've been helping in the kitchen all morning, and I've made forty baursaks. :: the activity, then the result",
      "I'll never forget hearing Grandma sing for the first time. :: a memory: forget + -ing",
      "Were it not for Grandma, this family would never have stayed so close. :: without Grandma",
      "The more I learn about her life, the more I admire her. :: two things grow together",
      "Shymkent is unrecognisable compared to the photos from the 70s. :: completely different",
    ],
    {
      understand: [
        q("What has Tom been doing all morning?", "Helping in the kitchen :: “I've been helping in the kitchen all morning.”", "Singing :: He made baursaks.", "Sleeping :: He made forty baursaks!"),
        q("What does Timur say in his toast?", "Gulnar keeps the family together :: “Were it not for Grandma, this family would never have stayed so close.”", "The family isn't close :: He says the opposite.", "Gulnar should rest more :: He doesn't say that."),
        q("When does the party finish, according to Dana?", "At midnight :: “Let's meet halfway, Grandma: midnight.”", "At dawn :: That's what Gulnar wants.", "At noon :: midnight = 12 at night."),
      ],
      choose: [
        gap("Count the result.", "I've ___ two cakes since breakfast.", "baked :: How many = have + third form.", "been baking :: With a number: have baked.", "bake :: have + third form."),
        gap("= Without the neighbours…", "Were it not ___ the neighbours, we'd have no chairs.", "for :: Were it not for…", "of :: Were it not for…", "with :: Were it not for…"),
        gap("A moment you'll always remember.", "I'll never forget ___ the mountains for the first time.", "seeing :: A memory: never forget + -ing.", "to see :: This is about a task you mustn't forget.", "see :: never forget + -ing."),
        gap("Two things grow together.", "The older she gets, ___ she laughs.", "the more :: the older…, the more…", "more :: The second the is missing.", "the most :: We need a comparative."),
      ],
      build: [
        build("Tell how you and your best friend met.", "We|hit|it|off|on|the first|day|of school.", "hit it off.", { also: ["On the first day of school we hit it off"] }),
        build("Suggest a compromise about the music. One word is extra!", "Let's|meet|halfway|and|play|both|songs.", "meet halfway.", { extra: ["middle"] }),
        build("Compare the town with an old photo.", "The square|is|unrecognisable|compared|to|this|old photo.", "compared to."),
      ],
      fix: [
        fix("I've been making forty baursaks this morning, and they're all ready.", ["I've made forty baursaks this morning, and they're all ready.", "I have made forty baursaks this morning, and they're all ready."], /\bbeen making forty\b/, "They're ready, and you counted them.", "How many: have made.", "tenses"),
        fix("Had I knew about the party, I'd have brought flowers.", ["Had I known about the party, I'd have brought flowers.", "Had I known about the party, I would have brought flowers."], /\bknew\b/, "Use the third form.", "Had I known.", "verb_form"),
        fix("More I know her, more I like her.", ["The more I know her, the more I like her."], /^more i\b/, "A small word is missing, twice.", "The more…, the more…", "articles"),
      ],
      talk: [
        talk("Give a short toast to someone important in your life.", "Were it not for… The more I…, the more…", "Were it not for my grandfather, I'd never have loved books. The more I read, the more I think of him.", 17, /\bwere it not for\b|\bthe more\b/, "Use both: Were it not for… The more I…, the more I…"),
        talk("Tell the guests about your first meeting with this person.", "I'll never forget… We hit it off…", "I'll never forget meeting my wife at the library. We hit it off straight away, although she wanted my chair.", 15, /\bnever forget\b|\bhit it off\b/, "Use both: I'll never forget meeting… We hit it off…", [rule(/\bnever forget to (see|meet|hear)\b/, "never forget {$1:ing}", "A memory: never forget + -ing.", "verb_form")]),
        talk("You've been preparing a family party. What have you been doing, and what is ready?", "I've been …ing all… I've…", "I've been cooking all day. I've made three salads and a cake, and I've washed forty glasses.", 13, /\bhave been \w+ing\b/, "Show both: I've been …ing all day, and I've made…"),
      ],
    },
  ),
];
