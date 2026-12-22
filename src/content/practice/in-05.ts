import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 5 «Technology». Safety rule: nobody ever asks for codes or passwords. */
export const IN_05 = [
  lesson(
    "IN-05-01",
    "Today you'll learn to explain what's wrong with your phone or laptop and suggest a simple solution.",
    [
      "My laptop keeps crashing. :: keep + -ing = again and again (annoying)",
      "I've run out of storage. :: run out of = have no more",
      "Have you backed up your photos? :: back up = save a second copy",
      "Try switching it off and on again. :: try + -ing = a suggestion",
      "I downloaded an app to edit photos. :: to + verb = why",
      "The screen is cracked. :: cracked = broken with lines, but still in one piece",
    ],
    {
      understand: [
        q("What is wrong with Gulnar's phone?", "It freezes, and there's no space left :: “My phone keeps freezing! And it says I've run out of storage.”", "The screen is cracked :: The screen goes black, but it isn't cracked.", "She has lost it :: She's using it right now."),
        q("Has Gulnar saved copies of her photos?", "Probably not :: “Backed up? I've got three thousand photos!” She doesn't even know the phrase.", "Yes, all of them :: She sounds surprised by the question.", "She has no photos :: She has three thousand!"),
        q("Why does the screen go black?", "The phone is switching off :: “That means it's switching off.”", "The phone is broken for ever :: A minute later it's working.", "Timur deleted something :: He only gives advice."),
      ],
      choose: [
        gap("Your phone freezes five times a day. It's annoying!", "My phone keeps ___.", "freezing :: keep + -ing.", "to freeze :: After keep, use -ing.", "freeze :: After keep, use -ing."),
        gap("There's no more milk at home.", "We've run ___ milk.", "out of :: run out of = have no more.", "away :: run away = escape.", "off :: The phrase is run out of."),
        gap("Your friend's app doesn't open. Give a tip.", "Try ___ it again.", "installing :: try + -ing = do it and see if it helps.", "install :: After try, we need -ing or to.", "installed :: After try, use -ing for a suggestion."),
        gap("You make a copy of your files every week.", "I ___ my files every week.", "back up :: back up = save a second copy.", "run out of :: This means there are no more files.", "log in :: You log in to an account."),
      ],
      build: [
        build("Tell a friend about your annoying laptop.", "My laptop|keeps|crashing|when|I|open|the browser.", "keeps + -ing.", { also: ["When I open the browser my laptop keeps crashing"] }),
        build("Suggest a simple solution.", "Try|logging out|and|logging|in|again.", "Try + -ing.", {}),
        build("Say why you downloaded an app. One word is extra!", "I|downloaded|an app|to|learn|Spanish.", "to + verb shows why.", { extra: ["for"] }),
      ],
      fix: [
        fix("The memory in my phone is finished.", ["I've run out of storage.", "My phone has run out of storage.", "I've run out of storage on my phone.", "My phone has run out of memory."], /\bis finished\b/, "Use the phrase run out of.", "I've run out of storage / space.", "vocabulary", "People will understand, but it isn't natural. Say it with run out of."),
        fix("My phone keeps to freeze.", ["My phone keeps freezing."], /\bkeeps to\b/, "Change the form after keeps.", "keep + -ing.", "verb_form"),
        fix("I downloaded this app for edit photos.", ["I downloaded this app to edit photos.", "I downloaded this app for editing photos."], /\bfor edit\b/, "Why did you download it?", "Purpose: to + verb.", "verb_form"),
      ],
      talk: [
        talk("What annoying problem do you have with your phone or computer?", "Use keeps + -ing.", "My phone keeps switching off when I play music, and the battery is terrible.", 6, /\bkeeps? \w+ing\b|\brun out\b/, "Annoying! Try: It keeps …ing.", [rule(/\bkeep(s?) to (\w+)/, "keep$1 {$2:ing}", "keep + -ing.", "verb_form")]),
        talk("A friend says: “My laptop is very slow. Help!” What do you suggest?", "Try …ing. Have you…?", "Try switching it off and on again. Have you deleted your old files?", 7, /\btry\b|\bhave you\b/, "Good idea. Say it like this: Try …ing."),
        talk("Which app do you use most, and what for?", "I use… to…", "I use a map app every day to find the fastest way to work.", 7, /\bto \w+/, "And why do you use it? I use it to…", [rule(/\bfor (learn|find|watch|read|edit|talk|check|buy|pay|order|listen)\b/, "to $1", "Purpose: to + verb.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-05-02",
    "Today you'll learn to talk about groups exactly: both, neither, every, each and none.",
    [
      "Every student has a laptop now. :: every + one noun + has",
      "Both of my phones are old. :: both = two things, yes and yes",
      "Neither of them works. :: neither = not the first and not the second",
      "You can use either the laptop or the tablet. :: either … or = choose one of two",
      "None of my friends use email. :: none = zero people from a group (3 or more)",
      "Each of us has our own password. :: each = every one separately",
    ],
    {
      understand: [
        q("What is wrong with Timur's old laptops?", "They're slow and the cameras are bad :: “Both of them are slow… neither of them has a good camera.”", "One is good, the other is slow :: Both are slow.", "They don't switch on :: He only says they're slow."),
        q("What does Timur offer his mother?", "His tablet or Dana's laptop :: “You can use either my tablet or Dana's laptop.”", "A new laptop :: He doesn't offer to buy one.", "Both of his old laptops :: He says they aren't good for lessons."),
        q("Do Saule's colleagues use tablets?", "No, not one of them :: “None of my colleagues use tablets.”", "Yes, all of them :: none = zero.", "Only two of them :: none = zero."),
      ],
      choose: [
        gap("All 20 students have a phone.", "Every student ___ a phone.", "has :: every + singular: has.", "have :: every student is singular.", "are having :: have for possession has no -ing."),
        gap("You have two sisters. They don't live here.", "___ of my sisters lives here.", "Neither :: Two people, both no.", "None :: none is for three or more.", "Both :: This means the two of them live here."),
        gap("There are ten cafés, and all are closed.", "___ of the cafés are open.", "None :: Zero from a group of three or more.", "Neither :: neither is only for two.", "Every :: every needs a singular noun, without of the."),
        gap("Choose one: tea or coffee.", "You can have ___ tea or coffee.", "either :: either … or = one of the two.", "neither :: This goes with nor, and means nothing for you!", "both :: both … and = the two of them."),
      ],
      build: [
        build("You have two bikes. They are broken.", "Both|of|my|bikes|are|broken.", "Both of my + plural + are."),
        build("You tried two chargers, but no luck. One word is extra!", "Neither|of|the chargers|works|with|this phone.", "Neither is already negative.", { extra: ["doesn't"] }),
        build("Give a guest a choice.", "You|can|sleep|either|here|or|in|the kitchen.", "either … or …"),
      ],
      fix: [
        fix("Every students have a laptop.", ["Every student has a laptop.", "All students have a laptop.", "All the students have a laptop."], /\bevery students\b/, "every goes with one person.", "every student has.", "verb_form"),
        fix("Neither of them doesn't work.", ["Neither of them works.", "Neither of them work."], /\bdoes not\b/, "There are two negatives here.", "neither is already negative: Neither of them works.", "negation"),
        fix("The both phones are old.", ["Both phones are old.", "Both of the phones are old.", "Both the phones are old."], /\bthe both\b/, "One word is in the wrong place.", "both phones, or both of the phones.", "articles"),
      ],
      talk: [
        talk("What gadgets have you got at home? Compare two of them.", "Both of… / Neither of…", "I've got two laptops. Both of them are old, and neither of them has a good battery.", 8, /\bboth\b|\bneither\b/, "Compare them: Both of them… / Neither of them…", [
          rule(/\bneither of (them|us|my \w+|the \w+) (?:doesn't|don't|isn't|aren't|hasn't|haven't)\b/, "neither of $1 …", "neither is already negative, so use a positive verb.", "negation"),
          rule(/\bthe both\b/, "both", "No the before both.", "articles"),
        ]),
        talk("What do your friends or colleagues use to stay in touch?", "Every… / None of… / Most of…", "Every colleague of mine has a messenger on their phone, but none of them use email at the weekend.", 9, /\b(every|each|none|most|all|both)\b/, "Say it about the group: Every… / None of my friends…", [rule(/\bevery (student|friend|colleague|person)s\b/, "every $1", "every + singular noun.", "vocabulary"), rule(/\bevery people\b/, "every person", "every + singular noun: every person, or all people.", "vocabulary")]),
        talk("Your friend needs to call home, but the phone is dead. Offer a choice.", "You can use either… or…", "You can use either my phone or the tablet on the table.", 7, /\beither\b/, "Offer two things: You can use either… or…"),
      ],
    },
  ),
  lesson(
    "IN-05-03",
    "Today you'll learn to guess what happened: from “maybe” to “I'm almost sure”.",
    [
      "It must have been the update. :: I'm almost sure it was",
      "He can't have deleted it — he wasn't here. :: I'm sure he didn't",
      "She might have forgotten to save it. :: maybe she forgot",
      "Someone could have used my account. :: it's possible",
      "You must be joking! :: must be = about now",
      "What do you think happened? :: ask for a guess",
    ],
    {
      understand: [
        q("Why can't it have been the update?", "Timur had turned it off :: “It can't have been the update — I turned it off.”", "It was last month :: Sam says “last night”.", "There was no internet :: Nobody says that."),
        q("Is Sam sure that Madina closed the file?", "No, he's only guessing :: “Madina might have closed it” = maybe.", "Yes, he saw her :: “might have” = maybe.", "Yes, she told him :: He's only guessing."),
        q("What really happened?", "Timur deleted the file himself :: “I must have deleted it myself.”", "The update deleted it :: The update was off.", "Dana moved it :: Nobody talks about Dana."),
      ],
      choose: [
        gap("The street is wet this morning. You're almost sure about the night.", "It ___ last night.", "must have rained :: Almost sure about the past.", "must rain :: This is not about the past.", "can't have rained :: This means you're sure it didn't rain."),
        gap("Your colleague was on a plane when the file disappeared.", "She ___ it.", "can't have deleted :: You're sure it's impossible.", "mustn't have deleted :: For “impossible” we use can't have.", "must have deleted :: She was on a plane!"),
        gap("Your friend isn't answering. You don't know why.", "He might have ___ his phone at home.", "left :: might have + third form.", "leave :: After have, use the third form: left.", "leaving :: After have, use the third form."),
        gap("Your friend tells you a crazy price.", "You must ___ joking!", "be :: About now: must be.", "have been :: This is about the past.", "being :: must + base form."),
      ],
      build: [
        build("You can't find your keys. You're almost sure about the office.", "I|must|have|left|my keys|at work.", "must have + third form."),
        build("Your brother was asleep all evening.", "He|can't|have|eaten|the cake.|He|was|asleep.", "can't have + third form."),
        build("Guess why your friend is late. One word is extra!", "She|might|have|missed|the bus.", "might have, never might had.", { extra: ["had"] }),
      ],
      fix: [
        fix("It must had been the update.", ["It must have been the update."], /\bmust had\b/, "After must, use the base form.", "must have been: always have.", "verb_form"),
        fix("He mustn't have done it. He was in Astana.", ["He can't have done it. He was in Astana.", "He couldn't have done it. He was in Astana."], /\bmust not\b/, "You're sure it's impossible. Which verb?", "Impossible in the past: can't have done.", "tenses"),
        fix("She might have forgot her password.", ["She might have forgotten her password."], /\bforgot\b/, "Use the third form of forget.", "forget – forgot – forgotten.", "verb_form"),
      ],
      talk: [
        talk("You come home. The door is open and the light is on. What happened?", "Use must have or might have.", "My brother must have come home early, or I might have forgotten to close the door.", 7, /\b(must|might|could|may) have\b/, "Make a guess about the past: Someone must have…", [
          rule(/\b(must|might|could|can't) had\b/, "$1 have", "After must, might and can't: have.", "verb_form"),
          rule(/\bmustn't have\b/, "can't have", "Impossible in the past: can't have.", "tenses"),
        ]),
        talk("Your lunch has disappeared from the office fridge! Who took it, and who can't have done it?", "Give reasons.", "It must have been Timur, because he was hungry. It can't have been Aigul — she's on holiday.", 9, /\b(must|can not|could not|might) have\b/, "Be a detective: It must have been… It can't have been…"),
        talk("Your friend didn't come to your birthday. What might have happened?", "Two possible reasons.", "They might have forgotten the date, or they could have got ill.", 7, /\b(might|could|may|must) have\b/, "You aren't sure, so: They might have…"),
      ],
    },
  ),
  lesson(
    "IN-05-04",
    "Today you'll learn to talk about past mistakes kindly: what you should have done and what was possible.",
    [
      "You should have backed it up. :: it was a good idea, but you didn't do it",
      "I shouldn't have clicked the link. :: I clicked it, and it was a mistake",
      "We could have asked Timur. :: it was possible, but we didn't",
      "I needn't have worried — it was fine. :: I worried, but it wasn't necessary",
      "If I were you, I'd change your password now. :: advice for now",
    ],
    {
      understand: [
        q("What mistake did Saule make?", "She clicked a link in a message :: “I got a message from ‘the bank’ with a link. I clicked it.”", "She gave her card number :: She closed the page when it asked.", "She called the bank :: That was the right thing to do."),
        q("How did Saule check that everything was OK?", "She called the number on her card :: That's the safe way.", "She answered the message :: She closed it.", "She asked Timur :: Nobody talks about Timur here."),
        q("“You needn't have worried.” What does Dana mean?", "Saule worried, but there was no problem :: needn't have = it wasn't necessary.", "Saule didn't worry at all :: She did worry.", "Saule should worry now :: Everything is fine."),
      ],
      choose: [
        gap("You didn't take an umbrella, and now you're wet.", "I ___ an umbrella.", "should have taken :: A good idea, but I didn't do it.", "should take :: This is about now or the future.", "must have taken :: This means I almost certainly took it."),
        gap("You said something rude to a friend. You're sorry.", "I ___ that.", "shouldn't have said :: I said it, and it was a mistake.", "shouldn't say :: This isn't about one moment in the past.", "needn't have said :: This means it wasn't necessary, not that it was wrong."),
        gap("You bought bread, but there was already a lot at home.", "I ___ bread.", "needn't have bought :: I bought it, but it wasn't necessary.", "couldn't have bought :: This means it was impossible.", "should have bought :: This means you didn't buy it."),
        gap("You took a taxi, but a bus was possible too.", "We ___ the bus.", "could have taken :: Possible, but we didn't.", "could take :: This is about now or the future.", "can have taken :: For the past: could have."),
      ],
      build: [
        build("Your friend lost all his photos.", "You|should|have|saved|your|photos.", "should have + third form."),
        build("You ate a whole pizza at midnight. One word is extra!", "I|shouldn't|have|eaten|so|much.", "have + third form.", { extra: ["ate"] }),
        build("You walked home alone in the rain. Your brother has a car.", "You|could|have|called|me|first.", "could have + third form."),
      ],
      fix: [
        fix("You should backed up your files.", ["You should have backed up your files.", "You should've backed up your files."], /\bshould backed\b/, "One word is missing after should.", "should have + third form.", "verb_form"),
        fix("I shouldn't have went there.", ["I shouldn't have gone there."], /\bwent\b/, "Use the third form of go.", "go – went – gone.", "verb_form"),
        fix("You must have told me yesterday! I was waiting.", ["You should have told me yesterday! I was waiting."], /\bmust have\b/, "It was a good idea, but the person didn't do it.", "must have = I'm almost sure it happened. should have = a mistake.", "tenses"),
      ],
      talk: [
        talk("Think of a small mistake you made. What should you have done?", "Lost files, a late bus, a wrong size… Keep it small!", "I missed my train last week. I should have left home earlier.", 7, /\bshould( not)? have\b/, "What was the better idea? I should have…", [
          rule(/\bshould (went|gone|bought|saved|asked|checked|taken|called|told|done|listened)\b/, "should have {$1:pp}", "should have + third form.", "verb_form"),
          rule(/\bhave went\b/, "have gone", "go – went – gone.", "verb_form"),
        ]),
        talk("Your friend walked for an hour in the snow and is now ill. You have a car. What do you say?", "Be kind: You could have…", "Oh no! You could have called me. I'm always happy to help.", 6, /\b(could|should)( not)? have\b/, "Show what was possible: You could have…"),
        talk("“I got a strange message from ‘my bank’ with a link.” What do you advise?", "If I were you, …", "If I were you, I wouldn't click the link. I'd call the bank on the number on your card.", 9, /\bif i were you\b|\bshould\b|\bdo not\b/, "Give advice for now: If I were you, I'd / I wouldn't…"),
      ],
    },
  ),
  lesson(
    "IN-05-05",
    "Today you'll learn to call technical support: describe the problem, follow the steps and stay safe.",
    [
      "I'm having trouble with my internet. :: trouble with = a problem with",
      "It says “No connection”. :: read the message on the screen",
      "I've already tried restarting the router. :: say what you did before the call",
      "Could you walk me through it? :: explain it step by step",
      "Sorry, I didn't catch the last step. :: I didn't hear or understand",
      "I'm not going to give you any codes. :: a real company never asks for them",
    ],
    {
      understand: [
        q("What did Dana do before the call?", "She restarted the router twice :: “I've already tried restarting it twice.”", "She bought a new router :: She doesn't say that.", "Nothing :: She restarted it."),
        q("What does the operator do at the end that is strange?", "Asks for an SMS code :: Real support never needs your codes.", "Asks for the error message :: That's a normal question.", "Speaks too fast :: Dana doesn't say that."),
        q("What does Dana decide to do?", "Call the official number herself :: “I'll call back on the official number.”", "Read out the code :: “I'm not going to give you any codes.”", "Restart the router again :: She has already done it twice."),
      ],
      choose: [
        gap("Your printer doesn't work well.", "I'm having trouble ___ my printer.", "with :: trouble with something.", "in :: The preposition is with.", "about :: The preposition is with."),
        gap("There's a message on the screen.", "It ___ “Error 404”.", "says :: We use say for written messages.", "writes :: The computer doesn't write in English. It says.", "tells :: tell needs a person: it tells me."),
        gap("You restarted the phone before the call.", "I've already tried ___ it.", "restarting :: try + -ing = did it to see if it helps.", "restarted :: After tried, use -ing.", "restart :: After tried, use -ing."),
        gap("You want the operator to explain every step.", "Could you ___ me through it?", "walk :: walk someone through = explain step by step.", "go :: The phrase is walk me through it.", "bring :: The phrase is walk me through it."),
      ],
      build: [
        build("Start the call: name the problem.", "Hi,|I'm|having|trouble|with|my account.", "having trouble with…"),
        build("You didn't hear the last words.", "Sorry,|could|you|say|that|again|more slowly?", "Could you say that again…", { also: ["Sorry, could you say that more slowly again"] }),
        build("Somebody on the phone wants your SMS code. One word is extra!", "I'm|not|going to|give|you|any|codes.", "not … any.", { extra: ["no"] }),
      ],
      fix: [
        fix("I have trouble in my laptop.", ["I have trouble with my laptop.", "I'm having trouble with my laptop."], /\btrouble in\b/, "Change the preposition.", "trouble with, a problem with.", "prepositions"),
        fix("On the screen is written “No signal”.", ["It says “No signal”.", "The screen says “No signal”.", "It says “No signal” on the screen."], /\bis written\b/, "Make it short: It s…", "For messages: It says…", "vocabulary", "This isn't natural. Say it in a simpler way."),
        fix("Could you explain me it?", ["Could you explain it to me?", "Could you explain it?", "Could you walk me through it?"], /\bexplain me\b/, "explain something to someone.", "explain it to me.", "word_order"),
      ],
      talk: [
        talk("You call support. “Good morning, how can I help?”", "Say hello, name the problem and read the message on the screen.", "Hello! I'm having trouble with my internet. It says “No connection”.", 8, /\b(trouble|problem|says|does not work|is not working)\b/, "Try: I'm having trouble with… It says…", [
          rule(/\b(trouble|problems?) (?:in|on|about) (my|the)\b/, "$1 with $2", "trouble with, a problem with.", "prepositions"),
          rule(/\bexplain me\b/, "explain to me", "explain something to me.", "word_order"),
        ]),
        talk("“Have you tried anything yet?”", "I've already tried …ing. And ask for help step by step.", "Yes, I've already tried restarting it twice. Could you walk me through the settings?", 8, /\btried\b|\bhave already\b/, "Say what you did: I've already tried …ing."),
        talk("“Great. Now read me the code from the SMS, please.” What do you say?", "Be polite but firm.", "I'm sorry, but I'm not going to give you any codes. I'll call back on the official number.", 8, /\bnot\b|\bnever\b|\bno\b/, "Careful! Real support never asks for codes. Say: I'm not going to give you any codes."),
      ],
    },
  ),
  lesson(
    "IN-05-06",
    "Today you'll write a forum post about a tech problem, so that people want to help you.",
    [
      "Has anyone else had this problem? :: a friendly question to start a post",
      "Since the last update, my phone keeps freezing. :: say when it started",
      "I've tried both restarting it and resetting it. :: say what you did",
      "It must have something to do with the update. :: I think the update is the reason",
      "Any advice would be really appreciated. :: a polite way to ask for help",
      "Thanks in advance! :: thank you before you help me",
    ],
    {
      understand: [
        q("When does Grandma's phone freeze?", "When she sends voice messages :: “It keeps freezing when she sends voice messages.”", "When she takes photos :: She deleted some photos to help the phone.", "Only at night :: He doesn't write that."),
        q("What have they already done?", "Restarted the phone and deleted 500 photos :: “We've tried both restarting it and deleting old photos.”", "Bought a new phone :: They want to repair this one.", "Deleted 3,000 photos :: Only 500 of 3,000!"),
        q("Why does Timur think it's the update?", "The phone was fine before :: “…because it was fine before.”", "Somebody told him :: He's asking for advice.", "The update was free :: He doesn't write that."),
      ],
      choose: [
        gap("Start your post with a question.", "Has ___ had this problem?", "anyone else :: anyone else = another person like me.", "someone other :: The natural phrase is anyone else.", "else anyone :: The order is anyone else."),
        gap("The problem started on Monday.", "___ Monday, my laptop keeps crashing.", "Since :: Since + the starting point.", "For :: for + a period: for three days.", "During :: during = in the middle of something."),
        gap("You think the battery is the reason.", "It must have something to ___ with the battery.", "do :: have something to do with = be connected with.", "make :: The phrase is have something to do with.", "be :: The phrase is have something to do with."),
        gap("End your post politely.", "Any advice would be really ___.", "appreciated :: = I'd be very thankful.", "appreciating :: We need the third form here: would be appreciated.", "thankful :: People are thankful, not advice."),
      ],
      build: [
        build("Say when your tablet problem started.", "Since|the update,|my tablet|keeps|switching off.", "Since + starting point, then keeps + -ing.", { also: ["My tablet keeps switching off since the update"] }),
        build("Say that you did two things. One word is extra!", "I've|tried|both|charging|it|and|restarting it.", "both … and …", { extra: ["or"], also: ["I've tried both restarting it and charging it"] }),
        build("End the post politely.", "Any|advice|would|be|really|appreciated.", "would be + third form."),
      ],
      fix: [
        fix("Any advices would be appreciated.", ["Any advice would be appreciated."], /\badvices\b/, "Look at the noun.", "advice has no plural: some advice, any advice.", "vocabulary"),
        fix("Has anyone else have this problem?", ["Has anyone else had this problem?", "Does anyone else have this problem?"], /\bhas anyone else have\b/, "Change the last verb.", "Has anyone had…? (have + third form)", "verb_form"),
        fix("I've tried both to restart it and resetting it.", ["I've tried both restarting it and resetting it."], /\bto restart\b/, "Both verbs should have the same form.", "both …ing and …ing.", "verb_form"),
      ],
      talk: [
        talk("Write the first two sentences of your forum post.", "Has anyone else…? Since…, my … keeps …ing.", "Has anyone else had this problem? Since the last update, my laptop keeps losing the Wi-Fi.", 11, /\banyone\b|\bsince\b/, "Start like this: Has anyone else had this problem? Since…"),
        talk("Say what you've already tried and what you think the reason is.", "I've tried both… and… It must…", "I've tried both restarting it and resetting the router. It must have something to do with the update.", 10, /\btried\b/, "Add what you did: I've tried…"),
        talk("Finish your post politely.", "Ask for advice and say thank you.", "Any advice would be really appreciated. Thanks in advance!", 6, /\badvice\b|\bthank(s)?\b|\bhelp\b/, "Be polite: Any advice would be really appreciated. Thanks in advance!", [rule(/\badvices\b/, "advice", "advice has no plural.", "vocabulary")]),
      ],
    },
  ),
];
