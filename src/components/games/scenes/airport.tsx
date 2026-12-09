import { line, O, Person, SKIN, SKIN2, type Art } from "./kit";
import { STREET_ART } from "./street";

const FLIGHTS = [
  ["ALMATY", "10:25", "A1"],
  ["ASTANA", "11:40", "B3"],
  ["DUBAI", "12:15", "C2"],
  ["ISTANBUL", "14:00", "A4"],
];

/** Airport — sizes match lib/games/scenes/airport.ts. */
export const AIRPORT_ART: Record<string, Art> = {
  cloud: STREET_ART.cloud,
  plane: () => (
    <g>
      <path d="M200 40 L232 6 L250 6 L236 44 Z" fill="#E63946" {...line} />
      <path d="M118 52 L70 86 L96 86 L160 54 Z" fill="#DCE6F0" {...line} />
      <path d="M8 50 Q8 34 34 32 L230 32 Q256 36 256 48 Q254 60 230 62 L30 62 Q8 62 8 50 Z" fill="#fff" {...line} strokeWidth={3} />
      <path d="M12 46 Q16 38 30 38 L30 46 Z" fill="#37474F" />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={52 + i * 14} cy={44} r={3} fill="#4FC3F7" />
      ))}
      <rect x={30} y={54} width={200} height={4} fill="#00AEEF" />
      <path d="M118 46 L80 20 L100 20 L150 46 Z" fill="#DCE6F0" {...line} />
      <circle cx={70} cy={70} r={5} fill={O} />
      <circle cx={200} cy={70} r={5} fill={O} />
      <path d="M70 62 L70 66 M200 62 L200 66" {...line} />
    </g>
  ),
  "control tower": () => (
    <g>
      <path d="M24 60 L46 60 L52 188 L18 188 Z" fill="#ECEFF1" {...line} />
      <path d="M6 30 L64 30 L56 60 L14 60 Z" fill="#4FC3F7" {...line} />
      <path d="M20 30 L20 60 M35 30 L35 60 M50 30 L50 60" {...line} strokeWidth={1.5} />
      <rect x={2} y={22} width={66} height={10} rx={3} fill="#546E7A" {...line} />
      <line x1={35} y1={22} x2={35} y2={4} {...line} />
      <circle cx={35} cy={4} r={3} fill="#E63946" />
    </g>
  ),
  camera: () => (
    <g>
      <rect x={2} y={2} width={8} height={18} fill="#78909C" {...line} strokeWidth={1.5} />
      <path d="M8 12 L38 8 L42 22 L12 26 Z" fill="#ECEFF1" {...line} strokeWidth={2} />
      <circle cx={38} cy={16} r={3} fill={O} />
      <circle cx={16} cy={18} r={2} fill="#E63946" />
    </g>
  ),
  "departures board": () => (
    <g>
      <rect x={2} y={2} width={296} height={116} rx={6} fill="#263238" {...line} strokeWidth={3} />
      <text x={16} y={24} fontSize={14} fontWeight={800} fill="#fff" fontFamily="system-ui, sans-serif" letterSpacing={2}>
        DEPARTURES ✈
      </text>
      {FLIGHTS.map(([city, time, gate], i) => (
        <g key={city} fontFamily="ui-monospace, monospace" fontSize={14} fontWeight={700} fill="#FFD23F">
          <text x={16} y={48 + i * 20}>{city}</text>
          <text x={156} y={48 + i * 20}>{time}</text>
          <text x={240} y={48 + i * 20}>{gate}</text>
        </g>
      ))}
    </g>
  ),
  clock: STREET_ART.clock,
  "exit sign": () => (
    <g>
      <rect x={2} y={2} width={86} height={32} rx={4} fill="#2E7D32" {...line} />
      <text x={34} y={24} textAnchor="middle" fontSize={16} fontWeight={800} fill="#fff" fontFamily="system-ui, sans-serif">
        EXIT
      </text>
      <path d="M62 18 L80 18 M74 12 L80 18 L74 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  "toilet sign": () => (
    <g>
      <rect x={2} y={2} width={52} height={52} rx={6} fill="#1E88E5" {...line} />
      <line x1={28} y1={10} x2={28} y2={46} stroke="#fff" strokeWidth={1.5} />
      <circle cx={16} cy={14} r={4} fill="#fff" />
      <rect x={11} y={20} width={10} height={14} rx={2} fill="#fff" />
      <path d="M13 34 L13 46 M19 34 L19 46" stroke="#fff" strokeWidth={3} />
      <circle cx={40} cy={14} r={4} fill="#fff" />
      <path d="M34 36 L46 36 L42 20 L38 20 Z" fill="#fff" />
      <path d="M38 36 L38 46 M42 36 L42 46" stroke="#fff" strokeWidth={3} />
    </g>
  ),
  "check-in desk": () => (
    <g>
      <rect x={2} y={8} width={246} height={100} rx={4} fill="#ECEFF1" {...line} strokeWidth={3} />
      <rect x={0} y={0} width={250} height={12} rx={3} fill="#90A4AE" {...line} />
      <rect x={20} y={30} width={210} height={30} rx={4} fill="#1E88E5" />
      <text x={125} y={51} textAnchor="middle" fontSize={16} fontWeight={800} fill="#fff" fontFamily="system-ui, sans-serif" letterSpacing={2}>
        CHECK-IN
      </text>
      <rect x={180} y={76} width={60} height={26} rx={2} fill="#B0BEC5" {...line} strokeWidth={1.5} />
    </g>
  ),
  passport: () => (
    <g>
      <rect x={2} y={2} width={26} height={36} rx={3} fill="#8E1B2C" {...line} strokeWidth={2} />
      <circle cx={15} cy={16} r={6} fill="none" stroke="#FFD23F" strokeWidth={1.5} />
      <rect x={8} y={28} width={14} height={2} fill="#FFD23F" />
    </g>
  ),
  ticket: () => (
    <g>
      <rect x={2} y={2} width={48} height={22} rx={3} fill="#fff" {...line} strokeWidth={2} />
      <line x1={36} y1={2} x2={36} y2={24} stroke={O} strokeWidth={1.2} strokeDasharray="2 2" />
      <path d="M8 9 L28 9 M8 15 L22 15" stroke="#1E88E5" strokeWidth={2} />
      <path d="M40 10 L46 13 L40 16 Z" fill="#E63946" />
    </g>
  ),
  plant: () => (
    <g>
      <path d="M30 70 Q10 50 4 20 Q22 32 30 62 Q26 30 34 4 Q44 34 32 66 Q46 36 58 26 Q54 54 32 72" fill="#43A047" {...line} strokeWidth={2} />
      <path d="M12 70 L48 70 L42 108 L18 108 Z" fill="#8D6E63" {...line} />
      <rect x={8} y={66} width={44} height={8} rx={2} fill="#6D4C41" {...line} strokeWidth={2} />
    </g>
  ),
  bin: () => (
    <g>
      <rect x={3} y={8} width={30} height={36} rx={4} fill="#546E7A" {...line} />
      <path d="M3 10 Q18 -4 33 10" fill="#78909C" {...line} />
      <rect x={10} y={18} width={16} height={4} rx={2} fill={O} />
    </g>
  ),
  seats: () => (
    <g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={6 + i * 53} y={2} width={46} height={42} rx={10} fill="#1E88E5" {...line} />
          <rect x={4 + i * 53} y={40} width={50} height={14} rx={5} fill="#1565C0" {...line} />
        </g>
      ))}
      <rect x={4} y={54} width={212} height={6} fill="#90A4AE" {...line} strokeWidth={1.5} />
      <path d="M20 60 L16 78 M200 60 L204 78 M110 60 L110 78" {...line} strokeWidth={4} />
    </g>
  ),
  backpack: () => (
    <g>
      <path d="M12 10 Q12 2 20 2 Q28 2 28 10" fill="none" {...line} strokeWidth={3} />
      <rect x={4} y={8} width={32} height={36} rx={10} fill="#FF8C1A" {...line} />
      <rect x={10} y={24} width={20} height={14} rx={4} fill="#FFB74D" {...line} strokeWidth={1.5} />
    </g>
  ),
  man: () => <Person w={40} h={110} skin={SKIN} hair="#5D4037" top="#78909C" bottom="#37474F" />,
  suitcase: () => (
    <g>
      <path d="M18 10 L18 2 L32 2 L32 10" fill="none" {...line} strokeWidth={3} />
      <rect x={4} y={10} width={42} height={44} rx={6} fill="#9B5DE5" {...line} />
      <path d="M16 14 L16 50 M34 14 L34 50" stroke="#7B3FC4" strokeWidth={3} />
      <circle cx={12} cy={58} r={3.5} fill={O} />
      <circle cx={38} cy={58} r={3.5} fill={O} />
    </g>
  ),
  pilot: () => <Person w={40} h={110} skin={SKIN2} hair="#1B1B1B" top="#1D3557" bottom="#1D3557" cap="#1D3557" />,
  boy: () => <Person w={34} h={85} skin={SKIN} hair="#4E342E" top="#FFD23F" bottom="#1E88E5" />,
  "flight attendant": () => <Person w={40} h={105} skin={SKIN} hair="#3E2723" top="#D62828" bottom={SKIN} dress cap="#D62828" />,
  trolley: () => (
    <g>
      <path d="M100 2 L96 62" {...line} strokeWidth={4} />
      <path d="M88 2 L106 2" {...line} strokeWidth={5} />
      <rect x={4} y={50} width={96} height={12} rx={3} fill="#B0BEC5" {...line} />
      <circle cx={18} cy={70} r={8} fill={O} />
      <circle cx={86} cy={70} r={8} fill={O} />
      <circle cx={18} cy={70} r={3} fill="#CFD8DC" />
      <circle cx={86} cy={70} r={3} fill="#CFD8DC" />
    </g>
  ),
  "wet floor sign": () => (
    <g>
      <path d="M20 2 L38 58 L2 58 Z" fill="#FFD23F" {...line} />
      <path d="M20 18 L20 36" stroke={O} strokeWidth={4} strokeLinecap="round" />
      <circle cx={20} cy={44} r={2.5} fill={O} />
    </g>
  ),
};

