import { build, fix, gap, lesson, q, rule, talk } from "./make";

/** English for Work (optional course), part 1 «Getting the Job» and Review 1. */
export const EW_01 = [
  lesson(
    "EW-01-01",
    "Today you'll learn to talk about your career so far and where you want to go next.",
    [
      "I'd been working in a hotel for two years before I moved into tourism. :: how long, up to a moment in the past",
      "I've recently taken on more responsibility. :: my work is bigger and more important now",
      "I'd like to apply for the team leader job. :: ask for a job officially",
      "I'm thinking of enrolling in a management course. :: joining a course as a student",
      "I switched from teaching to tourism. :: changed from one thing to another",
      "My long-term goal is to run my own team. :: what I want in a few years; run = be in charge of",
    ],
    {
      understand: [
        q("What does Erik need?", "Someone to lead a new team :: “He needs a team leader.”", "Someone to drive a bus :: Nobody mentions a driver.", "Someone to teach a course :: Dana is the one who may take a course."),
        q("What does Madina point out?", "Dana hasn't been in charge of people before :: “But you've never run a team.”", "Dana is too busy :: She doesn't say that.", "Dana doesn't know tourism :: Dana studied it for four years."),
        q("Where does Dana want to be in the long term?", "In charge of a whole office :: “My long-term goal is to run a whole office.”", "Back at university :: She wants a short course, as a step.", "In a different field :: She wants to stay in tourism."),
      ],
      choose: [
        gap("You worked there from 2020 to 2023. Then you moved.", "I ___ there for three years before I moved.", "'d been working :: How long, up to a moment in the past.", "'ve been working :: This means you still work there.", "'m working :: This is about now."),
        gap("You saw a job online and you want it.", "I'd like to apply ___ the manager job.", "for :: You apply for a job.", "to :: You apply to a company, but for a job.", "on :: We don't say apply on."),
        gap("Your work is bigger and more important now.", "I've recently taken ___ more responsibility.", "on :: take on = accept more work.", "up :: take up = start a new hobby.", "off :: take off = leave the ground, or remove clothes."),
        gap("You left sales. Now you're a designer.", "I ___ from sales to design two years ago.", "switched :: switch from … to … = change.", "enrolled :: You enrol in a course.", "applied :: This only means you asked for a job."),
      ],
      build: [
        build("Say how long you studied before your first job.", "I'd|been|studying|for|four years|before|I|found|a job.", "I'd been + -ing + for…"),
        build("Say you may join a course. One word is extra!", "I'm|thinking|of|enrolling|in|a course.", "thinking of + -ing", { extra: ["to"] }),
        build("Name your goal.", "My|long-term|goal|is|to run|my own|studio.", "My long-term goal is to…"),
      ],
      fix: [
        fix("I want to apply on this job.", ["I want to apply for this job."], /\bapply on\b/, "Which little word goes with apply + a job?", "apply for a job, apply to a company", "prepositions"),
        fix("I'm thinking to change my job.", ["I'm thinking of changing my job.", "I'm thinking about changing my job."], /\bthinking to\b/, "After thinking we need of + -ing.", "thinking of + -ing", "verb_form"),
        fix("I had been work there for a year before I left.", ["I had been working there for a year before I left.", "I had worked there for a year before I left."], /\bbeen work there\b/, "Look at the verb after been.", "had been + -ing", "verb_form"),
      ],
      talk: [
        talk("How did you get to where you are now? Tell it in order.", "I'd been …ing for… before… Then I switched…", "I'd been studying economics for three years before I found a job in a bank. Then I switched to marketing.", 14, /\bhad been\b|\bbefore\b|\bswitched\b/, "Use two moments: I'd been …ing for … before I …", [
          rule(/\b(had|'d) been (work|study|teach|learn|live)\b/, "$1 been {$2:ing}", "had been + -ing.", "verb_form"),
          rule(/\bbefore (two|three|four|five|\d+) years\b/, "$1 years ago", "Counting back from now: ago.", "word_order"),
        ]),
        talk("What has changed in your work or studies recently?", "I've recently…", "I've recently taken on a bigger project, so I'm learning to plan my time better.", 10, /\brecently\b|\bhave (started|taken|moved|changed|become|begun|got)\b/, "Start with: I've recently…"),
        talk("Where would you like to be in five years?", "My long-term goal is to…", "My long-term goal is to open a small design studio and work with people I like.", 11, /\bgoal\b|\bwould like to\b|\bwant to\b|\bhope to\b/, "Name one goal: My long-term goal is to…", [rule(/\bgoal is (run|open|become|work|get|find|start)\b/, "goal is to $1", "My goal is to + verb.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "EW-01-02",
    "Today you'll learn to name your strong sides and prove them with a short example.",
    [
      "I'm good at explaining things. :: I do it well; good at + -ing",
      "I have experience in customer service. :: I have worked in this area",
      "I have an eye for detail. :: I notice small things that others miss",
      "I have a way with people. :: people like me and trust me",
      "I'm not great with numbers, but I do check everything twice. :: do makes check stronger",
      "For instance, last spring I organised a trip for forty people. :: for example",
    ],
    {
      understand: [
        q("What's wrong with “I'm hard-working”, according to Aliya?", "Everyone says it, so it proves nothing :: “Everybody writes that! Give me proof.”", "It isn't true :: She doesn't say that.", "It's bad grammar :: The grammar is fine."),
        q("How does Dana prove that she can organise things?", "She talks about a big trip :: “Last spring I organised a trip for forty people.”", "She shows her diploma :: She doesn't mention one.", "She names her boss :: She doesn't."),
        q("How does Dana talk about her weak side?", "She admits it and says what she does about it :: “I'm not great with numbers, but I do check everything twice.”", "She hides it :: She says it honestly.", "She says she has none :: She names numbers."),
      ],
      choose: [
        gap("You can explain hard things simply.", "I'm good ___ explaining things.", "at :: good at + -ing.", "in :: We say good at.", "on :: We say good at."),
        gap("You notice every small mistake in a text.", "I have an ___ for detail.", "eye :: You see small things others miss.", "ear :: An ear for music, for example.", "experience :: experience in a field; here we need an eye for."),
        gap("Children and angry clients calm down when you talk to them.", "I have a ___ with people.", "way :: People like you and trust you.", "road :: a way with people is a fixed phrase.", "skill of :: a way with people."),
        gap("You make your good habit sound stronger.", "I'm not fast, but I ___ finish everything I start.", "do :: do + base form makes it stronger.", "am :: am finish isn't possible.", "did to :: do, without to."),
      ],
      build: [
        build("Name a strong side.", "I'm|good|at|solving|problems|quickly.", "good at + -ing"),
        build("Talk about your work experience. One word is extra!", "I|have|three|years'|experience|in|sales.", "experience in + a field", { extra: ["an"] }),
        build("Give proof.", "For instance,|last month|I|trained|two|new|colleagues.", "For instance, last month I…", { also: ["For instance, I trained two new colleagues last month."] }),
      ],
      fix: [
        fix("I'm good in solving problems.", ["I'm good at solving problems."], /\bgood in\b/, "Which little word goes after good?", "good at + -ing", "prepositions"),
        fix("I have an experience in sales.", ["I have experience in sales.", "I have some experience in sales."], /\ban experience in\b/, "Can you count this kind of experience?", "Work experience has no a / an.", "articles"),
        fix("I do checked everything twice.", ["I do check everything twice.", "I did check everything twice.", "I check everything twice.", "I checked everything twice."], /\bdo checked\b/, "After do, the verb has no ending.", "do + base form", "verb_form"),
      ],
      talk: [
        talk("What are you good at? Give proof.", "I'm good at… For instance,…", "I'm good at explaining things. For instance, last month I taught my colleagues to use a new program.", 13, /\bgood at\b|\bhave a way\b|\bhave an eye\b|\bfor (instance|example)\b/, "Name one thing and prove it: I'm good at… For instance,…", [
          rule(/\bgood in ([a-z]+ing)\b/, "good at $1", "good at + -ing.", "prepositions"),
          rule(/\bgood at (organise|explain|solve|teach|cook|write|speak|plan|work|listen|manage)\b/, "good at {$1:ing}", "good at + -ing.", "verb_form"),
        ]),
        talk("What experience do you have? Work, studies or helping people all count.", "I have experience in…", "I have two years of experience in event planning, and I have helped at a children's camp.", 12, /\bexperience\b|\bhave (worked|helped|been|taught|organised|organized|done)\b/, "Start with: I have experience in…", [rule(/\ban experience (in|with)\b/, "experience $1", "Work experience has no a / an.", "articles")]),
        talk("What are you not so good at, and what do you do about it?", "I'm not great with…, but I do…", "I'm not great with names, but I do write them down after every meeting.", 11, /\bnot (great|good|very|the best|so)\b|\bbut\b/, "Be honest, then add what helps: I'm not great with…, but I do…"),
      ],
    },
  ),
  lesson(
    "EW-01-03",
    "Today you'll turn long sentences into short, strong CV lines with a verb and a number.",
    [
      "Organised tours for groups of up to 40 people. :: a CV line: verb first, no I; up to = 40 or fewer",
      "Trained three new guides. :: taught them the job",
      "Improved the booking system, which saved five hours a week. :: what you did + the result",
      "Responsible for planning routes. :: this was my job",
      "Fluent in Kazakh and Russian; good working knowledge of English. :: speak very well / well enough for work",
      "Currently managing a team of four. :: now, at the moment",
    ],
    {
      understand: [
        q("What's the problem with Dana's first line?", "It's too long :: “Too long. Start with a verb.”", "It isn't true :: Nobody says that.", "It has no address :: Aliya doesn't mention one."),
        q("Why does Aliya ask “Helped how?”", "“Helped” doesn't say what Dana really did :: The better line is “Trained three new guides.”", "She didn't hear Dana :: She wants a clearer verb.", "She thinks Dana didn't help :: She wants facts."),
        q("What was the result of the new booking system?", "The company saved time :: “It saved us five hours a week.”", "The company got more clients :: Dana doesn't say that.", "The company lost money :: The opposite: it was useful."),
      ],
      choose: [
        gap("Choose the strongest verb for a CV: you taught new people the job.", "___ three new guides.", "Trained :: Clear: you taught them the job.", "Helped with :: Weak: helped how?", "Was with :: This says nothing about your work."),
        gap("Say what your job was.", "Responsible for ___ routes.", "planning :: responsible for + -ing.", "plan :: After for we need -ing.", "to plan :: responsible for, not to."),
        gap("Add the result.", "Improved the website, ___ brought in new clients.", "which :: which = this whole thing.", "what :: We use which after a comma.", "that :: After a comma we need which."),
        gap("Talk about your languages.", "Fluent ___ Kazakh and Russian.", "in :: fluent in a language.", "on :: fluent in.", "with :: fluent in."),
      ],
      build: [
        build("Write a CV line: verb, what, number.", "Organised|events|for|groups|of|up to|100 people.", "Verb first, then what and how many."),
        build("Write a line with a result. One word is extra!", "Improved|the timetable,|which|saved|the team|two hours|a day.", "…, which saved…", { extra: ["what"] }),
        build("Write a line about your job now.", "Currently|managing|a small|team|of|three.", "Currently + -ing"),
      ],
      fix: [
        fix("Responsible of answering clients.", ["Responsible for answering clients."], /\bresponsible of\b/, "Which little word goes after responsible?", "responsible for + -ing", "prepositions"),
        fix("Improved the system, what saved time.", ["Improved the system, which saved time."], /\bwhat saved\b/, "The result comes after a comma. Change one word.", "…, which saved time", "relative_clauses"),
        fix("Fluent on English and Turkish.", ["Fluent in English and Turkish."], /\bfluent on\b/, "Which little word goes with a language?", "fluent in a language", "prepositions"),
      ],
      talk: [
        talk("Write two CV lines about things you have done.", "Organised… Trained… Improved…, which…", "Organised a sports day for sixty children. Trained two new assistants and wrote a short guide for them.", 12, /\b(organi[sz]ed|trained|improved|planned|managed|helped|led|created|designed|taught|worked|prepared|sold|wrote|built|made|responsible|answered|developed|started|opened|won)\b/, "Start with a verb in the past: Organised… Trained… Planned…", [rule(/\bresponsible (of|to)\b/i, "responsible for", "responsible for + -ing.", "prepositions")]),
        talk("What did you improve or change, and what was the result?", "I improved…, which…", "I made a simple table for all our orders, which saved the team about an hour a day.", 13, /\bwhich\b|\bsaved\b|\bresult\b|\bhelped\b|\bso\b/, "Add the result: …, which…", [rule(/, what (saved|helped|made|brought)\b/, ", which $1", "After a comma: which.", "relative_clauses")]),
        talk("Which languages do you speak, and how well?", "I'm fluent in… and I have a good working knowledge of…", "I'm fluent in Kazakh and Russian, and I have a good working knowledge of English.", 11, /\bfluent\b|\bspeak\b|\bknowledge\b|\bnative\b/, "Try: I'm fluent in… and I have a good working knowledge of…", [rule(/\bfluent (on|at) /, "fluent in ", "fluent in a language.", "prepositions")]),
      ],
    },
  ),
  lesson(
    "EW-01-04",
    "Today you'll write a cover letter: short, polite and full of facts.",
    [
      "I am writing to apply for the position of team leader. :: position = job (formal)",
      "I was interested to read your advertisement on your website. :: how you found the job",
      "As you will see from my CV, I have worked in tourism for three years. :: my CV shows this",
      "I believe I would be a good fit for the team because I enjoy solving problems. :: the right person for it",
      "I would welcome the opportunity to discuss my ideas. :: a polite way to ask for an interview",
      "I look forward to hearing from you. :: I hope you will answer; before the goodbye",
    ],
    {
      understand: [
        q("Is Dana's first version serious?", "No, she's making a joke :: “I'm joking.”", "Yes, but Aliya likes it :: Aliya is shocked.", "Yes, it's her final letter :: She reads the real one after that."),
        q("What should come after the first sentence, according to Aliya?", "A fact and a number :: “Then one fact and one number.”", "A joke :: Dana's joke was before.", "A question about money :: Nobody mentions it."),
        q("How does Dana ask for a meeting?", "She offers to talk about her ideas :: “I would welcome the opportunity to discuss my ideas.”", "She gives a day and a time :: She doesn't.", "She says she will come tomorrow :: That would be too direct."),
      ],
      choose: [
        gap("The first sentence of the letter.", "I am writing to ___ the position of assistant.", "apply for :: apply for a position.", "want :: Too direct, and writing to want is wrong.", "ask :: You ask about a job, but apply for it."),
        gap("You started in 2022 and you still work there.", "I ___ in sales for several years.", "have worked :: Still true: have worked + for.", "work :: With for several years: have worked.", "am working :: With for several years: have worked."),
        gap("Say politely that you want an interview.", "I would welcome the ___ to meet you.", "opportunity :: a good chance to do something.", "possibility :: This means something may happen. A chance to do something is an opportunity.", "occasion :: An occasion is a time or an event."),
        gap("The last sentence before “Yours sincerely”.", "I look forward to ___ from you.", "hearing :: look forward to + -ing.", "hear :: Here to is followed by -ing.", "heard :: look forward to hearing."),
      ],
      build: [
        build("Begin the letter.", "I|am writing|to apply|for|the position|of|office manager.", "I am writing to apply for…"),
        build("Say why you are right for the job.", "I|believe|I|would be|a good fit|for|your team.", "I believe I would be…"),
        build("End the letter. One word is extra!", "I|look|forward|to|hearing|from|you.", "look forward to + -ing", { extra: ["hear"] }),
      ],
      fix: [
        fix("I look forward to hear from you.", ["I look forward to hearing from you.", "I am looking forward to hearing from you."], /\bto hear from\b/, "After look forward to, which form?", "look forward to + -ing", "verb_form"),
        fix("I work in tourism for three years.", ["I have worked in tourism for three years.", "I have been working in tourism for three years."], /\bi work in\b/, "It started in the past and it's still true.", "have worked + for", "tenses"),
        fix("I would welcome the opportunity discuss my ideas.", ["I would welcome the opportunity to discuss my ideas."], /\bopportunity discuss\b/, "One small word is missing.", "the opportunity to + verb", "verb_form"),
      ],
      talk: [
        talk("Write the first two sentences of your letter. Choose any job.", "I am writing to apply for… I was interested to read…", "I am writing to apply for the position of assistant designer. I was interested to read your advertisement on your website.", 14, /\bapply for\b|\bam writing\b/, "Start with: I am writing to apply for the position of…", [
          rule(/\bapply (on|to) the position\b/, "apply for the position", "apply for a position.", "prepositions"),
          rule(/\bI wanna\b/, "I would like to", "wanna is too casual for a letter.", "vocabulary"),
        ]),
        talk("Write one fact about your experience and why you are a good fit.", "As you will see from my CV, I have… I believe I would be…", "As you will see from my CV, I have worked with children for two years. I believe I would be a good fit because I am patient.", 18, /\bcv\b|\bgood fit\b|\bbelieve\b/, "Try: As you will see from my CV, I have… I believe I would be a good fit because…"),
        talk("Write a polite ending.", "I would welcome the opportunity to… I look forward to…", "I would welcome the opportunity to meet you and tell you more. I look forward to hearing from you.", 12, /\blook(ing)? forward\b|\bopportunity\b/, "End with: I look forward to hearing from you.", [rule(/\bforward to (hear|meet|see|speak|discuss|receive)\b/, "forward to {$1:ing}", "look forward to + -ing.", "verb_form")]),
      ],
    },
  ),
  lesson(
    "EW-01-05",
    "Today you'll answer the questions almost every interviewer asks.",
    [
      "I've led two projects so far. :: up to now; led = past of lead",
      "There was a time when our bus broke down. :: a way to begin an example",
      "What I did was call every client myself. :: puts the focus on your action",
      "In the end, everyone got home on time. :: the result after a problem",
      "I used to find it hard to say no, but I've learned to explain what I can do. :: a weak side you have worked on",
      "Could you tell me what a typical day looks like? :: a polite question from you",
    ],
    {
      understand: [
        q("What went wrong on Dana's trip?", "The bus stopped working :: “Our bus broke down in the mountains.”", "The hotel was full :: Nobody mentions a hotel.", "Some people got lost :: Everyone got home on time."),
        q("What did Dana do about it?", "She phoned the families and found another bus :: “What I did was call every family myself and find another bus.”", "She waited for Erik :: She acted herself.", "She repaired the bus :: She found another one."),
        q("What is Dana's weak side?", "It was difficult for her to refuse :: “I used to find it hard to say no.”", "She is often late :: She doesn't say that.", "She doesn't like people :: She doesn't say that."),
      ],
      choose: [
        gap("No date: you mean your whole life up to now.", "I ___ two projects so far.", "'ve led :: so far = up to now: present perfect.", "led :: With so far we use have + led.", "lead :: This is a habit, not a result."),
        gap("Tell the result after many problems.", "It was hard, but ___ we finished on time.", "in the end :: the result after a difficult time.", "at the end :: at the end of something, for example of the film.", "to the end :: This means until the last moment."),
        gap("Talk about a weak side from the past.", "I used to find ___ hard to speak in public.", "it :: find it hard to do something.", "that :: The phrase is find it hard.", "me :: find it hard."),
        gap("Ask the interviewer politely.", "Could you tell me what the first month ___?", "looks like :: Inside a question: normal word order.", "does look like :: No does inside this question.", "is look like :: looks like is the verb."),
      ],
      build: [
        build("Show what you did yourself.", "What|I|did|was|make|a new|plan.", "What I did was + verb"),
        build("Say how you changed.", "I|used|to find|it|hard|to ask|for|help.", "find it hard to…"),
        build("Ask about the team. One word is extra!", "Could|you|tell|me|what|the team|is|like?", "what the team is like", { extra: ["does"] }),
      ],
      fix: [
        fix("I have led this project last year.", ["I led this project last year."], /\bhave led\b/, "last year is a date in the past.", "With a date: past simple.", "tenses"),
        fix("I find hard to say no.", ["I find it hard to say no."], /\bfind hard\b/, "One small word is missing.", "find it hard to…", "word_order"),
        fix("Could you tell me what does the job look like?", ["Could you tell me what the job looks like?"], /\bwhat does\b/, "Inside this question, use normal word order.", "Could you tell me what the job looks like?", "word_order"),
      ],
      talk: [
        talk("“Tell me about a time when something went wrong.” Say what happened, what you did and the result.", "There was a time when… What I did was… In the end,…", "There was a time when our internet stopped before a big meeting. What I did was use my phone. In the end, nobody noticed.", 19, /\bthere was\b|\bwhat i did\b|\bin the end\b/, "Three steps: There was a time when… What I did was… In the end,…", [rule(/\bAt the end, (everyone|everything|we|I|it|nobody|the client)\b/, "In the end, $1", "The result after a problem: in the end.", "vocabulary")]),
        talk("“What is your weak side?” Be honest, and say what you do about it.", "I used to find it hard to…, but I've learned to…", "I used to find it hard to speak in public, but I've learned to prepare a few notes.", 13, /\bfind it\b|\bhave learned\b|\blearnt\b|\bused to\b|\bbut\b/, "Try: I used to find it hard to…, but I've learned to…", [rule(/\bfind (hard|difficult) to\b/, "find it $1 to", "find it hard to…", "word_order")]),
        talk("“Do you have any questions for us?” Ask one good question.", "Could you tell me…?", "Yes, could you tell me what the first month looks like and who I will work with?", 9, /\bcould you\b|\bwhat\b|\bhow\b|\bwho\b|\bwhen\b/, "Ask politely: Could you tell me…?", [rule(/\btell me what does ([a-z ]+?) look like\b/, "tell me what $1 looks like", "Inside the question: normal word order.", "word_order")]),
      ],
    },
  ),
  lesson(
    "EW-R1-01",
    "Today you'll go through a whole interview, from hello to your own last question.",
    [
      "I'd been studying for four years before I joined the company. :: your path",
      "I'm good at organising things. For instance, I planned a trip for forty people. :: a strong side + proof",
      "I was responsible for planning routes. :: your work",
      "There was a time when we lost a booking. In the end, we found a better hotel. :: a problem + the result",
      "What interests me most about this job is the chance to lead a team. :: why you want it",
      "When can I expect to hear from you? :: a polite last question",
    ],
    {
      understand: [
        q("Is it hard for Dana to find the office?", "No, she knows it well :: “I walk past it every day!”", "Yes, she gets lost :: She's joking about how easy it is.", "Yes, it's in another city :: It's on her way."),
        q("Why does Dana want this job?", "She wants to be in charge of a team :: “What interests me most is the chance to lead a team.”", "She wants to travel more :: She doesn't say that.", "She wants shorter days :: She doesn't say that."),
        q("What was good about losing the booking?", "They got a better hotel :: “In the end, we found a better hotel.”", "The trip was cancelled :: It wasn't.", "It cost nothing :: Dana doesn't say that."),
      ],
      choose: [
        gap("“Why do you want this job?”", "What interests me most ___ the chance to learn.", "is :: What … is…", "it is :: No extra it.", "are :: What … is…"),
        gap("Say what your job was.", "I was responsible ___ the budget.", "for :: responsible for.", "of :: responsible for.", "to :: responsible for."),
        gap("Give proof of a strong side.", "I'm patient. ___, I taught beginners for a year.", "For instance :: = for example.", "In the end :: This introduces a result.", "However :: This introduces a contrast."),
        gap("Ask about the next step.", "When can I expect ___ from you?", "to hear :: expect to + verb.", "hearing :: look forward to hearing, but expect to hear.", "hear :: expect to hear."),
      ],
      build: [
        build("Tell about your path.", "I'd|been|working|in|a bank|for|a year|before|I|moved.", "I'd been + -ing + for…"),
        build("Say why you want the job.", "What|interests|me|most|is|working|with|people.", "What interests me most is…"),
        build("Tell the result. One word is extra!", "In|the end,|we|found|a better|solution.", "In the end, …", { extra: ["At"] }),
      ],
      fix: [
        fix("What interests me most it is the team.", ["What interests me most is the team."], /\bmost it is\b/, "One word is extra.", "What interests me most is…", "word_order"),
        fix("I was responsible to train new people.", ["I was responsible for training new people."], /\bresponsible to train\b/, "responsible + which little word + which form?", "responsible for + -ing", "prepositions"),
        fix("I'm good at organise events.", ["I'm good at organising events.", "I'm good at organizing events."], /\bat organise\b/, "After at, which form?", "good at + -ing", "verb_form"),
      ],
      talk: [
        talk("“Tell us about yourself.” Your path and one strong side with proof.", "I'd been… before… I'm good at… For instance,…", "I'd been studying law for two years before I found my first job. I'm good at writing. For instance, I wrote a guide for new colleagues.", 19, /\bbefore\b|\bgood at\b|\bfor (instance|example)\b/, "Your path, then a strong side with proof: I'm good at… For instance,…", [
          rule(/\bgood in ([a-z]+ing)\b/, "good at $1", "good at + -ing.", "prepositions"),
          rule(/\b(had|'d) been (work|study|teach|learn|live)\b/, "$1 been {$2:ing}", "had been + -ing.", "verb_form"),
        ]),
        talk("“Tell us about a difficult moment.”", "There was a time when… In the end,…", "There was a time when two people in our group were ill before a concert. We changed the programme, and in the end it went well.", 18, /\bthere was\b|\bin the end\b|\bwhen\b/, "Say what happened and the result: There was a time when… In the end,…"),
        talk("“Why do you want this job?” Then ask your last question.", "What interests me most is… When can I expect…?", "What interests me most is the chance to work with young people. When can I expect to hear from you?", 14, /\binterests me\b|\bexpect\b|\bbecause\b/, "Start with: What interests me most is…", [rule(/\binterests me most it is\b/, "interests me most is", "No extra it.", "word_order")]),
      ],
    },
  ),
];
