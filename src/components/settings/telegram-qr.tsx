import { encode } from "uqr";

/** QR code drawn in the page itself: links (one-time ones too) never go to an outside QR service. */
export function QrCode({ url, label }: { url: string; label: string }) {
  const { size, data } = encode(url, { ecc: "M", border: 2 });
  const path = data.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ""))).join("");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges" className="w-full rounded-xl border bg-white">
      <path d={path} fill="#000" />
    </svg>
  );
}