export const AirportBackground: Art = () => (
  <g>
    <rect x={0} y={0} width={1000} height={400} fill="#EEF3F7" />
    {/* the big window: sky, grass, runway */}
    <rect x={20} y={50} width={500} height={270} fill="#BFE3F5" />
    <rect x={20} y={240} width={500} height={80} fill="#A6DB8E" />
    <rect x={20} y={262} width={500} height={40} fill="#78808C" />
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={30 + i * 64} y={280} width={34} height={4} fill="#fff" />
    ))}
    <rect x={20} y={50} width={500} height={270} fill="none" stroke="#546E7A" strokeWidth={8} />
    <path d="M60 90 L120 60 M70 140 L170 90" stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    {/* floor */}
    <rect x={0} y={396} width={1000} height={8} fill="#B0BEC5" />
    <rect x={0} y={404} width={1000} height={236} fill="#D9DDE2" />
    {Array.from({ length: 11 }, (_, i) => (
      <line key={i} x1={i * 100} y1={404} x2={i * 100 - 60} y2={640} stroke="#C5CAD1" strokeWidth={2} />
    ))}
    {[470, 550].map((y) => (
      <line key={y} x1={0} y1={y} x2={1000} y2={y} stroke="#C5CAD1" strokeWidth={2} />
    ))}
  </g>
);
