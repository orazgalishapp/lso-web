import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 1 «Memories and Traditions». */
export const AD_01 = [
  lesson(
    "AD-01-01",
    "Today you'll learn to describe memories vividly: smells, songs and first impressions.",
    [
      "I vividly remember the smell of Grandma's kitchen. :: vividly = very clearly, as if it were now",
      "This song brings back memories of summers in the village. :: makes me remember",
      "I was completely bewildered by the big city. :: bewildered = confused and a bit lost",
      "I felt overawed by the mountains. :: overawed = so impressed that you feel small",
      "It seemed like a never-ending summer. :: never-ending = that never finishes",
      "I feel nostalgic for the days when we played outside till dark. :: nostalgic = happy and sad about the past at once",
    ],
    {
      understand: [
        q("What brings back Gulnar's childhood?", "The smell of baking :: “The smell of my mother's kitchen. Baursaks on Fridays.”", "A song on the radio :: She talks about a smell.", "Old letters :: She talks about a smell."),
        q("How did Sam feel when they first came to Almaty?", "Lost and confused :: “I was completely bewildered by Almaty.”", "Bored :: bewildered = confused, not bored.", "At home at once :: bewildered is the opposite of feeling at home."),
        q("What did the mountains do to Sam?", "They made Sam feel small :: “I felt overawed by the mountains.”", "They frightened Sam away :: overawed = deeply impressed.", "They reminded Sam of Manchester :: Manchester has no such mountains."),
      ],
      choose: [
        gap("You see the picture in your mind as if it were yesterday.", "I ___ remember my first day at school.", "vividly :: = very clearly, with all the details.", "brightly :: Lights shine brightly. We remember vividly.", "strongly :: We feel or agree strongly, but remember vividly."),
        gap("New country, new language, no map.", "I felt utterly ___ at the station.", "bewildered :: = confused and lost.", "overawed :: = deeply impressed by something great.", "nostalgic :: = missing the past."),
        gap("An old jacket makes you think of your student years.", "It brings ___ memories of my student days.", "back :: bring back memories = make you remember.", "up :: bring up = raise a child, or mention a topic.", "out :: bring out = publish, or make something visible."),
        gap("You miss the time before smartphones.", "I feel nostalgic ___ the days before smartphones.", "for :: nostalgic for something.", "of :: The preposition is for.", "to :: The preposition is for."),
      ],
      build: [
        build("Say what an old film does to you.", "This film|brings|back|memories|of|my|first|flat.", "bring back memories of + thing."),
        build("Describe your first concert hall. One word is extra!", "I|felt|overawed|by|the size|of|the hall.", "overawed by + thing.", { extra: ["from"] }),
        build("Describe a very long winter.", "It|seemed|like|a|never-ending|winter.", "seem like + noun."),
      ],
      fix: [
        fix("I remember brightly my first teacher.", ["I vividly remember my first teacher.", "I remember my first teacher vividly."], /\bbrightly\b/, "Which adverb goes with remember? And where does it stand?", "vividly remember.", "vocabulary"),
        fix("I nostalgic for my school days.", ["I feel nostalgic for my school days.", "I'm nostalgic for my school days.", "I am nostalgic for my school days."], /\bi nostalgic\b/, "nostalgic is an adjective, so a verb is missing.", "feel nostalgic for.", "to_be"),
        fix("I was bewildering by the metro map.", ["I was bewildered by the metro map."], /\bbewildering\b/, "The map is bewildering. And you?", "-ed for how you feel, -ing for what causes it.", "verb_form"),
      ],
      talk: [
        talk("Which smell, taste or sound takes you back to childhood?", "… brings back memories of…", "The smell of wet grass brings back memories of early mornings at my grandparents' farm.", 11, /\bbrings? back\b|\bremember\b/, "Use the phrase: … brings back memories of…", [
          rule(/\bremember brightly\b/, "vividly remember", "vividly remember.", "vocabulary"),
        ]),
        talk("When did you last feel completely bewildered or overawed?", "Where were you, and why?", "I was completely bewildered by my first airport. Everyone was rushing, and I couldn't even find the exit.", 13, /\bbewildered\b|\boverawed\b/, "Name the feeling: I was completely bewildered by…", [rule(/\bI (?:was|felt)( completely| utterly| totally)? (bewilder|overaw)ing\b/, "I was$1 $2ed", "-ed for how you feel.", "verb_form")]),
        talk("What do you feel nostalgic for? Is it only the good side you remember?", "I feel nostalgic for…, although…", "I feel nostalgic for our student hostel, although the kitchen was dirty and it was freezing in winter.", 13, /\bnostalgic\b/, "Start with: I feel nostalgic for…", [rule(/\bI nostalgic\b/, "I feel nostalgic", "feel nostalgic for.", "to_be")]),
      ],
    },
  ),
  lesson(
    "AD-01-02",
    "Today you'll learn to describe typical behaviour, with warmth or with irritation: will, would, forever -ing, keep, tend to.",
    [
      "My dad will sit there for hours fixing things. :: will = that's what he typically does, not the future",
      "Grandma would always hum while she cooked. :: a typical habit in the past; hum = sing with closed lips",
      "He's forever losing his keys. :: again and again, and it annoys me",
      "She keeps interrupting me. :: does it repeatedly",
      "I tend to leave things till the last minute. :: I usually do",
      "As a rule, I don't check emails after eight. :: normally, with a few exceptions",
    ],
    {
      understand: [
        q("“Timur will sit there for hours.” When?", "Often — it's typical of him :: Here will describes a habit.", "Tomorrow :: There's no plan for tomorrow here.", "Never :: He even forgets to eat!"),
        q("Which habit irritates Zarina?", "He loses his keys all the time :: “He's forever losing his keys.” This form shows irritation.", "He plans everything :: That's Zarina.", "He cooks too much :: Nobody says that."),
        q("How are Zarina and Timur different?", "She plans, he improvises :: “I tend to plan everything, he tends to improvise.”", "She improvises, he plans :: It's the other way round.", "They're exactly alike :: “Opposites get on well.”"),
      ],
      choose: [
        gap("A typical, sweet habit of your cat.", "My cat ___ sleep on my keyboard all day if I let him.", "will :: A typical habit in the present.", "is :: is sleep is wrong.", "used :: used to = in the past only."),
        gap("Your flatmate uses your towel every day. It annoys you.", "She's forever ___ my towel!", "using :: be forever + -ing = an annoying habit.", "use :: be forever + -ing.", "used :: be forever + -ing."),
        gap("Your phone rings again and again.", "My phone keeps ___.", "ringing :: keep + -ing.", "to ring :: keep + -ing.", "ring :: keep + -ing."),
        gap("You usually worry too much.", "I tend ___ too much.", "to worry :: tend + to do.", "worrying :: tend + to do.", "worry :: The word to is missing."),
      ],
      build: [
        build("Describe your aunt's typical phone calls.", "She'll|talk|for|an hour|and|then|say|“Anyway…”", "will + verb = typical behaviour."),
        build("Remember your grandfather. One word is extra!", "Grandpa|would|always|save|the last|sweet|for me.", "would + verb = a typical past habit.", { extra: ["will"] }),
        build("State your usual rule about coffee.", "As|a rule,|I|don't|drink|coffee|after|lunch.", "As a rule, + present simple.", { also: ["I don't drink coffee after lunch as a rule"] }),
      ],
      fix: [
        fix("He's forever lose his phone.", ["He's forever losing his phone.", "He is forever losing his phone."], /\bforever lose\b/, "Look at the form after forever.", "be forever + -ing.", "verb_form"),
        fix("She keeps to interrupt me.", ["She keeps interrupting me."], /\bkeeps to\b/, "Change the form after keeps.", "keep + -ing.", "verb_form"),
        fix("I'm tend to forget names.", ["I tend to forget names."], /\bam tend\b/, "One word is extra.", "I tend to…, without am.", "verb_form"),
      ],
      talk: [
        talk("Describe someone you love through one typical habit.", "He'll… / She'll… for hours", "My mum will start cleaning at midnight, and then she'll make tea and tell me old stories.", 12, /\bwill\b|\btends? to\b|\balways\b/, "Use will for typical behaviour: She'll sit there for hours…", [
          rule(/\bI'm tend to\b/, "I tend to", "I tend to…, without am.", "verb_form"),
        ]),
        talk("What habit drives you mad? Let your irritation be heard.", "… is forever …ing / keeps …ing", "My colleague is forever eating fish at his desk, and he keeps asking me for a fork.", 12, /\b(forever|always|constantly) \w+ing\b|\bkeeps? \w+ing\b/, "Show irritation: He's forever …ing. She keeps …ing.", [rule(/\b(keeps?) to (?!himself|herself|myself|themselves|the\b|his\b|her\b|my\b|a\b)(\w+)/, "$1 {$2:ing}", "keep + -ing.", "verb_form")]),
        talk("What do you tend to do under stress? And what is your firm rule?", "I tend to… As a rule, I…", "I tend to eat chocolate when I'm stressed. As a rule, though, I don't work after dinner.", 12, /\btend to\b|\bas a rule\b/, "Use both: I tend to… As a rule, I…"),
      ],
    },
  ),
  lesson(
    "AD-01-03",
    "Today you'll learn to talk about words: where they come from, how they catch on and how they disappear.",
    [
      "The word “algebra” comes from Arabic. :: its origin is Arabic",
      "Kazakh has borrowed a lot of words from Russian. :: taken words from another language",
      "The word “selfie” was coined quite recently. :: coin a word = invent and first use it",
      "This word has really caught on among young people. :: catch on = become popular",
      "That expression has fallen out of use. :: people don't say it any more",
      "It means something slightly different in British English. :: slightly = a little",
    ],
    {
      understand: [
        q("Which language gave us the word “algebra”?", "Arabic :: “‘Algebra’ comes from Arabic.”", "Kazakh :: Kazakh borrows words too, but this one is Arabic.", "Greek :: Sam says Arabic."),
        q("What happened to the word “selfie”?", "It's new and became popular :: “It was coined quite recently and it's really caught on.”", "Nobody uses it now :: catch on = become popular.", "Grandma invented it :: Grandma uses very old words."),
        q("Why doesn't Aliya understand some of Grandma's words?", "People have stopped using them :: “Grandma uses words that have fallen out of use.”", "They're English :: They're old words.", "Grandma speaks too quietly :: The words are old."),
      ],
      choose: [
        gap("Somebody invented the word “robot” about a hundred years ago.", "The word was ___ in the 1920s.", "coined :: coin a word = invent it.", "founded :: You found a company or a city.", "discovered :: You discover something that already exists."),
        gap("Everybody says it now.", "The new slang has really caught ___.", "on :: catch on = become popular.", "up :: catch up = reach someone ahead.", "out :: catch out = show that someone is wrong."),
        gap("Only very old people still say it.", "The expression has fallen ___ use.", "out of :: fall out of use = not be used any more.", "off :: The phrase is fall out of use.", "from :: The phrase is fall out of use."),
        gap("English took the word “piano” from Italian.", "English ___ the word from Italian.", "borrowed :: borrow a word from a language.", "lent :: lend = give. Italian lent it.", "rented :: Words are free!"),
      ],
      build: [
        build("Explain where a word is from.", "The word|“yoghurt”|comes|from|Turkish.", "come from + language."),
        build("Say that a new word is popular. One word is extra!", "The term|has|caught|on|among|office|workers.", "has caught on: catch – caught – caught.", { extra: ["catched"] }),
        build("Compare two kinds of English.", "“Pants”|means|something|different|in|American|English.", "One word: means, with -s."),
      ],
      fix: [
        fix("The word “algebra” is come from Arabic.", ["The word “algebra” comes from Arabic."], /\bis come\b/, "It's a general fact. One verb is enough.", "come from: present simple.", "present_simple"),
        fix("This word has really catched on.", ["This word has really caught on."], /\bcatched\b/, "This verb is irregular.", "catch – caught – caught.", "verb_form"),
        fix("Kazakh has borrowed many words by Russian.", ["Kazakh has borrowed many words from Russian."], /\bby russian\b/, "Change the preposition.", "borrow from.", "prepositions"),
      ],
      talk: [
        talk("Which borrowed words do you use every day? Which language are they from?", "… comes from… / We've borrowed…", "We've borrowed a lot of words from English at work, like “deadline” and “meeting”.", 11, /\b(borrowed|comes?|came) (\w+ ){0,6}from\b/, "Use the pattern: The word … comes from…", [
          rule(/\bword (\S+ )?is come from\b/, "word $1comes from", "come from: present simple.", "present_simple"),
        ]),
        talk("Which new word or phrase has caught on recently? Do you like it?", "… has really caught on among…", "The word “cringe” has really caught on among teenagers here, and I secretly like it.", 11, /\bcaught on\b/, "Use the phrase: … has really caught on among…", [rule(/\bcatched on\b/, "caught on", "catch – caught – caught.", "verb_form")]),
        talk("Which word did your grandparents use that has fallen out of use? What did it mean?", "It meant…", "My grandfather had a special word for the first snow. It's fallen out of use, but I love it.", 13, /\bout of use\b|\bmeant\b|\bword\b/, "Explain it: It has fallen out of use. It meant…"),
      ],
    },
  ),
  lesson(
    "AD-01-04",
    "Today you'll learn to tell a family story with phrasal verbs: take after, bring up, pass down, die out.",
    [
      "I came across an old photo in Grandma's drawer. :: come across = find by chance",
      "If you don't know a word, look it up. :: find it in a dictionary; it goes in the middle",
      "I take after my grandfather. :: be like an older relative in looks or character",
      "This recipe has been passed down from generation to generation. :: given by parents to children",
      "I was brought up by my grandparents in Shymkent. :: bring up = raise a child",
      "That tradition seems to have died out. :: probably nobody does it now",
    ],
    {
      understand: [
        q("Who does Dana look like or resemble?", "Gulnar's father :: “That's my father. You take after him, you know.”", "Gulnar's grandfather :: The dombra was his.", "Nobody in the family :: “You take after him.”"),
        q("Who raised Gulnar?", "Her grandparents :: “I was brought up by my grandparents.”", "Her aunt :: She says her grandparents.", "Her elder brother :: She says her grandparents."),
        q("What does Gulnar say about asyk?", "In the cities people hardly play it now :: “It seems to have died out in the cities.”", "It's more popular than ever :: die out = disappear.", "It's a kind of dombra :: It's a game."),
      ],
      choose: [
        gap("You weren't looking for it, but you found it.", "I came ___ my old diary in the attic.", "across :: come across = find by chance.", "over :: come over = visit.", "up :: come up = be mentioned."),
        gap("You have your mother's smile and her temper.", "I really ___ my mother.", "take after :: = be like an older relative.", "look after :: = take care of.", "take over :: = take control of."),
        gap("You don't know the word “sibling”.", "Why don't you ___?", "look it up :: The pronoun goes in the middle.", "look up it :: The pronoun can't stand at the end.", "look after it :: = take care of it."),
        gap("Probably nobody speaks the language now.", "The language seems ___ out.", "to have died :: seems + to have + third form: it happened before now.", "to died :: to have died.", "having died :: seems + to…"),
      ],
      build: [
        build("Describe a family ring.", "The ring|has|been|passed|down|through|four|generations.", "has been passed down."),
        build("Say who raised your father. One word is extra!", "My father|was|brought|up|by|his|aunt.", "was brought up by + person.", { extra: ["grown"] }),
        build("Explain what to do with a strange word.", "Write|it|down|and|look|it|up|later.", "Write it down, look it up: it in the middle."),
      ],
      fix: [
        fix("I don't know this word, so I'll look up it.", ["I don't know this word, so I'll look it up."], /\blook up it\b/, "Where does the pronoun go?", "look it up.", "word_order"),
        fix("I was grown up by my grandparents.", ["I was brought up by my grandparents.", "I was raised by my grandparents."], /\bgrown up\b/, "Children grow up by themselves. What do grandparents do?", "be brought up by someone.", "vocabulary"),
        fix("The tradition seems to died out.", ["The tradition seems to have died out."], /\bto died\b/, "One word is missing.", "seems to have + third form.", "verb_form"),
      ],
      talk: [
        talk("Who do you take after, in looks or in character?", "I take after…", "I take after my grandmother: we're both stubborn, and we both laugh at our own jokes.", 11, /\btakes? after\b/, "Use the phrase: I take after…"),
        talk("What has been passed down in your family: a thing, a recipe, a saying?", "… has been passed down…", "A silver bracelet has been passed down from mother to daughter for over a hundred years.", 11, /\bpassed (down|on)\b/, "Use the passive: … has been passed down…", [rule(/\b(has|have) passed down (from|through)\b/, "$1 been passed down $2", "The passive: has been passed down.", "verb_form")]),
        talk("Where and by whom were you brought up? Which custom from that time seems to have died out?", "I was brought up… … seems to have died out.", "I was brought up in a small town by my parents and an aunt. Visiting neighbours without calling seems to have died out.", 16, /\bbrought up\b|\bdied out\b/, "Use both: I was brought up in… … seems to have died out.", [
          rule(/\bwas (?:grown|grew) up by\b/, "was brought up by", "be brought up by someone.", "vocabulary"),
          rule(/\bseems? to died\b/, "seems to have died", "seems to have + third form.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "AD-01-05",
    "Today you'll learn to disagree with respect: accept a point, doubt an idea and end a debate well.",
    [
      "That's a fair point, I suppose. But in my view, traditions need to change. :: accept first, then disagree",
      "I see where you're coming from, but I'm not convinced. :: I understand why you think so",
      "I'm not sure I'd go along with that. :: go along with = agree with (soft “no”)",
      "You've got a point there — kids do spend too long on screens. :: you're right about that",
      "With respect, I think you're missing the main point. :: formal; quite strong, so say it warmly",
      "Let's agree to disagree. :: we won't agree, and that's fine",
    ],
    {
      understand: [
        q("What does Erlan want schools to teach?", "Traditional games :: “Schools should teach asyk and togyz kumalak.”", "Coding :: That's Timur's idea.", "More maths :: He says togyz kumalak is maths."),
        q("What exactly does Timur disagree with?", "Making the games compulsory :: “I'm not sure I'd go along with making it compulsory.”", "The games themselves :: He accepts that Erlan has a point.", "Teaching maths :: Nobody is against maths."),
        q("How does the debate end?", "They keep their opinions, in peace :: “Let's agree to disagree.”", "Erlan changes his mind :: He thinks Timur is missing the point.", "They stop speaking :: It's a friendly end."),
      ],
      choose: [
        gap("You understand the other person's reasons.", "I see where you're ___ from, but I disagree.", "coming :: I see where you're coming from = I understand your reasons.", "going :: The phrase is where you're coming from.", "standing :: The phrase is where you're coming from."),
        gap("A soft, polite “no”.", "I'm not sure I'd go ___ with that.", "along :: go along with = agree with.", "away :: go away = leave!", "through :: go through with = finally do."),
        gap("Your partner is right about one thing.", "You've got a ___ there.", "point :: have got a point = be right about something.", "reason :: The phrase is you've got a point.", "right :: You're right, but you've got a point."),
        gap("Neither of you will change your mind.", "Let's agree ___.", "to disagree :: The fixed phrase: agree to disagree.", "disagreeing :: agree + to do.", "with disagree :: agree + to do."),
      ],
      build: [
        build("Accept a point about exams, then give your view.", "That's|a fair|point,|but|in|my|view|exams|help.", "First accept, then in my view."),
        build("Refuse an idea softly. One word is extra!", "I'm|not|sure|I'd|go|along|with|that|plan.", "go along with + idea.", { extra: ["to"] }),
        build("Say that you understand but doubt.", "I|see|where|you're|coming|from,|but|I'm|not|convinced.", "convinced = sure that it's true."),
      ],
      fix: [
        fix("I'm not agree with you.", ["I don't agree with you.", "I'm not sure I agree with you.", "I do not agree with you."], /\bam not agree\b/, "agree is a verb.", "I don't agree, without am.", "verb_form"),
        fix("On my view, exams are useful.", ["In my view, exams are useful."], /\bon my view\b/, "Change the preposition.", "in my view.", "prepositions"),
        fix("You are wrong. This is nonsense!", ["I see where you're coming from, but I'm not convinced.", "I'm not sure I'd go along with that.", "That's a fair point, but I'm not convinced."], /\bnonsense\b|\byou are wrong\b/, "Say it with respect: I see where you're…", "First show that you understand, then doubt.", "vocabulary", "Too rude for a colleague! Say it politely."),
      ],
      talk: [
        talk("“Homework should be banned.” Accept one point, then disagree (or the opposite).", "That's a fair point, I suppose. But in my view…", "That's a fair point, I suppose: children are tired. But in my view, a little homework teaches them to plan.", 14, /\bpoint\b|\bin my view\b|\bcoming from\b/, "First accept: That's a fair point, I suppose. But in my view…", [
          rule(/\bI'm not agree\b/, "I don't agree", "I don't agree, without am.", "verb_form"),
          rule(/\bon my (view|opinion)\b/i, "in my $1", "in my view / opinion.", "prepositions"),
        ]),
        talk("“Traditional games should be compulsory at school.” What do you say to Erlan?", "I see where you're coming from, but…", "I see where you're coming from, but I'm not sure I'd go along with making anything compulsory.", 13, /\bcoming from\b|\bgo along\b|\bpoint\b/, "Be respectful: I see where you're coming from, but…"),
        talk("Your debate is going round in circles. End it warmly.", "You've got a point there… Let's…", "You've got a point there, and I've enjoyed this, but let's agree to disagree. Who wants tea?", 12, /\bagree to disagree\b|\bpoint\b/, "End well: You've got a point there. Let's agree to disagree."),
      ],
    },
  ),
  lesson(
    "AD-01-06",
    "Today you'll write a short, vivid piece about a place you remember.",
    [
      "One of my earliest memories is sitting on Grandma's porch. :: porch = a covered place at the front door",
      "I can still picture the apricot tree in the yard. :: see it in my mind",
      "Whenever I smell fresh bread, I'm taken back to that kitchen. :: every time; it returns me to the past",
      "Little did I realise how much that place meant to me. :: I didn't understand it at all then",
      "It's only now that I appreciate how much Grandma did for us. :: appreciate = understand the value",
      "Those days are long gone, but the memories stay with me. :: long gone = finished a long time ago",
    ],
    {
      understand: [
        q("Which place does Madina describe?", "Her grandmother's house in Taraz :: “Sitting on Grandma's porch in Taraz.”", "A park in Almaty :: It's Taraz.", "Sam's garden :: It's her grandma's house."),
        q("What takes Madina back to that yard?", "The smell of apricots :: “Whenever I smell apricots, I'm taken back to that yard.”", "An old photo :: She talks about a smell.", "Sam's book :: She talks about a smell."),
        q("Did she understand as a child how special the place was?", "No, only later :: “Little did I realise how much that place meant to me.”", "Yes, from the first day :: Little did I realise = I didn't know.", "It isn't special to her :: It meant a lot."),
      ],
      choose: [
        gap("You see it in your mind.", "I can still ___ her blue door.", "picture :: picture = see in your mind.", "paint :: You need a brush for that.", "look :: look at a real thing."),
        gap("Dramatic: you didn't know then.", "Little ___ how lucky we were.", "did I realise :: Little first → question word order.", "I realised :: The verb comes first after Little.", "I did realise :: The order is did I realise."),
        gap("Every time you hear it…", "Whenever I hear rain, I'm ___ back to that tent.", "taken :: be taken back = return in your mind.", "taking :: We need the passive.", "took :: We need the third form."),
        gap("You understood it late.", "It's only now ___ I appreciate her patience.", "that :: It's only now that…", "when :: The pattern is It's only now that…", "than :: The pattern is It's only now that…"),
      ],
      build: [
        build("Open your story.", "One|of|my|earliest|memories|is|hiding|under|the table.", "One of my earliest memories is + -ing."),
        build("Show that you understand it now. One word is extra!", "It's|only|now|that|I|appreciate|their|sacrifices.", "It's only now that…", { extra: ["when"] }),
        build("End on a quiet note.", "Those|days|are|long|gone,|but|the stories|remain.", "long gone = finished long ago."),
      ],
      fix: [
        fix("One of my earliest memory is a train.", ["One of my earliest memories is a train."], /\bearliest memory\b/, "One of many…", "one of + plural.", "vocabulary"),
        fix("Little I realised how happy we were.", ["Little did I realise how happy we were."], /\blittle i\b/, "Little is at the start. Use did.", "Little did I realise…", "word_order"),
        fix("Whenever I will smell apricots, I think of her.", ["Whenever I smell apricots, I think of her."], /\bwhenever i will\b/, "One word is extra.", "whenever + present.", "tenses"),
      ],
      talk: [
        talk("Think of a place from your childhood. Write the first two sentences.", "One of my earliest memories is… I can still picture…", "One of my earliest memories is falling asleep on a night train. I can still picture the yellow lamp above me.", 16, /\bmemor(y|ies)\b|\bpicture\b/, "Open like this: One of my earliest memories is… I can still picture…", [rule(/\bone of my (earliest|first|happiest|best) memory\b/i, "one of my $1 memories", "one of + plural.", "vocabulary")]),
        talk("What takes you back there now?", "Whenever I…, I'm taken back to…", "Whenever I hear a train at night, I'm taken back to that narrow bed and my mother's quiet voice.", 14, /\bwhenever\b|\btaken back\b/, "Use the pattern: Whenever I…, I'm taken back to…"),
        talk("End your piece: what do you understand only now?", "Little did I realise… It's only now that…", "Little did I realise how tired my mother was. Those days are long gone, but her voice stays with me.", 15, /\blittle did\b|\bonly now\b|\blong gone\b/, "Use one: Little did I realise… / It's only now that I…", [rule(/\bLittle I (?:realised|knew|understood)\b/i, "Little did I realise", "Little first → did I + base form.", "word_order")]),
      ],
    },
  ),
];
