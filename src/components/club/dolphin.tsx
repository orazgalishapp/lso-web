import { useId } from "react";
import type { AvatarState } from "./partner-avatar";

/**
 * The speaking club's partners: the dolphin from the UiLearn logo, one per character. Same animal, own colour and
 * own things (what the character loves). Drawn in code: it blinks, looks up while thinking and moves its mouth
 * and fin while speaking.
 */

type Skin = { bg: [string, string]; light: string; body: string; dark: string; belly: string; lashes?: boolean; cheeks: string };

const SKINS: Record<string, Skin> = {
  "emma-hd": { bg: ["#FFF3F0", "#FFD9D6"], light: "#FFB3BC", body: "#F0788C", dark: "#C94F69", belly: "#FFE9E6", cheeks: "#FF5D7A", lashes: true },
  ava: { bg: ["#FFFBEA", "#FFE9A8"], light: "#FFC98A", body: "#FF9A4D", dark: "#D96E22", belly: "#FFF1DC", cheeks: "#FF5F4A", lashes: true },
  jenny: { bg: ["#EAFBFB", "#BDEBEC"], light: "#7FDDE0", body: "#2FB3BD", dark: "#17818C", belly: "#E3F9F8", cheeks: "#FF7F8E", lashes: true },
  serena: { bg: ["#F4F2FB", "#D8D4EE"], light: "#B9AEE8", body: "#8C7CCB", dark: "#5F4F9F", belly: "#F0ECFC", cheeks: "#F0719A", lashes: true },
  andrew: { bg: ["#EEFAF0", "#C6EBCF"], light: "#8FDBA5", body: "#46B26B", dark: "#2B8049", belly: "#E8F8EA", cheeks: "#FF8A7A" },
  brian: { bg: ["#EDF5FF", "#C2DCFB"], light: "#8CC4FA", body: "#3F8EE8", dark: "#2463B4", belly: "#E6F2FF", cheeks: "#FF8090" },
  adam: { bg: ["#F3F1FF", "#D3D0FA"], light: "#9C9BF2", body: "#5B5BD6", dark: "#3B3AA6", belly: "#E2E2FC", cheeks: "#F27BA0" },
};

export const hasDolphin = (id: string) => id in SKINS;

const pop = "[transform-box:fill-box] [transform-origin:center]";

