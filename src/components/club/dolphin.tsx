import type { AvatarState } from "./partner-avatar";
import { cn } from "@/lib/utils";

/**
 * The speaking club's partners: the same 3D dolphins as in the lesson videos. One picture strip per character
 * (public/club/*.webp, five square frames side by side: calm, blink, mouth half open, mouth open, head turned),
 * so the dolphin blinks, turns its head while thinking and moves its mouth while speaking without any 3D code here.
 */
const DOLPHINS: Record<string, { file: string; bg: string }> = {
  "emma-hd": { file: "emma", bg: "#FFE9EA" },
  ava: { file: "ava", bg: "#FFF0DC" },
  jenny: { file: "jenny", bg: "#E4F2F9" },
  serena: { file: "serena", bg: "#F0EAF9" },
  andrew: { file: "andrew", bg: "#E6F5E6" },
  brian: { file: "brian", bg: "#E2EDFD" },
  adam: { file: "adam", bg: "#E9E8FD" },
};

export const hasDolphin = (id: string) => id in DOLPHINS;

/** `close`: small avatars show the face only. */
export function Dolphin({ id, state = "idle", close = false }: { id: string; state?: AvatarState; close?: boolean }) {
  const d = DOLPHINS[id];
  return (
    <span className="dolphin block size-full overflow-hidden rounded-full" style={{ backgroundColor: d.bg }} aria-hidden>
      <span className={cn("block size-full", close && "origin-[52%_56%] scale-[1.45]")}>
        <span
          className={cn("dolphin-strip block size-full", state === "speaking" ? "dolphin-talk" : state === "thinking" ? "dolphin-think" : "dolphin-calm")}
          style={{ backgroundImage: `url(/club/${d.file}.webp)` }}
        />
      </span>
    </span>
  );
}
