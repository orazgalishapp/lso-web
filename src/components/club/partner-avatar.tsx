import type { Partner } from "@/lib/partners";
import { cn } from "@/lib/utils";
import { Dolphin, hasDolphin } from "./dolphin";

export type AvatarState = "idle" | "listening" | "thinking" | "speaking";

/**
 * A partner's face. Асель has her drawn portrait, the club's partners are the dolphins from the videos (./dolphin.tsx), the characters
 * set aside for now keep simple drawn faces. The state animates the face: mouth moves while
 * speaking, a slow nod while listening, eyes up while thinking.
 */
export function PartnerAvatar({ partner, size = 48, state = "idle", className }: { partner: Partner; size?: number; state?: AvatarState; className?: string }) {
  const ring =
    state === "speaking" ? "ring-brand animate-[talk-ring_1.1s_ease-in-out_infinite]" : state === "listening" ? "ring-success" : state === "thinking" ? "ring-ai/60" : "ring-transparent";
  return (
    <span
      className={cn("relative inline-block shrink-0 rounded-full ring-4 transition-[box-shadow]", ring, state === "listening" && "animate-[nod_1.8s_ease-in-out_infinite]", className)}
      style={{ width: size, height: size }}
    >
      {partner.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={partner.image} alt="" className="size-full rounded-full object-cover" />
      ) : hasDolphin(partner.id) ? (
        <Dolphin id={partner.id} state={state} close={size <= 48} />
      ) : (
        <Face partner={partner} state={state} />
      )}
    </span>
  );
}

function Face({ partner, state }: { partner: Partner; state: AvatarState }) {
  const { look } = partner;
  const female = partner.gender === "female";
  const eyeY = state === "thinking" ? 52 : 55;
  return (
    <svg viewBox="0 0 120 120" className="size-full rounded-full" aria-hidden>
      <rect width="120" height="120" fill={look.bg} />
      {/* back hair */}
      {(look.hairStyle === "long" || look.hairStyle === "bob") && (
        <path d={look.hairStyle === "long" ? "M30 52 Q28 100 40 112 L80 112 Q92 100 90 52 Z" : "M31 50 Q29 82 38 86 L82 86 Q91 82 89 50 Z"} fill={look.hair} />
      )}
      {/* shoulders */}
      <path d="M18 120 Q22 92 60 90 Q98 92 102 120 Z" fill={look.shirt} />
      <rect x="51" y="78" width="18" height="16" rx="6" fill={look.skin} />
      {/* head */}
      <ellipse cx="60" cy="57" rx="27" ry="31" fill={look.skin} />
      <ellipse cx="33.5" cy="60" rx="4" ry="6" fill={look.skin} />
      <ellipse cx="86.5" cy="60" rx="4" ry="6" fill={look.skin} />
      {/* beard */}
      {look.beard === "full" && <path d="M34 60 Q36 92 60 92 Q84 92 86 60 Q80 78 60 79 Q40 78 34 60 Z" fill={look.hair} />}
      {look.beard === "stubble" && <path d="M36 64 Q40 89 60 89 Q80 89 84 64 Q78 80 60 81 Q42 80 36 64 Z" fill={look.hair} opacity="0.28" />}
      {/* hair on top */}
      <Hair style={look.hairStyle} color={look.hair} female={female} />
      {/* brows */}
      <g stroke={look.hair === "#D9A441" || look.hair === "#B98A4E" ? "#7a5a2c" : look.hair} strokeWidth="2.6" strokeLinecap="round">
        <path d={state === "thinking" ? "M42 43 Q48 39 54 42" : "M42 45 Q48 42 54 45"} fill="none" />
        <path d={state === "thinking" ? "M66 41 Q72 38 78 42" : "M66 45 Q72 42 78 45"} fill="none" />
      </g>
      {/* eyes (blink) */}
      <g fill="#231a1a" className="animate-[blink_4.5s_infinite] [transform-box:fill-box] [transform-origin:center]">
        <ellipse cx="48" cy={eyeY} rx="3.2" ry="3.6" />
        <ellipse cx="72" cy={eyeY} rx="3.2" ry="3.6" />
      </g>
      {look.glasses && (
        <g fill="none" stroke="#2b2b33" strokeWidth="2">
          <rect x="38" y="47" width="19" height="15" rx="5" />
          <rect x="63" y="47" width="19" height="15" rx="5" />
          <path d="M57 54 h6" />
        </g>
      )}
      {/* nose */}
      <path d="M60 58 Q57 66 60 68" fill="none" stroke="#000" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
      {look.beard === "mustache" && <path d="M48 72 Q60 66 72 72 Q60 70 48 72 Z" fill={look.hair} />}
      {/* mouth */}
      {state === "speaking" ? (
        <ellipse cx="60" cy="76" rx="6.5" ry="4.5" fill="#7a2e2e" className="animate-[mouth_0.32s_ease-in-out_infinite_alternate] [transform-box:fill-box] [transform-origin:center]" />
      ) : state === "thinking" ? (
        <path d="M54 76 h12" stroke="#7a2e2e" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <path d="M51 74 Q60 82 69 74" fill="none" stroke="#7a2e2e" strokeWidth="2.6" strokeLinecap="round" />
      )}
      {look.beard !== "full" && <circle cx="40" cy="68" r="4" fill="#ff7a7a" opacity="0.18" />}
      {look.beard !== "full" && <circle cx="80" cy="68" r="4" fill="#ff7a7a" opacity="0.18" />}
    </svg>
  );
}

function Hair({ style, color, female }: { style: Partner["look"]["hairStyle"]; color: string; female: boolean }) {
  switch (style) {
    case "bald":
      return null;
    case "short":
      return <path d="M33 52 Q32 24 60 23 Q88 24 87 52 Q84 38 72 35 Q60 40 46 35 Q36 39 33 52 Z" fill={color} />;
    case "side":
      return <path d="M33 54 Q30 22 62 22 Q90 24 87 52 Q86 40 78 36 Q62 34 44 42 Q38 46 33 54 Z" fill={color} />;
    case "curly":
      return (
        <g fill={color}>
          <path d="M33 52 Q31 26 60 24 Q89 26 87 52 Q82 40 60 38 Q38 40 33 52 Z" />
          {[38, 47, 56, 65, 74, 82].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 26 : 30} r="7" />
          ))}
        </g>
      );
    case "bun":
      return (
        <g fill={color}>
          <circle cx="60" cy="16" r="10" />
          <path d="M33 54 Q31 24 60 24 Q89 24 87 54 Q84 38 60 34 Q36 38 33 54 Z" />
        </g>
      );
    case "bob":
    case "long":
      return <path d={female ? "M32 58 Q28 22 60 22 Q92 22 88 58 Q86 40 74 34 Q58 42 40 40 Q34 46 32 58 Z" : "M33 52 Q32 24 60 23 Q88 24 87 52 Z"} fill={color} />;
  }
}
