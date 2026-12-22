import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Intermediate, topic 7 «Arts and Free Time». */
export const IN_07 = [
  lesson(
    "IN-07-01",
    "Today you'll learn to talk about concerts and exhibitions, and to explain Kazakh traditions in English.",
    [
      "There's an exhibition on at the museum this week. :: on = you can see it now",
      "An aitys is a contest where two poets improvise. :: improvise = make it up on the spot, without preparing",
      "I'm not really into opera, but I love live music. :: live music = played in front of you",
      "The audience loved it. :: audience = the people who watch and listen",
      "It was a brilliant performance. :: performance = what the artists do on stage",
    ],
    {
      understand: [
        q("What do the poets do at an aitys?", "They answer each other in song without preparing :: “Two poets improvise — they answer each other in song.”", "They read old poems from a book :: They improvise, so there's no book.", "They dance :: They sing and play dombras."),
        q("What is Madina doing on Friday?", "Playing in a concert :: “On Friday I'm playing in a concert.”", "Going to the opera :: Sam says he isn't into opera.", "Taking part in the aitys :: The poets do that. She plays in a concert."),
        q("Did people like the aitys?", "Yes, very much :: “The audience loved it. It was a brilliant performance.”", "No, it was too long :: Madina doesn't say that.", "Only Sam liked it :: The audience loved it."),
      ],
      choose: [
        gap("You can see a photo show at the gallery now.", "There's a photo exhibition ___ at the gallery.", "on :: be on = you can see it now.", "in :: The phrase is be on.", "off :: off = cancelled!"),
        gap("300 people watched the play.", "The ___ was silent.", "audience :: The people who watch and listen in a theatre.", "performance :: This is what the actors do.", "contest :: A contest has a winner."),
        gap("The musicians are on stage right in front of you.", "I love ___ music.", "live :: live music = played in front of you.", "alive :: alive = not dead.", "life :: This is a noun: my life."),
        gap("Explain a tradition to a guest.", "Kokpar is a game ___ riders fight for a goat.", "where :: a game where… = in this game, riders…", "who :: who is for people.", "what :: We don't use what after a noun."),
      ],
      build: [
        build("Invite a friend to something at the theatre.", "There's|a new play|on|at|the theatre|this month.", "There's … on at …"),
        build("Explain nauryz kozhe to a guest. One word is extra!", "It's|a drink|that|people|make|in|March.", "a drink that people make.", { extra: ["it"] }),
        build("Say what you like and don't like.", "I'm|not|really|into|jazz,|but|I|love|folk music.", "I'm not really into…, but…"),
      ],
      fix: [
        fix("There is exhibition in the museum this week.", ["There is an exhibition on at the museum this week.", "There's an exhibition on at the museum this week.", "There is an exhibition at the museum this week.", "There's an exhibition at the museum this week."], /\bis exhibition\b/, "Something is missing before exhibition, and in isn't the best word.", "There's an exhibition (on) at the museum.", "articles"),
        fix("The public in the theatre loved the play.", ["The audience in the theatre loved the play.", "The audience loved the play."], /\bpublic\b/, "What do we call the people who watch a play?", "audience = the people at a concert, play or film.", "vocabulary"),
        fix("Aitys is contest where two poets improvise.", ["An aitys is a contest where two poets improvise.", "Aitys is a contest where two poets improvise."], /\bis contest\b/, "A tiny word is missing.", "Explaining a word: X is a … where / that …", "articles"),
      ],
      talk: [
        talk("A guest asks: “What's an aitys?” (or choose another tradition).", "It's a … where / that …", "It's a contest where two poets sing to each other. They don't prepare, so it's very funny.", 8, /\b(is|are)\b/, "Explain it simply: It's a … where…"),
        talk("What kind of music, films or art are you into? And what aren't you into?", "I'm into… I'm not really into…", "I'm not really into opera, but I love live jazz and old films.", 8, /\binto\b|\blove\b|\blike\b/, "Try: I'm not really into…, but I love…"),
        talk("Tell me about a performance you saw. Did the audience like it?", "A concert, a play, a school show…", "I saw a play about Abai last year. It was a brilliant performance, and the audience cried.", 9, /\b(was|were|saw|went|loved|watched)\b/, "What was it like? It was a … performance.", [rule(/\bthe public (loved|liked|was|were)\b/, "the audience $1", "audience = the people at a show.", "vocabulary")]),
      ],
    },
  ),
  lesson(
    "IN-07-02",
    "Today you'll learn to say how things are made and used when it isn't important who does it.",
    [
      "The dombra is played with the fingers. :: is played: people play it",
      "This carpet was made by hand. :: by hand = without a machine",
      "It's made of felt and wool. :: made of + material",
      "It was painted by my grandmother. :: by + the person who did it",
      "It was given to me when I moved. :: somebody gave it to me",
      "Where was it made? :: ask about a thing",
    ],
    {
      understand: [
        q("Who made the carpet?", "Dana's grandmother :: “It was made by hand by my grandmother.”", "A factory :: By hand = without a factory.", "Madina :: Madina has a dombra."),
        q("How did Dana get it?", "It was a present for her new home :: “It was given to me when I moved into the flat.”", "She bought it :: Somebody gave it to her.", "She found it in the flat :: It was given to her."),
        q("Dana says the dombra is tuned every hour. Is it true?", "No, it's a joke :: Madina tunes it very often, and Dana is laughing about it.", "Yes, that's the rule :: Madina says before every concert.", "No, it's never tuned :: It's tuned before every concert."),
      ],
      choose: [
        gap("Tell a guest about the material.", "This bowl is made ___ wood.", "of :: made of + material.", "by :: by + the person who made it.", "with hand :: We need the material here."),
        gap("Someone built this theatre in 1968.", "The theatre ___ in 1968.", "was built :: Past passive: was + third form.", "built :: A theatre can't build!", "is built :: 1968 is in the past."),
        gap("Koumiss comes from horses' milk.", "Kumis ___ from horse milk.", "is made :: A general fact: is + third form.", "makes :: The drink can't make anything.", "is making :: The drink isn't doing anything."),
        gap("Your aunt painted the picture.", "It was painted ___ my aunt.", "by :: by + the person.", "from :: For the person, use by.", "with :: with is for the tool: with a brush."),
      ],
      build: [
        build("Tell a guest about your grandfather's knife.", "This knife|was|made|by hand|in|Shymkent.", "was made + how + where.", { also: ["This knife was made in Shymkent by hand"] }),
        build("Ask about an interesting building.", "When|was|the mosque|built?", "When was + thing + third form."),
        build("Explain how a yurt is covered. One word is extra!", "A yurt|is|covered|with|white|felt.", "is + third form.", { extra: ["covers"] }),
      ],
      fix: [
        fix("The dombra plays with the fingers.", ["The dombra is played with the fingers.", "You play the dombra with your fingers."], /\bdombra plays\b/, "The dombra doesn't play by itself!", "is + third form: is played.", "verb_form"),
        fix("This carpet was make by hand.", ["This carpet was made by hand."], /\bwas make\b/, "Use the third form.", "make – made – made.", "verb_form"),
        fix("The bowl is made by wood.", ["The bowl is made of wood.", "The bowl is made from wood."], /\bby wood\b/, "Wood is the material, not the person.", "made of + material, made by + person.", "prepositions"),
      ],
      talk: [
        talk("Describe a special object in your home. What's it made of?", "A carpet, a cup, a musical instrument…", "I've got a big wooden spoon. It's made of apple wood, and it was made by hand.", 9, /\bmade\b/, "Tell me about the material: It's made of…", [
          rule(/\bmade by (wood|felt|wool|metal|glass|silver|gold|leather|cotton|plastic)\b/, "made of $1", "made of + material.", "prepositions"),
          rule(/\b(it|which) (?:is|was) make\b/, "$1 was made", "make – made – made.", "verb_form"),
        ]),
        talk("Where does it come from? Who made it, or who gave it to you?", "It was made by… / It was given to me…", "It was made by my grandfather. It was given to me on my wedding day.", 8, /\b(was|were) (\w+ )?\w+/, "Use the passive: It was made by… It was given to me…", [rule(/\bit was give to\b/, "it was given to", "give – gave – given.", "verb_form")]),
        talk("Tell a tourist about a famous building in your city.", "When was it built? What is it used for now?", "The opera house was built in 1941. It's used for concerts and ballet.", 8, /\b(was|is|were) (built|used|opened|made|designed|visited)\b/, "Try: It was built in… It's used for…", [rule(/\b(?:it|building|theatre|mosque|museum) built in\b/, "it was built in", "was + third form: was built.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-07-03",
    "Today you'll learn to talk about changes in your city: what is being built, what has been closed and what will be opened.",
    [
      "The old theatre is being restored. :: happening now; restore = make it look like before",
      "It has been closed for a year. :: closed then and still closed",
      "It will be reopened in May. :: in the future",
      "Tickets must be booked online. :: a rule",
      "Photos can't be taken inside. :: not allowed",
      "The new hall was being built when we visited. :: in the middle of the work at that time",
    ],
    {
      understand: [
        q("Is the cinema open now?", "No, people are working on it :: “It's being restored!”", "Yes, since last summer :: It will be reopened in May.", "No, and it won't open again :: “It will be reopened in May.”"),
        q("How can you get tickets?", "Only online :: “Tickets must be booked online.”", "At the door :: They must be booked online.", "By phone :: They must be booked online."),
        q("What will Gulnar take a photo of?", "The building from outside :: “I'll take one of the outside, for my blog!”", "The concert :: Photos can't be taken during concerts.", "The old seats :: She says the outside."),
      ],
      choose: [
        gap("Workers are repairing your street this week.", "Our street ___.", "is being repaired :: Now, in progress: is being + third form.", "is repairing :: The street can't repair anything.", "has been repaired :: This means the work is finished."),
        gap("The pool closed in March and is still closed.", "The pool ___ since March.", "has been closed :: From March until now.", "was closed :: With since, use has been.", "is being closed :: This means somebody is closing it now."),
        gap("A rule in the museum.", "Bags must ___ here.", "be left :: must be + third form.", "leave :: The bags don't leave by themselves.", "been left :: must be, without n."),
        gap("The school opens next September.", "The new school ___ in September.", "will be opened :: Future: will be + third form.", "will opened :: The word be is missing.", "is opened :: This isn't about the future."),
      ],
      build: [
        build("Tell a friend about work near your home.", "A new|metro station|is|being|built|near|my house.", "is being + third form."),
        build("Explain a museum rule. One word is extra!", "Food|can't|be|taken|into|the museum.", "can't be + third form.", { extra: ["took"] }),
        build("Share good news about the park.", "The park|will|be|reopened|next|month.", "will be + third form.", { also: ["Next month the park will be reopened"] }),
      ],
      fix: [
        fix("The theatre is restoring now.", ["The theatre is being restored now.", "The theatre is being restored."], /\bis restoring\b/, "The theatre isn't doing the work.", "Now: is being + third form.", "verb_form"),
        fix("Tickets must booked online.", ["Tickets must be booked online."], /\bmust booked\b/, "One small word is missing.", "must be + third form.", "verb_form"),
        fix("The cinema has closed since two years.", ["The cinema has been closed for two years."], /\bsince two years\b/, "Two things: has been, and since.", "has been closed + for + a period.", "tenses"),
      ],
      talk: [
        talk("What is being built or repaired in your city right now?", "A road, a school, a shop…", "A big shopping centre is being built near the station, and our street is being repaired.", 7, /\b(is|are) being \w+/, "It's in progress, so: … is being built.", [
          rule(/\b(\w+) is (building|repairing|restoring) (now|near|in|at)\b/, "$1 is being built / repaired / restored $3", "The building doesn't do the work: is being + third form.", "verb_form"),
        ]),
        talk("What has been closed or changed in the last few years?", "has been + third form", "The old market has been closed for two years, and the park has been cleaned.", 7, /\b(has|have) been\b/, "Say what has changed: … has been closed / opened."),
        talk("You work at a museum. Tell visitors two rules.", "… must be… / … can't be…", "Tickets must be bought online. Photos can't be taken inside.", 7, /\b(must|can not|can|should) (not )?be\b/, "Make it a rule: Tickets must be… Photos can't be…", [rule(/\b(must|can|can't|should) (booked|bought|taken|left|switched)\b/, "$1 be $2", "must / can't + be + third form.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "IN-07-04",
    "Today you'll learn to say that someone else does a job for you: a haircut, a repair, photos.",
    [
      "I had my dombra repaired yesterday. :: a specialist did it for me",
      "I'm having my hair cut on Friday. :: at the hairdresser's",
      "You should get your photos printed. :: get = have, but more informal",
      "She had her phone stolen at the concert. :: something bad happened to her",
      "Where did you have it made? :: ask who did the work",
    ],
    {
      understand: [
        q("Who repaired the dombra?", "Someone else, not Madina :: “I had my dombra repaired” = a specialist did it.", "Madina herself :: Then she would say “I repaired my dombra”.", "Dana :: Dana only asks about it."),
        q("Where is Madina's dress being made?", "In Taraz :: “My mum is having my dress made in Taraz.”", "At Dana's home :: Dana talks about the poster.", "In a shop in Almaty :: Her mum is having it made in Taraz."),
        q("What happened to Aliya last year?", "Someone took her phone :: “Aliya had her phone stolen at the concert.”", "She stole a phone :: No! It happened to her.", "She broke her phone :: It was stolen."),
      ],
      choose: [
        gap("You went to the hairdresser's.", "I ___ yesterday.", "had my hair cut :: Someone did it for you: had + thing + third form.", "cut my hair :: This means you did it yourself.", "had cut my hair :: The order is had + my hair + cut."),
        gap("Your laptop is broken. A friend gives advice.", "You should get it ___.", "repaired :: get + thing + third form.", "repair :: After get it, use the third form.", "to repair :: After get it, use the third form."),
        gap("Your car is at the garage today.", "I'm ___ my car washed.", "having :: be having + thing + third form.", "making :: The phrase is have something done.", "doing :: The phrase is have something done."),
        gap("Something bad happened on the bus.", "He had his bag ___.", "stolen :: steal – stole – stolen.", "stole :: Use the third form: stolen.", "stealing :: Use the third form: stolen."),
      ],
      build: [
        build("Say what is planned for Saturday at the hairdresser's.", "I'm|having|my hair|cut|on|Saturday.", "having + my hair + third form.", { also: ["On Saturday I'm having my hair cut"] }),
        build("You like your friend's ring. Ask about it.", "Where|did|you|have|it|made?", "have it made."),
        build("Your parents paid someone to paint the kitchen. One word is extra!", "My parents|had|the kitchen|painted|last|summer.", "had + thing + third form.", { extra: ["paint"], also: ["Last summer my parents had the kitchen painted"] }),
      ],
      fix: [
        fix("I had repaired my phone in a service centre.", ["I had my phone repaired in a service centre.", "I got my phone repaired in a service centre."], /\bhad repaired my\b/, "Change the word order.", "had + my phone + repaired.", "word_order", "A specialist did it. Correct the sentence."),
        fix("I'm having my hair cutting on Friday.", ["I'm having my hair cut on Friday."], /\bcutting\b/, "Use the third form of cut.", "cut – cut – cut.", "verb_form"),
        fix("She had stolen her bag at the station.", ["She had her bag stolen at the station.", "Her bag was stolen at the station."], /\bhad stolen her\b/, "Now it sounds as if she is the thief!", "had + her bag + stolen.", "word_order"),
      ],
      talk: [
        talk("What have you had done recently? Hair, a phone, a car, a suit…", "I had my … …", "I had my winter boots repaired last week, and I had my hair cut on Sunday.", 7, /\b(had|got|having|getting|have|get) (my|the|our|a|it)\b/, "Someone did it for you: I had my … repaired / cut / cleaned.", [rule(/\bI had (repaired|cleaned|cut|printed|washed|painted) (my \w+)\b/, "I had $2 $1", "The order is had + thing + third form.", "word_order")]),
        talk("Your friend has a big event on Saturday. What should they get done?", "You should get your…", "You should get your suit cleaned and have your hair cut on Friday.", 7, /\b(get|have) (your|the|it)\b/, "Give advice: You should get your … done.", [rule(/\bget your (\w+) to (clean|cut|repair|wash|print)\b/, "get your $1 {$2:pp}", "get + thing + third form: get your suit cleaned.", "verb_form")]),
        talk("What do you do yourself, and what do you have done by a specialist?", "I … myself, but I have my…", "I cook and clean myself, but I have my car washed every month.", 8, /\b(have|get) (my|the|our)\b/, "Compare: I … myself, but I have my … done."),
      ],
    },
  ),
  lesson(
    "IN-07-05",
    "Today you'll learn to plan an evening with somewhere, nobody, anything, and to use yourself and ourselves.",
    [
      "Is there anything on tonight? :: Are there any concerts, films or shows?",
      "Let's go somewhere new. :: to a new place",
      "Nobody wants to stay in. :: nobody + positive verb; stay in = stay at home",
      "I went to the exhibition by myself. :: alone",
      "Enjoy yourselves! :: have a good time (to two or more people)",
      "Help yourself to some tea. :: take it, you don't need to ask",
    ],
    {
      understand: [
        q("Why don't they choose the jazz bar?", "It's too warm to sit inside :: “Nobody wants to sit in a bar on a warm evening.”", "It's closed :: Nobody says that.", "Nobody likes jazz :: The problem is the warm evening."),
        q("Who went to the open-air cinema last week?", "Madina, alone :: “I went by myself last week.”", "Madina and Sam :: By myself = alone.", "Everybody :: Only Madina went."),
        q("What does Saule want them to do tomorrow?", "Come to her for dinner :: “And come for dinner tomorrow — help yourselves to anything!”", "Cook dinner for her :: She invites them.", "Stay at home :: She says “Enjoy yourselves!” about tonight."),
      ],
      choose: [
        gap("You're bored. Ask about events.", "Is there ___ on this weekend?", "anything :: A question: anything.", "nothing :: In a question we need anything.", "somewhere :: This is for a place."),
        gap("The party was empty.", "Nobody ___ to the party.", "came :: nobody is already negative.", "didn't come :: Two negatives! nobody + positive verb.", "don't come :: Two negatives! nobody + positive verb."),
        gap("Two friends are going out. What do you say?", "Bye! Enjoy ___!", "yourselves :: Two people: yourselves.", "yourself :: This is for one person.", "you :: We say enjoy yourselves."),
        gap("You had no company at the cinema.", "I went to the cinema ___ myself.", "by :: by myself = alone.", "with :: The phrase is by myself.", "for :: for myself = not for other people."),
      ],
      build: [
        build("Suggest a new place for dinner.", "Let's|go|somewhere|quiet|for|dinner.", "somewhere + adjective."),
        build("Tell a guest to take some cake. One word is extra!", "Help|yourself|to|some|cake,|please.", "Help yourself to…", { extra: ["you"], also: ["Please help yourself to some cake"] }),
        build("Everyone is tired and wants a quiet evening.", "Nobody|wants|to|go|anywhere|tonight.", "nobody + positive verb, then anywhere.", { also: ["Tonight nobody wants to go anywhere"] }),
      ],
      fix: [
        fix("Nobody doesn't want to stay in.", ["Nobody wants to stay in."], /\bdoes not\b/, "There are two negatives.", "nobody + positive verb: nobody wants.", "negation"),
        fix("Let's go to somewhere new.", ["Let's go somewhere new."], /\bto somewhere\b/, "One small word is extra.", "go somewhere, go home: without to.", "prepositions"),
        fix("We enjoyed very much at the concert.", ["We enjoyed ourselves very much at the concert.", "We enjoyed the concert very much.", "We really enjoyed the concert.", "We really enjoyed ourselves at the concert."], /\benjoyed very\b/, "What did you enjoy? Something is missing.", "enjoy + something, or enjoy ourselves.", "pronouns"),
      ],
      talk: [
        talk("It's Saturday evening. Ask what's on, and suggest going somewhere.", "Is there anything…? Let's go somewhere…", "Is there anything on tonight? Let's go somewhere new, maybe a jazz café.", 9, /\banything\b|\bsomewhere\b/, "Use: Is there anything on tonight? Let's go somewhere…", [
          rule(/\bgo to (somewhere|anywhere)\b/, "go $1", "go somewhere, without to.", "prepositions"),
          rule(/\bnobody (?:doesn't|don't) want\b/, "nobody wants", "nobody is already negative.", "negation"),
        ]),
        talk("What do you like doing by yourself, and what is better with friends?", "I like … by myself, but…", "I like going to museums by myself, but concerts are better with friends.", 9, /\bmyself\b|\balone\b/, "Use the phrase: I like …ing by myself."),
        talk("Guests come to your home. What do you say to them during the evening?", "Help yourselves to… Enjoy…", "Come in! Help yourselves to some tea and baursaks. Enjoy yourselves!", 7, /\byourselves\b|\byourself\b/, "Be a good host: Help yourselves to…"),
      ],
    },
  ),
  lesson(
    "IN-07-06",
    "Today you'll write a review of a concert, a film or an exhibition.",
    [
      "The concert was held at the university hall on Friday. :: was held = took place",
      "It was performed by a young group from Taraz. :: by + the artists",
      "The highlight was the aitys at the end. :: the best part",
      "The only thing I didn't like was the sound. :: one minus",
      "It's well worth seeing. :: worth + -ing = a good idea to see it",
    ],
    {
      understand: [
        q("Who played at the concert?", "Students, and Madina too :: “It was performed by students… my friend Madina played two solos.”", "Professional musicians only :: They were students from the music club.", "Sam :: He wrote the review."),
        q("What was the best part?", "The aitys at the end :: “The highlight was the aitys at the end.”", "The sound :: That's the one thing he didn't like.", "The food :: He doesn't write about it."),
        q("Where should you sit next time?", "At the front :: “Next time, sit at the front!”", "At the back :: The sound is bad there.", "On the stage :: That's for the musicians."),
      ],
      choose: [
        gap("Say where the festival took place.", "The festival was ___ in the main square.", "held :: be held = take place (hold – held – held).", "hold :: Use the third form: held.", "done :: For an event we say held."),
        gap("Recommend the film.", "The film is well worth ___.", "watching :: worth + -ing.", "to watch :: After worth, use -ing.", "watch :: After worth, use -ing."),
        gap("Name one minus.", "The only thing I didn't like ___ the ending.", "was :: The only thing … was …", "were :: One thing: was.", "it was :: You don't need it."),
        gap("Name the artists.", "The songs were performed ___ a children's choir.", "by :: by + the artists.", "from :: For the artists, use by.", "of :: For the artists, use by."),
      ],
      build: [
        build("Start your review with the time and place.", "The exhibition|was|held|at|the city museum|in March.", "was held at + place + time.", { also: ["In March the exhibition was held at the city museum", "The exhibition was held in March at the city museum"] }),
        build("Name the best part.", "The highlight|was|the last|song|of|the evening.", "The highlight was…"),
        build("Recommend the play. One word is extra!", "The play|is|well|worth|seeing.", "worth + -ing.", { extra: ["to see"] }),
      ],
      fix: [
        fix("The film is worth to see.", ["The film is worth seeing.", "The film is well worth seeing."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
        fix("The concert held on Friday.", ["The concert was held on Friday."], /\bconcert held\b/, "The concert didn't hold itself.", "was held = took place.", "verb_form"),
        fix("The only thing I didn't liked was the sound.", ["The only thing I didn't like was the sound."], /\bnot liked\b/, "Look at the verb after didn't.", "didn't + base form.", "verb_form"),
      ],
      talk: [
        talk("Start your review: what was it, where and when was it held, and who performed?", "It can be a film, a concert or a school show.", "The concert was held at the city theatre last Saturday. It was performed by a group from Astana.", 10, /\b(was|were) \w+/, "Give the facts: The … was held at… It was performed by…", [rule(/\b(concert|festival|show|exhibition) held (at|in|on)\b/, "$1 was held $2", "was held = took place.", "verb_form")]),
        talk("What was the highlight, and what didn't you like?", "The highlight was… The only thing I didn't like was…", "The highlight was the last song. The only thing I didn't like was the long queue for coats.", 11, /\bhighlight\b|\bonly thing\b/, "Use both: The highlight was… The only thing I didn't like was…"),
        talk("Would you recommend it?", "It's well worth… + a tip for your readers.", "It's well worth seeing. Buy your tickets early and sit near the stage!", 7, /\bworth\b|\brecommend\b/, "Recommend it: It's well worth seeing.", [rule(/\bworth to (\w+)/, "worth {$1:ing}", "worth + -ing: worth seeing.", "verb_form")]),
      ],
    },
  ),
];
