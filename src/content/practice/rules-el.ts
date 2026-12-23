import { rule } from "./make-l1";
import { W } from "./why";

/**
 * Beginner mistakes that are wrong in any Elementary lesson. They start only at the beginning of a sentence where the
 * word before could change everything («Does he live…», «my brother and my sister live…»).
 */
const REL = "my (?:mother|mum|mom|father|dad|brother|sister|son|daughter|husband|wife|friend|cousin|aunt|uncle|grandmother|grandma|grandfather|grandpa)";
const START = "(^|[.!?,;] |\\b(?:but|because) )";
const VERB = "live|work|go|get|play|study|watch|cook|speak|drink|read|eat|want|come|teach|start|finish|listen|sing|swim|dance|drive|sleep|help|love";
const DAY = "(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)days?";
const MONTH = "January|February|March|April|May|June|July|August|September|October|November|December";
const HOUR = "one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\\d{1,2}";
const JOB = "teacher|doctor|student|driver|manager|nurse|cook|programmer|dentist|lawyer|designer|singer|boxer|journalist|waiter|builder";
const r = (s: string) => new RegExp(s, "i");

export const E = {
  /** «I from Almaty» */
  am: rule(r("\\bI (from|tired|happy|busy|free|fine|hungry|at home|at work|a (?:\\w+))\\b"), "I am $1", W.needBe, "to_be"),
  /** «He from Astana», «My brother tall» */
  is: rule(r(`${START}(he|she|it|${REL}) (from|tall|short|young|old|tired|happy|busy|kind|funny|great|beautiful|very|a|an|at)\\b`), "$1$2 is $3", W.needBe, "to_be"),
  /** «I am live in Almaty» */
  noAm: rule(r(`\\bI(?: am|'m) (${VERB}|have breakfast|have dinner|have lunch|like(?! my| him| her| a| you| them))\\b`), "I $1", W.noBe, "present_simple"),
  /** «He is live in Astana» */
  noIs: rule(r(`\\b(he|she|${REL})(?: is|'s) (${VERB})\\b`), "$1 {$2:s}", W.noBe, "present_simple"),
  /** «He live in Astana» */
  s: rule(r(`${START}(he|she|${REL}) (${VERB}|like|have)\\b`), "$1$2 {$3:s}", W.s, "present_simple"),
  /** «He does not likes» */
  does: rule(r("\\b(does not|doesn't|does (?:he|she|it)) (like|live|work|speak|play|cook|eat|drink|want|get|know|read|sing|love|come|sleep|need|have to|start|finish|help)s\\b"), "$1 $2", W.does, "present_simple"),
  doesEs: rule(r("\\b(does not|doesn't|does (?:he|she|it)) (go|do|watch|teach)es\\b"), "$1 $2", W.does, "present_simple"),
  /** «He do not like» */
  heDont: rule(r(`${START}(he|she|it|${REL}) (?:do not|don't)\\b`), "$1$2 does not", W.doNot, "present_simple"),
  /** «I not like» */
  not: rule(r(`\\b(I|we|they) not (${VERB}|like|have|know|need)\\b`), "$1 do not $2", W.doNot, "present_simple"),
  /** «I go to home» */
  home: rule(r("\\b(go|goes|going|went|come|comes|came|get|gets|got|arrive|arrived|walk|walked) to home\\b"), "$1 home", "home — без to: go home. || home сөзі to-сыз айтылады: go home.", "prepositions"),
  on: rule(r(`\\b(?:in|at) (${DAY})\\b`), "on $1", W.day, "prepositions"),
  inMonth: rule(r(`\\b(?:at|on) (${MONTH})(?=[.,!?]|$| and| but)`), "in $1", W.month, "prepositions"),
  at: rule(r(`\\b(get up|gets up|got up|start|starts|finish|finishes|come home|comes home|have (?:breakfast|lunch|dinner)|go to (?:work|bed|school)|meet|leaves?|left) in (${HOUR})(?=[.,!?]|$| o'clock| in the| and)`), "$1 at $2", W.at, "prepositions"),
  job: rule(r(`\\b(I am|I'm|he is|he's|she is|she's|${REL} is|to be|become|became|as) (${JOB})\\b(?! (?:and|of))`), "$1 a $2", W.job, "articles"),
  engineer: rule(r(`\\b(I am|I'm|he is|he's|she is|she's|${REL} is|to be|become|became|as) (?:a )?(engineer|actor|artist|architect|accountant|economist)\\b`), "$1 an $2", W.an, "articles"),
  /** «two brother» */
  two: rule(r("\\b(two|three|four|five|six|seven|eight|nine|ten|[2-9]) (brother|sister|cousin|son|daughter|friend|aunt|uncle|bed|room|window|table|chair|lamp|book|egg|onion|apple|kilo|ticket)\\b(?!')"), "$1 $2s", W.plural, "nouns"),
  /** «I can to swim» */
  can: rule(r("\\b(I|you|he|she|we|they|it) (can|cannot|can't|can not) to (\\w+)"), "$1 $2 $3", W.can, "modals"),
  could: rule(r("\\b(I|you|he|she|we|they) (could|could not|couldn't) to (\\w+)"), "$1 $2 $3", W.could, "modals"),
  will: rule(r("\\b(I|you|he|she|we|they|it) (will|will not|won't) to (\\w+)"), "$1 $2 $3", W.will, "modals"),
  should: rule(r("\\b(I|you|he|she|we|they) (should|should not|shouldn't) to (\\w+)"), "$1 $2 $3", W.should, "modals"),
  /** «I would like go» */
  wouldTo: rule(r("\\b(would like|'d like) (go|see|visit|swim|buy|have|be|travel|eat|drink|try|learn|ride|meet|live|work|book|do|make)\\b"), "$1 to $2", W.would, "verb_form"),
  very: rule(r("\\bI very (like|love)\\b"), "I really $1", "Перед like — really, а не very. || like сөзінің алдында very емес, really.", "word_order"),
  /** «yesterday I go» */
  past: rule(r("\\b(?:yesterday|last (?:night|week|weekend|year|month|summer|winter)|ago),? (?:I|we|he|she|they|my \\w+) (?:go|watch|visit|play|cook|call|walk|stay|work|see|have|make|do|eat|buy|meet|get|come|listen|talk)\\b"), "…", W.past, "past_simple"),
  /** «I was go» */
  wasGo: rule(r("\\b(?:I|he|she) was (?:go|went|watch|watched|visit|visited|play|played|cook|cooked|stay|stayed|work|worked|see|saw|buy|bought|make|do|did)\\b"), "…", "Глагол в прошедшем времени без was: I watched, I went. || Өткен шақтағы етістік was-сыз: I watched, I went.", "past_simple"),
  went: rule(r("\\bgoed\\b"), "went", W.irregular, "past_simple"),
  /** «Did you saw» */
  didSaw: rule(r("\\bdid (?:you|he|she|they|we|I) (?:went|saw|watched|had|did|made|bought|ate|got|played|visited|came|won|met|called)\\b"), "…", W.didAsk, "past_simple"),
  /** «I have just go» */
  pp: rule(r("\\b(have|has|haven't|hasn't) (just|already|not) (go|went|see|saw|do|did|make|take|took|write|wrote|eat|ate|buy|meet|get|arrive|finish|pack|call|clean|cook|watch|start|visit)\\b"), "$1 $2 {$3:pp}", W.have3, "present_perfect"),
  /** «I going to» */
  goingAm: rule(r("\\bI going\\b"), "I am going", W.needBe, "to_be"),
  ing: rule(r("\\bI (wearing|sitting|standing|working|cooking|reading|watching|writing|learning|doing|listening|drinking|eating|talking|having|meeting|visiting|playing|driving)\\b"), "I am $1", W.needBe, "to_be"),
  /** «I am cook now» is noAm in other lessons; here the answer is -ing. */
  nowIng: rule(r("\\b(I am|I'm|he is|she is|he's|she's) (work|cook|read|watch|write|learn|do|listen|drink|eat|talk|play|sit|stand|wear|sleep|go|drive|study|have|visit|meet)\\b(?= |[.!?]|$)"), "$1 {$2:ing}", W.now, "present_continuous"),
};