export function Dolphin({ id, state = "idle" }: { id: string; state?: AvatarState }) {
  const k = SKINS[id];
  const u = useId().replace(/[^a-zA-Z0-9]/g, "");
  const url = (n: string) => `url(#${u}${n})`;
  const talking = state === "speaking";
  // Where the eyes look: up and aside while thinking.
  const [px, py] = state === "thinking" ? [3, -5] : [1.5, 0];

  return (
    <svg viewBox="0 0 200 200" className="dolphin size-full rounded-full" aria-hidden>
      <defs>
        <radialGradient id={`${u}bg`} cx="50%" cy="35%" r="75%">
          <stop offset="0" stopColor={k.bg[0]} />
          <stop offset="1" stopColor={k.bg[1]} />
        </radialGradient>
        <radialGradient id={`${u}body`} gradientUnits="userSpaceOnUse" cx="78" cy="58" r="135">
          <stop offset="0" stopColor={k.light} />
          <stop offset="0.45" stopColor={k.body} />
          <stop offset="1" stopColor={k.dark} />
        </radialGradient>
        <linearGradient id={`${u}fin`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={k.light} />
          <stop offset="0.5" stopColor={k.body} />
          <stop offset="1" stopColor={k.dark} />
        </linearGradient>
        <linearGradient id={`${u}belly`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor={k.belly} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={url("bg")} />

      <g className="animate-[dolphin-float_4s_ease-in-out_infinite]">
        <Behind id={id} />
        {/* fin on the back */}
        <path d="M66 66 C46 58 26 42 20 24 C18 15 25 11 33 13 C58 18 86 30 100 48 Z" fill={url("fin")} />
        {/* body */}
        <path d="M50 214 C40 184 30 146 34 108 C38 66 68 40 102 40 C136 40 158 66 157 98 C157 124 150 140 148 160 C147 180 150 198 154 214 Z" fill={url("body")} />
        {/* light chin and tummy */}
        <path d="M76 214 C66 184 66 154 82 136 C98 122 132 126 148 134 C146 160 146 190 152 214 Z" fill={url("belly")} />
        {/* shine, as on the logo */}
        <path d="M54 84 C60 66 76 55 94 53" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="8" strokeLinecap="round" />
        <circle cx="48" cy="99" r="4" fill="#fff" fillOpacity="0.5" />

        <g transform="translate(84 118) rotate(-7) scale(0.83 1) translate(-84 -118)">
        {/* lower jaw: opens while speaking */}
        {talking && <path d="M92 126 C100 164 152 164 174 128 Z" fill="#7A2438" />}
        <g className={talking ? "animate-[dolphin-jaw_0.32s_ease-in-out_infinite_alternate] [transform-box:fill-box] [transform-origin:left_top]" : undefined}>
          {talking && <path d="M110 134 C122 128 144 129 158 132 C150 144 122 148 110 134 Z" fill="#FF8FA0" />}
          <path d="M86 122 C92 142 112 150 134 147 C154 144 170 137 175 129 C178 123 172 122 164 125 C140 134 108 133 86 122 Z" fill={url("belly")} stroke={k.dark} strokeOpacity="0.25" strokeWidth="1.5" />
        </g>
        {/* the long nose */}
        <path d="M84 118 C88 102 108 94 128 96 C150 98 176 106 187 115 C193 121 189 129 180 130 C160 133 136 136 114 134 C96 132 82 128 84 118 Z" fill={url("body")} />
        <path d="M112 106 C126 102 148 105 164 111" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
        {/* the smile */}
        <path d="M69 105 C74 128 102 136 124 135 C146 134 168 132 184 128" fill="none" stroke={k.dark} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        </g>
        {/* cheek */}
        <ellipse cx="60" cy="119" rx="11" ry="7.5" fill={k.cheeks} opacity="0.4" />

        {/* eyes */}
        <g className={`animate-[blink_4.5s_infinite] ${pop}`}>
          <Eye x={84} y={86} r={16.5} px={px} py={py} />
          <Eye x={137} y={82} r={13} px={px} py={py} />
        </g>
        {k.lashes && (
          <g stroke="#2A2140" strokeWidth="3" strokeLinecap="round" fill="none">
            <path d="M68 78 L60 74" />
            <path d="M71 71 L65 64" />
            <path d="M149 75 L156 71" />
            <path d="M146 69 L151 63" />
          </g>
        )}
        {/* brows show the mood */}
        <g stroke={k.dark} strokeWidth="4" strokeLinecap="round" fill="none">
          <path d={state === "thinking" ? "M72 55 Q84 47 96 53" : "M73 60 Q84 53 95 59"} />
          <path d={state === "thinking" ? "M127 54 Q138 49 147 56" : "M128 60 Q138 54 147 60"} />
        </g>

        <Things id={id} />

        {/* front fins; one waves while speaking */}
        <path d="M50 158 C32 160 18 174 14 190 C13 196 18 199 24 197 C42 193 58 184 64 172 Z" fill={url("fin")} />
        <g transform="translate(-4 6)">
          <g className={talking ? "animate-[dolphin-wave_0.9s_ease-in-out_infinite] [transform-box:fill-box] [transform-origin:left_bottom]" : undefined}>
          <path d="M152 170 C162 154 176 144 188 142 C194 141 197 146 195 151 C189 168 176 182 160 187 Z" fill={url("fin")} />
          </g>
        </g>
        <Held id={id} />
      </g>
    </svg>
  );
}

function Eye({ x, y, r, px, py }: { x: number; y: number; r: number; px: number; py: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.18} fill="#fff" />
      <ellipse cx={x + px} cy={y + py + 1} rx={r * 0.76} ry={r * 0.9} fill="#2A2140" />
      <circle cx={x + px + r * 0.28} cy={y + py - r * 0.32} r={r * 0.3} fill="#fff" />
      <circle cx={x + px - r * 0.3} cy={y + py + r * 0.42} r={r * 0.15} fill="#fff" fillOpacity="0.8" />
    </g>
  );
}

/** Behind the body. */
function Behind({ id }: { id: string }) {
  if (id === "andrew")
    return (
      <g>
        <rect x="20" y="118" width="60" height="78" rx="20" fill="#B5652B" />
        <rect x="17" y="108" width="52" height="18" rx="9" fill="#FFB547" />
      </g>
    );
  return null;
}

/** On the head, face and neck. */
function Things({ id }: { id: string }) {
  switch (id) {
    case "emma-hd": // cosy: a knitted hat
      return (
        <g>
          <path d="M58 58 C62 22 146 18 154 56 Z" fill="#3E8E7E" />
          <g stroke="#2F7466" strokeWidth="3" strokeLinecap="round" opacity="0.6">
            <path d="M84 32 L80 50" />
            <path d="M106 26 L106 48" />
            <path d="M129 31 L133 49" />
          </g>
          <rect x="52" y="45" width="108" height="17" rx="8.5" fill="#F7F0E4" />
          <circle cx="106" cy="19" r="11" fill="#F7F0E4" />
        </g>
      );
    case "ava": // a sunflower
      return (
        <g transform="translate(132 42)">
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse key={i} cx="0" cy="-17" rx="7.5" ry="12" fill={i % 2 ? "#FFD23F" : "#FFC21A"} transform={`rotate(${i * 36})`} />
          ))}
          <circle r="11.5" fill="#7A4A1E" />
          <circle cx="-3" cy="-3" r="3.5" fill="#A56B35" />
        </g>
      );
    case "jenny": // round glasses and a bow
      return (
        <g>
          <g fill="#fff" fillOpacity="0.18" stroke="#24304A" strokeWidth="4.5">
            <circle cx="84" cy="87" r="23.5" />
            <circle cx="138" cy="83" r="18.5" />
          </g>
          <path d="M107 82 Q113 77 120 80" fill="none" stroke="#24304A" strokeWidth="4.5" />
          <g transform="translate(102 38)">
            <path d="M0 0 C-10 -17 -30 -17 -30 -3 C-30 13 -12 13 0 2 Z" fill="#FF6B81" />
            <path d="M0 0 C10 -17 30 -17 30 -3 C30 13 12 13 0 2 Z" fill="#FF6B81" />
            <circle r="7.5" fill="#E2465F" />
          </g>
        </g>
      );
    case "serena": // business: jacket, pearls
      return (
        <g>
          <path d="M38 214 C36 190 38 172 46 160 L98 214 Z" fill="#2E3352" />
          <path d="M162 214 C166 190 164 172 158 160 L116 214 Z" fill="#2E3352" />
          <path d="M46 160 L64 158 L98 214 L76 214 L62 190 L70 184 Z" fill="#424970" />
          <path d="M158 160 L148 158 L116 214 L136 214 L148 190 L141 184 Z" fill="#424970" />
          <g fill="#fff" stroke="#CFC8E8" strokeWidth="1">
            {[[57, 157], [67, 164], [78, 169.5], [90, 173], [102, 174.5], [114, 174], [126, 171], [137, 166], [146, 159]].map(([x, y]) => (
              <circle key={x} cx={x} cy={y} r="5" />
            ))}
          </g>
        </g>
      );
    case "andrew": // an explorer's hat
      return (
        <g>
          <path d="M66 50 C68 16 142 12 148 48 Z" fill="#D9A766" />
          <path d="M64 50 Q106 34 150 47 L149 39 Q106 26 66 41 Z" fill="#8A5A2B" />
          <path d="M34 60 C44 44 84 40 108 40 C134 40 168 44 176 56 C178 62 170 64 160 61 C126 51 84 52 50 64 C40 68 31 66 34 60 Z" fill="#C48F4C" />
          <path d="M56 156 C70 176 72 196 70 214" stroke="#8A5A2B" strokeWidth="9" fill="none" />
        </g>
      );
    case "brian": // headphones
      return (
        <g>
          <path d="M42 92 C38 18 152 14 157 82" fill="none" stroke="#25213B" strokeWidth="9" strokeLinecap="round" />
          <path d="M50 70 C58 28 134 24 148 62" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
          <rect x="28" y="78" width="25" height="42" rx="12.5" fill="#FFB547" />
          <rect x="28" y="78" width="11" height="42" rx="5.5" fill="#E8932B" />
          <rect x="150" y="70" width="14" height="32" rx="7" fill="#FFB547" />
        </g>
      );
    case "adam": // a debater: a tuft of hair and a bow tie
      return (
        <g>
          <path d="M86 47 C80 26 98 12 112 20 C122 8 146 14 142 30 C152 34 148 48 138 48 C122 40 102 40 86 47 Z" fill="#2B2750" />
          <path d="M100 27 C108 22 116 24 120 30" fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="4" strokeLinecap="round" />
          <g transform="translate(110 172)">
            <path d="M0 0 L-30 -14 C-34 -4 -34 6 -30 15 Z" fill="#FFB547" />
            <path d="M0 0 L30 -14 C34 -4 34 6 30 15 Z" fill="#FFB547" />
            <rect x="-8" y="-8" width="16" height="17" rx="6" fill="#E8932B" />
          </g>
        </g>
      );
    default:
      return null;
  }
}

