"use client";

import { useEffect, useState } from "react";
import { api, type Schemas } from "@/lib/api/client";
import { isLearner, useSession } from "./session";

/** «🔥 N дней подряд» from the real progress (students only; hidden while 0 or unknown). */
export function StreakBadge({ label }: { label: string }) {
  const { me } = useSession();
  const learner = isLearner(me);
  const [streak, setStreak] = useState<number | null>(null);
  useEffect(() => {
    if (!learner) return;
    api<Schemas["Progress"]>("/me/progress")
      .then((p) => setStreak(p.streakDays))
      .catch(() => setStreak(null));
  }, [learner]);
  if (!learner || !streak) return null;
  return (
    <span className="hidden items-center gap-1 rounded-full bg-sun-soft px-3 py-1 text-sm font-semibold sm:flex">
      🔥 {streak} <span className="font-normal text-muted-foreground">{label}</span>
    </span>
  );
}
