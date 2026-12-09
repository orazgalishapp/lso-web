import { line, O, Person, SKIN, SKIN2, type Art } from "./kit";
import { STREET_ART } from "./street";

/** Office — sizes match lib/games/scenes/office.ts. */
export const OFFICE_ART: Record<string, Art> = {
  window: STREET_ART.window,
  whiteboard: () => (
    <g>
      <rect x={2} y={2} width={216} height={128} rx={6} fill="#fff" {...line} strokeWidth={4} />
      <rect x={60} y={130} width={100} height={8} rx={3} fill="#B0BEC5" {...line} strokeWidth={2} />
      <path d="M20 110 L20 20 M20 110 L200 110" {...line} strokeWidth={2} />
      <path d="M30 96 L70 70 L110 82 L150 44 L190 30" fill="none" stroke="#1E88E5" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      {[40, 80, 120, 160].map((x, i) => (
        <rect key={x} x={x} y={110 - (i + 1) * 12} width={14} height={(i + 1) * 12} fill="#F4A261" opacity={0.6} />
      ))}
    </g>
  ),
  clock: STREET_ART.clock,
  calendar: () => (
    <g>
      <rect x={2} y={8} width={66} height={70} rx={4} fill="#fff" {...line} />
      <rect x={2} y={8} width={66} height={18} rx={4} fill="#E63946" {...line} />
      <circle cx={20} cy={8} r={3} fill={O} />
      <circle cx={50} cy={8} r={3} fill={O} />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={10 + (i % 4) * 14} y={34 + Math.floor(i / 4) * 13} width={9} height={8} rx={1} fill={i === 6 ? "#E63946" : "#CFD8DC"} />
      ))}
    </g>
  ),
  picture: () => (
    <g>
      <rect x={2} y={2} width={76} height={56} rx={3} fill="#B9875A" {...line} />
      <rect x={9} y={9} width={62} height={42} fill="#BFE3F5" />
      <path d="M9 51 L28 24 L40 38 L52 20 L71 51 Z" fill="#7B8FA1" />
      <path d="M28 24 L33 31 L24 31 Z M52 20 L58 29 L47 29 Z" fill="#fff" />
      <circle cx={62} cy={16} r={4} fill="#FFC93C" />
    </g>
  ),
  bookshelf: () => (
    <g>
      <rect x={2} y={2} width={136} height={226} rx={4} fill="#A1744C" {...line} strokeWidth={3} />
      {[58, 114, 170].map((y) => (
        <rect key={y} x={2} y={y} width={136} height={8} fill="#8D5A3B" {...line} strokeWidth={2} />
      ))}
      {[12, 66, 122, 178].map((y, row) =>
        ["#E63946", "#1E88E5", "#FFD23F", "#2A9D8F", "#9B5DE5", "#F4A261", "#E63946", "#457B9D"].slice(row, row + 6).map((c, i) => (
          <rect key={`${y}-${i}`} x={12 + i * 19} y={y + (i % 3) * 3} width={15} height={44 - (i % 3) * 3} rx={2} fill={c} {...line} strokeWidth={1.5} />
        )),
      )}
    </g>
  ),
  door: STREET_ART.door,
  umbrella: () => (
    <g>
      <path d="M15 4 L15 80 Q15 88 9 88 Q4 88 4 82" fill="none" {...line} strokeWidth={3} />
      <path d="M15 6 Q30 30 22 70 L8 70 Q0 30 15 6 Z" fill="#E63946" {...line} />
      <path d="M15 6 L15 70" {...line} strokeWidth={1.5} />
    </g>
  ),
  plant: () => (
    <g>
      <path d="M30 70 Q10 50 4 20 Q22 32 30 62 Q26 30 34 4 Q44 34 32 66 Q46 36 58 26 Q54 54 32 72" fill="#43A047" {...line} strokeWidth={2} />
      <path d="M12 70 L48 70 L42 108 L18 108 Z" fill="#ECEFF1" {...line} />
      <rect x={8} y={66} width={44} height={8} rx={2} fill="#CFD8DC" {...line} strokeWidth={2} />
    </g>
  ),
  "filing cabinet": () => (
    <g>
      <rect x={2} y={2} width={66} height={106} rx={4} fill="#B0BEC5" {...line} />
      {[8, 42, 76].map((y) => (
        <g key={y}>
          <rect x={8} y={y} width={54} height={28} rx={3} fill="#CFD8DC" {...line} strokeWidth={1.5} />
          <rect x={27} y={y + 8} width={16} height={5} rx={2} fill="#78909C" {...line} strokeWidth={1.2} />
        </g>
      ))}
    </g>
  ),
  printer: () => (
    <g>
      <rect x={20} y={2} width={60} height={16} fill="#fff" {...line} strokeWidth={2} />
      <rect x={2} y={14} width={96} height={38} rx={6} fill="#ECEFF1" {...line} />
      <rect x={18} y={40} width={64} height={6} rx={2} fill={O} />
      <circle cx={84} cy={24} r={3} fill="#4CAF50" />
      <rect x={22} y={44} width={56} height={14} fill="#fff" {...line} strokeWidth={1.5} />
    </g>
  ),
  desk: () => (
    <g>
      <rect x={10} y={14} width={110} height={104} rx={3} fill="#C9A47E" {...line} />
      <rect x={18} y={24} width={94} height={36} rx={3} fill="none" {...line} strokeWidth={1.5} />
      <rect x={18} y={68} width={94} height={40} rx={3} fill="none" {...line} strokeWidth={1.5} />
      <rect x={56} y={38} width={18} height={5} rx={2} fill="#8D5A3B" />
      <rect x={56} y={84} width={18} height={5} rx={2} fill="#8D5A3B" />
      <path d="M362 16 L364 118" {...line} strokeWidth={6} />
      <rect x={0} y={2} width={380} height={16} rx={3} fill="#D7B48A" {...line} />
    </g>
  ),
  computer: () => (
    <g>
      <rect x={45} y={74} width={20} height={14} fill="#90A4AE" {...line} strokeWidth={2} />
      <rect x={28} y={86} width={54} height={8} rx={3} fill="#90A4AE" {...line} strokeWidth={2} />
      <rect x={2} y={2} width={106} height={74} rx={6} fill="#37474F" {...line} />
      <rect x={9} y={9} width={92} height={60} rx={3} fill="#4FC3F7" />
      <rect x={16} y={18} width={40} height={6} rx={2} fill="#fff" />
      <rect x={16} y={30} width={70} height={4} rx={2} fill="#E1F5FE" />
      <rect x={16} y={38} width={60} height={4} rx={2} fill="#E1F5FE" />
    </g>
  ),
  keyboard: () => (
    <g>
      <rect x={2} y={2} width={86} height={11} rx={3} fill="#ECEFF1" {...line} strokeWidth={2} />
      {Array.from({ length: 10 }, (_, i) => (
        <rect key={i} x={7 + i * 8} y={5} width={5} height={4} rx={1} fill="#90A4AE" />
      ))}
    </g>
  ),
  mouse: () => (
    <g>
      <ellipse cx={11} cy={9} rx={9} ry={6} fill="#ECEFF1" {...line} strokeWidth={2} />
      <line x1={11} y1={3} x2={11} y2={8} {...line} strokeWidth={1.2} />
    </g>
  ),
  mug: () => (
    <g>
      <path d="M22 10 Q30 10 28 18 Q26 24 21 22" fill="none" {...line} strokeWidth={3} />
      <rect x={3} y={4} width={20} height={25} rx={3} fill="#FFD23F" {...line} />
    </g>
  ),
  laptop: () => (
    <g>
      <rect x={14} y={2} width={72} height={48} rx={4} fill="#546E7A" {...line} />
      <rect x={19} y={7} width={62} height={38} rx={2} fill="#A5D6A7" />
      <path d="M2 58 L14 50 L86 50 L98 58 Z" fill="#B0BEC5" {...line} />
    </g>
  ),
  lamp: () => (
    <g>
      <rect x={14} y={82} width={32} height={7} rx={3} fill="#2E7D32" {...line} strokeWidth={2} />
      <path d="M30 84 L22 46 L42 22" fill="none" stroke="#2E7D32" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 16 L54 6 L60 26 L42 30 Z" fill="#43A047" {...line} />
      <path d="M42 30 L60 26 L58 40 Z" fill="#FFF3B0" opacity={0.8} />
    </g>
  ),
  chair: () => (
    <g>
      <rect x={14} y={2} width={52} height={66} rx={14} fill="#37474F" {...line} />
      <rect x={6} y={70} width={68} height={16} rx={6} fill="#455A64" {...line} />
      <rect x={36} y={86} width={8} height={30} fill="#78909C" {...line} strokeWidth={1.5} />
      <path d="M40 116 L10 126 M40 116 L70 126 M40 116 L40 128" {...line} strokeWidth={4} />
      {[10, 40, 70].map((x) => (
        <circle key={x} cx={x} cy={132} r={5} fill={O} />
      ))}
    </g>
  ),
  "water cooler": () => (
    <g>
      <path d="M12 6 Q12 2 25 2 Q38 2 38 6 L40 40 Q40 46 25 46 Q10 46 10 40 Z" fill="#81D4FA" {...line} />
      <rect x={20} y={44} width={10} height={8} fill="#4FC3F7" {...line} strokeWidth={1.5} />
      <rect x={4} y={50} width={42} height={78} rx={5} fill="#ECEFF1" {...line} />
      <rect x={12} y={64} width={8} height={8} rx={2} fill="#E63946" />
      <rect x={30} y={64} width={8} height={8} rx={2} fill="#1E88E5" />
      <rect x={10} y={80} width={30} height={16} rx={3} fill="#B0BEC5" {...line} strokeWidth={1.5} />
    </g>
  ),
  man: () => <Person w={40} h={110} skin={SKIN} hair="#3E2723" top="#43A047" bottom="#37474F" />,
  woman: () => <Person w={40} h={105} skin={SKIN2} hair="#1B1B1B" top="#7E57C2" bottom={SKIN2} dress longHair />,
  bin: () => (
    <g>
      <path d="M3 4 L33 4 L29 44 L7 44 Z" fill="#78909C" {...line} />
      <path d="M10 10 L12 38 M18 10 L18 38 M26 10 L24 38" {...line} strokeWidth={1.2} />
      <path d="M12 4 Q14 -2 20 2" fill="#fff" {...line} strokeWidth={1.5} />
    </g>
  ),
  bag: () => (
    <g>
      <path d="M18 18 Q18 2 30 2 Q42 2 42 18" fill="none" {...line} strokeWidth={4} />
      <rect x={2} y={16} width={56} height={38} rx={8} fill="#8D5A3B" {...line} />
      <rect x={24} y={28} width={12} height={8} rx={2} fill="#FFD23F" {...line} strokeWidth={1.5} />
    </g>
  ),
  box: () => (
    <g>
      <rect x={2} y={12} width={86} height={50} rx={2} fill="#D7A86E" {...line} />
      <path d="M2 12 L12 2 L78 2 L88 12" fill="#E6BC85" {...line} />
      <rect x={38} y={12} width={14} height={50} fill="#C69C6D" />
      <path d="M14 30 L30 30 M14 36 L26 36" {...line} strokeWidth={1.5} />
    </g>
  ),
};

export const OfficeBackground: Art = () => (
  <g>
    <rect x={0} y={0} width={1000} height={420} fill="#E3EEF7" />
    <rect x={0} y={410} width={1000} height={12} fill="#B0BEC5" />
    <rect x={0} y={420} width={1000} height={220} fill="#CBB59A" />
    {Array.from({ length: 6 }, (_, i) => (
      <line key={i} x1={0} y1={455 + i * 36} x2={1000} y2={455 + i * 36} stroke="#B89F80" strokeWidth={2} />
    ))}
    {Array.from({ length: 12 }, (_, i) => (
      <line key={`v${i}`} x1={(i * 173) % 1000} y1={420 + (i % 6) * 36} x2={(i * 173) % 1000} y2={455 + (i % 6) * 36} stroke="#B89F80" strokeWidth={2} />
    ))}
    {/* rug */}
    <rect x={200} y={500} width={400} height={110} rx={14} fill="#9FB8D0" opacity={0.35} />
  </g>
);