/** In the fins, in front of everything. */
function Held({ id }: { id: string }) {
  switch (id) {
    case "emma-hd": // coffee
      return (
        <g transform="translate(34 150)">
          <path d="M9 -14 C5 -21 13 -24 9 -31 M21 -14 C17 -21 25 -24 21 -31" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
          <path d="M-5 5 C-20 5 -20 27 -2 27" fill="none" stroke="#FFB547" strokeWidth="6" />
          <path d="M-6 -7 H36 L33 27 C32 35 -2 35 -3 27 Z" fill="#FFB547" />
          <ellipse cx="15" cy="-7" rx="21" ry="5.5" fill="#6B3F1D" />
        </g>
      );
    case "jenny": // a magnifying glass
      return (
        <g transform="translate(36 158) rotate(-18)">
          <rect x="-4.5" y="16" width="9" height="30" rx="4.5" fill="#E8932B" />
          <circle r="18" fill="#fff" fillOpacity="0.7" stroke="#FFB547" strokeWidth="7" />
          <path d="M-9 -4 Q-5 -11 3 -11" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        </g>
      );
    case "andrew": // a camera
      return (
        <g transform="translate(112 172)">
          <rect x="-15" y="-19" width="20" height="10" rx="4" fill="#25213B" />
          <rect x="-27" y="-13" width="54" height="36" rx="9" fill="#3A3554" />
          <circle cy="5" r="12.5" fill="#fff" />
          <circle cy="5" r="9" fill="#5B5BD6" />
          <circle cx="-3" cy="2" r="3" fill="#fff" />
          <circle cx="20" cy="-6" r="3" fill="#FFB547" />
        </g>
      );
    default:
      return null;
  }
}
