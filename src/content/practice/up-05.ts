import { build, fix, gap, lesson, q, noWill, rule, talk } from "./make";

/** Upper-Intermediate, topic 5 «Close People» and Review 2. */
export const UP_05 = [
  lesson(
    "UP-05-01",
    "Today you'll learn verbs for relationships and the little words that go with them: admire for, nag about, talk into.",
    [
      "I really admire my aunt for her patience. :: admire someone for something",
      "He nags me about tidying up. :: nag = ask again and again in an annoying way",
      "She talked me into joining the choir. :: persuaded me; talk into + -ing",
      "We argue about silly things, but we always make up. :: make up = become friends again",
      "I trust him completely. :: I believe he's honest",
      "My brother teases me about my accent. :: tease = laugh at someone in a friendly way",
    ],
    {
      understand: [
        q("What does Zarina admire about Saule?", "Her patience :: “I really admire her for her patience.”", "Her plov :: The plov is Zarina's.", "Her phone :: Saule nags Timur about his phone."),
        q("Why do Timur and Zarina have a dog?", "Timur persuaded Zarina :: “He talked me into buying a dog.”", "It was a wedding present :: They bought it.", "Saule gave it to them :: Timur talked Zarina into it."),
        q("What happens after their arguments?", "They become friends again :: “But we always make up.”", "They don't talk for weeks :: They always make up.", "Dana helps them :: Dana only asks about it."),
      ],
      choose: [
        gap("Your wife reminds you about the broken tap ten times a day.", "She ___ me about the tap.", "nags :: = repeats a request in an annoying way.", "teases :: = laughs in a friendly way.", "trusts :: = believes someone is honest."),
        gap("You didn't want to run, but your friend persuaded you.", "He talked me ___ running a marathon.", "into :: talk into + -ing = persuade to do.", "out of :: = persuade NOT to do.", "about :: talk about is just the topic."),
        gap("You had a fight on Monday. On Tuesday you hugged.", "We ___ the next day.", "made up :: = became friends again.", "made out :: This is an American word for kissing!", "took up :: = started a hobby."),
        gap("You think your grandad is a hero.", "I admire him ___ his courage.", "for :: admire someone for something.", "of :: The preposition is for.", "with :: The preposition is for."),
      ],
      build: [
        build("Complain about your dad with a smile.", "My dad|nags|me|about|wearing|a hat.", "nag someone about + -ing."),
        build("Your sister stopped you from buying a motorbike. One word is extra!", "She|talked|me|out of|buying|a motorbike.", "talk out of + -ing.", { extra: ["into"] }),
        build("Praise your colleague.", "I|really|admire|her|for|her|honesty.", "admire someone for something."),
      ],
      fix: [
        fix("I admire with my grandmother.", ["I admire my grandmother."], /\badmire with\b/, "One word is extra.", "admire someone, without with.", "prepositions"),
        fix("She talked me into join the choir.", ["She talked me into joining the choir."], /\binto join\b/, "Change the form after into.", "talk someone into + -ing.", "verb_form"),
        fix("We argued, but then we did up.", ["We argued, but then we made up."], /\bdid up\b/, "Change one verb.", "make up = become friends again.", "vocabulary"),
      ],
      talk: [
        talk("Who do you admire, and what for?", "I admire … for…", "I admire my older sister for her courage. She started a new life in another country at forty.", 12, /\badmires?\b/, "Use the pattern: I admire … for…", [rule(/\badmire (?:with|by|of) (my|her|his)\b/, "admire $1", "admire someone for something.", "prepositions")]),
        talk("What do people in your family nag or tease you about?", "… nags me about… / … teases me about…", "My mum nags me about getting enough sleep, and my brother teases me about my singing.", 11, /\b(nags?|teases?|nagging|teasing)\b/, "Use one of these: … nags me about… / … teases me about…"),
        talk("What has someone talked you into or out of?", "Are you happy about it?", "My friend talked me into buying a tent. I was angry at first, but now I love camping.", 12, /\btalked\b/, "Use the phrase: … talked me into …ing.", [rule(/\btalked me (into|out of) (?:to )?(buy|join|go|try|take|sell|move|start|come)\b/, "talked me $1 {$2:ing}", "talk into / out of + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "UP-05-02",
    "Today you'll learn to make a story dramatic: Never have I seen…, Little did I know…",
    [
      "Never have I seen Timur so nervous. :: stronger than “I've never seen”; question word order",
      "Not only did she cook dinner, but she also made a cake. :: two things, the second is a surprise",
      "Little did I know that Zarina had planned everything. :: I didn't know at all",
      "Under no circumstances should you tell him. :: never, for any reason",
      "Hardly had we sat down when the phone rang. :: the phone rang immediately after",
      "At no time did I feel left out. :: never; left out = not part of the group",
    ],
    {
      understand: [
        q("What didn't Timur know?", "That Zarina had planned a surprise :: “Little did he know that Zarina had planned everything.”", "That it was his birthday :: It was his birthday dinner.", "That Dana was coming :: The surprise was bigger."),
        q("When did the doorbell ring?", "Right after they sat down :: “Hardly had we sat down when the doorbell rang.”", "Before dinner was ready :: They had just sat down.", "At midnight :: Dana doesn't say that."),
        q("Who came?", "Twelve of Timur's old school friends :: “She also invited his old school friends… twelve people!”", "Zarina's family :: They were his school friends.", "The neighbours :: They were his school friends."),
      ],
      choose: [
        gap("Make it dramatic: you've never eaten such good plov.", "Never ___ such good plov!", "have I eaten :: Never first → question word order.", "I have eaten :: After Never at the start, the verb comes first.", "I ate :: The order is Never have I…"),
        gap("Two achievements, the second is a surprise.", "Not only ___ the race, but he also broke a record.", "did he win :: Not only + did + he + base form.", "he won :: After Not only at the start: did he win.", "did he won :: After did: the base form."),
        gap("Something happened the second we left.", "Hardly had we left ___ it started to rain.", "when :: Hardly had … when …", "than :: than goes with No sooner had…", "that :: The pattern is Hardly … when."),
        gap("A very strong warning.", "Under no circumstances ___ this door.", "should you open :: Question word order.", "you should open :: After Under no circumstances, the verb comes first.", "you shouldn't open :: One negative is enough!"),
      ],
      build: [
        build("Dramatic! You've never been so happy.", "Never|have|I|been|so|happy.", "Never have I + third form."),
        build("Your friend sang and also danced. One word is extra!", "Not only|did|she|sing,|but|she|also|danced.", "Not only did she + base form.", { extra: ["sang"] }),
        build("You had no idea about the party.", "Little|did|I|know|that|everyone|was|hiding.", "Little did I know that…"),
      ],
      fix: [
        fix("Never I have seen him so happy.", ["Never have I seen him so happy.", "I have never seen him so happy.", "I've never seen him so happy."], /\bnever i have\b/, "Never is at the start. Change the order.", "Never have I seen…", "word_order"),
        fix("Not only she cooked dinner, but she also made a cake.", ["Not only did she cook dinner, but she also made a cake."], /\bonly she cooked\b/, "Use did after Not only.", "Not only did she cook…", "word_order"),
        fix("Hardly we had sat down when the phone rang.", ["Hardly had we sat down when the phone rang.", "We had hardly sat down when the phone rang."], /\bhardly we had\b/, "Change the order of two words.", "Hardly had we sat down when…", "word_order"),
      ],
      talk: [
        talk("Tell me about an unforgettable moment. Make it dramatic!", "Never have I…", "Never have I been so scared as on my first parachute jump last summer.", 9, /\bnever (have|had) i\b/, "Start with Never: Never have I seen / felt / been…", [
          rule(/\bNever I (have|had) /i, "Never $1 I ", "Never first → question word order: Never have I…", "word_order"),
          rule(/\bNever I (saw|felt|was|ate|heard)\b/i, "Never have I …", "Never have I seen / felt / been / eaten / heard…", "word_order"),
        ]),
        talk("Did anyone ever surprise you? What didn't you know?", "Little did I know that…", "Little did I know that my friends were waiting in the dark with a huge cake.", 10, /\blittle did\b/, "Build the suspense: Little did I know that…", [rule(/\bLittle I knew\b/i, "Little did I know", "Little did I know…", "word_order")]),
        talk("Praise someone who did two great things.", "Not only did…, but … also…", "Not only did my neighbour find my cat, but he also gave her some fish.", 10, /\bnot only (did|do|does|has|have|is|was|can)\b/, "Use the pattern: Not only did he…, but he also…", [rule(/\bNot only (he|she|they|we|I) (\w+ed)\b/i, "Not only did $1 …", "Not only did + person + base form.", "word_order")]),
      ],
    },
  ),
  lesson(
    "UP-05-03",
    "Today you'll learn to give gentle suggestions with negative questions and to say what you decided not to do.",
    [
      "Don't you think we should call her? :: I think we should, do you agree?",
      "Haven't you met Zarina's parents yet? :: I'm surprised",
      "Isn't it a bit early for that? :: I think it's too early",
      "I decided not to say anything. :: not goes before to",
      "I'm sorry for not replying sooner. :: for not + -ing",
      "Why not ask her directly? :: a suggestion: why not + verb",
    ],
    {
      understand: [
        q("Why is Timur worried?", "Zarina's sister hasn't answered for a week :: “Zarina's sister hasn't answered my message for a week.”", "Zarina is angry with him :: He decided not to tell Zarina.", "He lost her number :: He sent a message."),
        q("What does Dana think at first?", "It's too early to worry :: “Isn't it a bit early to worry? Maybe she's busy.”", "The sister is angry :: That's Timur's fear.", "Timur should tell Zarina :: She suggests asking the sister."),
        q("What does Dana suggest?", "To ask the sister directly :: “Why not ask her sister directly?”", "To wait another week :: She suggests a message.", "To visit her :: She suggests a message."),
      ],
      choose: [
        gap("You think it's cold and want agreement.", "___ it a bit cold in here?", "Isn't :: = I think it's cold. Do you agree?", "Is :: A neutral question. We don't hear your opinion.", "Doesn't :: The verb is be: isn't it."),
        gap("Your decision: silence.", "I decided ___ anything.", "not to say :: not + to + verb.", "to don't say :: After decided: not to.", "don't say :: After decided: not to."),
        gap("Apologise for your silence.", "Sorry for ___ you back.", "not calling :: for not + -ing.", "don't calling :: Before -ing use not.", "not to call :: After for: -ing."),
        gap("Suggest something.", "Why not ___ a break?", "take :: Why not + base form.", "to take :: No to after why not.", "taking :: Why not + base form."),
      ],
      build: [
        build("Suggest gently that you leave now.", "Don't|you|think|we|should|leave|soon?", "Don't you think we should…"),
        build("Tell a friend about your decision about the job. One word is extra!", "I've|decided|not|to|take|the job.", "not to + verb.", { extra: ["don't"] }),
        build("Say sorry for your silence.", "I'm|sorry|for|not|writing|for|so long.", "for not + -ing."),
      ],
      fix: [
        fix("I decided to don't say anything.", ["I decided not to say anything."], /\bto do not\b/, "Change the order: not goes before to.", "decide not to do.", "word_order"),
        fix("I'm sorry for don't replying sooner.", ["I'm sorry for not replying sooner.", "I'm sorry I didn't reply sooner."], /\bfor do not\b/, "Change one word.", "for not + -ing.", "negation"),
        fix("Why not to ask her directly?", ["Why not ask her directly?"], /\bnot to ask\b/, "One word is extra.", "Why not + base form.", "verb_form"),
      ],
      talk: [
        talk("Your friend wants to quit their job tomorrow without a plan. Suggest something gently.", "Don't you think…? Isn't it…?", "Don't you think you should find a new job first? Isn't it a bit risky?", 11, /\b(do|is|would|have|are|should) not\b/, "Make it gentle: Don't you think…? Isn't it a bit…?", [rule(/\bwhy not to (\w+)/i, "why not $1", "Why not + base form.", "verb_form")]),
        talk("What have you decided not to do this year?", "I've decided not to…", "I've decided not to buy new clothes this year, because I already have too many.", 10, /\bnot to\b/, "Put not before to: I've decided not to…", [rule(/\bdecided to (?:don't|not) (\w+)/, "decided not to $1", "decide not to do.", "word_order")]),
        talk("Write a short message to someone you haven't answered for two weeks.", "I'm sorry for not… Why not…?", "Hi! I'm sorry for not replying sooner; it's been a crazy month. Why not have lunch on Friday?", 13, /\bsorry\b/, "Apologise: I'm sorry for not …ing sooner.", [rule(/\bfor (?:don't|didn't) (reply|answer|call|write)(?:ing)?\b/, "for not {$1:ing}", "for not + -ing.", "negation")]),
      ],
    },
  ),
  lesson(
    "UP-05-04",
    "Today you'll learn to talk about brothers, sisters and childhood battles with natural phrasal verbs.",
    [
      "Dana and Timur used to compete over everything. :: compete over = fight to get something",
      "He always got away with it. :: did something bad, and nobody punished him",
      "My sister always stuck up for me at school. :: stick up for = defend",
      "We made up the next day. :: became friends again",
      "As the youngest, I got all the attention. :: because I was the youngest",
      "Deep down, we're very close. :: deep down = in our real feelings",
    ],
    {
      understand: [
        q("What did Dana and Timur compete over?", "Everything, even the last baursak :: “The TV, the last baursak, Grandma's attention.”", "Only marks at school :: It was about everything.", "They never competed :: “We used to compete over everything.”"),
        q("“He always got away with it.” What does it mean?", "Nobody punished Timur :: get away with = do something bad without punishment.", "Timur always ran away :: It's an idiom.", "Timur always lost :: Timur usually won."),
        q("What did Timur do for Dana at school?", "He defended her :: “Did he ever stick up for you?” — “Always, at school.”", "He laughed at her :: He stuck up for her.", "He did her homework :: She doesn't say that."),
      ],
      choose: [
        gap("He broke the window, but nobody found out.", "He got away ___ it.", "with :: get away with = no punishment.", "from :: get away from = escape from a place.", "of :: The phrase is get away with."),
        gap("Some children laughed at her. Her brother defended her.", "Her brother stuck ___ her.", "up for :: stick up for = defend.", "up to :: The phrase is stick up for.", "for :: up is missing."),
        gap("There were four children, and you were number one.", "___ the oldest, I had to help a lot.", "As :: = because I was.", "Like :: like = similar to, but you were the oldest.", "Being as :: Just As, or Being."),
        gap("They fight, but in their hearts they love each other.", "___ down, they love each other.", "Deep :: deep down = in their real feelings.", "Low :: The phrase is deep down.", "Far :: The phrase is deep down."),
      ],
      build: [
        build("Remember fights about the remote control.", "We|used to|fight|over|the remote|every|evening.", "used to fight over + thing."),
        build("Your cousin never helped, and nobody said anything. One word is extra!", "He|never|helped|and|always|got away|with|it.", "get away with it.", { extra: ["from"] }),
        build("Say how your friend defended you.", "She|stuck up|for|me|when|others|laughed.", "stick up for someone.", { also: ["When others laughed she stuck up for me"] }),
      ],
      fix: [
        fix("My brother always sticked up for me.", ["My brother always stuck up for me."], /\bsticked\b/, "This verb is irregular.", "stick – stuck – stuck.", "verb_form"),
        fix("Like the youngest, I got all the attention.", ["As the youngest, I got all the attention."], /\blike the youngest\b/, "You really were the youngest. Change one word.", "as = in the role of; like = similar to.", "prepositions"),
        fix("He always got away from it, and I was punished.", ["He always got away with it, and I was punished."], /\bgot away from\b/, "Change the last small word.", "get away with it = no punishment.", "prepositions"),
      ],
      talk: [
        talk("What did you and your brothers, sisters or cousins use to compete over?", "We used to compete / fight over…", "My cousins and I used to fight over the front seat in Grandpa's car.", 10, /\b(compete|competed|fight|fought|argue|argued) (over|about|for)\b/, "Use the phrase: We used to compete over…"),
        talk("Were you the oldest, the youngest or the only child? What was it like?", "As the…, I…", "As the oldest, I had to look after everyone, but I also got the biggest room.", 11, /\bas the\b|\bas an?\b/, "Start with: As the oldest / youngest / only child, I…", [rule(/^Like the (oldest|youngest|only child|middle child)\b/i, "As the $1", "as = in the role of.", "prepositions")]),
        talk("Who got away with everything in your family? Or who stuck up for you?", "Tell me one story.", "My little brother got away with everything. Once he ate the whole birthday cake, and Grandma just laughed!", 12, /\bgot away with\b|\bgets away with\b|\bstuck up for\b|\bsticks up for\b/, "Use one of these: … got away with… / … stuck up for me."),
      ],
    },
  ),
  lesson(
    "UP-05-05",
    "Today you'll learn the difference between few and a few, and to talk about groups like the elderly.",
    [
      "I have a few close friends, but few people know me really well. :: a few = some; few = almost nobody",
      "We have little time for each other these days. :: little = almost no",
      "The elderly deserve more respect. :: the elderly = all old people; deserve = should get",
      "Friendship is more important than success. :: in general: no article",
      "The whole family came to the wedding. :: the whole = all of it",
      "Hardly any of my old classmates live here now. :: almost none",
    ],
    {
      understand: [
        q("How many close friends does Madina have?", "Several :: “I have a few close friends.” a few = some.", "Almost none :: That would be “few close friends”.", "Three hundred :: That's how many people came to the wedding."),
        q("Do many of Madina's classmates live in Almaty?", "No, almost none :: “Hardly any of my old classmates live in Almaty now.”", "Yes, most of them :: hardly any = almost none.", "All of them :: hardly any = almost none."),
        q("What do old people expect in Kazakhstan?", "Visits from the young :: “The elderly expect the young to visit.”", "Money :: Madina talks about visits.", "Silence :: They want visits."),
      ],
      choose: [
        gap("You aren't lonely: three good friends live near you.", "I have ___ good friends here.", "a few :: = some, enough. A positive feeling.", "few :: = almost none. This sounds sad.", "a little :: little is for things we don't count: time, money."),
        gap("You're very busy and almost never relax.", "I have ___ free time.", "little :: = almost none.", "a little :: = some. This sounds more positive.", "few :: few is for things we count."),
        gap("Talk about all people without a job.", "The city helps ___.", "the unemployed :: the + adjective = the whole group.", "the unemployeds :: No -s here.", "unemployed :: The word the is missing."),
        gap("In general.", "___ is worth more than money.", "Health :: In general: no article.", "The health :: In general: no article.", "A health :: health has no a."),
      ],
      build: [
        build("Say that almost nobody understood the joke.", "Very|few|people|understood|the|joke.", "very few = almost nobody."),
        build("Talk about respect for old people. One word is extra!", "The young|should|help|the|elderly|on|the bus.", "the elderly: no -s.", { extra: ["elderlies"] }),
        build("Almost none of your friends smoke.", "Hardly|any|of|my friends|smoke|these days.", "hardly any of + group.", { also: ["These days hardly any of my friends smoke"] }),
      ],
      fix: [
        fix("The elderlies need more respect.", ["The elderly need more respect."], /\belderlies\b/, "Take out the ending.", "the elderly = all old people, no -s.", "vocabulary"),
        fix("The friendship is more important than the success.", ["Friendship is more important than success."], /\bthe friendship\b|\bthe success\b/, "You speak in general. What is extra?", "General ideas have no article.", "articles"),
        fix("I'm not lonely. I have few good friends here.", ["I'm not lonely. I have a few good friends here."], /\bhave few\b/, "You're happy about them, so something tiny is missing.", "a few = some; few = almost none.", "articles"),
      ],
      talk: [
        talk("How many close friends do you have? Who really knows you well?", "I have a few…, but few people…", "I have a few close friends, but few people know what I'm really afraid of.", 10, /\bfew\b/, "Use both: I have a few…, but few people…"),
        talk("How do the young treat the elderly in your country? Is it changing?", "the young, the elderly", "The young still give up their seats for the elderly, but they visit them less often.", 11, /\bthe (elderly|young|old)\b/, "Use the groups: the young, the elderly.", [rule(/\bthe (elderlie|old|young)s\b/, "the elderly / the young", "the + adjective, without -s.", "vocabulary")]),
        talk("What is more important for you: friendship, family, freedom or success? Why?", "In general, no article!", "Freedom is more important to me than success, because I want to choose how I live.", 11, /\bimportant\b|\bmatters?\b/, "Compare two: … is more important to me than…", [rule(/\bthe (friendship|freedom|success|happiness|health|love) is\b/i, "$1 is", "General ideas have no article.", "articles")]),
      ],
    },
  ),
  lesson(
    "UP-05-06",
    "Today you'll write an opinion essay that persuades: strong opinion, honest “but” and a clear end.",
    [
      "I do believe that online friendships can be real. :: do makes it stronger",
      "There is no doubt that social media has changed friendship. :: everyone agrees, it's clear",
      "Admittedly, you can't hug someone online. :: I agree that this is true (the other side)",
      "Nevertheless, many people find support in online groups. :: but, in spite of that (formal)",
      "Never before have people been able to stay in touch so easily. :: a strong sentence with question word order",
      "For these reasons, I am convinced that real friendship is possible online. :: convinced = very sure",
    ],
    {
      understand: [
        q("What is Sam's opinion?", "Online friendship can be real :: “I do believe it can. I met half my friends here through my blog!”", "Only face-to-face friends are real :: He met many friends through the blog.", "He isn't sure :: I do believe = he's very sure."),
        q("What does Aliya admit?", "You can't hug a person online :: “Admittedly, you can't hug someone online.”", "She has no friends online :: She doesn't say that.", "Video calls are boring :: She doesn't say that."),
        q("What is the conclusion?", "We need both kinds of contact :: “I'm convinced we need both.”", "We should stop using social media :: He wants both.", "Online is better :: He says we need both."),
      ],
      choose: [
        gap("Make your opinion stronger.", "I ___ think this is important.", "do :: do + verb = emphasis.", "am :: I am think is wrong.", "really do to :: do + verb, without to."),
        gap("Accept the other side honestly.", "___, it costs a lot of money.", "Admittedly :: = I agree that this is true.", "Nevertheless :: = but, in spite of that.", "For these reasons :: This is for the end."),
        gap("Now come back to your view.", "It costs a lot. ___, it's worth every tenge.", "Nevertheless :: = but, in spite of that.", "Admittedly :: This accepts the other side.", "Furthermore :: This adds a point on the same side."),
        gap("A strong, formal sentence.", "Never before ___ so connected.", "have we been :: Never before → question word order.", "we have been :: The verb must come first.", "we were :: Never before have we been…"),
      ],
      build: [
        build("Say what is completely clear.", "There|is|no doubt|that|children|need|time|outside.", "There is no doubt that…"),
        build("Make it stronger: you really enjoy your job. One word is extra!", "I|do|enjoy|my job,|even|on|Mondays.", "do + base form.", { extra: ["am"] }),
        build("Finish your essay.", "For these reasons,|I|am|convinced|that|we|need|both.", "For these reasons, I am convinced that…"),
      ],
      fix: [
        fix("I do believed him.", ["I did believe him.", "I do believe him."], /\bdo believed\b/, "Which word shows the past?", "Emphasis: do / does / did + base form.", "verb_form"),
        fix("Never before people have been so lonely.", ["Never before have people been so lonely."], /\bbefore people have\b/, "Never before is at the start. Change the order.", "Never before have people been…", "word_order"),
        fix("There is no doubt in that phones are useful.", ["There is no doubt that phones are useful."], /\bdoubt in that\b/, "One word is extra.", "There is no doubt that…", "prepositions"),
      ],
      talk: [
        talk("Essay: “Can real friendship exist online?” Give your opinion strongly.", "I do believe that… There is no doubt that…", "I do believe that online friendship can be real. There is no doubt that many people feel less lonely because of it.", 14, /\bdo believe\b|\bno doubt\b|\bconvinced\b|\bdo not (believe|think)\b/, "Make it strong: I do believe that… / There is no doubt that…"),
        talk("Admit something about the other side, then come back to your view.", "Admittedly, … Nevertheless, …", "Admittedly, you can't have dinner together online. Nevertheless, a good talk can happen anywhere.", 12, /\badmittedly\b|\bnevertheless\b/, "Use both: Admittedly, … Nevertheless, …"),
        talk("Write a strong ending.", "Never before have… For these reasons, …", "Never before have people had so many ways to talk. For these reasons, I am convinced that distance can't kill a real friendship.", 16, /\breasons\b|\bconvinced\b/, "Finish with: For these reasons, I am convinced that…", [rule(/\bNever before (people|we|they) (have|had)\b/i, "Never before $2 $1", "Never before have people…", "word_order")]),
      ],
    },
  ),
  lesson(
    "UP-R2-01",
    "Today you'll review topics 3–5 on a guest's first day: rules, plans, predictions and choices.",
    [
      "You don't have to bring anything, but you mustn't wear shoes inside. :: not necessary / not allowed",
      "Saule is bound to ask you to stay for tea. :: it will definitely happen",
      "You needn't have brought so many presents! :: you did, but it wasn't necessary",
      "This time tomorrow, we'll be driving to Charyn. :: in the middle of it",
      "I'll text you as soon as we get to the hotel. :: as soon as + present",
      "The lake tour would suit you best because you love swimming. :: suit = be right for",
    ],
    {
      understand: [
        q("Did Tom need to bring so many presents?", "No, but he did :: “You needn't have brought so many presents!”", "Yes, it's the rule :: needn't have = it wasn't necessary.", "He brought nothing :: He brought presents for everyone."),
        q("What isn't allowed at Saule's?", "Shoes inside :: “You mustn't wear shoes inside.”", "Coming without a present :: “You don't have to bring anything.”", "Saying no to tea :: She'll ask three times, but it isn't a rule here."),
        q("What are the two plans for tomorrow?", "The canyon or the lake :: “We'll be driving to Charyn… Or the lake tour would suit you best.”", "Turkistan or Astana :: Tom has other options.", "A wedding or a museum :: Nobody mentions them."),
      ],
      choose: [
        gap("Entrance is free.", "You ___ pay.", "don't have to :: Not necessary.", "mustn't :: This means paying is forbidden.", "needn't have :: This is about the past."),
        gap("You cooked for twenty, but five came.", "I ___ so much.", "needn't have cooked :: I did, but it wasn't necessary.", "didn't have to cook :: This usually means you didn't.", "mustn't have cooked :: Not for this meaning."),
        gap("Your train arrives at 8. You'll call at 8:01.", "I'll call as soon as I ___.", "arrive :: as soon as + present.", "'ll arrive :: No will after as soon as.", "'ll have arrived :: No will after as soon as."),
        gap("She always cries at weddings.", "She's ___ to cry.", "bound :: = definitely will.", "unlikely :: = probably won't.", "bounded :: The form is bound."),
      ],
      build: [
        build("Imagine tomorrow at this time in the mountains.", "This time|tomorrow|we'll|be|climbing|a mountain.", "we'll be + -ing.", { also: ["We'll be climbing a mountain this time tomorrow"] }),
        build("Tell a guest a rule at your home. One word is extra!", "You|mustn't|leave|without|trying|the cake!", "without + -ing.", { extra: ["try"] }),
        build("Choose the best tour for your grandparents.", "The city|tour|would|suit|my|grandparents|best.", "suit someone best, without for."),
      ],
      fix: [
        fix("I'll text you as soon as we will get to the hotel.", ["I'll text you as soon as we get to the hotel.", "I will text you as soon as we get to the hotel."], /\bwe will get\b/, "One word is extra in the second part.", "as soon as + present.", "tenses"),
        fix("She is bound ask you to stay.", ["She is bound to ask you to stay.", "She's bound to ask you to stay."], /\bbound ask\b/, "One small word is missing.", "be bound to do.", "verb_form"),
        fix("Never I have eaten so much!", ["Never have I eaten so much!", "I have never eaten so much!", "I've never eaten so much!"], /\bnever i have\b/, "Never is at the start. Change the order.", "Never have I…", "word_order"),
      ],
      talk: [
        talk("A guest from abroad is coming to dinner at your parents' home. Explain two rules and one prediction.", "You don't have to… You mustn't… My mum is bound to…", "You don't have to bring anything, but you mustn't wear shoes inside. My mum is bound to give you food to take home!", 16, /\bbound to\b|\bmust not\b|\bdo not have to\b/, "Use these: You don't have to… You mustn't… My mum is bound to…"),
        talk("Plan tomorrow for your guest.", "This time tomorrow, … As soon as…", "This time tomorrow we'll be walking by the lake. As soon as you wake up, call me, and I'll pick you up.", 14, /\bthis time tomorrow\b|\bas soon as\b/, "Use both: This time tomorrow we'll be… As soon as you…", noWill("as soon as", "as soon as + present, no will.")),
        talk("The guest has brought a huge bag of presents! What do you say? And which trip would suit them best?", "You needn't have… … would suit you best because…", "You needn't have brought so much, but thank you! The canyon would suit you best because you love photography.", 13, /\bneed not have\b|\bsuit\b/, "Use both: You needn't have… … would suit you best because…", [rule(/\bsuit for\b/, "suit", "suit someone, without for.", "prepositions")]),
      ],
    },
  ),
];
