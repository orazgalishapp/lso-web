import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** Advanced, topic 2 «Stories on Screen» and Review 1. */
export const AD_02 = [
  lesson(
    "AD-02-01",
    "Today you'll learn to praise and criticise films and books precisely.",
    [
      "It's a real page-turner — I read it in two days. :: a book you can't stop reading",
      "The film is really thought-provoking. :: it makes you think",
      "The plot is a bit far-fetched. :: hard to believe",
      "It has a heart-warming ending. :: it gives you a warm, happy feeling",
      "The acting was a bit over-the-top. :: too strong, not natural",
      "It's a must-see for anyone who loves history. :: everyone like that should see it",
    ],
    {
      understand: [
        q("What does Zarina think of the film?", "Everyone should see it :: “It's a must-see!”", "It's a waste of time :: She recommends it.", "The book was worse :: “The book was a real page-turner!”"),
        q("What criticism has Tom heard?", "The story is hard to believe :: “I heard the plot is a bit far-fetched.”", "The ending is sad :: Zarina says it's heart-warming.", "It's too short :: Nobody says that."),
        q("Will Tom watch it?", "Yes, he'll try :: “Fine, I'll give it a go.” = I'll try it.", "No, never :: give it a go = try.", "He has already seen it :: He asks what it's about."),
      ],
      choose: [
        gap("You read until 4 a.m. because you couldn't stop.", "This book is a real ___.", "page-turner :: = you can't stop reading.", "bookworm :: = a person who reads a lot.", "bestseller :: = many people buy it. It may still be boring!"),
        gap("You kept thinking about it for days.", "It's a ___ film.", "thought-provoking :: = it makes you think.", "thoughtful :: = kind, or serious; usually about people.", "far-fetched :: = hard to believe."),
        gap("The actor cries, screams and waves his arms in every scene.", "His acting is ___.", "over-the-top :: = too much, not natural.", "heart-warming :: = giving a warm feeling.", "down-to-earth :: = practical and natural, the opposite!"),
        gap("The lost dog finds its family.", "The ending is ___.", "heart-warming :: = it makes you feel warm and happy.", "heartbreaking :: = very sad.", "heartless :: = cruel."),
      ],
      build: [
        build("Recommend a film to music lovers.", "It's|a must-see|for|anyone|who|loves|jazz.", "for anyone who + verb with -s."),
        build("Criticise the story gently. One word is extra!", "The plot|is|a bit|far-fetched|in|places.", "a bit softens your criticism.", { extra: ["of"] }),
        build("Praise a detective story.", "I|couldn't|put|it|down|until|the very|last page.", "put it down: it goes in the middle."),
      ],
      fix: [
        fix("The film has an unreal plot.", ["The film has a far-fetched plot.", "The film has an unrealistic plot.", "The plot is far-fetched.", "The plot is a bit far-fetched."], /\bunreal\b/, "Which adjective means “hard to believe”?", "far-fetched or unrealistic.", "vocabulary", "Choose a more precise adjective."),
        fix("It's a must-see for anyone who love cooking.", ["It's a must-see for anyone who loves cooking."], /\bwho love\b/, "anyone is singular.", "anyone who loves.", "third_person_s"),
        fix("The book was so good that I couldn't put down it.", ["The book was so good that I couldn't put it down."], /\bdown it\b/, "Where does the pronoun go?", "put it down.", "word_order"),
      ],
      talk: [
        talk("Which book or film couldn't you stop reading or watching? Describe it with precise adjectives.", "It's a real page-turner… / thought-provoking…", "“The Queen's Gambit” is thought-provoking and beautifully filmed. I watched it all in one weekend.", 11, /\bpage turner\b|\bprovoking\b|\bwarming\b|\bmust see\b|\bfetched\b|\b(moving|gripping|brilliant|beautiful|beautifully)\b/, "Choose a precise word: page-turner, thought-provoking, heart-warming…", [
          rule(/\banyone who (love|like|enjoy|want|need)\b/, "anyone who {$1:s}", "anyone is singular.", "third_person_s"),
        ]),
        talk("Which popular film or series do you find overrated? Be fair.", "The plot is a bit… The acting…", "I know everyone loves it, but the plot is a bit far-fetched, and the acting is over-the-top in places.", 14, /\bplot\b|\bacting\b|\bending\b|\bstory\b/, "Criticise with care: The plot is a bit far-fetched…"),
        talk("Recommend something to a particular kind of person.", "It's a must-see / must-read for anyone who…", "“Nomad” is a must-see for anyone who loves horses, big landscapes and family drama.", 10, /\bmust (see|read|watch)\b|\brecommend\b/, "Use the phrase: It's a must-see for anyone who…"),
      ],
    },
  ),
  lesson(
    "AD-02-02",
    "Today you'll learn to talk about plans and expectations from the past: was going to, was about to, was supposed to.",
    [
      "I was going to call you, but my phone died. :: I had a plan, but it didn't happen",
      "I was about to leave when the phone rang. :: in the very next moment",
      "I knew I would never forget that day. :: a prediction made in the past",
      "We were supposed to meet at eight, but the film started late. :: it was arranged, but it went wrong",
      "By the time I got to the cinema, the film had already started. :: first the film, then me",
      "Little did she know that she would end up in the film. :: end up = finally be somewhere, unplanned",
    ],
    {
      understand: [
        q("Why didn't Ellie call?", "Her phone was dead :: “I was going to call you, but my phone died.”", "She forgot :: She had the plan.", "She didn't want to :: was going to = she planned it."),
        q("What stopped Ellie from leaving the school?", "The director came in :: “I was about to leave the school when the director walked in.”", "The rain :: Nobody mentions it.", "A lesson :: The director came in."),
        q("What unexpected thing happened to her?", "She was asked to be in a film :: “Little did I know that I would end up on screen.”", "She lost her job :: The director had an invitation.", "She met a famous actor :: She'll be on screen herself."),
      ],
      choose: [
        gap("Your hand was already on the door handle.", "I was ___ to go out when you called.", "about :: be about to = in the next moment.", "going for :: was going to, without for.", "supposing :: was supposed to."),
        gap("The arrangement was 9 o'clock. They came at 11.", "They ___ to be here at nine.", "were supposed :: = it was arranged.", "supposed :: The verb be is missing.", "were supposing :: be supposed to."),
        gap("In 2010 you already felt it.", "I knew I ___ live abroad one day.", "would :: The future seen from the past.", "will :: After knew: would.", "am going to :: After knew: would or was going to."),
        gap("The shop closed at 6. You came at 6:05.", "By the time I got there, it ___.", "had closed :: First it closed, then you came.", "has closed :: The story is in the past.", "would close :: It had already happened."),
      ],
      build: [
        build("Apologise for the cake you didn't bake.", "I|was|going to|bake|a cake,|but|I|overslept.", "was going to = the plan that failed."),
        build("Explain the bad timing. One word is extra!", "We|were|about|to|order|when|the kitchen|closed.", "be about to + verb.", { extra: ["ordering"], also: ["When the kitchen closed we were about to order"] }),
        build("Build suspense in a story.", "Little|did|he|know|that|she|would|become|his boss.", "Little did he know that… would…"),
      ],
      fix: [
        fix("I was going call you, but I forgot.", ["I was going to call you, but I forgot."], /\bgoing call\b/, "One small word is missing.", "was going to + verb.", "verb_form"),
        fix("We supposed to meet at eight.", ["We were supposed to meet at eight."], /\bwe supposed\b/, "A small verb is missing.", "be supposed to.", "to_be"),
        fix("By the time I arrived, the film already started.", ["By the time I arrived, the film had already started."], /\bfilm already started\b/, "What happened first? Show it.", "By the time + past, had + third form.", "tenses"),
      ],
      talk: [
        talk("What were you going to do last weekend, but didn't? Why?", "I was going to…, but…", "I was going to paint the kitchen, but my friends turned up with pizza and a new board game.", 13, /\b(was|were) (going|about|supposed|planning) to\b/, "Use the pattern: I was going to…, but…", [
          rule(/\bwas going (call|visit|go|do|make|cook|clean|read|paint|study|buy|meet)\b/, "was going to $1", "was going to + verb.", "verb_form"),
        ]),
        talk("Tell me about bad timing: what were you about to do when something happened?", "I was about to… when…", "I was about to pay when I realised that my wallet was at home on the kitchen table.", 13, /\babout to\b/, "Use the pattern: I was about to… when…"),
        talk("Which day turned out quite differently from the plan?", "We were supposed to… By the time… Little did I know…", "We were supposed to fly at noon. By the time we got to the airport, they had cancelled everything!", 14, /\bsupposed to\b|\bby the time\b|\blittle did\b/, "Use one: We were supposed to… / Little did I know that…", [rule(/(?<!\b(?:are|were|was|aren't|weren't) )\b(we|they) supposed to\b/i, "$1 were supposed to", "be supposed to.", "to_be")]),
      ],
    },
  ),
  lesson(
    "AD-02-03",
    "Today you'll learn to set a scene and layer past events, like a good storyteller.",
    [
      "We'd been walking for hours when we saw the lights. :: a long activity before the moment",
      "She was standing by the window, watching the rain. :: the scene: two actions at once",
      "He had already left by the time we got there. :: first he left, then we came",
      "I used to hang out with my cousins every summer. :: hang out = spend free time (informal)",
      "They skipped school to watch the match. :: skip = not go, on purpose (informal)",
      "He got kicked out of the band for always being late. :: they made him leave (informal)",
    ],
    {
      understand: [
        q("Why weren't they at school?", "They wanted to see a match :: “We skipped school to watch the match.”", "It was a holiday :: skip = not go when you should.", "They were ill :: They skipped it on purpose."),
        q("How long had they been walking?", "Several hours :: “We'd been walking for hours when we saw my mum's car.”", "A few minutes :: for hours = a long time.", "They were driving :: The mum had the car."),
        q("Did Erik get away with it?", "No, his mum had called the school :: “By the time we got home, she had already called the school.”", "Yes, nobody noticed :: She was watching them!", "Yes, his mum helped him :: She called the school."),
      ],
      choose: [
        gap("The long background of one moment.", "We ___ for two hours when the bus came.", "had been waiting :: A long activity up to a past moment.", "have been waiting :: The story is in the past.", "were waited :: This form is wrong."),
        gap("Add a second action to the scene.", "He sat on the steps, ___ his guitar.", "playing :: A second action at the same time: -ing.", "played :: Then we need and: sat and played.", "was playing :: After the comma, only -ing."),
        gap("They made her leave the club.", "She got ___ of the club.", "kicked out :: = was told to leave (informal).", "dropped off :: = was taken somewhere by car.", "carried out :: = was done: a plan was carried out."),
        gap("You didn't go to the lecture. You went to the cinema.", "I ___ the lecture.", "skipped :: = didn't go, on purpose.", "lost :: You lose a key.", "passed :: You pass an exam."),
      ],
      build: [
        build("Set the scene at a station.", "She|was|sitting|on her suitcase,|reading|an old|letter.", "was + -ing, then a second -ing."),
        build("Show the long background. One word is extra!", "They'd|been|arguing|for days|before|he|apologised.", "had been + -ing.", { extra: ["argued"] }),
        build("The party was over when you came.", "Everyone|had|gone|home|by the time|I|arrived.", "had + third form + by the time.", { also: ["By the time I arrived everyone had gone home"] }),
      ],
      fix: [
        fix("We were walking for hours when we finally saw the lights.", ["We had been walking for hours when we finally saw the lights.", "We'd been walking for hours when we finally saw the lights."], /\bwere walking for\b/, "How long before that moment? Go one step back.", "had been + -ing + for.", "tenses"),
        fix("She was standing by the window and watch the rain.", ["She was standing by the window, watching the rain.", "She was standing by the window and watching the rain."], /\band watch\b/, "Both actions need the same form.", "was standing…, watching…", "verb_form"),
        fix("He got kick out of the team.", ["He got kicked out of the team."], /\bgot kick\b/, "Use the third form.", "get + third form.", "verb_form"),
      ],
      talk: [
        talk("Set the scene for a true story from your youth. Where were you, and what were you doing?", "I was …ing, …ing…", "I was sitting on the roof with my cousin, eating cherries and watching the storm come closer.", 13, /\b(was|were) (\w+ )?\w+ing\b/, "Paint the scene: I was sitting…, watching…"),
        talk("What had been going on before the main event?", "We'd been …ing for… when…", "We'd been arguing about music for an hour when the lights went out in the whole street.", 13, /\bhad (\w+ )?been \w+ing\b/, "Give the background: We'd been …ing for … when…", [
          rule(/\b(had|'d) been (walk|wait|drive|play|talk|sit|work|argue|swim|look)\b/, "$1 been {$2:ing}", "had been + -ing.", "verb_form"),
        ]),
        talk("Did you ever break a rule as a teenager? Did you get away with it?", "We skipped… / I got away with it, because…", "We skipped the last lesson to go to the lake. I got away with it, but my friend didn't.", 13, /\bskipped\b|\baway with\b|\bkicked out\b/, "Use one: We skipped… / I got away with it."),
      ],
    },
  ),
  lesson(
    "AD-02-04",
    "Today you'll learn to compare people with like and unlike, speak from a role with as, and talk about what you watch.",
    [
      "Unlike my parents, I never watch live TV. :: different from my parents",
      "Like most people my age, I watch series on my phone. :: similar to them",
      "As a teacher, I think kids watch too much. :: in the role of a teacher (she is one)",
      "I binge-watched the whole series in a weekend. :: watched many episodes without stopping",
      "There's nothing worth watching on TV these days. :: nothing good enough",
      "Cooking shows are my guilty pleasure. :: I enjoy them, though I'm a little ashamed",
    ],
    {
      understand: [
        q("How do Saule and Dana watch differently?", "Saule watches TV news, Dana uses her phone :: “I still watch the news at nine.” “I watch everything on my phone.”", "Saule never watches anything :: She watches the news.", "They both watch live TV :: Dana watches on her phone."),
        q("Why does Saule say “As a teacher”?", "She is one, and speaks from that role :: as = in the role of.", "She's similar to a teacher :: That would be like a teacher.", "She wants to become one :: She has been one for years."),
        q("What did Dana do all weekend?", "Watched a whole series :: “I binge-watched ‘The Long Road’ in a weekend.”", "Cooked with Grandma :: Grandma has a show.", "Walked a long road :: It's the name of a series."),
      ],
      choose: [
        gap("You are a nurse. Speak from your experience.", "___ a nurse, I see this every day.", "As :: Your real role: as.", "Like :: like = similar to, but you are one.", "Unlike :: = different from."),
        gap("He isn't your father, but he behaves in a similar way.", "He talks to me ___ my father.", "like :: = similar to.", "as :: as my father = he really is my father.", "alike :: Two people are alike."),
        gap("Eight episodes in one night!", "I ___ the whole season.", "binge-watched :: = watched without stopping.", "overlooked :: = didn't notice.", "looked through :: = read or checked quickly."),
        gap("Is it good enough?", "Is there anything worth ___ tonight?", "watching :: worth + -ing.", "to watch :: worth + -ing.", "watched :: worth + -ing."),
      ],
      build: [
        build("You love mornings. Your brother doesn't.", "Unlike|my|brother,|I|love|getting|up|early.", "Unlike + person, I…"),
        build("Speak as a mother of three. One word is extra!", "As|a mother|of three,|I|need|a|quiet|evening.", "as = in the role of.", { extra: ["like"] }),
        build("Admit your secret love of silly shows.", "Reality|shows|are|my|guilty|pleasure.", "guilty pleasure."),
      ],
      fix: [
        fix("As most people, I check my phone in bed.", ["Like most people, I check my phone in bed."], /^as most\b/, "You're similar to them. Which word?", "like = similar to; as = in the role of.", "prepositions"),
        fix("Like a doctor with ten years of experience, I recommend sleep. (You are a doctor.)", ["As a doctor with ten years of experience, I recommend sleep."], /^like a doctor\b/, "It's your real job.", "as = in the role of.", "prepositions"),
        fix("There's nothing worth to watch.", ["There's nothing worth watching.", "There is nothing worth watching."], /\bworth to\b/, "Change the form after worth.", "worth + -ing.", "verb_form"),
      ],
      talk: [
        talk("How are your viewing habits different from your parents'?", "Unlike my parents, I…", "Unlike my parents, who watch the news every evening, I only watch short videos on the bus.", 13, /\bunlike\b|\blike most\b/, "Start with: Unlike my parents, I…", [
          rule(/^As most people( my age| here| today)?,/i, "Like most people$1,", "like = similar to.", "prepositions"),
          rule(/\bworth to (watch|see|read)\b/, "worth {$1:ing}", "worth + -ing.", "verb_form"),
        ]),
        talk("Give advice from one of your real roles: a parent, a driver, a student, an engineer…", "As a…, I…", "As a driver, I think pedestrians should wear something bright on dark winter mornings.", 11, /\bas an? \w+/, "Speak from your role: As a…, I…"),
        talk("What is your guilty pleasure? Have you ever binge-watched something?", "… is my guilty pleasure.", "Korean dramas are my guilty pleasure. I once binge-watched sixteen episodes and was late for work.", 12, /\bguilty\b|\bbinge\b/, "Admit it: … is my guilty pleasure."),
      ],
    },
  ),
  lesson(
    "AD-02-05",
    "Today you'll learn to speculate about photos in detail: evidence, degrees of certainty and mood.",
    [
      "It looks as if they're filming a scene. :: look as if + a full sentence",
      "They could well be rehearsing. :: it's quite likely; rehearse = practise before a show",
      "I'd imagine it's quite stressful. :: I think so, but I don't know",
      "Judging by their faces, they're enjoying it. :: my evidence is their faces",
      "It's hard to tell, but it might be a festival. :: tell = know, see clearly",
      "The first photo conveys excitement, while the second feels calmer. :: convey = communicate a feeling",
    ],
    {
      understand: [
        q("How does Tom know the people are happy?", "From their faces :: “Judging by their faces, they're enjoying it.”", "Ellie told him :: He uses evidence from the photo.", "He was there :: He's guessing from a photo."),
        q("What is Tom's guess about the break?", "It's quite likely :: “They could well be on a break.”", "It's certain :: could well = likely, not certain.", "It's impossible :: could well = likely."),
        q("How do the two photos differ in mood?", "One is exciting, one is calm :: “The first photo conveys excitement, while the second feels calmer.”", "Both are sad :: Nobody says that.", "One is old, one is new :: Tom compares the mood."),
      ],
      choose: [
        gap("You have evidence: heavy coats.", "___ by their coats, it's winter.", "Judging :: judging by + evidence.", "Judged :: The phrase is judging by.", "Thinking :: The phrase is judging by."),
        gap("A full sentence follows.", "It looks ___ they've just arrived.", "as if :: look as if + sentence.", "as :: The word if is missing.", "alike :: Two things look alike."),
        gap("It's quite likely.", "She could ___ be the director.", "well :: could well = quite likely.", "good :: The adverb is well.", "quite :: The phrase is could well."),
        gap("The picture communicates a feeling.", "The dark colours ___ loneliness.", "convey :: = communicate a feeling.", "carry on :: = continue.", "transport :: = move goods or people."),
      ],
      build: [
        build("Guess from the empty chairs.", "Judging|by|the empty|chairs,|the show|hasn't|started.", "Judging by + evidence, …"),
        build("Make a likely guess. One word is extra!", "They|could|well|be|waiting|for|a taxi.", "could well be + -ing.", { extra: ["to"] }),
        build("Admit that you aren't sure.", "It's|hard|to|tell,|but|he|might|be|asleep.", "It's hard to tell, but…"),
      ],
      fix: [
        fix("It looks like if they're waiting.", ["It looks as if they're waiting.", "It looks like they're waiting.", "It looks as though they're waiting."], /\blike if\b/, "Two phrases are mixed.", "look as if / look like + sentence.", "word_order"),
        fix("Judging on their clothes, it's hot.", ["Judging by their clothes, it's hot.", "Judging from their clothes, it's hot."], /\bjudging on\b/, "Change the preposition.", "judging by / from.", "prepositions"),
        fix("They could well to be on holiday.", ["They could well be on holiday."], /\bwell to be\b/, "One word is extra.", "could well + be.", "verb_form"),
      ],
      talk: [
        talk("Look at a photo near you (on a wall, in a book, online). What's going on?", "It looks as if… Judging by…", "It looks as if they're celebrating something. Judging by the flowers, it could be a wedding.", 13, /\bas if\b|\bas though\b|\bjudging\b|\blooks like\b/, "Give a guess and evidence: It looks as if… Judging by…", [
          rule(/\blooks like if\b/, "looks as if", "look as if + sentence.", "word_order"),
          rule(/\bjudging on\b/i, "judging by", "judging by / from.", "prepositions"),
        ]),
        talk("What are the people probably thinking or feeling? How sure are you?", "They could well be… I'd imagine…", "The woman could well be the bride's mother. I'd imagine she's proud, but also exhausted.", 12, /\bcould well\b|\bimagine\b|\bmight\b|\bhard to tell\b/, "Show how sure you are: could well be / I'd imagine / it's hard to tell."),
        talk("What mood does the photo convey? Compare it with another one.", "The first conveys…, while the second…", "The first photo conveys pure joy, while the second feels lonely because of the grey light.", 12, /\bconveys?\b|\bfeels?\b|\bwhile\b/, "Compare the mood: The first conveys…, while the second…"),
      ],
    },
  ),
  lesson(
    "AD-02-06",
    "Today you'll write a balanced review that people will want to read.",
    [
      "“The Long Road” is a moving drama set in 1990s Almaty. :: moving = it touches your feelings; set in = the place and time",
      "The story centres on a young musician who leaves home. :: the main topic is",
      "What makes it stand out is the acting. :: stand out = be better than others",
      "If I had one criticism, it would be that it's a bit too long. :: a polite way to criticise",
      "It's well worth watching. :: definitely good enough",
      "I'd recommend it to anyone who enjoys slow, thoughtful stories. :: recommend something to someone",
    ],
    {
      understand: [
        q("What is the film about?", "A young musician who leaves home :: “The story centres on a young musician who leaves home.”", "A road builder :: The road is only in the title.", "A teacher :: That's Ellie's short film."),
        q("What does Zarina like most?", "The music :: “What makes it stand out is the music.”", "The length :: That's what she criticises.", "The costumes :: She doesn't mention them."),
        q("What is her final opinion?", "It's good, though a bit long :: “…a bit too long. But it's well worth watching.”", "It's too long to watch :: She recommends it.", "She can't decide :: She's clear about it."),
      ],
      choose: [
        gap("Give the place and time.", "It's a comedy ___ in 1960s Paris.", "set :: set in = the place and time of the story.", "put :: The word is set.", "sat :: The word is set."),
        gap("Name the best feature.", "What makes it ___ out is the humour.", "stand :: stand out = be better or more noticeable.", "stands :: make + thing + base form.", "standing :: make + thing + base form."),
        gap("Name the main topic.", "The story centres ___ two sisters.", "on :: centre on someone or something.", "at :: The preposition is on.", "about :: about is for The story is about…"),
        gap("Criticise politely.", "If I had one criticism, it ___ be the ending.", "would :: If I had…, it would…", "will :: If I had… needs would.", "had :: If I had…, it would be…"),
      ],
      build: [
        build("Open a review of a novel.", "It's|a gripping|novel|set|in|a small|fishing village.", "adjective + noun + set in…"),
        build("Say who should read it. One word is extra!", "I'd|recommend|it|to|anyone|who|loves|the sea.", "recommend something to someone.", { extra: ["for"] }),
        build("Name what makes the film special.", "What|makes|it|stand|out|is|the camera|work.", "What makes it stand out is…"),
      ],
      fix: [
        fix("I'd recommend you this film.", ["I'd recommend this film to you.", "I'd recommend this film.", "I would recommend this film to you.", "I would recommend this film."], /\brecommend you this\b/, "First the thing, then the person.", "recommend something to someone.", "word_order"),
        fix("What makes it to stand out is the music.", ["What makes it stand out is the music."], /\bit to stand\b/, "One word is extra.", "make + object + base form.", "verb_form"),
        fix("The story is about about a family who loses everything.", ["The story is about a family who loses everything.", "The story centres on a family who loses everything.", "The story is about a family that loses everything."], /\babout about\b/, "Say it once, or use centres on.", "The story centres on…", "vocabulary"),
      ],
      talk: [
        talk("Review a film, series or book. Open it: what is it, where and when is it set, who is it about?", "… is a … set in… The story centres on…", "“Amélie” is a charming comedy set in Paris. The story centres on a shy waitress who helps strangers.", 14, /\bset in\b|\bcentres? on\b|\bcenters? on\b/, "Open like a critic: … is a … set in… The story centres on…"),
        talk("What makes it stand out? Add one fair criticism.", "What makes it stand out is… If I had one criticism, …", "What makes it stand out is the music. If I had one criticism, it would be the slow beginning.", 14, /\bstand out\b|\bcriticism\b/, "Use both: What makes it stand out is… If I had one criticism, it would be…", [rule(/\bmakes it to stand\b/, "makes it stand", "make + object + base form.", "verb_form")]),
        talk("Give your verdict. Who would enjoy it?", "It's well worth… I'd recommend it to anyone who…", "It's well worth watching. I'd recommend it to anyone who needs a little kindness after a hard week.", 14, /\bworth\b|\brecommend\b/, "Finish with: It's well worth …ing. I'd recommend it to anyone who…", [
          rule(/\brecommend you (this|the) (film|book|series|show|movie|story|novel)\b/, "recommend $1 $2 to you", "recommend something to someone.", "word_order"),
          rule(/\bworth to (watch|see|read)\b/, "worth {$1:ing}", "worth + -ing.", "verb_form"),
        ]),
      ],
    },
  ),
  lesson(
    "AD-R1-01",
    "Today you'll review topics 1–2 at a film club: memories, habits, failed plans and polite opinions.",
    [
      "This film brings back memories of watching TV with my grandma. :: bring back memories of + -ing",
      "My dad will watch the same film again and again. :: a typical habit",
      "That's a fair point, I suppose. But in my view, we should watch something lighter. :: accept, then disagree",
      "I was going to bring snacks, but I ran out of time. :: a plan that failed",
      "Unlike Timur, I love slow films. :: different from Timur",
      "It's a real page-turner — you can't put it down. :: can't stop reading",
    ],
    {
      understand: [
        q("Why is there no popcorn?", "Tom had no time to get it :: “I was going to bring popcorn, but I ran out of time.”", "Zarina doesn't like it :: “No problem,” she says.", "Tom ate it :: He never brought it."),
        q("“My wife will watch the same film again and again!” What does Timur mean?", "It's her typical habit :: will = typical behaviour here.", "She plans to do it tomorrow :: It isn't a plan.", "She refuses to :: He means the opposite."),
        q("What does Ellie want next week?", "A lighter film :: “In my view, we should watch something lighter.”", "A three-hour drama :: That's Zarina's plan. Ellie would fall asleep!", "No film club :: She only wants another film."),
      ],
      choose: [
        gap("Your plan failed.", "I ___ to cook, but the gas was off.", "was going :: A plan in the past.", "would go :: The pattern is was going to.", "am going :: The plan was in the past."),
        gap("Typical! He does it every evening.", "He ___ fall asleep in front of the TV every evening.", "will :: Typical behaviour.", "is :: is fall is wrong.", "has :: has fall is wrong."),
        gap("She loves horror films. You don't.", "___ my sister, I hate horror films.", "Unlike :: = different from.", "Like :: = similar to. But you're different!", "As :: = in the role of."),
        gap("The smell of paint reminds you of school.", "It brings back memories ___ school.", "of :: memories of something.", "about :: The preposition is of.", "from :: bring back memories of."),
      ],
      build: [
        build("Accept Ellie's idea, but doubt it.", "I|see|where|you're|coming|from,|but|I|love|dramas.", "I see where you're coming from = I understand."),
        build("Your guest came when dinner was over. One word is extra!", "By the time|she|arrived,|we|had|eaten|everything.", "had + third form.", { extra: ["have"], also: ["We had eaten everything by the time she arrived"] }),
        build("Praise a book.", "It|was|so|good|that|I|couldn't|put|it|down.", "put it down."),
      ],
      fix: [
        fix("I was going bring a cake.", ["I was going to bring a cake."], /\bgoing bring\b/, "One small word is missing.", "was going to + verb.", "verb_form"),
        fix("As my brother, I'm crazy about sci-fi. We're so similar!", ["Like my brother, I'm crazy about sci-fi. We're so similar!"], /^as my\b/, "You're similar to him.", "like = similar to.", "prepositions"),
        fix("He's forever fall asleep in films.", ["He's forever falling asleep in films.", "He is forever falling asleep in films."], /\bforever fall\b/, "Look at the form after forever.", "be forever + -ing.", "verb_form"),
      ],
      talk: [
        talk("You're late for the film club, and you forgot the snacks. Explain yourself.", "I was going to…, but… I was about to… when…", "I was going to bring samsa, but the bakery was closed. Then I was about to leave when my boss called.", 15, /\b(was|were) (going|about|supposed) to\b/, "Use both: I was going to…, but… I was about to… when…"),
        talk("Which film brings back memories for you?", "… brings back memories of…", "“Home Alone” brings back memories of lying under a blanket with my brother every New Year.", 12, /\bbrings? back\b/, "Use the phrase: … brings back memories of…"),
        talk("The club wants to watch a four-hour silent film. Disagree politely and suggest something else.", "That's a fair point… But in my view… Unlike…", "I see where you're coming from, but in my view it's too long. Unlike you, I'd be asleep in ten minutes!", 15, /\bin my view\b|\bcoming from\b|\bfair point\b|\bunlike\b/, "Be polite: That's a fair point, I suppose. But in my view…"),
      ],
    },
  ),
];
