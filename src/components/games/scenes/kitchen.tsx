import { line, O, type Art } from "./kit";
import { STREET_ART } from "./street";

/** Kitchen — sizes match lib/games/scenes/kitchen.ts. */
export const KITCHEN_ART: Record<string, Art> = {
  cupboard: () => (
    <g>
      <rect x={2} y={2} width={116} height={106} rx={6} fill="#9ED8C5" {...line} />
      <line x1={60} y1={2} x2={60} y2={108} {...line} />
      <rect x={10} y={10} width={42} height={90} rx={4} fill="none" {...line} strokeWidth={1.5} />
      <rect x={68} y={10} width={42} height={90} rx={4} fill="none" {...line} strokeWidth={1.5} />
      <rect x={48} y={70} width={5} height={20} rx={2} fill="#F4F4F4" {...line} strokeWidth={1.5} />
      <rect x={67} y={70} width={5} height={20} rx={2} fill="#F4F4F4" {...line} strokeWidth={1.5} />
    </g>
  ),
  window: STREET_ART.window,
  plant: () => (
    <g>
      <path d="M25 40 Q8 30 6 14 Q20 18 25 36 Q24 14 34 2 Q40 20 27 38 Q38 22 48 22 Q44 36 26 42" fill="#4CAF50" {...line} strokeWidth={2} />
      <path d="M10 44 L40 44 L35 68 L15 68 Z" fill="#E07B39" {...line} />
      <rect x={7} y={40} width={36} height={7} rx={2} fill="#C96A2E" {...line} strokeWidth={2} />
    </g>
  ),
  lamp: () => (
    <g>
      <line x1={40} y1={0} x2={40} y2={40} {...line} />
      <ellipse cx={40} cy={80} rx={16} ry={8} fill="#FFF3B0" opacity={0.9} />
      <path d="M14 70 Q14 40 40 40 Q66 40 66 70 Z" fill="#F4A261" {...line} />
      <rect x={10} y={68} width={60} height={6} rx={3} fill="#E07B39" {...line} strokeWidth={2} />
    </g>
  ),
  clock: STREET_ART.clock,
  shelf: () => (
    <g>
      <rect x={0} y={2} width={180} height={10} rx={2} fill="#B9875A" {...line} />
      <path d="M20 12 L30 20 M160 12 L150 20" {...line} strokeWidth={3} />
    </g>
  ),
  jar: () => (
    <g>
      <rect x={5} y={1} width={20} height={7} rx={2} fill="#E63946" {...line} strokeWidth={2} />
      <rect x={2} y={8} width={26} height={31} rx={5} fill="#E3F2FD" {...line} />
      <rect x={5} y={20} width={20} height={17} rx={3} fill="#F4A261" opacity={0.8} />
    </g>
  ),
  milk: () => (
    <g>
      <rect x={8} y={1} width={10} height={6} rx={1} fill="#1E88E5" {...line} strokeWidth={2} />
      <path d="M8 7 L18 7 L18 12 L24 18 L24 48 L2 48 L2 18 L8 12 Z" fill="#fff" {...line} />
      <rect x={2} y={24} width={22} height={12} fill="#90CAF9" />
      <text x={13} y={33.5} textAnchor="middle" fontSize={7} fontWeight={800} fill="#0D47A1" fontFamily="system-ui, sans-serif">
        MILK
      </text>
    </g>
  ),
  microwave: () => (
    <g>
      <rect x={2} y={2} width={96} height={56} rx={6} fill="#EDEFF2" {...line} />
      <rect x={10} y={10} width={58} height={40} rx={4} fill="#37474F" {...line} strokeWidth={2} />
      <rect x={76} y={10} width={16} height={10} rx={2} fill="#80DEEA" />
      {[26, 34, 42].map((y) => (
        <circle key={y} cx={84} cy={y} r={2.5} fill={O} />
      ))}
    </g>
  ),
  toaster: () => (
    <g>
      <rect x={12} y={2} width={14} height={12} rx={2} fill="#E9C46A" {...line} strokeWidth={2} />
      <rect x={32} y={2} width={14} height={12} rx={2} fill="#E9C46A" {...line} strokeWidth={2} />
      <rect x={2} y={10} width={56} height={34} rx={10} fill="#CFD8DC" {...line} />
      <rect x={50} y={20} width={8} height={4} rx={1} fill={O} />
    </g>
  ),
  kettle: () => (
    <g>
      <path d="M40 18 Q50 14 48 4 Q44 10 40 12" fill="#E63946" {...line} strokeWidth={2} />
      <path d="M8 52 L12 16 Q25 8 38 16 L42 52 Z" fill="#E63946" {...line} />
      <path d="M12 18 Q4 22 4 34 Q4 44 9 46" fill="none" {...line} strokeWidth={3} />
      <rect x={20} y={8} width={10} height={5} rx={2} fill={O} />
      <rect x={6} y={50} width={38} height={5} rx={2} fill="#37474F" />
    </g>
  ),
  tap: () => (
    <g>
      <path d="M16 48 L16 14 Q16 4 26 4 L36 4 Q38 4 38 8 L38 16" fill="none" stroke="#B0BEC5" strokeWidth={6} strokeLinecap="round" />
      <path d="M16 48 L16 14 Q16 4 26 4 L36 4 Q38 4 38 8 L38 16" fill="none" {...line} strokeWidth={1.2} />
      <rect x={8} y={26} width={16} height={6} rx={3} fill="#90A4AE" {...line} strokeWidth={1.5} />
      <path d="M38 20 L38 26" stroke="#4FC3F7" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  sink: () => (
    <g>
      <rect x={2} y={2} width={126} height={18} rx={6} fill="#B0BEC5" {...line} />
      <rect x={12} y={6} width={106} height={10} rx={5} fill="#78909C" />
      <circle cx={65} cy={11} r={2.5} fill={O} />
    </g>
  ),
  "cutting board": () => (
    <g>
      <rect x={1} y={2} width={64} height={10} rx={4} fill="#D7A86E" {...line} strokeWidth={2} />
      <circle cx={68} cy={7} r={4} fill="#D7A86E" {...line} strokeWidth={2} />
    </g>
  ),
  carrot: () => (
    <g>
      <path d="M8 7 Q2 2 0 4 M8 7 Q2 10 1 12" fill="none" stroke="#2E7D32" strokeWidth={2.5} strokeLinecap="round" />
      <path d="M8 3 Q30 3 43 7 Q30 11 8 11 Z" fill="#FF8C1A" {...line} strokeWidth={2} />
    </g>
  ),
  cooker: () => (
    <g>
      <rect x={2} y={10} width={146} height={138} rx={4} fill="#F5F5F5" {...line} strokeWidth={3} />
      <rect x={0} y={0} width={150} height={14} rx={3} fill="#424242" {...line} />
      {[30, 75, 120].map((x) => (
        <circle key={x} cx={x} cy={28} r={5} fill="#BDBDBD" {...line} strokeWidth={1.5} />
      ))}
      <rect x={14} y={50} width={122} height={6} rx={3} fill="#9E9E9E" {...line} strokeWidth={1.5} />
      <rect x={20} y={64} width={110} height={70} rx={6} fill="#37474F" {...line} />
      <rect x={30} y={74} width={90} height={50} rx={4} fill="#FFB74D" opacity={0.35} />
    </g>
  ),
  "frying pan": () => (
    <g>
      <rect x={52} y={8} width={28} height={6} rx={3} fill="#5D4037" {...line} strokeWidth={2} />
      <path d="M2 6 L54 6 L50 20 L6 20 Z" fill="#263238" {...line} />
    </g>
  ),
  saucepan: () => (
    <g>
      <rect x={20} y={1} width={14} height={6} rx={2} fill={O} />
      <path d="M8 8 L46 8 L44 38 L10 38 Z" fill="#1E88E5" {...line} />
      <rect x={4} y={5} width={46} height={6} rx={3} fill="#1565C0" {...line} strokeWidth={2} />
      <rect x={0} y={14} width={8} height={5} rx={2} fill={O} />
      <rect x={46} y={14} width={9} height={5} rx={2} fill={O} />
    </g>
  ),
  towel: () => (
    <g>
      <rect x={1} y={2} width={32} height={46} rx={3} fill="#fff" {...line} />
      {[12, 22, 32].map((y) => (
        <rect key={y} x={1} y={y} width={32} height={4} fill="#E63946" />
      ))}
    </g>
  ),
  fridge: () => (
    <g>
      <rect x={2} y={2} width={126} height={286} rx={12} fill="#F5F7FA" {...line} strokeWidth={3} />
      <line x1={2} y1={100} x2={128} y2={100} {...line} strokeWidth={3} />
      <rect x={110} y={30} width={7} height={50} rx={3} fill="#B0BEC5" {...line} strokeWidth={1.5} />
      <rect x={110} y={120} width={7} height={70} rx={3} fill="#B0BEC5" {...line} strokeWidth={1.5} />
      <circle cx={30} cy={40} r={7} fill="#FFD23F" {...line} strokeWidth={1.5} />
      <rect x={42} y={128} width={34} height={24} rx={2} fill="#fff" {...line} strokeWidth={1.5} />
      <path d="M48 136 L70 136 M48 143 L64 143" {...line} strokeWidth={1.2} />
    </g>
  ),
  bin: () => (
    <g>
      <path d="M4 12 L36 12 L32 54 L8 54 Z" fill="#90A4AE" {...line} />
      <rect x={1} y={5} width={38} height={9} rx={3} fill="#78909C" {...line} />
      <rect x={14} y={1} width={12} height={5} rx={2} fill={O} />
    </g>
  ),
  broom: () => (
    <g>
      <line x1={20} y1={2} x2={14} y2={108} stroke="#B9875A" strokeWidth={5} strokeLinecap="round" />
      <path d="M4 148 L8 108 L22 108 L28 148 Z" fill="#E9C46A" {...line} />
      <path d="M10 118 L8 146 M15 118 L15 146 M20 118 L22 146" {...line} strokeWidth={1.2} />
    </g>
  ),
  table: () => (
    <g>
      <path d="M22 16 L26 108 M258 16 L254 108" {...line} strokeWidth={7} stroke="#8D5A3B" />
      <path d="M22 16 L26 108 M258 16 L254 108" fill="none" {...line} strokeWidth={1} />
      <rect x={0} y={2} width={280} height={16} rx={4} fill="#B9875A" {...line} />
    </g>
  ),
  chair: () => (
    <g>
      <rect x={10} y={2} width={50} height={62} rx={8} fill="#E07B39" {...line} />
      <path d="M20 14 L20 54 M35 14 L35 54 M50 14 L50 54" {...line} strokeWidth={1.5} />
      <path d="M8 74 L6 128 M62 74 L64 128 M18 74 L20 116 M52 74 L50 116" {...line} strokeWidth={4} />
      <rect x={2} y={62} width={66} height={12} rx={4} fill="#C96A2E" {...line} />
    </g>
  ),
  plate: () => <ellipse cx={30} cy={6} rx={28} ry={5} fill="#fff" {...line} strokeWidth={2} />,
  apple: () => (
    <g>
      <path d="M12 6 Q12 1 15 0" fill="none" {...line} strokeWidth={2} />
      <path d="M14 4 Q20 0 22 4 Q18 6 14 4" fill="#4CAF50" />
      <path d="M12 7 Q4 3 2 12 Q2 24 12 25 Q22 24 22 12 Q20 3 12 7 Z" fill="#E63946" {...line} strokeWidth={2} />
    </g>
  ),
  knife: () => (
    <g>
      <rect x={28} y={2} width={16} height={7} rx={3} fill="#5D4037" {...line} strokeWidth={1.5} />
      <path d="M1 5 Q2 2 8 2 L28 2 L28 8 L4 8 Z" fill="#CFD8DC" {...line} strokeWidth={1.5} />
    </g>
  ),
  bowl: () => (
    <g>
      <path d="M2 4 L48 4 Q46 24 25 24 Q4 24 2 4 Z" fill="#42A5F5" {...line} />
      <ellipse cx={25} cy={4} rx={23} ry={3} fill="#FFF3C4" {...line} strokeWidth={1.5} />
      <path d="M10 13 Q25 17 40 13" fill="none" stroke="#fff" strokeWidth={2} />
    </g>
  ),
  cup: () => (
    <g>
      <path d="M22 10 Q32 10 30 18 Q28 24 21 22" fill="none" {...line} strokeWidth={3} />
      <path d="M2 4 L24 4 L21 28 L5 28 Z" fill="#F15BB5" {...line} />
      <path d="M8 0 Q10 -2 8 -4" fill="none" stroke="#B0BEC5" strokeWidth={1.5} />
    </g>
  ),
  teapot: () => (
    <g>
      <path d="M46 24 Q56 18 58 8 Q52 12 48 16" fill="#00AEEF" {...line} strokeWidth={2} />
      <path d="M12 22 Q2 22 4 32 Q6 42 14 40" fill="none" {...line} strokeWidth={3} />
      <ellipse cx={30} cy={32} rx={20} ry={17} fill="#00AEEF" {...line} />
      <rect x={18} y={11} width={24} height={6} rx={3} fill="#0288D1" {...line} strokeWidth={2} />
      <circle cx={30} cy={9} r={3} fill="#FFD23F" {...line} strokeWidth={1.5} />
      <path d="M16 32 Q30 24 44 32" fill="none" stroke="#FFD23F" strokeWidth={3} />
      <circle cx={30} cy={38} r={3} fill="#fff" />
    </g>
  ),
  cat: () => (
    <g>
      <path d="M40 34 Q52 28 46 14" fill="none" stroke="#90A4AE" strokeWidth={5} strokeLinecap="round" />
      <ellipse cx={28} cy={30} rx={15} ry={10} fill="#90A4AE" {...line} />
      <path d="M8 8 L10 0 L16 6 M22 6 L28 0 L28 9" fill="#90A4AE" {...line} />
      <circle cx={18} cy={14} r={10} fill="#90A4AE" {...line} />
      <circle cx={14} cy={13} r={1.5} fill={O} />
      <circle cx={22} cy={13} r={1.5} fill={O} />
      <path d="M16 18 L18 19 L20 18" fill="none" {...line} strokeWidth={1.2} />
    </g>
  ),
};

export const KitchenBackground: Art = () => (
  <g>
    <rect x={0} y={0} width={1000} height={440} fill="#FDF1D3" />
    {/* tiles behind the worktop */}
    <rect x={0} y={200} width={470} height={130} fill="#DCEFF5" />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={`v${i}`} x1={i * 40} y1={200} x2={i * 40} y2={330} stroke="#B8DCE8" strokeWidth={2} />
    ))}
    {[240, 280].map((y) => (
      <line key={y} x1={0} y1={y} x2={470} y2={y} stroke="#B8DCE8" strokeWidth={2} />
    ))}
    {/* windowsill */}
    <rect x={290} y={166} width={160} height={10} rx={2} fill="#E9E4DA" {...line} strokeWidth={2} />
    {/* worktop and lower cupboards */}
    <rect x={0} y={344} width={470} height={96} fill="#9ED8C5" {...line} />
    {[0, 117, 234, 351].map((x) => (
      <g key={x}>
        <rect x={x + 8} y={352} width={102} height={80} rx={4} fill="none" {...line} strokeWidth={1.5} />
        <rect x={x + 50} y={360} width={18} height={5} rx={2} fill="#F4F4F4" {...line} strokeWidth={1.2} />
      </g>
    ))}
    <rect x={0} y={330} width={470} height={14} rx={2} fill="#C69C6D" {...line} />
    {/* floor */}
    <rect x={0} y={440} width={1000} height={200} fill="#F3E3C3" />
    {Array.from({ length: 20 }, (_, c) =>
      Array.from({ length: 4 }, (_, r) => ((c + r) % 2 ? <rect key={`${c}-${r}`} x={c * 50} y={440 + r * 50} width={50} height={50} fill="#E6CFA3" /> : null)),
    )}
    <rect x={0} y={436} width={1000} height={6} fill="#D7C29A" />
  </g>
);
