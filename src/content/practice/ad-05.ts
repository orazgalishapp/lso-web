import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 5 «Disagree Better». */
export const AD_05 = [
  lesson(
    "AD-05-01",
    "Today you'll learn idioms about arguments, from the first shock to peace.",
    [
      "We had a heated argument about where to spend the holidays. :: heated = full of strong feelings",
      "Looking back, it was a storm in a teacup. :: a lot of anger about something small",
      "He dropped a bombshell: he was leaving the team. :: said something shocking and unexpected",
      "We sat down and cleared the air. :: talked openly, and the tension went away",
      "In the end, we reached a compromise: we'd take turns. :: both sides gave a little",
      "There's no point in holding a grudge. :: hold a grudge = stay angry for a long time",
    ],
    {
      understand: [
        q("What was the argument about?", "Where to go on holiday :: “I wanted the mountains, she wanted the sea.”", "Who should cook :: It was about the holidays.", "A broken teacup :: It's only an idiom!"),
        q("What was Zarina's shocking news?", "She had already booked Turkey :: “She dropped a bombshell: she'd already booked Turkey!”", "She wanted to stay at home :: She wanted the sea.", "She had lost the tickets :: She had booked the trip."),
        q("How did it end?", "Half sea, half mountains :: “We reached a compromise: half sea, half mountains.”", "They stayed at home :: They found a compromise.", "They're still angry :: “We cleared the air.”"),
      ],
      choose: [
        gap("Everyone was shouting.", "They had a ___ argument.", "heated :: heated = full of strong feelings.", "hot :: The collocation is a heated argument.", "warm :: Warm is friendly!"),
        gap("You talked openly, and now it's fine.", "We finally ___ the air.", "cleared :: clear the air = talk openly and remove the tension.", "cleaned :: You clean a room. The idiom is clear the air.", "opened :: The idiom is clear the air."),
        gap("She's still angry about last year.", "She's ___ a grudge.", "holding :: hold a grudge = stay angry for long.", "keeping :: The usual verb is hold (or bear).", "making :: The usual verb is hold."),
        gap("Both sides gave a little.", "We ___ a compromise.", "reached :: reach a compromise.", "arrived :: arrive at a compromise, or reach one.", "got to :: The collocation is reach a compromise."),
      ],
      build: [
        build("Tell how your boss shocked everyone.", "She|dropped|a bombshell|at|the end|of|the meeting.", "drop a bombshell.", { also: ["At the end of the meeting she dropped a bombshell"] }),
        build("Advise a friend to forgive. One word is extra!", "There's|no|point|in|holding|a|grudge.", "There's no point in + -ing.", { extra: ["hold"] }),
        build("Look back at a silly fight.", "Looking|back,|it|was|just|a storm|in a teacup.", "a storm in a teacup."),
      ],
      fix: [
        fix("We had a hot argument about money.", ["We had a heated argument about money."], /\bhot argument\b/, "Which adjective goes with argument?", "a heated argument.", "vocabulary"),
        fix("There's no point to hold a grudge.", ["There's no point in holding a grudge.", "There is no point in holding a grudge."], /\bpoint to\b/, "Change the form after point.", "no point in + -ing.", "verb_form"),
        fix("We reached to a compromise.", ["We reached a compromise."], /\breached to\b/, "One word is extra.", "reach a compromise, without to.", "prepositions"),
      ],
      talk: [
        talk("Tell me about a funny or silly argument in your family. (No secrets needed!)", "We had a heated argument about… Looking back, …", "We once had a heated argument about how to cut onions. Looking back, it was a storm in a teacup.", 15, /\bargument\b|\bargued\b|\bteacup\b/, "Use both: We had a heated argument about… Looking back, it was a storm in a teacup.", [
          rule(/\bhot argument\b/, "heated argument", "a heated argument.", "vocabulary"),
        ]),
        talk("How do you usually clear the air after a fight?", "We… and clear the air.", "I usually go for a walk first, then I make tea, and we sit down and clear the air.", 13, /\bclear(ed)? the air\b|\bcompromise\b|\btalk\b|\bapologi[sz]e\b/, "Use the idiom: We sit down and clear the air."),
        talk("Is there a point in holding a grudge? What do you think?", "There's no point in…", "There's no point in holding a grudge, because the other person has often forgotten about it already.", 13, /\bgrudge\b|\bpoint\b/, "Start with: There's no point in …ing…", [rule(/\bno point to (\w+)/, "no point in {$1:ing}", "no point in + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-05-02",
    "Today you'll learn to leave words out like a native speaker: I'd love to, I didn't mean to, I hope not.",
    [
      "I'd love to, but I'm working that day. :: = I'd love to come",
      "Sorry, I didn't mean to — it just slipped out. :: = I didn't want to say it",
      "You don't have to if you don't want to. :: = you don't have to do it",
      "He said he would, but he didn't. :: = he said he would come, but he didn't come",
      "“Is it going to rain?” — “I hope not.” :: = I hope that it isn't",
      "I'd rather not, if you don't mind. :: a polite “no”",
    ],
    {
      understand: [
        q("Why can't Sam come?", "Sam is in London until Friday :: “I'd love to, but I'm in London till Friday.”", "Sam doesn't want to :: “I'd love to” = Sam wants to.", "Sam is angry :: The question is about Erik."),
        q("“He said he would, but he didn't reply.” What did Erik promise?", "To come on the podcast :: he would = he would come.", "To write a review :: Aliya wrote the review.", "To call London :: Sam is in London."),
        q("Did Aliya want to hurt Erik?", "No, it wasn't on purpose :: “I didn't mean to — it just slipped out.”", "Yes, it was a joke :: didn't mean to = not on purpose.", "She doesn't remember :: She remembers and is sorry."),
      ],
      choose: [
        gap("“Would you like to join us?”", "“I'd love ___!”", "to :: Keep to, drop the verb.", "joining :: I'd love to: keep to, drop the verb.", "so :: I think so, but I'd love to."),
        gap("“Will we be late?” You don't want that.", "“I hope ___.”", "not :: I hope not.", "no :: The short answer is I hope not.", "don't :: The short answer is I hope not."),
        gap("“Is he really leaving?” You think he is.", "“I'm ___ so.”", "afraid :: I'm afraid so = yes, unfortunately.", "fear :: I fear so exists, but after I'm: afraid.", "sorry :: The short answer is I'm afraid so."),
        gap("“Did she call you?” She promised, but…", "“She said she ___, but she didn't.”", "would :: = she would call.", "will :: After said: would.", "did :: = she called? That's not a promise."),
      ],
      build: [
        build("Refuse politely.", "I'd|rather|not,|if|you|don't|mind.", "I'd rather not."),
        build("You broke a cup by accident. One word is extra!", "Sorry,|I|really|didn't|mean|to.", "Keep to, drop the verb.", { extra: ["it"] }),
        build("Give your guest freedom.", "You|don't|have|to|eat it|if|you|don't|want to.", "don't want to: the verb is dropped.", { also: ["If you don't want to you don't have to eat it"] }),
      ],
      fix: [
        fix("“Will you come?” — “I'd love, but I can't.”", ["I'd love to, but I can't.", "I would love to, but I can't.", "Will you come? I'd love to, but I can't."], /\blove but\b/, "One small word is missing after love.", "I'd love to: keep to.", "verb_form", "Fix the answer."),
        fix("“Is it broken?” — “I don't hope.”", ["I hope not.", "Is it broken? I hope not."], /\bdo not hope\b/, "Put not at the end.", "I hope not.", "negation", "Fix the answer."),
        fix("“Is she ill?” — “I think yes.”", ["I think so.", "Is she ill? I think so."], /\bthink yes\b/, "Change the last word.", "I think so. / I don't think so.", "vocabulary", "Fix the answer."),
      ],
      talk: [
        talk("A friend invites you to a five-hour opera. Answer politely.", "I'd love to, but… / I'd rather not…", "I'd love to, but I have to get up at five tomorrow. Maybe we could go for coffee instead?", 13, /\blove to\b|\brather not\b/, "Use a short form: I'd love to, but… / I'd rather not, if you don't mind.", [
          rule(/\b(I'd|I would) (love|like), but\b/, "$1 $2 to, but", "I'd love to: keep to.", "verb_form"),
        ]),
        talk("You told someone's secret by accident. Apologise.", "I didn't mean to…", "I'm so sorry about yesterday. I really didn't mean to; it just slipped out while we were chatting.", 13, /\bmean to\b|\bslipped out\b/, "Use the short form: I didn't mean to — it just slipped out."),
        talk("Tell me about someone who promised something but didn't do it.", "He said he would, but he didn't.", "My brother promised to fix my shelf. He said he would, but he didn't, so I did it myself.", 14, /\bwould\b.*\bdid not\b|\bpromised\b/, "Leave the verb out: He said he would, but he didn't."),
      ],
    },
  ),
  lesson(
    "AD-05-03",
    "Today you'll learn to give wise advice with for + person + to: It's important for kids to feel heard.",
    [
      "It's important for kids to feel heard. :: heard = that somebody listens to them",
      "It's not unusual for siblings to argue. :: it happens often; siblings = brothers and sisters",
      "The best thing is for both sides to take a break. :: my advice for both",
      "There's no need for you to apologise. :: you don't have to",
      "It's time for us to talk. :: we should talk now",
      "It would be a mistake for him to give up now. :: he shouldn't give up",
    ],
    {
      understand: [
        q("What is Saule's problem?", "Two pupils argue all the time :: “Two boys in my class keep arguing.”", "Two parents argue :: It's two boys.", "She argued with Madina :: She asks Madina for advice."),
        q("What does the upset boy need?", "Somebody to listen to him :: “It's important for him to feel heard.”", "A new school :: Madina doesn't say that.", "A punishment :: Madina wants people to listen."),
        q("What does Madina think about calling the parents right now?", "Saule shouldn't decide while she's angry :: “It would be a mistake for you to decide in anger.”", "It's a great idea :: She says it would be a mistake in anger.", "The parents already know :: Nobody says that."),
      ],
      choose: [
        gap("Children need sleep.", "It's important ___ children to sleep well.", "for :: important for + person + to do.", "that :: important that children sleep, without to.", "of :: it's kind of you, but important for you."),
        gap("Teenagers often sleep late.", "It's not unusual for teenagers ___ till noon.", "to sleep :: for + person + to do.", "sleeping :: for + person + to do.", "sleep :: The word to is missing."),
        gap("He doesn't have to come.", "There's no need ___ to come.", "for him :: no need for + person + to do.", "him :: The word for is missing.", "for he :: After for: him."),
        gap("You should go now.", "It's time ___ go.", "for us to :: it's time for + person + to do.", "for we to :: After for: us.", "us to :: The word for is missing."),
      ],
      build: [
        build("Tell a friend not to say sorry.", "There's|no|need|for|you|to|feel|guilty.", "no need for you to…"),
        build("Give advice to a tired couple. One word is extra!", "The best|thing|is|for|them|to|take|a holiday.", "The best thing is for them to…", { extra: ["they"] }),
        build("Say that brothers often fight.", "It's|quite|normal|for|brothers|to|fight|sometimes.", "normal for + person + to do."),
      ],
      fix: [
        fix("It's important that kids to feel heard.", ["It's important for kids to feel heard.", "It's important that kids feel heard."], /\bthat kids to\b/, "Two patterns are mixed. Change one word.", "important for kids to feel.", "word_order"),
        fix("There's no need for you apologise.", ["There's no need for you to apologise.", "There is no need for you to apologise."], /\byou apologise\b/, "One small word is missing.", "no need for you to…", "verb_form"),
        fix("It's time for he to decide.", ["It's time for him to decide."], /\bfor he\b/, "Which form comes after for?", "for him / her / us / them.", "pronouns"),
      ],
      talk: [
        talk("Two friends of yours have stopped talking to each other. Give advice to both.", "The best thing is for them to…", "The best thing is for them to meet without phones and listen to each other for ten minutes.", 13, /\bfor (them|both|him|her|you|people|friends)\b.*\bto \w+/, "Use the pattern: The best thing is for them to…", [
          rule(/\b(important|better|best|necessary|normal) that (kids|children|people|parents|they|friends|both) to\b/, "$1 for $2 to", "important for + person + to do.", "word_order"),
          rule(/\bfor (he|she|they|we) to\b/, "for him / her / them / us to …", "After for: him, her, us, them.", "pronouns"),
        ]),
        talk("What is important for children (or new colleagues) to feel or hear?", "It's important for… to…", "It's important for new colleagues to feel safe, because then they aren't afraid to ask questions.", 12, /\bfor (\w+ ){1,3}to \w+/, "Use the pattern: It's important for … to…"),
        talk("What is it time for you or your city to do?", "It's time for me / us to…", "It's time for us to build better pavements, and it's time for me to start walking to work.", 12, /\btime for\b/, "Start with: It's time for…", [rule(/\btime for (me|us|him|her|them) (start|stop|go|build|learn|change|make|find|take)\b/, "time for $1 to $2", "time for + person + to do.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "AD-05-04",
    "Today you'll learn collocations for difficult family dinners: take offence, make a fuss, hold your tongue.",
    [
      "I try not to lose my temper when people are late. :: lose my temper = suddenly get angry",
      "He took offence at my joke. :: he felt hurt or insulted by it",
      "She made a fuss about the seating plan. :: complained loudly about something small",
      "I raised an objection to the new rule. :: said that I was against it (formal)",
      "Grandma paid me a lovely compliment about my cooking. :: pay a compliment = say something nice",
      "I wanted to say something, but I held my tongue. :: stayed silent on purpose",
    ],
    {
      understand: [
        q("What upset Erik's aunt?", "Where people were sitting :: “My aunt took offence at the seating plan.”", "The salad :: Grandma praised her salad.", "Erik's joke :: It was the seating plan."),
        q("What did Erik do?", "He said nothing :: “I wanted to say something, but I held my tongue.”", "He shouted at her :: hold your tongue = stay silent.", "He left the table :: He only stayed silent."),
        q("How did Grandma save the evening?", "With kind words about the aunt's salad :: “Grandma paid her a lovely compliment about her salad.”", "She changed the seats :: She used a compliment.", "She sang a song :: She used a compliment."),
      ],
      choose: [
        gap("You suddenly shouted.", "I ___ my temper.", "lost :: lose your temper = suddenly get angry.", "missed :: You miss a bus or a friend.", "dropped :: The collocation is lose your temper."),
        gap("Say something nice.", "He ___ me a compliment.", "paid :: pay someone a compliment.", "said :: The collocation is pay a compliment.", "did :: The collocation is pay a compliment."),
        gap("She was hurt by your words.", "She took offence ___ my words.", "at :: take offence at something.", "on :: The preposition is at.", "for :: The preposition is at."),
        gap("The soup was a little cold, and he complained for an hour.", "He ___ a fuss about the soup.", "made :: make a fuss about something.", "did :: The collocation is make a fuss.", "had :: The collocation is make a fuss."),
      ],
      build: [
        build("Tell how you stayed silent.", "It|was|hard,|but|I|held|my|tongue.", "hold – held – held."),
        build("Object in a meeting. One word is extra!", "I'd|like|to|raise|an objection|to|the plan.", "raise an objection to.", { extra: ["rise"] }),
        build("Describe a calm teacher.", "She|never|loses|her|temper,|even|on|Mondays.", "lose your temper."),
      ],
      fix: [
        fix("He was offended on my joke.", ["He was offended by my joke.", "He took offence at my joke."], /\boffended on\b/, "Change the preposition.", "offended by; take offence at.", "prepositions"),
        fix("She did me a lovely compliment.", ["She paid me a lovely compliment.", "She gave me a lovely compliment."], /\bdid me\b/, "Which verb goes with compliment?", "pay someone a compliment.", "vocabulary"),
        fix("Don't do a fuss about small things.", ["Don't make a fuss about small things."], /\bdo a fuss\b/, "Change the verb.", "make a fuss.", "vocabulary"),
      ],
      talk: [
        talk("What makes you lose your temper, and how do you stay calm?", "I try not to lose my temper when…", "I try not to lose my temper when drivers use their phones. I count to ten and turn on some music.", 15, /\btemper\b/, "Use the phrase: I try not to lose my temper when…"),
        talk("Has anyone in your circle ever made a fuss or taken offence about something tiny?", "… made a fuss about… / took offence at…", "My uncle once took offence at a birthday cake, because his name was spelled with one letter missing.", 14, /\bfuss\b|\boffence\b|\boffense\b|\boffended\b/, "Use one: … made a fuss about… / … took offence at…", [
          rule(/\b(took|take|takes) offen[cs]e (?:on|for|about|of) (?!my behalf|our behalf)/, "$1 offence at ", "take offence at.", "prepositions"),
          rule(/\b(did|do|does) a fuss\b/, "made / make a fuss …", "The collocation is make a fuss.", "vocabulary"),
        ]),
        talk("What is the best compliment anyone has ever paid you?", "… paid me a compliment…", "A student paid me a wonderful compliment: she said she wasn't afraid of maths any more.", 13, /\bcompliment(ed)?\b/, "Use the collocation: … paid me a compliment…", [rule(/\b(?:did|made|said|told) me a ((?:\w+ )?)compliment\b/, "paid me a $1compliment", "pay someone a compliment.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "AD-05-05",
    "Today you'll learn to give a persuasive talk: guide listeners, answer the other side and lead to your final point.",
    [
      "Turning now to the question of chores… :: a new topic in your talk; chores = housework",
      "Some people argue that arguments are always bad, and I accept that they can hurt. :: show the other side fairly",
      "However, that argument doesn't hold water, because silence doesn't solve anything. :: isn't logical; you can prove it's wrong",
      "As I mentioned earlier, listening is the key. :: I said it before",
      "Let me come back to the point about timing. :: return to",
      "That brings me to my final point: always end with a plan. :: the last idea",
    ],
    {
      understand: [
        q("What is Madina's talk about?", "How to disagree and stay friends :: “How to disagree without falling out.”", "How to stay silent :: She's against silence.", "How to win every argument :: She wants people to listen."),
        q("Why is silence not a solution, according to Madina?", "Problems get bigger :: “Problems grow if nobody talks.”", "It's boring :: She talks about problems.", "People fall asleep :: She talks about problems."),
        q("What is her final advice?", "Finish with a plan :: “Always end with a plan.”", "Finish with a joke :: She says a plan.", "Finish with an apology :: She says a plan."),
      ],
      choose: [
        gap("Move to the next topic.", "___ now to the costs, let's look at this chart.", "Turning :: Turning now to… = a new topic.", "Turned :: The phrase is Turning now to…", "Coming :: The usual phrase is Turning now to…"),
        gap("The idea isn't logical.", "That argument doesn't hold ___.", "water :: not hold water = not be logical.", "air :: You clear the air, but hold water.", "ground :: The idiom is hold water."),
        gap("You said it five minutes ago.", "As I ___ earlier, time is short.", "mentioned :: As I mentioned earlier, …", "told :: tell needs a person: as I told you.", "spoke :: The phrase is As I mentioned."),
        gap("Lead to the end.", "That ___ me to my final point.", "brings :: That brings me to… = next, I come to…", "takes me on :: The phrase is That brings me to…", "comes :: The phrase is That brings me to…"),
      ],
      build: [
        build("Return to an idea about trust.", "Let|me|come|back|to|the point|about|trust.", "come back to."),
        build("Show the other side fairly. One word is extra!", "Some|people|argue|that|phones|help,|and|I|accept|that.", "argue that…, and I accept that.", { extra: ["with"] }),
        build("Dismiss a weak argument.", "However,|that|argument|simply|doesn't|hold|water.", "doesn't hold water."),
      ],
      fix: [
        fix("As I mentioned about earlier, sleep is the key.", ["As I mentioned earlier, sleep is the key."], /\bmentioned about\b/, "One word is extra.", "mention something, without about.", "prepositions"),
        fix("That brings me at my final point.", ["That brings me to my final point."], /\bme at\b/, "Change the preposition.", "bring me to.", "prepositions"),
        fix("Turn now to the question of money, we have a problem.", ["Turning now to the question of money, we have a problem."], /^turn now\b/, "Change the form of the first word.", "Turning now to…, + sentence.", "verb_form"),
      ],
      talk: [
        talk("Choose a topic: school uniforms, remote work or pets in flats. Present the other side fairly.", "Some people argue that…, and I accept that…", "Some people argue that dogs don't belong in flats, and I accept that they need space to run.", 14, /\bargue\b|\baccept\b/, "Be fair first: Some people argue that…, and I accept that…"),
        talk("Now answer that argument politely but firmly.", "However, that argument doesn't hold water, because…", "However, that argument doesn't hold water, because a dog in a flat often walks more than a dog in a yard.", 14, /\bhold water\b|\bhowever\b/, "Answer it: However, that argument doesn't hold water, because…"),
        talk("Remind the audience of your key idea, and finish.", "As I mentioned earlier, … That brings me to my final point: …", "As I mentioned earlier, love needs time. That brings me to my final point: choose a dog that fits your life.", 16, /\bmentioned earlier\b|\bfinal point\b/, "Use both: As I mentioned earlier, … That brings me to my final point: …", [rule(/\bmentioned about\b/, "mentioned", "mention something, without about.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "AD-05-06",
    "Today you'll write a discursive essay: weigh both sides and reach your own conclusion.",
    [
      "It could be argued that avoiding arguments keeps the peace. :: a careful way to give one side",
      "While it is true that arguments can hurt, they can also clear the air. :: accept, then add the other side",
      "This view overlooks the fact that problems rarely disappear on their own. :: overlook = fail to notice",
      "There is a strong case for choosing your battles. :: there are good reasons for it",
      "Ultimately, it depends on what is at stake. :: ultimately = in the end; at stake = what you can lose",
      "On balance, the benefits of speaking up outweigh the drawbacks. :: outweigh = be more important than",
    ],
    {
      understand: [
        q("What is the essay question?", "Is it sometimes right to avoid an argument? :: “Is it ever right to avoid an argument?”", "How can we win arguments? :: It asks if avoiding them is right.", "Who started the argument? :: It's a general question."),
        q("What does the opposite view forget?", "Problems don't usually go away alone :: “This view overlooks the fact that problems rarely disappear on their own.”", "Arguments are fun :: Nobody says that.", "People love peace :: That's the reason for avoiding arguments."),
        q("What is Sam's conclusion?", "Speaking up is usually better :: “On balance, the benefits of speaking up outweigh the drawbacks.”", "Silence is always better :: Sam says the opposite.", "It's impossible to say :: Sam gives a clear view."),
      ],
      choose: [
        gap("Present one side carefully.", "It could be ___ that exams motivate students.", "argued :: It could be argued that…", "arguing :: We need the passive: be argued.", "argue :: We need the third form."),
        gap("The pluses are bigger.", "The benefits ___ the risks.", "outweigh :: = are more important than.", "overlook :: = fail to notice.", "overweight :: = too heavy. It's about people!"),
        gap("Give good reasons for something.", "There is a strong case ___ later school hours.", "for :: a case for something.", "of :: The preposition is for.", "to :: The preposition is for."),
        gap("What could we lose?", "It depends on what is ___ stake.", "at :: at stake = what we can lose.", "on :: The phrase is at stake.", "in :: The phrase is at stake."),
      ],
      build: [
        build("Accept one side, then add the other.", "While|it's|true|that|cars|help,|they|also|pollute.", "While it's true that…, …"),
        build("Show what the other side forgets. One word is extra!", "This|view|overlooks|the fact|that|children|copy|adults.", "overlook the fact that…", { extra: ["about"] }),
        build("Finish an essay about pets.", "On balance,|the joy|outweighs|the cost|of|having|a pet.", "outweigh = be more important than."),
      ],
      fix: [
        fix("While it is true that arguments hurt, but they can help.", ["While it is true that arguments hurt, they can help.", "It is true that arguments hurt, but they can help."], /^while.*\bbut\b/, "One linking word is enough.", "While…, … (no but).", "word_order"),
        fix("The benefits of sport overweight the drawbacks.", ["The benefits of sport outweigh the drawbacks."], /\boverweight\b/, "This word means “too heavy”. Which verb do you need?", "outweigh = be more important than.", "vocabulary"),
        fix("This view overlooks about the fact that people change.", ["This view overlooks the fact that people change."], /\boverlooks about\b/, "One word is extra.", "overlook something, without about.", "prepositions"),
      ],
      talk: [
        talk("Essay: “Should we always tell our friends the truth?” Present one side carefully.", "It could be argued that…", "It could be argued that a true friend never lies, because trust is the basis of any friendship.", 14, /\bargued\b/, "Open carefully: It could be argued that…", [rule(/\bit could be (?:argue|arguing) that\b/i, "it could be argued that", "It could be argued that…", "verb_form")]),
        talk("Now the other side: accept something and show what this view overlooks.", "While it is true that…, … This view overlooks…", "While it is true that honesty matters, this view overlooks the fact that some truths only hurt and help nobody.", 16, /\bwhile it is true\b|\boverlooks\b/, "Use both: While it is true that…, this view overlooks the fact that…", [rule(/(^|[.!?] )(while [^.,]+), but\b/i, "$1$2,", "While…, … (no but).", "word_order")]),
        talk("Weigh both sides and conclude.", "Ultimately, … On balance, … outweigh…", "Ultimately, it depends on what is at stake. On balance, the benefits of kind honesty outweigh the drawbacks.", 15, /\bultimately\b|\bon balance\b/, "Finish with: Ultimately, … On balance, … outweigh…", [rule(/\boverweight the\b/, "outweigh the", "outweigh = be more important than.", "vocabulary")]),
      ],
    },
  ),
];
