import type { CSSProperties, ReactNode } from "react";
import type { TemplateId } from "@/lib/games/types";

/**
 * A small moving picture for every game: it plays the game itself in 4–5 seconds, so nobody needs to read how it works
 * (owner's wish 2026-12-30). Drawn on 240 × 160, only CSS movement (globals.css, `ga-…`); still with «reduce motion».
 */
const INK = "#2B2A3A";
const BRAND = "#5B5BD6";
const GREEN = "#2FA67A";
const RED = "#E5484D";
const SUN = "#FFB547";
const AI = "#8A4BCB";

type Move = { a?: string; x?: number; y?: number; d?: number; from?: string; children: ReactNode };
/** One moving piece: `a` — which movement, `x`/`y` — where it comes from, `d` — delay in seconds, `from` — turning point. */
function M({ a = "ga-go", x = 0, y = 0, d = 0, from, children }: Move) {
  const style = { animationName: a, animationDelay: `${d}s`, "--x": `${x}px`, "--y": `${y}px`, ...(from ? { transformOrigin: from } : {}) } as CSSProperties;
  return (
    <g className={a === "ga-hide" ? "m m-before" : "m"} style={style}>
      {children}
    </g>
  );
}

function Word({ x, y, w, children, fill = "#fff", color = INK, size = 17 }: { x: number; y: number; w: number; children: string; fill?: string; color?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={32} rx={10} fill={fill} stroke={INK} strokeOpacity={0.14} strokeWidth={2} />
      <text x={x + w / 2} y={y + 16} fontSize={size} fontWeight={700} fill={color} textAnchor="middle" dominantBaseline="central">
        {children}
      </text>
    </g>
  );
}
const Slot = ({ x, y, w, h = 32 }: { x: number; y: number; w: number; h?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={10} fill="none" stroke={INK} strokeOpacity={0.25} strokeWidth={2} strokeDasharray="5 5" />
);
const Emoji = ({ x, y, size = 34, children }: { x: number; y: number; size?: number; children: string }) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" dominantBaseline="central">
    {children}
  </text>
);
const Tick = ({ x, y, r = 14 }: { x: number; y: number; r?: number }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={GREEN} />
    <path d={`M${x - r * 0.42} ${y} l${r * 0.32} ${r * 0.34} l${r * 0.56} ${-r * 0.66}`} fill="none" stroke="#fff" strokeWidth={r * 0.24} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Lens = ({ x, y }: { x: number; y: number }) => (
  <g>
    <line x1={x + 15} y1={y + 15} x2={x + 32} y2={y + 32} stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <circle cx={x} cy={y} r={20} fill="#fff" fillOpacity={0.35} stroke={INK} strokeWidth={5} />
  </g>
);

const ART: Record<TemplateId, ReactNode> = {
  // Words jump into the sentence.
  builder: (
    <>
      <Slot x={22} y={44} w={44} />
      <Slot x={74} y={44} w={70} />
      <Slot x={152} y={44} w={66} />
      <M x={120} y={62}><Word x={22} y={44} w={44} fill={BRAND} color="#fff">I</Word></M>
      <M x={-44} y={62} d={0.25}><Word x={74} y={44} w={70} fill={BRAND} color="#fff">love</Word></M>
      <M x={-62} y={62} d={0.5}><Word x={152} y={44} w={66} fill={BRAND} color="#fff">tea</Word></M>
    </>
  ),
  // Events take their places on the line.
  timeline: (
    <>
      <path d="M22 112 H212 M204 104 L214 112 L204 120" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {[56, 118, 180].map((x) => <circle key={x} cx={x} cy={112} r={7} fill={SUN} stroke={INK} strokeWidth={3} />)}
      <M x={124} y={-42}><Emoji x={56} y={78}>⏰</Emoji></M>
      <M x={-62} y={-42} d={0.25}><Emoji x={118} y={78}>☕</Emoji></M>
      <M x={-62} y={-42} d={0.5}><Emoji x={180} y={78}>🚌</Emoji></M>
    </>
  ),
  // The lens finds the mistake, it is put right.
  detective: (
    <>
      <rect x={24} y={34} width={192} height={88} rx={14} fill="#fff" stroke={INK} strokeOpacity={0.14} strokeWidth={2} />
      <text x={48} y={78} fontSize={22} fontWeight={700} fill={INK} dominantBaseline="central">She</text>
      <M a="ga-hide"><text x={100} y={78} fontSize={22} fontWeight={700} fill={RED} dominantBaseline="central" textDecoration="line-through">go</text></M>
      <M a="ga-show"><text x={96} y={78} fontSize={22} fontWeight={700} fill={GREEN} dominantBaseline="central">goes</text></M>
      <text x={156} y={78} fontSize={22} fontWeight={700} fill={INK} dominantBaseline="central">out</text>
      <M x={82} y={48}><Lens x={114} y={78} /></M>
    </>
  ),
  // Two cards open: a pair.
  pairs: (
    <>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i % 2 ? 126 : 46} y={i > 1 ? 84 : 16} width={68} height={60} rx={12} fill={AI} />)}
      {[0, 1, 2, 3].map((i) => <text key={i} x={i % 2 ? 160 : 80} y={i > 1 ? 114 : 46} fontSize={26} fontWeight={800} fill="#fff" fillOpacity={0.55} textAnchor="middle" dominantBaseline="central">?</text>)}
      <M a="ga-show">
        <rect x={46} y={16} width={68} height={60} rx={12} fill="#fff" stroke={GREEN} strokeWidth={4} />
        <Emoji x={80} y={47}>🐱</Emoji>
      </M>
      <M a="ga-show" d={0.4}>
        <rect x={126} y={84} width={68} height={60} rx={12} fill="#fff" stroke={GREEN} strokeWidth={4} />
        <text x={160} y={115} fontSize={22} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">cat</text>
      </M>
    </>
  ),
  // Yes or no, quickly.
  truefalse: (
    <>
      <Word x={56} y={24} w={128}>I am here</Word>
      <M a="ga-pulse"><Tick x={82} y={106} r={27} /></M>
      <M a="ga-pulse" d={2.2}>
        <circle cx={158} cy={106} r={27} fill={RED} />
        <path d="M148 96 L168 116 M168 96 L148 116" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </M>
    </>
  ),
  // Things fly into their baskets.
  sort: (
    <>
      <M x={64} y={-54}><Emoji x={68} y={82} size={30}>🍎</Emoji></M>
      <M x={-52} y={-54} d={0.5}><Emoji x={172} y={82} size={30}>🚗</Emoji></M>
      {[[68, "food", GREEN], [172, "cars", BRAND]].map(([x, label, c]) => (
        <g key={label as string}>
          <path d={`M${(x as number) - 44} 92 H${(x as number) + 44} L${(x as number) + 34} 144 H${(x as number) - 34} Z`} fill={c as string} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <text x={x as number} y={118} fontSize={17} fontWeight={700} fill="#fff" textAnchor="middle" dominantBaseline="central">{label as string}</text>
        </g>
      ))}
    </>
  ),
  // Letters make the word.
  spell: (
    <>
      <Emoji x={120} y={38} size={50}>🐶</Emoji>
      {["d", "o", "g"].map((l, i) => (
        <g key={l}>
          <Slot x={48 + i * 50} y={84} w={44} h={44} />
          <M x={[100, -50, -50][i]} y={-52} d={i * 0.25}>
            <rect x={48 + i * 50} y={84} width={44} height={44} rx={10} fill={SUN} stroke={INK} strokeWidth={2.5} />
            <text x={70 + i * 50} y={106} fontSize={26} fontWeight={800} fill={INK} textAnchor="middle" dominantBaseline="central">{l}</text>
          </M>
        </g>
      ))}
    </>
  ),
  // A word goes in, another one comes out.
  machine: (
    <>
      <path d="M10 118 H230" stroke={INK} strokeWidth={5} strokeLinecap="round" />
      <M x={-50}><Word x={56} y={82} w={46}>go</Word></M>
      <M x={-62} d={0.3}><Word x={172} y={82} w={60} fill={GREEN} color="#fff">went</Word></M>
      <rect x={76} y={30} width={88} height={92} rx={16} fill={BRAND} stroke={INK} strokeWidth={3} />
      <g className="m" style={{ animationName: "ga-spin", animationTimingFunction: "linear" }}>
        <circle cx={120} cy={74} r={20} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="10.5 5.2" />
        <circle cx={120} cy={74} r={15} fill="none" stroke="#fff" strokeWidth={6} />
      </g>
    </>
  ),
  // The missing word lands in the headline.
  headline: (
    <>
      <rect x={40} y={16} width={160} height={128} rx={8} fill="#fff" stroke={INK} strokeWidth={3} />
      <text x={120} y={38} fontSize={20} fontWeight={800} fill={INK} textAnchor="middle" dominantBaseline="central">NEWS</text>
      <path d="M54 54 H186" stroke={INK} strokeWidth={2} />
      <Emoji x={82} y={94} size={44}>🏆</Emoji>
      <path d="M118 74 H184 M118 124 H184 M54 132 H104" stroke={INK} strokeOpacity={0.2} strokeWidth={6} strokeLinecap="round" />
      <Slot x={116} y={84} w={70} h={28} />
      <M x={40} y={56}>
        <rect x={116} y={84} width={70} height={28} rx={9} fill={RED} />
        <text x={151} y={98} fontSize={16} fontWeight={700} fill="#fff" textAnchor="middle" dominantBaseline="central">is won</text>
      </M>
    </>
  ),
  // One falls and pushes the next.
  domino: (
    <>
      <path d="M20 126 H220" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <M key={i} a="ga-fall" d={i * 0.18} from="100% 100%">
          <rect x={38 + i * 34} y={56} width={20} height={68} rx={5} fill={[BRAND, AI, GREEN, SUN, RED][i]} stroke={INK} strokeWidth={2.5} />
          <circle cx={48 + i * 34} cy={74} r={3.5} fill="#fff" />
          <circle cx={48 + i * 34} cy={106} r={3.5} fill="#fff" />
        </M>
      ))}
      <Emoji x={24} y={34} size={26}>👉</Emoji>
    </>
  ),
  // Under the table → on the table.
  where: (
    <>
      <rect x={46} y={82} width={148} height={12} rx={4} fill="#B9774A" stroke={INK} strokeWidth={3} />
      <path d="M62 94 V144 M178 94 V144" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <M y={68}><Emoji x={120} y={58} size={46}>🐈</Emoji></M>
      <M a="ga-show"><Word x={176} y={20} w={48} fill={GREEN} color="#fff">on</Word></M>
      <M a="ga-hide"><Word x={164} y={20} w={66} size={16}>under</Word></M>
    </>
  ),
  // A time slides to its place on the ruler.
  ruler: (
    <>
      <rect x={20} y={92} width={200} height={42} rx={8} fill={SUN} stroke={INK} strokeWidth={3} />
      {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${36 + i * 17} 93 v${i % 5 ? 9 : 16}`} stroke={INK} strokeWidth={2.5} />)}
      {[["at", 53], ["on", 120], ["in", 187]].map(([l, x]) => <text key={l} x={x} y={122} fontSize={16} fontWeight={800} fill={INK} textAnchor="middle" dominantBaseline="central">{l}</text>)}
      <M x={134} y={-14}>
        <Emoji x={53} y={42} size={36}>🕒</Emoji>
        <path d="M45 68 L61 68 L53 82 Z" fill={RED} />
      </M>
    </>
  ),
  // Up the steps, one form at a time.
  ladder: (
    <>
      {["go", "went", "gone"].map((w, i) => (
        <g key={w}>
          <rect x={26 + i * 62} y={114 - i * 32} width={62} height={36 + i * 32} fill={[BRAND, AI, GREEN][i]} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
          <text x={57 + i * 62} y={132 - i * 32} fontSize={16} fontWeight={700} fill="#fff" textAnchor="middle" dominantBaseline="central">{w}</text>
        </g>
      ))}
      <M a="ga-climb"><Emoji x={57} y={94} size={34}>🐸</Emoji></M>
    </>
  ),
  // The lens wanders over the picture and finds the thing.
  scene: (
    <>
      <rect x={20} y={14} width={200} height={132} rx={14} fill="#CDEBFA" stroke={INK} strokeWidth={3} />
      <path d="M22 110 H218 V132 Q218 144 206 144 H34 Q22 144 22 132 Z" fill="#8FD08A" />
      <Emoji x={64} y={90} size={52}>🏠</Emoji>
      <Emoji x={176} y={88} size={48}>🌳</Emoji>
      <Emoji x={116} y={116} size={30}>🚲</Emoji>
      <Emoji x={128} y={36} size={26}>☁️</Emoji>
      <M a="ga-show"><circle cx={116} cy={116} r={23} fill="none" stroke={GREEN} strokeWidth={5} /></M>
      <M a="ga-look"><Lens x={162} y={74} /></M>
    </>
  ),
};

export const GameArt = ({ id, className }: { id: TemplateId; className?: string }) => (
  <svg viewBox="0 0 240 160" className={`game-art ${className ?? ""}`} aria-hidden fontFamily="inherit">
    {ART[id]}
  </svg>
);
