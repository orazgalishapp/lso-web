import { line, O, Person, SKIN, SKIN2, type Art } from "./kit";

export const STREET_ART: Record<string, Art> = {
  sun: () => (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={35 + Math.cos(a) * 26} y1={35 + Math.sin(a) * 26} x2={35 + Math.cos(a) * 33} y2={35 + Math.sin(a) * 33} stroke="#F4A100" strokeWidth={4} strokeLinecap="round" />;
      })}
      <circle cx={35} cy={35} r={21} fill="#FFC93C" {...line} />
    </g>
  ),
  "hot-air balloon": () => (
    <g>
      <line x1={14} y1={50} x2={22} y2={64} {...line} />
      <line x1={46} y1={50} x2={38} y2={64} {...line} />
      <ellipse cx={30} cy={28} rx={26} ry={28} fill="#EF476F" {...line} />
      <ellipse cx={30} cy={28} rx={10} ry={28} fill="#FFD166" {...line} />
      <rect x={20} y={63} width={20} height={15} rx={2} fill="#B5835A" {...line} />
    </g>
  ),
  plane: () => (
    <g>
      <path d="M30 14 L46 2 L52 2 L42 15 Z" fill="#DCE6F0" {...line} />
      <path d="M8 8 L14 8 L18 14 L6 14 Z" fill="#DCE6F0" {...line} />
      <path d="M4 15 Q4 10 12 10 L60 10 Q68 12 68 16 Q66 20 58 20 L10 20 Q4 20 4 15 Z" fill="#fff" {...line} />
      <path d="M30 18 L44 28 L50 28 L42 18 Z" fill="#DCE6F0" {...line} />
      {[22, 30, 38, 46].map((x) => <circle key={x} cx={x} cy={14} r={1.6} fill="#5DADE2" />)}
    </g>
  ),
  cloud: () => (
    <g fill="#fff" stroke="#C9DFEC" strokeWidth={2.5}>
      <path d="M18 46 Q2 46 4 34 Q6 24 20 26 Q22 8 42 10 Q56 0 72 12 Q92 6 98 22 Q118 22 116 36 Q114 46 100 46 Z" />
    </g>
  ),
  bird: () => <path d="M2 14 Q10 2 20 13 Q30 2 38 14" fill="none" {...line} strokeWidth={3} />,
  kite: () => (
    <g>
      <path d="M25 46 Q20 52 26 54 Q32 56 25 60" fill="none" {...line} strokeWidth={2} />
      <path d="M25 0 L48 22 L25 46 L2 22 Z" fill="#06D6A0" {...line} />
      <path d="M25 0 L25 46 M2 22 L48 22" {...line} strokeWidth={1.5} />
      <path d="M25 0 L48 22 L25 22 Z" fill="#FFD166" {...line} strokeWidth={1.5} />
    </g>
  ),
  flag: () => (
    <g>
      <line x1={5} y1={2} x2={5} y2={60} {...line} strokeWidth={3} />
      <path d="M6 5 Q18 0 28 6 Q38 12 48 6 L48 32 Q38 38 28 32 Q18 26 6 31 Z" fill="#00AEEF" {...line} />
      <circle cx={27} cy={18} r={6} fill="#FFD23F" />
    </g>
  ),
  clock: () => (
    <g>
      <circle cx={35} cy={35} r={32} fill="#FFFDF5" {...line} strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return <line key={i} x1={35 + Math.cos(a) * 24} y1={35 + Math.sin(a) * 24} x2={35 + Math.cos(a) * 28} y2={35 + Math.sin(a) * 28} {...line} strokeWidth={2} />;
      })}
      <line x1={35} y1={35} x2={35} y2={15} {...line} strokeWidth={3} />
      <line x1={35} y1={35} x2={49} y2={41} {...line} strokeWidth={3} />
      <circle cx={35} cy={35} r={3} fill={O} />
    </g>
  ),
  sign: () => (
    <g>
      <rect x={2} y={2} width={156} height={41} rx={8} fill="#FFF3C4" {...line} />
      <text x={80} y={31} textAnchor="middle" fontSize={24} fontWeight={800} fill="#C0392B" fontFamily="system-ui, sans-serif" letterSpacing={3}>
        BAKERY
      </text>
    </g>
  ),
  awning: () => (
    <g>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <rect x={i * 30} y={0} width={30} height={28} fill={i % 2 ? "#fff" : "#E63946"} />
          <path d={`M${i * 30} 28 Q${i * 30 + 15} 42 ${i * 30 + 30} 28 Z`} fill={i % 2 ? "#fff" : "#E63946"} {...line} strokeWidth={2} />
        </g>
      ))}
      <rect x={0} y={0} width={240} height={28} fill="none" {...line} />
    </g>
  ),
  window: () => (
    <g>
      <rect x={2} y={2} width={66} height={60} rx={4} fill="#CDEBFA" {...line} strokeWidth={3} />
      <path d="M35 2 L35 62 M2 32 L68 32" {...line} />
      <path d="M10 12 L20 22 M44 10 L56 22" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
    </g>
  ),
  door: () => (
    <g>
      <path d="M2 90 L2 14 Q2 2 14 2 L46 2 Q58 2 58 14 L58 90 Z" fill="#8D5A3B" {...line} strokeWidth={3} />
      <rect x={10} y={14} width={40} height={30} rx={4} fill="#CDEBFA" {...line} />
      <rect x={10} y={52} width={40} height={30} rx={3} fill="#7A4B30" {...line} strokeWidth={1.5} />
      <circle cx={48} cy={50} r={3} fill="#FFD23F" {...line} strokeWidth={1.5} />
    </g>
  ),
  flowerpot: () => (
    <g>
      {[12, 26, 40, 54, 68].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={14} x2={x} y2={6} stroke="#2E7D32" strokeWidth={3} />
          <circle cx={x} cy={6} r={5.5} fill={["#E63946", "#F15BB5", "#FFD23F", "#E63946", "#F15BB5"][i]} {...line} strokeWidth={1.5} />
        </g>
      ))}
      <rect x={1} y={13} width={78} height={16} rx={3} fill="#C9773E" {...line} />
    </g>
  ),
  chimney: () => (
    <g>
      <rect x={4} y={10} width={22} height={40} fill="#B5523B" {...line} />
      <rect x={1} y={4} width={28} height={9} fill="#9C4331" {...line} />
      <path d="M4 22 L26 22 M4 34 L26 34 M15 10 L15 22 M10 22 L10 34 M20 34 L20 50" {...line} strokeWidth={1.2} />
    </g>
  ),
  cat: () => (
    <g>
      <path d="M40 34 Q52 28 46 14" fill="none" stroke="#F08A24" strokeWidth={5} strokeLinecap="round" />
      <path d="M40 34 Q52 28 46 14" fill="none" {...line} strokeWidth={1} />
      <ellipse cx={28} cy={30} rx={15} ry={10} fill="#F08A24" {...line} />
      <path d="M8 8 L10 0 L16 6 M22 6 L28 0 L28 9" fill="#F08A24" {...line} />
      <circle cx={18} cy={14} r={10} fill="#F08A24" {...line} />
      <circle cx={14} cy={13} r={1.5} fill={O} />
      <circle cx={22} cy={13} r={1.5} fill={O} />
      <path d="M16 18 L18 19 L20 18" fill="none" {...line} strokeWidth={1.2} />
    </g>
  ),
  tree: () => (
    <g>
      <path d="M50 200 L54 110 L66 110 L70 200 Z" fill="#8D5A3B" {...line} />
      <circle cx={36} cy={80} r={34} fill="#4CAF50" {...line} />
      <circle cx={84} cy={80} r={34} fill="#4CAF50" {...line} />
      <circle cx={60} cy={44} r={40} fill="#5DBB63" {...line} />
      <circle cx={60} cy={96} r={30} fill="#4CAF50" {...line} />
      <circle cx={44} cy={40} r={5} fill="#E63946" />
      <circle cx={88} cy={70} r={5} fill="#E63946" />
    </g>
  ),
  streetlight: () => (
    <g>
      <circle cx={15} cy={22} r={13} fill="#FFE98A" opacity={0.6} />
      <rect x={12} y={30} width={6} height={166} fill="#3D4B5C" {...line} strokeWidth={1.5} />
      <rect x={8} y={190} width={14} height={9} rx={2} fill="#3D4B5C" {...line} strokeWidth={1.5} />
      <path d="M5 30 L25 30 L21 12 L9 12 Z" fill="#FFE066" {...line} />
      <path d="M6 12 L24 12 L15 4 Z" fill="#3D4B5C" {...line} />
    </g>
  ),
  postbox: () => (
    <g>
      <path d="M4 48 L4 14 Q4 2 17.5 2 Q31 2 31 14 L31 48 Z" fill="#D62828" {...line} />
      <rect x={9} y={16} width={17} height={4} rx={2} fill={O} />
      <rect x={10} y={26} width={15} height={10} rx={2} fill="#F7D6D6" {...line} strokeWidth={1.2} />
      <rect x={1} y={44} width={33} height={6} rx={2} fill="#A11D1D" {...line} strokeWidth={1.5} />
    </g>
  ),
  "fire hydrant": () => (
    <g>
      <path d="M7 10 Q13 1 19 10 Z" fill="#E53935" {...line} />
      <rect x={6} y={9} width={14} height={20} rx={2} fill="#E53935" {...line} />
      <rect x={1} y={14} width={6} height={6} rx={1.5} fill="#E53935" {...line} strokeWidth={1.5} />
      <rect x={19} y={14} width={6} height={6} rx={1.5} fill="#E53935" {...line} strokeWidth={1.5} />
      <rect x={3} y={28} width={20} height={5} rx={1.5} fill="#B71C1C" {...line} strokeWidth={1.5} />
    </g>
  ),
  woman: () => <Person w={40} h={105} skin={SKIN} hair="#3E2723" top="#F4A261" bottom={SKIN} dress longHair />,
  pram: () => (
    <g>
      <line x1={4} y1={6} x2={16} y2={24} {...line} strokeWidth={3} />
      <path d="M10 22 L56 22 Q56 40 33 40 Q10 40 10 22 Z" fill="#9B5DE5" {...line} />
      <path d="M30 22 Q30 6 50 8 Q58 12 56 22 Z" fill="#7B3FC4" {...line} />
      <circle cx={20} cy={44} r={5} fill="#fff" {...line} />
      <circle cx={46} cy={44} r={5} fill="#fff" {...line} />
    </g>
  ),
  "traffic light": () => (
    <g>
      <rect x={12} y={60} width={6} height={78} fill="#3D4B5C" {...line} strokeWidth={1.5} />
      <rect x={2} y={2} width={26} height={62} rx={6} fill="#333A44" {...line} />
      <circle cx={15} cy={15} r={7} fill="#FF5252" />
      <circle cx={15} cy={33} r={7} fill="#6B5B1E" />
      <circle cx={15} cy={51} r={7} fill="#1E5631" />
    </g>
  ),
  bench: () => (
    <g>
      <rect x={4} y={2} width={92} height={7} rx={2} fill="#B9875A" {...line} />
      <rect x={4} y={12} width={92} height={7} rx={2} fill="#B9875A" {...line} />
      <rect x={0} y={24} width={100} height={8} rx={2} fill="#A8744A" {...line} />
      <path d="M12 9 L12 24 M88 9 L88 24 M10 32 L8 44 M90 32 L92 44" {...line} strokeWidth={3.5} />
    </g>
  ),
  bin: () => (
    <g>
      <path d="M4 10 L31 10 L28 44 L7 44 Z" fill="#2E8B57" {...line} />
      <rect x={1} y={4} width={33} height={7} rx={2} fill="#246B44" {...line} />
      <path d="M12 16 L13 38 M17.5 16 L17.5 38 M23 16 L22 38" {...line} strokeWidth={1.5} />
    </g>
  ),
  "bus stop": () => (
    <g>
      <rect x={17} y={34} width={6} height={64} fill="#8A96A3" {...line} strokeWidth={1.5} />
      <circle cx={20} cy={18} r={17} fill="#1E88E5" {...line} />
      <text x={20} y={22} textAnchor="middle" fontSize={11} fontWeight={800} fill="#fff" fontFamily="system-ui, sans-serif">
        BUS
      </text>
    </g>
  ),
  "zebra crossing": () => (
    <g>
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={i} x={4} y={6 + i * 19} width={72} height={11} rx={2} fill="#F5F5F5" />
      ))}
    </g>
  ),
  taxi: () => (
    <g>
      <path d="M30 32 L44 12 L120 12 L140 32 Z" fill="#FFD23F" {...line} />
      <path d="M48 16 L78 16 L78 31 L37 31 Z M84 16 L116 16 L131 31 L84 31 Z" fill="#CDEBFA" {...line} strokeWidth={2} />
      <rect x={66} y={1} width={36} height={12} rx={3} fill="#fff" {...line} strokeWidth={2} />
      <text x={84} y={10.5} textAnchor="middle" fontSize={8.5} fontWeight={800} fill={O} fontFamily="system-ui, sans-serif">
        TAXI
      </text>
      <rect x={2} y={30} width={166} height={34} rx={12} fill="#FFD23F" {...line} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={8 + i * 9.6} y={44 + (i % 2) * 4} width={4.8} height={4} fill={O} />
      ))}
      <circle cx={164} cy={40} r={3} fill="#FFF8D6" />
      <circle cx={40} cy={64} r={13} fill="#444" {...line} />
      <circle cx={40} cy={64} r={5} fill="#ccc" />
      <circle cx={130} cy={64} r={13} fill="#444" {...line} />
      <circle cx={130} cy={64} r={5} fill="#ccc" />
    </g>
  ),
  bus: () => (
    <g>
      <rect x={2} y={2} width={256} height={86} rx={14} fill="#2A9D8F" {...line} strokeWidth={3} />
      {[16, 64, 112, 160].map((x) => (
        <rect key={x} x={x} y={14} width={40} height={30} rx={4} fill="#CDEBFA" {...line} strokeWidth={2} />
      ))}
      <rect x={210} y={14} width={34} height={64} rx={4} fill="#CDEBFA" {...line} strokeWidth={2} />
      <line x1={227} y1={14} x2={227} y2={78} {...line} strokeWidth={2} />
      <rect x={16} y={56} width={40} height={18} rx={3} fill="#FFD23F" {...line} strokeWidth={2} />
      <text x={36} y={70} textAnchor="middle" fontSize={14} fontWeight={800} fill={O} fontFamily="system-ui, sans-serif">
        12
      </text>
      <rect x={2} y={50} width={200} height={5} fill="#E9F5DB" />
      <circle cx={60} cy={88} r={16} fill="#444" {...line} />
      <circle cx={60} cy={88} r={6} fill="#ccc" />
      <circle cx={190} cy={88} r={16} fill="#444" {...line} />
      <circle cx={190} cy={88} r={6} fill="#ccc" />
    </g>
  ),
  man: () => <Person w={40} h={110} skin={SKIN2} hair="#1B1B1B" top="#457B9D" bottom="#1D3557" />,
  dog: () => (
    <g>
      <path d="M48 12 Q56 4 52 0" fill="none" {...line} strokeWidth={3} />
      <ellipse cx={30} cy={16} rx={18} ry={9} fill="#C68B59" {...line} />
      <path d="M18 22 L16 33 M24 23 L24 33 M36 23 L36 33 M42 22 L44 33" {...line} strokeWidth={3.5} />
      <circle cx={11} cy={10} r={8} fill="#C68B59" {...line} />
      <path d="M8 4 Q2 6 4 15" fill="#8D5A3B" {...line} strokeWidth={2} />
      <circle cx={6} cy={11} r={1.8} fill={O} />
      <circle cx={10} cy={9} r={1.4} fill={O} />
      <rect x={13} y={14} width={8} height={3} rx={1} fill="#E63946" />
    </g>
  ),
  girl: () => <Person w={34} h={90} skin={SKIN} hair="#5D4037" top="#F15BB5" bottom={SKIN} dress pigtails />,
  ball: () => (
    <g>
      <circle cx={15} cy={15} r={13} fill="#fff" {...line} />
      <path d="M15 9 L20 13 L18 19 L12 19 L10 13 Z" fill={O} />
      <path d="M15 9 L15 3 M20 13 L27 11 M18 19 L22 25 M12 19 L8 25 M10 13 L3 11" {...line} strokeWidth={1.5} />
    </g>
  ),
  bicycle: () => (
    <g>
      <circle cx={18} cy={37} r={15} fill="none" {...line} strokeWidth={3} />
      <circle cx={72} cy={37} r={15} fill="none" {...line} strokeWidth={3} />
      <path d="M18 37 L36 16 L64 16 L72 37 M36 16 L46 37 L64 16 M46 37 L18 37" fill="none" stroke="#E76F51" strokeWidth={4} strokeLinejoin="round" />
      <path d="M32 10 L42 10 M64 16 L60 6 L68 4" fill="none" {...line} strokeWidth={3} />
      <circle cx={46} cy={37} r={4} fill={O} />
    </g>
  ),
  "traffic cone": () => (
    <g>
      <path d="M10 4 L18 4 L25 34 L3 34 Z" fill="#FF7F11" {...line} />
      <path d="M8 14 L20 14 L22 22 L6 22 Z" fill="#fff" />
      <rect x={1} y={33} width={26} height={6} rx={2} fill="#FF7F11" {...line} />
    </g>
  ),
  puddle: () => <ellipse cx={27.5} cy={7} rx={26} ry={6} fill="#9CC9E6" stroke="#6FA8D0" strokeWidth={2} />,
  pigeon: () => (
    <g>
      <path d="M4 12 L0 8 L2 14 Z" fill="#7A8794" {...line} strokeWidth={1.5} />
      <ellipse cx={13} cy={13} rx={10} ry={6.5} fill="#A5B1BE" {...line} strokeWidth={2} />
      <path d="M12 19 L11 22 M16 19 L17 22" {...line} stroke="#E07B39" strokeWidth={2} />
      <circle cx={22} cy={7} r={5} fill="#8C9AA8" {...line} strokeWidth={2} />
      <path d="M26 7 L30 8 L26 9 Z" fill="#E07B39" />
      <circle cx={23} cy={6} r={1.2} fill={O} />
      <path d="M18 11 Q20 13 18 15" stroke="#6C9A8B" strokeWidth={2} fill="none" />
    </g>
  ),
  boy: () => <Person w={34} h={85} skin={SKIN} hair="#6D4C41" top="#E76F51" bottom="#264653" cap="#E63946" />,
  skateboard: () => (
    <g>
      <rect x={2} y={2} width={56} height={6} rx={3} fill="#3A86FF" {...line} strokeWidth={2} />
      <circle cx={14} cy={11} r={3} fill="#FFD23F" {...line} strokeWidth={1.5} />
      <circle cx={46} cy={11} r={3} fill="#FFD23F" {...line} strokeWidth={1.5} />
    </g>
  ),
  flowers: () => (
    <g>
      {[
        [8, 18, "#E63946"],
        [22, 8, "#FFD23F"],
        [36, 16, "#F15BB5"],
        [46, 26, "#9B5DE5"],
      ].map(([x, y, c]) => (
        <g key={String(x)}>
          <line x1={x as number} y1={y as number} x2={(x as number) + 2} y2={45} stroke="#2E7D32" strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((p) => (
            <circle key={p} cx={(x as number) + Math.cos((p * 2 * Math.PI) / 5) * 5} cy={(y as number) + Math.sin((p * 2 * Math.PI) / 5) * 5} r={4} fill={c as string} />
          ))}
          <circle cx={x as number} cy={y as number} r={3} fill="#FFF3C4" />
        </g>
      ))}
    </g>
  ),
};

