/**
 * Shared drawing helpers for the find-it pictures (flat cartoon style, dark outline). Every drawing fits
 * exactly into its kind's base size from lib/games/scenes — the box the tap is checked against.
 */

export type Art = () => React.JSX.Element;

export const O = "#2B2A3A";
export const line = { stroke: O, strokeWidth: 2.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const SKIN = "#F1C29A";
export const SKIN2 = "#C68642";

/** A simple standing person in a w×h box. */
export function Person({ w, h, skin, hair, top, bottom, dress, cap, pigtails, longHair }: {
  w: number; h: number; skin: string; hair: string; top: string; bottom: string; dress?: boolean; cap?: string; pigtails?: boolean; longHair?: boolean;
}) {
  const cx = w / 2;
  const r = w * 0.27;
  const headY = r + 2;
  const bodyTop = headY + r + 1;
  const bodyH = h * 0.4;
  const legTop = bodyTop + bodyH;
  return (
    <g>
      {longHair && <rect x={cx - r - 1} y={headY - 2} width={r * 2 + 2} height={r * 2.2} rx={r} fill={hair} {...line} />}
      {/* legs */}
      <line x1={cx - w * 0.13} y1={legTop - 2} x2={cx - w * 0.15} y2={h - 4} stroke={bottom} strokeWidth={w * 0.16} strokeLinecap="round" />
      <line x1={cx + w * 0.13} y1={legTop - 2} x2={cx + w * 0.15} y2={h - 4} stroke={bottom} strokeWidth={w * 0.16} strokeLinecap="round" />
      <ellipse cx={cx - w * 0.17} cy={h - 3} rx={w * 0.14} ry={3} fill={O} />
      <ellipse cx={cx + w * 0.17} cy={h - 3} rx={w * 0.14} ry={3} fill={O} />
      {/* arms */}
      <line x1={cx - w * 0.3} y1={bodyTop + 5} x2={cx - w * 0.42} y2={bodyTop + bodyH * 0.85} stroke={skin} strokeWidth={w * 0.12} strokeLinecap="round" />
      <line x1={cx + w * 0.3} y1={bodyTop + 5} x2={cx + w * 0.42} y2={bodyTop + bodyH * 0.85} stroke={skin} strokeWidth={w * 0.12} strokeLinecap="round" />
      {/* body */}
      {dress ? (
        <path d={`M${cx - w * 0.28} ${bodyTop} L${cx + w * 0.28} ${bodyTop} L${cx + w * 0.42} ${legTop + h * 0.08} L${cx - w * 0.42} ${legTop + h * 0.08} Z`} fill={top} {...line} />
      ) : (
        <rect x={cx - w * 0.3} y={bodyTop} width={w * 0.6} height={bodyH} rx={w * 0.12} fill={top} {...line} />
      )}
      {/* head */}
      <circle cx={cx} cy={headY} r={r} fill={skin} {...line} />
      {!cap && <path d={`M${cx - r} ${headY - 1} Q${cx} ${headY - r * 1.9} ${cx + r} ${headY - 1} Q${cx} ${headY - r * 0.6} ${cx - r} ${headY - 1}`} fill={hair} {...line} />}
      {cap && (
        <>
          <path d={`M${cx - r} ${headY - 1} Q${cx} ${headY - r * 1.9} ${cx + r} ${headY - 1} Z`} fill={cap} {...line} />
          <rect x={cx} y={headY - 3} width={r * 1.3} height={3.5} rx={1.5} fill={cap} {...line} />
        </>
      )}
      {pigtails && (
        <>
          <circle cx={cx - r - 2} cy={headY + 1} r={r * 0.4} fill={hair} {...line} />
          <circle cx={cx + r + 2} cy={headY + 1} r={r * 0.4} fill={hair} {...line} />
        </>
      )}
      <circle cx={cx - r * 0.35} cy={headY + 1} r={1.4} fill={O} />
      <circle cx={cx + r * 0.35} cy={headY + 1} r={1.4} fill={O} />
      <path d={`M${cx - r * 0.3} ${headY + r * 0.45} Q${cx} ${headY + r * 0.7} ${cx + r * 0.3} ${headY + r * 0.45}`} fill="none" {...line} strokeWidth={1.5} />
    </g>
  );
}