/** Everything that is not a findable object: sky, buildings, road, grass, lines. */
export const StreetBackground: Art = () => (
    <g>
      <rect x={0} y={0} width={1000} height={400} fill="#BFE3F5" />
      <rect x={800} y={300} width={200} height={90} fill="#A6DB8E" />
      {/* bakery */}
      <rect x={30} y={150} width={260} height={232} fill="#F6A85B" {...line} strokeWidth={3} />
      <rect x={22} y={140} width={276} height={16} rx={3} fill="#E07B39" {...line} />
      {/* pink building */}
      <rect x={300} y={90} width={260} height={292} fill="#F48FB1" {...line} strokeWidth={3} />
      <rect x={292} y={80} width={276} height={16} rx={3} fill="#D9658E" {...line} />
      {/* purple house */}
      <rect x={580} y={170} width={220} height={212} fill="#A99BE6" {...line} strokeWidth={3} />
      <path d="M565 176 L690 90 L815 176 Z" fill="#7B6AD0" {...line} strokeWidth={3} />
      {/* far pavement, road, near pavement, grass */}
      <rect x={0} y={380} width={1000} height={60} fill="#E9E4DA" />
      <rect x={0} y={436} width={1000} height={6} fill="#CFC7B8" />
      <rect x={0} y={442} width={1000} height={116} fill="#5F6272" />
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={i * 80 + 10} y={497} width={44} height={6} rx={2} fill="#F5F5F5" />
      ))}
      <rect x={0} y={558} width={1000} height={6} fill="#CFC7B8" />
      <rect x={0} y={564} width={1000} height={38} fill="#E9E4DA" />
      <rect x={0} y={600} width={1000} height={40} fill="#8FD17E" />
      {/* kite string and dog lead */}
      <path d="M771 597 Q762 330 715 77" fill="none" stroke={O} strokeWidth={1.2} />
      <path d="M137 584 Q150 602 166 612" fill="none" stroke="#E63946" strokeWidth={2} />
    </g>
  );
